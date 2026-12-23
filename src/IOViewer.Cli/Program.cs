using System.Diagnostics;
using System.Globalization;
using System.Net;
using System.Reflection;
using System.Text;
using IfcIO;
using IfcIO.Scene;
using IOCoord;
using IOScene;
using IOViewer.Exporters;
using IOViewer.Importers;
using IOViewer.Model;
using NwcIO;
using NwcIO.Model;
using NwcIO.Scene;
using PclIO;
using PclIO.Formats.E57;
using PclIO.Scene;
using RvtIO.Scene;

namespace IOViewer.Cli;

internal static class Program
{
    private const string UsageText = """
        Usage: ioviewer <input.glb|input.obj|input.json|input.ifc|input.ifczip|input.rvt|input.rfa|input.nwc|input.nwd|point-cloud> [output.html] [options]
               ioviewer --help | --version

        Generates standalone interactive 3D WebGL / HTML BIM & CAD model viewers
        from 3D models (glTF/GLB, Wavefront OBJ, JSON, IFC, Revit, Navisworks) and point clouds
        (E57, LAS/LAZ, PTG, ReCap, PLY, PCD, PTS, PTX, XYZ and more, read with PclIO). The HTML file
        has no external dependencies and works offline. JSON input is viewer JSON,
        an IOScene scene file or an IOViewer 0.1/0.2 snapshot. IFC (.ifc, .ifczip)
        is read with IfcIO, Revit (.rvt, .rfa) with RvtIO and Navisworks caches and published models (.nwc, .nwd)
        with NwcIO. Conversion diagnostics are reported as warnings or errors.

        Arguments:
          <input>            Path to input 3D model (.glb, .obj, .json, .ifc, .ifczip, .rvt, .rfa, .nwc, .nwd) or point cloud
                             (.e57, .las, .laz, .ptg, .rcs, .rcp, .ply, .pcd, .pts, .ptx, .xyz, .csv, .sbf, .fls,
                             .lgsx, .lgs, .srf, .smf, .c3db, .bin, .pnts).
          [output]           Destination path for exported file (.html, .json or .ivmesh for clustered LOD).
                             Default: <input-without-ext>.html.

        Options:
          -o, --output <file> Destination path for exported HTML, JSON or .ivmesh file.
          --add <file> --placement <x,y,z,yaw>
                             Add another model. Translation is in metres and yaw in degrees about +Z.
                             Repeat the pair for each model. Use 0,0,0,0 for an already aligned source.
          --title <title>     Page title shown in the browser tab.
          --bcf <file>        Import topics from a local BCF 2.1 archive in the scene's coordinates.
          --clash <category-a> <category-b>
                             Check two exact category names for hard clashes after placing all models.
          --clash-clearance <metres>
                             Check gaps up to this distance instead. Requires --clash.
          --wireframe         Enable wireframe display mode by default.
          --white-mode        Enable white/clay architectural rendering mode by default.
          --no-properties     Exclude element properties to reduce the file size.
          --no-grids          Exclude spatial grid lines.
          --no-timeliner      Exclude 4D TimeLiner schedule simulation.
          --bake-family-types Store the meshes of every type of a Revit family (.rfa) in the page. By default
                             the page computes a type when it is chosen, so it does not grow with the types.
          --json <file.json>  Export the document as viewer JSON.
          --serve [port]      Start local HTTP preview server and open in default browser.
          -h, --help          Show this help message and exit.
          -v, --version       Show version information and exit.

        Exit codes:
          0  Success
          1  Usage error (missing or invalid arguments)
          2  File not found
          3  Data format error, parsing failure, or an output that cannot be written
          4  Output written, but the engine adapter reported an error: elements may be missing
          5  Output written, but the --serve preview server could not start or failed
          Codes 3 and 5 take precedence over 4.
        """;

