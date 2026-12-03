using System.Buffers.Binary;
using System.Text;
using System.Text.Json;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using Xunit;

namespace IOViewer.Tests;

public class GlbSharedGeometryTests
{
    // One triangle mesh (first vertex configurable, others (1,0,0), (0,1,0)) plus the given nodes and scene roots.
    internal static ViewerDocument Import(string nodesJson, string rootNodes, float[]? vertex0 = null)
    {
        using var glb = BuildGlb(nodesJson, $$""" "scenes": [{ "nodes": [{{rootNodes}}] }] """, vertex0);
        return GlbViewerImporter.Load(glb, "Test");
    }

    internal static MemoryStream BuildGlb(string nodesJson, string sceneProperties, float[]? vertex0 = null)
    {
        var bin = new byte[44];
        float[] pos = [vertex0?[0] ?? 0, vertex0?[1] ?? 0, vertex0?[2] ?? 0, 1, 0, 0, 0, 1, 0];
        for (int i = 0; i < 9; i++) BinaryPrimitives.WriteSingleLittleEndian(bin.AsSpan(i * 4, 4), pos[i]);
        for (int i = 0; i < 3; i++) BinaryPrimitives.WriteUInt16LittleEndian(bin.AsSpan(36 + i * 2, 2), (ushort)i);

        string json = $$"""
        {
          "asset": { "version": "2.0" },
          "buffers": [{ "byteLength": 44 }],
          "bufferViews": [
            { "buffer": 0, "byteOffset": 0, "byteLength": 36 },
            { "buffer": 0, "byteOffset": 36, "byteLength": 6 }
          ],
          "accessors": [
            { "bufferView": 0, "componentType": 5126, "count": 3, "type": "VEC3" },
            { "bufferView": 1, "componentType": 5123, "count": 3, "type": "SCALAR" }
          ],
          "meshes": [{ "name": "Tri", "primitives": [{ "attributes": { "POSITION": 0 }, "indices": 1 }] }],
          "nodes": [{{nodesJson}}],
          {{sceneProperties}}
        }
        """;

        byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
        byte[] paddedJson = new byte[(jsonBytes.Length + 3) / 4 * 4];
        Array.Fill(paddedJson, (byte)0x20);
        jsonBytes.CopyTo(paddedJson, 0);

        var ms = new MemoryStream();
        using var bw = new BinaryWriter(ms, Encoding.UTF8, leaveOpen: true);
        bw.Write(0x46546C67u);
        bw.Write(2u);
        bw.Write((uint)(12 + 8 + paddedJson.Length + 8 + bin.Length));
        bw.Write((uint)paddedJson.Length);
        bw.Write(0x4E4F534Au);
        bw.Write(paddedJson);
        bw.Write((uint)bin.Length);
        bw.Write(0x004E4942u);
        bw.Write(bin);
        bw.Flush();
        ms.Position = 0;
        return ms;
    }

    private static void AssertNear(Vector3d expected, Vector3d actual)
    {
        Assert.True(Vector3d.Distance(expected, actual) < 1e-6, $"expected {expected}, got {actual}");
    }

    private static Vector3d World(ViewerDocument doc, int instanceIndex)
    {
        var instance = doc.Scene.Instances[instanceIndex];
        var geometry = Assert.Single(doc.Scene.Geometries, g => g.Id == instance.GeometryId);
        return (instance.Transform ?? Transform3d.Identity).Apply(geometry.Vertices[0]);
    }

    [Fact]
    public void TwoNodesSharingMesh_ProduceOneGeometryTwoInstances()
    {
        var doc = Import("""{ "mesh": 0, "translation": [0,0,0] }, { "mesh": 0, "translation": [10,0,0] }""", "0, 1");

        Assert.Single(doc.Scene.Geometries);
        Assert.Equal(2, doc.Scene.Instances.Count);
        Assert.Equal(doc.Scene.Instances[0].GeometryId, doc.Scene.Instances[1].GeometryId);
        AssertNear(new Vector3d(10, 0, 0), World(doc, 1));
        Assert.Empty(doc.Scene.Validate());
    }

    [Fact]
    public void ExplicitSourceIdGroupsPlacementsWithoutUsingLocalSceneIds()
    {
        var doc = Import("""
            { "children": [1, 2], "extras": { "elementId": 430012 } },
            { "mesh": 0, "extras": { "elementId": 430012 } },
            { "mesh": 0, "translation": [10,0,0], "extras": { "elementId": 430012 } },
            { "mesh": 0, "extras": { "elementId": "430012" } },
            { "mesh": 0, "extras": null }
            """, "0, 3, 4");

        var linked = Assert.Single(doc.Scene.Elements, element => element.SourceId == "430012");
        Assert.Equal(3, doc.Scene.Elements.Count);
        Assert.Equal(2, doc.Scene.Instances.Count(instance => instance.ElementId == linked.Id));
        AssertNear(new Vector3d(10, 0, 0), World(doc, 1));
        Assert.Empty(doc.Scene.Validate());
    }

