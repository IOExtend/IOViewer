using System.Text;
using System.Text.Json;
using IOScene;
using IOViewer.Cli;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

[Collection("Console")]
public class GlbPrimitiveModeTests
{
    [Theory]
    [InlineData(0, new byte[] { 2, 0 }, SceneTopology.Points, new[] { 2, 0 })]
    [InlineData(1, new byte[] { 2, 0, 3, 1 }, SceneTopology.Lines, new[] { 2, 0, 3, 1 })]
    [InlineData(2, new byte[] { 0, 1, 3, 2 }, SceneTopology.Lines, new[] { 0, 1, 1, 3, 3, 2, 2, 0 })]
    [InlineData(3, new byte[] { 0, 1, 3, 2 }, SceneTopology.Lines, new[] { 0, 1, 1, 3, 3, 2 })]
    [InlineData(4, new byte[] { 0, 1, 2 }, SceneTopology.Triangles, new[] { 0, 1, 2 })]
    [InlineData(5, new byte[] { 2, 0, 3, 1 }, SceneTopology.Triangles, new[] { 2, 0, 3, 3, 0, 1 })]
    [InlineData(5, null, SceneTopology.Triangles, new[] { 0, 1, 2, 2, 1, 3 })]
    [InlineData(6, new byte[] { 0, 1, 3, 2 }, SceneTopology.Triangles, new[] { 0, 1, 3, 0, 3, 2 })]
    public void Import_BuildsThePrimitivesDeclaredByMode(int mode, byte[]? indexData,
        SceneTopology topology, int[] expected)
    {
        using var glb = BuildGlb(mode, indexData);

        var doc = GlbViewerImporter.Load(glb);

        var geometry = Assert.Single(doc.Scene.Geometries);
        Assert.Equal(topology, geometry.Topology);
        Assert.Equal(expected, geometry.Indices);
        Assert.Empty(doc.Scene.Validate());

        var view = ViewerHtml.Export(doc);
        JsonElement payload = Assert.Single(view.Geometries.EnumerateArray());
        if (topology == SceneTopology.Triangles)
            Assert.False(payload.TryGetProperty("kind", out _));
        else
            Assert.Equal(topology == SceneTopology.Points ? "points" : "lines", payload.GetProperty("kind").GetString());
    }

    [Fact]
    public void ClusterSource_ReportsSkippedGlbPointsAndLines()
    {
        using var glb = BuildGlb(0, [0, 1, 2], mixed: true);
        using var errors = new StringWriter();
        var previousError = Console.Error;
        var directory = Directory.CreateTempSubdirectory();
        string input = Path.Combine(directory.FullName, "mixed.glb");
        string output = Path.Combine(directory.FullName, "mixed.ivmesh");
        try
        {
            File.WriteAllBytes(input, glb.ToArray());
            Console.SetError(errors);

            Assert.Equal(0, Program.Main([input, "-o", output]));
            Assert.True(File.Exists(output));
            Assert.Contains("Warning: 2 non-triangle meshes were skipped.", errors.ToString());
        }
        finally
        {
            Console.SetError(previousError);
            File.Delete(output);
            File.Delete(input);
            directory.Delete();
        }
    }

    private static MemoryStream BuildGlb(int mode, byte[]? indices, bool mixed = false)
    {
        // Four positions (a unit square), followed by a separate optional unsigned-byte index accessor.
        using var bin = new MemoryStream();
        using (var writer = new BinaryWriter(bin, Encoding.UTF8, leaveOpen: true))
        {
            float[] positions = [0, 0, 0, 1, 0, 0, 0, 1, 0, 1, 1, 0];
            foreach (float position in positions) writer.Write(position);
            if (indices is not null) writer.Write(indices);
            while (bin.Length % 4 != 0) writer.Write((byte)0);
        }

        string indexView = indices is null ? "" : $$""", {"buffer":0,"byteOffset":48,"byteLength":{{indices.Length}},"target":34963}""";
        string indexAccessor = indices is null ? "" : $$""", {"bufferView":1,"componentType":5121,"count":{{indices.Length}},"type":"SCALAR"}""";
        string indexProperty = indices is null ? "" : """, "indices":1""";
        string additional = mixed ? """, {"attributes":{"POSITION":0},"mode":2,"indices":1}, {"attributes":{"POSITION":0},"indices":1}""" : "";
        string json = $$"""
            {
              "asset":{"version":"2.0"},
              "buffers":[{"byteLength":{{bin.Length}}}],
              "bufferViews":[{"buffer":0,"byteLength":48,"target":34962}{{indexView}}],
              "accessors":[{"bufferView":0,"componentType":5126,"count":4,"type":"VEC3","min":[0,0,0],"max":[1,1,0]}{{indexAccessor}}],
              "meshes":[{"primitives":[{"attributes":{"POSITION":0},"mode":{{mode}}{{indexProperty}}}{{additional}}]}],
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
        glb.Write((int)bin.Length);
        glb.Write(0x004E4942u);
        glb.Write(bin.ToArray());
        stream.Position = 0;
        return stream;
    }
}
