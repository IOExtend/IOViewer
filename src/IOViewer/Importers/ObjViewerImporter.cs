using System.Globalization;
using System.Text;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Importers;

/// <summary>
/// Imports Wavefront OBJ models (.obj) into a ViewerDocument whose scene has one model: each object or group
/// (<c>o</c>/<c>g</c>) becomes one element drawn by one geometry per topology (faces, lines and points),
/// containing only the vertices its primitives use, without changing the up axis. Material (<c>.mtl</c>) files are not read.
/// </summary>
public static class ObjViewerImporter
{
    public static ViewerDocument Load(string filePath)
    {
        ArgumentNullException.ThrowIfNull(filePath);
        using var fs = File.OpenRead(filePath);
        return Load(fs, Path.GetFileNameWithoutExtension(filePath), Path.GetFileName(filePath), filePath);
    }

    public static ViewerDocument Load(Stream stream, string documentTitle = "Imported OBJ Model")
    {
        ArgumentNullException.ThrowIfNull(stream);
        return Load(stream, documentTitle, "model", null);
    }

    private static ViewerDocument Load(Stream stream, string documentTitle, string modelKey, string? path)
    {

        using var reader = new StreamReader(stream, System.Text.Encoding.UTF8);

        var vertices = new List<Vector3d>();
        var meshIndices = new List<int>();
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
            if (tokenEnd < 0 && kind.Length == 2 && kind[1] == '\\')
                kind = kind[..1];
            bool named = kind.SequenceEqual("o") || kind.SequenceEqual("g");
            bool numeric = kind.SequenceEqual("v") || kind.SequenceEqual("f") ||
                kind.SequenceEqual("l") || kind.SequenceEqual("p");
            if (!named && !numeric) continue;

            // Join logical OBJ records before splitting the tokens. Names keep their literal text.
            trimmed = ReadLogicalRecord(reader, trimmed, numeric);
            var parts = trimmed.Split(Separators, StringSplitOptions.RemoveEmptyEntries);
            switch (parts[0])
            {
                case "v":
                    if (TryParseVector(parts, out var vertex)) vertices.Add(vertex);
                    break;
                case "f":
                    if (parts.Length >= 4)
                        AddFace(parts, vertices, meshIndices);
                    break;
                case "l":
                    // Each adjacent pair of vertices is one line segment.
                    int previous = -1;
                    for (int i = 1; i < parts.Length; i++)
                    {
                        int current = ParseVertexReference(parts[i], vertices.Count);
                        if (previous >= 0 && current >= 0)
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
                        int point = ParseVertexReference(parts[i], vertices.Count);
                        if (point >= 0) pointIndices.Add(point);
                    }
                    break;
                case "o" or "g" when parts.Length >= 2:
                    AddObject();
                    currentMeshName = trimmed.Substring(parts[0].Length).Trim();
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
            AddGeometry(meshIndices, SceneTopology.Triangles, "face", id);
            AddGeometry(lineIndices, SceneTopology.Lines, "line", id);
            AddGeometry(pointIndices, SceneTopology.Points, "point", id);
        }

        void AddGeometry(List<int> primitiveIndices, SceneTopology topology, string primitiveName, int elementId)
        {
            if (primitiveIndices.Count == 0) return;

            // Compact each topology independently, keeping only the vertices its primitives use.
            var meshVertices = new List<Vector3d>();
            var localIndex = new Dictionary<int, int>();
            var indices = new int[primitiveIndices.Count];
            for (int i = 0; i < indices.Length; i++)
            {
                int v = primitiveIndices[i];
                if (v >= vertices.Count)
                {
                    throw new InvalidDataException($"OBJ object '{currentMeshName}': {primitiveName} vertex {v + 1} is outside the {vertices.Count} vertices read so far.");
                }

                if (!localIndex.TryGetValue(v, out int local))
                {
                    local = meshVertices.Count;
                    localIndex.Add(v, local);
                    meshVertices.Add(vertices[v]);
                }
                indices[i] = local;
            }

            int geometryId = doc.Geometries.Count + 1;
            doc.Geometries.Add(new SceneGeometry { Id = geometryId, Topology = topology, Vertices = meshVertices, Indices = indices });
            doc.Instances.Add(new SceneInstance { ElementId = elementId, GeometryId = geometryId, Color = new RgbaColor(180, 180, 180), Name = currentMeshName });
            primitiveIndices.Clear();
        }
    }

