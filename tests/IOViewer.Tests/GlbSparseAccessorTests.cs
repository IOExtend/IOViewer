using System.Text;
using IOScene;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

public class GlbSparseAccessorTests
{
    private static readonly int[] Triangle = [0, 1, 2];
    [Theory]
    [InlineData(false, 5121)]
    [InlineData(false, 5123)]
    [InlineData(false, 5125)]
    [InlineData(true, 5121)]
    [InlineData(true, 5123)]
    [InlineData(true, 5125)]
    public void SparseGeometry_ReplacesOnlySelectedEntries(bool denseBase, int sparseIndexType)
    {
        using var glb = BuildGlb(denseBase, sparseIndexType);
        var scene = GlbViewerImporter.Load(glb).Scene;
        var mesh = Assert.Single(scene.Geometries);
        Assert.Equal(new[] { new Vector3d(0, 0, 0), new Vector3d(2, 0, 1), new Vector3d(0, 3, 0) }, mesh.Vertices);
        Assert.Equal(Triangle, mesh.Indices);
        Assert.Equal(new[] { new Vector3d(0, 0, 1), new Vector3d(0, 1, 0), new Vector3d(0, 0, 1) }, mesh.Normals);
        Assert.Empty(scene.Validate());
    }

    [Fact]
    public void ImplicitZeroPositions_LoadWithoutAViewOrBinaryChunk()
    {
        using var glb = WriteGlb("""
            {
              "asset":{"version":"2.0"},
              "accessors":[{"componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[0,0,0]}],
              "meshes":[{"primitives":[{"attributes":{"POSITION":0}}]}],
              "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
            }
            """);

        var scene = GlbViewerImporter.Load(glb).Scene;

        var geometry = Assert.Single(scene.Geometries);
        Assert.Equal(Enumerable.Repeat(Vector3d.Zero, 3), geometry.Vertices);
        Assert.Equal(Triangle, geometry.Indices);
        Assert.Single(scene.Instances);
    }

    [Fact]
    public void RequiredDraco_IsNotInterpretedAsImplicitZeroGeometry()
    {
        using var glb = WriteGlb("""
            {
              "asset":{"version":"2.0"},
              "extensionsUsed":["KHR_draco_mesh_compression"],
              "extensionsRequired":["KHR_draco_mesh_compression"],
              "accessors":[{"componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[1,1,0]}],
              "meshes":[{"primitives":[{"attributes":{"POSITION":0},"extensions":{
                "KHR_draco_mesh_compression":{"bufferView":0,"attributes":{"POSITION":0}}
              }}]}],
              "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
            }
            """);

        var error = Assert.Throws<NotSupportedException>(() => GlbViewerImporter.Load(glb));

        Assert.Contains("KHR_draco_mesh_compression", error.Message);
    }

    [Fact]
    public void SparseGeometry_RejectsValuesOutsideTheirBufferView()
    {
        using var glb = BuildGlb(denseBase: false, sparseIndexType: 5121, positionValueOffset: 8);

        var error = Assert.Throws<InvalidDataException>(() => GlbViewerImporter.Load(glb));

        Assert.Contains("data exceeds its buffer view", error.Message);
    }

    [Fact]
    public void SparseGeometry_RejectsDuplicateSlots()
    {
        using var glb = BuildGlb(denseBase: false, sparseIndexType: 5121, lastPositionSlot: 1);

        var error = Assert.Throws<InvalidDataException>(() => GlbViewerImporter.Load(glb));

        Assert.Contains("strictly increasing and in range", error.Message);
    }

    [Fact]
    public void ImplicitAccessorBudget_AccountsForDecodedValuesAcrossAccessors()
    {
        long remaining = 3 * sizeof(double) + sizeof(int);
        GlbViewerImporter.ReserveImplicitAccessorBytes<Vector3d>(1, ref remaining);
        Assert.Equal(sizeof(int), remaining);
        GlbViewerImporter.ReserveImplicitAccessorBytes<int>(1, ref remaining);
        Assert.Equal(0, remaining);

        Assert.Throws<InvalidDataException>(() => GlbViewerImporter.ReserveImplicitAccessorBytes<int>(1, ref remaining));
        Assert.Equal(0, remaining);
    }

