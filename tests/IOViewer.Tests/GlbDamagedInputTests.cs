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

    // The shared triangle GLB with chunks appended after its BIN chunk, the declared length covering them
    private static byte[] WithTrailing(byte[] glb, byte[] trailing, int extraDeclared = 0)
    {
        var result = new byte[glb.Length + trailing.Length];
        glb.CopyTo(result, 0);
        trailing.CopyTo(result, glb.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(result.AsSpan(8), (uint)(result.Length + extraDeclared));
        return result;
    }

    private static byte[] Triangle()
    {
        using var glb = GlbSharedGeometryTests.BuildGlb("""{ "mesh": 0 }""", """ "scenes": [{ "nodes": [0] }] """);
        return glb.ToArray();
    }

    private static byte[] Chunk(uint type, int length)
    {
        var chunk = new byte[8 + length];
        BinaryPrimitives.WriteUInt32LittleEndian(chunk, (uint)length);
        BinaryPrimitives.WriteUInt32LittleEndian(chunk.AsSpan(4), type);
        return chunk;
    }

    [Fact]
    public void Load_SkipsACompleteUnknownChunkOnEveryKindOfStream()
    {
        byte[] glb = WithTrailing(Triangle(), Chunk(0x54534554, 12));
        Assert.Single(GlbViewerImporter.Load(new MemoryStream(glb)).Scene.Geometries);
        Assert.Single(GlbViewerImporter.Load(new ShortReadingStream(glb)).Scene.Geometries);

        using var prefixed = new MemoryStream();
        prefixed.Write(new byte[100]);
        prefixed.Write(glb);
        prefixed.Position = 100;
        Assert.Single(GlbViewerImporter.Load(prefixed).Scene.Geometries);
    }

    [Fact]
    public void Load_RejectsChunksThatDoNotEndAtTheDeclaredLength()
    {
        byte[] triangle = Triangle();
        // four declared bytes after the BIN chunk, too few for a chunk header
        byte[] shortTail = WithTrailing(triangle, new byte[4]);
        // a trailing chunk whose declared length runs past the declared end
        byte[] cutChunk = WithTrailing(triangle, Chunk(0x54534554, 4), extraDeclared: -2);
        // a JSON-only file that declares four more bytes than its JSON chunk
        int jsonLength = (int)BinaryPrimitives.ReadUInt32LittleEndian(triangle.AsSpan(12));
        byte[] jsonOnly = triangle[..(20 + jsonLength)];
        BinaryPrimitives.WriteUInt32LittleEndian(jsonOnly.AsSpan(8), (uint)(jsonOnly.Length + 4));
        jsonOnly = [.. jsonOnly, 0, 0, 0, 0];

        foreach (byte[] glb in new[] { shortTail, cutChunk, jsonOnly })
        {
            Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(new MemoryStream(glb))));
            Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(new ShortReadingStream(glb))));
        }
    }

    // The shared triangle GLB with its BIN chunk padded to binLength bytes
    private static byte[] LargeBin(int binLength)
    {
        byte[] triangle = Triangle();
        int binHeader = 20 + (int)BinaryPrimitives.ReadUInt32LittleEndian(triangle.AsSpan(12));
        int oldLength = (int)BinaryPrimitives.ReadUInt32LittleEndian(triangle.AsSpan(binHeader));
        var glb = new byte[triangle.Length - oldLength + binLength];
        triangle.CopyTo(glb, 0);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(8), (uint)glb.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(binHeader), (uint)binLength);
        return glb;
    }

    [Fact]
    public void Load_ReadsALargeBinChunkWithOneAllocationOnASeekableStream()
    {
        byte[] glb = LargeBin(8 * 1024 * 1024 + 4);
        using var stream = new MemoryStream(glb);
        long before = GC.GetAllocatedBytesForCurrentThread();
        Assert.Single(GlbViewerImporter.Load(stream).Scene.Geometries);
        Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 12L << 20);
    }

    [Fact]
    public void Load_ReadsALargeBinChunkFromAShortReadingStreamAndRejectsOneCutShort()
    {
        byte[] glb = LargeBin(3 * 1024 * 1024 + 4);
        Assert.Single(GlbViewerImporter.Load(new ShortReadingStream(glb)).Scene.Geometries);

        byte[] large = LargeBin(8 * 1024 * 1024 + 4);
        GlbViewerImporter.Load(new ShortReadingStream(large));
        long before = GC.GetAllocatedBytesForCurrentThread();
        Assert.Single(GlbViewerImporter.Load(new ShortReadingStream(large)).Scene.Geometries);
        Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 20L << 20);
        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(new ShortReadingStream(glb[..(glb.Length - 1024 * 1024)]))));
    }

    [Fact]
    public void Load_SkipsALargeCompleteUnknownChunkWithoutReadingIt()
    {
        byte[] triangle = Triangle();
        const uint unknown = 2u * 1024 * 1024 * 1024;
        byte[] header = Chunk(0x54534554, 0)[..8];
        BinaryPrimitives.WriteUInt32LittleEndian(header, unknown);
        byte[] prefix = [.. triangle, .. header];
        BinaryPrimitives.WriteUInt32LittleEndian(prefix.AsSpan(8), (uint)(prefix.Length + unknown));

        Assert.Single(GlbViewerImporter.Load(new VirtualTailStream(prefix, prefix.Length + (long)unknown)).Scene.Geometries);
        Assert.IsType<InvalidDataException>(Record.Exception(() =>
            GlbViewerImporter.Load(new VirtualTailStream(prefix, prefix.Length + (long)unknown - 1))));
    }

    // Seekable: the given bytes, then zeros up to the given length, never allocated
    private sealed class VirtualTailStream(byte[] prefix, long length) : Stream
    {
        private long _position;
        public override bool CanRead => true;
        public override bool CanSeek => true;
        public override bool CanWrite => false;
        public override long Length => length;
        public override long Position { get => _position; set => _position = value; }
        public override int Read(byte[] buffer, int offset, int count)
        {
            int n = (int)Math.Min(count, Math.Max(0, length - _position));
            for (int i = 0; i < n; i++)
            {
                long at = _position + i;
                buffer[offset + i] = at < prefix.Length ? prefix[at] : (byte)0;
            }

            _position += n;
            return n;
        }

        public override long Seek(long offset, SeekOrigin origin) => _position = origin switch
        {
            SeekOrigin.Begin => offset,
            SeekOrigin.Current => _position + offset,
            _ => length + offset,
        };

        public override void Flush() { }
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }

    [Fact]
    public void Load_KeepsTheTypeOfAnErrorFromTheCallersStream()
    {
        Assert.IsType<InvalidOperationException>(Record.Exception(() => GlbViewerImporter.Load(new FailingStream())));
    }

    // Forward-only, and returns at most 1000 bytes a read
    private sealed class ShortReadingStream(byte[] data) : Stream
    {
        private int _position;
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => throw new NotSupportedException();
        public override long Position { get => throw new NotSupportedException(); set => throw new NotSupportedException(); }
        public override int Read(byte[] buffer, int offset, int count)
        {
            int n = Math.Min(Math.Min(count, 1000), data.Length - _position);
            Array.Copy(data, _position, buffer, offset, n);
            _position += n;
            return n;
        }
        public override void Flush() { }
        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }

    private sealed class FailingStream : Stream
    {
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => throw new NotSupportedException();
        public override long Position { get => throw new NotSupportedException(); set => throw new NotSupportedException(); }
        public override int Read(byte[] buffer, int offset, int count) => throw new InvalidOperationException("The stream is paused.");
        public override void Flush() { }
        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }
}