    // Match IOScene.Formats' bounded triangulation path, retaining this importer's position-only corners.
    private const int MaxEarClippingVertices = 256;

    private static void AddFace(string[] parts, List<Vector3d> vertices, List<int> indices)
    {
        int count = parts.Length - 1;
        if (count is > 3 and <= MaxEarClippingVertices)
        {
            Span<int> face = stackalloc int[count];
            bool allResolved = true;
            for (int i = 0; i < count; i++)
            {
                face[i] = ParseVertexReference(parts[i + 1], vertices.Count);
                allResolved &= (uint)face[i] < (uint)vertices.Count;
            }

            if (allResolved && TryAddConcaveFace(face, vertices, indices)) return;
            for (int i = 2; i < count; i++)
                AddTriangle(face[0], face[i - 1], face[i], indices);
            return;
        }

        // Preserve the original fan for triangles, large faces and the fallback path.
        int first = ParseVertexReference(parts[1], vertices.Count);
        int previous = ParseVertexReference(parts[2], vertices.Count);
        for (int i = 3; i < parts.Length; i++)
        {
            int current = ParseVertexReference(parts[i], vertices.Count);
            AddTriangle(first, previous, current, indices);
            previous = current;
        }
    }

    private static void AddTriangle(int first, int second, int third, List<int> indices)
    {
        if (first < 0 || second < 0 || third < 0) return;
        indices.Add(first);
        indices.Add(second);
        indices.Add(third);
    }

    private static bool TryAddConcaveFace(ReadOnlySpan<int> face, List<Vector3d> vertices, List<int> indices)
    {
        int count = face.Length;
        // Sum the signed area vectors locally, then drop the dominant normal axis.
        // The original 3D positions and the face's authored order are used for output.
        var origin = vertices[face[0]];
        var normal = Vector3d.Zero;
        for (int i = 1; i < count - 1; i++)
            normal += Vector3d.Cross(vertices[face[i]] - origin, vertices[face[i + 1]] - origin);

        double nx = Math.Abs(normal.X), ny = Math.Abs(normal.Y), nz = Math.Abs(normal.Z);
        double dominant = Math.Max(nx, Math.Max(ny, nz));
        if (dominant == 0 || !double.IsFinite(dominant)) return false;
        int axis = nx == dominant ? 0 : ny == dominant ? 1 : 2;
        double winding = Math.Sign(axis == 0 ? normal.X : axis == 1 ? normal.Y : normal.Z);

        Span<(double X, double Y)> points = stackalloc (double, double)[count];
        for (int i = 0; i < count; i++)
        {
            var v = vertices[face[i]] - origin;
            points[i] = axis == 0 ? (v.Y, v.Z) : axis == 1 ? (v.Z, v.X) : (v.X, v.Y);
        }

        bool concave = false;
        for (int i = 0; i < count; i++)
            concave |= winding * Orient(points[(i + count - 1) % count], points[i], points[(i + 1) % count]) < 0;
        if (!concave) return false;

        // Buffer the result: a face that cannot be clipped still follows the original fallback,
        // without leaving partial triangles in the mesh.
        Span<int> ring = stackalloc int[count];
        Span<int> triangles = stackalloc int[(count - 2) * 3];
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

    private static int ParseVertexReference(string token, int totalVerts)
    {
        int slash = token.IndexOf('/');
        string numStr = slash >= 0 ? token.Substring(0, slash) : token;
        if (int.TryParse(numStr, NumberStyles.Integer, CultureInfo.InvariantCulture, out int idx))
        {
            if (idx > 0) return idx - 1; // 1-based
            if (idx < 0) return totalVerts + idx; // negative relative
        }
        return -1;
    }
}