    private static MemoryStream BuildGlb(bool denseBase, int sparseIndexType, int positionValueOffset = 4, int lastPositionSlot = 2)
    {
        using var bin = new MemoryStream();
        using var bw = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true);
        void Vector(float x, float y, float z) { bw.Write(x); bw.Write(y); bw.Write(z); }
        var views = new List<string>();
        int View(Action write, int stride = 0)
        {
            while (bin.Position % 4 != 0) bw.Write((byte)0);
            long start = bin.Position;
            write();
            string strideJson = stride == 0 ? "" : $", \"byteStride\": {stride}";
            views.Add($$"""{"buffer":0,"byteOffset":{{start}},"byteLength":{{bin.Position - start}}{{strideJson}}}""");
            return views.Count - 1;
        }
        void SparseIndex(int index)
        {
            if (sparseIndexType == 5121) bw.Write((byte)index);
            else if (sparseIndexType == 5123) bw.Write((ushort)index);
            else bw.Write((uint)index);
        }

        int positionBase = View(() =>
        {
            for (int i = 0; i < 3; i++) { bw.Write(100f); Vector(0, 0, 0); }
        }, 16);
        int positionSlots = View(() => { SparseIndex(0); SparseIndex(1); SparseIndex(lastPositionSlot); });
        int positionValues = View(() => { bw.Write(100f); Vector(2, 0, 1); Vector(0, 3, 0); });
        int normalBase = View(() => { for (int i = 0; i < 3; i++) Vector(0, 0, 1); });
        int normalSlots = View(() => SparseIndex(1));
        int normalValues = View(() => Vector(0, 1, 0));
        int indexSlots = View(() => { SparseIndex(1); SparseIndex(2); });
        int indexValues = View(() => { bw.Write((ushort)1); bw.Write((ushort)2); });
        while (bin.Position % 4 != 0) bw.Write((byte)0);
        string baseProperties = denseBase ? $"\"bufferView\":{positionBase},\"byteOffset\":4," : "";
        int slotWidth = sparseIndexType == 5121 ? 1 : sparseIndexType == 5123 ? 2 : 4;
        string json = $$"""
        {
          "asset":{"version":"2.0"},
          "buffers":[{"byteLength":{{bin.Length}}}],
          "bufferViews":[{{string.Join(",", views)}}],
          "accessors":[
            { {{baseProperties}} "componentType":5126,"count":3,"type":"VEC3","min":[0,0,0],"max":[2,3,1],
              "sparse":{"count":2,"indices":{"bufferView":{{positionSlots}},"byteOffset":{{slotWidth}},"componentType":{{sparseIndexType}}},
                "values":{"bufferView":{{positionValues}},"byteOffset":{{positionValueOffset}}} } },
            {"bufferView":{{normalBase}},"componentType":5126,"count":3,"type":"VEC3",
              "sparse":{"count":1,"indices":{"bufferView":{{normalSlots}},"componentType":{{sparseIndexType}}},
                "values":{"bufferView":{{normalValues}} } } },
            {"componentType":5123,"count":3,"type":"SCALAR",
              "sparse":{"count":2,"indices":{"bufferView":{{indexSlots}},"componentType":{{sparseIndexType}}},
                "values":{"bufferView":{{indexValues}} } } }
          ],
          "meshes":[{"primitives":[{"attributes":{"POSITION":0,"NORMAL":1},"indices":2} ] } ],
          "nodes":[{"mesh":0}],"scenes":[{"nodes":[0]}],"scene":0
        }
        """;
        return WriteGlb(json, bin.ToArray());
    }

    private static MemoryStream WriteGlb(string json, byte[]? bin = null)
    {
        byte[] jsonBytes = Encoding.UTF8.GetBytes(json.PadRight((json.Length + 3) / 4 * 4));
        var glb = new MemoryStream();
        using var writer = new BinaryWriter(glb, Encoding.UTF8, leaveOpen: true);
        writer.Write(0x46546C67u);
        writer.Write(2u);
        writer.Write((uint)(20 + jsonBytes.Length + (bin is null ? 0 : 8 + bin.Length)));
        writer.Write((uint)jsonBytes.Length);
        writer.Write(0x4E4F534Au);
        writer.Write(jsonBytes);
        if (bin is not null)
        {
            writer.Write((uint)bin.Length);
            writer.Write(0x004E4942u);
            writer.Write(bin);
        }
        glb.Position = 0;
        return glb;
    }
}
