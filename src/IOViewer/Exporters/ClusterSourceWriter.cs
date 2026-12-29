using System.Buffers;
using System.Buffers.Binary;
using System.Globalization;
using System.Runtime.InteropServices;
using System.Text.Json;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Exporters;

/// <summary>Writes a seekable mesh source for the clustered viewer's page builder.</summary>
public static class ClusterSourceWriter
{
    private const int RecordIndices = 8192 * 3;
    private const uint Signature = 0x33534d49; // IMS3
    private const uint SharedSignature = 0x34534d49; // IMS4

    // Each attribute keeps its own last paged list. Resident arrays never become a copy destination.
    private sealed class GeometryBuffer<T>
    {
        private T[] buffer = [];
        private IReadOnlyList<T>? loaded;

        public ReadOnlySpan<T> Read(IReadOnlyList<T> list)
        {
            if (list is T[] array) return array;
            if (ReferenceEquals(list, loaded)) return buffer.AsSpan(0, list.Count);
            loaded = list;
            return GeometryLists.Read(list, ref buffer);
        }
    }

    // Keep Transform3d.Apply's operation order without constructing intermediate vectors in the WASM vertex loops.
    [System.Runtime.CompilerServices.MethodImpl(System.Runtime.CompilerServices.MethodImplOptions.AggressiveInlining)]
    private static Vector3d Apply(in Transform3d transform, Vector3d p)
    {
        var x = transform.XAxis;
        var y = transform.YAxis;
        var z = transform.ZAxis;
        var offset = transform.Translation;
        return new(
            x.X * p.X + y.X * p.Y + z.X * p.Z + offset.X,
            x.Y * p.X + y.Y * p.Y + z.Y * p.Z + offset.Y,
            x.Z * p.X + y.Z * p.Y + z.Z * p.Z + offset.Z);
    }

    private readonly record struct MeshSize(int Vertices, int Indices, int? Normals, int? UVs);

    // Find possible copies while the positions are resident for the bounds calculation.
    private static (BoundingBox3d Bounds, Dictionary<int, int> Canonical) InspectGeometry(
        SceneDocument scene, Dictionary<int, SceneGeometry> geometries)
    {
        static MeshSize Size(SceneGeometry mesh) =>
            new(mesh.Vertices.Count, mesh.Indices.Count, mesh.Normals?.Count, mesh.UVs?.Count);

        // Link placements for this pass only. Writing still follows document order.
        var lastPlacement = new Dictionary<int, int>();
        var sizeCounts = new Dictionary<MeshSize, int>();
        var canonical = new Dictionary<int, int>();
        var previousPlacement = new int[scene.Instances.Count];
        for (int i = 0; i < scene.Instances.Count; i++)
        {
            int id = scene.Instances[i].GeometryId;
            ref int last = ref CollectionsMarshal.GetValueRefOrAddDefault(lastPlacement, id, out bool placed);
            previousPlacement[i] = last;
            last = i + 1;
            if (!placed && geometries.TryGetValue(id, out var mesh)
                && mesh.Topology == SceneTopology.Triangles && mesh.Vertices.Count >= 3)
            {
                canonical.Add(id, id);
                CollectionsMarshal.GetValueRefOrAddDefault(sizeCounts, Size(mesh), out _)++;
            }
        }

        double minX = double.PositiveInfinity, minY = double.PositiveInfinity, minZ = double.PositiveInfinity;
        double maxX = double.NegativeInfinity, maxY = double.NegativeInfinity, maxZ = double.NegativeInfinity;
        var firstByPosition = new Dictionary<(MeshSize, int), SceneGeometry>();
        var groups = new Dictionary<int, List<SceneGeometry>>();
        Vector3d[] buffer = [];
        foreach (var (id, placement) in lastPlacement)
        {
            // Only triangle meshes are written, so only they place the origin.
            if (!geometries.TryGetValue(id, out var geometry) || geometry.Topology != SceneTopology.Triangles) continue;
            var vertices = GeometryLists.Read(geometry.Vertices, ref buffer);
            if (vertices.IsEmpty) continue;
            if (canonical.ContainsKey(id))
            {
                var size = Size(geometry);
                if (sizeCounts[size] > 1)
                {
                    var hash = new HashCode();
                    foreach (var vertex in vertices) hash.Add(vertex);
                    var key = (size, hash.ToHashCode());
                    if (firstByPosition.TryGetValue(key, out var first))
                    {
                        if (!groups.TryGetValue(first.Id, out var group)) groups.Add(first.Id, group = [first]);
                        group.Add(geometry);
                    }
                    else firstByPosition.Add(key, geometry);
                }
            }

            Transform3d? previous = null;
            var projected = BoundingBox3d.Empty;
            for (int at = placement; at != 0; at = previousPlacement[at - 1])
            {
                var transform = scene.Instances[at - 1].Transform ?? Transform3d.Identity;
                if (previous is not { } last || !ViewerPayloadWriter.SameAxes(last, transform))
                {
                    previous = transform;
                    projected = ViewerPayloadWriter.ProjectBounds(vertices, transform);
                }
                // Translation is the last operation in Apply and preserves the order of each axis.
                var min = projected.Min + transform.Translation;
                var max = projected.Max + transform.Translation;
                minX = Math.Min(minX, min.X); minY = Math.Min(minY, min.Y); minZ = Math.Min(minZ, min.Z);
                maxX = Math.Max(maxX, max.X); maxY = Math.Max(maxY, max.Y); maxZ = Math.Max(maxZ, max.Z);
            }
        }
        FindEqualMeshes(groups, canonical);
        return (new BoundingBox3d(new(minX, minY, minZ), new(maxX, maxY, maxZ)), canonical);
    }

