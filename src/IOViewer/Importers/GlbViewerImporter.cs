using System.Buffers;
using System.Buffers.Binary;
using System.Globalization;
using System.Runtime.CompilerServices;
using System.Text;
using System.Text.Json;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Importers;

/// <summary>
/// Imports standard glTF 2.0 Binary (.glb) files into a ViewerDocument whose scene has one model: one geometry per
/// mesh primitive, one element per source element (or node without a source id), and one instance per primitive, with the
/// node's world transform converted from glTF's Y-up to the scene's Z-up.
/// </summary>
public static class GlbViewerImporter
{
    private const uint GlbMagic = 0x46546C67; // "glTF"
    private const uint ChunkJson = 0x4E4F534A; // "JSON"
    private const uint ChunkBin = 0x004E4942; // "BIN\0"
    private const long MaxImplicitAccessorBytes = 256L * 1024 * 1024;

    /// <exception cref="InvalidDataException">The file is not a well-formed GLB: a damaged or truncated container, JSON that
    /// is not valid UTF-8 or JSON, or values that are missing, of the wrong type or out of range.</exception>
    /// <exception cref="NotSupportedException">The file is a valid GLB that uses a version or feature this importer does
    /// not read.</exception>
    /// <remarks>An exception thrown by the stream itself, including <see cref="EndOfStreamException"/>, is not
    /// translated.</remarks>
    public static ViewerDocument Load(string filePath)
    {
        ArgumentNullException.ThrowIfNull(filePath);
        using var fs = File.OpenRead(filePath);
        return Load(fs, Path.GetFileNameWithoutExtension(filePath), Path.GetFileName(filePath), filePath);
    }

    /// <exception cref="InvalidDataException">The file is not a well-formed GLB: a damaged or truncated container, JSON that
    /// is not valid UTF-8 or JSON, or values that are missing, of the wrong type or out of range.</exception>
    /// <exception cref="NotSupportedException">The file is a valid GLB that uses a version or feature this importer does
    /// not read.</exception>
    /// <remarks>An exception thrown by the stream itself, including <see cref="EndOfStreamException"/>, is not
    /// translated.</remarks>
    public static ViewerDocument Load(Stream stream, string documentTitle = "Imported GLB Model")
    {
        ArgumentNullException.ThrowIfNull(stream);
        return Load(stream, documentTitle, "model", null);
    }

    private static ViewerDocument Load(Stream stream, string documentTitle, string modelKey, string? path)
    {
        // A short read is reported by ReadContainer itself, so an exception of the caller's stream keeps its type.
        var (jsonBytes, binBuffer) = ReadContainer(stream);

        try
        {
            return Interpret(jsonBytes, binBuffer, documentTitle, modelKey, path);
        }
        catch (JsonException e)
        {
            throw new InvalidDataException($"GLB JSON chunk is not valid JSON: {e.Message}", e);
        }
        catch (Exception e) when (e is KeyNotFoundException or FormatException ||
            (e is InvalidOperationException && e is not ObjectDisposedException))
        {
            // Only the JSON is read here, and JsonElement's getters throw these for a missing property or a value of
            // the wrong JSON type; errors of the caller's stream come from ReadContainer and keep their type.
            throw new InvalidDataException($"GLB JSON chunk has a missing value or a value of the wrong type: {e.Message}", e);
        }
    }

    /// <summary>
    /// Reads the 12-byte header and every chunk up to the declared GLB length: the JSON chunk first, a BIN chunk
    /// right after it if present, and any other complete chunk skipped. The chunks must end exactly at the declared
    /// length. The bytes read are counted rather than taken from the stream's position, which a forward-only stream
    /// does not have and which a stream that starts mid-file offsets.
    /// </summary>
    private static (byte[] Json, GlbBin Bin) ReadContainer(Stream stream)
    {
        var word = new byte[4];
        uint ReadUInt32()
        {
            ReadFully(stream, word);
            return BinaryPrimitives.ReadUInt32LittleEndian(word);
        }

        // Header: 12 bytes
        uint magic = ReadUInt32();
        if (magic != GlbMagic)
        {
            throw new InvalidDataException("Invalid GLB header: magic signature mismatch.");
        }

        uint version = ReadUInt32();
        if (version != 2)
        {
            throw new NotSupportedException($"Unsupported glTF version: {version}. Only glTF 2.0 is supported.");
        }

        uint totalLength = ReadUInt32();
        if (totalLength < 20)
        {
            throw new InvalidDataException($"GLB length {totalLength} is shorter than its header and first chunk header.");
        }

        // Chunk 0: JSON
        uint jsonChunkLength = ReadUInt32();
        uint jsonChunkType = ReadUInt32();
        if (jsonChunkType != ChunkJson)
        {
            throw new InvalidDataException("Expected JSON chunk as first chunk in GLB file.");
        }

        var jsonBytes = ReadJsonChunk(stream, jsonChunkLength, totalLength - 20);
        long consumed = 20 + (long)jsonChunkLength;

        // Chunk 1: BIN (optional), then any other chunks up to the declared length
        var binBuffer = GlbBin.Empty;
        bool second = true;
        while (consumed < totalLength)
        {
            long left = totalLength - consumed;
            if (left < 8)
            {
                throw new InvalidDataException($"GLB declares {left} more bytes after its last chunk, too few for a chunk header.");
            }

            uint chunkLength = ReadUInt32();
            uint chunkType = ReadUInt32();
            consumed += 8;
            if (second && chunkType == ChunkBin)
            {
                binBuffer = ReadBinChunk(stream, chunkLength, totalLength - consumed);
            }
            else if (chunkType is ChunkJson or ChunkBin)
            {
                // A GLB holds one JSON chunk, first, and at most one BIN chunk, right after it
                throw new InvalidDataException($"GLB has a {(chunkType == ChunkJson ? "JSON" : "BIN")} chunk out of its place.");
            }
            else
            {
                SkipChunk(stream, chunkLength, totalLength - consumed);
            }

            consumed += chunkLength;
            second = false;
        }

        return (jsonBytes, binBuffer);
    }