    public static int Main(string[] args)
    {
        if (args.Length == 0 || args.Contains("--help") || args.Contains("-h"))
        {
            Console.WriteLine(UsageText);
            return args.Length == 0 ? 1 : 0;
        }

        if (args.Contains("--version") || args.Contains("-v"))
        {
            var version = typeof(Program).Assembly
                .GetCustomAttribute<AssemblyInformationalVersionAttribute>()?.InformationalVersion
                ?? typeof(Program).Assembly.GetName().Version?.ToString()
                ?? "0.1.0";
            Console.WriteLine($"ioviewer {version}");
            return 0;
        }

        string? inputPath = null;
        string? outputPath = null;
        string? customTitle = null;
        string? explicitJsonPath = null;
        string? bcfPath = null;
        (string First, string Second)? clashCategories = null;
        double? clashClearance = null;
        var additional = new List<(string Path, Transform3d Placement)>();
        bool wireframe = false;
        bool whiteMode = false;
        bool includeProps = true;
        bool includeGrids = true;
        bool includeTimeLiner = true;
        bool bakeFamilyTypes = false;
        bool serve = false;
        int servePort = 8080;

        for (int i = 0; i < args.Length; i++)
        {
            var arg = args[i];
            switch (arg)
            {
                case "-o":
                case "--output":
                    if (i + 1 >= args.Length)
                    {
                        Console.Error.WriteLine("Error: Missing argument for --output.");
                        return 1;
                    }
                    outputPath = args[++i];
                    break;
                case "--title":
                    if (i + 1 >= args.Length)
                    {
                        Console.Error.WriteLine("Error: Missing argument for --title.");
                        return 1;
                    }
                    customTitle = args[++i];
                    break;
                case "--bcf":
                    if (bcfPath is not null || i + 1 >= args.Length || args[i + 1].StartsWith('-'))
                    {
                        Console.Error.WriteLine("Error: Specify one local archive with --bcf <file>.");
                        return 1;
                    }
                    bcfPath = args[++i];
                    break;
                case "--clash":
                    if (clashCategories is not null || i + 2 >= args.Length
                        || string.IsNullOrWhiteSpace(args[i + 1]) || args[i + 1].StartsWith('-')
                        || string.IsNullOrWhiteSpace(args[i + 2]) || args[i + 2].StartsWith('-'))
                    {
                        Console.Error.WriteLine("Error: Specify two category names once with --clash <category-a> <category-b>.");
                        return 1;
                    }
                    clashCategories = (args[i + 1], args[i + 2]);
                    i += 2;
                    break;
                case "--clash-clearance":
                    if (clashClearance is not null || i + 1 >= args.Length
                        || !double.TryParse(args[i + 1], NumberStyles.Float, CultureInfo.InvariantCulture, out var metres)
                        || !double.IsFinite(metres) || metres < 0)
                    {
                        Console.Error.WriteLine("Error: Specify one finite, nonnegative distance in metres with --clash-clearance.");
                        return 1;
                    }
                    clashClearance = metres;
                    i++;
                    break;
                case "--add":
                    if (i + 3 >= args.Length || args[i + 1].StartsWith('-') || args[i + 2] != "--placement"
                        || !SceneFederation.TryParsePlacement(args[i + 3], out var placement))
                    {
                        Console.Error.WriteLine("Error: Each --add <file> requires --placement <x,y,z,yaw> with four finite numbers.");
                        return 1;
                    }
                    additional.Add((args[i + 1], placement));
                    i += 3;
                    break;
                case "--wireframe":
                    wireframe = true;
                    break;
                case "--white-mode":
                    whiteMode = true;
                    break;
                case "--no-properties":
                    includeProps = false;
                    break;
                case "--no-grids":
                    includeGrids = false;
                    break;
                case "--no-timeliner":
                    includeTimeLiner = false;
                    break;
                case "--bake-family-types":
                    bakeFamilyTypes = true;
                    break;
                case "--json":
                    if (i + 1 >= args.Length)
                    {
                        Console.Error.WriteLine("Error: Missing argument for --json.");
                        return 1;
                    }
                    explicitJsonPath = args[++i];
                    break;
                case "--serve":
                    serve = true;
                    if (i + 1 < args.Length && int.TryParse(args[i + 1], out int p))
                    {
                        servePort = p;
                        i++;
                    }
                    break;
                default:
                    if (arg.StartsWith('-'))
                    {
                        Console.Error.WriteLine($"Error: Unknown option '{arg}'.");
                        return 1;
                    }
                    if (inputPath is null) inputPath = arg;
                    else if (outputPath is null) outputPath = arg;
                    else
                    {
                        Console.Error.WriteLine($"Error: Unexpected extra argument '{arg}'.");
                        return 1;
                    }
                    break;
            }
        }

        if (clashClearance is not null && clashCategories is null)
        {
            Console.Error.WriteLine("Error: --clash-clearance requires --clash <category-a> <category-b>.");
            return 1;
        }

        if (string.IsNullOrEmpty(inputPath))
        {
            Console.Error.WriteLine("Error: Input file must be specified.");
            return 1;
        }

        if (!File.Exists(inputPath))
        {
            Console.Error.WriteLine($"Error: File not found: '{inputPath}'.");
            return 2;
        }
        foreach (var source in additional)
        {
            if (File.Exists(source.Path)) continue;
            Console.Error.WriteLine($"Error: File not found: '{Printable(source.Path)}'.");
            return 2;
        }
        if (bcfPath is not null && !File.Exists(bcfPath))
        {
            Console.Error.WriteLine($"Error: File not found: '{Printable(bcfPath)}'.");
            return 2;
        }

        outputPath ??= Path.ChangeExtension(inputPath, ".html");
        // An output path that cannot be a file (empty, or blank on Windows) fails as an output that cannot be written.
        foreach (string output in string.IsNullOrEmpty(explicitJsonPath) ? [outputPath] : new[] { outputPath, explicitJsonPath })
        {
            try
            {
                Path.GetFullPath(output);
            }
            catch (Exception ex) when (ex is ArgumentException or NotSupportedException or PathTooLongException)
            {
                Console.Error.WriteLine($"Error: Failed to export '{inputPath}' to '{Printable(output)}': {Printable(ex.Message)}");
                return 3;
            }
        }
        try
        {
            if (OutputCollision(inputPath, additional.Select(source => source.Path), bcfPath, outputPath, explicitJsonPath) is { } collision)
            {
                Console.Error.WriteLine($"Error: {collision}");
                return 1;
            }
        }
        catch (IOException ex)
        {
            Console.Error.WriteLine($"Error: {Printable(ex.Message)}");
            return 1;
        }
        bool meshSource = outputPath.EndsWith(".ivmesh", StringComparison.OrdinalIgnoreCase);
        if (meshSource && serve)
        {
            Console.Error.WriteLine("Error: --serve requires an HTML export. Build the cluster package before serving an .ivmesh source.");
            return 1;
        }
        if (meshSource && File.Exists(outputPath))
        {
            Console.Error.WriteLine($"Error: Cluster source already exists: '{Printable(outputPath)}'.");
            return 3;
        }

        var sw = Stopwatch.StartNew();
        ViewerDocument doc;
        int adapterCode;
        bool hasTypes;
        string sourcePath = inputPath;
        try
        {
            doc = Load(inputPath, bakeFamilyTypes, out var diagnostics);
            adapterCode = ExitCode(diagnostics);
            hasTypes = doc.FamilyTypes is not null;
            if (additional.Count > 0)
            {
                SceneFederation.SetInputPath(doc.Scene, inputPath);
                foreach (var source in additional)
                {
                    sourcePath = source.Path;
                    var input = Load(sourcePath, bakeFamilyTypes, out diagnostics);
                    hasTypes |= input.FamilyTypes is not null;
                    SceneFederation.Append(doc, input, sourcePath, source.Placement);
                    adapterCode = Math.Max(adapterCode, ExitCode(diagnostics));
                }
            }
            if (bcfPath is not null)
            {
                sourcePath = bcfPath;
                doc.BcfTopics.AddRange(BcfReader.Read(bcfPath, doc.Scene,
                    warning => Console.Error.WriteLine($"Warning: BCF: {Printable(warning)}")));
            }
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"Error: Failed to load '{Printable(sourcePath)}': {Printable(ex.Message)}");
            return 3;
        }

