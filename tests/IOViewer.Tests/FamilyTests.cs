using System.Text.Json;
using IOScene;
using IOViewer.Cli;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using RvtIO.Families;
using RvtIO.Meshes;
using RvtIO.Scene;
using Xunit;

namespace IOViewer.Tests;

// Redirects Console.Out and Console.Error; see ModelAndCliIntegrationTests.
[Collection("Console")]
public class FamilyTests
{
    [Fact]
    public void AnIncompleteDocumentMarksItsPage()
    {
        var doc = new ViewerDocument(TestScenes.Empty()) { GeometryIncomplete = true };

        Assert.True(ViewerHtml.Export(doc).Meta.GetProperty("incomplete").GetBoolean());
    }

    [Fact]
    public void ACompleteDocumentHasNoMark()
    {
        var doc = new ViewerDocument(TestScenes.Empty());

        Assert.False(ViewerHtml.Export(doc).Meta.TryGetProperty("incomplete", out _));
    }

    [Fact]
    public void TheMarkSurvivesAViewerJsonRoundTrip()
    {
        var doc = new ViewerDocument(TestScenes.Empty()) { GeometryIncomplete = true };
        using var stream = new MemoryStream();
        JsonViewerExporter.Export(doc, stream);
        string path = Path.Combine(Path.GetTempPath(), "ioviewer-family-" + Guid.NewGuid().ToString("N") + ".json");
        File.WriteAllBytes(path, stream.ToArray());
        try
        {
            Assert.True(JsonViewerImporter.Load(path).GeometryIncomplete);
            Assert.DoesNotContain("GeometryIncomplete", JsonViewerExporter.ExportToString(new ViewerDocument(TestScenes.Empty())));
        }
        finally
        {
            File.Delete(path);
        }
    }

    [Fact]
    public void TheFamilyDiagnosticSetsTheMark()
    {
        var complete = new ViewerDocument(TestScenes.Empty());
        FamilyMap.Apply(complete, Result(new SceneDiagnostic(SceneSeverity.Warning, "partial-geometry", "Element 1 is partial.", null)));
        var incomplete = new ViewerDocument(TestScenes.Empty());
        FamilyMap.Apply(incomplete, Result(new SceneDiagnostic(SceneSeverity.Warning, "family-incomplete", "The family is incomplete.", null)));

        Assert.False(complete.GeometryIncomplete);
        Assert.True(incomplete.GeometryIncomplete);

        static RvtSceneResult Result(params SceneDiagnostic[] diagnostics) =>
            new() { Document = new SceneDocument(), Diagnostics = diagnostics };
    }