    private static readonly UTF8Encoding StrictUtf8 = new(encoderShouldEmitUTF8Identifier: false, throwOnInvalidBytes: true);

    /// <summary>Checks that the JSON chunk is valid UTF-8, decoding it into a small scratch buffer that is thrown away.</summary>
    private static void EnsureUtf8(byte[] json)
    {
        var decoder = StrictUtf8.GetDecoder();
        var scratch = new char[4096];
        ReadOnlySpan<byte> bytes = json;
        try
        {
            bool completed = false;
            while (!completed)
            {
                decoder.Convert(bytes, scratch, flush: true, out int used, out _, out completed);
                bytes = bytes[used..];
            }
        }
        catch (DecoderFallbackException e)
        {
            throw new InvalidDataException("GLB JSON chunk is not valid UTF-8.", e);
        }
    }

    private static ViewerDocument Interpret(byte[] jsonBytes, GlbBin binBuffer, string documentTitle, string modelKey, string? path)
    {
        EnsureUtf8(jsonBytes);

        var doc = new SceneDocument { Title = documentTitle };
        doc.Models.Add(new SceneModel { Id = 1, Key = modelKey, Name = documentTitle, Path = path, SourceFormat = "glb" });
        var viewer = new ViewerDocument(doc);

        // The chunk is one exact array, which JsonDocument parses in place.
        using var jsonDoc = JsonDocument.Parse(jsonBytes.AsMemory());
        var root = jsonDoc.RootElement;
        if (root.TryGetProperty("extensionsRequired", out var extensionsRequired))
        {
            foreach (var extension in extensionsRequired.EnumerateArray())
            {
                if (extension.ValueEquals("KHR_draco_mesh_compression"))
                    throw new NotSupportedException("GLB requires unsupported KHR_draco_mesh_compression.");
            }
        }

        bool hasScenes = root.TryGetProperty("scenes", out var scenes);
        int sceneIndex = 0;
        if (root.TryGetProperty("scene", out var defaultScene))
        {
            if (!TryGetGltfInt(defaultScene, out sceneIndex))
                throw new InvalidDataException("glTF default scene index must be a 32-bit integer.");
            if (sceneIndex < 0 || !hasScenes || scenes.ValueKind != JsonValueKind.Array || sceneIndex >= scenes.GetArrayLength())
                throw new InvalidDataException($"glTF default scene index {sceneIndex} does not reference a scene.");
        }

        // Parse accessors & bufferViews
        if (!root.TryGetProperty("accessors", out var accessorsEl))
        {
            return viewer;
        }

        var bufferViews = root.TryGetProperty("bufferViews", out var bufferViewsEl)
            ? bufferViewsEl.EnumerateArray().ToArray()
            : [];
        var accessors = accessorsEl.EnumerateArray().ToArray();
        long implicitBytesRemaining = MaxImplicitAccessorBytes;

        // Parse Materials
        var materials = new List<SceneMaterial>();
        var linearBaseColors = new List<Vector3d>();
        if (root.TryGetProperty("materials", out var materialsEl))
        {
            int matIdx = 0;
            foreach (var matEl in materialsEl.EnumerateArray())
            {
                var mat = new SceneMaterial
                {
                    Id = matIdx++,
                    Name = matEl.TryGetProperty("name", out var mn) ? mn.GetString() ?? "Material" : $"Material {matIdx}"
                };

                var linearBaseColor = new Vector3d(1, 1, 1);
                double alpha = 1;
                if (matEl.TryGetProperty("pbrMetallicRoughness", out var pbr))
                {
                    if (pbr.TryGetProperty("baseColorFactor", out var bcf) && bcf.GetArrayLength() >= 4)
                    {
                        // glTF's factor is linear; a scene colour has sRGB channels and a straight linear alpha.
                        var arr = bcf.EnumerateArray().ToArray();
                        linearBaseColor = new Vector3d(arr[0].GetDouble(), arr[1].GetDouble(), arr[2].GetDouble());
                        alpha = arr[3].GetDouble();
                        mat.Color = new RgbaColor(Srgb(linearBaseColor.X), Srgb(linearBaseColor.Y), Srgb(linearBaseColor.Z));
                    }
                }
                // The scene stores one opacity, so MASK can only use the constant factor,
                // not texture or vertex alpha. Compare before quantizing to eight bits.
                string? alphaMode = matEl.TryGetProperty("alphaMode", out var alphaModeEl) && alphaModeEl.ValueKind == JsonValueKind.String
                    ? alphaModeEl.GetString() : "OPAQUE";
                byte opacity = alphaMode switch
                {
                    "BLEND" => Byte(alpha),
                    "MASK" => Math.Clamp(alpha, 0, 1) >= (matEl.TryGetProperty("alphaCutoff", out var cutoff) ? cutoff.GetDouble() : 0.5)
                        ? (byte)255 : (byte)0,
                    _ => 255
                };
                mat.Color = mat.Color with { A = opacity };
                materials.Add(mat);
                linearBaseColors.Add(linearBaseColor);
                doc.Materials.Add(mat);
            }
        }

        // Parse meshes lazily: one geometry per (mesh, primitive), one instance per primitive of a node occurrence.
        var meshElements = root.TryGetProperty("meshes", out var meshesEl) ? meshesEl.EnumerateArray().ToArray() : [];
        var geometryIds = new Dictionary<(int Mesh, int Primitive), int?>();
        var sourceElements = new Dictionary<int, SceneElement>();
        int meshCounter = 0;

        // Mesh placements sharing an explicit source element id select and hide together.
        void Instantiate(int meshIndex, Transform3d world, string? nodeName, int? sourceId)
        {
            if (meshIndex < 0 || meshIndex >= meshElements.Length)
            {
                throw new InvalidDataException($"glTF node references missing mesh {meshIndex}.");
            }

            var meshEl = meshElements[meshIndex];
            string meshName = meshEl.TryGetProperty("name", out var mn) ? mn.GetString() ?? $"Mesh {meshCounter + 1}" : $"Mesh {meshCounter + 1}";
            if (!meshEl.TryGetProperty("primitives", out var primsEl)) return;

            SceneElement? element = sourceId is int id ? sourceElements.GetValueOrDefault(id) : null;
            int primIndex = -1;
            foreach (var prim in primsEl.EnumerateArray())
            {
                primIndex++;
                if (!prim.TryGetProperty("attributes", out var attrs) ||
                    !attrs.TryGetProperty("POSITION", out var posAccIdx))
                {
                    continue;
                }

                int? matId = null;
                if (prim.TryGetProperty("material", out var mProp))
                {
                    int mid = ReadGltfInt(mProp, "primitive.material");
                    if (mid >= 0 && mid < materials.Count) matId = mid;
                }

                if (!geometryIds.TryGetValue((meshIndex, primIndex), out int? geometryId))
                {
                    var positions = ReadVec3Accessor("POSITION", ReadGltfInt(posAccIdx, "POSITION accessor"), accessors, bufferViews, binBuffer, ref implicitBytesRemaining);
                    if (positions.Count == 0)
                    {
                        geometryId = null;
                    }
                    else
                    {
                        List<int> indices;
                        if (prim.TryGetProperty("indices", out var indAccIdx))
                        {
                            indices = ReadIndicesAccessor(ReadGltfInt(indAccIdx, "primitive.indices"), accessors, bufferViews, binBuffer, ref implicitBytesRemaining);
                        }
                        else
                        {
                            indices = new List<int>(positions.Count);
                            for (int i = 0; i < positions.Count; i++) indices.Add(i);
                        }

                        int mode = prim.TryGetProperty("mode", out var modeProp) ? ReadGltfInt(modeProp, "primitive.mode") : 4;
                        var (topology, drawIndices) = ExpandPrimitive(mode, indices);

                        List<Vector3d>? normals = null;
                        if (attrs.TryGetProperty("NORMAL", out var normAccIdx))
                        {
                            normals = ReadVec3Accessor("NORMAL", ReadGltfInt(normAccIdx, "NORMAL accessor"), accessors, bufferViews, binBuffer, ref implicitBytesRemaining);
                        }

                        geometryId = doc.Geometries.Count;
                        if (topology == SceneTopology.Points && attrs.TryGetProperty("COLOR_0", out var colorAccIdx))
                        {
                            // Point payload colors are sRGB bytes and the point renderer uses a white multiplier.
                            // Bake the unchanged linear material factor into the glTF vertex RGB before encoding.
                            var factor = matId is int materialIndex ? linearBaseColors[materialIndex] : new Vector3d(1, 1, 1);
                            viewer.PointColors[geometryId.Value] = ReadPointColors(ReadGltfInt(colorAccIdx, "COLOR_0 accessor"), positions.Count,
                                factor, accessors, bufferViews, binBuffer, ref implicitBytesRemaining);
                        }

                        doc.Geometries.Add(new SceneGeometry
                        {
                            Id = geometryId.Value,
                            Topology = topology,
                            Vertices = positions,
                            Indices = drawIndices,
                            Normals = normals
                        });
                    }

                    geometryIds[(meshIndex, primIndex)] = geometryId;
                }

                if (geometryId is null) continue;

                if (element is null)
                {
                    element = new SceneElement
                    {
                        Id = doc.Elements.Count + 1,
                        ModelId = 1,
                        Name = string.IsNullOrEmpty(nodeName) ? meshName : nodeName,
                        Category = "GLB",
                        SourceId = sourceId?.ToString(CultureInfo.InvariantCulture),
                    };
                    doc.Elements.Add(element);
                    if (sourceId is int newId) sourceElements.Add(newId, element);
                }

                ++meshCounter;
                doc.Instances.Add(new SceneInstance
                {
                    ElementId = element.Id,
                    GeometryId = geometryId.Value,
                    Transform = world.Then(YupToZup),
                    MaterialId = matId,
                    Color = matId is null ? new RgbaColor(200, 200, 200) : null,
                    Name = meshName,
                });
            }
        }

        if (hasScenes && root.TryGetProperty("nodes", out var nodesEl))
        {
            var nodes = nodesEl.EnumerateArray().ToArray();
            if (scenes.GetArrayLength() > 0 && scenes[sceneIndex].TryGetProperty("nodes", out var rootNodes))
            {
                // glTF node hierarchy is a strict tree: reaching a node twice (shared child, repeated root, cycle) is invalid.
                var visited = new HashSet<int>();
                var stack = new Stack<(int Node, Transform3d ParentWorld)>();
                foreach (var rootNode in rootNodes.EnumerateArray().Reverse()) stack.Push((ReadGltfInt(rootNode, "scene.nodes"), Transform3d.Identity));

                while (stack.Count > 0)
                {
                    var (nodeIndex, parentWorld) = stack.Pop();
                    if (nodeIndex < 0 || nodeIndex >= nodes.Length)
                    {
                        throw new InvalidDataException($"glTF references missing node {nodeIndex}.");
                    }

                    if (!visited.Add(nodeIndex))
                    {
                        throw new InvalidDataException($"glTF node {nodeIndex} is referenced more than once; the node hierarchy must be a tree.");
                    }

                    var node = nodes[nodeIndex];
                    var world = ReadNodeTransform(node).Then(parentWorld);
                    var (sourceId, uniqueId) = ReadIdentity(node);
                    if (sourceId is int id && uniqueId is not null
                        && !viewer.GlbUniqueIds.TryAdd(id, uniqueId) && viewer.GlbUniqueIds[id] != uniqueId)
                    {
                        viewer.GlbUniqueIds[id] = null;
                    }
                    if (node.TryGetProperty("mesh", out var meshProp))
                    {
                        Instantiate(ReadGltfInt(meshProp, "node.mesh"), world,
                            node.TryGetProperty("name", out var nodeName) ? nodeName.GetString() : null, sourceId);
                    }

                    if (node.TryGetProperty("children", out var children))
                    {
                        foreach (var child in children.EnumerateArray().Reverse()) stack.Push((ReadGltfInt(child, "node.children"), world));
                    }
                }
            }
        }
        else
        {
            // No scene graph: import every mesh once without a node transform.
            for (int i = 0; i < meshElements.Length; i++) Instantiate(i, Transform3d.Identity, null, null);
        }

        return viewer;
    }

