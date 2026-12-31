using IOScene;
using IOViewer.Cli;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using Xunit;

namespace IOViewer.Tests;

[Collection("Console")]
public sealed class FederatedCliTests : IDisposable
{
    private readonly DirectoryInfo _scratch = Directory.CreateTempSubdirectory("ioviewer-federation-");

    private string Save(string name, ViewerDocument doc)
    {
        string path = Path.Combine(_scratch.FullName, name + ".json");
        JsonViewerExporter.Save(doc, path);
        return path;
    }

    private static ViewerDocument Model(string name)
    {
        var scene = TestScenes.Empty(name);
        scene.Levels.Add(new() { Id = 1, ModelId = 1, Name = "Level 1", Elevation = 1 });
        scene.Textures.Add(new() { Id = 1, MimeType = "image/png", Data = [1, 2, 3] });
        scene.Materials.Add(new() { Id = 1, Name = name, TextureId = 1 });
        scene.PropertySets.Add(new()
        {
            Id = 1, Name = "Source",
            Properties = [new() { Name = "Discipline", Value = SceneValue.FromText(name) }],
        });
        var shape = scene.Geometry([Vector3d.Zero, new(2, 0, 0), Vector3d.UnitY], [0, 1, 2]);
        scene.Place(shape, Transform3d.Translate(new(2, 0, 1)));
        scene.Place(shape, Transform3d.Translate(new(4, 0, 2)));
        foreach (var instance in scene.Instances) instance.MaterialId = 1;
        scene.Elements[0].Name = name;
        scene.Elements[0].SourceId = "source-1";
        scene.Elements[0].LevelId = 1;
        scene.Elements[0].PropertySetIds = [1];
        scene.Elements[1].ParentId = 1;
        scene.Viewpoints.Add(new() { Id = "front", Camera = new() { Position = new(2, 0, 1), Target = Vector3d.UnitX } });
        return new(scene);
    }