    // shortcut: share translations within each baked linear transform, until streamed draws carry full matrices.
    private readonly record struct ShapeKey(int Geometry, Vector3d X, Vector3d Y, Vector3d Z);
    private readonly record struct ShapeRecord(long Offset, BoundingBox3d Bounds, int Vertices, int Indices, bool Closed);

    internal static (long Triangles, int Skipped) Save(ViewerDocument doc, string target, HtmlViewerOptions options)
    {
        string path = Path.GetFullPath(target);
        string temporary = Path.Combine(Path.GetDirectoryName(path)!, $".ioviewer-{Guid.NewGuid():N}.tmp");
        try
        {
            (long Triangles, int Skipped) result;
            using (var stream = new FileStream(temporary, FileMode.CreateNew, FileAccess.Write, FileShare.None, 65536))
                result = ExportCore(doc, stream, options);
            File.Move(temporary, path);
            return result;
        }
        finally
        {
            File.Delete(temporary);
        }
    }

    /// <summary>Writes an IMS mesh source and returns the number of triangles. The fresh destination must be
    /// writable and seekable. The caller retains ownership of the stream.</summary>
    public static long Export(ViewerDocument document, Stream destination, HtmlViewerOptions? options = null)
        => ExportCore(document, destination, options).Triangles;

    /// <summary>Writes the element property records that <see cref="Export"/> puts at the end of its source, so that a host can
    /// export without <see cref="HtmlViewerOptions.IncludeProperties"/>, show the model, and add the properties afterwards.
    /// Each record is the element ID (int64), the length of the JSON (int32), both little-endian, and the JSON in UTF-8.</summary>
    public static void WriteProperties(ViewerDocument document, Stream destination)
    {
        ArgumentNullException.ThrowIfNull(document);
        ArgumentNullException.ThrowIfNull(destination);
        using var writer = new BinaryWriter(destination, System.Text.Encoding.UTF8, leaveOpen: true);
        WriteElements(document.Scene, writer);
    }

    private static (long Triangles, int Skipped) ExportCore(
        ViewerDocument document, Stream destination, HtmlViewerOptions? options)
    {
        ArgumentNullException.ThrowIfNull(document);
        ArgumentNullException.ThrowIfNull(destination);
        if (!destination.CanWrite || !destination.CanSeek || destination.Length != 0 || destination.Position != 0)
            throw new ArgumentException("Use an empty, writable, seekable stream.", nameof(destination));

        using var writer = new BinaryWriter(destination, System.Text.Encoding.UTF8, leaveOpen: true);
        return Write(document, writer, options ?? new HtmlViewerOptions());
    }