        if (doc.GeometryIncomplete) Console.Error.WriteLine("Warning: Family geometry is incomplete.");
        if (FamilyMap.LeavesTypesOut(hasTypes, outputPath, explicitJsonPath, additional.Count > 0))
            Console.Error.WriteLine("Warning: Family types are not carried to this output.");

        if (clashCategories is { } categories)
        {
            int clashCode = CheckClashes(doc.Scene, categories, clashClearance);
            if (clashCode != 0) return clashCode;
        }

        if (!string.IsNullOrEmpty(customTitle))
        {
            doc.Title = customTitle;
        }

        var options = new HtmlViewerOptions
        {
            Title = doc.Title,
            InitialWireframe = wireframe,
            InitialWhiteMode = whiteMode,
            IncludeProperties = includeProps,
            IncludeGrids = includeGrids,
            IncludeTimeLiner = includeTimeLiner
        };

        // Data the exporters reject, and an output file or folder that cannot be written, end the run with code 3.
        // The output being written, named in the error: the page and the --json file can fail in one run.
        string target = outputPath;
        try
        {
            EnsureParentDirectory(outputPath);
            if (meshSource)
            {
                var (triangles, skipped) = ClusterSourceWriter.Save(doc, outputPath, options);
                Console.WriteLine($"Exported {triangles} source triangles for clustered LOD in {sw.ElapsedMilliseconds} ms.");
                if (skipped > 0) Console.Error.WriteLine($"Warning: {skipped} non-triangle meshes were skipped.");
            }
            else if (outputPath.EndsWith(".json", StringComparison.OrdinalIgnoreCase))
            {
                JsonViewerExporter.Save(doc, outputPath);
                Console.WriteLine($"Exported JSON snapshot to '{outputPath}' ({doc.Scene.Instances.Count} meshes, {doc.Scene.Elements.Count} elements) in {sw.ElapsedMilliseconds} ms.");
            }
            else
            {
                HtmlViewerExporter.Save(doc, outputPath, options);
                var fi = new FileInfo(outputPath);
                Console.WriteLine($"Exported standalone 3D HTML viewer to '{outputPath}' ({fi.Length / 1024:N0} KB, {doc.Scene.Instances.Count} meshes) in {sw.ElapsedMilliseconds} ms.");
                int undrawn = ViewerPayloadWriter.UndrawnInstances(doc.Scene);
                if (undrawn > 0)
                {
                    Console.Error.WriteLine($"Warning: {undrawn} meshes of an unknown kind are not shown; the viewer draws triangles, lines and point clouds.");
                }
            }

            if (!string.IsNullOrEmpty(explicitJsonPath))
            {
                // Writing the page can give the --json name to it: an 8.3 short name of a file or folder that the
                // page created. The page is then kept and the JSON is not written over it.
                if (PathIdentity.IsSameFile(outputPath, explicitJsonPath))
                {
                    Console.Error.WriteLine($"Error: {SameOutputs(outputPath, explicitJsonPath)}");
                    return 1;
                }
                target = explicitJsonPath;
                EnsureParentDirectory(explicitJsonPath);
                JsonViewerExporter.Save(doc, explicitJsonPath);
                Console.WriteLine($"Exported JSON snapshot to '{explicitJsonPath}'.");
            }
        }
        catch (Exception ex) when (ex is InvalidDataException or ArgumentException or IOException or UnauthorizedAccessException)
        {
            Console.Error.WriteLine($"Error: Failed to export '{inputPath}' to '{target}': {Printable(ex.Message)}");
            return 3;
        }

