using System.Buffers.Binary;
using System.Text;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using Xunit;

namespace IOViewer.Tests;

public class JsonAndImportTests
{
    private static ViewerDocument SampleDocument()
    {
        var scene = TestScenes.Empty("Test Document");
        scene.Models[0].Author = "IOExtend";
        scene.Models.Add(new SceneModel { Id = 2, Key = "mep.rvt", Name = "MEP", Path = "mep.rvt" });
        scene.Mesh([new(0, 0, 0), new(1, 0, 0), new(1, 1, 0)], [0, 1, 2], Transform3d.Translate(new(5, 0, 0))).Color = new RgbaColor(255, 0, 0);
        scene.PropertySets.Add(new ScenePropertySet
        {
            Id = 1,
            Name = "Dimensions",
            Properties = [new SceneProperty { Name = "Width", Value = SceneValue.FromNumber(0.2, "m", "200 mm") }],
        });
        scene.Elements[0].PropertySetIds.Add(1);
        scene.Elements[0].SourceId = "2xQ$n5SLP5MBLyL442paFx";
        scene.Grids.Add(new SceneGridSystem { ModelId = 1, Lines = [new SceneGridLine { Name = "A", End = new(0, 10, 0) }] });
        scene.Schedules.Add(new SceneSchedule
        {
            Name = "4D",
            Tasks = [new SceneTask { Id = "T1", Name = "Build", ElementIds = [1], Children = [new SceneTask { Id = "T1.1", Name = "Sub" }] }],
        });
        scene.ClashTests.Add(new SceneClashTest { Name = "T", Clashes = [new SceneClashResult { Id = "c1", Element1Id = 1, Status = SceneClashStatus.Reviewed }] });
        return new ViewerDocument(scene)
        {
            SectionPlanes = [new ViewerSectionPlane(ViewerSectionAxis.Z, 2.5, inverted: true)],
            SectionBox = new ViewerSectionBox(new(-1, -2, -3), new(4, 5, 6), enabled: false),
            HiddenModelKeys = ["mep.rvt"],
        };
    }

    [Fact]
    public void ViewerJson_Format2_RoundTrips()
    {
        var doc = SampleDocument();

        string json = JsonViewerExporter.ExportToString(doc);
        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(json));
        var imported = JsonViewerImporter.Load(ms);