    private static (long Triangles, int Skipped) Write(ViewerDocument doc, BinaryWriter writer, HtmlViewerOptions options)
    {
        var scene = doc.Scene;
        var geometries = scene.Geometries.ToDictionary(geometry => geometry.Id);
        var materials = scene.Materials.ToDictionary(material => material.Id);
        var textures = scene.Textures.Select((texture, index) => (texture.Id, index)).ToDictionary(texture => texture.Id, texture => texture.index);
        var (bounds, canonical) = InspectGeometry(scene, geometries);
        ShapeKey Key(SceneInstance instance, Transform3d t) => new(canonical[instance.GeometryId], t.XAxis, t.YAxis, t.ZAxis);
        var uses = new Dictionary<ShapeKey, int>();
        int skipped = 0;
        foreach (var instance in scene.Instances)
        {
            if (!geometries.TryGetValue(instance.GeometryId, out var geometry))
                throw new InvalidDataException($"Missing geometry {instance.GeometryId}.");
            if (geometry.Topology != SceneTopology.Triangles)
            {
                skipped++;
                continue;
            }
            if (!canonical.ContainsKey(instance.GeometryId)) continue;
            var key = Key(instance, instance.Transform ?? Transform3d.Identity);
            uses[key] = uses.GetValueOrDefault(key) + 1;
        }
        var templates = uses.Where(entry => entry.Value > 1).ToDictionary(entry => entry.Key, _ => new List<ShapeRecord>());
        bool sharedFormat = templates.Count > 0;
        var closed = new Dictionary<int, bool>();
        var origin = bounds.IsEmpty ? Vector3d.Zero : bounds.Center;
        if (!double.IsFinite(origin.X) || !double.IsFinite(origin.Y) || !double.IsFinite(origin.Z))
            throw new InvalidDataException("Non-finite scene origin.");
        writer.Write(sharedFormat ? SharedSignature : Signature);
        writer.Write(origin.X);
        writer.Write(origin.Y);
        writer.Write(origin.Z);
        long directoryOffset = writer.BaseStream.Position;
        writer.Write(0L);
        // A vertex keeps its slot within one record; a stamp per vertex tells which record the slot belongs to.
        int[] slotOf = [], stampOf = [];
        int generation = 0;
        int[] sourceOf = [], indices = [];
        byte[] payload = [];
        var vertices = new GeometryBuffer<Vector3d>();
        var normals = new GeometryBuffer<Vector3d>();
        var sourceIndices = new GeometryBuffer<int>();
        var uvs = new GeometryBuffer<Vector2d>();
        long triangles = 0;
        foreach (var instance in scene.Instances)
        {
            var geometry = geometries[instance.GeometryId];
            if (geometry.Topology != SceneTopology.Triangles) continue;
            var material = instance.MaterialId is int id ? materials.GetValueOrDefault(id) : null;
            var color = instance.Color ?? material?.Color ?? new RgbaColor(200, 200, 200);
            int texture = material?.TextureId is int textureId && geometry.UVs?.Count == geometry.Vertices.Count
                ? textures.GetValueOrDefault(textureId, -1) : -1;
            var transform = instance.Transform ?? Transform3d.Identity;
            var rebased = transform with { Translation = transform.Translation - origin };
            var template = canonical.ContainsKey(geometry.Id) ? templates.GetValueOrDefault(Key(instance, transform)) : null;
            bool hasNormals = geometry.Normals?.Count == geometry.Vertices.Count;
            bool hasUvs = geometry.UVs?.Count == geometry.Vertices.Count;
            var shift = Vector3d.Zero;
            if (template is not null && SharedTranslation(vertices.Read(geometry.Vertices), rebased) is { } translation)
            {
                shift = translation;
                if (template.Count > 0)
                {
                    foreach (var record in template)
                    {
                        WriteHeader(record.Bounds, record.Vertices, record.Indices, record.Closed, record.Offset);
                        triangles += record.Indices / 3;
                    }
                    continue;
                }
                rebased = transform with { Translation = Vector3d.Zero };
            }
            else template = null;
            var nx = Vector3d.Cross(transform.YAxis, transform.ZAxis);
            var ny = Vector3d.Cross(transform.ZAxis, transform.XAxis);
            var nz = Vector3d.Cross(transform.XAxis, transform.YAxis);
            bool mirrored = Vector3d.Dot(transform.XAxis, nx) < 0;
            bool hasIndices = geometry.Indices.Count != 0;
            int count = hasIndices ? geometry.Indices.Count : geometry.Vertices.Count / 3 * 3;
            if (count % 3 != 0) throw new InvalidDataException($"Invalid triangle indices in geometry {geometry.Id}.");
            var vertexArray = vertices.Read(geometry.Vertices);
            var indexArray = hasIndices ? sourceIndices.Read(geometry.Indices) : default;
            // FindEqualMeshes compares the complete local mesh. Rotation and translation do not change edge pairing.
            int meshId = canonical.GetValueOrDefault(geometry.Id, geometry.Id);
            // Welding finishes before the first record assigns slots for this placement.
            if ((hasIndices || count >= 12) && slotOf.Length < vertexArray.Length)
                slotOf = new int[vertexArray.Length];
            if (!closed.TryGetValue(meshId, out bool solid))
                closed.Add(meshId, solid = count >= 12 && IsClosed(vertexArray, indexArray, count, slotOf.AsSpan(0, vertexArray.Length)));
            bool useUvs = texture >= 0 || (template is not null && hasUvs);
            var normalArray = hasNormals ? normals.Read(geometry.Normals!) : default;
            var uvArray = useUvs ? uvs.Read(geometry.UVs!) : default;
            for (int start = 0; start < count; )
            {
                int length = Math.Min(RecordIndices, count - start);
                var box = BoundingBox3d.Empty;
                int vertexCount = length;
                if (hasIndices)
                {
                    generation++;
                    if (stampOf.Length < vertexArray.Length)
                        stampOf = new int[vertexArray.Length];
                    // Number vertices in first-use order so each attribute can go straight to its final offset.
                    if (indices.Length < length)
                    {
                        int capacity = Math.Min(RecordIndices, Math.Max(length, 2 * indices.Length));
                        sourceOf = new int[capacity];
                        indices = new int[capacity];
                    }
                    vertexCount = 0;
                    for (int i = 0; i < length; i++)
                    {
                        int index = indexArray[start + Corner(i, mirrored)];
                        if ((uint)index >= (uint)vertexArray.Length)
                            throw new InvalidDataException($"Invalid vertex index in geometry {geometry.Id}.");
                        if (stampOf[index] != generation)
                        {
                            stampOf[index] = generation;
                            slotOf[index] = vertexCount;
                            sourceOf[vertexCount++] = index;
                        }
                        indices[i] = slotOf[index];
                    }
                }
                else if (start + length > vertexArray.Length)
                    throw new InvalidDataException($"Invalid vertex index in geometry {geometry.Id}.");

                int positionAt = 0;
                int normalAt = vertexCount * 3 * sizeof(float);
                int indexAt = hasNormals ? 2 * normalAt : normalAt;
                int uvAt = indexAt + length * sizeof(int);
                int bytes = uvAt + (useUvs ? vertexCount * 2 * sizeof(float) : 0);
                if (payload.Length < bytes) payload = new byte[bytes];
                for (int i = 0; i < vertexCount; i++)
                {
                    int index = hasIndices ? sourceOf[i] : start + Corner(i, mirrored);
                    var p = template is null ? vertexArray[index] : vertexArray[index] - vertexArray[0];
                    var point = RoundPoint(Apply(rebased, p));
                    box = box.Encapsulate(point);
                    positionAt = Put(payload, positionAt, point);
                    if (hasNormals)
                    {
                        var n = normalArray[index];
                        // In coordinates, because the browser build calls every operator of the vector type for each vertex.
                        double sign = mirrored ? -1 : 1;
                        var normal = new Vector3d((nx.X * n.X + ny.X * n.Y + nz.X * n.Z) * sign,
                            (nx.Y * n.X + ny.Y * n.Y + nz.Y * n.Z) * sign, (nx.Z * n.X + ny.Z * n.Y + nz.Z * n.Z) * sign).Normalized();
                        normalAt = Put(payload, normalAt, normal);
                    }
                    if (useUvs)
                    {
                        var uv = uvArray[index];
                        if (!float.IsFinite((float)uv.X) || !float.IsFinite((float)uv.Y))
                            throw new InvalidDataException($"Non-finite UV in geometry {geometry.Id}.");
                        BinaryPrimitives.WriteSingleLittleEndian(payload.AsSpan(uvAt), (float)uv.X);
                        BinaryPrimitives.WriteSingleLittleEndian(payload.AsSpan(uvAt + sizeof(float)), (float)uv.Y);
                        uvAt += 2 * sizeof(float);
                    }
                }
                if (hasIndices && BitConverter.IsLittleEndian)
                    MemoryMarshal.AsBytes(indices.AsSpan(0, length)).CopyTo(payload.AsSpan(indexAt));
                else
                {
                    for (int i = 0; i < length; i++)
                    {
                        BinaryPrimitives.WriteInt32LittleEndian(payload.AsSpan(indexAt), hasIndices ? indices[i] : i);
                        indexAt += sizeof(int);
                    }
                }
                long offset = template is null ? -1 : writer.BaseStream.Position;
                template?.Add(new ShapeRecord(offset, box, vertexCount, length, solid));
                WriteHeader(box, vertexCount, length, solid, offset);
                writer.Write(payload, 0, bytes);
                triangles += length / 3;
                start += length;
            }

            static int Corner(int i, bool mirrored) => mirrored && i % 3 != 0 ? i + (i % 3 == 1 ? 1 : -1) : i;

            void WriteHeader(BoundingBox3d box, int vertexCount, int indexCount, bool isClosed, long shapeOffset)
            {
                WriteVector(writer, template is null ? box.Min : RoundBounds(box.Min + shift, false));
                WriteVector(writer, template is null ? box.Max : RoundBounds(box.Max + shift, true));
                writer.Write(vertexCount);
                writer.Write(indexCount);
                writer.Write(color.R);
                writer.Write(color.G);
                writer.Write(color.B);
                writer.Write(color.A);
                writer.Write(hasNormals ? 1 : 0);
                writer.Write(instance.ElementId);
                writer.Write(texture);
                writer.Write((isClosed ? 1 : 0) | (sharedFormat && (texture >= 0 || (template is not null && hasUvs)) ? 2 : 0));
                if (sharedFormat)
                {
                    writer.Write(shapeOffset);
                    WriteVector(writer, shift);
                }
            }
        }
        if (triangles == 0) throw new InvalidDataException("The source contains no triangle geometry.");
        long geometryEnd = writer.BaseStream.Position;
        writer.BaseStream.Position = directoryOffset;
        writer.Write(geometryEnd);
        writer.BaseStream.Position = geometryEnd;
        writer.Write(0);
        ViewerPayloadWriter.WriteClusterReview(doc, options, origin, writer.BaseStream);
        long reviewEnd = writer.BaseStream.Position;
        writer.BaseStream.Position = geometryEnd;
        writer.Write(checked((int)(reviewEnd - geometryEnd - sizeof(int))));
        writer.BaseStream.Position = reviewEnd;
        if (options.IncludeProperties) WriteElements(scene, writer);
        return (triangles, skipped);
    }