    private static (int? ElementId, string? UniqueId) ReadIdentity(JsonElement node)
    {
        if (!node.TryGetProperty("extras", out var extras) || extras.ValueKind != JsonValueKind.Object
            || !extras.TryGetProperty("elementId", out var id) || id.ValueKind != JsonValueKind.Number || !id.TryGetInt32(out int value))
            return (null, null);

        string? uniqueId = extras.TryGetProperty("uniqueId", out var unique) && unique.ValueKind == JsonValueKind.String
            ? unique.GetString() : null;
        return (value, string.IsNullOrWhiteSpace(uniqueId) ? null : uniqueId);
    }

    private static (SceneTopology Topology, List<int> Indices) ExpandPrimitive(int mode, List<int> indices)
    {
        // IOScene stores independent segments and triangles, not ordered strips/fans.
        switch (mode)
        {
            case 0: return (SceneTopology.Points, indices);
            case 1: return (SceneTopology.Lines, indices);
            case 4: return (SceneTopology.Triangles, indices);
            case 2: // LINE_LOOP
            case 3: // LINE_STRIP
                var lines = new List<int>();
                for (int i = 1; i < indices.Count; i++)
                {
                    lines.Add(indices[i - 1]);
                    lines.Add(indices[i]);
                }
                if (mode == 2 && indices.Count >= 2)
                {
                    lines.Add(indices[^1]);
                    lines.Add(indices[0]);
                }
                return (SceneTopology.Lines, lines);
            case 5: // TRIANGLE_STRIP
            case 6: // TRIANGLE_FAN
                var triangles = new List<int>();
                for (int i = 2; i < indices.Count; i++)
                {
                    if (mode == 6)
                    {
                        triangles.Add(indices[0]);
                        triangles.Add(indices[i - 1]);
                    }
                    else
                    {
                        // Every other strip step swaps the first two vertices to keep the front face.
                        bool odd = (i & 1) != 0;
                        triangles.Add(indices[odd ? i - 1 : i - 2]);
                        triangles.Add(indices[odd ? i - 2 : i - 1]);
                    }
                    triangles.Add(indices[i]);
                }
                return (SceneTopology.Triangles, triangles);
            default:
                throw new NotSupportedException($"Unsupported glTF primitive mode: {mode}.");
        }
    }

