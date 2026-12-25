using System.Text;
using IOScene;
using IOViewer.Importers;
using Xunit;

namespace IOViewer.Tests;

public class ObjNormalTests
{
    [Fact]
    public void FaceCornersKeepHardEdgesAndRelativeNormalsInHtml()
    {
        const string obj = """
            o Fold
            v 0 0 0
            v 1 0 0
            v 0 1 0
            v 0 0 1
            vt 0 0
            vn 0 0 4
            vn 0 3 0
            f 1/1/1 2/1/1 3/1/1
            f -4//-1 -1//-1 -3//-1
            vn 1 0 0
            l 1 2
            p 4
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var document = ObjViewerImporter.Load(stream);
        Assert.Empty(document.Scene.Validate());
        Assert.Single(document.Scene.Elements);
        var mesh = document.Scene.Geometries[0];
        Assert.Equal(6, mesh.Vertices.Count);
        Assert.Equal([0, 1, 2, 3, 4, 5], mesh.Indices);
        Assert.Equal(mesh.Vertices[0], mesh.Vertices[3]);
        Assert.Equal(mesh.Vertices[1], mesh.Vertices[5]);
        Assert.Equal([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitY, Vector3d.UnitY, Vector3d.UnitY], mesh.Normals);
        Assert.All(document.Scene.Geometries.Skip(1), g => Assert.Null(g.Normals));

        var html = ViewerHtml.Export(document);
        var triangles = html.Geometries.EnumerateArray().First(g => !g.TryGetProperty("kind", out _));
        Assert.Equal([0d, 0d, 1d, 0d, 0d, 1d, 0d, 0d, 1d, 0d, 1d, 0d, 0d, 1d, 0d, 0d, 1d, 0d], html.Normals(triangles)!);
    }

    [Fact]
    public void ConcaveFaceKeepsNormalOfEveryCornerAfterTriangulation()
    {
        const string obj = """
            v 0 0 0
            v 2 0 0
            v 2 2 0
            v 1 1 0
            v 0 2 0
            vn 0 0 1
            vn 1 0 1
            vn 0 1 1
            vn -1 0 1
            vn\
              0 -1 1
            f 1//1 2//2 3//3 4//4 5//5
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var mesh = Assert.Single(ObjViewerImporter.Load(stream).Scene.Geometries);
        Vector3d[] points = [new(0, 0, 0), new(2, 0, 0), new(2, 2, 0), new(1, 1, 0), new(0, 2, 0)];
        Vector3d[] directions = [new(0, 0, 1), new(1, 0, 1), new(0, 1, 1), new(-1, 0, 1), new(0, -1, 1)];
        Assert.Equal(5, mesh.Vertices.Count);
        Assert.Equal(9, mesh.Indices.Count);
        Assert.NotNull(mesh.Normals);
        for (int i = 0; i < mesh.Vertices.Count; i++)
            Assert.True(Vector3d.Dot(directions[Array.IndexOf(points, mesh.Vertices[i])].Normalized(), mesh.Normals[i]) > 0.999999);
    }

    [Fact]
    public void ConvexFaceSharesVerticesWhenNormalReferencesMatch()
    {
        const string obj = """
            v 0 0 0
            v 1 0 0
            v 1 1 0
            v 0 1 0
            vn 0 0 1
            f 1//1 2//1 3//1 4//1
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var mesh = Assert.Single(ObjViewerImporter.Load(stream).Scene.Geometries);
        Assert.Equal(4, mesh.Vertices.Count);
        Assert.Equal([0, 1, 2, 0, 2, 3], mesh.Indices);
        Assert.Equal([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ], mesh.Normals);
    }

    [Fact]
    public void IdenticalNormalizedDirectionsShareCornersAcrossNormalRecords()
    {
        const string obj = """
            v 0 0 0
            v 1 0 0
            v 1 1 0
            v 0 1 0
            vn 0 0 1
            vn 0 0 3
            f 1//1 2//1 3//1
            f 1//-1 3//-1 4//-1
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        using var control = new MemoryStream(Encoding.UTF8.GetBytes(obj.Replace("//-1", "//1", StringComparison.Ordinal)));
        var document = ObjViewerImporter.Load(stream);
        var expected = ObjViewerImporter.Load(control);
        var mesh = Assert.Single(document.Scene.Geometries);
        var expectedMesh = Assert.Single(expected.Scene.Geometries);
        Assert.Equal(4, mesh.Vertices.Count);
        Assert.Equal([0, 1, 2, 0, 2, 3], mesh.Indices);
        Assert.Equal(expectedMesh.Vertices, mesh.Vertices);
        Assert.Equal(expectedMesh.Normals, mesh.Normals);
        var html = ViewerHtml.Export(document);
        var reference = ViewerHtml.Export(expected);
        var g = Assert.Single(html.Geometries.EnumerateArray());
        var r = Assert.Single(reference.Geometries.EnumerateArray());
        Assert.Equal(reference.Normals(r), html.Normals(g));
    }

    [Fact]
    public void DistinctVertexRecordsAndNearbyDirectionsStayDistinct()
    {
        const string obj = """
            v 0 0 0
            v 1 0 0
            v 0 1 0
            v 0 0 0
            vn 0 0 1
            vn 0 0 2
            vn 0.000001 0 1
            f 1//1 2//1 3//1
            f 4//2 2//2 3//2
            f 1//3 2//3 3//3
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var mesh = Assert.Single(ObjViewerImporter.Load(stream).Scene.Geometries);
        Assert.Equal(7, mesh.Vertices.Count);
        Assert.Equal([0, 1, 2, 3, 1, 2, 4, 5, 6], mesh.Indices);
        Assert.Equal(mesh.Vertices[0], mesh.Vertices[3]);
        Assert.Equal(mesh.Vertices[0], mesh.Vertices[4]);
        Assert.NotNull(mesh.Normals);
        Assert.Equal(mesh.Normals[0], mesh.Normals[3]);
        Assert.NotEqual(mesh.Normals[0], mesh.Normals[4]);
    }

    [Theory]
    [InlineData("1 2 3")]
    [InlineData("1//1 2 3//1")]
    [InlineData("1//1 2//2 3//1")]
    public void IncompleteNormalGeometryRetainsPositionOnlyAndNextGroupKeepsNormals(string face)
    {
        string obj = "v 0 0 0\nv 1 0 0\nv 0 1 0\nvn 0 0 1\nvn 0 0 0\nf " + face +
            "\ng Complete\nf 1//1 2//1 3//1";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var scene = ObjViewerImporter.Load(stream).Scene;
        Assert.Empty(scene.Validate());
        Assert.Null(scene.Geometries[0].Normals);
        Assert.Equal([0, 1, 2], scene.Geometries[0].Indices);
        Assert.Equal([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ], scene.Geometries[1].Normals);
    }

    [Theory]
    [InlineData("v 1,5 0 0")]
    [InlineData("v 1 0")]
    public void Load_RejectsAVertexRecordThatCannotBeRead(string badVertex)
    {
        // Skipping the record would make face 1 2 3 use vertices 1, 3 and 4.
        string obj = $"v 0 0 0\n{badVertex}\nv 1 0 0\nv 0 1 0\nf 1 2 3\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));

        var error = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
        Assert.Contains("vertex record 2", error.Message);
    }
}