        Assert.StartsWith("{\n  \"Kind\": \"ioviewer\",\n  \"Format\": 2,\n  \"Scene\": {\n    \"Kind\": \"ioscene\",", json.ReplaceLineEndings("\n"), StringComparison.Ordinal);
        Assert.Equal(SceneJson.Write(doc.Scene), SceneJson.Write(imported.Scene));
        Assert.Equal("Test Document", imported.Title);
        var plane = Assert.Single(imported.SectionPlanes);
        Assert.Equal((ViewerSectionAxis.Z, Vector3d.UnitZ, 2.5, true, true), (plane.Axis, plane.Normal, plane.Offset, plane.Enabled, plane.Inverted));
        Assert.Equal((new Vector3d(-1, -2, -3), new Vector3d(4, 5, 6), false), (imported.SectionBox!.Min, imported.SectionBox.Max, imported.SectionBox.Enabled));
        Assert.Equal(["mep.rvt"], imported.HiddenModelKeys);
        Assert.Empty(imported.ViewpointStates);
        Assert.Contains("\"SectionBox\": {\n    \"Min\": [\n      -1,", json.ReplaceLineEndings("\n"), StringComparison.Ordinal); // vectors are arrays
    }

    [Fact]
    public void ViewerJson_RoundTripsCadTextAndSheets()
    {
        var doc = SampleDocument();
        doc.InitialSheetKey = "paper";
        doc.Sheets.Add(new ViewerSheet
        {
            Key = "paper",
            ElementIds = [1],
            PaperBounds = new BoundingBox3d(new(1, 2, 0), new(5, 6, 0)),
        });
        doc.Annotations.Add(new ViewerAnnotation
        {
            Text = "North South",
            Position = new Vector3d(2, 3, 0),
            Width = 4,
            ElementId = 1,
            SheetKey = "paper",
        });

        using var output = new MemoryStream();
        JsonViewerExporter.Export(doc, output);
        output.Position = 0;
        var restored = JsonViewerImporter.Load(output);
        var sheet = Assert.Single(restored.Sheets);
        var text = Assert.Single(restored.Annotations);

        Assert.Equal("paper", restored.InitialSheetKey);
        Assert.Equal("paper", sheet.Key);
        Assert.Equal([1L], sheet.ElementIds);
        Assert.Equal(doc.Sheets[0].PaperBounds, sheet.PaperBounds);
        Assert.Equal("North South", text.Text);
        Assert.Equal(doc.Annotations[0].Position, text.Position);
        Assert.Equal(4, text.Width);
        Assert.Equal(1, text.ElementId);
        Assert.Equal(sheet.Key, text.SheetKey);
    }

    [Fact]
    public void ViewerJson_RoundTripsOptionalViewpointState()
    {
        var doc = SampleDocument();
        doc.Scene.Viewpoints.Add(new SceneViewpoint { Id = "review", Name = "Review" });
        doc.ViewpointStates.Add("review", new ViewerViewpointState
        {
            SectionPlanes = [],
            SectionBox = new ViewerSectionBox(new(1, 2, 3), new(4, 5, 6)),
            HiddenElementIds = [1],
        });

        using var output = new MemoryStream();
        JsonViewerExporter.Export(doc, output);
        output.Position = 0;
        var restored = JsonViewerImporter.Load(output).ViewpointStates["review"];
        Assert.NotNull(restored.SectionPlanes);
        Assert.Empty(restored.SectionPlanes);
        Assert.Equal(new Vector3d(1, 2, 3), restored.SectionBox!.Min);
        Assert.Equal([1L], restored.HiddenElementIds);
        Assert.Null(restored.HiddenModelKeys);
    }

    [Fact]
    public void ViewerJson_CompactAndFile_ReadBack()
    {
        var doc = SampleDocument();
        doc.SectionBox = null;
        string compact = JsonViewerExporter.ExportToString(doc, indented: false);
        string path = Path.Combine(Path.GetTempPath(), $"ioviewer_test_{Guid.NewGuid():N}.json");
        try
        {
            JsonViewerExporter.Save(doc, path, indented: false);

            Assert.Equal(compact, File.ReadAllText(path));
            Assert.StartsWith("{\"Kind\":\"ioviewer\",\"Format\":2,", compact, StringComparison.Ordinal);
            Assert.DoesNotContain("SectionBox", compact, StringComparison.Ordinal);
            var imported = JsonViewerImporter.Load(path);
            Assert.Null(imported.SectionBox);
            Assert.Equal(SceneJson.Write(doc.Scene), SceneJson.Write(imported.Scene));
        }
        finally
        {
            if (File.Exists(path)) File.Delete(path);
        }
    }

    [Fact]
    public void ViewerJson_SaveOfDataTheSerializerRejects_LeavesAnExistingFileAsItWas()
    {
        var scene = new SceneDocument();
        scene.AddMesh("bad", [new Vector3d(double.PositiveInfinity, 0, 0), new Vector3d(1, 0, 0), new Vector3d(0, 1, 0)], [0, 1, 2], null);
        string folder = Path.Combine(Path.GetTempPath(), $"ioviewer_test_{Guid.NewGuid():N}");
        string path = Path.Combine(folder, "viewer.json");
        try
        {
            Directory.CreateDirectory(folder);
            File.WriteAllText(path, "previous");

            Assert.ThrowsAny<ArgumentException>(() => JsonViewerExporter.Save(new ViewerDocument(scene), path));

            Assert.Equal("previous", File.ReadAllText(path));
            Assert.Equal(path, Assert.Single(Directory.GetFiles(folder)));   // no other file is created
        }
        finally
        {
            if (Directory.Exists(folder)) Directory.Delete(folder, recursive: true);
        }
    }

    [Fact]
    public void ViewerJson_Save_RewritesAnExistingFileInPlace_KeepingItsPermissions()
    {
        string folder = Path.Combine(Path.GetTempPath(), $"ioviewer_test_{Guid.NewGuid():N}");
        string path = Path.Combine(folder, "viewer.json");
        try
        {
            Directory.CreateDirectory(folder);
            File.WriteAllText(path, "previous");
            string before = Restrict(path);

            JsonViewerExporter.Save(SampleDocument(), path);

            Assert.Equal(before, Permissions(path));
            Assert.StartsWith("{", File.ReadAllText(path), StringComparison.Ordinal);
        }
        finally
        {
            if (Directory.Exists(folder)) Directory.Delete(folder, recursive: true);
        }

        // Permissions a new file in the folder never gets: only the current user, not inherited from the folder (Windows);
        // 0700 (Unix: a new file is created 0666 under the umask, so it never has an execute bit).
        static string Restrict(string file)
        {
            if (OperatingSystem.IsWindows())
            {
                var security = new System.Security.AccessControl.FileSecurity();
                security.SetAccessRuleProtection(isProtected: true, preserveInheritance: false);
                security.AddAccessRule(new System.Security.AccessControl.FileSystemAccessRule(
                    System.Security.Principal.WindowsIdentity.GetCurrent().User!,
                    System.Security.AccessControl.FileSystemRights.FullControl,
                    System.Security.AccessControl.AccessControlType.Allow));
                new FileInfo(file).SetAccessControl(security);
            }
            else
            {
                File.SetUnixFileMode(file, UnixFileMode.UserRead | UnixFileMode.UserWrite | UnixFileMode.UserExecute);
            }
            return Permissions(file);
        }

        static string Permissions(string file) => OperatingSystem.IsWindows()
            ? new FileInfo(file).GetAccessControl().GetSecurityDescriptorSddlForm(System.Security.AccessControl.AccessControlSections.Access)
            : File.GetUnixFileMode(file).ToString();
    }

    [Fact]
    public void ViewerJson_Save_WritesAnyValidFileName()
    {
        string folder = Path.Combine(Path.GetTempPath(), $"ioviewer_test_{Guid.NewGuid():N}");
        // 255 characters, the longest valid name: no suffix fits on it, such as that of a temporary file beside it.
        string path = Path.Combine(folder, new string('n', 250) + ".json");
        try
        {
            Directory.CreateDirectory(folder);
            File.WriteAllText(path, "previous");

            JsonViewerExporter.Save(SampleDocument(), path);

            Assert.StartsWith("{", File.ReadAllText(path), StringComparison.Ordinal);
            Assert.Equal(path, Assert.Single(Directory.GetFiles(folder)));
        }
        finally
        {
            if (Directory.Exists(folder)) Directory.Delete(folder, recursive: true);
        }
    }

    [Theory]
    [InlineData("""{"Kind":"ioviewer","Format":3,"Scene":{"Kind":"ioscene","Format":1}}""", "IOViewer JSON format 3 is newer than this version reads")]
    [InlineData("""{"Format":2,"Kind":"ioviewer","Scene":{"Kind":"ioscene","Format":99}}""", "IOScene format 99 is not supported")]
    [InlineData("""{"Kind":"ioviewer","Scene":{"Kind":"ioscene","Format":1}}""", "Format is missing")]
    [InlineData("""{"Kind":"ioviewer","Format":1}""", "Format is 1, expected 2")]
    [InlineData("""{"Kind":"ioscene","Format":2}""", "IOScene format 2 is not supported")]
    [InlineData("""{"Kind":"other","Format":1}""", "Unknown JSON kind 'other'")]
    [InlineData("""{"Kind":7}""", "Kind is not a string")]
    [InlineData("""[1, 2]""", "the root is not an object")]
    [InlineData("""{"Kind":"ioviewer","Format":2""", "Not a readable IOViewer JSON file")]
    public void UnreadableJson_IsRejectedWithAClearMessage(string json, string message)
    {
        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(json));

        var ex = Assert.Throws<InvalidDataException>(() => JsonViewerImporter.Load(ms));
        Assert.Contains(message, ex.Message, StringComparison.Ordinal);
    }

    // Bytes that are not UTF-8 in a string, in Kind and further in, are damaged JSON like any other
    [Theory]
    [InlineData(true, "Kind is not valid UTF-8")]
    [InlineData(false, "Not a readable IOViewer JSON file")]
    public void Json_WithBytesThatAreNotUtf8InAString_IsRejectedAsDamaged(bool inKind, string message)
    {
        byte[] json = Encoding.UTF8.GetBytes(JsonViewerExporter.ExportToString(SampleDocument(), indented: false));
        string target = inKind ? "\"ioviewer\"" : "\"mep.rvt\"";
        int at = json.AsSpan().IndexOf(Encoding.UTF8.GetBytes(target));
        Assert.True(at > 0);
        json[at + 3] = 0xFF;
        using var ms = new MemoryStream(json);

        var ex = Assert.Throws<InvalidDataException>(() => JsonViewerImporter.Load(ms));
        Assert.Contains(message, ex.Message, StringComparison.Ordinal);
    }

    // A member larger than the read buffer before Kind, a BOM, and a stream that cannot seek.
    [Theory]
    [InlineData(false, false)]
    [InlineData(true, false)]
    [InlineData(false, true)]
    [InlineData(true, true)]
    public void ViewerJson_WithLongMemberBeforeKind_LoadsFromAnyStream(bool bom, bool seekable)
    {
        string json = JsonViewerExporter.ExportToString(SampleDocument(), indented: false);
        json = $$"""{"Note":"{{new string('x', 200_000)}}",{{json[1..]}}""";
        byte[] bytes = [.. bom ? (byte[])[0xEF, 0xBB, 0xBF] : [], .. Encoding.UTF8.GetBytes(json)];
        using var ms = new MemoryStream(bytes);
        using Stream input = seekable ? ms : new ForwardOnlyStream(ms);

        var doc = JsonViewerImporter.Load(input);

        Assert.Equal(SceneJson.Write(SampleDocument().Scene), SceneJson.Write(doc.Scene));
        Assert.Equal(["mep.rvt"], doc.HiddenModelKeys);
    }

    [Fact]
    public void SeekableStream_IsReadFromItsPosition()
    {
        byte[] json = Encoding.UTF8.GetBytes(JsonViewerExporter.ExportToString(SampleDocument()));
        using var ms = new MemoryStream([.. "junk"u8, .. json]) { Position = 4 };

        Assert.Equal("Test Document", JsonViewerImporter.Load(ms).Title);
    }

    private sealed class ForwardOnlyStream(Stream inner) : Stream
    {
        public override bool CanRead => true;
        public override bool CanSeek => false;
        public override bool CanWrite => false;
        public override long Length => throw new NotSupportedException();
        public override long Position { get => throw new NotSupportedException(); set => throw new NotSupportedException(); }
        public override int Read(byte[] buffer, int offset, int count) => inner.Read(buffer, offset, Math.Min(count, 1000));
        public override void Flush() { }
        public override long Seek(long offset, SeekOrigin origin) => throw new NotSupportedException();
        public override void SetLength(long value) => throw new NotSupportedException();
        public override void Write(byte[] buffer, int offset, int count) => throw new NotSupportedException();
    }

    [Fact]
    public void SceneFile_LoadsAsDocumentWithoutSectionsAndExportsToHtml()
    {
        var scene = SampleDocument().Scene;
        using var ms = new MemoryStream();
        SceneJson.Write(scene, ms);
        ms.Position = 0;

        var doc = JsonViewerImporter.Load(ms);

        Assert.Equal(SceneJson.Write(scene), SceneJson.Write(doc.Scene));
        Assert.Empty(doc.SectionPlanes);
        Assert.Null(doc.SectionBox);
        Assert.Empty(doc.HiddenModelKeys);
        var view = ViewerHtml.Export(doc);
        Assert.Equal(1, view.InstanceCount);
        Assert.Equal("2xQ$n5SLP5MBLyL442paFx", view.Meta.GetProperty("elements")[0].GetProperty("sourceId").GetString());
        Assert.Equal("200 mm", view.Props.GetProperty("1").GetProperty("Dimensions").GetProperty("Width").GetString());
        Assert.True(view.Meta.GetProperty("linkedFiles")[0].GetProperty("visible").GetBoolean());
    }

    [Fact]
    public void ObjViewerImporter_ParsesWavefrontObj()
    {
        const string objData = """
            # Wavefront OBJ test
            o TestBox
            v 0.0 0.0 0.0
            v 2.0 0.0 0.0
            v 2.0 3.0 0.0
            v 0.0 3.0 0.0
            f 1 2 3
            f 1 3 4
            """;

        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(objData));
        var doc = ObjViewerImporter.Load(ms, "OBJ Model");

        var scene = doc.Scene;
        Assert.Empty(scene.Validate());
        var model = Assert.Single(scene.Models);
        Assert.Equal(("model", "OBJ Model", "obj"), (model.Key, model.Name, model.SourceFormat));
        var instance = Assert.Single(scene.Instances);
        var mesh = Assert.Single(scene.Geometries);
        Assert.Equal(mesh.Id, instance.GeometryId);
        Assert.Equal("TestBox", instance.Name);
        Assert.Equal(new RgbaColor(180, 180, 180), instance.Color);
        Assert.Equal(4, mesh.Vertices.Count);
        Assert.Equal(6, mesh.Indices.Count);
        Assert.Equal(new Vector3d(0, 0, 0), mesh.Vertices[0]);
        Assert.Equal(new Vector3d(2, 0, 0), mesh.Vertices[1]);
        Assert.Equal(new Vector3d(2, 3, 0), mesh.Vertices[2]);
        Assert.Equal(new Vector3d(0, 3, 0), mesh.Vertices[3]);
        var element = Assert.Single(scene.Elements);
        Assert.Equal(("TestBox", "OBJ", element.Id), (element.Name, element.Category, instance.ElementId));
    }

    [Theory]
    [InlineData(false, false)]
    [InlineData(true, false)]
    [InlineData(false, true)]
    [InlineData(true, true)]
    public void ObjViewerImporter_ConcaveFacesPreserveAreaAndWinding(bool reverse, bool tilted)
    {
        // A 4 x 4 m panel with a 2 x 3 m rectangular notch.
        Vector3d[] flat = [new(0, 0, 0), new(4, 0, 0), new(4, 4, 0), new(3, 4, 0),
            new(3, 1, 0), new(1, 1, 0), new(1, 4, 0), new(0, 4, 0)];
        Vector3d u = Vector3d.UnitX, v = tilted ? new(0, 0.6, 0.8) : Vector3d.UnitY;
        Vector3d origin = tilted ? new(1_000_000, -500_000, 25) : Vector3d.Zero;
        var text = new StringBuilder("o Notched panel\n");
        foreach (var point in flat)
        {
            var world = origin + u * point.X + v * point.Y;
            text.AppendLine(FormattableString.Invariant($"v {world.X:R} {world.Y:R} {world.Z:R}"));
        }

        // Positive and negative relative corners describe opposite orientations of the same face.
        text.AppendLine(reverse ? "f -1 -2 -3 -4 -5 -6 -7 -8" : "f 1 2 3 4 5 6 7 8");
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(text.ToString()));
        var document = ObjViewerImporter.Load(stream);
        Assert.Empty(document.Scene.Validate());
        var mesh = Assert.Single(document.Scene.Geometries);
        Assert.Equal(8, mesh.Vertices.Count);
        Assert.Equal(18, mesh.Indices.Count);
        var normal = Vector3d.Cross(u, v) * (reverse ? -1 : 1);
        double area = 0;
        for (int i = 0; i < mesh.Indices.Count; i += 3)
        {
            var a = mesh.Vertices[mesh.Indices[i]];
            var b = mesh.Vertices[mesh.Indices[i + 1]];
            var c = mesh.Vertices[mesh.Indices[i + 2]];
            var cross = Vector3d.Cross(b - a, c - a);
            Assert.True(Vector3d.Dot(cross, normal) > 0);
            area += cross.Length / 2;
            var centroid = ((a + b + c) / 3) - origin;
            double x = Vector3d.Dot(centroid, u), y = Vector3d.Dot(centroid, v);
            Assert.False(x > 1 && x < 3 && y > 1);
        }
        Assert.InRange(area, 10 - 1e-8, 10 + 1e-8);
        var html = ViewerHtml.Export(document);
        Assert.Equal(1, html.InstanceCount);
        var exported = Assert.Single(html.Geometries.EnumerateArray());
        var positions = html.Positions(exported);
        var indices = html.Read(exported.GetProperty("indices"));
        Assert.Equal(18, indices.Length);
        double exportedArea = 0;
        for (int i = 0; i < indices.Length; i += 3)
            exportedArea += Vector3d.Cross(Vertex(indices[i + 1]) - Vertex(indices[i]),
                Vertex(indices[i + 2]) - Vertex(indices[i])).Length / 2;
        // The HTML positions may be quantized to 1/1024 m; allow their small area error.
        Assert.InRange(exportedArea, 10 - 0.005, 10 + 0.005);

        Vector3d Vertex(double index)
        {
            int start = checked((int)index * 3);
            return new(positions[start], positions[start + 1], positions[start + 2]);
        }
    }

    [Fact]
    public void ObjViewerImporter_RetainsMixedLineAndPointPrimitivesAndSharedElementIdentity()
    {
        const string obj = """
            o Mixed
            v 0 0 0
            v 2 0 0
            v 0 2 0
            v 5 0 0
            v 5 2 0
            v 7 2 0
            v 8 1 0
            v 9 1 0
            v 100000 100000 100000
            f 1 2 3
            l 4 5 \
              6 # third corner
            p -3 -2
            g PointsOnly
            p 8 7
            g LinesOnly
            l -6 -5
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var document = ObjViewerImporter.Load(stream);
        var scene = document.Scene;

        Assert.Empty(scene.Validate());
        Assert.Equal(["Mixed", "PointsOnly", "LinesOnly"], scene.Elements.Select(e => e.Name));
        Assert.Equal(5, scene.Geometries.Count);
        var mixed = scene.Instances.Where(i => i.ElementId == scene.Elements[0].Id).ToArray();
        Assert.Equal(3, mixed.Length);
        var triangles = scene.Geometries.Single(g => g.Id == mixed[0].GeometryId);
        var lines = scene.Geometries.Single(g => g.Id == mixed[1].GeometryId);
        var points = scene.Geometries.Single(g => g.Id == mixed[2].GeometryId);
        Assert.Equal(SceneTopology.Triangles, triangles.Topology);
        Assert.Equal(SceneTopology.Lines, lines.Topology);
        Assert.Equal(SceneTopology.Points, points.Topology);
        Assert.Equal([new Vector3d(5, 0, 0), new Vector3d(5, 2, 0), new Vector3d(7, 2, 0)], lines.Vertices);
        Assert.Equal([0, 1, 1, 2], lines.Indices);
        Assert.Equal([new Vector3d(8, 1, 0), new Vector3d(9, 1, 0)], points.Vertices);
        Assert.Equal([0, 1], points.Indices);
        Assert.Equal(new Vector3d(9, 2, 0), scene.ComputeBounds().Max);
        var lineOnly = scene.Geometries.Single(g => g.Id == Assert.Single(scene.Instances, i => i.ElementId == scene.Elements[2].Id).GeometryId);
        Assert.Equal([new Vector3d(5, 0, 0), new Vector3d(5, 2, 0)], lineOnly.Vertices);

        var html = ViewerHtml.Export(document);
        Assert.Equal(1, html.InstanceCount);
        Assert.Equal(2, html.Meta.GetProperty("lines").GetProperty("count").GetInt32());
        Assert.Equal(2, html.Meta.GetProperty("points").GetProperty("count").GetInt32());
        Assert.Equal([0d, 2d], html.Read(html.Meta.GetProperty("lines").GetProperty("element")));
        Assert.Equal([0d, 1d], html.Read(html.Meta.GetProperty("points").GetProperty("element")));
    }

    [Theory]
    [InlineData("l 1 2", SceneTopology.Lines, "lines")]
    [InlineData("p 2 1", SceneTopology.Points, "points")]
    public void ObjViewerImporter_ExportsStandaloneNonTriangleObject(string primitive, SceneTopology topology, string channel)
    {
        string obj = "v 1 2 3\nv 4 5 6\nv 10000 10000 10000\n" + primitive;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var document = ObjViewerImporter.Load(stream);
        Assert.Empty(document.Scene.Validate());
        var element = Assert.Single(document.Scene.Elements);
        Assert.Equal("DefaultMesh", element.Name);
        var geometry = Assert.Single(document.Scene.Geometries);
        Assert.Equal(topology, geometry.Topology);
        Assert.Equal([0, 1], geometry.Indices);
        Assert.Equal(new Vector3d(4, 5, 6), document.Scene.ComputeBounds().Max);
        var html = ViewerHtml.Export(document);
        Assert.Equal(0, html.InstanceCount);
        Assert.Equal(1, html.Meta.GetProperty(channel).GetProperty("count").GetInt32());
        Assert.Equal(channel, Assert.Single(html.Geometries.EnumerateArray()).GetProperty("kind").GetString());
    }

    [Fact]
    public void ObjViewerImporter_FromFile_KeysTheModelByFileName()
    {
        string path = Path.Combine(Path.GetTempPath(), $"ioviewer_test_{Guid.NewGuid():N}.obj");
        try
        {
            File.WriteAllText(path, TwoBoxesObj);
            var model = Assert.Single(ObjViewerImporter.Load(path).Scene.Models);
            Assert.Equal((Path.GetFileName(path), Path.GetFileNameWithoutExtension(path), path), (model.Key, model.Name, model.Path));
        }
        finally
        {
            if (File.Exists(path)) File.Delete(path);
        }
    }

    private const string TwoBoxesObj = """
        o Box1
        v 0 0 0
        v 1 0 0
        v 0 1 0
        f 1 2 3
        o Box2
        v 10 0 0
        v 11 0 0
        v 10 1 0
        f 4 5 6
        f -3 -2 -1
        """;

    [Fact]
    public void ObjViewerImporter_CreatesOneElementPerObject()
    {
        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(TwoBoxesObj));
        var scene = ObjViewerImporter.Load(ms).Scene;

        Assert.Empty(scene.Validate());
        Assert.Equal(["Box1", "Box2"], scene.Elements.Select(e => e.Name));
        Assert.All(scene.Elements, e => Assert.Equal("OBJ", e.Category));
        Assert.Equal(2, scene.Elements.Select(e => e.Id).Distinct().Count());
        Assert.Equal(scene.Elements.Select(e => e.Id), scene.Instances.Select(i => i.ElementId));

        // Box2 carries only its own three vertices, reindexed; negative (relative) indices resolve to the same ones.
        var box2 = Assert.Single(scene.Geometries, g => g.Id == scene.Instances[1].GeometryId);
        Assert.Equal([new Vector3d(10, 0, 0), new Vector3d(11, 0, 0), new Vector3d(10, 1, 0)], box2.Vertices);
        Assert.Equal([0, 1, 2, 0, 1, 2], box2.Indices);
    }

    [Theory]
    [InlineData("g")]
    [InlineData("g   ")]
    [InlineData("g\t")]
    [InlineData("o")]
    [InlineData("o   ")]
    [InlineData("g \\\n  ")]
    public void ObjViewerImporter_UnnamedDeclarationsKeepSeparateSelectableElements(string declaration)
    {
        string obj = $$"""
            v 0 0 0
            v 1 0 0
            v 0 1 0
            v 10 0 0
            v 11 0 0
            v 10 1 0
            vn 0 0 1
            g Named
            f 1//1 2//1 3//1
            {{declaration}}
            f -3//1 -2//1 -1//1
            l -3 -2
            p -1
            g Next
            p 1
            o
            g
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var document = ObjViewerImporter.Load(stream);
        var scene = document.Scene;

        Assert.Empty(scene.Validate());
        Assert.Equal(["Named", "DefaultMesh", "Next"], scene.Elements.Select(e => e.Name));
        var named = Assert.Single(scene.Instances, i => i.ElementId == scene.Elements[0].Id);
        Assert.Equal([Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY],
            Assert.Single(scene.Geometries, g => g.Id == named.GeometryId).Vertices);
        var unnamed = scene.Instances.Where(i => i.ElementId == scene.Elements[1].Id)
            .Select(i => scene.Geometries.Single(g => g.Id == i.GeometryId)).ToArray();
        Assert.Equal([SceneTopology.Triangles, SceneTopology.Lines, SceneTopology.Points], unnamed.Select(g => g.Topology));
        Assert.All(unnamed, g => Assert.All(g.Vertices, v => Assert.InRange(v.X, 10, 11)));
        Assert.Equal([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ], unnamed[0].Normals);

        var html = ViewerHtml.Export(document);
        Assert.Equal(2, html.InstanceCount);
        Assert.Equal([0d, 1d], html.Instances("element"));
        Assert.Equal([1d], html.Read(html.Meta.GetProperty("lines").GetProperty("element")));
        Assert.Equal([1d, 2d], html.Read(html.Meta.GetProperty("points").GetProperty("element")));
    }

    [Fact]
    public void ObjViewerImporter_TabsSeparateTokensLikeSpaces()
    {
        // OBJ separates tokens by any whitespace; a tab must not drop a vertex and shift the face indices after it.
        string withTabs = TwoBoxesObj.Replace(' ', '\t');
        Assert.Contains("v\t10\t0\t0", withTabs, StringComparison.Ordinal);

        using var spaces = new MemoryStream(Encoding.UTF8.GetBytes(TwoBoxesObj));
        using var tabs = new MemoryStream(Encoding.UTF8.GetBytes(withTabs));
        var expected = ObjViewerImporter.Load(spaces).Scene;
        var scene = ObjViewerImporter.Load(tabs).Scene;

        Assert.Empty(scene.Validate());
        Assert.Equal(["Box1", "Box2"], scene.Elements.Select(e => e.Name));
        Assert.Equal(expected.Geometries.Select(g => g.Vertices), scene.Geometries.Select(g => g.Vertices));
        Assert.Equal(expected.Geometries.Select(g => g.Indices), scene.Geometries.Select(g => g.Indices));
    }

    [Fact]
    public void ObjViewerImporter_IndentedObjectNameIsTrimmed()
    {
        const string objData = "  o  Wall 1 \nv 0 0 0\nv 1 0 0\nv 0 1 0\n\tf 1 2 3\n";

        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(objData));
        var element = Assert.Single(ObjViewerImporter.Load(ms).Scene.Elements);

        Assert.Equal("Wall 1", element.Name);
    }

    private static readonly string[] ContinuedObjLines =
    [
        "o Main \\",
        "  Panel #1",
        "v 0 0 0 # comment with \\",
        "v 2 0 0",
        "v 2 \\  ",
        "\t3 0",
        "v 0 3 0",
        "f 1 2 3 \\",
        "\t4 # 1 2 3",
        "g Second \\",
        "  Part",
        "v 10 1 0",
        "v 12 1 0",
        "v 10 3 0",
        "f -3 \\",
        "-2 \\",
        "-1",
    ];

    [Theory]
    [InlineData("\n")]
    [InlineData("\r\n")]
    public void ObjViewerImporter_ContinuedGeometryAndNamesMatchSingleLineRecords(string newline)
    {
        const string expectedObj = """
            o Main Panel #1
            v 0 0 0
            v 2 0 0
            v 2 3 0
            v 0 3 0
            f 1 2 3 4
            g Second Part
            v 10 1 0
            v 12 1 0
            v 10 3 0
            f -3 -2 -1
            """;
        string continuedObj = string.Join(newline, ContinuedObjLines);
        using var expectedStream = new MemoryStream(Encoding.UTF8.GetBytes(expectedObj));
        using var actualStream = new MemoryStream(Encoding.UTF8.GetBytes(continuedObj));
        var expected = ObjViewerImporter.Load(expectedStream);
        var actual = ObjViewerImporter.Load(actualStream);
        Assert.Empty(actual.Scene.Validate());
        Assert.Equal(["Main Panel #1", "Second Part"], actual.Scene.Elements.Select(e => e.Name));
        Assert.Equal([0, 1, 2, 0, 2, 3], actual.Scene.Geometries[0].Indices);
        Assert.Equal([0, 1, 2], actual.Scene.Geometries[1].Indices);
        Assert.Equal(expected.Scene.Geometries.Select(g => g.Vertices), actual.Scene.Geometries.Select(g => g.Vertices));
        Assert.Equal(expected.Scene.Geometries.Select(g => g.Indices), actual.Scene.Geometries.Select(g => g.Indices));
        var expectedHtml = ViewerHtml.Export(expected);
        var actualHtml = ViewerHtml.Export(actual);
        // Export timestamps are intentionally generated for each page.
        Assert.Equal(expectedHtml.Meta.EnumerateObject().Where(p => p.Name != "createdAt")
                .Select(p => (p.Name, p.Value.GetRawText())),
            actualHtml.Meta.EnumerateObject().Where(p => p.Name != "createdAt")
                .Select(p => (p.Name, p.Value.GetRawText())));
        Assert.Equal(expectedHtml.Bin, actualHtml.Bin);
    }

    [Theory]
    [InlineData("\n")]
    [InlineData("\r\n")]
    public void ObjViewerImporter_ContinuationImmediatelyAfterKeyword(string newline)
    {
        string[] lines =
        [
            "o\\",
            "  North Panel #1",
            "v\\",
            "  0 0 0",
            "v 2 0 0",
            "v 0 1 0",
            "f\\",
            "  1 2 3",
            "g\\",
            "  South Panel",
            "v 10 0 0",
            "v 12 0 0",
            "v 10 1 0",
            "f\\",
            "  -3 -2 -1 # ignored",
        ];
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(string.Join(newline, lines)));
        var scene = ObjViewerImporter.Load(stream).Scene;

        Assert.Empty(scene.Validate());
        Assert.Equal(["North Panel #1", "South Panel"], scene.Elements.Select(e => e.Name));
        Assert.Equal([new Vector3d(0, 0, 0), new Vector3d(2, 0, 0), new Vector3d(0, 1, 0)], scene.Geometries[0].Vertices);
        Assert.Equal([new Vector3d(10, 0, 0), new Vector3d(12, 0, 0), new Vector3d(10, 1, 0)], scene.Geometries[1].Vertices);
        Assert.All(scene.Geometries, g => Assert.Equal([0, 1, 2], g.Indices));
    }

    [Theory]
    [InlineData("v 1 2 \\")]
    [InlineData("f 1 2 3 \\")]
    [InlineData("o Panel \\")]
    [InlineData("v\\")]
    [InlineData("f\\")]
    [InlineData("o\\")]
    [InlineData("g\\")]
    public void ObjViewerImporter_IncompleteContinuedRecordIsReported(string record)
    {
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(record));
        Assert.Contains("unfinished continuation", Assert.Throws<InvalidDataException>(
            () => ObjViewerImporter.Load(stream)).Message, StringComparison.Ordinal);
    }

    [Fact]
    public void ObjViewerImporter_FacesBeforeAnyObjectGetDefaultElement()
    {
        const string objData = """
            v 0 0 0
            v 1 0 0
            v 0 1 0
            f 1 2 3
            """;

        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(objData));
        var doc = ObjViewerImporter.Load(ms);

        Assert.Equal("DefaultMesh", Assert.Single(doc.Scene.Elements).Name);
    }

    [Fact]
    public void ObjViewerImporter_FaceVertexNotYetRead_Throws()
    {
        const string objData = """
            o A
            v 0 0 0
            v 1 0 0
            f 1 2 3
            o B
            v 0 1 0
            """;

        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(objData));
        var ex = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(ms));
        Assert.Contains("face vertex 3 is outside the 2 vertices", ex.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("f 1 0")]
    [InlineData("f 1 5")]
    public void ObjViewerImporter_RejectsFaceRecordWithFewerThanThreeCorners(string face)
    {
        string obj = "v 0 0 0\nv 1 0 0\nv 0 1 0\nv 1 1 0\nf 1 2 3\n" + face + "\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var error = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
        Assert.Contains("face record has fewer than three corners", error.Message, StringComparison.Ordinal);
    }

    [Fact]
    public void ObjViewerImporter_AcceptsPlainPositionReference()
    {
        const string obj = "o Panel\nv 0 0 0\nv 1 0 0\nv 0 1 0\nv 1 1 0\np 4\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var point = Assert.Single(ObjViewerImporter.Load(stream).Scene.Geometries);
        Assert.Equal(new Vector3d(1, 1, 0), Assert.Single(point.Vertices));
    }

    [Theory]
    [InlineData("f 1 2 4\0")]
    [InlineData("l 1 4\0")]
    [InlineData("p 4\0")]
    public void ObjViewerImporter_RejectsTrailingNulInPositionReference(string primitive)
    {
        string obj = "o Panel\nv 0 0 0\nv 1 0 0\nv 0 1 0\nv 1 1 0\n" + primitive + "\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var error = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
        Assert.Contains("invalid vertex reference", error.Message, StringComparison.Ordinal);
    }

    [Theory]
    [InlineData("f 1/1/1 2/1/1 3\0/1/1")]
    [InlineData("l 1/1 +/1")]
    [InlineData("p /1")]
    [InlineData("p 2147483648/1")]
    [InlineData("p １/1")]
    [InlineData("p -0/1")]
    public void ObjViewerImporter_RejectsMalformedPositionBeforeSlash(string primitive)
    {
        string obj = "o Panel\nv 0 0 0\nv 1 0 0\nv 0 1 0\nvn 0 0 1\n" + primitive + "\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var error = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
        Assert.Contains("invalid vertex reference", error.Message, StringComparison.Ordinal);
    }

    [Fact]
    public void ObjViewerImporter_SignedSlashReferencesKeepPositionsNormalsAndTopologies()
    {
        const string obj = """
            v 0 0 0
            v 1 0 0
            v 0 1 0
            vt 0 0
            vn 0 0 1
            f +1/1/+1 -2//-1 003/1/1
            l +1/1 -2/1
            p -1/1 +1/1
            g InvalidNormal
            f 1//bad 2//1 3//1
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var scene = ObjViewerImporter.Load(stream).Scene;
        Assert.Empty(scene.Validate());
        Assert.Equal(4, scene.Geometries.Count);
        Assert.Equal([Vector3d.Zero, Vector3d.UnitX, Vector3d.UnitY], scene.Geometries[0].Vertices);
        Assert.Equal([Vector3d.UnitZ, Vector3d.UnitZ, Vector3d.UnitZ], scene.Geometries[0].Normals);
        Assert.Equal([Vector3d.Zero, Vector3d.UnitX], scene.Geometries[1].Vertices);
        Assert.Equal([Vector3d.UnitY, Vector3d.Zero], scene.Geometries[2].Vertices);
        Assert.Equal([0, 1, 2], scene.Geometries[3].Indices);
        Assert.Null(scene.Geometries[3].Normals);
        Assert.Equal(scene.Geometries[0].Vertices, scene.Geometries[3].Vertices);
    }

    [Theory]
    [InlineData("f 1 2 3 0 4", "face")]
    [InlineData("f 1 2 3 -5 4", "face")]
    [InlineData("f 1 2 3 bad 4", "face")]
    [InlineData("l 1 2 0 3 4", "line")]
    [InlineData("l 1 2 -5 3 4", "line")]
    [InlineData("p 1 0 4", "point")]
    [InlineData("p 1 bad 4", "point")]
    [InlineData("f 1 2 5", "face")]
    [InlineData("l 1 5", "line")]
    [InlineData("p 5", "point")]
    public void ObjViewerImporter_RejectsInvalidMandatoryVertexReferences(string primitive, string kind)
    {
        // A later vertex in the same object must not retroactively repair a forward reference.
        string obj = "o Panel\nv 0 0 0\nv 2 0 0\nv 2 2 0\nv 0 2 0\n" + primitive + "\nv 9 9 9\n";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var error = Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
        Assert.Contains("OBJ object 'Panel': " + kind, error.Message, StringComparison.Ordinal);
    }

    [Fact]
    public void ObjViewerImporter_RejectsInvalidCornerInLargeFace()
    {
        string obj = string.Concat(Enumerable.Repeat("v 0 0 0\n", 257)) + "f " +
            string.Join(" ", Enumerable.Range(1, 257)) + " 0";
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        Assert.Throws<InvalidDataException>(() => ObjViewerImporter.Load(stream));
    }

    [Fact]
    public void ObjViewerImporter_ValidRelativeReferencesAndMissingNormalsStillExport()
    {
        const string obj = """
            o Panel
            v 0 0 0
            v 2 0 0
            v 2 2 0
            v 0 2 0
            f -4//1 -3 -2 -1
            l -4 -3 -2
            p -1 -4
            v 99 99 99
            """;
        using var stream = new MemoryStream(Encoding.UTF8.GetBytes(obj));
        var document = ObjViewerImporter.Load(stream);
        Assert.Empty(document.Scene.Validate());
        Assert.Equal(3, document.Scene.Geometries.Count);
        Assert.Equal([0, 1, 2, 0, 2, 3], document.Scene.Geometries[0].Indices);
        Assert.Null(document.Scene.Geometries[0].Normals);
        Assert.Equal([0, 1, 1, 2], document.Scene.Geometries[1].Indices);
        Assert.Equal([new Vector3d(0, 2, 0), Vector3d.Zero], document.Scene.Geometries[2].Vertices);
        Assert.Equal(new Vector3d(2, 2, 0), document.Scene.ComputeBounds().Max);
        var html = ViewerHtml.Export(document);
        Assert.Equal(1, html.InstanceCount);
        Assert.Equal(1, html.Meta.GetProperty("lines").GetProperty("count").GetInt32());
        Assert.Equal(1, html.Meta.GetProperty("points").GetProperty("count").GetInt32());
    }

    [Fact]
    public void ObjImport_ExportedInstancesReferenceElements()
    {
        using var ms = new MemoryStream(Encoding.UTF8.GetBytes(TwoBoxesObj));
        var view = ViewerHtml.Export(ObjViewerImporter.Load(ms));

        var elements = view.Instances("element");
        Assert.Equal(2, elements.Length);
        Assert.All(elements, e => Assert.True(e >= 0));
        Assert.Equal(2, elements.Distinct().Count());
        Assert.Equal(2, view.Meta.GetProperty("elements").GetArrayLength());
    }

    [Fact]
    public void GlbViewerImporter_CreatesOneElementPerNode()
    {
        var doc = GlbSharedGeometryTests.Import(
            """{ "name": "Left", "mesh": 0 }, { "name": "Right", "mesh": 0, "translation": [10,0,0] }, { "mesh": 0 }""", "0, 1, 2");

        // Two named nodes share one mesh and still select separately; an unnamed node takes the mesh name.
        var scene = doc.Scene;
        Assert.Empty(scene.Validate());
        Assert.Equal(["Left", "Right", "Tri"], scene.Elements.Select(e => e.Name));
        Assert.All(scene.Elements, e => Assert.Equal("GLB", e.Category));
        Assert.Equal(3, scene.Elements.Select(e => e.Id).Distinct().Count());
        Assert.Equal(scene.Elements.Select(e => e.Id), scene.Instances.Select(i => i.ElementId));
        Assert.All(scene.Instances, i => Assert.Equal(scene.Geometries[0].Id, i.GeometryId));
        Assert.All(scene.Instances, i => Assert.Equal(new RgbaColor(200, 200, 200), i.Color)); // no glTF material
    }

    [Theory]
    // Linear 0.5 is sRGB 188 (power segment); the alpha stays linear (0.5 is 128).
    [InlineData("1, 0.5, 0, 0.5", "BLEND", null, 255, 188, 0, 128)]
    [InlineData("1, 0.5, 0, 0.5", "OPAQUE", null, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 0.5", null, null, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 0", "opaque", null, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 0", "unknown", null, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 0.4999", "MASK", null, 255, 188, 0, 0)]
    [InlineData("1, 0.5, 0, 0.49", "MASK", null, 255, 188, 0, 0)]
    [InlineData("1, 0.5, 0, 0.5", "MASK", null, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 0.75", "MASK", 0.8, 255, 188, 0, 0)]
    [InlineData("1, 0.5, 0, 0.75", "MASK", 0.75, 255, 188, 0, 255)]
    [InlineData("1, 0.5, 0, 1", "MASK", 1.1, 255, 188, 0, 0)]
    [InlineData(null, "MASK", 1.1, 200, 200, 200, 0)]
    [InlineData(null, "MASK", null, 200, 200, 200, 255)]
    [InlineData("1, 0.5, 0, 0", "BLEND", null, 255, 188, 0, 0)]
    // 0.002 is in the linear segment (12.92 * 0.002 * 255 = 6.59); values outside 0..1 are clamped.
    [InlineData("0.002, 1.5, -0.1, 1.2", "BLEND", null, 7, 255, 0, 255)]
    public void GlbViewerImporter_ParsesBinaryGltf(string? baseColorFactor, string? alphaMode, double? alphaCutoff, byte r, byte g, byte b, byte a)
    {
        // Construct minimal valid GLB in memory
        // 3 vertices: (0,0,0), (1,0,0), (0,1,0) = 36 bytes float
        // 3 indices: 0, 1, 2 (ushort) = 6 bytes + 2 pad = 8 bytes
        var posBytes = new byte[36];
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(0, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(4, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(8, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(12, 4), 1.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(16, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(20, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(24, 4), 0.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(28, 4), 1.0f);
        BinaryPrimitives.WriteSingleLittleEndian(posBytes.AsSpan(32, 4), 0.0f);

        var idxBytes = new byte[8];
        BinaryPrimitives.WriteUInt16LittleEndian(idxBytes.AsSpan(0, 2), 0);
        BinaryPrimitives.WriteUInt16LittleEndian(idxBytes.AsSpan(2, 2), 1);
        BinaryPrimitives.WriteUInt16LittleEndian(idxBytes.AsSpan(4, 2), 2);

        var binBuffer = new byte[44];
        Buffer.BlockCopy(posBytes, 0, binBuffer, 0, 36);
        Buffer.BlockCopy(idxBytes, 0, binBuffer, 36, 8);

        string pbrProperty = baseColorFactor is null ? "" : $$""", "pbrMetallicRoughness": { "baseColorFactor": [{{baseColorFactor}}] }""";
        string alphaProperties = alphaMode is null ? "" : $""", "alphaMode": "{alphaMode}" """;
        if (alphaCutoff is double cutoff)
            alphaProperties += FormattableString.Invariant($""", "alphaCutoff": {cutoff:R}""");
        string json = $$"""
        {
          "asset": { "version": "2.0" },
          "buffers": [{ "byteLength": 44 }],
          "bufferViews": [
            { "buffer": 0, "byteOffset": 0, "byteLength": 36, "target": 34962 },
            { "buffer": 0, "byteOffset": 36, "byteLength": 6, "target": 34963 }
          ],
          "accessors": [
            { "bufferView": 0, "byteOffset": 0, "componentType": 5126, "count": 3, "type": "VEC3", "max": [1,1,0], "min": [0,0,0] },
            { "bufferView": 1, "byteOffset": 0, "componentType": 5123, "count": 3, "type": "SCALAR", "max": [2], "min": [0] }
          ],
          "meshes": [
            {
              "name": "GlbTriangle",
              "primitives": [{ "attributes": { "POSITION": 0 }, "indices": 1, "material": 0 }]
            }
          ],
          "materials": [{ "name": "Orange glass"{{pbrProperty}}{{alphaProperties}} }]
        }
        """;

        byte[] jsonBytes = Encoding.UTF8.GetBytes(json);
        // Pad JSON to 4-byte boundary
        int jsonPadding = (4 - (jsonBytes.Length % 4)) % 4;
        byte[] paddedJson = new byte[jsonBytes.Length + jsonPadding];
        Buffer.BlockCopy(jsonBytes, 0, paddedJson, 0, jsonBytes.Length);
        for (int i = 0; i < jsonPadding; i++) paddedJson[jsonBytes.Length + i] = 0x20;

        uint totalLen = 12 + 8 + (uint)paddedJson.Length + 8 + (uint)binBuffer.Length;

        using var ms = new MemoryStream();
        using var bw = new BinaryWriter(ms);
        // Header
        bw.Write(0x46546C67u); // Magic
        bw.Write(2u);          // Version
        bw.Write(totalLen);    // Length

        // Chunk 0 (JSON)
        bw.Write((uint)paddedJson.Length);
        bw.Write(0x4E4F534Au); // "JSON"
        bw.Write(paddedJson);

        // Chunk 1 (BIN)
        bw.Write((uint)binBuffer.Length);
        bw.Write(0x004E4942u); // "BIN\0"
        bw.Write(binBuffer);

        bw.Flush();
        ms.Position = 0;

        var document = GlbViewerImporter.Load(ms, "Sample GLB");
        var scene = document.Scene;
        Assert.Empty(scene.Validate());
        var model = Assert.Single(scene.Models);
        Assert.Equal(("model", "Sample GLB", "glb"), (model.Key, model.Name, model.SourceFormat));
        var mesh = Assert.Single(scene.Instances);
        Assert.Equal("GlbTriangle", mesh.Name);
        var geometry = Assert.Single(scene.Geometries);
        Assert.Equal(geometry.Id, mesh.GeometryId);
        Assert.Equal(3, geometry.Vertices.Count);
        Assert.Equal(3, geometry.Indices.Count);
        Assert.Equal(new Vector3d(1, 0, 0), geometry.Vertices[1]);
        var material = Assert.Single(scene.Materials);
        Assert.Equal((material.Id, (RgbaColor?)null), (mesh.MaterialId, mesh.Color));
        // RGB through the sRGB transfer function, constant alpha interpreted by the material mode.
        Assert.Equal(new RgbaColor(r, g, b, a), material.Color);
        var view = ViewerHtml.Export(document);
        var payloadMaterial = view.Meta.GetProperty("materials")[(int)Assert.Single(view.Instances("material"))];
        Assert.Equal(a / 255.0, payloadMaterial.GetProperty("opacity").GetDouble(), 12);

        // Without a scene graph the element is named after the mesh.
        var element = Assert.Single(scene.Elements);
        Assert.Equal(("GlbTriangle", "GLB", element.Id), (element.Name, element.Category, mesh.ElementId));
    }
}
