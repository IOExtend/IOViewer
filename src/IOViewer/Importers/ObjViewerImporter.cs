using System.Globalization;
using System.Text;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Importers;

/// <summary>
/// Imports Wavefront OBJ models (.obj) into a ViewerDocument whose scene has one model: each object or group
/// (<c>o</c>/<c>g</c>) becomes one element drawn by one geometry with the vertices its faces use, without changing
/// the up axis. Material (<c>.mtl</c>) files are not read.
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
        var currentMeshName = "DefaultMesh";
        var doc = new SceneDocument { Title = documentTitle };
        doc.Models.Add(new SceneModel { Id = 1, Key = modelKey, Name = documentTitle, Path = path, SourceFormat = "obj" });
        int meshCounter = 0;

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
            bool numeric = kind.SequenceEqual("v") || kind.SequenceEqual("f");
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
                    {
                        // Triangle or fan triangulation
                        int v0 = ParseFaceVertex(parts[1], vertices.Count);
                        int v1 = ParseFaceVertex(parts[2], vertices.Count);

                        for (int i = 3; i < parts.Length; i++)
                        {
                            int v2 = ParseFaceVertex(parts[i], vertices.Count);
                            if (v0 >= 0 && v1 >= 0 && v2 >= 0)
                            {
                                meshIndices.Add(v0);
                                meshIndices.Add(v1);
                                meshIndices.Add(v2);
                            }
                            v1 = v2;
                        }
                    }
                    break;
                case "o" or "g" when parts.Length >= 2:
                    AddMesh();
                    currentMeshName = trimmed.Substring(parts[0].Length).Trim();
                    break;
            }
        }

        AddMesh();

        return new ViewerDocument(doc);

        // One mesh and one element per OBJ object or group, so the viewer can list, select and hide it.
        void AddMesh()
        {
            if (meshIndices.Count == 0) return;

            int id = ++meshCounter;

            // Keep only the vertices this object's faces use, so its bounds cover the object and not the file so far.
            var meshVertices = new List<Vector3d>();
            var localIndex = new Dictionary<int, int>();
            var indices = new int[meshIndices.Count];
            for (int i = 0; i < indices.Length; i++)
            {
                int v = meshIndices[i];
                if (v >= vertices.Count)
                {
                    throw new InvalidDataException($"OBJ object '{currentMeshName}': face vertex {v + 1} is outside the {vertices.Count} vertices read so far.");
                }

                if (!localIndex.TryGetValue(v, out int local))
                {
                    local = meshVertices.Count;
                    localIndex.Add(v, local);
                    meshVertices.Add(vertices[v]);
                }
                indices[i] = local;
            }

            doc.Elements.Add(new SceneElement { Id = id, ModelId = 1, Name = currentMeshName, Category = "OBJ" });
            doc.Geometries.Add(new SceneGeometry { Id = id, Vertices = meshVertices, Indices = indices });
            doc.Instances.Add(new SceneInstance { ElementId = id, GeometryId = id, Color = new RgbaColor(180, 180, 180), Name = currentMeshName });
            meshIndices.Clear();
        }
    }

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

    private static int ParseFaceVertex(string token, int totalVerts)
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
