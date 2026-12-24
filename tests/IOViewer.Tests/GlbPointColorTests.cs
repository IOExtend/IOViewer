using System.Text;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

public class GlbPointColorTests
{
    [Theory]
    [InlineData(5121, true)]
    [InlineData(5123, true)]
    [InlineData(5126, false)]
    public void Import_PointColorsAreLinearMultipliersAndFollowIndices(int componentType, bool rgba)
    {
        using var glb = BuildGlb(componentType, rgba);
        var doc = GlbViewerImporter.Load(glb);
        var geometry = Assert.Single(doc.Scene.Geometries);
        Assert.Equal(SceneTopology.Points, geometry.Topology);
        Assert.Equal([2, 0], geometry.Indices);
        Assert.Equal([137, 137, 0, 0, 188, 0, 71, 0, 255], doc.PointColors[geometry.Id]);
        using var json = new MemoryStream(Encoding.UTF8.GetBytes(JsonViewerExporter.ExportToString(doc)));
        var reloaded = JsonViewerImporter.Load(json);
        var html = ViewerHtml.Export(reloaded);
        var payload = Assert.Single(html.Geometries.EnumerateArray());
        Assert.Equal([71, 0, 255, 137, 137, 0], html.Read(payload.GetProperty("colors")));
    }

    [Fact]
    public void Import_PointColorsWithoutMaterialUseTheGltfWhiteFactor()
    {
        using var glb = BuildGlb(5126, false, useMaterial: false);
        var doc = GlbViewerImporter.Load(glb);
        var geometry = Assert.Single(doc.Scene.Geometries);
        Assert.Equal([255, 188, 0, 0, 255, 0, 137, 0, 255], doc.PointColors[geometry.Id]);
        var html = ViewerHtml.Export(doc);
        Assert.Equal([137, 0, 255, 255, 188, 0], html.Read(html.Geometries[0].GetProperty("colors")));
    }

    [Fact]
    public void Import_SparsePointColorsKeepZeroBaseAndOverride()
    {
        using var bin = new MemoryStream();
        using (var writer = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true))
        {
            foreach (float position in new float[] { 0, 0, 0, 10_000, 0, 0, 2, 1, 0 }) writer.Write(position);
            writer.Write(new byte[] { 2, 0, 0, 0 }); // sparse index, alignment padding
            writer.Write(new byte[] { 0, 128, 255, 255 }); // sparse VEC4 value at vertex 2
            writer.Write(new byte[] { 2, 0, 0, 0 }); // draw order, alignment padding
        }