        if (serve && !StartServe(outputPath, servePort))
        {
            return 5;
        }

        return adapterCode;
    }

    private static ViewerDocument Load(string path, bool bakeFamilyTypes, out IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        diagnostics = [];
        string ext = Path.GetExtension(path).ToLowerInvariant();
        return ext switch
        {
            ".glb" => GlbViewerImporter.Load(path),
            ".obj" => ObjViewerImporter.Load(path),
            ".json" => JsonViewerImporter.Load(path),
            ".ifc" or ".ifczip" => FromIfc(path, out diagnostics),
            ".rvt" or ".rfa" => FromRvt(path, bakeFamilyTypes, out diagnostics),
            ".nwc" or ".nwd" => FromNwc(path, out diagnostics),
            ".e57" or ".las" or ".laz" or ".ptg" or ".rcs" or ".rcp" or ".ply" or ".pcd" or ".pts" or ".ptx"
                or ".xyz" or ".csv" or ".sbf" or ".fls" or ".lgsx" or ".lgs" or ".srf" or ".smf" or ".c3db" or ".bin" or ".pnts"
                => FromPcl(path, out diagnostics),
            _ => throw new NotSupportedException($"Unsupported input file extension: '{ext}'. Supported: .glb, .obj, .json, .ifc, .ifczip, .rvt, .rfa, .nwc, .nwd and point clouds (.e57, .las, .laz, .ptg, .rcs, .rcp, .ply, .pcd, .pts, .ptx, .xyz, .csv, .sbf, .fls, .lgsx, .lgs, .srf, .smf, .c3db, .bin, .pnts).")
        };
    }

    private static ViewerDocument FromPcl(string path, out IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        using var cloud = PclFile.Open(path);
        int step = ScanPhotographs.SubsampleStep(cloud);
        var photoDiagnostics = new List<SceneDiagnostic>();
        IReadOnlyList<ViewerPanorama>? existingPhotos = null;
        PclDocument geometryCloud = cloud;
        long? usableCount = null;
        string? samplingFallbackReason = null;
        if (step == 1 && cloud is E57Document e57 &&
            !e57.XmlContent.Contains("pinholeRepresentation", StringComparison.Ordinal) &&
            PclSceneOptions.Default.MaxPoints is long limit && cloud.TotalPointCount > limit &&
            e57.XmlContent.Contains("sphericalRepresentation", StringComparison.Ordinal))
        {
            // Use the same decoded photos for both the sampling decision and the viewer.
            existingPhotos = ScanPhotographs.ReadSphericalCandidate(e57, photoDiagnostics);
            if (existingPhotos.Count > 0)
                geometryCloud = E57StationSample.Create(e57, limit, out usableCount, out samplingFallbackReason);
        }
        bool showIntensity = cloud.Kind is PclFileKind.LeicaLgsx or PclFileKind.LeicaLgs;
        var captured = new Dictionary<int, List<byte>>();
        var colored = new HashSet<int>();
        var capturedIntensities = new Dictionary<int, List<byte>>();
        var withIntensity = new HashSet<int>();
        var sceneOptions = new PclSceneOptions
        {
            SubsampleStep = step,
            MaxDegreeOfParallelism = showIntensity && step > 1 ? Math.Min(Environment.ProcessorCount, 4) : 1,
            PointObserver = CaptureColor,
        };

        var result = ReadGeometry();
        var messages = result.Diagnostics.ToList();
        if (usableCount is long count && PclSceneOptions.Default.MaxPoints is long cap)
        {
            messages.RemoveAll(message => message.Code == "points-capped");
            if (count > cap)
                messages.Add(new SceneDiagnostic(SceneSeverity.Warning, "points-capped",
                    FormattableString.Invariant($"Sampled {cap} points across E57 scans; {count - cap} usable points are not in the scene.")));
        }
        else if (geometryCloud is E57StationSample)
        {
            messages.RemoveAll(message => message.Code == "points-capped");
            messages.Add(new SceneDiagnostic(SceneSeverity.Warning, "points-capped",
                FormattableString.Invariant($"Sampled {result.PointCount} points across E57 scans from {cloud.TotalPointCount} declared records.")));
        }
        if (samplingFallbackReason is { } reason && result.PointCount == sceneOptions.MaxPoints)
        {
            messages.Add(new SceneDiagnostic(SceneSeverity.Warning, "e57-sampling-fallback",
                $"Used the normal point limit in file order because {reason}. Later scans may be underrepresented."));
        }
        diagnostics = messages;
        var viewer = FromScene(path, result.Document, diagnostics);
        foreach (int geometry in colored) viewer.PointColors.Add(geometry, captured[geometry].ToArray());
        foreach (int geometry in withIntensity)
            viewer.PointIntensities.Add(geometry, capturedIntensities[geometry].ToArray());
        messages.RemoveAll(diagnostic => diagnostic.Code == "colours-dropped");
        int beforePhotos = messages.Count;
        if (existingPhotos == null)
            ScanPhotographs.Add(cloud, viewer, messages);
        else
        {
            foreach (var photo in existingPhotos) viewer.Panoramas.Add(photo);
            messages.AddRange(photoDiagnostics);
        }
        PrintDiagnostics(messages.Skip(beforePhotos));
        return viewer;

        PclSceneResult ReadGeometry()
        {
            if (geometryCloud is E57StationSample)
            {
                try
                {
                    var sampled = PclSceneReader.Read(geometryCloud, sceneOptions);
                    // Declared records can include invalid returns. Retry if their quotas left the scene underfilled.
                    if (sampled.PointCount == sceneOptions.MaxPoints) return sampled;
                    samplingFallbackReason = "the distributed sample did not fill the point limit";
                }
                catch (Exception ex) when (ex is IOException or InvalidDataException or NotSupportedException)
                {
                    // The capped reader may fill the scene before it reaches the unreadable data.
                    samplingFallbackReason = E57StationSample.ReadFailureReason;
                }
                usableCount = null;
                geometryCloud = cloud;
                captured.Clear();
                colored.Clear();
            }
            return PclSceneReader.Read(cloud, sceneOptions);
        }

        void CaptureColor(int geometry, PclPoint point)
        {
            if (!captured.TryGetValue(geometry, out var bytes)) captured[geometry] = bytes = [];
            var color = DisplayColor(point, showIntensity, out bool present);
            if (present) colored.Add(geometry);
            bytes.Add(color.R);
            bytes.Add(color.G);
            bytes.Add(color.B);
            if (!showIntensity) return;
            if (!capturedIntensities.TryGetValue(geometry, out var levels)) capturedIntensities[geometry] = levels = [];
            byte intensity = point.Intensity is float signal && float.IsFinite(signal)
                ? (byte)(1 + MathF.Round(254 * MathF.Sqrt(Math.Clamp(signal, 0, 1)))) : (byte)0;
            if (intensity != 0) withIntensity.Add(geometry);
            levels.Add(intensity);
        }
    }

    internal static PclColor DisplayColor(PclPoint point, bool showIntensity, out bool present)
    {
        present = true;
        if (point.Color is { } rgb) return rgb;
        if (showIntensity && point.Intensity is { } intensity && float.IsFinite(intensity))
        {
            // Gamma correction keeps differences in low scanner intensity visible.
            byte grey = (byte)MathF.Round(255 * MathF.Sqrt(Math.Clamp(intensity, 0, 1)));
            return new PclColor(grey, grey, grey);
        }

        present = false;
        return new PclColor(204, 204, 204);
    }

    private static ViewerDocument FromIfc(string path, out IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        var model = IfcModel.Open(path);
        var result = IfcSceneReader.Read(model, new IfcSceneOptions { ModelKey = Path.GetFileName(path) });
        // Read(model, options) does not receive the file path, so restore the path the string overload records.
        if (result.Document.Models.Count > 0) result.Document.Models[0].Path = path;
        // IfcIO reports partly imported B-rep geometry and partly applied Booleans separately from the conversion diagnostics.
        diagnostics = model.GeometryImportWarnings
            .Select(warning => new SceneDiagnostic(SceneSeverity.Warning, "partially-imported-geometry", warning))
            .Concat(model.BooleanImportWarnings
                .Select(warning => new SceneDiagnostic(SceneSeverity.Warning, "partially-applied-boolean", warning)))
            .Concat(result.Diagnostics)
            .ToList();
        return FromScene(path, result.Document, diagnostics);
    }

    // How a Revit file is read into a scene. One family is small, so its circles are drawn round and its page computes its
    // types itself, unless asked to store the meshes of each; a project keeps the coarse sampling that keeps it light.
    internal static RvtSceneOptions SceneOptions(string path, bool bakeFamilyTypes)
    {
        var family = string.Equals(Path.GetExtension(path), ".rfa", StringComparison.OrdinalIgnoreCase);
        return new RvtSceneOptions { FineCircularEdges = family, FamilyTypeProgram = family && !bakeFamilyTypes };
    }

    private static ViewerDocument FromRvt(string path, bool bakeFamilyTypes, out IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        var result = RvtSceneReader.Read(path, SceneOptions(path, bakeFamilyTypes));
        diagnostics = result.Diagnostics;
        var viewer = FromScene(path, result.Document, diagnostics);
        FamilyMap.Apply(viewer, result);
        return viewer;
    }

    private static ViewerDocument FromNwc(string path, out IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        var document = NwcDocument.Open(path);
        var result = NwcSceneReader.Read(document, new NwcSceneOptions { ModelKey = Path.GetFileName(path) });
        // Read(document, options) does not receive the file path, so restore the path the string overload records.
        if (result.Document.Models.Count > 0) result.Document.Models[0].Path = path;
        diagnostics = document.Diagnostics
            .Select(d => new SceneDiagnostic(
                d.Severity == NwcDiagnosticSeverity.Error ? SceneSeverity.Error : SceneSeverity.Warning,
                d.Code, d.Message))
            .Concat(result.Diagnostics)
            .ToList();
        return FromScene(path, result.Document, diagnostics);
    }

    // An error of the engine adapter means elements may be missing: the output is still written, and the exit code says so.
    internal static int ExitCode(IReadOnlyList<SceneDiagnostic> diagnostics) =>
        diagnostics.Any(d => d.Severity == SceneSeverity.Error) ? 4 : 0;

    // The engine adapters key the model by its file name, as the other importers do; the title falls back to it too.
    internal static ViewerDocument FromScene(string path, SceneDocument scene, IReadOnlyList<SceneDiagnostic> diagnostics)
    {
        if (string.IsNullOrEmpty(scene.Title)) scene.Title = Path.GetFileNameWithoutExtension(path);
        PrintDiagnostics(diagnostics);
        return new ViewerDocument(scene);
    }

    private static void PrintDiagnostics(IEnumerable<SceneDiagnostic> diagnostics)
    {
        // Information entries (such as an element that has no geometry by design) are not reported; one line per kind.
        foreach (var kind in diagnostics.Where(d => d.Severity != SceneSeverity.Info).GroupBy(d => (d.Severity, d.Code)))
        {
            int more = kind.Count() - 1;
            string label = kind.Key.Severity == SceneSeverity.Error ? "Error" : "Warning";
            Console.Error.WriteLine($"{label}: {kind.Key.Code}: {Printable(kind.First().Message)}{(more > 0 ? $" ({more} more)" : "")}");
        }
    }

    // Messages can quote names from the model file: control characters (escape sequences, line breaks) and format
    // characters (bidirectional overrides, invisible tag characters) become '?'. Runes, so characters above U+FFFF count too.
    private static int CheckClashes(SceneDocument scene, (string First, string Second) categories, double? clearance)
    {
        long[] Select(string category) => scene.Elements.Where(element => element.Category == category)
            .Select(element => element.Id).ToArray();

        var first = Select(categories.First);
        var second = Select(categories.Second);
        if (first.Length == 0 || second.Length == 0)
        {
            string missing = first.Length == 0 ? categories.First : categories.Second;
            Console.Error.WriteLine($"Error: The scene has no elements in clash category '{Printable(missing)}'.");
            return 1;
        }

        try
        {
            var test = clearance is double metres
                ? SceneClash.FindSurfaceClearances(scene, first, second, metres)
                : SceneClash.FindHardClashes(scene, first, second);
            test.Name += $" ({categories.First} / {categories.Second})";
            scene.ClashTests.Add(test);
            Console.Error.WriteLine($"Clash check found {test.Clashes.Count} element pairs.");
            return 0;
        }
        catch (InvalidDataException ex)
        {
            Console.Error.WriteLine($"Error: Failed to check clashes: {Printable(ex.Message)}");
            return 3;
        }
    }

    internal static string Printable(string text) =>
        string.Concat(text.EnumerateRunes().Select(r =>
            Rune.IsControl(r) || Rune.GetUnicodeCategory(r) == UnicodeCategory.Format ? "?" : r.ToString()));

    // Serves the page until the process is stopped; false when the server could not start or failed.
    private static bool StartServe(string htmlPath, int port)
    {
        string url = $"http://localhost:{port}/";
        Console.WriteLine($"Starting local HTTP preview server at {url}...");

        try
        {
            using var listener = new HttpListener();
            listener.Prefixes.Add(url);
            listener.Start();

            // Try opening in default browser
            try
            {
                Process.Start(new ProcessStartInfo { FileName = url, UseShellExecute = true });
            }
            catch { }

            Console.WriteLine("Press Ctrl+C to terminate preview server.");

            while (listener.IsListening)
            {
                var context = listener.GetContext();
                byte[] htmlBytes = File.ReadAllBytes(htmlPath);
                context.Response.ContentType = "text/html; charset=utf-8";
                context.Response.ContentLength64 = htmlBytes.Length;
                context.Response.OutputStream.Write(htmlBytes, 0, htmlBytes.Length);
                context.Response.OutputStream.Close();
            }
        }
        catch (Exception ex)
        {
            Console.Error.WriteLine($"HTTP Server error: {ex.Message}");
            return false;
        }
        return true;
    }

    /// <summary>
    /// Describes an output that is the same file as an input or as the other output, or returns null. Checked before
    /// anything is read or written, so a source is never replaced and one export never overwrites the other.
    /// </summary>
    internal static string? OutputCollision(string inputPath, IEnumerable<string> additionalPaths, string? bcfPath,
        string outputPath, string? jsonPath)
    {
        var inputs = new List<string> { inputPath };
        inputs.AddRange(additionalPaths);
        if (bcfPath is not null) inputs.Add(bcfPath);

        var outputs = new List<string> { outputPath };
        if (!string.IsNullOrEmpty(jsonPath)) outputs.Add(jsonPath);

        foreach (var output in outputs)
        {
            if (OperatingSystem.IsWindows())
            {
                // A new stream can modify an existing input even though the stream itself has no file ID yet.
                string leaf = Path.GetFileName(Path.GetFullPath(output));
                int colon = leaf.IndexOf(':');
                if (colon >= 0 && !leaf.AsSpan(colon).Equals("::$DATA", StringComparison.OrdinalIgnoreCase))
                    return $"Named stream outputs are not supported: '{Printable(output)}'.";
            }
            foreach (var input in inputs)
            {
                if (PathIdentity.IsSameFile(input, output))
                    return $"The output '{Printable(output)}' is the same file as the input '{Printable(input)}'.";
            }
        }

        if (outputs.Count == 2 && PathIdentity.IsSameFile(outputs[0], outputs[1]))
            return SameOutputs(outputs[0], outputs[1]);

        return null;
    }

    private static string SameOutputs(string output, string json) =>
        $"The output '{Printable(output)}' and the --json output '{Printable(json)}' are the same file.";

    private static void EnsureParentDirectory(string path)
    {
        var dir = Path.GetDirectoryName(path);
        if (!string.IsNullOrEmpty(dir))
        {
            Directory.CreateDirectory(dir);
        }
    }
}
