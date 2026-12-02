using IOScene;
using IOViewer.Exporters;
using IOViewer.Model;
using Xunit;

namespace IOViewer.Tests;

public class LinePayloadTests
{
    private static SceneDocument CadDrawing()
    {
        var scene = new SceneDocument();
        scene.Models.Add(new SceneModel { Id = 1, Key = "plan", Name = "plan.dwg" });
        scene.Materials.Add(new SceneMaterial
        {
            Id = 1,
            Name = "Walls",
            Color = new RgbaColor(255, 255, 255, 255),
        });
        scene.Elements.Add(new SceneElement { Id = 1, ModelId = 1, Name = "WallLine", Category = "WALL" });
        scene.Elements.Add(new SceneElement { Id = 2, ModelId = 1, Name = "SheetBorder", Category = "STAMP" });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 1,
            Topology = SceneTopology.Lines,
            Vertices =
            [
                new Vector3d(0, 0, 0),
                new Vector3d(4, 0, 0),
                new Vector3d(4, 0, 0),
                new Vector3d(4, 2, 0),
            ],
        });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 2,
            Topology = SceneTopology.Lines,
            Vertices =
            [
                new Vector3d(-1, -1, 0),
                new Vector3d(5, -1, 0),
            ],
        });
        scene.Instances.Add(new SceneInstance { ElementId = 1, GeometryId = 1, MaterialId = 1 });
        scene.Instances.Add(new SceneInstance { ElementId = 2, GeometryId = 2, MaterialId = 1 });
        return scene;
    }

    [Fact]
    public void Lines_Are_Written_As_Format3_LineSegments_And_Not_Skipped()
    {
        var scene = CadDrawing();
        var view = ViewerHtml.Export(new ViewerDocument(scene));

        Assert.Equal(3, view.Meta.GetProperty("format").GetInt32());
        Assert.Equal(0, ViewerPayloadWriter.UndrawnInstances(scene));
        Assert.Equal("lines", view.Geometries[0].GetProperty("kind").GetString());
        Assert.Equal("lines", view.Geometries[1].GetProperty("kind").GetString());
        Assert.Equal(2, view.Meta.GetProperty("lines").GetProperty("count").GetInt32());
    }

    [Fact]
    public void Annotations_And_Sheets_Are_Serialized_With_Centered_Coordinates()
    {
        var doc = new ViewerDocument(CadDrawing())
        {
            Annotations =
            [
                new ViewerAnnotation
                {
                    Text = "ROOM 101",
                    Position = new Vector3d(2, 1, 0),
                    Height = 0.25,
                    ElementId = 1,
                    SheetKey = "model",
                },
            ],
            Sheets =
            [
                new ViewerSheet
                {
                    Key = "sheet:A102",
                    Name = "A102 - Plans",
                    IsModelSpace = false,
                    Is2D = true,
                    BackgroundColor = "#ffffff",
                    PaperBounds = new BoundingBox3d(new Vector3d(-1, -1, 0), new Vector3d(5, 3, 0)),
                    ElementIds = [2],
                },
                new ViewerSheet
                {
                    Key = "model",
                    Name = "Model",
                    IsModelSpace = true,
                    Is2D = true,
                    BackgroundColor = "#14171c",
                    ElementIds = [1],
                },
            ],
        };

        var view = ViewerHtml.Export(doc, new HtmlViewerOptions
        {
            Initial2DMode = true,
            InitialBackground = "#ffffff",
        });

        Assert.True(view.Meta.GetProperty("options").GetProperty("initial2DMode").GetBoolean());
        Assert.Equal("#ffffff", view.Meta.GetProperty("options").GetProperty("initialBackground").GetString());

        var annotations = view.Meta.GetProperty("annotations");
        Assert.Equal(1, annotations.GetArrayLength());
        Assert.Equal("ROOM 101", annotations[0].GetProperty("text").GetString());
        Assert.Equal(0, annotations[0].GetProperty("element").GetInt32());
        Assert.Equal("model", annotations[0].GetProperty("sheet").GetString());

        var sheets = view.Meta.GetProperty("sheets");
        Assert.Equal(2, sheets.GetArrayLength());
        Assert.Equal("sheet:A102", sheets[0].GetProperty("key").GetString());
        Assert.False(sheets[0].GetProperty("isModel").GetBoolean());
        Assert.True(sheets[0].GetProperty("is2D").GetBoolean());
        Assert.Equal("#ffffff", sheets[0].GetProperty("background").GetString());
        Assert.Equal([1], sheets[0].GetProperty("elements").EnumerateArray().Select(x => x.GetInt32()));
        Assert.True(sheets[0].TryGetProperty("paperBounds", out _));

        Assert.Equal("model", sheets[1].GetProperty("key").GetString());
        Assert.True(sheets[1].GetProperty("isModel").GetBoolean());
        Assert.Equal("#14171c", sheets[1].GetProperty("background").GetString());
    }

    [Theory]
    [InlineData(false)]
    [InlineData(true)]
    public void Indexed_Lines_Use_Referenced_Vertices_For_Local_And_Scene_Bounds(bool shared)
    {
        var scene = CadDrawing();
        var geometry = scene.Geometries[0];
        geometry.Vertices = [new(0, 0, 0), new(-10_000, 0, 0), new(2, 1, 0)];
        geometry.Indices = [2, 0];
        scene.Instances.RemoveAt(1);

        if (shared)
        {
            scene.Instances.Add(new SceneInstance
            {
                ElementId = 2,
                GeometryId = 1,
                Transform = Transform3d.Translate(new(1, 0, 0)),
            });
        }

        var view = ViewerHtml.Export(new ViewerDocument(scene));
        var line = view.Geometries[0];
        var positions = view.Positions(line);
        var indices = view.Read(line.GetProperty("indices"));
        Assert.Equal(2, indices.Length);
        Assert.Equal(2, positions[(int)indices[0] * 3]);
        Assert.Equal(0, positions[(int)indices[1] * 3]);
        Assert.Equal([2, 1, 0], line.GetProperty("bbox").GetProperty("max").EnumerateArray().Select(v => v.GetDouble()));
        Assert.Equal([shared ? 1.5 : 1, 0.5, 0],
            view.Meta.GetProperty("rtcOffset").EnumerateArray().Select(v => v.GetDouble()));
    }

    [Fact]
    public void Lines_Preserve_SubMillimetre_PaperSheet_Precision()
    {
        var scene = new SceneDocument();
        scene.Models.Add(new SceneModel { Id = 1, Key = "sheet", Name = "sheet" });
        scene.Elements.Add(new SceneElement { Id = 1, ModelId = 1, Name = "ChairArc", Category = "FURN" });
        scene.Geometries.Add(new SceneGeometry
        {
            Id = 1,
            Topology = SceneTopology.Lines,
            Vertices = [new Vector3d(0, 0, 0), new Vector3d(0.00035, 0.00025, 0)],
        });
        scene.Instances.Add(new SceneInstance { ElementId = 1, GeometryId = 1 });

        var view = ViewerHtml.Export(new ViewerDocument(scene));
        Assert.False(view.Geometries[0].TryGetProperty("q", out _));
        double[] pos = view.Positions(view.Geometries[0]);
        Assert.Equal(0.00035, pos[3], 1e-6);
        Assert.Equal(0.00025, pos[4], 1e-6);
    }
}