    [Fact]
    public void Export_MapsSourceIdentityAndReferencesAndPlacesTheAdditionalModel()
    {
        string host = Save("architecture", Model("Architecture"));
        var services = Model("Services");
        services.Scene.Grids.Add(new()
        {
            ModelId = 1,
            Lines = [new() { Start = Vector3d.Zero, End = Vector3d.UnitX, Elevation = 1 }],
            Paths = [new() { Name = "Arc", Points = [new(0, 0, 0), new(1, 0, 0), new(2, 1, 0)] }],
        });
        services.Scene.Schedules.Add(new()
        {
            ModelId = 1,
            Tasks = [new() { Id = "parent", Children = [new() { Id = "child", ElementIds = [1, 2] }] }],
        });
        services.Scene.ClashTests.Add(new()
        {
            Clashes =
            [
                new() { Id = "test", Element1Id = 1, Element2Id = 2, Point = Vector3d.UnitX },
                new() { Id = "by-name", Element1Name = "Services", Element2Name = "Architecture" },
            ],
        });
        services.ViewpointStates.Add("front", new()
        {
            HiddenElementIds = [1],
            SectionPlanes = [new(ViewerSectionAxis.X, 2)],
            SectionBox = new(new(0, 0, 0), new(2, 1, 1)),
        });
        string addition = Save("services", services);
        string output = Path.Combine(_scratch.FullName, "combined.html");
        string snapshot = Path.Combine(_scratch.FullName, "combined.json");
        Assert.Equal(0, Program.Main([host, "--add", addition, "--placement", "10,20,3,90", "-o", output, "--json", snapshot]));

        var combined = JsonViewerImporter.Load(snapshot);
        Assert.True(combined.ShowHostInModelList);
        var scene = combined.Scene;
        Assert.Equal(["model", "model#2"], scene.Models.Select(model => model.Key));
        Assert.Equal([host, addition], scene.Models.Select(model => model.Path));
        Assert.Equal([1L, 2L, 3L, 4L], scene.Elements.Select(element => element.Id));
        Assert.Equal(["source-1", "source-1"], scene.Elements.Select(element => element.SourceId).OfType<string>());
        var added = scene.Elements[2];
        Assert.Equal(scene.Models[1].Id, added.ModelId);
        Assert.Equal(3, scene.Elements[3].ParentId);
        Assert.Equal(scene.Levels[1].Id, added.LevelId);
        Assert.Equal(4, scene.Levels[1].Elevation);
        Assert.Equal(scene.PropertySets[1].Id, Assert.Single(added.PropertySetIds));
        Assert.Equal(scene.Materials[1].Id, scene.Instances[2].MaterialId);
        Assert.Equal(scene.Textures[1].Id, scene.Materials[1].TextureId);
        Assert.Equal(scene.Instances[2].GeometryId, scene.Instances[3].GeometryId);
        Assert.NotEqual(scene.Instances[0].GeometryId, scene.Instances[2].GeometryId);
        Assert.Equal(new Vector3d(10, 22, 4), scene.Instances[2].Transform!.Value.Translation);
        Assert.Equal(new Vector3d(10, 24, 4), scene.Instances[2].Transform!.Value.Apply(new(2, 0, 0)));
        Assert.Equal(new Vector3d(10, 21, 3), Assert.Single(Assert.Single(scene.Grids).Lines).End);
        Assert.Equal([new(10, 20, 3), new(10, 21, 3), new(9, 22, 3)], Assert.Single(scene.Grids[0].Paths!).Points);
        Assert.Equal([3L, 4L], scene.Schedules[0].Tasks[0].Children[0].ElementIds);
        var clash = scene.ClashTests[0].Clashes[0];
        Assert.Equal((3L, 4L), (clash.Element1Id, clash.Element2Id));
        Assert.Equal(new Vector3d(10, 21, 3), clash.Point);
        var byName = scene.ClashTests[0].Clashes[1];
        Assert.Equal(3, byName.Element1Id);
        Assert.DoesNotContain(scene.Elements, element => element.Id == byName.Element2Id);
        Assert.Equal("front#2", scene.Viewpoints[1].Id);
        Assert.Equal(new Vector3d(10, 22, 4), scene.Viewpoints[1].Camera.Position);
        var state = combined.ViewpointStates["front#2"];
        Assert.Equal([3L], state.HiddenElementIds);
        Assert.Equal(Vector3d.UnitY, state.SectionPlanes![0].Normal);
        Assert.Equal(22, state.SectionPlanes[0].Offset);
        Assert.Equal(new Vector3d(9, 20, 3), state.SectionBox!.Min);
        Assert.Equal(new Vector3d(10, 22, 4), state.SectionBox.Max);

        var view = ViewerHtml.Parse(File.ReadAllText(output));
        Assert.Equal(4, view.InstanceCount);
        var files = view.Meta.GetProperty("linkedFiles");
        Assert.Equal([0, 1], files[0].GetProperty("members").EnumerateArray().Select(member => member.GetInt32()));
        Assert.Equal([2, 3], files[1].GetProperty("members").EnumerateArray().Select(member => member.GetInt32()));
        Assert.Equal("Architecture", view.Props.GetProperty("1").GetProperty("Source").GetProperty("Discipline").GetString());
        Assert.Equal("Services", view.Props.GetProperty("3").GetProperty("Source").GetProperty("Discipline").GetString());

        // A combined snapshot can be exported again with the same independent host visibility.
        Assert.Equal(2, ViewerHtml.Export(combined).Meta.GetProperty("linkedFiles").GetArrayLength());
    }

    [Theory]
    [InlineData("0,0,0")]
    [InlineData("NaN,0,0,0")]
    [InlineData("0,0,0,Infinity")]
    public void Export_MissingOrInvalidPlacementIsAUsageError(string placement)
    {
        Assert.Equal(1, Program.Main(["base.obj", "--add", "other.obj"]));
        Assert.Equal(1, Program.Main(["base.obj", "--add", "other.obj", "--placement", placement]));
    }