    private static Vector3d? SharedTranslation(ReadOnlySpan<Vector3d> vertices, Transform3d rebased)
    {
        // Two float32 values can cancel and erase detail that the original world-space vertex retains.
        const double tolerance = GeometryQuantizer.Step / 2;
        static bool Preserved(double world, double local, double shift) =>
            Math.Abs((double)(float)world - (float)((float)local + shift)) <= tolerance;

        var anchor = vertices[0];
        var position = Apply(rebased, anchor);
        var shift = new Vector3d((float)position.X, (float)position.Y, (float)position.Z);
        var linear = rebased with { Translation = Vector3d.Zero };
        foreach (var vertex in vertices)
        {
            var world = Apply(rebased, vertex);
            var local = Apply(linear, vertex - anchor);
            if (!Preserved(world.X, local.X, shift.X) || !Preserved(world.Y, local.Y, shift.Y)
                || !Preserved(world.Z, local.Z, shift.Z)) return null;
        }
        return shift;
    }

    private static Vector3d RoundPoint(Vector3d p)
    {
        var point = new Vector3d((float)p.X, (float)p.Y, (float)p.Z);
        if (!double.IsFinite(point.X) || !double.IsFinite(point.Y) || !double.IsFinite(point.Z))
            throw new InvalidDataException("Non-finite vertex or placement in clustered geometry.");
        return point;
    }

