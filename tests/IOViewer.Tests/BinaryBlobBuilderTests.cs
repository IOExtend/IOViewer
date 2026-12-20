using System.Text;
using IOViewer.Exporters;
using Xunit;

namespace IOViewer.Tests;

public class BinaryBlobBuilderTests
{
    [Fact]
    public void CheckAppend_IncludesAlignmentAtTheArrayLimit()
    {
        int lastAligned = Array.MaxLength & ~3;
        Assert.Equal((lastAligned - 4, lastAligned), BinaryBlobBuilder.CheckAppend(lastAligned - 6, 1, sizeof(float)));

        var error = Assert.Throws<InvalidDataException>(() => BinaryBlobBuilder.CheckAppend(lastAligned - 2, 1, sizeof(float)));
        Assert.Equal($"The HTML viewer binary buffer requires {(long)lastAligned + 4} bytes, exceeding the limit of {Array.MaxLength} bytes.", error.Message);
    }

    [Fact]
    public void CheckAppend_ReportsTheSizeOfAnArrayThatExceedsInt32Bytes()
    {
        const long required = (long)int.MaxValue * sizeof(float);
        var error = Assert.Throws<InvalidDataException>(() => BinaryBlobBuilder.CheckAppend(0, int.MaxValue, sizeof(float)));
        Assert.Equal($"The HTML viewer binary buffer requires {required} bytes, exceeding the limit of {Array.MaxLength} bytes.", error.Message);
    }

    [Fact]
    public void CheckByteCount_RejectsAByteSpanOverInt32MaxValue()
    {
        const long required = (long)int.MaxValue + 1;
        Assert.Equal(int.MaxValue, BinaryBlobBuilder.CheckByteCount(int.MaxValue, int.MaxValue));
        var error = Assert.Throws<InvalidDataException>(() => BinaryBlobBuilder.CheckByteCount(required, int.MaxValue));
        Assert.Equal($"The HTML viewer binary buffer requires {required} bytes, exceeding the limit of {int.MaxValue} bytes.", error.Message);
    }

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void Add_PreservesTypedOffsetsAndZeroPadding(bool useScratch)
    {
        using var scratch = useScratch ? new MemoryStream() : null;
        var blob = new BinaryBlobBuilder(scratch);
        Assert.Equal(new BlobView(0, 1, "i16"), blob.Add(new short[] { -1 }));
        Assert.Equal(new BlobView(4, 0, "u16"), blob.Add(ReadOnlySpan<ushort>.Empty));
        Assert.True(blob.Matches(new BlobView(0, 1, "i16"), [255, 255]));
        Assert.False(blob.Matches(new BlobView(0, 1, "i16"), [255, 254]));
        Assert.Equal(new BlobView(4, 1, "f32"), blob.Add(new float[] { 1 }));

        using var output = new MemoryStream();
        blob.WriteBase64(output);
        byte[] expected = [255, 255, 0, 0, 0, 0, 128, 63];
        Assert.Equal(expected, Convert.FromBase64String(Encoding.ASCII.GetString(output.ToArray())));
    }

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void Matches_ComparesByteArraysAtTheirOwnWidth(bool useScratch)
    {
        using var scratch = useScratch ? new MemoryStream() : null;
        var blob = new BinaryBlobBuilder(scratch);
        var colors = blob.Add(new byte[] { 1, 2, 3 }.AsSpan());
        Assert.Equal(new BlobView(0, 3, "u8"), colors);

        Assert.True(blob.Matches(colors, [1, 2, 3]));
        Assert.False(blob.Matches(colors, [1, 2, 4]));
        Assert.False(blob.Matches(colors, [1, 2, 3, 0]));
    }

    [Fact]
    public void Scratch_StreamsTheSameBase64AcrossChunksAndPreservesTheCallerStream()
    {
        using var scratch = new MemoryStream();
        using var actual = new MemoryStream();
        using var expected = new MemoryStream();
        var file = new BinaryBlobBuilder(scratch);
        var memory = new BinaryBlobBuilder();
        int[] data = Enumerable.Range(0, 50_000).ToArray();
        Assert.Equal(memory.Add(data), file.Add(data));
        Assert.Equal(memory.Add(new ushort[] { 7 }), file.Add(new ushort[] { 7 }));
        file.WriteBase64(actual);
        memory.WriteBase64(expected);
        Assert.Equal(expected.ToArray(), actual.ToArray());
        Assert.True(scratch.CanRead);
    }
}
