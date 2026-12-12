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

    private static MemoryStream BuildGlb(bool denseBase, int sparseIndexType)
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
        int positionSlots = View(() => { SparseIndex(0); SparseIndex(1); SparseIndex(2); });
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
                "values":{"bufferView":{{positionValues}},"byteOffset":4} } },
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
        byte[] jsonBytes = Encoding.UTF8.GetBytes(json.PadRight((json.Length + 3) / 4 * 4));
        var glb = new MemoryStream();
        using var writer = new BinaryWriter(glb, Encoding.UTF8, leaveOpen: true);
        writer.Write(0x46546C67u);
        writer.Write(2u);
        writer.Write((uint)(28 + jsonBytes.Length + bin.Length));
        writer.Write((uint)jsonBytes.Length);
        writer.Write(0x4E4F534Au);
        writer.Write(jsonBytes);
        writer.Write((uint)bin.Length);
        writer.Write(0x004E4942u);
        writer.Write(bin.ToArray());
        glb.Position = 0;
        return glb;
    }
}