    [Fact]
    public void Export_ARejectablePlacementLeavesAnExistingOutputUntouched()
    {
        string host = Save("host", Model("Host"));
        var services = Model("Services");
        services.ViewpointStates.Add("front", new() { SectionBox = new() });
        string addition = Save("services", services);
        string output = Path.Combine(_scratch.FullName, "existing.html");
        File.WriteAllText(output, "existing output");

        Assert.Equal(2, Program.Main([host, "--add", Path.Combine(_scratch.FullName, "missing.json"),
            "--placement", "0,0,0,0", "-o", output]));
        Assert.Equal(3, Program.Main([host, "--add", addition, "--placement", "0,0,0,45", "-o", output]));
        Assert.Equal("existing output", File.ReadAllText(output));
    }

    [Fact]
    public void Export_KeepsUnscopedAnnotationsWithTheirSourcePlacements()
    {
        var primary = Model("Primary");
        primary.Annotations.Add(new() { Text = "Host label", ElementId = 1, Position = new(1, 2, 3) });
        primary.Annotations.Add(new() { Text = "Missing host owner", ElementId = 3 });
        string host = Save("annotated-host", primary);

        var added = Model("Added");
        added.Annotations.Add(new()
        {
            Text = "Added label", ElementId = 1, Position = new(2, 3, 4), RotationRadians = Math.PI / 6,
            Height = 0.4, Width = 2.5, Attachment = 5, Color = new RgbaColor(80, 120, 160),
        });
        added.Annotations.Add(new() { Text = "Free label", Position = new(4, 5, 6) });
        added.Annotations.Add(new() { Text = "Missing source owner", ElementId = 42 });
        // An added source's paper layout is not included in the federation.
        added.Sheets.Add(new() { Key = "layout", Name = "Layout", ElementIds = [2] });
        added.Annotations.Add(new() { Text = "Paper label", SheetKey = "layout", ElementId = 2 });
        string addition = Save("annotated-addition", added);
        string output = Path.Combine(_scratch.FullName, "annotations.html");
        string snapshot = Path.Combine(_scratch.FullName, "annotations.json");

        Assert.Equal(0, Program.Main([host, "--add", addition, "--placement", "10,20,3,90",
            "--add", addition, "--placement", "-10,0,0,-90", "-o", output, "--json", snapshot]));
        var merged = JsonViewerImporter.Load(snapshot);
        Assert.Equal(8, merged.Annotations.Count);
        Assert.Equal(new Vector3d(1, 2, 3), merged.Annotations[0].Position);
        Assert.DoesNotContain(merged.Scene.Elements, e => e.Id == 3);
        var placed = merged.Annotations[2];
        Assert.Equal(merged.Scene.Elements[2].Id, placed.ElementId);
        Assert.Equal(new Vector3d(7, 22, 7), placed.Position);
        Assert.Equal(2 * Math.PI / 3, placed.RotationRadians, 12);
        Assert.Equal(0.4, placed.Height);
        Assert.Equal(2.5, placed.Width);
        Assert.Equal(5, placed.Attachment);
        Assert.Equal(new RgbaColor(80, 120, 160), placed.Color);
        Assert.Equal(new Vector3d(5, 24, 9), merged.Annotations[3].Position);
        Assert.Null(merged.Annotations[3].ElementId);
        Assert.Null(merged.Annotations[4].ElementId);
        Assert.Equal([null, "model", null, "model#2", "model#2", null, "model#3", "model#3"],
            merged.Annotations.Select(a => a.ModelKey));
        var repeated = merged.Annotations[5];
        Assert.Equal(merged.Scene.Elements[4].Id, repeated.ElementId);
        Assert.Equal(new Vector3d(-7, -2, 4), repeated.Position);
        Assert.Equal(-Math.PI / 3, repeated.RotationRadians, 12);

        var view = ViewerHtml.Parse(File.ReadAllText(output));
        var entries = view.Meta.GetProperty("annotations").EnumerateArray().ToArray();
        Assert.Equal(8, entries.Length);
        Assert.Equal([0, -1, 2, -1, -1, 4, -1, -1],
            entries.Select(a => a.GetProperty("element").GetInt32()));
        Assert.Equal([null, "model", null, "model#2", "model#2", null, "model#3", "model#3"],
            entries.Select(a => a.TryGetProperty("modelKey", out var key) ? key.GetString() : null));
        Assert.Equal([1, 2, 2], view.Meta.GetProperty("linkedFiles").EnumerateArray()
            .Select(file => file.GetProperty("annotationCount").GetInt32()));
        var offset = view.Meta.GetProperty("rtcOffset").EnumerateArray().Select(v => v.GetDouble()).ToArray();
        Assert.Equal([7d, 22, 7], entries[2].GetProperty("position").EnumerateArray()
            .Select((v, i) => v.GetDouble() + offset[i]));
    }