    private static Vector3d RoundBounds(Vector3d p, bool upper)
    {
        static float Outward(double value, bool upper)
        {
            var rounded = (float)value;
            return upper && rounded < value ? MathF.BitIncrement(rounded)
                : !upper && rounded > value ? MathF.BitDecrement(rounded) : rounded;
        }
        RoundPoint(p);
        return new(Outward(p.X, upper), Outward(p.Y, upper), Outward(p.Z, upper));
    }

    // Load the remaining attributes only for meshes with matching sizes and position hashes.
    // Both hashes are filters. Only a complete comparison can share a shape.
    private static void FindEqualMeshes(Dictionary<int, List<SceneGeometry>> groups, Dictionary<int, int> canonical)
    {
        Vector3d[] vertices = [], otherVertices = [], normals = [], otherNormals = [];
        int[] indices = [], otherIndices = [];
        Vector2d[] uvs = [], otherUvs = [];
        foreach (var group in groups.Values)
        {
            var candidates = new Dictionary<int, List<SceneGeometry>>();
            foreach (var mesh in group)
            {
                var meshIndices = GeometryLists.Read(mesh.Indices, ref indices);
                var meshNormals = mesh.Normals is { } normalList ? GeometryLists.Read(normalList, ref normals) : default;
                var meshUvs = mesh.UVs is { } uvList ? GeometryLists.Read(uvList, ref uvs) : default;
                var hash = new HashCode();
                foreach (var index in meshIndices) hash.Add(index);
                foreach (var normal in meshNormals) hash.Add(normal);
                foreach (var uv in meshUvs) hash.Add(uv);
                var key = hash.ToHashCode();
                if (!candidates.TryGetValue(key, out var matches))
                {
                    candidates.Add(key, [mesh]);
                    continue;
                }
                var meshVertices = GeometryLists.Read(mesh.Vertices, ref vertices);
                SceneGeometry? equal = null;
                foreach (var candidate in matches)
                {
                    if (meshVertices.SequenceEqual(GeometryLists.Read(candidate.Vertices, ref otherVertices))
                        && meshIndices.SequenceEqual(GeometryLists.Read(candidate.Indices, ref otherIndices))
                        && Same(candidate.Normals, mesh.Normals, meshNormals, ref otherNormals)
                        && Same(candidate.UVs, mesh.UVs, meshUvs, ref otherUvs))
                    {
                        equal = candidate;
                        break;
                    }
                }
                if (equal is null) matches.Add(mesh);
                else canonical[mesh.Id] = equal.Id;
            }
        }

        static bool Same<T>(IReadOnlyList<T>? candidate, IReadOnlyList<T>? mesh, ReadOnlySpan<T> meshValues, scoped ref T[] buffer)
            where T : IEquatable<T> =>
            candidate is null ? mesh is null : mesh is not null && meshValues.SequenceEqual(GeometryLists.Read(candidate, ref buffer));
    }
    // Tessellation can duplicate vertices at normal and UV seams.
    private static bool IsClosed(ReadOnlySpan<Vector3d> points, ReadOnlySpan<int> indices, int count, Span<int> vertices)
    {
        // Cap the initial capacity: unindexed triangles repeat their positions, so the vertices can far outnumber them.
        var welded = new Dictionary<Vector3d, int>(Math.Min(vertices.Length, 1024));
        for (int i = 0; i < vertices.Length; i++)
        {
            var p = points[i];
            ref int id = ref CollectionsMarshal.GetValueRefOrAddDefault(welded, p, out bool found);
            if (!found) id = welded.Count - 1;
            vertices[i] = id;
        }
        if (welded.Count < 4) return false;
        // The two ends in one number: the browser build compares a tuple through its generic comparer. The hash of a long is
        // one half xor the other, almost the same for all edges of neighbours, so an odd factor spreads the keys and keeps them apart.
        // Cap the initial capacity: a repeated face rejects a mesh that is not closed after a few edges, while a closed
        // mesh grows the dictionary as its edges are visited.
        var edges = new Dictionary<long, int>(Math.Min(count / 2, 1024));
        int open = 0;
        bool AddEdge(int a, int b)
        {
            long key = unchecked((a < b ? ((long)a << 32) | (uint)b : ((long)b << 32) | (uint)a) * -7046029254386353131L);
            int direction = a < b ? 1 : -1;
            ref int previous = ref CollectionsMarshal.GetValueRefOrAddDefault(edges, key, out bool found);
            if (!found) { previous = direction; open++; return true; }
            // Keep a paired edge at zero so a third use still rejects the shell.
            if (previous != -direction) return false;
            previous = 0;
            open--;
            return true;
        }
        for (int i = 0; i < count; i += 3)
        {
            int a = i, b = i + 1, c = i + 2;
            if (!indices.IsEmpty) (a, b, c) = (indices[a], indices[b], indices[c]);
            if ((uint)a >= vertices.Length || (uint)b >= vertices.Length || (uint)c >= vertices.Length) return false;
            (a, b, c) = (vertices[a], vertices[b], vertices[c]);
            if (a != b && b != c && c != a && (!AddEdge(a, b) || !AddEdge(b, c) || !AddEdge(c, a))) return false;
        }
        return edges.Count != 0 && open == 0;
    }

