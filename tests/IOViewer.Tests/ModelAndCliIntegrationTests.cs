using IOScene;
using IOViewer.Cli;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using NwcIO;
using NwcIO.Model;
using RvtIO.Scene;
using Xunit;

namespace IOViewer.Tests;

// Console.Error and Console.Out are process-wide: tests that redirect them share one collection, so they never run in parallel.
[Collection("Console")]
public class ModelAndCliIntegrationTests
{
    [Fact]
    public void Cli_ConvertObjToHtml_CreatesValidViewerFile()
    {
        const string objData = """
            o TriangularPyramid
            v 0 0 0
            v 5 0 0
            v 2.5 5 0
            v 2.5 2.5 4
            f 1 2 3
            f 1 2 4
            f 2 3 4
            f 3 1 4
            """;

        var tempObj = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.obj");
        var tempHtml = Path.Combine(Path.GetTempPath(), $"test_viewer_{Guid.NewGuid():N}.html");
        try
        {
            File.WriteAllText(tempObj, objData);

            int code = Program.Main(new[] { tempObj, "-o", tempHtml, "--title", "Pyramid Test", "--wireframe" });
            Assert.Equal(0, code);

            Assert.True(File.Exists(tempHtml));
            var view = ViewerHtml.Parse(File.ReadAllText(tempHtml));
            Assert.Equal("Pyramid Test", view.Meta.GetProperty("title").GetString());
            Assert.True(view.Meta.GetProperty("options").GetProperty("initialWireframe").GetBoolean());
            Assert.Equal(1, view.InstanceCount);
            Assert.Equal(12, view.Positions(view.Geometries[0]).Length);
            Assert.Equal(12, view.Read(view.Geometries[0].GetProperty("indices")).Length);
        }
        finally
        {
            if (File.Exists(tempObj)) File.Delete(tempObj);
            if (File.Exists(tempHtml)) File.Delete(tempHtml);
        }
    }

    [Fact]
    public void Cli_Preserves_Color_From_A_Point_Cloud()
    {
        string stem = Path.Combine(Path.GetTempPath(), $"viewer_cloud_{Guid.NewGuid():N}");
        string input = stem + ".xyz";
        string output = stem + ".html";
        try
        {
            File.WriteAllText(input, "0 0 0 255 0 0\n1 2 3 0 128 255\n");
            Assert.Equal(0, Program.Main([input, "-o", output]));
            var view = ViewerHtml.Parse(File.ReadAllText(output));
            var colors = view.Geometries[0].GetProperty("colors");
            Assert.Equal(new byte[] { 255, 0, 0, 0, 128, 255 },
                view.Bin.AsSpan(colors.GetProperty("o").GetInt32(), colors.GetProperty("n").GetInt32()).ToArray());
        }
        finally
        {
            File.Delete(input);
            File.Delete(output);
        }
    }

    private const string Triangle = """
        v 0 0 0
        v 1 0 0
        v 0 1 0
        f 1 2 3
        """;

