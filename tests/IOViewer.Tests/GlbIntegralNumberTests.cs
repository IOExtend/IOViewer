using System.Text;
using System.Text.RegularExpressions;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

public class GlbIntegralNumberTests
{
    [Theory]
    [InlineData("decimal")]
    [InlineData("exponent")]
    [InlineData("shifted")]
    public void ExactIntegralNotationRetainsMeshSparsePointsAndHtml(string notation)
    {
        using var canonical = BuildGlb();
        using var alternate = BuildGlb(notation);
        var expected = GlbViewerImporter.Load(canonical);
        var actual = GlbViewerImporter.Load(alternate);

        Assert.Equal(2, actual.Scene.Geometries.Count);
        Assert.Equal(2, actual.Scene.Instances.Count);
        var mesh = Assert.Single(actual.Scene.Geometries, g => g.Topology == SceneTopology.Triangles);
        Assert.Equal([0, 1, 2], mesh.Indices);
        Assert.Equal([new Vector3d(0, 0, 0), new Vector3d(2, 0, 0), new Vector3d(0, 3, 0)], mesh.Vertices);
        Assert.Equal(Enumerable.Repeat(new Vector3d(0, 0, 1), 3), mesh.Normals);
        var points = Assert.Single(actual.Scene.Geometries, g => g.Topology == SceneTopology.Points);
        Assert.Equal([2, 0], points.Indices);
        Assert.Equal([0, 0, 0, 0, 0, 0, 255, 0, 0], actual.PointColors[points.Id]);
        Assert.Equal(JsonViewerExporter.ExportToString(expected), JsonViewerExporter.ExportToString(actual));
        Assert.Equal("19", Assert.Single(actual.Scene.Elements).SourceId);
        // The exporter otherwise uses the current clock when the model has no date.
        expected.Scene.Models[0].CreatedAt = actual.Scene.Models[0].CreatedAt = "2026-01-01T00:00:00Z";
        var expectedHtml = ViewerHtml.Export(expected);
        var actualHtml = ViewerHtml.Export(actual);
        Assert.Equal(expectedHtml.Meta.GetRawText(), actualHtml.Meta.GetRawText());
        Assert.Equal(expectedHtml.Bin, actualHtml.Bin);
        Assert.Equal([255, 0, 0, 0, 0, 0], actualHtml.Read(
            Assert.Single(actualHtml.Geometries.EnumerateArray(), g => g.TryGetProperty("colors", out var colors) &&
                colors.ValueKind != System.Text.Json.JsonValueKind.Null).GetProperty("colors")));
    }

    [Theory]
    [InlineData("scene", "1.5")]
    [InlineData("scene", "1.00000000000000000000000000000000000000001")]
    [InlineData("scene", "2147483648.0")]
    [InlineData("scene", "1e-400")]
    [InlineData("scene", "1e999999999999")]
    [InlineData("scene", "\"1\"")]
    [InlineData("root", "0.5")]
    [InlineData("child", "1.5")]
    [InlineData("mesh", "0.5")]
    [InlineData("material", "0.5")]
    [InlineData("position", "0.5")]
    [InlineData("normal", "1.5")]
    [InlineData("triangleIndices", "2.5")]
    [InlineData("mode", "4.5")]
    [InlineData("color", "3.5")]
    [InlineData("colorCount", "3.5")]
    [InlineData("colorType", "5121.5")]
    [InlineData("indexType", "5121.5")]
    [InlineData("positionCount", "3.5")]
    [InlineData("positionView", "0.5")]
    [InlineData("stride", "16.5")]
    [InlineData("sparseCount", "1.5")]
    [InlineData("sparseType", "5121.5")]
    [InlineData("sparseIndices", "3.5")]
    [InlineData("sparseValues", "4.5")]
    [InlineData("buffer", "0.5")]
    [InlineData("viewLength", "48.5")]
    [InlineData("viewOffset", "4.5")]
    [InlineData("positionOffset", "4.5")]
    public void FractionalOrOutOfRangeIntegersAreNotRounded(string field, string invalid)
    {
        using var glb = BuildGlb(field: field, replacement: invalid);
        Assert.Throws<InvalidDataException>(() => GlbViewerImporter.Load(glb));
    }

    [Theory]
    [InlineData("positionType")]
    [InlineData("normalType")]
    public void FractionalFloatComponentCodesRemainUnsupported(string field)
    {
        using var glb = BuildGlb(field: field, replacement: "5126.00000000000000000001");
        Assert.Throws<NotSupportedException>(() => GlbViewerImporter.Load(glb));
    }