    private static void WriteElements(SceneDocument scene, BinaryWriter writer)
    {
        var levels = scene.Levels.ToDictionary(level => level.Id);
        var properties = new ViewerProperties(scene);
        var buffer = new ArrayBufferWriter<byte>();
        using var json = new Utf8JsonWriter(buffer);
        foreach (var element in scene.Elements)
        {
            buffer.ResetWrittenCount();
            json.Reset(buffer);
            json.WriteStartObject();
            json.WriteString("id", element.Id.ToString(CultureInfo.InvariantCulture));
            json.WriteString("name", element.Name);
            json.WriteString("category", element.Category);
            json.WriteString("type", element.TypeName);
            json.WriteString("sourceId", element.SourceId);
            if (element.LevelId is int level && levels.TryGetValue(level, out var levelData)) json.WriteString("level", levelData.Name);
            json.WritePropertyName("properties");
            properties.Write(json, element);
            json.WriteEndObject();
            json.Flush();
            writer.Write(element.Id);
            writer.Write(buffer.WrittenCount);
            writer.Write(buffer.WrittenSpan);
        }
    }

    private static void WriteVector(BinaryWriter writer, Vector3d value)
    {
        writer.Write((float)value.X);
        writer.Write((float)value.Y);
        writer.Write((float)value.Z);
    }

    private static int Put(byte[] target, int at, Vector3d value)
    {
        BinaryPrimitives.WriteSingleLittleEndian(target.AsSpan(at), (float)value.X);
        BinaryPrimitives.WriteSingleLittleEndian(target.AsSpan(at + sizeof(float)), (float)value.Y);
        BinaryPrimitives.WriteSingleLittleEndian(target.AsSpan(at + 2 * sizeof(float)), (float)value.Z);
        return at + 3 * sizeof(float);
    }
}