    // The sRGB byte of a linear channel: the standard sRGB transfer function, then the nearest byte.
    private static byte Srgb(double linear)
    {
        double c = Math.Clamp(linear, 0, 1);
        return Byte(c <= 0.0031308 ? 12.92 * c : 1.055 * Math.Pow(c, 1 / 2.4) - 0.055);
    }

    private static byte Byte(double value) => (byte)Math.Round(Math.Clamp(value, 0, 1) * 255, MidpointRounding.AwayFromZero);

    // glTF is Y-up; the viewer model is Z-up: (x, y, z) becomes (x, -z, y).
    private static readonly Transform3d YupToZup = new(new Vector3d(1, 0, 0), new Vector3d(0, 0, 1), new Vector3d(0, -1, 0), Vector3d.Zero);

    private static Transform3d ReadNodeTransform(JsonElement node)
    {
        if (node.TryGetProperty("matrix", out var m))
        {
            var v = m.EnumerateArray().Select(e => e.GetDouble()).ToArray();
            if (v.Length != 16) throw new InvalidDataException("glTF node matrix must have 16 elements.");
            // Column-major: columns 0..2 are the axes, column 3 the translation.
            return new Transform3d(new(v[0], v[1], v[2]), new(v[4], v[5], v[6]), new(v[8], v[9], v[10]), new(v[12], v[13], v[14]));
        }

        var t = ReadVector(node, "translation", 3, [0, 0, 0]);
        var r = ReadVector(node, "rotation", 4, [0, 0, 0, 1]);
        var s = ReadVector(node, "scale", 3, [1, 1, 1]);

        double len = Math.Sqrt(r[0] * r[0] + r[1] * r[1] + r[2] * r[2] + r[3] * r[3]);
        if (len < 1e-12) throw new InvalidDataException("glTF node rotation quaternion has zero length.");
        double x = r[0] / len, y = r[1] / len, z = r[2] / len, w = r[3] / len;

        return new Transform3d(
            new Vector3d(1 - 2 * (y * y + z * z), 2 * (x * y + z * w), 2 * (x * z - y * w)) * s[0],
            new Vector3d(2 * (x * y - z * w), 1 - 2 * (x * x + z * z), 2 * (y * z + x * w)) * s[1],
            new Vector3d(2 * (x * z + y * w), 2 * (y * z - x * w), 1 - 2 * (x * x + y * y)) * s[2],
            new Vector3d(t[0], t[1], t[2]));
    }

