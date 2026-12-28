using System.Globalization;
using System.Text;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Importers;

/// <summary>
/// Imports Wavefront OBJ models (.obj) into a ViewerDocument whose scene has one model: each object or group
/// (<c>o</c>/<c>g</c>) becomes one element drawn by one geometry per topology (faces, lines and points),
/// containing only the vertices its primitives use, without changing the up axis. Complete face corner normals
/// are retained. Material (<c>.mtl</c>) files are not read.
/// </summary>
public static class ObjViewerImporter
{
    /// <exception cref="InvalidDataException">
    /// The OBJ data contains a malformed record or a required position reference that is invalid or not yet defined.
    /// </exception>
    public static ViewerDocument Load(string filePath)
    {
        ArgumentNullException.ThrowIfNull(filePath);
        using var fs = File.OpenRead(filePath);
        return Load(fs, Path.GetFileNameWithoutExtension(filePath), Path.GetFileName(filePath), filePath);
    }

    /// <exception cref="InvalidDataException">
    /// The OBJ data contains a malformed record or a required position reference that is invalid or not yet defined.
    /// </exception>
    public static ViewerDocument Load(Stream stream, string documentTitle = "Imported OBJ Model")
    {
        ArgumentNullException.ThrowIfNull(stream);
        return Load(stream, documentTitle, "model", null);
    }