    [Theory]
    [InlineData(1e20, 90)]
    [InlineData(-1e20, -90)]
    public void Export_PreservesEquivalentAnnotationDirectionsAfterPlacement(double rotation, int yaw)
    {
        var host = Save("host", Model("Host"));
        var added = Model("Added");
        double wrapped = Math.Atan2(Math.Sin(rotation), Math.Cos(rotation));
        added.Annotations.Add(new() { Text = "Large angle", RotationRadians = rotation });
        added.Annotations.Add(new() { Text = "Wrapped angle", RotationRadians = wrapped });
        string source = Save("added", added);
        string output = Path.Combine(_scratch.FullName, "angles.html");
        string snapshot = Path.Combine(_scratch.FullName, "angles.json");
        Assert.Equal(0, Program.Main([host, "--add", source, "--placement", FormattableString.Invariant($"1,2,3,{yaw}"),
            "-o", output, "--json", snapshot]));

        double expected = wrapped + yaw * (Math.PI / 180);
        var saved = JsonViewerImporter.Load(snapshot);
        var meta = ViewerHtml.Parse(File.ReadAllText(output)).Meta.GetProperty("annotations").EnumerateArray().ToArray();
        Assert.Equal(2, saved.Annotations.Count);
        Assert.Equal(2, meta.Length);
        for (int i = 0; i < saved.Annotations.Count; i++)
        {
            foreach (double angle in new[] { saved.Annotations[i].RotationRadians, meta[i].GetProperty("rotation").GetDouble() })
            {
                Assert.Equal(Math.Cos(expected), Math.Cos(angle), 12);
                Assert.Equal(Math.Sin(expected), Math.Sin(angle), 12);
            }
        }
    }

    [Fact]
    public void Export_ResolvedAnnotationOwnerTakesPrecedenceOverPreviousModel()
    {
        var doc = Model("Owner");
        doc.Scene.Models.Add(new() { Id = 2, Key = "previous", Name = "Previous" });
        doc.ShowHostInModelList = true;
        doc.Annotations.Add(new() { Text = "Reattached", ElementId = 1, ModelKey = "previous" });
        doc.Annotations.Add(new() { Text = "Owned", ElementId = 1 });
        doc.Annotations.Add(new() { Text = "Free", ModelKey = "previous" });
        doc.Annotations.Add(new() { Text = "Unresolved", ElementId = 42, ModelKey = "previous" });

        string input = Save("reattached", doc);
        string output = Path.Combine(_scratch.FullName, "reattached.html");
        Assert.Equal(0, Program.Main([input, "-o", output]));
        var meta = ViewerHtml.Parse(File.ReadAllText(output)).Meta;
        var annotations = meta.GetProperty("annotations").EnumerateArray().ToArray();
        Assert.Equal([0, 0, -1, -1], annotations.Select(a => a.GetProperty("element").GetInt32()));
        Assert.Equal([null, null, "previous", "previous"], annotations.Select(a =>
            a.TryGetProperty("modelKey", out var key) ? key.GetString() : null));
        var previous = meta.GetProperty("linkedFiles").EnumerateArray().Single(f =>
            f.GetProperty("key").GetString() == "previous");
        Assert.Equal(2, previous.GetProperty("annotationCount").GetInt32());
    }