    private static double[] ReadVector(JsonElement node, string name, int length, double[] fallback)
    {
        if (!node.TryGetProperty(name, out var el)) return fallback;
        var v = el.EnumerateArray().Select(e => e.GetDouble()).ToArray();
        if (v.Length != length) throw new InvalidDataException($"glTF node {name} must have {length} elements.");
        return v;
    }

    private static List<Vector3d> ReadVec3Accessor(string attribute,
        int accIndex, JsonElement[] accessors, JsonElement[] bufferViews, GlbBin bin, ref long implicitBytesRemaining)
    {
        if (accIndex < 0 || accIndex >= accessors.Length) return [];
        var accessor = accessors[accIndex];

        // Only float VEC3 values are read; quantized ones (KHR_mesh_quantization) would be read as floats.
        bool isVec3 = accessor.TryGetProperty("type", out var type) && type.ValueEquals("VEC3");
        bool isFloat = accessor.TryGetProperty("componentType", out var componentType)
            && TryGetGltfInt(componentType, out int component) && component == 5126;
        if (!isVec3 || !isFloat)
            throw new NotSupportedException($"glTF {attribute} accessors must be float VEC3; quantized or other formats are not supported.");

        return ReadAccessor(accessor, bufferViews, bin, 12, useStride: true, ref implicitBytesRemaining,
            static element => new Vector3d(
                BinaryPrimitives.ReadSingleLittleEndian(element),
                BinaryPrimitives.ReadSingleLittleEndian(element[4..]),
                BinaryPrimitives.ReadSingleLittleEndian(element[8..])));
    }

    private static byte[] ReadPointColors(int accIndex, int vertexCount, Vector3d factor,
        JsonElement[] accessors, JsonElement[] bufferViews, GlbBin bin, ref long implicitBytesRemaining)
    {
        if (accIndex < 0 || accIndex >= accessors.Length)
            throw new InvalidDataException("glTF point color accessor is missing.");
        var accessor = accessors[accIndex];
        if (ReadGltfInt(accessor.GetProperty("count"), "accessor.count") != vertexCount)
            throw new InvalidDataException("glTF point color count does not match its positions.");
        int components = accessor.GetProperty("type").GetString() switch
        {
            "VEC3" => 3,
            "VEC4" => 4,
            _ => throw new InvalidDataException("glTF point colors require VEC3 or VEC4."),
        };
        int componentType = ReadGltfInt(accessor.GetProperty("componentType"), "accessor.componentType");
        bool normalized = accessor.TryGetProperty("normalized", out var flag) && flag.GetBoolean();
        int width = componentType switch
        {
            5121 when normalized => 1,
            5123 when normalized => 2,
            5126 => 4,
            _ => throw new NotSupportedException("glTF point colors require float or normalized unsigned byte/short values."),
        };

        // The point payload has RGB only; a VEC4's alpha is not a separate point channel.
        var samples = ReadAccessor(accessor, bufferViews, bin, width * components, useStride: true,
            ref implicitBytesRemaining, element => new RgbaColor(
                Srgb(ReadComponent(element) * factor.X),
                Srgb(ReadComponent(element[width..]) * factor.Y),
                Srgb(ReadComponent(element[(2 * width)..]) * factor.Z)));
        var colors = new byte[checked(samples.Count * 3)];
        for (int i = 0; i < samples.Count; i++)
        {
            colors[3 * i] = samples[i].R;
            colors[3 * i + 1] = samples[i].G;
            colors[3 * i + 2] = samples[i].B;
        }
        return colors;

        double ReadComponent(ReadOnlySpan<byte> component) => componentType switch
        {
            5121 => component[0] / 255.0,
            5123 => BinaryPrimitives.ReadUInt16LittleEndian(component) / 65535.0,
            _ => Math.Clamp(BinaryPrimitives.ReadSingleLittleEndian(component), 0, 1),
        };
    }

