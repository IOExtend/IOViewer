using System.Text;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

/// <summary>GLB input from streams that cannot seek or start mid-file, and position and normal formats.</summary>
public class GlbStreamAndAccessorTests
{
    private const string FloatPositions = """{"bufferView":0,"componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[1,1,0]}""";

    [Fact]
    public void Load_ReadsAForwardOnlyStream()
    {
        using var glb = Glb(FloatPositions, FloatTriangle());

        var doc = GlbViewerImporter.Load(new ForwardOnlyStream(glb));

        Assert.Equal(3, Assert.Single(doc.Scene.Geometries).Vertices.Count);
    }

    [Fact]
    public void Load_ReadsAStreamThatStartsAfterOtherData()
    {
        using var glb = Glb(FloatPositions, FloatTriangle());
        using var prefixed = new MemoryStream();
        prefixed.Write(new byte[4096]);
        glb.CopyTo(prefixed);
        prefixed.Position = 4096;

        var doc = GlbViewerImporter.Load(prefixed);

        Assert.Equal(3, Assert.Single(doc.Scene.Geometries).Vertices.Count);
    }

    [Theory]
    [InlineData(5122, "VEC3")] // short positions, as KHR_mesh_quantization writes them
    [InlineData(5126, "VEC4")]
    public void Load_RejectsPositionsThatAreNotFloatVec3(int componentType, string type)
    {
        string accessor = $$"""{"bufferView":0,"componentType":{{componentType}},"count":3,"type":"{{type}}","min":[0,0,0],"max":[1,1,0]}""";
        using var glb = Glb(accessor, FloatTriangle());

        var error = Assert.Throws<NotSupportedException>(() => GlbViewerImporter.Load(glb));
        Assert.Contains("POSITION", error.Message);
    }

    [Fact]
    public void Load_RejectsNormalsThatAreNotFloatVec3()
    {
        // float positions with normalized byte normals, as KHR_mesh_quantization writes them
        const string byteNormals = """{"bufferView":0,"componentType":5120,"normalized":true,"count":3,"type":"VEC3"}""";
        using var glb = Glb(FloatPositions, FloatTriangle(), byteNormals);

        var error = Assert.Throws<NotSupportedException>(() => GlbViewerImporter.Load(glb));
        Assert.Contains("NORMAL", error.Message);
    }

    private static byte[] FloatTriangle()
    {
        using var bin = new MemoryStream();
        using (var writer = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true))
        {
            foreach (float value in new float[] { 0, 0, 0, 1, 0, 0, 0, 1, 0 }) writer.Write(value);
        }
        return bin.ToArray();
    }

    private static MemoryStream Glb(string positionAccessor, byte[] bin, string? normalAccessor = null)
    {
        string accessors = normalAccessor is null ? positionAccessor : positionAccessor + "," + normalAccessor;
        string attributes = normalAccessor is null ? "\"POSITION\":0" : "\"POSITION\":0,\"NORMAL\":1";
        string json = $$$"""
            {
              "asset":{"version":"2.0"},
              "buffers":[{"byteLength":{{{bin.Length}}}}],
              "bufferViews":[{"buffer":0,"byteLength":{{{bin.Length}}},"target":34962}],
              "accessors":[{{{accessors}}}],
              "meshes":[{"primitives":[{"attributes":{{{{attributes}}}}}]}],
              "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
            }
            """;
        byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
        int padding = (4 - jsonBytes.Length % 4) % 4;
        var stream = new MemoryStream();
        using var glb = new BinaryWriter(stream, Encoding.UTF8, leaveOpen: true);
        glb.Write(0x46546C67u);
        glb.Write(2u);
        glb.Write((uint)(28 + jsonBytes.Length + padding + bin.Length));
        glb.Write(jsonBytes.Length + padding);
        glb.Write(0x4E4F534Au);
        glb.Write(jsonBytes);
        for (int i = 0; i < padding; i++) glb.Write((byte)' ');
        glb.Write(bin.Length);
        glb.Write(0x004E4942u);
        glb.Write(bin);
        stream.Position = 0;
        return stream;
    }

    private sealed class ForwardOnlyStream(Stream inner) : Stream
    {
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => throw new NotSupportedException();
        public override long Position { get => throw new NotSupportedException(); set => throw new NotSupportedException(); }
        public override int Read(byte[] buffer, int offset, int count) => inner.Read(buffer, offset, Math.Min(count, 1000));
        public override void Flush() { }
        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }
}
