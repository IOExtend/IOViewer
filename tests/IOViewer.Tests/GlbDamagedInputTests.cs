using System.Buffers.Binary;
using System.Text;
using System.Text.Json.Nodes;
using IOViewer.Importers;
using IOViewer.Model;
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
            Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(bytes)));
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
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(bytes[..(20 + jsonLength / 2)])));
    }

    [Fact]
    public void Load_RejectsAJsonChunkThatIsNotJson()
    {
        // padded to a whole number of words, so only the JSON itself is wrong
        byte[] text = Encoding.UTF8.GetBytes("{\"accessors\": [ ");
        using var glb = new MemoryStream();
        glb.Write(Words(Magic, 2, (uint)(20 + text.Length), (uint)text.Length, Json).ToArray());
        glb.Write(text);
        glb.Position = 0;

        var error = Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(glb)));
        Assert.IsAssignableFrom<System.Text.Json.JsonException>(error.InnerException);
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
        Assert.Single(LoadSeekable(glb).Scene.Geometries);
        Assert.Single(LoadForwardOnly(glb).Scene.Geometries);

        // The read stops at the declared end, past the skipped payload, so a second GLB after it loads as it is
        using var prefixed = new MemoryStream();
        prefixed.Write(new byte[100]);
        prefixed.Write(glb);
        prefixed.Write(Triangle());
        prefixed.Position = 100;
        Assert.Single(GlbViewerImporter.Load(prefixed).Scene.Geometries);
        Assert.Equal(100 + glb.Length, prefixed.Position);
        Assert.Single(GlbViewerImporter.Load(prefixed).Scene.Geometries);
        Assert.Equal(prefixed.Length, prefixed.Position);
    }

    [Theory]
    [InlineData("second JSON")]
    [InlineData("second BIN")]
    [InlineData("only BIN after an unknown chunk")]
    public void Load_RejectsAJsonOrBinChunkOutOfItsPlace(string layout)
    {
        // A complete, aligned chunk of a known type after the slots it may take. The JSON-only file needs no BIN, so
        // with an unknown chunk alone it loads, and only the place of its one BIN chunk can fail it
        byte[] glb = layout switch
        {
            "second JSON" => WithTrailing(Triangle(), [.. Chunk(0x4E4F534A, 4)[..8], .. "{}  "u8]),
            "second BIN" => WithTrailing(Triangle(), Chunk(0x004E4942, 12)),
            _ => WithTrailing(JsonOnly(), [.. Chunk(0x54534554, 4), .. Chunk(0x004E4942, 12)]),
        };
        if (layout == "only BIN after an unknown chunk")
        {
            byte[] control = WithTrailing(JsonOnly(), Chunk(0x54534554, 4));
            Assert.Empty(LoadSeekable(control).Scene.Geometries);
            Assert.Empty(LoadForwardOnly(control).Scene.Geometries);
        }

        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(glb)));
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(glb)));
    }

    // A GLB whose JSON chunk describes no geometry, so it needs no BIN chunk
    private static byte[] JsonOnly()
    {
        byte[] json = """{"asset":{"version":"2.0"}}    """u8.ToArray()[..28];
        var glb = new byte[20 + json.Length];
        "glTF"u8.CopyTo(glb);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(4), 2);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(8), (uint)glb.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(12), (uint)json.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(16), 0x4E4F534A);
        json.CopyTo(glb, 20);
        return glb;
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
            Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(glb)));
            Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(glb)));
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
        Assert.Single(LoadForwardOnly(glb).Scene.Geometries);

        byte[] large = LargeBin(8 * 1024 * 1024 + 4);
        LoadForwardOnly(large);
        long before = GC.GetAllocatedBytesForCurrentThread();
        Assert.Single(LoadForwardOnly(large).Scene.Geometries);
        Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 12L << 20);

        // A valid 32 MiB BIN is held once, as on a seekable stream
        byte[] huge = LargeBin(32 * 1024 * 1024);
        before = GC.GetAllocatedBytesForCurrentThread();
        Assert.Single(LoadForwardOnly(huge).Scene.Geometries);
        Assert.True(GC.GetAllocatedBytesForCurrentThread() - before < 36L << 20);
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(glb[..(glb.Length - 1024 * 1024)])));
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

        using var complete = new VirtualTailStream(prefix, prefix.Length + (long)unknown);
        Assert.Single(GlbViewerImporter.Load(complete).Scene.Geometries);
        using var cut = new VirtualTailStream(prefix, prefix.Length + (long)unknown - 1);
        Assert.IsType<InvalidDataException>(Record.Exception(() => GlbViewerImporter.Load(cut)));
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
        using var failing = new FailingStream();
        Assert.IsType<InvalidOperationException>(Record.Exception(() => GlbViewerImporter.Load(failing)));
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
        public override int Read(byte[] buffer, int offset, int count) => Read(buffer.AsSpan(offset, count));

        // A span read of its own, as FileStream and MemoryStream have, so the base class rents no buffer
        public override int Read(Span<byte> buffer)
        {
            int n = Math.Min(Math.Min(buffer.Length, 1000), data.Length - _position);
            data.AsSpan(_position, n).CopyTo(buffer);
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

    [Fact]
    public void Load_RejectsAChunkWhoseLengthIsNotAMultipleOfFour()
    {
        // an unknown three-byte chunk that ends exactly at the declared length, so only its alignment is wrong
        byte[] unaligned = WithTrailing(Triangle(), Chunk(0x54534554, 3));
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(unaligned)));
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(unaligned)));
        Assert.Single(LoadSeekable(WithTrailing(Triangle(), Chunk(0x54534554, 4))).Scene.Geometries);
    }

    [Fact]
    public void Load_KeepsAnEndOfStreamExceptionThrownByTheCallersStream()
    {
        using var throwing = new ThrowingStream(new EndOfStreamException());
        Assert.IsType<EndOfStreamException>(Record.Exception(() => GlbViewerImporter.Load(throwing)));
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(Triangle()[..30])));
    }

    [Fact]
    public void Load_RejectsJsonThatIsNotValidUtf8()
    {
        // The bytes sit in a string the importer never reads, so only the check of the whole chunk can catch them
        static byte[] Named(string note)
        {
            using var glb = GlbSharedGeometryTests.BuildGlb($$"""{ "mesh": 0, "extras": { "note": "{{note}}" } }""", """ "scenes": [{ "nodes": [0] }] """);
            return glb.ToArray();
        }

        Assert.Single(LoadSeekable(Named("\u00E9\u20AC")).Scene.Geometries);
        byte[] invalid = Named("AB");
        int at = invalid.AsSpan().IndexOf("\"AB\""u8) + 1;
        invalid[at] = 0xC3;
        invalid[at + 1] = 0x28;
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadSeekable(invalid)));
        Assert.IsType<InvalidDataException>(Record.Exception(() => LoadForwardOnly(invalid)));
    }

    [Fact]
    public void Load_DecodesAnAccessorThatCrossesA1MiBBlockOnAForwardOnlyStream()
    {
        const int shift = 1024 * 1024 - 8;
        var bin = new byte[shift + 44];
        float[] pos = [1, 2, 3, 4, 5, 6, 7, 8, 9];
        for (int i = 0; i < 9; i++) BinaryPrimitives.WriteSingleLittleEndian(bin.AsSpan(shift + i * 4, 4), pos[i]);
        for (int i = 0; i < 3; i++) BinaryPrimitives.WriteUInt16LittleEndian(bin.AsSpan(shift + 36 + i * 2, 2), (ushort)i);
        string json = $$"""
        { "asset": { "version": "2.0" }, "buffers": [{ "byteLength": {{bin.Length}} }],
          "bufferViews": [{ "buffer": 0, "byteOffset": {{shift}}, "byteLength": 36 }, { "buffer": 0, "byteOffset": {{shift + 36}}, "byteLength": 6 }],
          "accessors": [{ "bufferView": 0, "componentType": 5126, "count": 3, "type": "VEC3" }, { "bufferView": 1, "componentType": 5123, "count": 3, "type": "SCALAR" }],
          "meshes": [{ "primitives": [{ "attributes": { "POSITION": 0 }, "indices": 1 }] }],
          "nodes": [{ "mesh": 0 }], "scenes": [{ "nodes": [0] }] }
        """;
        byte[] text = System.Text.Encoding.UTF8.GetBytes(json);
        var jsonChunk = new byte[(text.Length + 3) / 4 * 4];
        Array.Fill(jsonChunk, (byte)' ');
        text.CopyTo(jsonChunk, 0);
        var glb = new byte[12 + 8 + jsonChunk.Length + 8 + bin.Length];
        BinaryPrimitives.WriteUInt32LittleEndian(glb, 0x46546C67);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(4), 2);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(8), (uint)glb.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(12), (uint)jsonChunk.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(16), 0x4E4F534A);
        jsonChunk.CopyTo(glb, 20);
        int binHeader = 20 + jsonChunk.Length;
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(binHeader), (uint)bin.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(binHeader + 4), 0x004E4942);
        bin.CopyTo(glb, binHeader + 8);

        foreach (var load in new Func<byte[], ViewerDocument>[] { LoadSeekable, LoadForwardOnly })
        {
            var geometry = Assert.Single(load(glb).Scene.Geometries);
            Assert.Equal([new IOScene.Vector3d(1, 2, 3), new IOScene.Vector3d(4, 5, 6), new IOScene.Vector3d(7, 8, 9)], geometry.Vertices.Take(3));
        }
    }

    private sealed class ThrowingStream(Exception error) : Stream
    {
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => throw new NotSupportedException();
        public override long Position { get => throw new NotSupportedException(); set => throw new NotSupportedException(); }
        public override int Read(byte[] buffer, int offset, int count) => throw error;
        public override void Flush() { }
        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }

    private static ViewerDocument LoadSeekable(byte[] glb)
    {
        using var stream = new MemoryStream(glb);
        return GlbViewerImporter.Load(stream);
    }

    private static ViewerDocument LoadForwardOnly(byte[] glb)
    {
        using var stream = new ShortReadingStream(glb);
        return GlbViewerImporter.Load(stream);
    }

    [Fact]
    public void Load_ReadsALargeJsonChunkFromAShortReadingStreamWithoutASecondCopy()
    {
        byte[] triangle = Triangle();
        int jsonLength = (int)BinaryPrimitives.ReadUInt32LittleEndian(triangle.AsSpan(12));
        const int padded = 8 * 1024 * 1024 + 4;
        var glb = new byte[triangle.Length - jsonLength + padded];
        triangle.AsSpan(0, 20 + jsonLength).CopyTo(glb);
        glb.AsSpan(20 + jsonLength, padded - jsonLength).Fill((byte)' ');
        triangle.AsSpan(20 + jsonLength).CopyTo(glb.AsSpan(20 + padded));
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(8), (uint)glb.Length);
        BinaryPrimitives.WriteUInt32LittleEndian(glb.AsSpan(12), padded);

        // Both streams read the same points; what reading the chunk allocates is measured in ReadJsonChunk itself,
        // before the parser's pooled metadata can weigh on it
        var forwardOnly = LoadForwardOnly(glb).Scene.Geometries;
        var seekable = LoadSeekable(glb).Scene.Geometries;
        Assert.Single(forwardOnly);
        Assert.Single(seekable);
        Assert.Equal(seekable[0].Vertices, forwardOnly[0].Vertices);
    }

    [Theory]
    [InlineData(8 * 1024 * 1024 + 4)]
    [InlineData(3 * 1024 * 1024)]
    [InlineData(1024 * 1024 + 4)]
    public void ReadJsonChunk_HandsTheParserOneExactArrayFromAForwardOnlyStream(int length)
    {
        // JsonDocument parses one array in place but copies a multi-segment input into a rented array of its own,
        // whether or not the pool already holds one, so the chunk must reach it as a single exact array.
        var json = new byte[length];
        json.AsSpan().Fill((byte)' ');
        json[0] = (byte)'{';
        json[^1] = (byte)'}';

        // A first small read compiles the code path, so the measured read counts only its own buffers
        GlbViewerImporter.ReadJsonChunk(new ShortReadingStream([(byte)'{', (byte)'}', (byte)' ', (byte)' ']), 4, 4);
        long before = GC.GetAllocatedBytesForCurrentThread();
        byte[] read = GlbViewerImporter.ReadJsonChunk(new ShortReadingStream(json), (uint)length, length);
        long allocated = GC.GetAllocatedBytesForCurrentThread() - before;

        Assert.Equal(json, read);
        Assert.True(allocated < 2L * length + (64 << 10), $"reading a {length}-byte chunk allocated {allocated} bytes");
    }
}