    private static List<int> ReadIndicesAccessor(
        int accIndex, JsonElement[] accessors, JsonElement[] bufferViews, GlbBin bin, ref long implicitBytesRemaining)
    {
        if (accIndex < 0 || accIndex >= accessors.Length) return [];
        var accessor = accessors[accIndex];
        int width = IndexWidth(ReadGltfInt(accessor.GetProperty("componentType"), "accessor.componentType"));
        if (width == 0) return [];
        return ReadAccessor(accessor, bufferViews, bin, width, useStride: false, ref implicitBytesRemaining,
            element => (int)ReadIndex(element, width));
    }

    private static List<T> ReadAccessor<T>(JsonElement accessor, JsonElement[] bufferViews, GlbBin bin,
        int width, bool useStride, ref long implicitBytesRemaining, ElementReader<T> read) where T : struct
    {
        int count = ReadGltfInt(accessor.GetProperty("count"), "accessor.count");
        if (count <= 0 || count > Array.MaxLength)
            throw new InvalidDataException("Invalid glTF accessor count.");

        int start = 0;
        int stride = width;
        bool hasBase = accessor.TryGetProperty("bufferView", out var viewIndex);
        if (hasBase)
        {
            var view = GetBufferView(ReadGltfInt(viewIndex, "accessor.bufferView"), bufferViews);
            if (useStride && view.TryGetProperty("byteStride", out var bs)) stride = ReadGltfInt(bs, "bufferView.byteStride");
            start = AccessorStart(accessor, view, bin.Length, count, width, stride);
        }

        var sparse = accessor.TryGetProperty("sparse", out var data)
            ? ValidateSparse(data, bufferViews, bin, count, width)
            : default;
        if (!hasBase) ReserveImplicitAccessorBytes<T>(count, ref implicitBytesRemaining);

        var list = new List<T>(count);
        if (hasBase)
        {
            if (bin.Contiguous is { } array)
            {
                for (int i = 0; i < count; i++) list.Add(read(array.AsSpan(start + i * stride, width)));
            }
            else
            {
                for (int i = 0; i < count; i++) list.Add(read(bin.Slice(start + i * stride, width)));
            }
        }
        else
        {
            for (int i = 0; i < count; i++) list.Add(default);
        }

        for (int i = 0; i < sparse.Count; i++)
        {
            int slot = (int)ReadIndex(bin.Slice(sparse.IndexStart + i * sparse.IndexWidth, sparse.IndexWidth), sparse.IndexWidth);
            list[slot] = read(bin.Slice(sparse.ValueStart + i * width, width));
        }
        return list;
    }

    // Zero-filled accessors can be much larger in memory than the input that describes them.
    internal static void ReserveImplicitAccessorBytes<T>(int count, ref long remaining) where T : struct
    {
        long bytes = (long)count * Unsafe.SizeOf<T>();
        if (bytes > remaining)
            throw new InvalidDataException("Zero-filled glTF accessors exceed the 256 MiB decoded geometry limit.");
        remaining -= bytes;
    }

    private static (int Count, int IndexStart, int IndexWidth, int ValueStart) ValidateSparse(
        JsonElement sparse, JsonElement[] bufferViews, GlbBin bin, int accessorCount, int valueWidth)
    {
        int count = ReadGltfInt(sparse.GetProperty("count"), "sparse.count");
        var indices = sparse.GetProperty("indices");
        var values = sparse.GetProperty("values");
        int indexWidth = IndexWidth(ReadGltfInt(indices.GetProperty("componentType"), "sparse.indices.componentType"));
        if (indexWidth == 0 || count <= 0 || count > accessorCount)
            throw new InvalidDataException("Invalid glTF sparse accessor count or index component type.");

        var indexView = GetBufferView(ReadGltfInt(indices.GetProperty("bufferView"), "sparse.indices.bufferView"), bufferViews);
        var valueView = GetBufferView(ReadGltfInt(values.GetProperty("bufferView"), "sparse.values.bufferView"), bufferViews);
        int indexStart = AccessorStart(indices, indexView, bin.Length, count, indexWidth, indexWidth);
        int valueStart = AccessorStart(values, valueView, bin.Length, count, valueWidth, valueWidth);
        int previous = -1;
        for (int i = 0; i < count; i++)
        {
            uint index = ReadIndex(bin.Slice(indexStart + i * indexWidth, indexWidth), indexWidth);
            if (index >= accessorCount || index <= previous)
                throw new InvalidDataException("glTF sparse accessor indices must be strictly increasing and in range.");
            previous = (int)index;
        }
        return (count, indexStart, indexWidth, valueStart);
    }

