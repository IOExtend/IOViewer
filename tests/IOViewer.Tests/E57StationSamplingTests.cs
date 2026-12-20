using System.Buffers.Binary;
using System.Globalization;
using System.Text;
using IOViewer.Cli;
using IOViewer.Importers;
using SkiaSharp;
using Xunit;

namespace IOViewer.Tests;

[Collection("Console")]
public sealed class E57StationSamplingTests
{
    [Theory]
    [InlineData(800_000, 0, true, 1_000_000, 272_728)]
    [InlineData(800_000, 1, true, 1_000_000, 272_728)]
    [InlineData(600_000, 0, true, 900_000, 300_000)]
    [InlineData(800_000, 0, false, 1_000_000, 200_000)]
    public void Cli_Samples_Valid_Returns_Only_For_Displayable_Photos(int firstCount, int invalidParity,
        bool displayable, int expectedTotal, int expectedSecond)
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-valid-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, firstCount, invalidParity, displayable);
            Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Equal(displayable ? 1 : 0, output.Panoramas.Count);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            Assert.Equal(expectedSecond, scans[1].Vertices.Count);
            Assert.Equal(expectedTotal, scans.Sum(scan => scan.Vertices.Count));
            var colors = output.PointColors[scans[1].Id];
            Assert.Equal(scans[1].Vertices.Count * 3, colors.Length);
            for (int i = 0; i < scans[1].Vertices.Count; i++)
            {
                byte x = (byte)scans[1].Vertices[i].X;
                Assert.NotEqual(invalidParity, x % 2);
                Assert.Equal(x, colors[i * 3]);
            }
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    [Theory]
    [InlineData(600_000, false)]
    [InlineData(3_000_800, true)]
    public void Cli_Keeps_The_Readable_Scene_When_A_Later_Scan_Has_A_Bad_Packet(int secondCount, bool badFirstPacket)
        => AssertCappedScene(1_000_000, secondCount, badFirstPacket ? ScanDefect.BadFirstPacket : ScanDefect.BadLastPacket);

    [Theory]
    [InlineData(600_000)]
    [InlineData(3_000_800)]
    public void Cli_Keeps_The_Readable_Scene_When_A_Later_Scan_Uses_An_Unsupported_Codec(int secondCount)
        => AssertCappedScene(1_000_000, secondCount, ScanDefect.UnsupportedCodec);

    [Theory]
    [InlineData(3_400_000)]
    [InlineData(3_400_800)]
    public void Cli_Keeps_All_Usable_Points_When_Invalid_Records_Push_The_Input_Past_The_Count_Cutoff(int secondCount)
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-sparse-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, 600_000, -1, true, secondCount, secondValidPrefix: 300_000);
            using var warnings = new StringWriter();
            var previousError = Console.Error;
            try
            {
                Console.SetError(warnings);
                Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            }
            finally
            {
                Console.SetError(previousError);
            }
            Assert.DoesNotContain("e57-sampling-fallback", warnings.ToString(), StringComparison.Ordinal);
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Single(output.Panoramas);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            Assert.Equal(600_000, scans[0].Vertices.Count);
            Assert.Equal(300_000, scans[1].Vertices.Count);
            var colors = output.PointColors[scans[1].Id];
            Assert.Equal(scans[1].Vertices.Count * 3, colors.Length);
            for (int i = 0; i < scans[1].Vertices.Count; i++)
                Assert.Equal((byte)scans[1].Vertices[i].X, colors[i * 3]);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    [Fact]
    public void Cli_Allocates_Points_To_Each_Scan_Above_The_Read_Cutoff()
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-cutoff-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, 2_400_000, -1, true, 2_400_000);
            using var warnings = new StringWriter();
            var previousError = Console.Error;
            try
            {
                Console.SetError(warnings);
                Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            }
            finally
            {
                Console.SetError(previousError);
            }
            Assert.Contains("Warning: points-capped: Sampled 1000000 points across E57 scans from 4800000 declared records.",
                warnings.ToString(), StringComparison.Ordinal);
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Single(output.Panoramas);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            Assert.Equal(500_000, scans[0].Vertices.Count);
            Assert.Equal(500_000, scans[1].Vertices.Count);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    [Fact]
    public void Cli_Keeps_The_Photographed_Scan_Above_The_Read_Cutoff()
    {
        // Two 2,000,000-point scans sit exactly at the two-pass cutoff; one more packet crosses it.
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-photo-cutoff-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, 2_000_000, -1, true, 2_000_800);
            Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Single(output.Panoramas);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            Assert.Equal(1_000_000, scans.Sum(scan => scan.Vertices.Count));
            Assert.InRange(scans[0].Vertices.Count, 490_000, 510_000);
            Assert.InRange(scans[1].Vertices.Count, 490_000, 510_000);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    [Theory]
    [InlineData(-1)]
    [InlineData(1)]
    public void Cli_Samples_Both_Halves_Of_A_Scan_Above_The_Count_Cutoff(int secondInvalidParity)
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-scan-extent-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, 1_000_000, secondInvalidParity, true, 7_000_000, splitFirstScan: true);
            Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Single(output.Panoramas);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            Assert.Equal(125_000, scans[0].Vertices.Count);
            Assert.Equal(1_000_000, scans.Sum(scan => scan.Vertices.Count));
            Assert.InRange(scans[0].Vertices.Count(vertex => vertex.X == 200), 62_499, 62_501);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    [Theory]
    [InlineData(-1)]
    [InlineData(800)]
    public void Cli_Uses_The_Ordinary_Cap_When_The_Sequential_Read_Would_Exceed_The_Work_Limit(int secondValidPrefix)
        => AssertCappedScene(1_000_000, 7_000_800, ScanDefect.None, secondValidPrefix,
            reason: "declared record count exceeds the sampling work limit");

    [Fact]
    public void Cli_Warns_When_Sparse_Records_Force_A_Capped_Read()
        => AssertCappedScene(1_000_000, 3_000_800, ScanDefect.None, 800,
            reason: "distributed sample did not fill the point limit");

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void Cli_Retains_Both_Paired_Surfaces_Within_Each_Sampled_Scan(bool reverseSurfaces)
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-surfaces-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, 1_000_000, -1, true, 1_000_000, pairedSurfaces: true, reverseSurfaces: reverseSurfaces);
            Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            var output = JsonViewerImporter.Load(snapshot);
            var scans = output.Scene.Geometries;
            Assert.Equal(2, scans.Count);
            foreach (var scan in scans)
            {
                Assert.Equal(500_000, scan.Vertices.Count);
                var xs = scan.Vertices.Select(vertex => vertex.X).ToArray();
                Assert.Equal(0.0, xs.Min());
                Assert.Equal(200.0, xs.Max());
                Assert.Equal(250_000, xs.Count(x => x == 0.0));
                Assert.Equal(250_000, xs.Count(x => x == 200.0));
            }
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    // The first scan alone fills the point limit, as the capped reader leaves it: the second scan is never reached.
    private static void AssertCappedScene(int firstCount, int secondCount, ScanDefect defect, int secondValidPrefix = -1, string? reason = null)
    {
        var temp = Directory.CreateTempSubdirectory("ioviewer-e57-capped-");
        try
        {
            string input = Path.Combine(temp.FullName, "stations.e57");
            string snapshot = Path.Combine(temp.FullName, "stations.json");
            WriteE57(input, firstCount, -1, true, secondCount, defect, secondValidPrefix: secondValidPrefix);
            using var warnings = new StringWriter();
            var previousError = Console.Error;
            try
            {
                Console.SetError(warnings);
                Assert.Equal(0, Program.Main([input, "-o", snapshot]));
            }
            finally
            {
                Console.SetError(previousError);
            }
            var warning = warnings.ToString();
            Assert.Contains("Warning: e57-sampling-fallback:", warning, StringComparison.Ordinal);
            Assert.Contains(reason ?? "a scan could not be read during sampling", warning, StringComparison.Ordinal);
            Assert.Contains("Later scans may be underrepresented", warning, StringComparison.Ordinal);
            var output = JsonViewerImporter.Load(snapshot);
            Assert.Single(output.Panoramas);
            var scans = output.Scene.Geometries;
            var geometry = Assert.Single(scans);
            Assert.Equal(1_000_000, geometry.Vertices.Count);
            var colors = output.PointColors[geometry.Id];
            Assert.Equal(geometry.Vertices.Count * 3, colors.Length);
            for (int i = 0; i < geometry.Vertices.Count; i++)
                Assert.Equal((byte)geometry.Vertices[i].X, colors[i * 3]);
        }
        finally
        {
            temp.Delete(recursive: true);
        }
    }

    private enum ScanDefect { None, BadFirstPacket, BadLastPacket, UnsupportedCodec }

    private static void WriteE57(string path, int firstCount, int invalidParity, bool displayable,
        int secondCount = 600_000, ScanDefect secondDefect = ScanDefect.None,
        bool pairedSurfaces = false, bool reverseSurfaces = false, int secondValidPrefix = -1, bool splitFirstScan = false)
    {
        using var logical = new MemoryStream();
        logical.Write(new byte[48]);
        string first = Scan("A", firstCount, -1, ScanDefect.None, -1);
        string second = Scan("B", secondCount, invalidParity, secondDefect, secondValidPrefix);

        using var bitmap = new SKBitmap(16, 8);
        bitmap.Erase(SKColors.Blue);
        using var image = SKImage.FromBitmap(bitmap);
        using var encoded = image.Encode(SKEncodedImageFormat.Jpeg, 90);
        var jpeg = encoded.ToArray();
        int blob = (int)logical.Position, blobLength = (16 + jpeg.Length + 3) & ~3;
        var blobHeader = new byte[16];
        BinaryPrimitives.WriteUInt64LittleEndian(blobHeader.AsSpan(8), (ulong)blobLength);
        logical.Write(blobHeader);
        logical.Write(jpeg);
        logical.Write(new byte[blobLength - 16 - jpeg.Length]);
        int xmlOffset = (int)logical.Position;
        var xml = Encoding.UTF8.GetBytes(FormattableString.Invariant($"""
            <e57Root xmlns="http://www.astm.org/e57/2010" type="Structure">
              <data3D type="Vector" allowHeterogeneousChildren="1">{first}{second}</data3D>
              <images2D type="Vector" allowHeterogeneousChildren="1"><vectorChild type="Structure">
                <associatedData3DGuid type="String">B</associatedData3DGuid>
                <pose type="Structure"><translation type="Structure"><x type="Float">1</x><y type="Float">1</y><z type="Float">1</z></translation></pose>
                <sphericalRepresentation type="Structure">
                  <jpegImage type="Blob" fileOffset="{Physical(blob)}" length="{jpeg.Length}"/>
                  <imageWidth type="Integer">{(displayable ? 16 : 17)}</imageWidth><imageHeight type="Integer">8</imageHeight>
                  <pixelWidth type="Float">0.25</pixelWidth><pixelHeight type="Float">0.25</pixelHeight>
                </sphericalRepresentation>
              </vectorChild></images2D>
            </e57Root>
            """));
        logical.Write(xml);
        int pages = ((int)logical.Length + 1019) / 1020;
        logical.SetLength(pages * 1020);
        var bytes = logical.GetBuffer();
        "ASTM-E57"u8.CopyTo(bytes);
        BinaryPrimitives.WriteUInt32LittleEndian(bytes.AsSpan(8), 1);
        U64(16, pages * 1024);
        U64(24, Physical(xmlOffset));
        U64(32, xml.Length);
        U64(40, 1024);
        using var file = File.Create(path);
        Span<byte> checksum = stackalloc byte[4];
        for (int i = 0; i < pages; i++)
        {
            var page = bytes.AsSpan(i * 1020, 1020);
            file.Write(page);
            uint crc = uint.MaxValue;
            foreach (byte value in page) crc = CrcTable[(byte)(crc ^ value)] ^ (crc >> 8);
            BinaryPrimitives.WriteUInt32BigEndian(checksum, ~crc);
            file.Write(checksum);
        }

        void U64(int offset, int value) => BinaryPrimitives.WriteUInt64LittleEndian(bytes.AsSpan(offset), (ulong)value);

        string Scan(string id, int count, int parity, ScanDefect defect, int validPrefix)
        {
            const int records = 800;
            const int streams = 7;
            const int data = 6 + 2 * streams;
            const int invalidSize = records / 8;
            var packet = new byte[data + 4 * records + invalidSize];
            packet[0] = 1;
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(2), (ushort)(packet.Length - 1));
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(4), streams);
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(6), records); // x
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(12), invalidSize);
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(14), records); // red
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(16), records);
            BinaryPrimitives.WriteUInt16LittleEndian(packet.AsSpan(18), records);
            bool split = splitFirstScan && id == "A";
            for (int i = 0; i < records; i++)
            {
                byte x = split ? (byte)0 : !pairedSurfaces ? (byte)i
                    : (byte)((((i & 1) ^ (reverseSurfaces ? 1 : 0)) == 0) ? 0 : 200);
                packet[data + i] = packet[data + records + invalidSize + i] = x;
            }

            packet.AsSpan(data + records, invalidSize).Fill(parity switch { 0 => 0x55, 1 => 0xAA, _ => 0 });
            int offset = (int)logical.Position;
            var header = new byte[32];
            header[0] = 1;
            BinaryPrimitives.WriteUInt64LittleEndian(header.AsSpan(8), (ulong)(32 + count / records * packet.Length));
            BinaryPrimitives.WriteUInt64LittleEndian(header.AsSpan(16), (ulong)Physical(offset + header.Length));
            logical.Write(header);
            int packetCount = count / records;
            int badPacket = defect switch
            {
                ScanDefect.BadFirstPacket => 0,
                ScanDefect.BadLastPacket => packetCount - 1,
                _ => -1,
            };
            for (int i = 0; i < packetCount; i++)
            {
                if (i * records == validPrefix)
                    packet.AsSpan(data + records, invalidSize).Fill(byte.MaxValue);
                if (split && i == packetCount / 2)
                {
                    packet.AsSpan(data, records).Fill(200);
                    packet.AsSpan(data + records + invalidSize, records).Fill(200);
                }
                if (i != badPacket)
                {
                    logical.Write(packet);
                    continue;
                }

                // A stream count that the prototype does not have makes the packet unreadable.
                var broken = (byte[])packet.Clone();
                BinaryPrimitives.WriteUInt16LittleEndian(broken.AsSpan(4), streams - 1);
                logical.Write(broken);
            }

            // A codec other than plain bit-packing cannot be decoded.
            string codec = defect == ScanDefect.UnsupportedCodec ? "<vectorChild type=\"Structure\"><unknownCodec type=\"Structure\"/></vectorChild>" : "";
            return string.Create(CultureInfo.InvariantCulture, $"""
                <vectorChild type="Structure"><guid type="String">{id}</guid><name type="String">{id}</name>
                  <points type="CompressedVector" fileOffset="{Physical(offset)}" recordCount="{count}">
                    <prototype type="Structure">
                      <cartesianX type="Integer" minimum="0" maximum="255"/>
                      <cartesianY type="Integer" minimum="0" maximum="0"/>
                      <cartesianZ type="Integer" minimum="0" maximum="0"/>
                      <cartesianInvalidState type="Integer" minimum="0" maximum="1"/>
                      <colorRed type="Integer" minimum="0" maximum="255"/>
                      <colorGreen type="Integer" minimum="0" maximum="255"/>
                      <colorBlue type="Integer" minimum="0" maximum="255"/>
                    </prototype><codecs type="Vector" allowHeterogeneousChildren="1">{codec}</codecs>
                  </points>
                </vectorChild>
                """);
        }
    }

    private static int Physical(int logical) => logical / 1020 * 1024 + logical % 1020;
    private static readonly uint[] CrcTable = Enumerable.Range(0, 256).Select(i =>
    {
        uint value = (uint)i;
        for (int bit = 0; bit < 8; bit++) value = (value >> 1) ^ ((value & 1) == 0 ? 0 : 0x82F63B78u);
        return value;
    }).ToArray();
}