    private static ViewerDocument Load(Stream stream, string documentTitle, string modelKey, string? path)
    {

        using var reader = new StreamReader(stream, System.Text.Encoding.UTF8);

        var vertices = new List<Vector3d>();
        var normals = new List<Vector3d>();
        var meshIndices = new List<Corner>();
        var lineIndices = new List<int>();
        var pointIndices = new List<int>();
        var currentMeshName = "DefaultMesh";
        var doc = new SceneDocument { Title = documentTitle };
        doc.Models.Add(new SceneModel { Id = 1, Key = modelKey, Name = documentTitle, Path = path, SourceFormat = "obj" });
        int elementCounter = 0;

        string? line;
        while ((line = reader.ReadLine()) is not null)
        {
            // Tokens are separated by any run of spaces or tabs.
            string trimmed = line.Trim();
            if (trimmed.Length == 0 || trimmed[0] == '#') continue;

            int tokenEnd = trimmed.AsSpan().IndexOfAny(' ', '\t');
            var kind = tokenEnd < 0 ? trimmed.AsSpan() : trimmed.AsSpan(0, tokenEnd);
            // The trailing continuation marker can immediately follow a keyword.
            if (tokenEnd < 0 && kind.EndsWith("\\"))
                kind = kind[..^1];
            bool named = kind.SequenceEqual("o") || kind.SequenceEqual("g");
            bool numeric = kind.SequenceEqual("v") || kind.SequenceEqual("vn") || kind.SequenceEqual("f") ||
                kind.SequenceEqual("l") || kind.SequenceEqual("p");
            if (!named && !numeric) continue;

            // Join logical OBJ records before splitting the tokens. Names keep their literal text.
            trimmed = ReadLogicalRecord(reader, trimmed, numeric);
            var parts = trimmed.Split(Separators, StringSplitOptions.RemoveEmptyEntries);
            switch (parts[0])
            {
                case "v":
                    // Dropping the record would shift every later face index onto the wrong vertex.
                    if (!TryParseVector(parts, out var vertex))
                        throw new InvalidDataException($"OBJ vertex record {vertices.Count + 1} cannot be read.");
                    vertices.Add(vertex);
                    break;
                case "vn":
                    // Keep the normal record's index even if it cannot supply a direction.
                    normals.Add(TryParseVector(parts, out var normal) ? NormalizeDirection(normal) : Vector3d.Zero);
                    break;
                case "f":
                    if (parts.Length < 4)
                        throw new InvalidDataException($"OBJ object '{currentMeshName}': face record has fewer than three corners.");
                    AddFace(parts, vertices, normals.Count, meshIndices, currentMeshName);
                    break;
                case "l":
                    // Each adjacent pair of vertices is one line segment.
                    int previous = -1;
                    for (int i = 1; i < parts.Length; i++)
                    {
                        int current = ParseRequiredVertexReference(parts[i], vertices.Count, currentMeshName, "line");
                        if (previous >= 0)
                        {
                            lineIndices.Add(previous);
                            lineIndices.Add(current);
                        }
                        previous = current;
                    }
                    break;
                case "p":
                    for (int i = 1; i < parts.Length; i++)
                    {
                        int point = ParseRequiredVertexReference(parts[i], vertices.Count, currentMeshName, "point");
                        pointIndices.Add(point);
                    }
                    break;
                case "o" or "g":
                    AddObject();
                    currentMeshName = parts.Length >= 2 ? trimmed.Substring(parts[0].Length).Trim() : "DefaultMesh";
                    break;
            }
        }

        AddObject();

        return new ViewerDocument(doc);

        // One element per object or group, with a placement for each of its primitive topologies.
        void AddObject()
        {
            if (meshIndices.Count == 0 && lineIndices.Count == 0 && pointIndices.Count == 0) return;

            int id = ++elementCounter;
            doc.Elements.Add(new SceneElement { Id = id, ModelId = 1, Name = currentMeshName, Category = "OBJ" });
            // SceneGeometry normals are all-or-none. Retain the existing position-only result
            // when any face corner does not supply a usable normal.
            bool hasNormals = meshIndices.All(c =>
                (uint)c.Normal < (uint)normals.Count && normals[c.Normal] != Vector3d.Zero);
            if (hasNormals)
            {
                // Different OBJ normal records can describe exactly the same normalized direction.
                // Compact those corners without welding distinct vertex records or real normal seams.
                AddGeometry(meshIndices.Count,
                    i => (meshIndices[i].Vertex, Direction: normals[meshIndices[i].Normal]),
                    static c => c.Vertex, static c => c.Direction, SceneTopology.Triangles, "face", id);
            }
            else
                AddGeometry(meshIndices.Count, i => meshIndices[i].Vertex, static v => v, null, SceneTopology.Triangles, "face", id);
            AddGeometry(lineIndices.Count, i => lineIndices[i], static v => v, null, SceneTopology.Lines, "line", id);
            AddGeometry(pointIndices.Count, i => pointIndices[i], static v => v, null, SceneTopology.Points, "point", id);
            meshIndices.Clear();
            lineIndices.Clear();
            pointIndices.Clear();
        }

        void AddGeometry<T>(int count, Func<int, T> keyAt, Func<T, int> vertexOf, Func<T, Vector3d>? normalOf,
            SceneTopology topology, string primitiveName, int elementId) where T : notnull
        {
            if (count == 0) return;

            // Compact each topology independently, keeping only the vertices its primitives use.
            var meshVertices = new List<Vector3d>();
            var meshNormals = normalOf is not null ? new List<Vector3d>() : null;
            var localIndex = new Dictionary<T, int>();
            var indices = new int[count];
            for (int i = 0; i < indices.Length; i++)
            {
                var key = keyAt(i);
                int v = vertexOf(key);
                if (v >= vertices.Count)
                {
                    throw new InvalidDataException($"OBJ object '{currentMeshName}': {primitiveName} vertex {v + 1} is outside the {vertices.Count} vertices read so far.");
                }

                if (!localIndex.TryGetValue(key, out int local))
                {
                    local = meshVertices.Count;
                    localIndex.Add(key, local);
                    meshVertices.Add(vertices[v]);
                    if (normalOf is not null) meshNormals!.Add(normalOf(key));
                }
                indices[i] = local;
            }

            int geometryId = doc.Geometries.Count + 1;
            doc.Geometries.Add(new SceneGeometry { Id = geometryId, Topology = topology, Vertices = meshVertices, Indices = indices, Normals = meshNormals });
            doc.Instances.Add(new SceneInstance { ElementId = elementId, GeometryId = geometryId, Color = new RgbaColor(180, 180, 180), Name = currentMeshName });
        }
    }

    // Match IOScene.Formats' bounded triangulation path, keeping the original face corner attributes.
    private const int MaxEarClippingVertices = 256;