    private static JsonElement GetBufferView(int index, JsonElement[] bufferViews)
    {
        if (index < 0 || index >= bufferViews.Length)
            throw new InvalidDataException("glTF accessor references a missing buffer view.");
        var view = bufferViews[index];
        if (ReadGltfInt(view.GetProperty("buffer"), "bufferView.buffer") != 0)
            throw new InvalidDataException("glTF geometry must use the embedded binary buffer.");
        return view;
    }

    private static int AccessorStart(JsonElement data, JsonElement view, int binLength, int count, int width, int stride)
    {
        int viewOffset = ByteOffset(view);
        int offset = ByteOffset(data);
        long length = (long)(count - 1) * stride + width;
        int viewLength = ReadGltfInt(view.GetProperty("byteLength"), "bufferView.byteLength");
        if (stride < width || viewOffset < 0 || offset < 0 || offset + length > viewLength
            || (long)viewOffset + viewLength > binLength)
            throw new InvalidDataException("glTF accessor data exceeds its buffer view.");
        return viewOffset + offset;
    }

    private static int ByteOffset(JsonElement data) => data.TryGetProperty("byteOffset", out var offset) ? ReadGltfInt(offset, "byteOffset") : 0;

    private static int ReadGltfInt(JsonElement token, string property)
    {
        if (TryGetGltfInt(token, out int value)) return value;
        throw new InvalidDataException($"glTF {property} must be a 32-bit integer.");
    }

    private const int ChunkStep = 1 << 20;

    /// <summary>
    /// Reads a chunk of <paramref name="length"/> bytes that must fit in the <paramref name="room"/> the declared GLB
    /// length leaves. A seekable stream must hold the bytes before one exact array is allocated; on a forward-only
    /// stream a chunk over 1 MiB is read in 1 MiB steps, so a tiny input that declares a huge chunk fails as
    /// truncated without allocating the declared size first.
    /// </summary>
    private static GlbBin ReadBinChunk(Stream stream, uint length, long room) => new(ReadBlocks(stream, length, room, "BIN"), (int)length);

    /// <summary>
    /// Reads the JSON chunk into one exact array, which the JSON parser needs to parse it without a second copy. A
    /// seekable stream that holds the bytes, or a chunk of at most 1 MiB, is read straight into it. On a forward-only
    /// stream a larger chunk is read into a buffer that starts at 1 MiB and doubles as the bytes arrive, so a tiny
    /// input that declares a huge chunk fails as truncated without allocating the declared size; once a quarter of
    /// the chunk has arrived the exact array is allocated, and the buffer before it is dropped once its bytes are copied.
    /// </summary>
    internal static byte[] ReadJsonChunk(Stream stream, uint length, long room)
    {
        CheckChunk(stream, length, room, "JSON");
        if (length > Array.MaxLength)
        {
            throw new InvalidDataException($"GLB JSON chunk length {length} is larger than this importer can hold.");
        }

        if (stream.CanSeek || length <= ChunkStep)
        {
            var exact = new byte[length];
            ReadFully(stream, exact);
            return exact;
        }

        var buffer = new byte[ChunkStep];
        ReadFully(stream, buffer);
        int filled = buffer.Length;
        while (filled < length)
        {
            // Double until the buffer holds a quarter of the chunk, then take the exact length: the smaller buffers
            // add up to less than the chunk, and at most half of it is live beside the exact array.
            long size = (long)buffer.Length * 4 >= length ? length : (long)buffer.Length * 2;
            var next = new byte[(int)size];
            buffer.AsSpan(0, filled).CopyTo(next);
            buffer = next;
            ReadFully(stream, buffer.AsSpan(filled));
            filled = buffer.Length;
        }

        return buffer;
    }

    /// <summary>
    /// Reads a chunk into one exact array when a seekable stream shows it is all there or it is at most 1 MiB, and
    /// otherwise into 1 MiB blocks as they arrive, so a forward-only input that declares a huge chunk fails as
    /// truncated without allocating the declared size first, and a valid one is held once.
    /// </summary>
    private static List<byte[]> ReadBlocks(Stream stream, uint length, long room, string name)
    {
        CheckChunk(stream, length, room, name);
        if (length > Array.MaxLength)
        {
            throw new InvalidDataException($"GLB {name} chunk length {length} is larger than this importer can hold.");
        }

        if (length == 0) return [[]];
        if (stream.CanSeek || length <= ChunkStep)
        {
            var exact = new byte[length];
            ReadFully(stream, exact);
            return [exact];
        }

        var blocks = new List<byte[]>();
        long left = length;
        while (left > 0)
        {
            var block = new byte[(int)Math.Min(ChunkStep, left)];
            ReadFully(stream, block);
            blocks.Add(block);
            left -= block.Length;
        }

        return blocks;
    }