    [Fact]
    public void CsvUniqueIdsSurviveViewerJsonAndMarkConflictingPlacements()
    {
        var doc = Import("""
            { "children": [1, 2], "extras": { "elementId": 101, "uniqueId": "wall" } },
            { "mesh": 0, "extras": { "elementId": 101 } },
            { "mesh": 0, "extras": { "elementId": 101, "uniqueId": "wall" } },
            { "mesh": 0, "extras": { "elementId": 202, "uniqueId": "first" } },
            { "mesh": 0, "extras": { "elementId": 202, "uniqueId": "other" } },
            { "extras": { "elementId": 303, "uniqueId": "without-mesh" } },
            { "mesh": 0, "extras": { "elementId": 404, "uniqueId": 42 } }
            """, "0, 3, 4, 5, 6");

        using var buffer = new MemoryStream(Encoding.UTF8.GetBytes(JsonViewerExporter.ExportToString(doc)));
        var restored = JsonViewerImporter.Load(buffer);
        var identities = ViewerHtml.Export(restored, new HtmlViewerOptions { IncludeProperties = false })
            .Meta.GetProperty("glbUniqueIds");
        Assert.Equal("wall", identities.GetProperty("101").GetString());
        Assert.Equal(JsonValueKind.Null, identities.GetProperty("202").ValueKind);
        Assert.Equal("without-mesh", identities.GetProperty("303").GetString());
        Assert.False(identities.TryGetProperty("404", out _));
    }

    [Fact]
    public void YUp_IsConvertedToZUp()
    {
        var doc = Import("""{ "mesh": 0 }""", "0", [0, 1, 0]);

        AssertNear(new Vector3d(0, 0, 1), World(doc, 0));
    }

    [Fact]
    public void NodeRotationQuaternion_IsApplied()
    {
        var doc = Import("""{ "mesh": 0, "rotation": [0, 0.7071068, 0, 0.7071068] }""", "0", [1, 0, 0]);

        AssertNear(new Vector3d(0, 1, 0), World(doc, 0));
    }

    [Fact]
    public void NestedNodes_ComposeParentThenChild()
    {
        var doc = Import("""
            { "translation": [5,7,11], "rotation": [0,0,0.7071068,0.7071068], "scale": [2,3,4], "children": [1] },
            { "mesh": 0, "translation": [1,2,3], "rotation": [0,0.7071068,0,0.7071068], "scale": [2,3,4] }
            """, "0", [1, 1, 1]);

        // Child takes (1,1,1) to (5,5,1), then parent to (-10,17,15) before Y-up to Z-up.
        AssertNear(new Vector3d(-10, -15, 17), World(doc, 0));
    }

    [Fact]
    public void DefaultScene_SelectsTheReferencedScene()
    {
        using var glb = BuildGlb("""{ "mesh": 0 }""", """ "scene": 1, "scenes": [{}, { "nodes": [0] }] """);
        Assert.Single(GlbViewerImporter.Load(glb).Scene.Instances);
    }

    [Theory]
    [InlineData("\"scene\": -1, \"scenes\": [{ \"nodes\": [0] }]")]
    [InlineData("\"scene\": 1, \"scenes\": [{ \"nodes\": [0] }]")]
    [InlineData("\"scene\": 0, \"scenes\": []")]
    [InlineData("\"scene\": 0")]
    [InlineData("\"scene\": 2147483648, \"scenes\": [{}]")]
    [InlineData("\"scene\": \"0\", \"scenes\": [{}]")]
    public void DefaultScene_RejectsInvalidReference(string sceneProperties)
    {
        using var glb = BuildGlb("""{ "mesh": 0 }""", sceneProperties);
        var error = Assert.Throws<InvalidDataException>(() => GlbViewerImporter.Load(glb));
        Assert.Contains("glTF default scene index", error.Message);
    }

    [Fact]
    public void NodeMatrix_IsApplied()
    {
        var doc = Import("""{ "mesh": 0, "matrix": [1,0,0,0, 0,1,0,0, 0,0,1,0, 3,0,0,1] }""", "0");

        AssertNear(new Vector3d(3, 0, 0), World(doc, 0));
    }

    [Fact]
    public void NodeCycle_Throws()
    {
        Assert.Throws<InvalidDataException>(() => Import("""{ "children": [0] }""", "0"));
    }

    [Fact]
    public void NodeWithTwoParents_Throws()
    {
        Assert.Throws<InvalidDataException>(() =>
            Import("""{ "children": [2] }, { "children": [2] }, { "mesh": 0 }""", "0, 1"));
    }

    [Fact]
    public void SameRootListedTwice_Throws()
    {
        Assert.Throws<InvalidDataException>(() => Import("""{ "mesh": 0 }""", "0, 0"));
    }

    [Fact]
    public void DeepHierarchy_DoesNotOverflow()
    {
        const int depth = 100_000;
        var nodes = new StringBuilder();
        for (int i = 0; i < depth - 1; i++) nodes.Append("{\"children\":[").Append(i + 1).Append("]},");
        nodes.Append("{\"mesh\":0}");

        var doc = Import(nodes.ToString(), "0");

        Assert.Single(doc.Scene.Instances);
    }
}
