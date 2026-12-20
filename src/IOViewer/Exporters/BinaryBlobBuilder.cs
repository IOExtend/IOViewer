using System.Buffers;
using System.Buffers.Text;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Text.Json;

namespace IOViewer.Exporters;

/// <summary>A typed array inside the binary blob: byte offset, element count and element type.</summary>
internal readonly record struct BlobView(long Offset, int Count, string Type)
{
    public void WriteTo(Utf8JsonWriter writer)
    {
        writer.WriteStartObject();
        writer.WriteNumber("o", Offset);
        writer.WriteNumber("n", Count);
        writer.WriteString("t", Type);
        writer.WriteEndObject();
    }
}

/// <summary>
/// Accumulates little-endian typed arrays, each aligned to 4 bytes, and streams them out as standard base64.
/// </summary>
internal sealed class BinaryBlobBuilder
{
    private const int ChunkSize = 3 * 16 * 1024;
    private readonly ArrayBufferWriter<byte>? _buffer;
    private readonly Stream? _scratch;
    private byte[]? _comparison;
    private long _length;

    public BinaryBlobBuilder(Stream? scratch = null)
    {
        if (!BitConverter.IsLittleEndian)
        {
            throw new PlatformNotSupportedException("The viewer payload is written on little-endian platforms only.");
        }
        if (scratch is null)
        {
            _buffer = new ArrayBufferWriter<byte>();
        }
        else if (!scratch.CanRead || !scratch.CanWrite || !scratch.CanSeek || scratch.Length != 0 || scratch.Position != 0)
        {
            throw new ArgumentException("The binary scratch stream must be empty, readable, writable, and seekable at position zero.", nameof(scratch));
        }
        _scratch = scratch;
    }

    public BlobView Add(ReadOnlySpan<float> values) => Add(values, "f32");

    public BlobView Add(ReadOnlySpan<byte> values) => Add(values, "u8");

    public BlobView Add(ReadOnlySpan<ushort> values) => Add(values, "u16");

    public BlobView Add(ReadOnlySpan<short> values) => Add(values, "i16");

    public BlobView Add(ReadOnlySpan<uint> values) => Add(values, "u32");

    public BlobView Add(ReadOnlySpan<int> values) => Add(values, "i32");

    /// <summary>Compares the bytes of a previously added array with the proposed replacement.</summary>
    public bool Matches(BlobView view, ReadOnlySpan<byte> expected)
    {
        int size = view.Type switch { "u8" => 1, "u16" or "i16" => 2, _ => 4 };
        if (expected.Length != (long)view.Count * size) return false;
        if (_scratch is null)
            return expected.SequenceEqual(_buffer!.WrittenSpan.Slice(checked((int)view.Offset), expected.Length));

        _comparison ??= new byte[ChunkSize];
        _scratch.Position = view.Offset;
        while (!expected.IsEmpty)
        {
            var part = _comparison.AsSpan(0, Math.Min(expected.Length, _comparison.Length));
            _scratch.ReadExactly(part);
            if (!expected[..part.Length].SequenceEqual(part)) return false;
            expected = expected[part.Length..];
        }
        return true;
    }

    /// <summary>Writes the whole blob to <paramref name="output"/> as base64 in chunks.</summary>
    public void WriteBase64(Stream output)
    {
        var encoded = ArrayPool<byte>.Shared.Rent(Base64.GetMaxEncodedToUtf8Length(ChunkSize));
        byte[]? input = null;
        try
        {
            if (_scratch is not null)
            {
                input = ArrayPool<byte>.Shared.Rent(ChunkSize);
                _scratch.Position = 0;
            }
            for (long offset = 0; offset < _length;)
            {
                int count = (int)Math.Min(ChunkSize, _length - offset);
                ReadOnlySpan<byte> part;
                if (_scratch is not null)
                {
                    var bytes = input.AsSpan(0, count);
                    _scratch.ReadExactly(bytes);
                    part = bytes;
                }
                else
                {
                    part = _buffer!.WrittenSpan.Slice((int)offset, count);
                }
                offset += count;
                Base64.EncodeToUtf8(part, encoded, out _, out int written, isFinalBlock: offset == _length);
                output.Write(encoded, 0, written);
            }
        }
        finally
        {
            ArrayPool<byte>.Shared.Return(encoded);
            if (input is not null) ArrayPool<byte>.Shared.Return(input);
        }
    }

    private BlobView Add<T>(ReadOnlySpan<T> values, string type) where T : unmanaged
    {
        if (_scratch is not null)
        {
            long scratchOffset = checked(_length + 3) & ~3L;
            long length = checked(scratchOffset + (long)values.Length * Unsafe.SizeOf<T>());
            if (length > (1L << 53) - 1)
                throw new InvalidDataException("The HTML viewer binary offsets must fit in JavaScript integers.");
            if (_scratch.Position != _length) _scratch.Position = _length;
            int padding = (int)(scratchOffset - _length);
            ReadOnlySpan<byte> zeros = [0, 0, 0];
            if (padding != 0) _scratch.Write(zeros[..padding]);
            _scratch.Write(MemoryMarshal.AsBytes(values));
            _length = length;
            return new BlobView(scratchOffset, values.Length, type);
        }

        int written = _buffer!.WrittenCount;
        var (offset, end) = CheckAppend(written, values.Length, Unsafe.SizeOf<T>());
        int added = end - written;
        if (added > 0)
        {
            int padding = offset - written;
            var target = _buffer.GetSpan(added);
            target[..padding].Clear();
            MemoryMarshal.AsBytes(values).CopyTo(target[padding..]);
            _buffer.Advance(added);
        }
        _length = end;
        return new BlobView(offset, values.Length, type);
    }

    internal static (int Offset, int End) CheckAppend(int written, int count, int elementSize)
    {
        long offset = (written + 3L) & ~3L;
        int end = CheckByteCount(offset + (long)count * elementSize, Array.MaxLength);
        return ((int)offset, end);
    }

    internal static int CheckByteCount(long required, int limit)
    {
        if (required > limit)
        {
            throw new InvalidDataException($"The HTML viewer binary buffer requires {required} bytes, exceeding the limit of {limit} bytes.");
        }
        return (int)required;
    }
}