    /// <summary>Fills <paramref name="buffer"/>, reporting a stream that ends first as a truncated GLB. An exception
    /// the stream itself throws is not caught.</summary>
    private static void ReadFully(Stream stream, Span<byte> buffer)
    {
        while (!buffer.IsEmpty)
        {
            int read = stream.Read(buffer);
            if (read == 0) throw new InvalidDataException("GLB file is truncated.");
            buffer = buffer[read..];
        }
    }

    /// <summary>Steps over a complete chunk this importer does not read.</summary>
    private static void SkipChunk(Stream stream, uint length, long room)
    {
        CheckChunk(stream, length, room, "unknown");
        if (stream.CanSeek)
        {
            stream.Seek(length, SeekOrigin.Current);
            return;
        }

        var block = new byte[Math.Min(ChunkStep, length)];
        long left = length;
        while (left > 0)
        {
            int part = (int)Math.Min(block.Length, left);
            ReadFully(stream, block.AsSpan(0, part));
            left -= part;
        }
    }

    private static void CheckChunk(Stream stream, uint length, long room, string name)
    {
        if (length > room)
        {
            throw new InvalidDataException($"GLB {name} chunk length {length} exceeds the {Math.Max(room, 0)} bytes the file declares after it.");
        }

        if (length % 4 != 0)
        {
            throw new InvalidDataException($"GLB {name} chunk length {length} is not a multiple of 4.");
        }

        if (stream.CanSeek && length > stream.Length - stream.Position)
        {
            throw new InvalidDataException("GLB file is truncated.");
        }
    }

    private static bool TryGetGltfInt(JsonElement token, out int value)
    {
        value = 0;
        if (token.ValueKind != JsonValueKind.Number) return false;
        if (token.TryGetInt32(out value)) return true;

        // glTF integers may use fractions of zero and exponent notation. Work with decimal digits
        // so fractional values cannot round into a valid integer.
        var raw = token.GetRawText().AsSpan();
        bool negative = raw[0] == '-';
        if (negative) raw = raw[1..];
        int exponentIndex = raw.IndexOfAny('e', 'E');
        var mantissa = exponentIndex < 0 ? raw : raw[..exponentIndex];
        int point = mantissa.IndexOf('.');
        int fractionalDigits = point < 0 ? 0 : mantissa.Length - point - 1;
        var digits = point < 0 ? mantissa : string.Concat(mantissa[..point], mantissa[(point + 1)..]).AsSpan();
        digits = digits.TrimStart('0');
        if (digits.IsEmpty) return true;

        int exponent = 0;
        if (exponentIndex >= 0 && !int.TryParse(raw[(exponentIndex + 1)..], NumberStyles.AllowLeadingSign,
            CultureInfo.InvariantCulture, out exponent))
            return false;

        long zeros = (long)exponent - fractionalDigits;
        if (zeros < 0)
        {
            if (-zeros >= digits.Length || digits[^((int)-zeros)..].IndexOfAnyExcept('0') >= 0) return false;
            digits = digits[..^((int)-zeros)];
            zeros = 0;
        }
        if (digits.Length + zeros > 10) return false;

        Span<char> integer = stackalloc char[11];
        integer[0] = '-';
        int start = negative ? 1 : 0;
        int length = start + digits.Length + (int)zeros;
        digits.CopyTo(integer[start..]);
        integer[(start + digits.Length)..length].Fill('0');
        return int.TryParse(integer[..length], NumberStyles.AllowLeadingSign, CultureInfo.InvariantCulture, out value);
    }

    private static int IndexWidth(int componentType) => componentType switch { 5121 => 1, 5123 => 2, 5125 => 4, _ => 0 };

    private static uint ReadIndex(ReadOnlySpan<byte> index, int width) => width switch
    {
        1 => index[0],
        2 => BinaryPrimitives.ReadUInt16LittleEndian(index),
        _ => BinaryPrimitives.ReadUInt32LittleEndian(index),
    };

    /// <summary>Reads one accessor element from its bytes.</summary>
    private delegate T ElementReader<T>(ReadOnlySpan<byte> element);

    /// <summary>
    /// The BIN chunk, held as one array or as the 1 MiB blocks a forward-only stream delivered. An element that
    /// straddles two blocks is copied into a small scratch buffer, which the next <see cref="Slice"/> reuses.
    /// </summary>
    private sealed class GlbBin(List<byte[]> blocks, int length)
    {
        public static GlbBin Empty { get; } = new([[]], 0);

        private readonly byte[] _scratch = new byte[16];

        public int Length { get; } = length;

        /// <summary>The whole chunk when it is one array, so readers can index it directly.</summary>
        public byte[]? Contiguous { get; } = blocks.Count == 1 ? blocks[0] : null;

        public ReadOnlySpan<byte> Slice(int offset, int count)
        {
            if (blocks.Count == 1) return blocks[0].AsSpan(offset, count);

            int block = offset / ChunkStep;
            int start = offset % ChunkStep;
            if (start + count <= blocks[block].Length) return blocks[block].AsSpan(start, count);

            int first = blocks[block].Length - start;
            blocks[block].AsSpan(start, first).CopyTo(_scratch);
            blocks[block + 1].AsSpan(0, count - first).CopyTo(_scratch.AsSpan(first));
            return _scratch.AsSpan(0, count);
        }
    }
}