    private static void AddFace(string[] parts, List<Vector3d> vertices, int normalCount, List<Corner> indices, string objectName)
    {
        int count = parts.Length - 1;
        if (count is > 3 and <= MaxEarClippingVertices)
        {
            Span<Corner> face = stackalloc Corner[count];
            for (int i = 0; i < count; i++)
            {
                face[i] = ParseCorner(parts[i + 1], vertices.Count, normalCount, objectName);
            }

            if (TryAddConcaveFace(face, vertices, indices)) return;
            for (int i = 2; i < count; i++)
                AddTriangle(face[0], face[i - 1], face[i], indices);
            return;
        }

        // Preserve the original fan for triangles, large faces and the fallback path.
        var first = ParseCorner(parts[1], vertices.Count, normalCount, objectName);
        var previous = ParseCorner(parts[2], vertices.Count, normalCount, objectName);
        for (int i = 3; i < parts.Length; i++)
        {
            var current = ParseCorner(parts[i], vertices.Count, normalCount, objectName);
            AddTriangle(first, previous, current, indices);
            previous = current;
        }
    }

    private static void AddTriangle(Corner first, Corner second, Corner third, List<Corner> indices)
    {
        indices.Add(first);
        indices.Add(second);
        indices.Add(third);
    }

    private static bool TryAddConcaveFace(ReadOnlySpan<Corner> face, List<Vector3d> vertices, List<Corner> indices)
    {
        int count = face.Length;
        // Sum the signed area vectors locally, then drop the dominant normal axis.
        // The original 3D positions and the face's authored order are used for output.
        var origin = vertices[face[0].Vertex];
        var normal = Vector3d.Zero;
        for (int i = 1; i < count - 1; i++)
            normal += Vector3d.Cross(vertices[face[i].Vertex] - origin, vertices[face[i + 1].Vertex] - origin);

        double nx = Math.Abs(normal.X), ny = Math.Abs(normal.Y), nz = Math.Abs(normal.Z);
        double dominant = Math.Max(nx, Math.Max(ny, nz));
        if (dominant == 0 || !double.IsFinite(dominant)) return false;
        int axis = nx == dominant ? 0 : ny == dominant ? 1 : 2;
        double winding = Math.Sign(axis == 0 ? normal.X : axis == 1 ? normal.Y : normal.Z);

        Span<(double X, double Y)> points = stackalloc (double, double)[count];
        for (int i = 0; i < count; i++)
        {
            var v = vertices[face[i].Vertex] - origin;
            points[i] = axis == 0 ? (v.Y, v.Z) : axis == 1 ? (v.Z, v.X) : (v.X, v.Y);
        }

        bool concave = false;
        for (int i = 0; i < count; i++)
            concave |= winding * Orient(points[(i + count - 1) % count], points[i], points[(i + 1) % count]) < 0;
        if (!concave) return false;

        // Buffer the result: a face that cannot be clipped still follows the original fallback,
        // without leaving partial triangles in the mesh.
        Span<int> ring = stackalloc int[count];
        Span<Corner> triangles = stackalloc Corner[(count - 2) * 3];
        for (int i = 0; i < count; i++) ring[i] = i;
        int written = 0;
        for (int remaining = count; remaining > 3; remaining--)
        {
            int ear = -1;
            for (int i = 0; i < remaining; i++)
            {
                int prev = ring[(i + remaining - 1) % remaining];
                int current = ring[i];
                int next = ring[(i + 1) % remaining];
                var (a, b, c) = (points[prev], points[current], points[next]);
                if (!(winding * Orient(a, b, c) > 0)) continue;

                bool blocked = false;
                for (int j = 0; j < remaining; j++)
                {
                    int other = ring[j];
                    if (other == prev || other == current || other == next) continue;
                    var p = points[other];
                    // A corner on the new diagonal blocks the ear too.
                    if (winding * Orient(a, b, p) >= 0 &&
                        winding * Orient(b, c, p) >= 0 &&
                        winding * Orient(c, a, p) >= 0)
                    {
                        blocked = true;
                        break;
                    }
                }

                if (blocked) continue;
                triangles[written++] = face[prev];
                triangles[written++] = face[current];
                triangles[written++] = face[next];
                ear = i;
                break;
            }

            if (ear < 0) return false;
            ring[(ear + 1)..remaining].CopyTo(ring[ear..]);
        }

        if (!(winding * Orient(points[ring[0]], points[ring[1]], points[ring[2]]) > 0)) return false;
        triangles[written++] = face[ring[0]];
        triangles[written++] = face[ring[1]];
        triangles[written] = face[ring[2]];
        foreach (var index in triangles) indices.Add(index);
        return true;
    }