        string json = """
            {
              "asset":{"version":"2.0"},"buffers":[{"byteLength":48}],
              "bufferViews":[{"buffer":0,"byteLength":36,"target":34962},
                {"buffer":0,"byteOffset":36,"byteLength":1},{"buffer":0,"byteOffset":40,"byteLength":4},
                {"buffer":0,"byteOffset":44,"byteLength":2,"target":34963}],
              "accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[10000,1,0]},
                {"componentType":5121,"count":3,"type":"VEC4","normalized":true,
                 "sparse":{"count":1,"indices":{"bufferView":1,"componentType":5121},"values":{"bufferView":2}}},
                {"bufferView":3,"componentType":5121,"count":2,"type":"SCALAR"}],
              "meshes":[{"primitives":[{"attributes":{"POSITION":0,"COLOR_0":1},"mode":0,"indices":2}]}],
              "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
            }
            """;
        using var glb = WriteGlb(json, bin);
        var doc = GlbViewerImporter.Load(glb);
        var geometry = Assert.Single(doc.Scene.Geometries);
        Assert.Equal([0, 0, 0, 0, 0, 0, 0, 188, 255], doc.PointColors[geometry.Id]);
        var html = ViewerHtml.Export(doc);
        Assert.Equal([0, 188, 255, 0, 0, 0], html.Read(html.Geometries[0].GetProperty("colors")));
    }

    [Theory]
    [InlineData("missing accessor", typeof(InvalidDataException), "point color accessor is missing")]
    [InlineData("count mismatch", typeof(InvalidDataException), "point color count does not match")]
    [InlineData("wrong type", typeof(InvalidDataException), "point colors require VEC3 or VEC4")]
    [InlineData("unsupported component type", typeof(NotSupportedException), "point colors require float or normalized")]
    [InlineData("non-normalized unsigned byte", typeof(NotSupportedException), "point colors require float or normalized")]
    public void Import_RejectsUnreadablePointColors(string kind, Type exceptionType, string message)
    {
        using var glb = kind switch
        {
            "missing accessor" => BuildGlb(5121, false, colorAccessorIndex: 3),
            "count mismatch" => BuildGlb(5121, false, colorCount: 2),
            "wrong type" => BuildGlb(5121, false, colorType: "SCALAR"),
            "unsupported component type" => BuildGlb(5120, false, colorNormalized: true),
            _ => BuildGlb(5121, false, colorNormalized: false),
        };

        var error = Assert.Throws(exceptionType, () => GlbViewerImporter.Load(glb));

        Assert.Contains(message, error.Message);
    }

    private static MemoryStream BuildGlb(int componentType, bool rgba, bool useMaterial = true,
        int? colorCount = null, string? colorType = null, bool? colorNormalized = null, int colorAccessorIndex = 1)
    {
        int componentWidth = componentType == 5121 ? 1 : componentType == 5123 ? 2 : 4;
        int colorWidth = componentWidth * (rgba ? 4 : 3);
        using var bin = new MemoryStream();
        using var writer = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true);
        foreach (float position in new float[] { 0, 0, 0, 10_000, 0, 0, 2, 1, 0 }) writer.Write(position);
        float[][] linear = [[1, 0.5f, 0, 1], [0, 1, 0, 0.5f], [0.25f, 0, 1, 1]];
        foreach (var color in linear)
        {
            foreach (float component in color.Take(rgba ? 4 : 3))
            {
                if (componentType == 5121) writer.Write((byte)Math.Round(component * 255, MidpointRounding.AwayFromZero));
                else if (componentType == 5123) writer.Write((ushort)Math.Round(component * 65535, MidpointRounding.AwayFromZero));
                else writer.Write(component);
            }
        }
        int indexOffset = (int)bin.Length;
        writer.Write((byte)2); writer.Write((byte)0);
        while (bin.Length % 4 != 0) writer.Write((byte)0);

        string materialProperty = useMaterial ? ", \"material\":0" : "";
        bool normalized = colorNormalized ?? componentType != 5126;
        string json = $$"""
            {
              "asset":{"version":"2.0"},
              "buffers":[{"byteLength":{{bin.Length}}}],
              "bufferViews":[{"buffer":0,"byteLength":36,"target":34962},
                {"buffer":0,"byteOffset":36,"byteLength":{{3 * colorWidth}},"byteStride":{{colorWidth}},"target":34962},
                {"buffer":0,"byteOffset":{{indexOffset}},"byteLength":2,"target":34963}],
              "accessors":[{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[10000,1,0]},
                {"bufferView":1,"componentType":{{componentType}},"count":{{colorCount ?? 3}},"type":"{{colorType ?? (rgba ? "VEC4" : "VEC3")}}","normalized":{{(normalized ? "true" : "false")}}},
                {"bufferView":2,"componentType":5121,"count":2,"type":"SCALAR"}],
              "materials":[{"pbrMetallicRoughness":{"baseColorFactor":[0.25,0.5,1,1]} }],
              "meshes":[{"primitives":[{"attributes":{"POSITION":0,"COLOR_0":{{colorAccessorIndex}}},"mode":0,"indices":2{{materialProperty}}}]}],
              "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
            }
            """;
        return WriteGlb(json, bin);
    }

    private static MemoryStream WriteGlb(string json, MemoryStream bin)
    {
        byte[] bytes = Encoding.UTF8.GetBytes(json);
        int pad = (4 - bytes.Length % 4) % 4;
        var stream = new MemoryStream();
        using var glb = new BinaryWriter(stream, Encoding.UTF8, leaveOpen: true);
        glb.Write(0x46546C67u); glb.Write(2u);
        glb.Write((uint)(28 + bytes.Length + pad + bin.Length));
        glb.Write(bytes.Length + pad); glb.Write(0x4E4F534Au); glb.Write(bytes);
        for (int i = 0; i < pad; i++) glb.Write((byte)' ');
        glb.Write((int)bin.Length); glb.Write(0x004E4942u); glb.Write(bin.ToArray());
        stream.Position = 0;
        return stream;
    }
}