    [Theory]
    [InlineData("standalone")]
    [InlineData("host")]
    [InlineData("added")]
    public void Export_ResolvedAnnotationOwnerIgnoresRemovedModel(string route)
    {
        var doc = Model("Owner");
        doc.Annotations.Add(new() { Text = "Reattached", ElementId = 1, ModelKey = "removed" });
        doc.Annotations.Add(new() { Text = "Owned", ElementId = 1 });
        doc.Annotations.Add(new() { Text = "Free", ModelKey = "model" });
        doc.Annotations.Add(new() { Text = "Unresolved", ElementId = 42, ModelKey = "model" });
        string input = Save("reattached", doc);
        string other = Save("other", Model("Other"));
        string output = Path.Combine(_scratch.FullName, "reattached.html");
        string snapshot = Path.Combine(_scratch.FullName, "reattached-saved.json");
        string[] inputs = route switch
        {
            "host" => [input, "--add", other, "--placement", "0,0,0,0"],
            "added" => [other, "--add", input, "--placement", "0,0,0,0"],
            _ => [input],
        };
        Assert.Equal(0, Program.Main([.. inputs, "-o", output, "--json", snapshot]));
        var annotations = ViewerHtml.Parse(File.ReadAllText(output)).Meta.GetProperty("annotations").EnumerateArray().ToArray();
        int owner = route == "added" ? 2 : 0;
        string modelKey = route == "added" ? "model#2" : "model";
        Assert.Equal([owner, owner, -1, -1], annotations.Select(a => a.GetProperty("element").GetInt32()));
        Assert.Equal([null, null, modelKey, modelKey], annotations.Select(a =>
            a.TryGetProperty("modelKey", out var key) ? key.GetString() : null));
        var saved = JsonViewerImporter.Load(snapshot);
        Assert.Equal(saved.Scene.Elements[owner].Id, saved.Annotations[0].ElementId);
        if (route != "standalone")
            Assert.Null(saved.Annotations[0].ModelKey);
        Assert.Equal(4, ViewerHtml.Export(saved).Meta.GetProperty("annotations").GetArrayLength());
    }

    [Theory]
    [InlineData("standalone")]
    [InlineData("host")]
    [InlineData("added")]
    public void Export_BlankAnnotationIgnoresRemovedModel(string route)
    {
        var doc = Model("Owner");
        doc.Annotations.Add(new() { Text = " \t\r\n", ModelKey = "removed" });
        doc.Annotations.Add(new() { Text = "", ElementId = 42, ModelKey = "removed" });
        doc.Annotations.Add(new() { Text = "Drawn" });
        string input = Save("blank", doc);
        string other = Save("other", Model("Other"));
        string output = Path.Combine(_scratch.FullName, "blank.html");
        string snapshot = Path.Combine(_scratch.FullName, "blank-saved.json");
        string[] inputs = route switch
        {
            "host" => [input, "--add", other, "--placement", "0,0,0,0"],
            "added" => [other, "--add", input, "--placement", "0,0,0,0"],
            _ => [input],
        };
        Assert.Equal(0, Program.Main([.. inputs, "-o", output, "--json", snapshot]));
        foreach (var view in new[] { ViewerHtml.Parse(File.ReadAllText(output)), ViewerHtml.Export(JsonViewerImporter.Load(snapshot)) })
        {
            var drawn = Assert.Single(view.Meta.GetProperty("annotations").EnumerateArray());
            Assert.Equal("Drawn", drawn.GetProperty("text").GetString());
        }
    }