    [Fact]
    public void AnRfaPathIsReadAsRevit()
    {
        string dir = Path.Combine(Path.GetTempPath(), "ioviewer-rfa-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(dir);
        string input = Path.Combine(dir, "x.rfa");
        File.WriteAllText(input, "not a Revit family");
        var origOut = Console.Out;
        var origErr = Console.Error;
        using var error = new StringWriter();
        try
        {
            Console.SetOut(TextWriter.Null);
            Console.SetError(error);

            int code = Program.Main([input, Path.Combine(dir, "x.html")]);

            Assert.Equal(3, code);
            Assert.DoesNotContain("Unsupported input file extension", error.ToString());
        }
        finally
        {
            Console.SetOut(origOut);
            Console.SetError(origErr);
            Directory.Delete(dir, recursive: true);
        }
    }

    [Theory]
    [InlineData(".html")]
    [InlineData(".json")]
    public void TheCliWarnsAboutAnIncompleteFamily(string extension)
    {
        string dir = Path.Combine(Path.GetTempPath(), "ioviewer-warn-" + Guid.NewGuid().ToString("N"));
        Directory.CreateDirectory(dir);
        var origOut = Console.Out;
        var origErr = Console.Error;
        try
        {
            Console.SetOut(TextWriter.Null);

            Assert.Contains("Warning: Family geometry is incomplete.", Convert(incomplete: true));
            Assert.DoesNotContain("Family geometry", Convert(incomplete: false));
        }
        finally
        {
            Console.SetOut(origOut);
            Console.SetError(origErr);
            Directory.Delete(dir, recursive: true);
        }

        string Convert(bool incomplete)
        {
            string input = Path.Combine(dir, $"in-{incomplete}.json");
            JsonViewerExporter.Save(new ViewerDocument(TestScenes.Empty()) { GeometryIncomplete = incomplete }, input);
            using var error = new StringWriter();
            Console.SetError(error);
            Assert.Equal(0, Program.Main([input, Path.Combine(dir, $"out-{incomplete}{extension}")]));
            return error.ToString();
        }
    }

    [Theory]
    [InlineData(true, false)]
    [InlineData(false, true)]
    public void AFederatedDocumentKeepsTheMark(bool targetIncomplete, bool sourceIncomplete)
    {
        var target = new ViewerDocument(TestScenes.Empty()) { GeometryIncomplete = targetIncomplete };
        var source = new ViewerDocument(TestScenes.Empty()) { GeometryIncomplete = sourceIncomplete };

        SceneFederation.Append(target, source, "second.rfa", Transform3d.Identity);

        Assert.True(target.GeometryIncomplete);
    }

    [Fact]
    public void EachTypeListsItsInstances()
    {
        var doc = Family([TypeGeometry(2)], saved => Computed("B", Instance(saved.ElementId, 2)));

        var html = ViewerHtml.Export(doc);

        var types = html.Meta.GetProperty("familyTypes");
        Assert.Equal(0, types.GetProperty("saved").GetInt32());
        Assert.Equal(["A", "B"], types.GetProperty("types").EnumerateArray().Select(t => t.GetProperty("name").GetString()));
        Assert.Equal(["0", "1"], Listed(html));
        Assert.Equal(2, html.InstanceCount);
        Assert.False(types.GetProperty("types")[0].TryGetProperty("refusal", out _));
        Assert.False(types.GetProperty("types")[1].TryGetProperty("refusal", out _));
    }

    [Fact]
    public void EqualInstancesOfTwoTypesAreWrittenOnce()
    {
        var doc = Family([TypeGeometry(2)],
            saved => Computed("B", Instance(saved.ElementId, 2)),
            saved => Computed("C", Instance(saved.ElementId, 2, Transform3d.Identity)),
            saved => Computed("D", Instance(saved.ElementId, saved.GeometryId)));

        var html = ViewerHtml.Export(doc);

        Assert.Equal(["0", "1", "1", "0"], Listed(html));
        Assert.Equal(2, html.InstanceCount);
    }

    [Fact]
    public void InstancesThatDifferInPlaceOrColourAreWrittenApart()
    {
        var doc = Family([],
            saved => Computed("B", Instance(saved.ElementId, saved.GeometryId, Transform3d.Translate(new Vector3d(5, 0, 0)))),
            saved => Computed("C", new SceneInstance { ElementId = saved.ElementId, GeometryId = saved.GeometryId, Color = new RgbaColor(1, 2, 3) }));

        var html = ViewerHtml.Export(doc);

        Assert.Equal(["0", "1", "2"], Listed(html));
        Assert.Equal(3, html.InstanceCount);
    }

    [Fact]
    public void AnUnavailableTypeHasAReasonAndNoInstances()
    {
        var doc = Family([], _ => new ViewerFamilyType { Name = "B", RefusalCode = "not-computed", RefusalDetail = "why" });

        var type = ViewerHtml.Export(doc).Meta.GetProperty("familyTypes").GetProperty("types")[1];

        Assert.Empty(type.GetProperty("instances").EnumerateArray());
        Assert.Equal("not-computed", type.GetProperty("refusal").GetProperty("code").GetString());
        Assert.Equal("why", type.GetProperty("refusal").GetProperty("detail").GetString());
    }

    [Fact]
    public void ATypeOverTheVertexLimitIsRefusedWhole()
    {
        // The saved triangle takes three of the six vertices: B needs six more, C needs none, D three more.
        var doc = Family([TypeGeometry(2), TypeGeometry(3, 4)],
            saved => Computed("B", Instance(saved.ElementId, 2), Instance(saved.ElementId, 3)),
            saved => Computed("C", Instance(saved.ElementId, saved.GeometryId)),
            saved => Computed("D", Instance(saved.ElementId, 3)));

        var html = ViewerHtml.Export(doc, new HtmlViewerOptions { MaxMeshVertices = 6 });

        Assert.Equal(["0", "", "0", "1"], Listed(html));
        Assert.Equal(2, html.InstanceCount);
        var refused = html.Meta.GetProperty("familyTypes").GetProperty("types")[1];
        Assert.Equal("too-large", refused.GetProperty("refusal").GetProperty("code").GetString());
        Assert.Equal(JsonValueKind.Null, html.Meta.GetProperty("truncated").ValueKind);
    }

    [Fact]
    public void ATypeThatNeedsAMeshLeftOutOfTheSceneIsRefused()
    {
        var doc = Family([], _ => Computed("B"));
        var second = doc.Scene.Place(doc.Scene.Geometries[0], Transform3d.Translate(new Vector3d(5, 0, 0)));
        doc.FamilyTypes!.Types[1].Instances = [Instance(second.ElementId, second.GeometryId, second.Transform)];

        var html = ViewerHtml.Export(doc, new HtmlViewerOptions { MaxMeshVertices = 3 });

        Assert.Equal(["0", ""], Listed(html));
        Assert.Equal(1, html.InstanceCount);
        Assert.Equal(1, html.Meta.GetProperty("truncated").GetProperty("meshes").GetInt32());
        Assert.Equal(2, html.Meta.GetProperty("truncated").GetProperty("totalMeshes").GetInt32());
    }

    [Fact]
    public void NamesAndValuesAreTextNotMarkup()
    {
        const string name = "</script><img src=x onerror=alert(1)> «Ж» \"q\"";
        var doc = Family([], _ => new ViewerFamilyType
        {
            Name = name,
            RefusalCode = "not-computed",
            Parameters = [new ViewerFamilyValue(name, name), new ViewerFamilyValue("empty", null)],
        });

        var html = ViewerHtml.Export(doc);

        Assert.DoesNotContain("</script><img", html.Html);
        var type = html.Meta.GetProperty("familyTypes").GetProperty("types")[1];
        Assert.Equal(name, type.GetProperty("name").GetString());
        Assert.Equal(name, type.GetProperty("parameters")[0][0].GetString());
        Assert.Equal(name, type.GetProperty("parameters")[0][1].GetString());
        Assert.Equal(JsonValueKind.Null, type.GetProperty("parameters")[1][1].ValueKind);
    }

    [Theory]
    [InlineData("saved-out-of-range")]
    [InlineData("saved-has-instances")]
    [InlineData("instances-and-refusal")]
    [InlineData("neither-instances-nor-refusal")]
    [InlineData("repeated-geometry-id")]
    [InlineData("scene-geometry-id")]
    [InlineData("unknown-geometry")]
    [InlineData("unknown-element")]
    [InlineData("null-type")]
    [InlineData("program-with-instances")]
    [InlineData("program-without-script")]
    [InlineData("program-data-not-json")]
    [InlineData("program-unknown-material")]
    [InlineData("program-with-points")]
    [InlineData("program-with-lines")]
    public void InvalidTypeListsAreRejected(string fault)
    {
        var doc = Family([TypeGeometry(2)], saved => Computed("B", Instance(saved.ElementId, 2)));
        var types = doc.FamilyTypes!;
        if (fault.StartsWith("program-", StringComparison.Ordinal) && fault != "program-with-instances")
        {
            types.Types[1].Instances = null;
            types.Program = new ViewerFamilyProgram("script", "{}", []);
        }
        switch (fault)
        {
            case "saved-out-of-range": types.SavedIndex = 2; break;
            case "saved-has-instances": types.Types[0].Instances = []; break;
            case "instances-and-refusal": types.Types[1].RefusalCode = "not-computed"; break;
            case "neither-instances-nor-refusal": types.Types[1].Instances = null; break;
            case "repeated-geometry-id": types.Geometries.Add(TypeGeometry(2)); break;
            case "scene-geometry-id": types.Geometries.Add(TypeGeometry(1)); break;
            case "unknown-geometry": types.Types[1].Instances = [Instance(1, 99)]; break;
            case "unknown-element": types.Types[1].Instances = [Instance(99, 2)]; break;
            case "null-type": types.Types.Add(null!); break;
            case "program-with-instances": types.Program = new ViewerFamilyProgram("script", "{}", []); break;
            case "program-without-script": types.Program = new ViewerFamilyProgram(null!, "{}", []); break;
            case "program-data-not-json": types.Program = new ViewerFamilyProgram("script", "{", []); break;
            case "program-unknown-material": types.Program = new ViewerFamilyProgram("script", "{}", [42]); break;
            case "program-with-points":
                var points = new SceneGeometry { Id = 3, Topology = SceneTopology.Points, Vertices = [new(0, 0, 0)], Indices = [] };
                doc.Scene.Geometries.Add(points);
                doc.Scene.Instances.Add(Instance(doc.Scene.Elements[0].Id, 3));
                break;
            case "program-with-lines":
                var lines = new SceneGeometry { Id = 3, Topology = SceneTopology.Lines, Vertices = [new(0, 0, 0), new(1, 0, 0)], Indices = [0, 1] };
                doc.Scene.Geometries.Add(lines);
                doc.Scene.Instances.Add(Instance(doc.Scene.Elements[0].Id, 3));
                break;
        }

        Assert.Throws<InvalidDataException>(() => ViewerHtml.Export(doc));
    }

    // A page that computes its types holds the saved type as geometry and, for the others, the program and the viewer
    // materials its meshes can name: 0 is a mesh with no material, grey 127 on a family page.
    [Fact]
    public void APageWithAProgramLeavesTheOtherTypesToIt()
    {
        var doc = Family([], _ => new ViewerFamilyType { Name = "B" }, _ => new ViewerFamilyType { Name = "C", RefusalCode = "not-computed" });
        doc.FamilyTypes!.Materials.Add(new SceneMaterial { Id = 5, Color = new RgbaColor(10, 20, 30) });
        const string data = """{"types":[],"text":"a"}""";
        doc.FamilyTypes.Program = new ViewerFamilyProgram("globalThis.familyTypeProgram = (json) => json;", data, [5]);

        var html = ViewerHtml.Export(doc);

        Assert.Equal(["0", "", ""], Listed(html));
        Assert.Equal(1, html.InstanceCount);
        var types = html.Meta.GetProperty("familyTypes");
        Assert.False(types.GetProperty("types")[1].TryGetProperty("refusal", out _));
        Assert.True(types.GetProperty("types")[2].TryGetProperty("refusal", out _));
        Assert.False(types.GetProperty("program").TryGetProperty("maxVertices", out _));
        var materials = html.Meta.GetProperty("materials");
        var map = types.GetProperty("program").GetProperty("materials");
        Assert.Equal(["0", "5"], map.EnumerateObject().Select(entry => entry.Name));
        Assert.Equal(127 / 255.0, materials[map.GetProperty("0").GetInt32()].GetProperty("color")[0].GetDouble());
        Assert.Equal(30 / 255.0, materials[map.GetProperty("5").GetInt32()].GetProperty("color")[2].GetDouble());
        Assert.Equal(data, Between(html.Html, "<script id=\"ioviewer-family-program\" type=\"application/json\">", "</script>"));
        int script = html.Html.IndexOf("<script>globalThis.familyTypeProgram = (json) => json;</script>", StringComparison.Ordinal);
        Assert.True(script >= 0 && script < html.Html.IndexOf("<script id=\"ioviewer-family-program\"", StringComparison.Ordinal));
    }

    [Fact]
    public void AFamilyProgramCarriesTheExportVertexLimit()
    {
        var doc = Family([], _ => new ViewerFamilyType { Name = "B" });
        doc.FamilyTypes!.Program = new ViewerFamilyProgram("globalThis.familyTypeProgram = () => {};", "{}", []);

        var html = ViewerHtml.Export(doc, new HtmlViewerOptions { MaxMeshVertices = 3 });

        Assert.Equal(3, html.Meta.GetProperty("familyTypes").GetProperty("program").GetProperty("maxVertices").GetInt32());
    }

    [Fact]
    public void TheProgramCannotCloseItsElements()
    {
        var doc = Family([], _ => new ViewerFamilyType { Name = "B" });
        doc.FamilyTypes!.Program = new ViewerFamilyProgram("let a = '</SCRIPT>';", """{"name":"</script><img src=x>"}""", []);

        var html = ViewerHtml.Export(doc);

        Assert.Contains("<script>let a = '<\\/SCRIPT>';</script>", html.Html);
        string written = Between(html.Html, "<script id=\"ioviewer-family-program\" type=\"application/json\">", "</script>");
        using var parsed = JsonDocument.Parse(written);
        Assert.Equal("</script><img src=x>", parsed.RootElement.GetProperty("name").GetString());
    }

    [Fact]
    public void APageWithoutAProgramHasNoProgramBlocks()
    {
        var html = ViewerHtml.Export(Family([TypeGeometry(2)], saved => Computed("B", Instance(saved.ElementId, 2))));

        Assert.DoesNotContain("<script id=\"ioviewer-family-program\"", html.Html);
        Assert.False(html.Meta.GetProperty("familyTypes").TryGetProperty("program", out _));
    }

    private static string Between(string text, string start, string end)
    {
        int from = text.IndexOf(start, StringComparison.Ordinal);
        Assert.True(from >= 0, $"'{start}' not found.");
        from += start.Length;
        return text[from..text.IndexOf(end, from, StringComparison.Ordinal)];
    }

    [Fact]
    public void TheSceneFamilyTypeProgramReachesTheViewer()
    {
        var document = new ViewerDocument(TestScenes.Empty());

        FamilyMap.Apply(document, new RvtSceneResult
        {
            Document = document.Scene,
            Diagnostics = [],
            FamilyTypes = new RvtSceneFamilyTypes(0, [new RvtSceneFamilyType("A", []), new RvtSceneFamilyType("B", [])])
            {
                Program = new RvtFamilyTypeProgram("{}", [1], [5], null),
            },
        });

        var program = document.FamilyTypes!.Program!;
        Assert.Equal((RvtFamilyTypeProgram.Script, "{}"), (program.Script, program.Data));
        Assert.Equal([5], program.Materials);
    }

    [Theory]
    [InlineData("a.rfa", false, true, true)]
    [InlineData("A.RFA", true, true, false)]
    [InlineData("a.rvt", false, false, false)]
    public void TheCliHasAFamilyPageComputeItsTypesUnlessAskedToStoreThem(string path, bool bake, bool fine, bool inPage)
    {
        var options = Program.SceneOptions(path, bake);

        Assert.Equal((fine, inPage), (options.FineCircularEdges, options.FamilyTypeProgram));
    }

    [Fact]
    public void TheSceneFamilyTypesReachTheViewer()
    {
        var document = new ViewerDocument(TestScenes.Empty());

        FamilyMap.Apply(document, new RvtSceneResult
        {
            Document = document.Scene,
            Diagnostics = [],
            FamilyTypes = new RvtSceneFamilyTypes(1,
            [
                new RvtSceneFamilyType("A", []) { Refusal = new RvtFamilyRefusal("not-computed", "why") },
                new RvtSceneFamilyType("B", [new RvtSceneFamilyValue("Width", "900 mm"), new RvtSceneFamilyValue("Cost", null)]),
                new RvtSceneFamilyType("C", []) { Instances = [Instance(1, 2)] },
            ]) { Geometries = [TypeGeometry(2)] },
        });

        var types = document.FamilyTypes!;
        Assert.Equal(1, types.SavedIndex);
        Assert.Equal(["A", "B", "C"], types.Types.Select(t => t.Name));
        Assert.Equal(("not-computed", "why"), (types.Types[0].RefusalCode, types.Types[0].RefusalDetail));
        Assert.Null(types.Types[0].Instances);
        Assert.Equal([new ViewerFamilyValue("Width", "900 mm"), new ViewerFamilyValue("Cost", null)], types.Types[1].Parameters);
        Assert.Null(types.Types[1].Instances);
        Assert.Null(types.Types[1].RefusalCode);
        Assert.Equal(2, Assert.Single(types.Types[2].Instances!).GeometryId);
        Assert.Equal(2, Assert.Single(types.Geometries).Id);
    }

    [Theory]
    [InlineData(true, "a.html", null, false, false)]
    [InlineData(true, "a.json", null, false, true)]
    [InlineData(true, "a.IVMESH", null, false, true)]
    [InlineData(true, "a.html", "b.json", false, true)]
    [InlineData(true, "a.html", null, true, true)]
    [InlineData(false, "a.json", "b.json", true, false)]
    public void OtherOutputsWarnThatTypesAreDropped(bool hasTypes, string output, string? json, bool added, bool warns)
    {
        Assert.Equal(warns, FamilyMap.LeavesTypesOut(hasTypes, output, json, added));
    }

    [Fact]
    public void AFederatedDocumentHasNoTypes()
    {
        var target = Family([], _ => new ViewerFamilyType { Name = "B", RefusalCode = "not-computed" });
        var source = new ViewerDocument(TestScenes.Empty());

        SceneFederation.Append(target, source, "second.rfa", Transform3d.Identity);

        Assert.Null(target.FamilyTypes);
    }

    // The viewer's grid of 1/1024 m moves a vertex by up to half a millimetre. In a family two parts meet at the same bore
    // within a fraction of a millimetre, and the grid jitters them against each other into stripes, so the geometry of a
    // family keeps its positions: the own mesh of the saved type, a shared one and one only another type places.
    [Fact]
    public void TheGeometryOfAFamilyIsWrittenWithoutTheGrid()
    {
        // Three different shapes, so that none of them is the translated twin of another and written with it.
        static Vector3d[] Triangle(double size) => [new(0.1234567 * size, 0.3000123 * size, 0), new(0.4567891 * size, 0.1111111, 0.0123456), new(0.0123457, 0.7654321 * size, 0.0345678)];
        var scene = TestScenes.Empty();
        scene.Mesh(Triangle(1), [0, 1, 2]);
        var shared = scene.Geometry(Triangle(1.5), [0, 1, 2]);
        scene.Place(shared);
        scene.Place(shared, Transform3d.Translate(new Vector3d(1, 0, 0)));
        var doc = new ViewerDocument(scene)
        {
            FamilyTypes = new ViewerFamilyTypes
            {
                Types = [new ViewerFamilyType { Name = "A" }, Computed("B", Instance(1, 99))],
                Geometries = [new SceneGeometry { Id = 99, Topology = SceneTopology.Triangles, Vertices = Triangle(2), Indices = [0, 1, 2] }],
            },
        };

        var html = ViewerHtml.Export(doc);

        Assert.True(html.Geometries.GetArrayLength() >= 3);
        foreach (var geometry in html.Geometries.EnumerateArray())
        {
            Assert.Equal("f32", geometry.GetProperty("positions").GetProperty("t").GetString());
            Assert.False(geometry.TryGetProperty("q", out _));
        }
    }

    // The viewer shades a family page as Revit shades the family (slotShader.js), so its colours go out as they are: Revit
    // draws a part with no material grey 127 (in its shots of a sample valve the plain flange, material colour 120, comes
    // out at 0.945 = 120 / 127 of the flange with no material). Other pages keep 200 for a part with no colour.
    [Fact]
    public void AFamilyGoesOutInTheColoursRevitShadesIt()
    {
        var doc = Family([TypeGeometry(2)], saved => Computed("B", Instance(saved.ElementId, 2)));
        doc.Scene.Materials.Add(new SceneMaterial { Id = 5, Color = new RgbaColor(120, 120, 120) });
        doc.Scene.Instances[0].MaterialId = 5;
        doc.Scene.Instances[0].Color = null;

        var materials = ViewerHtml.Export(doc).Meta.GetProperty("materials");

        Assert.Equal(2, materials.GetArrayLength());
        Assert.Equal([120 / 255.0, 127 / 255.0], materials.EnumerateArray().Select(m => m.GetProperty("color")[0].GetDouble()).Order());
    }

    [Fact]
    public void AFamilyGeometryWithANonFiniteVertexIsRejected()
    {
        var bad = TypeGeometry(2);
        bad.Vertices = [new(0, 0, 0), new(double.NaN, 0, 0), new(0, 2, 0)];
        var doc = Family([bad], saved => Computed("B", Instance(saved.ElementId, 2)));

        var error = Assert.Throws<InvalidDataException>(() => ViewerHtml.Export(doc));

        Assert.Contains("Geometry 2", error.Message);
    }

    [Fact]
    public void AFamilyGeometryWithAnIndexOutsideItsVerticesIsRejected()
    {
        var bad = TypeGeometry(2);
        bad.Indices = [0, 1, 3];
        var doc = Family([bad], saved => Computed("B", Instance(saved.ElementId, 2)));

        Assert.Throws<InvalidDataException>(() => ViewerHtml.Export(doc));
    }
    // A family whose saved type "A" is one triangle (element 1, geometry 1), followed by the given types.
    private static ViewerDocument Family(SceneGeometry[] typeGeometries, params Func<SceneInstance, ViewerFamilyType>[] others)
    {
        var scene = TestScenes.Empty();
        var saved = scene.Mesh([new(0, 0, 0), new(1, 0, 0), new(0, 1, 0)], [0, 1, 2]);
        return new ViewerDocument(scene)
        {
            FamilyTypes = new ViewerFamilyTypes
            {
                Types = [new ViewerFamilyType { Name = "A" }, .. others.Select(other => other(saved))],
                Geometries = [.. typeGeometries],
            },
        };
    }

    private static SceneGeometry TypeGeometry(int id, double size = 2) => new()
    {
        Id = id,
        Topology = SceneTopology.Triangles,
        Vertices = [new(0, 0, 0), new(size, 0, 0), new(0, size, 0)],
        Indices = [0, 1, 2],
    };

    private static ViewerFamilyType Computed(string name, params SceneInstance[] instances) => new() { Name = name, Instances = [.. instances] };

    private static SceneInstance Instance(long element, int geometry, Transform3d? transform = null) =>
        new() { ElementId = element, GeometryId = geometry, Transform = transform };

    // The instance positions each type lists, as one string per type.
    private static string[] Listed(ViewerHtml html) => [.. html.Meta.GetProperty("familyTypes").GetProperty("types").EnumerateArray()
        .Select(type => string.Join(',', type.GetProperty("instances").EnumerateArray().Select(index => index.GetInt32())))];

    [Fact]
    public void ADocumentWithoutGeometryStillMakesAPage()
    {
        var scene = TestScenes.Empty();
        scene.Elements.Add(new SceneElement { Id = 1, ModelId = scene.Models[0].Id, Name = "Tag" });

        Assert.Equal(0, ViewerHtml.Export(new ViewerDocument(scene)).InstanceCount);
    }
}