    private static double Orient((double X, double Y) a, (double X, double Y) b, (double X, double Y) c) =>
        (b.X - a.X) * (c.Y - a.Y) - (b.Y - a.Y) * (c.X - a.X);

    private static string ReadLogicalRecord(TextReader reader, string line, bool stripComments)
    {
        StringBuilder? record = null;
        while (true)
        {
            int comment = stripComments ? line.IndexOf('#') : -1;
            var part = (comment < 0 ? line.AsSpan() : line.AsSpan(0, comment)).Trim();
            if (!part.EndsWith("\\"))
                return record is null ? (part.Length == line.Length ? line : part.ToString()) : record.Append(part).ToString();

            // A continuation separates tokens just as whitespace does on a single line.
            record ??= new StringBuilder();
            record.Append(part[..^1].TrimEnd()).Append(' ');
            line = reader.ReadLine() ?? throw new InvalidDataException("An OBJ record ends with an unfinished continuation.");
        }
    }

    private static readonly char[] Separators = [' ', '\t'];

    private static bool TryParseVector(string[] parts, out Vector3d vector)
    {
        if (parts.Length >= 4 &&
            double.TryParse(parts[1], NumberStyles.Float, CultureInfo.InvariantCulture, out double x) &&
            double.TryParse(parts[2], NumberStyles.Float, CultureInfo.InvariantCulture, out double y) &&
            double.TryParse(parts[3], NumberStyles.Float, CultureInfo.InvariantCulture, out double z))
        {
            vector = new Vector3d(x, y, z);
            return true;
        }

        vector = default;
        return false;
    }

    private readonly record struct Corner(int Vertex, int Normal);

    private static Corner ParseCorner(string token, int vertexCount, int normalCount, string objectName)
    {
        int firstSlash = token.IndexOf('/');
        int secondSlash = firstSlash < 0 ? -1 : token.IndexOf('/', firstSlash + 1);
        int normal = secondSlash < 0 ? -1 : ParseVertexReference(BeforeSlash(token.AsSpan(secondSlash + 1)), normalCount);
        // Resolve relative references at the face, rather than at the end of the object.
        if ((uint)normal >= (uint)normalCount) normal = -1;
        return new Corner(ParseRequiredVertexReference(token, vertexCount, objectName, "face"), normal);
    }

    private static Vector3d NormalizeDirection(Vector3d normal)
    {
        double scale = Math.Max(Math.Abs(normal.X), Math.Max(Math.Abs(normal.Y), Math.Abs(normal.Z)));
        if (!(scale > 0) || !double.IsFinite(scale)) return Vector3d.Zero;
        return new Vector3d(normal.X / scale, normal.Y / scale, normal.Z / scale).Normalized();
    }

    private static int ParseRequiredVertexReference(string token, int vertexCount, string objectName, string primitiveName)
    {
        var position = BeforeSlash(token.AsSpan());
        int vertex = IsSignedDecimalInteger(position) ? ParseVertexReference(position, vertexCount) : -1;
        if (vertex < 0)
            throw new InvalidDataException($"OBJ object '{objectName}': {primitiveName} has an invalid vertex reference.");
        if (vertex >= vertexCount)
            throw new InvalidDataException($"OBJ object '{objectName}': {primitiveName} vertex {vertex + 1} is outside the {vertexCount} vertices read so far.");
        return vertex;
    }

    private static bool IsSignedDecimalInteger(ReadOnlySpan<char> text)
    {
        if (text.Length == 0) return false;
        int start = text[0] is '+' or '-' ? 1 : 0;
        if (start == text.Length) return false;
        for (int i = start; i < text.Length; i++)
        {
            if (!char.IsAsciiDigit(text[i])) return false;
        }
        return true;
    }

    private static ReadOnlySpan<char> BeforeSlash(ReadOnlySpan<char> token)
    {
        int slash = token.IndexOf('/');
        return slash >= 0 ? token[..slash] : token;
    }

    private static int ParseVertexReference(ReadOnlySpan<char> number, int totalVerts)
    {
        if (int.TryParse(number, NumberStyles.Integer, CultureInfo.InvariantCulture, out int idx))
        {
            if (idx > 0) return idx - 1; // 1-based
            if (idx < 0) return totalVerts + idx; // negative relative
        }
        return -1;
    }
}