    [Theory]
    [InlineData("standalone", false)]
    [InlineData("standalone", true)]
    [InlineData("host", false)]
    [InlineData("host", true)]
    [InlineData("added", false)]
    [InlineData("added", true)]
    public void Export_UnattachedAnnotationStillRejectsUnknownModel(string route, bool missingOwner)
    {
        var doc = Model("Owner");
        doc.Annotations.Add(new() { Text = "Unattached", ElementId = missingOwner ? 42 : null, ModelKey = "removed" });
        string input = Save("invalid", doc);
        string other = Save("other", Model("Other"));
        string output = Path.Combine(_scratch.FullName, "invalid.html");
        string[] inputs = route switch
        {
            "host" => [input, "--add", other, "--placement", "0,0,0,0"],
            "added" => [other, "--add", input, "--placement", "0,0,0,0"],
            _ => [input],
        };
        Assert.Equal(3, Program.Main([.. inputs, "-o", output]));
        Assert.False(File.Exists(output));
    }

    [Fact]
    public void Export_ReappendingSnapshotRemapsExplicitAnnotationModelKeys()
    {
        var host = Save("host", Model("Host"));
        var multi = Model("Source");
        multi.Scene.Models.Add(new() { Id = 2, Key = "model#2", Name = "Labels only" });
        multi.Annotations.Add(new() { Text = "Labels only", ModelKey = "model#2" });
        multi.Annotations.Add(new() { Text = "Source host" });
        var source = Save("multi", multi);
        var output = Path.Combine(_scratch.FullName, "combined.html");
        var snapshot = Path.Combine(_scratch.FullName, "combined.json");
        Assert.Equal(0, Program.Main([host, "--add", source, "--placement", "0,0,0,0", "-o", output, "--json", snapshot]));
        var combined = JsonViewerImporter.Load(snapshot);
        Assert.Equal(["model", "model#3", "model#2"], combined.Scene.Models.Select(m => m.Key));
        Assert.Equal(["model#2", "model#3"], combined.Annotations.Select(a => a.ModelKey));

        var nested = Path.Combine(_scratch.FullName, "nested.html");
        Assert.Equal(0, Program.Main([host, "--add", snapshot, "--placement", "1,2,3,90", "-o", nested]));
        var view = ViewerHtml.Parse(File.ReadAllText(nested));
        var models = view.Meta.GetProperty("linkedFiles").EnumerateArray().ToArray();
        var entries = view.Meta.GetProperty("annotations").EnumerateArray().ToArray();
        Assert.Equal(models[3].GetProperty("key").GetString(), entries[0].GetProperty("modelKey").GetString());
        Assert.Equal(models[2].GetProperty("key").GetString(), entries[1].GetProperty("modelKey").GetString());
        Assert.Empty(models[3].GetProperty("members").EnumerateArray());
        Assert.Equal(1, models[3].GetProperty("annotationCount").GetInt32());
    }

    [Fact]
    public void Export_RepeatedInputKeepsEachPlacementIndependentlyIdentifiable()
    {
        string source = Save("source", Model("Structure"));
        string output = Path.Combine(_scratch.FullName, "repeated.html");
        Assert.Equal(0, Program.Main([source, "--add", source, "--placement", "10,0,0,0",
            "--add", source, "--placement", "-10,0,0,-90", "-o", output]));
        var view = ViewerHtml.Parse(File.ReadAllText(output));
        var sources = view.Meta.GetProperty("linkedFiles").EnumerateArray().ToArray();
        Assert.Equal(["model", "model#2", "model#3"], sources.Select(file => file.GetProperty("key").GetString()));
        Assert.Equal(["Structure (#1)", "Structure (#2)", "Structure (#3)"],
            sources.Select(file => file.GetProperty("name").GetString()));
    }

    [Fact]
    public void Export_AHostWithMissingGeometryCannotBorrowTheOtherSourcesGeometryId()
    {
        var broken = Model("Host");
        broken.Scene.Instances[0].GeometryId = 2;
        string host = Save("host", broken);
        string addition = Save("addition", Model("Services"));
        string output = Path.Combine(_scratch.FullName, "combined.html");

        Assert.Equal(3, Program.Main([host, "--add", addition, "--placement", "0,0,0,0", "-o", output]));
        Assert.False(File.Exists(output));
    }

    public void Dispose() => _scratch.Delete(recursive: true);
}