    [Theory]
    [InlineData("0e999999999999999999999")]
    [InlineData("-0.000e-99999999999999999999")]
    [InlineData("10e-1")]
    public void ExactZeroAndShiftedIntegersAreAccepted(string value)
    {
        using var glb = BuildGlb(field: value == "10e-1" ? "scene" : "root", replacement: value);
        Assert.Equal(2, GlbViewerImporter.Load(glb).Scene.Instances.Count);
    }

    [Fact]
    public void PrivateElementIdDoesNotAdoptStandardGltfNumberNotation()
    {
        using var glb = BuildGlb(field: "id", replacement: "19.0");
        var scene = GlbViewerImporter.Load(glb).Scene;
        Assert.All(scene.Elements, element => Assert.Null(element.SourceId));
        Assert.Equal(2, scene.Instances.Count);
    }

    private static MemoryStream BuildGlb(string notation = "", string? field = null, string? replacement = null)
    {
        const string template = """
            {"asset":{"version":"2.0"},"buffers":[{"byteLength":104}],
            "bufferViews":[
              {"buffer":@buffer:0@,"byteOffset":@viewOffset:4@,"byteLength":@viewLength:48@,"byteStride":@stride:16@,"target":34962},
              {"buffer":0,"byteOffset":52,"byteLength":36,"target":34962},
              {"buffer":0,"byteOffset":88,"byteLength":3,"target":34963},
              {"buffer":0,"byteOffset":92,"byteLength":1},
              {"buffer":0,"byteOffset":96,"byteLength":4},
              {"buffer":0,"byteOffset":100,"byteLength":2,"target":34963}],
            "accessors":[
              {"bufferView":@positionView:0@,"byteOffset":@positionOffset:4@,"componentType":@positionType:5126@,"count":@positionCount:3@,"type":"VEC3","min":[0,0,0],"max":[2,3,0]},
              {"bufferView":1,"componentType":@normalType:5126@,"count":3,"type":"VEC3"},
              {"bufferView":2,"componentType":@indexType:5121@,"count":3,"type":"SCALAR"},
              {"componentType":@colorType:5121@,"count":@colorCount:3@,"type":"VEC4","normalized":true,
                "sparse":{"count":@sparseCount:1@,"indices":{"bufferView":@sparseIndices:3@,"componentType":@sparseType:5121@},"values":{"bufferView":@sparseValues:4@}}},
              {"bufferView":5,"componentType":5121,"count":2,"type":"SCALAR"}],
            "materials":[{"name":"White"}],
            "meshes":[{"primitives":[
               {"attributes":{"POSITION":@position:0@,"NORMAL":@normal:1@},"mode":@mode:4@,"indices":@triangleIndices:2@,"material":@material:0@},
               {"attributes":{"POSITION":0,"COLOR_0":@color:3@},"mode":0,"indices":4,"material":0}]}],
            "nodes":[{"translation":[2,3,4],"children":[@child:1@]},{"mesh":@mesh:0@,"extras":{"elementId":@id:19@}}],
            "scenes":[{},{"nodes":[@root:0@]}],"scene":@scene:1@}
            """;
        string json = Regex.Replace(template, @"@(\w+):(\d+)@", match =>
        {
            string integer = match.Groups[2].Value;
            if (match.Groups[1].Value == field) return replacement!;
            if (match.Groups[1].Value == "id") return integer;
            return notation switch
            {
                "decimal" => integer + ".000",
                "exponent" => integer + "e0",
                "shifted" => integer == "0" ? "0e-2" : integer + "00e-2",
                _ => integer,
            };
        });
        using var bin = new MemoryStream();
        using (var writer = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true))
        {
            writer.Write(0);
            foreach (var (x, y) in new (float, float)[] { (0, 0), (2, 0), (0, 3) })
            {
                writer.Write(0); writer.Write(x); writer.Write(y); writer.Write(0f);
            }
            for (int i = 0; i < 3; i++) { writer.Write(0f); writer.Write(0f); writer.Write(1f); }
            writer.Write(new byte[] { 0, 1, 2, 0, 2, 0, 0, 0, 255, 0, 0, 255, 2, 0, 0, 0 });
        }

        while (Encoding.UTF8.GetByteCount(json) % 4 != 0) json += " ";
        byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
        var output = new MemoryStream();
        using (var writer = new BinaryWriter(output, Encoding.UTF8, leaveOpen: true))
        {
            writer.Write(0x46546C67u); writer.Write(2u); writer.Write((uint)(28 + jsonBytes.Length + bin.Length));
            writer.Write((uint)jsonBytes.Length); writer.Write(0x4E4F534Au); writer.Write(jsonBytes);
            writer.Write((uint)bin.Length); writer.Write(0x004E4942u); writer.Write(bin.ToArray());
        }

        output.Position = 0;
        return output;
    }
}
