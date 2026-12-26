using System.Buffers.Binary;
using System.Text;
using System.Text.Json.Nodes;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

/// <summary>Damaged GLB input is rejected with InvalidDataException, and a declared length allocates no more than the file holds.</summary>
public class GlbDamagedInputTests
{
    private const uint Magic = 0x46546C67, Json = 0x4E4F534A, Bin = 0x004E4942;

    private static MemoryStream Words(params uint[] words)
    {
        var bytes = new byte[words.Length * 4];
        for (int i = 0; i < words.Length; i++) BinaryPrimitives.WriteUInt32LittleEndian(bytes.AsSpan(i * 4), words[i]);
        return new MemoryStream(bytes);
    }

    // The shared triangle GLB with its JSON chunk edited
    private static MemoryStream Edited(Action<JsonNode> edit)
    {
        using var glb = GlbSharedGeometryTests.BuildGlb("""{ "mesh": 0 }""", """ "scenes": [{ "nodes": [0] }] """);
        byte[] bytes = glb.ToArray();
        int jsonLength = (int)BinaryPrimitives.ReadUInt32LittleEndian(bytes.AsSpan(12));
        var json = JsonNode.Parse(bytes.AsSpan(20, jsonLength))!;
        edit(json);
        byte[] text = Encoding.UTF8.GetBytes(json.ToJsonString());
        int padded = (text.Length + 3) & ~3;
        byte[] rest = bytes[(20 + jsonLength)..];
        var result = new byte[20 + padded + rest.Length];
        bytes.AsSpan(0, 12).CopyTo(result);
        BinaryPrimitives.WriteUInt32LittleEndian(result.AsSpan(8), (uint)result.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(result.AsSpan(12), (uint)padded);
        BinaryPrimitives.WriteUInt32LittleEndian(result.AsSpan(16), Json);
        result.AsSpan(20, padded).Fill((byte)' ');
        text.CopyTo(result, 20);
        rest.CopyTo(result, 20 + padded);
        return new MemoryStream(result);
    }

    [Fact]
    public void Load_ReadsTheUneditedTriangle()
    {
        using var glb = Edited(_ => { });
        Assert.Single(GlbViewerImporter.Load(glb).Scene.Geometries);
    }

    [Theory]
    [InlineData(0x80000000u)]
    [InlineData(0x7FFFFF00u)]
    [InlineData(0xFFFFFFFFu)]
    public void Load_RejectsAJsonChunkLongerThanTheFileWithoutAllocatingIt(uint length)
    {
        foreach (uint total in new uint[] { 20, 0xFFFFFFFF })
        {
            using var glb = Words(Magic, 2, total, length, Json);
            long before = GC.GetAllocatedBytesForCurrentThread();
            Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(glb)));
            Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 16 << 20);
        }
    }

    [Fact]
    public void Load_RejectsABinChunkLongerThanTheFileWithoutAllocatingIt()
    {
        using var glb = GlbSharedGeometryTests.BuildGlb("""{ "mesh": 0 }""", """ "scenes": [{ "nodes": [0] }] """);
        byte[] bytes = glb.ToArray();
        int binHeader = 20 + (int)BinaryPrimitives.ReadUInt32LittleEndian(bytes.AsSpan(12));
        foreach (uint length in new uint[] { 0x80000000, 0x7FFFFF00 })
        {
            BinaryPrimitives.WriteUInt32LittleEndian(bytes.AsSpan(binHeader), length);
            long before = GC.GetAllocatedBytesForCurrentThread();
            Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(new MemoryStream(bytes))));
            Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 16 << 20);
        }
    }

    [Fact]
    public void Load_RejectsATruncatedFile()
    {
        using var header = Words(Magic, 2);
        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(header)));

        using var glb = GlbSharedGeometryTests.BuildGlb("""{ "mesh": 0 }""", """ "scenes": [{ "nodes": [0] }] """);
        byte[] bytes = glb.ToArray();
        // the declared lengths still fit, but the JSON chunk ends early: cut inside it on a stream with no length
        int jsonLength = (int)BinaryPrimitives.ReadUInt32LittleEndian(bytes.AsSpan(12));
        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(new MemoryStream(bytes[..(20 + jsonLength / 2)]))));
    }

    [Fact]
    public void Load_RejectsAJsonChunkThatIsNotJson()
    {
        byte[] text = Encoding.UTF8.GetBytes("{\"accessors\": [");
        using var glb = new MemoryStream();
        glb.Write(Words(Magic, 2, (uint)(20 + text.Length), (uint)text.Length, Json).ToArray());
        glb.Write(text);
        glb.Position = 0;

        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(glb)));
    }

    [Theory]
    [InlineData("materials", """[{"pbrMetallicRoughness":{"baseColorFactor":["a","b","c","d"]}}]""")]
    [InlineData("materials", """[{"pbrMetallicRoughness":{"baseColorFactor":1}}]""")]
    [InlineData("materials", """[{"name":5}]""")]
    [InlineData("accessors", "{}")]
    [InlineData("nodes", """[{"mesh":0,"translation":["x",0,0]}]""")]
    [InlineData("accessors", """[{"bufferView":0,"componentType":5126,"type":"VEC3"},{"bufferView":1,"componentType":5123,"count":3,"type":"SCALAR"}]""")]
    public void Load_RejectsJsonValuesOfTheWrongTypeOrMissingOnes(string property, string value)
    {
        using var glb = Edited(json =>
        {
            json[property] = JsonNode.Parse(value);
            if (property == "materials") json["meshes"]![0]!["primitives"]![0]!["material"] = 0;
        });

        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(glb)));
    }
}