    [Fact]
    public void Cli_MissingInputAndUnknownOption_ReportTheCorrectExitCodes()
    {
        string input = Path.Combine(Path.GetTempPath(), $"missing_{Guid.NewGuid():N}.obj");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            Console.SetError(errors);
            Assert.Equal(1, Program.Main(["--unknown-option"]));
            Assert.Contains("--unknown-option", errors.ToString());
            errors.GetStringBuilder().Clear();

            Assert.Equal(2, Program.Main([input]));
            Assert.Contains($"File not found: '{input}'", errors.ToString());
            Assert.False(File.Exists(Path.ChangeExtension(input, ".html")));
        }
        finally
        {
            Console.SetError(origErr);
        }
    }

    [Fact]
    public void Cli_AnOutputThatCannotBeWritten_GivesExitCode3()
    {
        string root = Path.Combine(Path.GetTempPath(), $"test_cli_{Guid.NewGuid():N}");
        string obj = Path.Combine(root, "model.obj");
        string html = Path.Combine(root, "viewer.html");
        string folderAsHtml = Path.Combine(root, "folder.html");
        string folderAsJson = Path.Combine(root, "folder.json");
        string fileAsFolder = Path.Combine(root, "file");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            Directory.CreateDirectory(folderAsHtml);
            Directory.CreateDirectory(folderAsJson);
            File.WriteAllText(obj, Triangle);
            File.WriteAllText(fileAsFolder, "");
            Console.SetError(errors);

            // The page, the JSON output, the --json file and the output folder: each where a file or folder cannot be written.
            string inFile = Path.Combine(fileAsFolder, "viewer.html");
            (string[] Args, string Target)[] runs =
            [
                ([obj, "-o", folderAsHtml], folderAsHtml),
                ([obj, "-o", folderAsJson], folderAsJson),
                ([obj, "-o", html, "--json", folderAsJson], folderAsJson),
                ([obj, "-o", inFile], inFile),
            ];
            foreach (var (args, target) in runs)
            {
                errors.GetStringBuilder().Clear();
                int code = Program.Main(args);
                Assert.True(code == 3, $"{string.Join(' ', args)}: exit code {code}, {errors}");
                // The error names the output that failed, whatever the exception says.
                Assert.StartsWith($"Error: Failed to export '{obj}' to '{target}': ", errors.ToString());
            }
        }
        finally
        {
            Console.SetError(origErr);
            if (Directory.Exists(root)) Directory.Delete(root, recursive: true);
        }
    }

    [Fact]
    public void Cli_ServeThatCannotStart_GivesExitCode5AfterThePageIsWritten()
    {
        string obj = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.obj");
        string html = Path.ChangeExtension(obj, ".html");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            File.WriteAllText(obj, Triangle);
            Console.SetError(errors);

            // No server listens on a port above 65535, so the preview server fails before it opens a browser.
            int code = Program.Main([obj, "-o", html, "--serve", "70000"]);

            Assert.Equal(5, code);
            Assert.True(File.Exists(html));
            Assert.Contains("HTTP Server error", errors.ToString());
        }
        finally
        {
            Console.SetError(origErr);
            if (File.Exists(obj)) File.Delete(obj);
            if (File.Exists(html)) File.Delete(html);
        }
    }

    [Fact]
    public void Cli_ConvertObjToJson_CreatesValidJsonSnapshot()
    {
        const string objData = """
            o SamplePart
            v 1 1 1
            v 2 1 1
            v 1 2 1
            f 1 2 3
            """;

        var tempObj = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.obj");
        var tempJson = Path.Combine(Path.GetTempPath(), $"test_snapshot_{Guid.NewGuid():N}.json");
        try
        {
            File.WriteAllText(tempObj, objData);

            int code = Program.Main(new[] { tempObj, "-o", tempJson, "--title", "Snapshot Test" });
            Assert.Equal(0, code);

            Assert.True(File.Exists(tempJson));
            string json = File.ReadAllText(tempJson);
            Assert.Contains("Snapshot Test", json);
            Assert.Contains("SamplePart", json);
        }
        finally
        {
            if (File.Exists(tempObj)) File.Delete(tempObj);
            if (File.Exists(tempJson)) File.Delete(tempJson);
        }
    }

    [Fact]
    public void Cli_InvalidObjFace_FailsAtLoadAndKeepsExistingOutput()
    {
        // The OBJ importer rejects the face itself, so this covers the load-time failure path.
        const string objData = """
            v 0 0 0
            v 1 0 0
            v 0 1 0
            f 1 2 9
            """;

        var tempObj = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.obj");
        var tempHtml = Path.Combine(Path.GetTempPath(), $"test_viewer_{Guid.NewGuid():N}.html");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            File.WriteAllText(tempObj, objData);
            File.WriteAllText(tempHtml, "previous export");
            Console.SetError(errors);

            int code = Program.Main(new[] { tempObj, "-o", tempHtml });

            Assert.Equal(3, code);
            Assert.Equal("previous export", File.ReadAllText(tempHtml));
            string message = errors.ToString().TrimEnd();
            Assert.Contains("outside the 3 vertices", message, StringComparison.Ordinal);
            Assert.DoesNotContain(Environment.NewLine, message, StringComparison.Ordinal);
        }
        finally
        {
            Console.SetError(origErr);
            if (File.Exists(tempObj)) File.Delete(tempObj);
            if (File.Exists(tempHtml)) File.Delete(tempHtml);
        }
    }

    [Fact]
    public void Cli_InvalidGlbDefaultScene_FailsAtLoadAndKeepsExistingOutput()
    {
        string input = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.glb");
        string output = Path.ChangeExtension(input, ".html");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            using var glb = GlbSharedGeometryTests.BuildGlb("""{ "mesh": 0 }""", """ "scene": 1, "scenes": [{ "nodes": [0] }] """);
            File.WriteAllBytes(input, glb.ToArray());
            File.WriteAllText(output, "previous export");
            Console.SetError(errors);

            Assert.Equal(3, Program.Main([input, "-o", output]));
            Assert.Contains($"Failed to load '{input}': glTF default scene index 1", errors.ToString());
            Assert.Equal("previous export", File.ReadAllText(output));
        }
        finally
        {
            Console.SetError(origErr);
            File.Delete(input);
            File.Delete(output);
        }
    }

    [Fact]
    public void Cli_InvalidGeometryInJson_FailsAtExportAndKeepsExistingOutput()
    {
        // The JSON importer does not validate indices, so the HTML writer is the one that rejects them.
        var scene = TestScenes.Empty("Bad indices");
        scene.Mesh([new(0, 0, 0), new(1, 0, 0), new(0, 1, 0)], [0, 1, 9]);
        var doc = new ViewerDocument(scene);

        var tempJson = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.json");
        var tempHtml = Path.Combine(Path.GetTempPath(), $"test_viewer_{Guid.NewGuid():N}.html");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            JsonViewerExporter.Save(doc, tempJson);
            File.WriteAllText(tempHtml, "previous export");
            Console.SetError(errors);

            int code = Program.Main(new[] { tempJson, "-o", tempHtml });

            Assert.Equal(3, code);
            Assert.Equal("previous export", File.ReadAllText(tempHtml));
            string message = errors.ToString().TrimEnd();
            Assert.StartsWith("Error: Failed to export", message, StringComparison.Ordinal);
            Assert.Contains("outside the 3 vertices", message, StringComparison.Ordinal);
        }
        finally
        {
            Console.SetError(origErr);
            if (File.Exists(tempJson)) File.Delete(tempJson);
            if (File.Exists(tempHtml)) File.Delete(tempHtml);
        }
    }

    [Theory]
    [InlineData("viewer")]
    [InlineData("scene")]
    [InlineData("legacy")]
    public void Cli_ConvertsEveryJsonKindToHtml(string kind)
    {
        var scene = TestScenes.Empty("Json kinds");
        scene.Mesh([new(0, 0, 0), new(1, 0, 0), new(0, 1, 0)], [0, 1, 2]);
        scene.Place(scene.Geometry([new(0, 0, 0), new(0, 0, 1)], [], topology: (SceneTopology)7));

        var tempJson = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.json");
        var tempHtml = Path.Combine(Path.GetTempPath(), $"test_viewer_{Guid.NewGuid():N}.html");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            switch (kind)
            {
                case "viewer": JsonViewerExporter.Save(new ViewerDocument(scene), tempJson); break;
                case "scene": SceneJson.Save(scene, tempJson); break;
                default: File.Copy(Path.Combine(AppContext.BaseDirectory, "legacy-0.2", "escaping.json"), tempJson); break;
            }
            Console.SetError(errors);

            int code = Program.Main([tempJson, "-o", tempHtml]);

            Assert.Equal(0, code);
            var view = ViewerHtml.Parse(File.ReadAllText(tempHtml));
            Assert.Equal(kind == "legacy" ? 3 : 1, view.InstanceCount);
            Assert.Equal(kind == "legacy" ? "" : "Warning: 1 meshes of an unknown kind are not shown; the viewer draws triangles, lines and point clouds.",
                errors.ToString().Trim());
        }
        finally
        {
            Console.SetError(origErr);
            if (File.Exists(tempJson)) File.Delete(tempJson);
            if (File.Exists(tempHtml)) File.Delete(tempHtml);
        }
    }

    private const string Hostile = "\"></script><script>window.__xss=1</script>";

    // Project, site, building and storey; a wall box with Pset_WallCommon, a window without a style (drawn
    // translucent by its IFC class) and a proxy whose name and property set are hostile strings. Lengths in mm.
    private const string SmokeIfc = $"""
        ISO-10303-21;
        HEADER;
        FILE_DESCRIPTION((''),'2;1');
        FILE_NAME('smoke.ifc','2026-01-01T00:00:00',(''),(''),'','','');
        FILE_SCHEMA(('IFC2X3'));
        ENDSEC;
        DATA;
        #1=IFCPROJECT('0SmokeProject000000001',$,'Smoke',$,$,$,$,(#20),#10);
        #10=IFCUNITASSIGNMENT((#11));
        #11=IFCSIUNIT(*,.LENGTHUNIT.,.MILLI.,.METRE.);
        #20=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-05,#21,$);
        #21=IFCAXIS2PLACEMENT3D(#22,$,$);
        #22=IFCCARTESIANPOINT((0.,0.,0.));
        #30=IFCSITE('0SmokeSite000000000001',$,'Site',$,$,#31,$,$,.ELEMENT.,$,$,$,$,$);
        #31=IFCLOCALPLACEMENT($,#21);
        #32=IFCBUILDING('0SmokeBuilding00000001',$,'Building',$,$,#33,$,$,.ELEMENT.,$,$,$);
        #33=IFCLOCALPLACEMENT(#31,#21);
        #40=IFCBUILDINGSTOREY('0SmokeStorey0000000001',$,'Level 1',$,$,#41,$,$,.ELEMENT.,0.);
        #41=IFCLOCALPLACEMENT(#33,#21);
        #50=IFCRELAGGREGATES('0SmokeAggregates000001',$,$,$,#1,(#30));
        #51=IFCRELAGGREGATES('0SmokeAggregates000002',$,$,$,#30,(#32));
        #52=IFCRELAGGREGATES('0SmokeAggregates000003',$,$,$,#32,(#40));
        #100=IFCWALL('1SmokeWall000000000001',$,'Wall',$,$,#101,#102,$);
        #101=IFCLOCALPLACEMENT(#41,#21);
        #102=IFCPRODUCTDEFINITIONSHAPE($,$,(#103));
        #103=IFCSHAPEREPRESENTATION(#20,'Body','Brep',(#104));
        #104=IFCFACETEDBREP(#105);
        #105=IFCCLOSEDSHELL((#110,#111,#112,#113,#114,#115));
        #110=IFCFACE((#120));
        #111=IFCFACE((#121));
        #112=IFCFACE((#122));
        #113=IFCFACE((#123));
        #114=IFCFACE((#124));
        #115=IFCFACE((#125));
        #120=IFCFACEOUTERBOUND(#130,.T.);
        #121=IFCFACEOUTERBOUND(#131,.T.);
        #122=IFCFACEOUTERBOUND(#132,.T.);
        #123=IFCFACEOUTERBOUND(#133,.T.);
        #124=IFCFACEOUTERBOUND(#134,.T.);
        #125=IFCFACEOUTERBOUND(#135,.T.);
        #130=IFCPOLYLOOP((#200,#203,#202,#201));
        #131=IFCPOLYLOOP((#204,#205,#206,#207));
        #132=IFCPOLYLOOP((#200,#201,#205,#204));
        #133=IFCPOLYLOOP((#201,#202,#206,#205));
        #134=IFCPOLYLOOP((#202,#203,#207,#206));
        #135=IFCPOLYLOOP((#203,#200,#204,#207));
        #200=IFCCARTESIANPOINT((0.,0.,0.));
        #201=IFCCARTESIANPOINT((4000.,0.,0.));
        #202=IFCCARTESIANPOINT((4000.,200.,0.));
        #203=IFCCARTESIANPOINT((0.,200.,0.));
        #204=IFCCARTESIANPOINT((0.,0.,3000.));
        #205=IFCCARTESIANPOINT((4000.,0.,3000.));
        #206=IFCCARTESIANPOINT((4000.,200.,3000.));
        #207=IFCCARTESIANPOINT((0.,200.,3000.));
        #300=IFCPROPERTYSINGLEVALUE('FireRating',$,IFCLABEL('EI 60'),$);
        #301=IFCPROPERTYSET('2SmokePsetWall00000001',$,'Pset_WallCommon',$,(#300));
        #302=IFCRELDEFINESBYPROPERTIES('2SmokeDefinesWall00001',$,$,$,(#100),#301);
        #400=IFCWINDOW('1SmokeWindow0000000001',$,'Window',$,$,#401,#402,$,1000.,1000.);
        #401=IFCLOCALPLACEMENT(#41,#403);
        #403=IFCAXIS2PLACEMENT3D(#404,$,$);
        #404=IFCCARTESIANPOINT((0.,-1000.,0.));
        #402=IFCPRODUCTDEFINITIONSHAPE($,$,(#405));
        #405=IFCSHAPEREPRESENTATION(#20,'Body','Brep',(#406));
        #406=IFCFACETEDBREP(#105);
        #500=IFCBUILDINGELEMENTPROXY('1SmokeHostile000000001',$,'{Hostile}',$,$,#501,#502,$,$);
        #501=IFCLOCALPLACEMENT(#41,#503);
        #503=IFCAXIS2PLACEMENT3D(#504,$,$);
        #504=IFCCARTESIANPOINT((0.,1000.,0.));
        #502=IFCPRODUCTDEFINITIONSHAPE($,$,(#505));
        #505=IFCSHAPEREPRESENTATION(#20,'Body','Brep',(#506));
        #506=IFCFACETEDBREP(#105);
        #510=IFCPROPERTYSINGLEVALUE('{Hostile}',$,IFCLABEL('{Hostile}'),$);
        #511=IFCPROPERTYSET('2SmokePsetHostile00001',$,'{Hostile}',$,(#510));
        #512=IFCRELDEFINESBYPROPERTIES('2SmokeDefinesHostile01',$,$,$,(#500),#511);
        #600=IFCRELCONTAINEDINSPATIALSTRUCTURE('2SmokeContainment00001',$,$,$,(#100,#400,#500),#40);
        ENDSEC;
        END-ISO-10303-21;
        """;

    [Fact]
    public void Cli_ConvertIfcToHtml_ReadsTheModelThroughIfcIO()
    {
        var tempIfc = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.ifc");
        var tempHtml = Path.ChangeExtension(tempIfc, ".html");
        var tempJson = Path.ChangeExtension(tempIfc, ".json");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            File.WriteAllText(tempIfc, SmokeIfc);
            Console.SetError(errors);

            int code = Program.Main([tempIfc, "--json", tempJson]);

            Assert.Equal(0, code);
            Assert.Equal("", errors.ToString());
            var scene = JsonViewerImporter.Load(tempJson).Scene;
            Assert.Empty(scene.Validate());
            Assert.Equal(Path.GetFileName(tempIfc), Assert.Single(scene.Models).Key);

            var view = ViewerHtml.Parse(File.ReadAllText(tempHtml));
            Assert.Equal("Smoke", view.Meta.GetProperty("title").GetString());
            Assert.Equal(3, view.InstanceCount);
            var elements = view.Meta.GetProperty("elements").EnumerateArray().ToList();

            // The wall's property set and GlobalId reach the page.
            Assert.Equal("EI 60", view.Props.GetProperty("100").GetProperty("Pset_WallCommon").GetProperty("FireRating").GetString());
            var wall = Assert.Single(elements, e => e.GetProperty("id").GetInt64() == 100);
            Assert.Equal("1SmokeWall000000000001", wall.GetProperty("sourceId").GetString());

            // Hostile names and values are kept as data and escaped in the page.
            Assert.Equal(Hostile, view.Props.GetProperty("500").GetProperty(Hostile).GetProperty(Hostile).GetString());
            Assert.Equal(Hostile, Assert.Single(elements, e => e.GetProperty("id").GetInt64() == 500).GetProperty("name").GetString());
            Assert.DoesNotContain(Hostile, view.Html, StringComparison.Ordinal);

            // The window has no style, so it is drawn in its class colour at half opacity (alpha 128 of 255).
            Assert.Contains(
                view.Meta.GetProperty("materials").EnumerateArray(),
                m => Math.Abs(m.GetProperty("opacity").GetDouble() - 128 / 255.0) < 1e-6);
        }
        finally
        {
            Console.SetError(origErr);
            foreach (var file in new[] { tempIfc, tempHtml, tempJson })
            {
                if (File.Exists(file)) File.Delete(file);
            }
        }
    }

    // A unit cube as an IfcAdvancedBrep whose top face is bounded by an IfcVertexLoop, which IfcIO cannot read.
    // IfcIO reads the other five faces and reports that partial import only in IfcModel.GeometryImportWarnings.
    private const string PartialBrepCubeIfc = """
        ISO-10303-21;
        HEADER;
        FILE_DESCRIPTION((''),'2;1');
        FILE_NAME('cube.ifc','',(''),(''),'','','');
        FILE_SCHEMA(('IFC4'));
        ENDSEC;
        DATA;
        #1=IFCPROJECT('0000000000000000000001',$,'P',$,$,$,$,(#3),#2);
        #2=IFCUNITASSIGNMENT((#4));
        #3=IFCGEOMETRICREPRESENTATIONCONTEXT($,'Model',3,1.E-5,#5,$);
        #4=IFCSIUNIT(*,.LENGTHUNIT.,$,.METRE.);
        #5=IFCAXIS2PLACEMENT3D(#6,$,$);
        #6=IFCCARTESIANPOINT((0.,0.,0.));
        #7=IFCBUILDINGSTOREY('0000000000000000000002',$,'L1',$,$,#8,$,$,.ELEMENT.,0.);
        #8=IFCLOCALPLACEMENT($,#5);
        #9=IFCRELCONTAINEDINSPATIALSTRUCTURE('0000000000000000000003',$,$,$,(#10),#7);
        #10=IFCBUILDINGELEMENTPROXY('0000000000000000000004',$,'Cube',$,$,#8,#11,$,$);
        #11=IFCPRODUCTDEFINITIONSHAPE($,$,(#12));
        #12=IFCSHAPEREPRESENTATION(#3,'Body','AdvancedBrep',(#13));
        #20=IFCCARTESIANPOINT((0.,0.,0.));
        #21=IFCCARTESIANPOINT((1.,0.,0.));
        #22=IFCCARTESIANPOINT((1.,1.,0.));
        #23=IFCCARTESIANPOINT((0.,1.,0.));
        #24=IFCCARTESIANPOINT((0.,0.,1.));
        #25=IFCCARTESIANPOINT((1.,0.,1.));
        #26=IFCCARTESIANPOINT((1.,1.,1.));
        #27=IFCCARTESIANPOINT((0.,1.,1.));
        #100=IFCPOLYLOOP((#20,#23,#22,#21));
        #101=IFCFACEOUTERBOUND(#100,.T.);
        #102=IFCDIRECTION((0.,0.,-1.));
        #103=IFCAXIS2PLACEMENT3D(#20,#102,$);
        #104=IFCPLANE(#103);
        #105=IFCADVANCEDFACE((#101),#104,.T.);
        #110=IFCPOLYLOOP((#24,#25,#26,#27));
        #116=IFCVERTEXLOOP(#90);
        #111=IFCFACEOUTERBOUND(#116,.T.);
        #112=IFCDIRECTION((0.,0.,1.));
        #113=IFCAXIS2PLACEMENT3D(#24,#112,$);
        #114=IFCPLANE(#113);
        #115=IFCADVANCEDFACE((#111),#114,.T.);
        #120=IFCPOLYLOOP((#20,#21,#25,#24));
        #121=IFCFACEOUTERBOUND(#120,.T.);
        #122=IFCDIRECTION((0.,-1.,0.));
        #123=IFCAXIS2PLACEMENT3D(#20,#122,$);
        #124=IFCPLANE(#123);
        #125=IFCADVANCEDFACE((#121),#124,.T.);
        #130=IFCPOLYLOOP((#21,#22,#26,#25));
        #131=IFCFACEOUTERBOUND(#130,.T.);
        #132=IFCDIRECTION((1.,0.,0.));
        #133=IFCAXIS2PLACEMENT3D(#21,#132,$);
        #134=IFCPLANE(#133);
        #135=IFCADVANCEDFACE((#131),#134,.T.);
        #140=IFCPOLYLOOP((#22,#23,#27,#26));
        #141=IFCFACEOUTERBOUND(#140,.T.);
        #142=IFCDIRECTION((0.,1.,0.));
        #143=IFCAXIS2PLACEMENT3D(#22,#142,$);
        #144=IFCPLANE(#143);
        #145=IFCADVANCEDFACE((#141),#144,.T.);
        #150=IFCPOLYLOOP((#23,#20,#24,#27));
        #151=IFCFACEOUTERBOUND(#150,.T.);
        #152=IFCDIRECTION((-1.,0.,0.));
        #153=IFCAXIS2PLACEMENT3D(#23,#152,$);
        #154=IFCPLANE(#153);
        #155=IFCADVANCEDFACE((#151),#154,.T.);
        #90=IFCVERTEXPOINT(#24);
        #14=IFCCLOSEDSHELL((#105,#115,#125,#135,#145,#155));
        #13=IFCADVANCEDBREP(#14);
        ENDSEC;
        END-ISO-10303-21;
        """;

    [Fact]
    public void Cli_ConvertIfcWithUnreadableBrepFace_ReportsGeometryImportWarning()
    {
        var tempIfc = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.ifc");
        var tempHtml = Path.ChangeExtension(tempIfc, ".html");
        var tempJson = Path.ChangeExtension(tempIfc, ".json");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            File.WriteAllText(tempIfc, PartialBrepCubeIfc);
            Console.SetError(errors);

            int code = Program.Main([tempIfc, "--json", tempJson]);

            Assert.Equal(0, code);
            Assert.Contains(
                "Warning: partially-imported-geometry: IFCADVANCEDBREP #13: partially supported, 1 of 6 faces could not be read and were left out.",
                errors.ToString());
            var scene = JsonViewerImporter.Load(tempJson).Scene;
            Assert.Empty(scene.Validate());
            var model = Assert.Single(scene.Models);
            Assert.Equal(Path.GetFileName(tempIfc), model.Key);
            Assert.Equal(tempIfc, model.Path);
            Assert.Equal(30, Assert.Single(scene.Geometries).Indices.Count);
            Assert.Equal(1, ViewerHtml.Parse(File.ReadAllText(tempHtml)).InstanceCount);
        }
        finally
        {
            Console.SetError(origErr);
            foreach (var file in new[] { tempIfc, tempHtml, tempJson })
            {
                if (File.Exists(file)) File.Delete(file);
            }
        }
    }

    [Fact]
    public void Cli_ConvertIfcWithUnreadableBooleanOperand_ReportsBooleanImportWarning()
    {
        var tempIfc = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.ifc");
        var tempJson = Path.ChangeExtension(tempIfc, ".json");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            // The complete cube, less an IfcCsgSolid that IfcIO cannot read: the cube is kept uncut.
            File.WriteAllText(tempIfc, PartialBrepCubeIfc
                .Replace("#111=IFCFACEOUTERBOUND(#116,.T.);", "#111=IFCFACEOUTERBOUND(#110,.T.);")
                .Replace("'AdvancedBrep',(#13)", "'CSG',(#200)")
                .Replace("#90=IFCVERTEXPOINT(#24);", """
                    #90=IFCVERTEXPOINT(#24);
                    #200=IFCBOOLEANRESULT(.DIFFERENCE.,#13,#201);
                    #201=IFCCSGSOLID(#202);
                    #202=IFCBLOCK(#5,1.,1.,1.);
                    """));
            Console.SetError(errors);

            int code = Program.Main([tempIfc, "-o", tempJson]);

            Assert.Equal(0, code);
            Assert.Contains(
                "Warning: partially-applied-boolean: Boolean #200: skipped second operand (IFCCSGSOLID #201).",
                errors.ToString());
            Assert.DoesNotContain("partially-imported-geometry", errors.ToString());
            Assert.Equal(36, Assert.Single(JsonViewerImporter.Load(tempJson).Scene.Geometries).Indices.Count);
        }
        finally
        {
            Console.SetError(origErr);
            foreach (var file in new[] { tempIfc, tempJson })
            {
                if (File.Exists(file)) File.Delete(file);
            }
        }
    }

    [Fact]
    public void Cli_ConvertNwcToHtml_ReportsAdapterWarningsAndWritesBothOutputs()
    {
        string input = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}.nwc");
        string html = Path.ChangeExtension(input, ".html");
        string json = Path.ChangeExtension(input, ".json");
        using var errors = new StringWriter();
        var originalError = Console.Error;
        try
        {
            var root = new NwcNode { Id = 0, Name = "Model", Class = "Model" };
            var leaf = new NwcNode { Id = 1, Name = "Test slab", Class = "Leaf", Tag = 22, Parent = root };
            leaf.Properties.Add(new NwcPropertyRecord { FirstInt = 1, Tag = 52, Name = "Comment", Class = "Test", ValueType = 4, Value = "Sample" });
            root.Children.Add(leaf);
            NwcDocument.Create(
                new NwcFileInfo { LoaderPlugin = "LcNwcLoaderPlugin:lcldrevit" }, rootNode: root).Save(input);
            Console.SetError(errors);

            Assert.Equal(0, Program.Main([input, "--json", json]));
            Assert.Contains("Warning: properties-outside-tabs:", errors.ToString());
            var scene = JsonViewerImporter.Load(json).Scene;
            Assert.Empty(scene.Validate());
            var model = Assert.Single(scene.Models);
            Assert.Equal(Path.GetFileName(input), model.Key);
            Assert.Equal("nwc", model.SourceFormat);
            Assert.Contains(scene.Elements, element => element.Name == leaf.Name);

            var view = ViewerHtml.Parse(File.ReadAllText(html));
            Assert.Contains(view.Meta.GetProperty("elements").EnumerateArray(),
                element => element.GetProperty("name").GetString() == leaf.Name);
        }
        finally
        {
            Console.SetError(originalError);
            File.Delete(input);
            File.Delete(html);
            File.Delete(json);
        }
    }

    [Fact]
    public void Cli_ConvertNwdPartitionToHtmlAndJson_PreservesGeometryAndPlacement()
    {
        // Authored 692-byte NWD-like container from NwcIO v0.18's MIT-licensed synthetic fixture builders
        // (SyntheticNwcFile, LcGraphWriter, SyntheticFragments and FormatVectors.R1). One class-32
        // Partition with a class-22 Panel leaf, an R1 unit square at (10,20,30) ft and a Revit unit header.
        // Not a renamed .nwc or third-party model. Keep this offline fixture small and deterministic.
        const string fixture = """
            I0xjVVN0cmVhbS1WMS4xIGJpbmFyeSBkb3VibGUgcmVsZWFzZSB1dGY4IG5hdmlzd29ya3M6NDQ4IGxpemxpYgp4nH2PPQrCQBCFv/hTKNja2FjY21hZaAqxCprCCyzJGheWBNao1/NI3iCyyQZWMb7mMcObb2YCGqVAAEhg7nojIBamVKUqcuAMrIABsFdaToAoOQo/48vyMmAKDGtWLjVwcRy/N65ZJ3ktIynsIk+9L26XZjXj8EiiQqTSxPqWqXytE50aeVclzwD67q7fem3/1VVVVXbW/p0qs+z628597liEja+cb5zvwjbX5t9hYC7meJx9js0JgDAMRl9F8CQu4QiiN+Mivfk3hqM6QkeQkigFaR+Ely8hEAesQEtKkAqoLcV+A7pv3y/qwTybcwTZgQlwwAGM5YMiJ+B/00u0Um7Lr5XG/ojhASGdCmcAAAEAeJxtzMEJgEAQQ9EneLQkQSvxtG4dFjnlCLMMCIKYQz6fQBoOnFgxY/HNtf178d06Gu7MLI+IKE7PbxF79QBqeAzJeJwFwQEBAAAAAaBcs8p8FQTFcAQcAL14nGNngAAOBgaG4MySVL2ispL/////Z9gZmgmVAgNpBgYGn2S/8mSf/MSU1KKAnNL0zDyrnOSclKLUsswSBgBfuRNdI0xjVVN0cmVhbS1WMS4xIGJpbmFyeSBkb3VibGUgcmVsZWFzZSB1dGY4IG5hdmlzd29ya3M6NDQ4IGxpemxpYgp4nPv///9/FgYGBlkGBobkxOSM1BifZP8Cv/IUn/z0zOTEHI/M1KLEouSMSgYGBkYGBgZHBgjYBKVhQAxdv1tRYnpual5JMUTfZ6i6GDR9ouj63FPzc1NLimD2+YMIBgaGWKh6kFvFGRgYuBkYGEA6XJycQbrBakFgDZThjGYPALviKBw=
            """;
        string input = Path.Combine(Path.GetTempPath(), $"test_partition_{Guid.NewGuid():N}.NWD");
        string html = Path.ChangeExtension(input, ".html");
        string json = Path.ChangeExtension(input, ".json");
        try
        {
            File.WriteAllBytes(input, Convert.FromBase64String(fixture));
            Assert.Equal(0, Program.Main([input, "--json", json]));
            var scene = JsonViewerImporter.Load(json).Scene;
            Assert.Empty(scene.Validate());
            var model = Assert.Single(scene.Models);
            Assert.Equal(Path.GetFileName(input), model.Key);
            var partition = Assert.Single(scene.Elements, e => e.Name == "Partition");
            Assert.Equal(SceneNodeKind.Group, partition.Kind);
            var panel = Assert.Single(scene.Elements, e => e.Name == "Panel");
            Assert.Equal(partition.Id, panel.ParentId);
            Assert.Equal(panel.Id, Assert.Single(scene.Instances).ElementId);
            Assert.NotEmpty(Assert.Single(scene.Geometries).Vertices);

            // 1ft = 0.3048m. The instance must be placed, not merely exported as local geometry.
            var bounds = scene.ComputeBounds();
            Assert.Equal(3.048, bounds.Min.X, 6);
            Assert.Equal(6.096, bounds.Min.Y, 6);
            Assert.Equal(9.144, bounds.Min.Z, 6);
            Assert.Equal(3.3528, bounds.Max.X, 6);
            Assert.Equal(6.4008, bounds.Max.Y, 6);
            Assert.Equal(9.144, bounds.Max.Z, 6);

            var view = ViewerHtml.Parse(File.ReadAllText(html));
            Assert.Equal(1, view.InstanceCount);
            Assert.Contains(view.Meta.GetProperty("elements").EnumerateArray(),
                e => e.GetProperty("name").GetString() == "Panel");
        }
        finally
        {
            File.Delete(input);
            File.Delete(html);
            File.Delete(json);
        }
    }

    [Fact]
    public void Cli_ConvertNwdWithPointCloudReference_ReportsSkippedDocumentDiagnostic()
    {
        // Authored synthetic published model (native cache container) from NwcIO v0.22's writer: one class-32
        // Partition with two class-22 Panel leaves, each owning one triangle mesh fragment. The second geometry
        // record's class was changed from 94 to 181 (point-cloud voxel reference), so only one mesh is read.
        const string fixture = """
            I0xjVVN0cmVhbS1WMS4xIGJpbmFyeSBkb3VibGUgcmVsZWFzZSBDIGxpY2h1bmstMDA4CnicY2eAAE4GBgbf/JTUHL2ishIGBob/////h0qBAYgPArwMDAx55akVBflFJUWpZZkgtdIMDAye/q4VJal5KXp+5cnhRZklqUV6foklmWWp+oZgAwAbjh8hAC3DYtCkzEAKYtSkRWqREeDMI9zpVRlecmz3oFe4ntUkxqNQdq+sdAAAAQB4nK3NMQ5AYBCE0YfKnSScRIVrcCm9i8nKH4QInSl2Z3Yz+Tq06FGhQOmpqf7KAzqsEZG6u2KM8fJpZsiPjeX8pu78zm8uXnPz6f4ffwN7Lxp9eJxjYmBgYGRgYAhiYGBogGIGBgYGAA98AVZ4nJ2QMQrCQBBFX9QmhWdITmBlb5cqklwhJBNYCLuyLBuP55Fyg5VFRRFi1NdMMX/gv+mAnBspcDSdDDvrHSDAHtgAhRpkC5Rt1dSNdcopo3mSAD2QASGE8LICpsNv839WX2Sihx7lfDLWWfEqul4SWN895vncL3rH+/c/LjPv/+hzBfqUKHwAAAAAeJwDAAAAAAF4nGNkYGDgYGBgAAAAMAAKeJx1zzEKg0AARNGnILmBtYeIB3B7wSsE3GjCYu7fiZpiUZxqGPgfpnBkRIGIFhX63xgT3nietrznKTGhxgPDa4mp6cx/R75tjr2fHJ8LH3wvfLjltx8rcB0XAnichZDBDYJAFESfyFWogSPnDXggcbcQvCEKFoGVGBqiDRqwATIQwoHITvIu8/f/zGwAVMCFRUPR1d9+tCcglJFAADyAiP+qgSugvSeQA2kZ31aMMXbl4MysF3DfuR+7cKxfmM3ZRePpdQZaTy+9V7f3lsltU+d8mZRH/ydkTAITGMx4nGNiYGBgYmBgYGSAABANYgMAAIwACHicY2SAAAAAEAACeJz7////fwYGBoalrEe8+3Q/aBWr7hfkEBB/DxJjZGBgcGdgYOBkYGDwzU9JzdHLK08GSTAwMLxYe/fSZHnuiyb7nv95fr1qHUiMlYGBITkxOSMVqgYE/iMBdD3o6rG5AR0AANkBON0jTGNVU3RyZWFtLVYxLjEgYmluYXJ5IGRvdWJsZSByZWxlYXNlIHV0ZjggbmF2aXN3b3Jrczo0NDggbGl6bGliCgAAAAAAAAB4nIXRvUoDQRAH8L8flTaKn4hWIvgAvkEwMRBygatEm2VvzC3mdpe5PWJaGysfw87Wzl7f6iTcJCQbxWmmmR//2dm6rustALsAusn1UyCb9cc6dRVrArCGpq6k32K5zgBopXO67+nE98dZh1xBgSctV3imsgSwAeBV5i8jf/CXl+wPmfPSNwGcADiM3UBxMME427gLWfwlyjtedGqOBux8OSXv4k4X8nZ+e2fPDY1WoxtDrFjns32/xd9FuSv7tlkNC7KhbNz5ejP3/N99U6+CWc19E38U+b0l36lMlgbHNP/XT3HbkdsHMBVJNmmbEXXtg2vllX2cuS9xeeR+AMyCaAz8Dr3omR10oC8DAAAAAAAAI0xjVVN0cmVhbS1WMS4xIGJpbmFyeSBkb3VibGUgcmVsZWFzZSBDIGxpY2h1bmstMDA4Cg==
            """;
        string input = Path.Combine(Path.GetTempPath(), $"test_pointcloud_{Guid.NewGuid():N}.NWD");
        string html = Path.ChangeExtension(input, ".html");
        string json = Path.ChangeExtension(input, ".json");
        using var errors = new StringWriter();
        var originalError = Console.Error;
        try
        {
            File.WriteAllBytes(input, Convert.FromBase64String(fixture));
            Console.SetError(errors);

            Assert.Equal(0, Program.Main([input, "--json", json]));
            Assert.Contains(
                "Warning: pointcloud-reference-skipped: 1 fragment was skipped: their geometry records have class 181, reported as point-cloud voxel references. The records are not read.",
                errors.ToString());
            var scene = JsonViewerImporter.Load(json).Scene;
            Assert.Empty(scene.Validate());
            var model = Assert.Single(scene.Models);
            Assert.Equal(Path.GetFileName(input), model.Key);
            Assert.Equal(input, model.Path);
            Assert.Equal("nwc", model.SourceFormat);
            Assert.Single(scene.Geometries);
            Assert.Equal(1, ViewerHtml.Parse(File.ReadAllText(html)).InstanceCount);
        }
        finally
        {
            Console.SetError(originalError);
            File.Delete(input);
            File.Delete(html);
            File.Delete(json);
        }
    }

    [Theory]
    [InlineData(".nwc")]
    [InlineData(".nwd")]
    public void Cli_MalformedNavisworks_ReportsLoadFailureWithoutWritingOutputs(string extension)
    {
        string input = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}{extension}");
        string html = Path.ChangeExtension(input, ".html");
        string json = Path.ChangeExtension(input, ".json");
        using var errors = new StringWriter();
        var originalError = Console.Error;
        try
        {
            File.WriteAllText(input, "invalid Navisworks input");
            Console.SetError(errors);

            Assert.Equal(3, Program.Main([input, "--json", json]));
            Assert.Contains("Error: Failed to load", errors.ToString());
            Assert.DoesNotContain("Unsupported input file extension", errors.ToString());
            Assert.False(File.Exists(html));
            Assert.False(File.Exists(json));
        }
        finally
        {
            Console.SetError(originalError);
            File.Delete(input);
            File.Delete(html);
            File.Delete(json);
        }
    }

    [Theory]
    [InlineData(".nwf")]
    public void Cli_UnsupportedNavisworksExtension_ReportsLoadFailureWithoutWritingOutputs(string extension)
    {
        string input = Path.Combine(Path.GetTempPath(), $"test_model_{Guid.NewGuid():N}{extension}");
        string html = Path.ChangeExtension(input, ".html");
        string json = Path.ChangeExtension(input, ".json");
        using var errors = new StringWriter();
        var originalError = Console.Error;
        try
        {
            File.WriteAllBytes(input, []);
            Console.SetError(errors);

            Assert.Equal(3, Program.Main([input, "--json", json]));
            Assert.Contains($"Unsupported input file extension: '{extension}'", errors.ToString());
            Assert.False(File.Exists(html));
            Assert.False(File.Exists(json));
        }
        finally
        {
            Console.SetError(originalError);
            File.Delete(input);
            File.Delete(html);
            File.Delete(json);
        }
    }

    [Fact]
    public void Cli_AdapterDiagnostics_AreReportedOncePerSeverityAndKind()
    {
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            Console.SetError(errors);

            Program.FromScene("model.rvt", new SceneDocument(),
            [
                new(SceneSeverity.Error, "read-cut", "Cut one."),
                new(SceneSeverity.Error, "read-cut", "Cut two."),
                new(SceneSeverity.Warning, "read-cut", "Cut warning."),
                new(SceneSeverity.Warning, "no-geometry", "No geometry."),
                new(SceneSeverity.Info, "skipped", "Skipped."),
                new(SceneSeverity.Warning, "empty-mesh", "Element 'x\u001b]0;t\u0007\r\nError: forged‮gpj.exe' has no mesh."),
            ]);

            Assert.Equal(
                string.Join(Environment.NewLine,
                    "Error: read-cut: Cut one. (1 more)",
                    "Warning: read-cut: Cut warning.",
                    "Warning: no-geometry: No geometry.",
                    "Warning: empty-mesh: Element 'x?]0;t???Error: forged?gpj.exe' has no mesh.",
                    ""),
                errors.ToString());
        }
        finally
        {
            Console.SetError(origErr);
        }
    }

    [Fact]
    public void Cli_Printable_ReplacesControlAndFormatCharactersOnly()
    {
        Assert.Equal("Стена 1 «A» ?? ? ? ? ?? 😀", Program.Printable("Стена 1 «A» \t\n \u0085 ⁦ ​ \U000E0041\U000E007F 😀"));
    }

    [Fact]
    public void Cli_ExitCode_IsFourOnlyWhenTheAdapterReportedAnError()
    {
        Assert.Equal(0, Program.ExitCode([]));
        Assert.Equal(0, Program.ExitCode(
        [
            new(SceneSeverity.Warning, "no-geometry", "No geometry."),
            new(SceneSeverity.Info, "skipped", "Skipped."),
        ]));
        Assert.Equal(4, Program.ExitCode(
        [
            new(SceneSeverity.Warning, "no-geometry", "No geometry."),
            new(SceneSeverity.Error, "read-cut", "Cut."),
        ]));
    }

    // A real Revit file cannot be committed; run with IOVIEWER_RVT_FILE set to one before a release.
    [RvtFileFact]
    public void Cli_ConvertRvtToHtml_ReadsTheModelThroughRvtIO()
    {
        var rvt = Environment.GetEnvironmentVariable(RvtFileFactAttribute.Variable)!;
        var tempHtml = Path.Combine(Path.GetTempPath(), $"test_viewer_{Guid.NewGuid():N}.html");
        var tempJson = Path.ChangeExtension(tempHtml, ".json");
        using var errors = new StringWriter();
        var origErr = Console.Error;
        try
        {
            Console.SetError(errors);
            int code = Program.Main([rvt, "-o", tempHtml, "--json", tempJson]);
            Console.SetError(origErr);

            // An engine error still writes both outputs and gives exit code 4; anything else must be a clean 0.
            bool engineError = RvtSceneReader.Read(rvt).Diagnostics.Any(d => d.Severity == SceneSeverity.Error);
            Assert.True(code == (engineError ? 4 : 0), $"exit code {code}: {errors}");
            Assert.Empty(JsonViewerImporter.Load(tempJson).Scene.Validate());
            Assert.True(ViewerHtml.Parse(File.ReadAllText(tempHtml)).InstanceCount > 0);
        }
        finally
        {
            Console.SetError(origErr);
            if (File.Exists(tempHtml)) File.Delete(tempHtml);
            if (File.Exists(tempJson)) File.Delete(tempJson);
        }
    }

    private sealed class RvtFileFactAttribute : FactAttribute
    {
        public const string Variable = "IOVIEWER_RVT_FILE";

        public RvtFileFactAttribute()
        {
            if (string.IsNullOrEmpty(Environment.GetEnvironmentVariable(Variable)))
            {
                Skip = $"Set {Variable} to the path of a Revit 2022 file to run this test.";
            }
        }
    }
}
