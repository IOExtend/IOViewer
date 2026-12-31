using System.Globalization;
using System.Runtime.CompilerServices;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.Json;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Exporters;

/// <summary>
/// Builds the META, BIN and PROPS blocks of the HTML viewer (format 3) from the scene of a <see cref="ViewerDocument"/>.
/// Geometry positions are written as u16 steps on the <see cref="GeometryQuantizer"/> grid (with META <c>q</c>) when
/// they span at most 65535 steps, else as f32; normals as octahedral i16 pairs.
/// All input is validated and the binary blob is assembled by <see cref="Create"/>, before anything is written.
/// </summary>
/// <remarks>
/// A geometry that one instance places is baked into scene coordinates on the global grid, and translated twins of
/// such geometries share one written geometry; a geometry that several instances place is written once in local
/// coordinates and placed by each instance's matrix. Only triangle geometries are drawn: instances of lines, points
/// or a topology this version does not know are skipped and counted in META <c>skipped</c>. The first model of the
/// scene is the host; listed models carry a link on their elements and can be hidden independently.
/// </remarks>
internal sealed class ViewerPayloadWriter
{
    private const int FlushThreshold = 1 << 16;
    private const int MaxSectionPlanes = 6; // Matches the viewer's MAX_PLANES.
    private const long MaxSafeElementId = (1L << 53) - 1;
    private static readonly RgbaColor DefaultColor = new(200, 200, 200);
    // Revit shades a part of a family with no material grey 127, and the viewer shades a family page as Revit does.
    private static readonly RgbaColor FamilyDefaultColor = new(127, 127, 127);

    private readonly SceneDocument _scene;
    private readonly HashSet<string> _hiddenModels;
    private readonly int _firstListedModel;
    private readonly bool _geometryIncomplete;
    private readonly ViewerFamilyTypes? _familyTypes;
    private readonly bool _quantize;
    private readonly List<(int[] Instances, string? Code, string Detail)> _types = [];
    private readonly List<(int Id, int Index)> _programMaterials = []; // viewer materials of the meshes a page computes
    private readonly HtmlViewerOptions _options;
    private readonly BinaryBlobBuilder _blob;
    private readonly List<GeometryEntry> _geometries = [];
    private readonly Dictionary<int, List<int>> _geometriesByHash = [];
    private readonly Dictionary<int, List<OwnTwin>> _ownTwinsByHash = [];
    private readonly List<MaterialKey> _materials = [];
    private readonly Dictionary<MaterialKey, int> _materialIndex = [];
    private readonly Dictionary<int, SceneMaterial> _materialsById = [];
    private readonly Dictionary<int, int> _textureIndex = [];
    private readonly List<uint> _instanceGeometry = [];
    private readonly List<uint> _instanceMaterial = [];
    private readonly List<int> _instanceElement = [];
    private readonly List<float> _instanceMatrix = [];
    private readonly List<uint> _pointGeometry = [];
    private readonly List<uint> _pointMaterial = [];
    private readonly List<int> _pointElement = [];
    private readonly List<float> _pointMatrix = [];
    private readonly List<uint> _lineGeometry = [];
    private readonly List<uint> _lineMaterial = [];
    private readonly List<int> _lineElement = [];
    private readonly List<float> _lineMatrix = [];
    private readonly Dictionary<string, PreparedViewpoint> _viewpointStates = new(StringComparer.Ordinal);
    private readonly List<ViewerBcfTopic> _bcfTopics;
    private readonly Dictionary<ViewerBcfViewpoint, PreparedViewpoint> _bcfStates = [];
    private SectionState _sections;
    private BoundingBox3d _bounds;
    private Vector3d _rtcOffset;
    private int _drawable;
    private int _skipped;
    private int _writtenMeshes;
    private InstanceViews _instances;
    private InstanceViews _pointViews;
    private InstanceViews _lineViews;
    private readonly Dictionary<int, byte[]> _pointColors;
    private readonly Dictionary<int, byte[]> _pointIntensities;
    private readonly Dictionary<int, string?> _glbUniqueIds;
    private readonly List<(int Element, Vector3d Position, double Yaw, BlobView Image, BlobView? Intensity, string? Name)> _panoramas = [];
    private readonly List<PreparedAnnotation> _annotations = [];
    private readonly List<PreparedSheet> _sheets = [];
    private readonly string? _initialSheetKey;

    private ViewerPayloadWriter(ViewerDocument doc, HtmlViewerOptions options)
    {
        _scene = doc.Scene;
        _hiddenModels = [.. doc.HiddenModelKeys];
        _firstListedModel = doc.ShowHostInModelList ? 0 : 1;
        _geometryIncomplete = doc.GeometryIncomplete;
        _familyTypes = doc.FamilyTypes;
        // The grid moves a vertex by up to half a millimetre. Parts of a family meet within a fraction of that (a flange
        // bore against the ring it sits on), and the grid jitters them into stripes, so a family keeps its positions.
        _quantize = doc.FamilyTypes is null;
        _bcfTopics = doc.BcfTopics;
        _pointColors = doc.PointColors;
        _pointIntensities = doc.PointIntensities;
        _glbUniqueIds = doc.GlbUniqueIds;
        _initialSheetKey = doc.InitialSheetKey;
        _options = options;
        _blob = new BinaryBlobBuilder(options.BinaryScratch);
    }

    /// <summary>Validates the scene of <paramref name="doc"/> and lays out all geometry and instance arrays.</summary>
    /// <exception cref="InvalidDataException">The scene references missing geometry or has invalid indices.</exception>
    public static ViewerPayloadWriter Create(ViewerDocument doc, HtmlViewerOptions options)
    {
        var writer = new ViewerPayloadWriter(doc, options);
        var elementIndex = writer.Build();
        writer._sections = writer.BuildSections(doc.SectionPlanes, doc.SectionBox);
        writer.BuildViewpointStates(doc.ViewpointStates, elementIndex);
        writer.BuildAnnotations(doc.Annotations, elementIndex);
        writer.BuildSheets(doc.Sheets, elementIndex);
        foreach (var panorama in doc.Panoramas)
        {
            if (panorama is null || !elementIndex.TryGetValue(panorama.ElementId, out int element)
                || !IsFinite(panorama.Position - writer._rtcOffset) || !double.IsFinite(panorama.YawDegrees)
                || !IsPanoramaJpeg(panorama.Jpeg))
                throw new InvalidDataException("A panorama needs a scene element, finite placement and a JPEG up to 16 MiB.");
            BlobView? intensity = null;
            if (panorama.IntensityJpeg is { } image)
            {
                if (!IsPanoramaJpeg(image))
                    throw new InvalidDataException("A panorama intensity layer needs a JPEG up to 16 MiB.");
                intensity = writer._blob.Add(image.AsSpan());
            }
            writer._panoramas.Add((element, panorama.Position - writer._rtcOffset, panorama.YawDegrees,
                writer._blob.Add(panorama.Jpeg.AsSpan()), intensity, panorama.Name));
        }
        writer.ValidateMetadata();
        return writer;
    }

    private static bool IsPanoramaJpeg(byte[]? image) =>
        image is { Length: >= 4 and <= 16 * 1024 * 1024 } &&
        image[0] == 0xff && image[1] == 0xd8 && image[^2] == 0xff && image[^1] == 0xd9;

    internal static void WriteClusterReview(ViewerDocument doc, HtmlViewerOptions options, Vector3d origin, Stream output)
    {
        var writer = new ViewerPayloadWriter(doc, options) { _rtcOffset = origin };
        var elementIndex = doc.Scene.Elements.Select((element, index) => (element.Id, index))
            .ToDictionary(element => element.Id, element => element.index);
        writer._sections = writer.BuildSections(doc.SectionPlanes, doc.SectionBox);
        writer.BuildViewpointStates(doc.ViewpointStates, elementIndex);
        writer.ValidateMetadata();
        using var w = new Utf8JsonWriter(output);
        w.WriteStartObject();
        w.WriteString("title", options.Title);
        writer.WriteOptions(w);
        writer.WriteTextures(w);
        writer.WriteReview(w);
        w.WriteEndObject();
    }

    private SectionState BuildSections(List<ViewerSectionPlane>? planes, ViewerSectionBox? sectionBox)
    {
        var output = new List<(string Axis, Vector3d Normal, double Offset, bool Flipped)>();
        foreach (var plane in planes ?? [])
        {
            if (plane is not { Enabled: true }) continue;
            var (axis, normal) = plane.Axis switch
            {
                ViewerSectionAxis.X => ("x", Vector3d.UnitX),
                ViewerSectionAxis.Y => ("y", Vector3d.UnitY),
                ViewerSectionAxis.Z => ("z", Vector3d.UnitZ),
                ViewerSectionAxis.Custom => ("custom", plane.Normal),
                _ => throw new InvalidDataException($"Unknown section plane axis: {plane.Axis}."),
            };
            double scale = Math.Max(Math.Abs(normal.X), Math.Max(Math.Abs(normal.Y), Math.Abs(normal.Z)));
            if (!double.IsFinite(scale) || scale == 0)
                throw new InvalidDataException("The section plane normal must be finite and nonzero.");
            normal = new Vector3d(normal.X / scale, normal.Y / scale, normal.Z / scale).Normalized();

            // n·p = offset in scene coordinates, and p = rtcPoint + rtcOffset.
            double offset = plane.Offset - Vector3d.Dot(normal, _rtcOffset);
            if (!double.IsFinite(offset)) throw new InvalidDataException("The section plane offset must be finite in viewer coordinates.");
            output.Add((axis, normal, offset, plane.Inverted));
            if (output.Count == MaxSectionPlanes) break;
        }

        if (sectionBox is not { Enabled: true } box) return new(output, null);
        var bounds = new BoundingBox3d(box.Min - _rtcOffset, box.Max - _rtcOffset);
        if (bounds.IsEmpty || !IsFinite(bounds.Min) || !IsFinite(bounds.Max))
            throw new InvalidDataException("The section box must have finite bounds with Min at or below Max on each axis.");
        return new(output, (bounds, box.Inverted));
    }

    private void BuildViewpointStates(Dictionary<string, ViewerViewpointState>? states, Dictionary<long, int> elementIndex)
    {
        if (!_options.IncludeViewpoints || (states is not { Count: > 0 } && _bcfTopics.Count == 0)) return;

        var linkedKeys = _scene.Models.Skip(_firstListedModel).Select(model => model.Key).ToHashSet(StringComparer.Ordinal);
        foreach (var view in _scene.Viewpoints)
        {
            if (view.Id is not { } id || states is null || !states.TryGetValue(id, out var state)) continue;
            if (_viewpointStates.ContainsKey(id))
                throw new InvalidDataException($"Viewpoint state '{id}' matches more than one saved camera.");

            _viewpointStates.Add(id, PrepareViewpoint(state, id, elementIndex, linkedKeys));
        }

        foreach (string id in states?.Keys ?? Enumerable.Empty<string>())
        {
            if (!_viewpointStates.ContainsKey(id))
                throw new InvalidDataException($"Viewpoint state '{id}' has no saved camera.");
        }
        foreach (var topic in _bcfTopics)
        {
            foreach (var view in topic.Viewpoints)
            {
                var camera = view.Camera;
                if (!IsFinite(camera.Position - _rtcOffset) || !IsFinite(camera.Target - _rtcOffset)
                    || camera.Position == camera.Target || !IsFinite(camera.Up) || camera.Up == Vector3d.Zero
                    || !double.IsFinite(camera.FieldOfView) || camera.FieldOfView <= 0 || camera.FieldOfView >= Math.PI
                    || (camera.Projection == SceneProjection.Orthographic
                        && (view.OrthographicHeight is not double height || !double.IsFinite(height) || height <= 0
                            || !double.IsFinite((camera.Target - camera.Position).Length / height)))
                    || view.MissingComponents < 0 || view.AmbiguousComponents < 0)
                    throw new InvalidDataException($"BCF topic '{topic.Title}' has an invalid viewpoint.");
                _bcfStates.Add(view, PrepareViewpoint(view.State, topic.Title, elementIndex, linkedKeys));
            }
        }
    }

    private PreparedViewpoint PrepareViewpoint(ViewerViewpointState? state, string id,
        Dictionary<long, int> elementIndex, HashSet<string> linkedKeys)
    {
        if (state is null) throw new InvalidDataException($"Viewpoint '{id}' has a null state.");
        if (state.HiddenElementIds is not null && state.VisibleElementIds is not null)
            throw new InvalidDataException($"Viewpoint '{id}' specifies both hidden and visible elements.");
        SectionState? sections = state.SectionPlanes is not null || state.SectionBox is not null
            ? BuildSections(state.SectionPlanes, state.SectionBox) : null;
        int[]? Indices(List<long>? ids) => ids?.Select(elementId =>
            elementIndex.TryGetValue(elementId, out int index) ? index
                : throw new InvalidDataException($"Viewpoint '{id}' references unknown element {elementId}.")).ToArray();
        string[]? models = state.HiddenModelKeys?.ToArray();
        if (models?.Any(key => !linkedKeys.Contains(key)) == true)
            throw new InvalidDataException($"Viewpoint '{id}' references an unknown linked model or the host.");
        return new(sections, Indices(state.HiddenElementIds), Indices(state.VisibleElementIds),
            Indices(state.SelectedElementIds), models);
    }

    private static bool IsFinite(Vector3d v) => double.IsFinite(v.X) && double.IsFinite(v.Y) && double.IsFinite(v.Z);

    private void ValidateMetadata()
    {
        if (_options.IncludeViewpoints)
        {
            foreach (var view in _scene.Viewpoints)
            {
                if (!IsFinite(view.Camera.Position - _rtcOffset) || !IsFinite(view.Camera.Target - _rtcOffset))
                    throw new InvalidDataException($"Viewpoint '{view.Name}' has a non-finite camera position or target.");
            }
        }
        if (_options.IncludeGrids)
        {
            foreach (var line in _scene.Grids.SelectMany(g => g.Lines))
            {
                if (!IsFinite(line.Start - _rtcOffset) || !IsFinite(line.End - _rtcOffset))
                    throw new InvalidDataException($"Grid line '{line.Name}' has a non-finite endpoint.");
            }
            foreach (var path in _scene.Grids.SelectMany(g => g.Paths ?? []))
            {
                if (path.Points.Count < 2 || path.Points.Any(point => !IsFinite(point - _rtcOffset)))
                    throw new InvalidDataException($"Grid path '{path.Name}' needs at least two finite points.");
            }
        }
        if (_options.IncludeClashes)
        {
            foreach (var clash in _scene.ClashTests.SelectMany(test => test.Clashes))
            {
                if (!IsFinite(clash.Point - _rtcOffset) || clash.Distance is double distance && !double.IsFinite(distance))
                    throw new InvalidDataException($"Clash '{clash.Id}' has a non-finite point or distance.");
            }
        }
        if (_options.IncludeTimeLiner)
        {
            foreach (var schedule in _scene.Schedules)
            {
                var pending = new Stack<SceneTask>(schedule.Tasks);
                var visited = new HashSet<SceneTask>(ReferenceEqualityComparer.Instance);
                while (pending.TryPop(out var task))
                {
                    if (!visited.Add(task)) throw new InvalidDataException($"Task '{task.Id}' occurs more than once in schedule '{schedule.Name}'.");
                    if (!double.IsFinite(task.Progress)) throw new InvalidDataException($"Task '{task.Id}' has non-finite progress.");
                    foreach (var child in task.Children) pending.Push(child);
                }
            }
        }
    }

    /// <summary>Counts instances that use a topology the standalone viewer does not draw.</summary>
    public static int UndrawnInstances(SceneDocument scene)
    {
        var topology = new Dictionary<int, SceneTopology>();
        foreach (var geometry in scene.Geometries) topology.TryAdd(geometry.Id, geometry.Topology);
        return scene.Instances.Count(i => topology.TryGetValue(i.GeometryId, out var t)
            && t != SceneTopology.Triangles && t != SceneTopology.Points && t != SceneTopology.Lines);
    }

    private Dictionary<long, int> Build()
    {
        if (_familyTypes is not null) CheckFamilyTypes(_familyTypes);
        var geometries = new Dictionary<int, SceneGeometry>();
        foreach (var geometry in _scene.Geometries.Concat(_familyTypes?.Geometries ?? []))
        {
            if (!geometries.TryAdd(geometry.Id, geometry))
            {
                throw new InvalidDataException($"Geometry id {geometry.Id} is used by more than one geometry.");
            }
        }
        foreach (var (id, colors) in _pointColors)
        {
            if (!geometries.TryGetValue(id, out var geometry) || geometry.Topology != SceneTopology.Points
                || colors is null || colors.LongLength != 3L * geometry.Vertices.Count)
                throw new InvalidDataException($"Point geometry {id} needs exactly three color bytes per vertex.");
        }
        foreach (var (id, values) in _pointIntensities)
        {
            if (!geometries.TryGetValue(id, out var geometry) || geometry.Topology != SceneTopology.Points
                || values is null || values.Length != geometry.Vertices.Count)
                throw new InvalidDataException($"Point geometry {id} needs one intensity byte per vertex.");
        }

        // Link instances of each geometry for the bounds pass, with zero marking the end of each chain.
        // Rendering still visits instances in document order.
        var uses = new Dictionary<int, GeometryUses>();
        var previousPlacement = new int[_scene.Instances.Count];
        // Counts a use of a geometry; placement is one more than the index of a scene instance, and 0 for a type's.
        void CountUse(SceneInstance instance, int placement)
        {
            if (!geometries.ContainsKey(instance.GeometryId))
            {
                throw new InvalidDataException(
                    $"An instance of element {instance.ElementId} references geometry {instance.GeometryId}, which is not in the document.");
            }
            ref var use = ref CollectionsMarshal.GetValueRefOrAddDefault(uses, instance.GeometryId, out _);
            if (placement != 0)
            {
                previousPlacement[placement - 1] = use.LastPlacement;
                use.LastPlacement = placement;
            }
            use.Count++;
            if (instance.Transform is not { } t) return;
            if (!IsFinite(t.XAxis) || !IsFinite(t.YAxis) || !IsFinite(t.ZAxis) || !IsFinite(t.Translation))
                throw new InvalidDataException($"Instance of element {instance.ElementId} has a non-finite transform.");
            double scale = Math.Max(t.XAxis.Length, Math.Max(t.YAxis.Length, t.ZAxis.Length));
            // Grid steps in local units grow by the largest axis length of any placement.
            use.MaxScale = Math.Max(use.MaxScale, scale);
        }
        for (int i = 0; i < _scene.Instances.Count; i++) CountUse(_scene.Instances[i], i + 1);
        // A type places each mesh it shares with the scene or with an earlier type through the same written instance.
        if (_familyTypes is not null)
        {
            var inScene = _scene.Instances.Select(Key).ToHashSet();
            foreach (var instance in _familyTypes.Types.SelectMany(type => type.Instances ?? []).DistinctBy(Key).Where(i => !inScene.Contains(Key(i))))
                CountUse(instance, 0);
        }

        for (int i = 0; i < _scene.Textures.Count; i++)
        {
            var texture = _scene.Textures[i];
            if (!double.IsFinite(texture.ScaleX) || !double.IsFinite(texture.ScaleY))
                throw new InvalidDataException($"Texture {texture.Id} has a non-finite scale.");
            _textureIndex.TryAdd(texture.Id, i);
        }
        foreach (var material in _scene.Materials.Concat(_familyTypes?.Materials ?? []))
        {
            if (material.TextureId is int textureId && !_textureIndex.ContainsKey(textureId))
                throw new InvalidDataException($"Material {material.Id} references missing texture {textureId}.");
            _materialsById.TryAdd(material.Id, material);
        }
        var elementIndex = new Dictionary<long, int>();
        for (int i = 0; i < _scene.Elements.Count; i++)
        {
            long id = _scene.Elements[i].Id;
            if (!elementIndex.TryAdd(id, i)) throw new InvalidDataException($"Element id {id} is used by more than one element.");
        }

        _bounds = ValidateAndComputeBounds(geometries, uses, previousPlacement);
        _rtcOffset = _bounds.IsEmpty ? Vector3d.Zero : _bounds.Center;
        if (!IsFinite(_rtcOffset) || !_bounds.IsEmpty && (!IsFinite(_bounds.Min - _rtcOffset) || !IsFinite(_bounds.Max - _rtcOffset)))
            throw new InvalidDataException("The scene bounds are not finite in viewer coordinates.");

        var sharedOutput = new Dictionary<int, (int Index, Vector3d Origin)>();
        var placed = new Dictionary<InstanceKey, int>(); // written mesh instances by what they draw, for the family types
        long totalVertices = 0;
        bool full = false;
        void Write(SceneGeometry geometry, SceneInstance instance)
        {
            var transform = instance.Transform ?? Transform3d.Identity;
            int geometryIndex;
            Vector3d translation; // in RTC
            var use = uses[geometry.Id];
            if (use.Count > 1)
            {
                if (!sharedOutput.TryGetValue(geometry.Id, out var written))
                {
                    written = AddSharedGeometry(geometry, use.MaxScale <= 1 + 1e-6);
                    sharedOutput.Add(geometry.Id, written);
                }
                geometryIndex = written.Index;
                translation = transform.Apply(written.Origin) - _rtcOffset; // the written geometry starts at Origin
            }
            else
            {
                (geometryIndex, translation) = AddOwnGeometry(geometry, instance.Transform);
                transform = Transform3d.Identity;
            }

            if (_familyTypes is not null) placed.TryAdd(Key(instance), _instanceGeometry.Count);
            _instanceGeometry.Add((uint)geometryIndex);
            _instanceMaterial.Add((uint)MaterialIndex(instance));
            _instanceElement.Add(elementIndex.TryGetValue(instance.ElementId, out int index) ? index : -1);
            AddMatrix(transform, translation, _instanceMatrix);
        }
        foreach (var instance in _scene.Instances)
        {
            var geometry = geometries[instance.GeometryId];
            if (geometry.Topology == SceneTopology.Points)
            {
                AddPointInstance(geometry, instance, elementIndex);
                continue;
            }
            if (geometry.Topology == SceneTopology.Lines)
            {
                AddLineInstance(geometry, instance, uses[geometry.Id].Count > 1, sharedOutput, elementIndex);
                continue;
            }
            if (geometry.Topology != SceneTopology.Triangles)
            {
                _skipped++;
                continue;
            }
            _drawable++;
            // Instances are written in order while they fit; the rest are left out.
            if (full || totalVertices + geometry.Vertices.Count > _options.MaxMeshVertices)
            {
                full = true;
                continue;
            }
            totalVertices += geometry.Vertices.Count;
            Write(geometry, instance);
            _writtenMeshes++;
        }

        // The saved type is the scene. Every other type is written whole or not at all: its new meshes have to fit, and a
        // mesh the scene lost to the limit counts as new.
        for (int i = 0; i < _familyTypes?.Types.Count; i++)
        {
            var type = _familyTypes.Types[i];
            if (i == _familyTypes.SavedIndex)
            {
                _types.Add(([.. Enumerable.Range(0, _writtenMeshes)], null, ""));
                continue;
            }
            if (type.Instances is null)
            {
                _types.Add(([], type.RefusalCode, type.RefusalDetail));
                continue;
            }
            if (type.Instances.FirstOrDefault(instance => !elementIndex.ContainsKey(instance.ElementId)) is { } unknown)
                throw new InvalidDataException($"Family type '{type.Name}' places element {unknown.ElementId}, which is not in the document.");
            var meshes = type.Instances.Where(instance => geometries[instance.GeometryId].Topology == SceneTopology.Triangles).ToArray();
            var added = meshes.DistinctBy(Key).Where(instance => !placed.ContainsKey(Key(instance))).ToArray();
            long needed = added.Sum(instance => (long)geometries[instance.GeometryId].Vertices.Count);
            if (added.Length > 0 && (full || totalVertices + needed > _options.MaxMeshVertices))
            {
                _types.Add(([], "too-large", ""));
                continue;
            }
            totalVertices += needed;
            foreach (var instance in added) Write(geometries[instance.GeometryId], instance);
            _types.Add(([.. meshes.Select(instance => placed[Key(instance)]).Distinct()], null, ""));
        }

        if (_familyTypes?.Program is { } program)
        {
            if (_pointGeometry.Count > 0 || _lineGeometry.Count > 0)
                throw new InvalidDataException("A page that computes the types of a family cannot hold points or lines.");
            // 0 stands for a mesh without a material.
            foreach (int id in program.Materials.Prepend(0).Distinct())
            {
                if (id != 0 && !_materialsById.ContainsKey(id))
                    throw new InvalidDataException($"The family program names material {id}, which is not in the document.");
                _programMaterials.Add((id, MaterialIndex(new SceneInstance { MaterialId = id == 0 ? null : id })));
            }
        }

        _instances = new InstanceViews(
            _blob.Add(CollectionsMarshal.AsSpan(_instanceGeometry)),
            _blob.Add(CollectionsMarshal.AsSpan(_instanceMaterial)),
            _blob.Add(CollectionsMarshal.AsSpan(_instanceElement)),
            _blob.Add(CollectionsMarshal.AsSpan(_instanceMatrix)));
        _pointViews = new InstanceViews(
            _blob.Add(CollectionsMarshal.AsSpan(_pointGeometry)),
            _blob.Add(CollectionsMarshal.AsSpan(_pointMaterial)),
            _blob.Add(CollectionsMarshal.AsSpan(_pointElement)),
            _blob.Add(CollectionsMarshal.AsSpan(_pointMatrix)));
        _lineViews = new InstanceViews(
            _blob.Add(CollectionsMarshal.AsSpan(_lineGeometry)),
            _blob.Add(CollectionsMarshal.AsSpan(_lineMaterial)),
            _blob.Add(CollectionsMarshal.AsSpan(_lineElement)),
            _blob.Add(CollectionsMarshal.AsSpan(_lineMatrix)));
        return elementIndex;
    }

    // The saved type is the scene itself. Every other type has either meshes or a reason to have none; with a program, it
    // has no meshes: the page computes it unless it has a reason.
    private static void CheckFamilyTypes(ViewerFamilyTypes family)
    {
        var program = family.Program;
        if (family.Types is null || family.Geometries?.Contains(null!) != false || family.Materials?.Contains(null!) != false
            || family.Types.Any(type => type?.Name is null || type.Parameters?.Any(p => p?.Name is null) != false
                || type.Instances?.Contains(null!) == true)
            || program is not null && (program.Script is null || program.Data is null || program.Materials is null)
            || (uint)family.SavedIndex >= (uint)family.Types.Count)
            throw new InvalidDataException("The family types have a missing value or the saved type is out of range.");
        for (int i = 0; i < family.Types.Count; i++)
        {
            bool meshes = family.Types[i].Instances is not null, refused = family.Types[i].RefusalCode is not null;
            if (i == family.SavedIndex ? meshes || refused : program is null ? meshes == refused : meshes)
                throw new InvalidDataException(
                    $"Family type '{family.Types[i].Name}' has to be the saved type alone, or have either instances or a refusal; "
                    + "a type of a family with a program has no instances.");
        }
        if (program is null) return;
        try
        {
            using var data = JsonDocument.Parse(program.Data);
        }
        catch (JsonException error)
        {
            throw new InvalidDataException("The data of the family program is not JSON.", error);
        }
    }

    private static InstanceKey Key(SceneInstance instance) =>
        new(instance.ElementId, instance.GeometryId, instance.MaterialId, instance.Color, instance.Transform ?? Transform3d.Identity);

    // Line vertices outside the index list must not move the geometry's Float32 origin.
    private static SceneGeometry CompactLineVertices(SceneGeometry geometry)
    {
        var remap = new int[geometry.Vertices.Count];
        int count = 0;
        foreach (int index in geometry.Indices)
        {
            if (remap[index] == 0) remap[index] = ++count;
        }
        if (count == geometry.Vertices.Count) return geometry;

        var vertices = new Vector3d[count];
        for (int i = 0; i < remap.Length; i++)
        {
            if (remap[i] != 0) vertices[remap[i] - 1] = geometry.Vertices[i];
        }
        return new SceneGeometry
        {
            Id = geometry.Id,
            Topology = geometry.Topology,
            Vertices = vertices,
            Indices = geometry.Indices.Select(index => remap[index] - 1).ToArray(),
        };
    }

    // CAD vector lines (especially 1:100 paper sheets) contain sub-millimetre details that would be
    // distorted by the 1/1024 m triangle grid, so store local Float32 coordinates relative to min.
    private void AddLineInstance(
        SceneGeometry geometry,
        SceneInstance instance,
        bool shared,
        Dictionary<int, (int Index, Vector3d Origin)> sharedOutput,
        Dictionary<long, int> elementIndex)
    {
        var transform = instance.Transform ?? Transform3d.Identity;
        int geometryIndex;
        Vector3d translation;

        if (shared)
        {
            if (!sharedOutput.TryGetValue(geometry.Id, out var written))
            {
                var vertices = geometry.Vertices.ToArray();
                var indices = LineIndices(geometry);
                var bounds = BoundingBox3d.Empty;
                foreach (var v in vertices) bounds = bounds.Encapsulate(v);
                var min = bounds.IsEmpty ? Vector3d.Zero : bounds.Min;
                var local = bounds.IsEmpty ? bounds : new BoundingBox3d(Vector3d.Zero, bounds.Max - min);
                written = (AddGeometry(null, Floats(vertices, min), null, indices, null, null, local, lines: true), min);
                sharedOutput.Add(geometry.Id, written);
            }

            geometryIndex = written.Index;
            translation = transform.Apply(written.Origin) - _rtcOffset;
        }
        else
        {
            var vertices = geometry.Vertices;
            var rtc = new Vector3d[vertices.Count];
            var box = BoundingBox3d.Empty;
            for (int i = 0; i < rtc.Length; i++)
            {
                rtc[i] = transform.Apply(vertices[i]) - _rtcOffset;
                box = box.Encapsulate(rtc[i]);
            }
            var indices = LineIndices(geometry);
            var min = box.IsEmpty ? Vector3d.Zero : box.Min;
            var bounds = box.IsEmpty ? box : new BoundingBox3d(Vector3d.Zero, box.Max - min);
            geometryIndex = AddGeometry(null, Floats(rtc, min), null, indices, null, null, bounds, lines: true);
            translation = min;
            transform = Transform3d.Identity;
        }

        _lineGeometry.Add((uint)geometryIndex);
        _lineMaterial.Add((uint)MaterialIndex(instance));
        _lineElement.Add(elementIndex.TryGetValue(instance.ElementId, out int index) ? index : -1);
        AddMatrix(transform, translation, _lineMatrix);
    }

    private static int[] LineIndices(SceneGeometry geometry) =>
        geometry.Indices.Count > 0 ? GeometryLists.Resident(geometry.Indices)
            : [.. Enumerable.Range(0, geometry.Vertices.Count - geometry.Vertices.Count % 2)];

    // A point instance is baked into RTC and written as a points geometry with optional RGB;
    // the viewer draws it as a point sprite cloud, separate from the merged triangle chunks.
    private void AddPointInstance(SceneGeometry geometry, SceneInstance instance, Dictionary<long, int> elementIndex)
    {
        var transform = instance.Transform ?? Transform3d.Identity;
        var indices = geometry.Indices;
        bool indexed = indices.Count > 0;
        var rtc = new Vector3d[indexed ? indices.Count : geometry.Vertices.Count];
        var box = BoundingBox3d.Empty;
        for (int i = 0; i < rtc.Length; i++)
        {
            rtc[i] = transform.Apply(geometry.Vertices[indexed ? indices[i] : i]) - _rtcOffset;
            box = box.Encapsulate(rtc[i]);
        }

        int geometryIndex;
        Vector3d translation;
        byte[]? colors = SelectPointSamples(_pointColors.GetValueOrDefault(geometry.Id), indices, 3);
        byte[]? intensities = SelectPointSamples(_pointIntensities.GetValueOrDefault(geometry.Id), indices, 1);
        var origin = GeometryQuantizer.Snap(box.IsEmpty ? Vector3d.Zero : box.Min);
        if (GeometryQuantizer.TryQuantize(rtc, origin, out var q))
        {
            var local = box.IsEmpty ? box : new BoundingBox3d(box.Min - origin, box.Max - origin);
            geometryIndex = AddGeometry(q, null, Vector3d.Zero, Array.Empty<int>(), null, null, local,
                points: true, colors: colors, intensities: intensities);
            translation = origin;
        }
        else
        {
            var min = box.IsEmpty ? Vector3d.Zero : box.Min;
            var bounds = new BoundingBox3d(Vector3d.Zero, box.Max - min);
            geometryIndex = AddGeometry(null, Floats(rtc, min), null, Array.Empty<int>(), null, null, bounds,
                points: true, colors: colors, intensities: intensities);
            translation = min;
        }

        _pointGeometry.Add((uint)geometryIndex);
        _pointMaterial.Add((uint)MaterialIndex(instance));
        _pointElement.Add(elementIndex.TryGetValue(instance.ElementId, out int index) ? index : -1);
        AddMatrix(Transform3d.Identity, translation, _pointMatrix);
    }

    private static byte[]? SelectPointSamples(byte[]? samples, IReadOnlyList<int> indices, int stride)
    {
        if (samples is null || indices.Count == 0) return samples;

        var selected = new byte[checked(indices.Count * stride)];
        for (int i = 0; i < indices.Count; i++)
        {
            samples.AsSpan(indices[i] * stride, stride).CopyTo(selected.AsSpan(i * stride, stride));
        }
        return selected;
    }

    private struct GeometryUses
    {
        public int Count;
        public int LastPlacement;
        public double MaxScale;
    }

    private BoundingBox3d ValidateAndComputeBounds(
        Dictionary<int, SceneGeometry> geometries, Dictionary<int, GeometryUses> uses, int[] previousPlacement)
    {
        var bounds = BoundingBox3d.Empty;
        Vector3d[] vertexBuffer = [], normalBuffer = [], selectedBuffer = [];
        int[] indexBuffer = [];
        Vector2d[] uvBuffer = [];

        // Validates one geometry and, when the scene places it, adds its placements to the bounds. Both happen while the
        // reader's decoded record of the geometry is still available.
        void Check(SceneGeometry geometry, bool inScene)
        {
            var vertices = GeometryLists.Read(geometry.Vertices, ref vertexBuffer);
            var measured = vertices;
            bool selected = false; // measured holds only the vertices that the geometry draws
            if (geometry.Topology is SceneTopology.Triangles or SceneTopology.Lines or SceneTopology.Points)
            {
                var indices = GeometryLists.Read(geometry.Indices, ref indexBuffer);
                CheckIndices(indices, vertices.Length, $"Geometry {geometry.Id}");
                if (geometry.Topology == SceneTopology.Lines)
                {
                    int segmentVertices = indices.Length > 0 ? indices.Length : vertices.Length;
                    if (segmentVertices % 2 != 0) throw new InvalidDataException($"Line geometry {geometry.Id} has an odd vertex count.");
                    if (indices.Length > 0)
                    {
                        var compact = CompactLineVertices(geometry);
                        geometries[geometry.Id] = compact;
                        if (!ReferenceEquals(compact, geometry))
                        {
                            measured = GeometryLists.Resident(compact.Vertices);
                            selected = true;
                        }
                    }
                }
                else if (geometry.Topology == SceneTopology.Points && indices.Length > 0)
                {
                    if (selectedBuffer.Length < indices.Length) selectedBuffer = new Vector3d[indices.Length];
                    for (int i = 0; i < indices.Length; i++) selectedBuffer[i] = vertices[indices[i]];
                    measured = selectedBuffer.AsSpan(0, indices.Length);
                    selected = true;
                }
            }

            int placement = inScene && measured.Length > 0 ? uses.GetValueOrDefault(geometry.Id).LastPlacement : 0;
            Transform3d? previous = placement == 0 ? null : _scene.Instances[placement - 1].Transform ?? Transform3d.Identity;
            var projected = previous is { } first ? ProjectBounds(measured, first) : BoundingBox3d.Empty;
            // Every measured component contributes to the projection. Non-finite inputs propagate through the extrema, and
            // finite inputs can overflow, so check the original vertices only when needed: always when the projection
            // leaves some of them out.
            bool projectionFinite = previous is not null && IsFinite(projected.Min) && IsFinite(projected.Max);
            if (((selected || !projectionFinite) && !AllFinite(vertices))
                || geometry.Normals is { } normals && !AllFinite(GeometryLists.Read(normals, ref normalBuffer))
                || geometry.UVs is { } uvs && !AllFinite(GeometryLists.Read(uvs, ref uvBuffer)))
                throw new InvalidDataException($"Geometry {geometry.Id} has a non-finite vertex, normal or UV coordinate.");

            for (; placement != 0; placement = previousPlacement[placement - 1])
            {
                var transform = _scene.Instances[placement - 1].Transform ?? Transform3d.Identity;
                if (previous is not { } last || !SameAxes(last, transform))
                {
                    previous = transform;
                    projected = ProjectBounds(measured, transform);
                }
                // Translation is applied last and is monotone on each axis, so it commutes with taking extrema.
                bounds = bounds.Encapsulate(new BoundingBox3d(projected.Min + transform.Translation, projected.Max + transform.Translation));
            }
        }

        foreach (var geometry in _scene.Geometries) Check(geometry, inScene: true);
        // The meshes of the other family types are placed by their types, not by the scene.
        foreach (var geometry in _familyTypes?.Geometries ?? []) Check(geometry, inScene: false);
        return bounds;
    }

    private static bool AllFinite(ReadOnlySpan<Vector3d> values)
    {
        foreach (var value in values)
            if (!IsFinite(value)) return false;
        return true;
    }

    private static bool AllFinite(ReadOnlySpan<Vector2d> values)
    {
        foreach (var value in values)
            if (!double.IsFinite(value.X) || !double.IsFinite(value.Y)) return false;
        return true;
    }

    internal static BoundingBox3d ProjectBounds(ReadOnlySpan<Vector3d> vertices, Transform3d t)
    {
        double minX = double.PositiveInfinity, minY = double.PositiveInfinity, minZ = double.PositiveInfinity;
        double maxX = double.NegativeInfinity, maxY = double.NegativeInfinity, maxZ = double.NegativeInfinity;
        foreach (var vertex in vertices)
        {
            // Keep the order of operations in Transform3d.Apply, including the signs of zero.
            var p = t.XAxis * vertex.X + t.YAxis * vertex.Y + t.ZAxis * vertex.Z;
            minX = Math.Min(minX, p.X); minY = Math.Min(minY, p.Y); minZ = Math.Min(minZ, p.Z);
            maxX = Math.Max(maxX, p.X); maxY = Math.Max(maxY, p.Y); maxZ = Math.Max(maxZ, p.Z);
        }
        return new BoundingBox3d(new(minX, minY, minZ), new(maxX, maxY, maxZ));
    }

    internal static bool SameAxes(Transform3d a, Transform3d b) =>
        SameBits(a.XAxis, b.XAxis) && SameBits(a.YAxis, b.YAxis) && SameBits(a.ZAxis, b.ZAxis);

    private static bool SameBits(Vector3d a, Vector3d b) =>
        BitConverter.DoubleToInt64Bits(a.X) == BitConverter.DoubleToInt64Bits(b.X)
        && BitConverter.DoubleToInt64Bits(a.Y) == BitConverter.DoubleToInt64Bits(b.Y)
        && BitConverter.DoubleToInt64Bits(a.Z) == BitConverter.DoubleToInt64Bits(b.Z);

    private static void CheckIndices(ReadOnlySpan<int> indices, int vertexCount, string owner)
    {
        for (int i = 0; i < indices.Length; i++)
        {
            int index = indices[i];
            if ((uint)index >= (uint)vertexCount)
            {
                throw new InvalidDataException(
                    $"{owner}: index {index} at position {i} is outside the {vertexCount} vertices.");
            }
        }
    }

    // Written relative to Origin = Snap(local minimum), which each instance's double translation absorbs: quantized
    // (with q.o = 0) when it fits and no instance scales it up (which would scale the Step/2 error with it), else f32.
    // Geometry in world coordinates thus never reaches f32 or the viewer's GPU decode as large numbers.
    private (int Index, Vector3d Origin) AddSharedGeometry(SceneGeometry geometry, bool quantize)
    {
        var vertices = GeometryLists.Resident(geometry.Vertices);
        var indices = TriangleIndices(geometry);
        var normals = geometry.Normals is { } n && n.Count == vertices.Length ? GeometryQuantizer.OctEncode(GeometryLists.Resident(n)) : null;
        var uvs = Uvs(geometry.UVs, vertices.Length);
        var bounds = BoundingBox3d.Empty;
        foreach (var v in vertices) bounds = bounds.Encapsulate(v);
        BoundingBox3d Local(Vector3d origin) => bounds.IsEmpty ? bounds : new BoundingBox3d(bounds.Min - origin, bounds.Max - origin);
        var min = bounds.IsEmpty ? Vector3d.Zero : bounds.Min;
        var origin = GeometryQuantizer.Snap(min);
        if (quantize && _quantize && GeometryQuantizer.TryQuantize(vertices, origin, out var q))
        {
            return (AddGeometry(q, null, Vector3d.Zero, indices, normals, uvs, Local(origin)), origin);
        }
        return (AddGeometry(null, Floats(vertices, origin), null, indices, normals, uvs, Local(origin)), origin);
    }

    // Empty indices mean non-indexed: every three vertices are a triangle.
    private static int[] TriangleIndices(SceneGeometry geometry) =>
        geometry.Indices.Count > 0 ? GeometryLists.Resident(geometry.Indices)
            : [.. Enumerable.Range(0, geometry.Vertices.Count - geometry.Vertices.Count % 3)];

    // Returns the geometry of a geometry placed by one instance (an "own mesh") and the instance translation (RTC).
    // A translated twin of an earlier own mesh (format 2's dedupe: equal float32 positions relative to the exact minimum
    // corner, equal indices, normals and UVs) reuses that geometry with an exact, unsnapped translation; its vertices
    // are then within Step/2 plus float32 rounding of the truth, but no longer bit-identical to coinciding vertices of
    // other meshes. Otherwise the mesh gets its own geometry: quantized, the translation is the snapped minimum corner,
    // a point of the global RTC grid, and q has origin 0, so vertices that coincide in the world decode to the same
    // grid point in every mesh; over 64 m, the vertices are f32 relative to the exact minimum corner, as in format 2.
    private (int Index, Vector3d Translation) AddOwnGeometry(SceneGeometry mesh, Transform3d? transform)
    {
        var shape = Bake(mesh, transform);
        var hasher = new HashCode();
        hasher.AddBytes(Bytes(shape.Relative));
        foreach (int index in shape.Indices) hasher.Add(index);
        hasher.AddBytes(Bytes(shape.Normals));
        hasher.AddBytes(Bytes(shape.Uvs));
        int hash = hasher.ToHashCode();
        if (!_ownTwinsByHash.TryGetValue(hash, out var twins))
        {
            twins = [];
            _ownTwinsByHash.Add(hash, twins);
        }
        foreach (var twin in twins)
        {
            var other = Bake(twin.Mesh, twin.Transform); // rebaked on a hash match instead of keeping every mesh's floats in memory
            if (SameBytes(shape.Relative, other.Relative) && shape.Indices.AsSpan().SequenceEqual(other.Indices)
                && SameBytes(shape.Normals, other.Normals) && SameBytes(shape.Uvs, other.Uvs))
            {
                return (twin.Geometry, twin.Translation + (shape.Min - other.Min));
            }
        }

        int geometry;
        Vector3d translation;
        var box = shape.Box;
        var origin = GeometryQuantizer.Snap(shape.Min);
        if (_quantize && GeometryQuantizer.TryQuantize(shape.Rtc, origin, out var q))
        {
            var local = box.IsEmpty ? box : new BoundingBox3d(box.Min - origin, box.Max - origin);
            (geometry, translation) = (AddGeometry(q, null, Vector3d.Zero, shape.Indices, shape.Normals, shape.Uvs, local), origin);
        }
        else
        {
            var bounds = new BoundingBox3d(Vector3d.Zero, box.Max - shape.Min); // not empty: no vertices always quantize
            (geometry, translation) = (AddGeometry(null, shape.Relative, null, shape.Indices, shape.Normals, shape.Uvs, bounds), shape.Min);
        }
        twins.Add(new OwnTwin(mesh, transform, geometry, translation));
        return (geometry, translation);
    }

    // Bakes the instance transform into the vertices (in RTC), normals and, for a mirroring transform, the winding.
    private OwnShape Bake(SceneGeometry mesh, Transform3d? placement)
    {
        var transform = placement ?? Transform3d.Identity;
        var vertices = GeometryLists.Resident(mesh.Vertices);
        var rtc = new Vector3d[vertices.Length];
        var box = BoundingBox3d.Empty;
        for (int vertexIndex = 0; vertexIndex < vertices.Length; vertexIndex++)
        {
            var point = transform.Apply(vertices[vertexIndex]) - _rtcOffset;
            rtc[vertexIndex] = point;
            box = box.Encapsulate(point);
        }
        var min = box.IsEmpty ? Vector3d.Zero : box.Min;

        short[]? normals = null;
        if (mesh.Normals is { } n && n.Count == vertices.Length)
        {
            normals = GeometryQuantizer.OctEncode(GeometryLists.Resident(n), placement);
        }

        // A mirroring transform (det < 0, as in TransformNormal) turns the triangles inside out unless their winding is
        // reversed too; the viewer only does that for shared geometry, from the instance matrix.
        var indices = TriangleIndices(mesh);
        if (Vector3d.Dot(transform.XAxis, Vector3d.Cross(transform.YAxis, transform.ZAxis)) < 0)
        {
            int[] flipped = [.. indices];
            for (int i = 0; i + 2 < flipped.Length; i += 3) (flipped[i + 1], flipped[i + 2]) = (flipped[i + 2], flipped[i + 1]);
            indices = flipped;
        }
        return new OwnShape(rtc, box, min, Floats(rtc, min), indices, normals, Uvs(mesh.UVs, vertices.Length));
    }

    private static float[]? Uvs(IReadOnlyList<Vector2d>? uvs, int vertexCount)
    {
        if (uvs is null || uvs.Count != vertexCount) return null;
        var values = GeometryLists.Resident(uvs);
        var result = new float[values.Length * 2];
        int i = 0;
        foreach (var uv in values)
        {
            result[i++] = (float)uv.X;
            result[i++] = (float)uv.Y;
        }
        return result;
    }

    private static float[] Floats(Vector3d[] vertices, Vector3d offset)
    {
        var result = new float[vertices.Length * 3];
        for (int i = 0; i < vertices.Length; i++)
        {
            result[i * 3] = (float)(vertices[i].X - offset.X);
            result[i * 3 + 1] = (float)(vertices[i].Y - offset.Y);
            result[i * 3 + 2] = (float)(vertices[i].Z - offset.Z);
        }
        return result;
    }

    // Returns the index of an identical geometry written before (same bytes and origin), or writes this one. Positions
    // are either grid steps q from origin, or f32 positions (origin null).
    private int AddGeometry(ushort[]? q, float[]? positions, Vector3d? origin, int[] indices, short[]? normals, float[]? uvs,
        BoundingBox3d bounds, bool points = false, bool lines = false, byte[]? colors = null, byte[]? intensities = null)
    {
        int vertexCount = (q?.Length ?? positions!.Length) / 3;
        ushort[]? indices16 = null;
        uint[]? indices32 = null;
        if (vertexCount <= ushort.MaxValue)
        {
            indices16 = new ushort[indices.Length];
            int i = 0;
            foreach (int index in indices) indices16[i++] = (ushort)index;
        }
        else
        {
            indices32 = new uint[indices.Length];
            int i = 0;
            foreach (int index in indices) indices32[i++] = (uint)index;
        }

        var hasher = new HashCode();
        hasher.Add(origin);
        hasher.Add(points);
        hasher.Add(lines);
        hasher.AddBytes(Bytes(q));
        hasher.AddBytes(Bytes(positions));
        hasher.AddBytes(Bytes(indices16));
        hasher.AddBytes(Bytes(indices32));
        hasher.Add(normals is null);
        hasher.AddBytes(Bytes(normals));
        hasher.Add(uvs is null);
        hasher.AddBytes(Bytes(uvs));
        hasher.Add(colors is null);
        hasher.AddBytes(Bytes(colors));
        hasher.Add(intensities is null);
        hasher.AddBytes(Bytes(intensities));
        int hash = hasher.ToHashCode();

        if (!_geometriesByHash.TryGetValue(hash, out var candidates))
        {
            candidates = [];
            _geometriesByHash.Add(hash, candidates);
        }
        foreach (int candidate in candidates)
        {
            var entry = _geometries[candidate];
            if (entry.Points == points
                && entry.Lines == lines
                && entry.Origin == origin
                && (q is not null ? Same(q, entry.Positions) : Same(positions, entry.Positions))
                && (indices16 is not null ? Same(indices16, entry.Indices) : Same(indices32, entry.Indices))
                && Same(normals, entry.Normals)
                && Same(uvs, entry.Uvs)
                && Same(colors, entry.Colors)
                && Same(intensities, entry.Intensities))
            {
                return candidate;
            }
        }

        var written = new GeometryEntry(
            q is not null ? _blob.Add(q) : _blob.Add(positions),
            origin,
            indices16 is not null ? _blob.Add(indices16) : _blob.Add(indices32),
            normals is null ? null : _blob.Add(normals),
            uvs is null ? null : _blob.Add(uvs),
            bounds,
            points,
            lines,
            colors is null ? null : _blob.Add(colors.AsSpan()),
            intensities is null ? null : _blob.Add(intensities.AsSpan()));
        _geometries.Add(written);
        candidates.Add(_geometries.Count - 1);
        return _geometries.Count - 1;
    }

    private static bool SameBytes<T>(T[]? a, T[]? b) where T : struct =>
        a is null ? b is null : b is not null && Bytes(a).SequenceEqual(Bytes(b));

    private bool Same<T>(T[]? values, BlobView? view) where T : struct =>
        values is null ? view is null : view is { } v && _blob.Matches(v, Bytes(values));

    private static ReadOnlySpan<byte> Bytes<T>(T[]? values) where T : struct
    {
        if (values is null) return default;

        // Hashing needs a byte span before the geometry can be deduplicated and appended.
        BinaryBlobBuilder.CheckByteCount((long)values.Length * Unsafe.SizeOf<T>(), int.MaxValue);
        return MemoryMarshal.AsBytes(values.AsSpan());
    }

    // The instance colour overrides the material colour; the alpha of the colour drawn is the only opacity, and the
    // texture is the material's.
    private int MaterialIndex(SceneInstance instance)
    {
        var material = instance.MaterialId is int id ? _materialsById.GetValueOrDefault(id) : null;
        var c = instance.Color ?? material?.Color ?? (_familyTypes is null ? DefaultColor : FamilyDefaultColor);
        int? texture = material?.TextureId is int t && _textureIndex.TryGetValue(t, out int i) ? i : null;
        var key = new MaterialKey(c.R, c.G, c.B, c.Af, texture);

        if (!_materialIndex.TryGetValue(key, out int index))
        {
            index = _materials.Count;
            _materials.Add(key);
            _materialIndex.Add(key, index);
        }
        return index;
    }

    // Matrix4.elements[0,1,2,4,5,6,8,9,10,12,13,14]: the three axes of t, then the translation, already in RTC.
    private static void AddMatrix(Transform3d t, Vector3d translation, List<float> target)
    {
        foreach (var axis in (ReadOnlySpan<Vector3d>)[t.XAxis, t.YAxis, t.ZAxis, translation])
        {
            target.Add((float)axis.X);
            target.Add((float)axis.Y);
            target.Add((float)axis.Z);
        }
    }

    public void WriteBin(Stream output) => _blob.WriteBase64(output);

    public void WriteProps(Stream output)
    {
        using var w = new Utf8JsonWriter(output);
        w.WriteStartObject();
        if (_options.IncludeProperties)
        {
            var properties = new ViewerProperties(_scene);
            foreach (var el in _scene.Elements)
            {
                if (el.PropertySetIds.Count == 0) continue;
                w.WritePropertyName(el.Id.ToString(CultureInfo.InvariantCulture));
                properties.Write(w, el);
                FlushIfLarge(w);
            }
        }
        w.WriteEndObject();
    }

    public void WriteMeta(Stream output)
    {
        using var w = new Utf8JsonWriter(output);
        w.WriteStartObject();
        w.WriteNumber("format", _pointGeometry.Count > 0 ? 4 : 3);
        w.WriteString("title", _options.Title);
        var host = _scene.Models.Count > 0 ? _scene.Models[0] : null;
        w.WriteString("author", host?.Author ?? "IOViewer");
        w.WriteString("createdAt", host?.CreatedAt ?? DateTimeOffset.UtcNow.ToString("O", CultureInfo.InvariantCulture));
        if (_scene.Models.Count == 1 && host?.SourceFormat == "glb" && _scene.Elements.Any(el => el.SourceId is not null))
        {
            w.WriteBoolean("elementCsv", true);
            if (_glbUniqueIds.Count > 0)
            {
                w.WriteStartObject("glbUniqueIds");
                foreach (var (elementId, uniqueId) in _glbUniqueIds)
                {
                    w.WriteString(elementId.ToString(CultureInfo.InvariantCulture), uniqueId);
                    FlushIfLarge(w);
                }
                w.WriteEndObject();
            }
        }
        WriteVector(w, "rtcOffset", _rtcOffset);
        WriteBox(w, "bbox", _bounds, _rtcOffset);

        WriteOptions(w);

        if (_writtenMeshes < _drawable)
        {
            w.WriteStartObject("truncated");
            w.WriteNumber("meshes", _writtenMeshes);
            w.WriteNumber("totalMeshes", _drawable);
            w.WriteEndObject();
        }
        else
        {
            w.WriteNull("truncated");
        }

        if (_geometryIncomplete) w.WriteBoolean("incomplete", true);

        if (_skipped > 0)
        {
            w.WriteStartObject("skipped");
            w.WriteNumber("instances", _skipped);
            w.WriteEndObject();
        }

        w.WriteStartArray("materials");
        foreach (var m in _materials)
        {
            w.WriteStartObject();
            w.WriteStartArray("color");
            w.WriteNumberValue(m.R / 255.0);
            w.WriteNumberValue(m.G / 255.0);
            w.WriteNumberValue(m.B / 255.0);
            w.WriteEndArray();
            w.WriteNumber("opacity", m.Opacity);
            if (m.Texture is int texture) w.WriteNumber("texture", texture);
            else w.WriteNull("texture");
            w.WriteEndObject();
        }
        w.WriteEndArray();

        WriteTextures(w);

        w.WriteStartArray("geometries");
        foreach (var g in _geometries)
        {
            w.WriteStartObject();
            w.WritePropertyName("positions");
            g.Positions.WriteTo(w);
            if (g.Origin is { } origin)
            {
                w.WriteStartObject("q");
                WriteVector(w, "o", origin);
                w.WriteNumber("s", GeometryQuantizer.Step);
                w.WriteEndObject();
            }
            w.WritePropertyName("indices");
            g.Indices.WriteTo(w);
            if (g.Points) w.WriteString("kind", "points");
            else if (g.Lines) w.WriteString("kind", "lines");
            WriteView(w, "normals", g.Normals);
            WriteView(w, "uvs", g.Uvs);
            WriteView(w, "colors", g.Colors);
            WriteView(w, "intensities", g.Intensities);
            WriteBox(w, "bbox", g.Bounds, Vector3d.Zero);
            w.WriteEndObject();
            FlushIfLarge(w);
        }
        w.WriteEndArray();

        w.WriteStartObject("instances");
        w.WriteNumber("count", _instanceGeometry.Count);
        w.WritePropertyName("geometry");
        _instances.Geometry.WriteTo(w);
        w.WritePropertyName("material");
        _instances.Material.WriteTo(w);
        w.WritePropertyName("element");
        _instances.Element.WriteTo(w);
        w.WritePropertyName("matrix");
        _instances.Matrix.WriteTo(w);
        w.WriteEndObject();

        if (_pointGeometry.Count > 0)
        {
            w.WriteStartObject("points");
            w.WriteNumber("count", _pointGeometry.Count);
            w.WritePropertyName("geometry");
            _pointViews.Geometry.WriteTo(w);
            w.WritePropertyName("material");
            _pointViews.Material.WriteTo(w);
            w.WritePropertyName("element");
            _pointViews.Element.WriteTo(w);
            w.WritePropertyName("matrix");
            _pointViews.Matrix.WriteTo(w);
            w.WriteEndObject();
        }

        if (_lineGeometry.Count > 0)
        {
            w.WriteStartObject("lines");
            w.WriteNumber("count", _lineGeometry.Count);
            w.WritePropertyName("geometry");
            _lineViews.Geometry.WriteTo(w);
            w.WritePropertyName("material");
            _lineViews.Material.WriteTo(w);
            w.WritePropertyName("element");
            _lineViews.Element.WriteTo(w);
            w.WritePropertyName("matrix");
            _lineViews.Matrix.WriteTo(w);
            w.WriteEndObject();
        }

        if (_annotations.Count > 0)
        {
            w.WriteStartArray("annotations");
            foreach (var a in _annotations)
            {
                w.WriteStartObject();
                w.WriteString("text", a.Text);
                WriteVector(w, "position", a.Position);
                w.WriteNumber("height", a.Height);
                w.WriteNumber("rotation", a.Rotation);
                w.WriteNumber("width", a.Width);
                w.WriteNumber("attachment", a.Attachment);
                w.WriteNumber("element", a.Element);
                if (a.ModelKey is not null) w.WriteString("modelKey", a.ModelKey);
                if (!string.IsNullOrEmpty(a.SheetKey)) w.WriteString("sheet", a.SheetKey);
                if (a.Color is { } c)
                {
                    w.WriteStartArray("color");
                    w.WriteNumberValue(c.R / 255.0);
                    w.WriteNumberValue(c.G / 255.0);
                    w.WriteNumberValue(c.B / 255.0);
                    w.WriteEndArray();
                }
                w.WriteEndObject();
                FlushIfLarge(w);
            }
            w.WriteEndArray();
        }

        if (_sheets.Count > 0)
        {
            w.WriteStartArray("sheets");
            foreach (var s in _sheets)
            {
                w.WriteStartObject();
                w.WriteString("key", s.Key);
                w.WriteString("name", s.Name);
                w.WriteBoolean("isModel", s.IsModelSpace);
                w.WriteBoolean("is2D", s.Is2D);
                if (!string.IsNullOrEmpty(s.Background)) w.WriteString("background", s.Background);
                if (s.PaperBounds is { } b) WriteBox(w, "paperBounds", b, _rtcOffset);
                WriteIndices(w, "elements", s.ElementIndices);
                w.WriteEndObject();
            }
            w.WriteEndArray();
        }

        if (_panoramas.Count > 0)
        {
            w.WriteStartArray("panoramas");
            foreach (var (element, position, yaw, image, intensity, name) in _panoramas)
            {
                w.WriteStartObject();
                w.WriteNumber("element", element);
                if (!string.IsNullOrEmpty(name)) w.WriteString("name", name);
                WriteVector(w, "position", position);
                w.WriteNumber("yaw", yaw);
                WriteView(w, "image", image);
                if (intensity != null) WriteView(w, "intensity", intensity);
                w.WriteEndObject();
            }
            w.WriteEndArray();
        }
        WriteFamilyTypes(w);
        WriteReview(w);
        w.WriteEndObject();
    }

    private void WriteFamilyTypes(Utf8JsonWriter w)
    {
        if (_familyTypes is null) return;
        w.WriteStartObject("familyTypes");
        w.WriteNumber("saved", _familyTypes.SavedIndex);
        w.WriteStartArray("types");
        for (int i = 0; i < _types.Count; i++)
        {
            var (instances, code, detail) = _types[i];
            w.WriteStartObject();
            w.WriteString("name", _familyTypes.Types[i].Name);
            w.WriteStartArray("parameters");
            foreach (var parameter in _familyTypes.Types[i].Parameters)
            {
                w.WriteStartArray();
                w.WriteStringValue(parameter.Name);
                w.WriteStringValue(parameter.Text);
                w.WriteEndArray();
            }
            w.WriteEndArray();
            WriteIndices(w, "instances", instances);
            if (code is not null)
            {
                w.WriteStartObject("refusal");
                w.WriteString("code", code);
                w.WriteString("detail", detail);
                w.WriteEndObject();
            }
            w.WriteEndObject();
            FlushIfLarge(w);
        }
        w.WriteEndArray();
        if (_familyTypes.Program is not null)
        {
            w.WriteStartObject("program");
            if (_options.MaxMeshVertices != int.MaxValue)
                w.WriteNumber("maxVertices", Math.Max(0, _options.MaxMeshVertices));
            w.WriteStartObject("materials");
            foreach (var (id, index) in _programMaterials) w.WriteNumber(id.ToString(CultureInfo.InvariantCulture), index);
            w.WriteEndObject();
            w.WriteEndObject();
        }
        w.WriteEndObject();
    }

    /// <summary>Writes the script of the family program and the data block it reads, when the family has one.</summary>
    public void WriteProgram(Stream output)
    {
        if (_familyTypes?.Program is not { } program) return;
        // JSON holds "<" only inside strings, where the escape is the same character.
        output.Write(Encoding.UTF8.GetBytes(
            $"<script>{HtmlViewerExporter.EscapeEndTag(program.Script, "script")}</script>\n"
            + $"<script id=\"ioviewer-family-program\" type=\"application/json\">{program.Data.Replace("<", "\\u003c")}</script>"));
    }

    private void WriteOptions(Utf8JsonWriter w)
    {
        w.WriteStartObject("options");
        w.WriteBoolean("initialWireframe", _options.InitialWireframe);
        w.WriteBoolean("initialWhiteMode", _options.InitialWhiteMode);
        if (_options.Initial2DMode) w.WriteBoolean("initial2DMode", true);
        if (!string.IsNullOrWhiteSpace(_options.InitialBackground)) w.WriteString("initialBackground", _options.InitialBackground);
        if (!string.IsNullOrWhiteSpace(_initialSheetKey)) w.WriteString("initialSheet", _initialSheetKey);
        w.WriteEndObject();
    }

    private void WriteTextures(Utf8JsonWriter w)
    {
        w.WriteStartArray("textures");
        foreach (var tex in _scene.Textures)
        {
            w.WriteStartObject();
            w.WriteString("mime", tex.MimeType);
            w.WriteString("data", Convert.ToBase64String(tex.Data));
            w.WriteNumber("sx", tex.ScaleX);
            w.WriteNumber("sy", tex.ScaleY);
            w.WriteEndObject();
            FlushIfLarge(w);
        }
        w.WriteEndArray();
    }

    private void WriteReview(Utf8JsonWriter w)
    {
        var host = _scene.Models.Count > 0 ? _scene.Models[0] : null;
        // An element of a linked model carries the model's path, else its name, as the linked file list shows it.
        var links = new Dictionary<int, string?>();
        for (int i = _firstListedModel; i < _scene.Models.Count; i++)
        {
            var model = _scene.Models[i];
            links.TryAdd(model.Id, string.IsNullOrEmpty(model.Path) ? model.Name : model.Path);
        }
        var levels = new Dictionary<int, string>();
        foreach (var level in _scene.Levels) levels.TryAdd(level.Id, level.Name);

        w.WriteStartArray("models");
        foreach (var model in _scene.Models)
        {
            w.WriteStartObject();
            w.WriteNumber("id", model.Id);
            w.WriteString("name", model.Name ?? string.Empty);
            w.WriteEndObject();
        }
        w.WriteEndArray();

        w.WriteStartArray("elements");
        foreach (var el in _scene.Elements)
        {
            w.WriteStartObject();
            w.WritePropertyName("id");
            WriteElementId(w, el.Id);
            w.WriteString("name", el.Name);
            w.WriteString("category", string.IsNullOrEmpty(el.Category) ? "General" : el.Category);
            w.WriteString("type", el.TypeName);
            w.WriteString("level", el.LevelId is int level ? levels.GetValueOrDefault(level, string.Empty) : string.Empty);
            if (el.LevelId is int levelId) w.WriteNumber("levelId", levelId);
            // The first model is the default so single-source files do not repeat its ID on every element.
            if (el.ModelId != host?.Id) w.WriteNumber("modelId", el.ModelId);
            if ((_firstListedModel != 0 && el.ModelId == host?.Id)
                || links.GetValueOrDefault(el.ModelId) is not { Length: > 0 } link) w.WriteNull("link");
            else w.WriteString("link", link);
            if (!string.IsNullOrEmpty(el.SourceId)) w.WriteString("sourceId", el.SourceId);
            w.WriteEndObject();
            FlushIfLarge(w);
        }
        w.WriteEndArray();

        if (_sections.Planes.Count > 0 || _sections.Box is not null) WriteSections(w, _sections);
        WriteViewpoints(w);
        WriteBcfTopics(w);
        WriteGrids(w);
        WriteTimeLiner(w);
        WriteLinkedFiles(w);
        WriteClashTests(w);
    }

    private static void WriteSections(Utf8JsonWriter w, SectionState sections)
    {
        w.WriteStartObject("sections");
        w.WriteStartArray("planes");
        foreach (var plane in sections.Planes)
        {
            w.WriteStartObject();
            w.WriteString("axis", plane.Axis);
            WriteVector(w, "normal", plane.Normal);
            w.WriteNumber("offset", plane.Offset);
            w.WriteBoolean("flipped", plane.Flipped);
            w.WriteEndObject();
        }
        w.WriteEndArray();
        if (sections.Box is { } box)
        {
            WriteBox(w, "box", box.Bounds, Vector3d.Zero);
            w.WriteBoolean("cutInside", box.Inverted);
        }
        w.WriteEndObject();
    }

    private void WriteViewpoints(Utf8JsonWriter w)
    {
        w.WriteStartArray("viewpoints");
        if (_options.IncludeViewpoints)
        {
            foreach (var vp in _scene.Viewpoints)
            {
                w.WriteStartObject();
                w.WriteString("name", vp.Name);
                WriteCamera(w, vp.Camera, authored: false);
                if (vp.Id is { } id && _viewpointStates.TryGetValue(id, out var state))
                    WriteViewpointState(w, state);
                w.WriteEndObject();
            }
        }
        w.WriteEndArray();
    }

    private void WriteBcfTopics(Utf8JsonWriter w)
    {
        if (!_options.IncludeViewpoints || _bcfTopics.Count == 0) return;
        w.WriteStartArray("bcfTopics");
        foreach (var topic in _bcfTopics)
        {
            w.WriteStartObject();
            w.WriteString("id", topic.Id);
            w.WriteString("title", topic.Title);
            w.WriteString("status", topic.Status);
            w.WriteString("description", topic.Description);
            w.WriteStartArray("viewpoints");
            foreach (var view in topic.Viewpoints)
            {
                w.WriteStartObject();
                WriteCamera(w, view.Camera, authored: true, view.OrthographicHeight);
                WriteViewpointState(w, _bcfStates[view]);
                w.WriteNumber("missingComponents", view.MissingComponents);
                w.WriteNumber("ambiguousComponents", view.AmbiguousComponents);
                w.WriteEndObject();
            }
            w.WriteEndArray();
            w.WriteEndObject();
            FlushIfLarge(w);
        }
        w.WriteEndArray();
    }

    private void WriteCamera(Utf8JsonWriter w, SceneCamera camera, bool authored, double? orthographicHeight = null)
    {
        w.WriteStartObject("camera");
        WriteVector(w, "position", camera.Position - _rtcOffset);
        WriteVector(w, "target", camera.Target - _rtcOffset);
        w.WriteString("projection", camera.Projection == SceneProjection.Orthographic ? "orthographic" : "perspective");
        if (authored)
        {
            WriteVector(w, "up", camera.Up);
            if (camera.Projection == SceneProjection.Orthographic && orthographicHeight is double height)
                w.WriteNumber("orthographicHeight", height);
            else w.WriteNumber("fov", camera.FieldOfView * 180 / Math.PI);
        }
        w.WriteEndObject();
    }

    private static void WriteViewpointState(Utf8JsonWriter w, PreparedViewpoint state)
    {
        if (state.Sections is { } sections) WriteSections(w, sections);
        if (state.HiddenElements is { } hidden) WriteIndices(w, "hiddenElements", hidden);
        if (state.VisibleElements is { } visible) WriteIndices(w, "visibleElements", visible);
        if (state.SelectedElements is { } selected) WriteIndices(w, "selectedElements", selected);
        if (state.HiddenModels is { } models)
        {
            w.WriteStartArray("hiddenModelKeys");
            foreach (string key in models) w.WriteStringValue(key);
            w.WriteEndArray();
        }
    }

    private void WriteGrids(Utf8JsonWriter w)
    {
        w.WriteStartArray("grids");
        if (_options.IncludeGrids)
        {
            foreach (var line in _scene.Grids.SelectMany(g => g.Lines))
            {
                w.WriteStartObject();
                w.WriteString("name", line.Name);
                WriteVector(w, "start", line.Start - _rtcOffset);
                WriteVector(w, "end", line.End - _rtcOffset);
                w.WriteEndObject();
            }
            foreach (var path in _scene.Grids.SelectMany(g => g.Paths ?? []))
            {
                w.WriteStartObject();
                w.WriteString("name", path.Name);
                w.WriteStartArray("points");
                foreach (var point in path.Points)
                    WriteVector(w, null, point - _rtcOffset);
                w.WriteEndArray();
                w.WriteEndObject();
            }
        }
        w.WriteEndArray();
    }

    private void WriteTimeLiner(Utf8JsonWriter w)
    {
        // The viewer shows one schedule: the tasks of every schedule, under the name of the first one with tasks.
        var schedules = _scene.Schedules.Where(s => s.Tasks.Count > 0).ToList();
        if (!_options.IncludeTimeLiner || schedules.Count == 0)
        {
            w.WriteNull("timeliner");
            return;
        }

        var start = DateTimeOffset.MaxValue;
        var end = DateTimeOffset.MinValue;
        void Span(IEnumerable<SceneTask> tasks)
        {
            foreach (var t in tasks)
            {
                if (t.PlannedStart < start) start = t.PlannedStart;
                if (t.PlannedEnd > end) end = t.PlannedEnd;
                Span(t.Children);
            }
        }
        foreach (var s in schedules) Span(s.Tasks);
        if (start == DateTimeOffset.MaxValue) start = DateTimeOffset.UtcNow;
        if (end == DateTimeOffset.MinValue) end = DateTimeOffset.UtcNow.AddDays(30);

        const string dateFormat = "yyyy-MM-ddTHH:mm:ssZ";
        w.WriteStartObject("timeliner");
        w.WriteString("name", schedules[0].Name);
        w.WriteString("start", start.ToString(dateFormat, CultureInfo.InvariantCulture));
        w.WriteString("end", end.ToString(dateFormat, CultureInfo.InvariantCulture));

        w.WriteStartArray("tasks");
        void WriteTask(SceneTask t)
        {
            w.WriteStartObject();
            w.WriteString("id", t.Id);
            w.WriteString("name", t.Name);
            // A task type this version does not know is a construct task (the enum is open).
            w.WriteString("type", (Enum.IsDefined(t.TaskType) ? t.TaskType : SceneTaskType.Construct).ToString().ToLowerInvariant());
            w.WriteString("start", t.PlannedStart.ToString(dateFormat, CultureInfo.InvariantCulture));
            w.WriteString("end", t.PlannedEnd.ToString(dateFormat, CultureInfo.InvariantCulture));
            if (t.PlannedCost.HasValue) w.WriteNumber("cost", t.PlannedCost.Value);
            w.WriteNumber("progress", t.Progress);
            w.WriteStartArray("attachedElements");
            foreach (var id in t.ElementIds) WriteElementId(w, id);
            w.WriteEndArray();
            w.WriteEndObject();
            foreach (var child in t.Children) WriteTask(child);
        }
        foreach (var task in schedules.SelectMany(s => s.Tasks)) WriteTask(task);
        w.WriteEndArray();
        w.WriteEndObject();
    }

    private void WriteLinkedFiles(Utf8JsonWriter w)
    {
        w.WriteStartArray("linkedFiles");
        if (_scene.Models.Count <= _firstListedModel)
        {
            w.WriteEndArray();
            return;
        }
        int host = _scene.Models[0].Id;
        var members = _scene.Elements.Select((element, index) => (element.ModelId, index))
            .Where(member => _firstListedModel == 0 || member.ModelId != host)
            .ToLookup(member => member.ModelId, member => member.index);
        var annotationCounts = _annotations.Where(a => a.ModelKey is not null).ToLookup(a => a.ModelKey, StringComparer.Ordinal);
        var listed = _scene.Models.Skip(_firstListedModel);
        var repeatedNames = _firstListedModel == 0
            ? listed.GroupBy(model => model.Name).Where(group => group.Skip(1).Any()).Select(group => group.Key).ToHashSet()
            : [];
        foreach (var model in listed)
        {
            w.WriteStartObject();
            w.WriteString("key", model.Key);
            string name = repeatedNames.Contains(model.Name) ? FormattableString.Invariant($"{model.Name} (#{model.Id})") : model.Name;
            w.WriteString("name", name);
            w.WriteString("path", model.Path ?? string.Empty);
            w.WriteBoolean("visible", !_hiddenModels.Contains(model.Key));
            WriteIndices(w, "members", members[model.Id]);
            int annotationCount = annotationCounts[model.Key].Count();
            if (annotationCount > 0) w.WriteNumber("annotationCount", annotationCount);
            w.WriteEndObject();
        }
        w.WriteEndArray();
    }

    private void WriteClashTests(Utf8JsonWriter w)
    {
        w.WriteStartArray("clashTests");
        if (_options.IncludeClashes)
        {
            foreach (var test in _scene.ClashTests)
            {
                w.WriteStartObject();
                w.WriteString("name", test.Name);
                w.WriteStartArray("clashes");
                foreach (var clash in test.Clashes)
                {
                    w.WriteStartObject();
                    w.WriteString("id", clash.Id);
                    w.WriteString("name", clash.Name);
                    w.WriteString("element1Name", clash.Element1Name);
                    w.WriteString("element2Name", clash.Element2Name);
                    w.WritePropertyName("element1Id");
                    WriteElementId(w, clash.Element1Id);
                    w.WritePropertyName("element2Id");
                    WriteElementId(w, clash.Element2Id);
                    WriteVector(w, "point", clash.Point - _rtcOffset);
                    // Null when the source does not report it.
                    if (clash.Distance is double distance) w.WriteNumber("distance", distance);
                    else w.WriteNull("distance");
                    // A status this version does not know is shown as Active.
                    w.WriteString("status", Enum.IsDefined(clash.Status) ? clash.Status.ToString() : nameof(SceneClashStatus.Active));
                    w.WriteEndObject();
                }
                w.WriteEndArray();
                w.WriteEndObject();
            }
        }
        w.WriteEndArray();
    }

    // Elements and their references use the same representation so the browser can match them exactly.
    private static void WriteElementId(Utf8JsonWriter w, long? id)
    {
        if (id is not long value) w.WriteNullValue();
        else if (value is >= -MaxSafeElementId and <= MaxSafeElementId) w.WriteNumberValue(value);
        else w.WriteStringValue(value.ToString(CultureInfo.InvariantCulture));
    }

    private static void WriteView(Utf8JsonWriter w, string name, BlobView? view)
    {
        w.WritePropertyName(name);
        if (view is { } v) v.WriteTo(w);
        else w.WriteNullValue();
    }

    private static void WriteIndices(Utf8JsonWriter w, string name, IEnumerable<int> values)
    {
        w.WriteStartArray(name);
        foreach (int index in values)
        {
            w.WriteNumberValue(index);
            FlushIfLarge(w);
        }
        w.WriteEndArray();
    }

    private static void WriteVector(Utf8JsonWriter w, string? name, Vector3d v)
    {
        if (!IsFinite(v)) throw new InvalidDataException($"The '{name}' vector is not finite in viewer coordinates.");
        if (name == null) w.WriteStartArray();
        else w.WriteStartArray(name);
        w.WriteNumberValue(v.X);
        w.WriteNumberValue(v.Y);
        w.WriteNumberValue(v.Z);
        w.WriteEndArray();
    }

    // An empty box (no vertices) is written as a zero box so the viewer always gets finite numbers.
    private static void WriteBox(Utf8JsonWriter w, string name, BoundingBox3d box, Vector3d offset)
    {
        w.WriteStartObject(name);
        WriteVector(w, "min", box.IsEmpty ? Vector3d.Zero : box.Min - offset);
        WriteVector(w, "max", box.IsEmpty ? Vector3d.Zero : box.Max - offset);
        w.WriteEndObject();
    }

    private static void FlushIfLarge(Utf8JsonWriter w)
    {
        if (w.BytesPending > FlushThreshold) w.Flush();
    }

    private readonly record struct SectionState(
        List<(string Axis, Vector3d Normal, double Offset, bool Flipped)> Planes, (BoundingBox3d Bounds, bool Inverted)? Box);

    private sealed record PreparedViewpoint(SectionState? Sections, int[]? HiddenElements, int[]? VisibleElements,
        int[]? SelectedElements, string[]? HiddenModels);

    private readonly record struct MaterialKey(byte R, byte G, byte B, double Opacity, int? Texture);

    private readonly record struct InstanceKey(long Element, int Geometry, int? Material, RgbaColor? Color, Transform3d Transform);

    private void BuildAnnotations(List<ViewerAnnotation> annotations, Dictionary<long, int> elementIndex)
    {
        var modelKeys = _scene.Models.Select(m => m.Key).ToHashSet(StringComparer.Ordinal);
        foreach (var a in annotations)
        {
            if (a is null || string.IsNullOrWhiteSpace(a.Text)) continue;
            int el = a.ElementId is long id && elementIndex.TryGetValue(id, out int idx) ? idx : -1;
            string? modelKey = el < 0 ? a.ModelKey : null;
            if (modelKey is { } key && !modelKeys.Contains(key))
                throw new InvalidDataException("An annotation references an unknown model.");
            var pos = a.Position - _rtcOffset;
            if (!IsFinite(pos) || !double.IsFinite(a.Height) || a.Height <= 0 || !double.IsFinite(a.RotationRadians) || !double.IsFinite(a.Width))
                throw new InvalidDataException("A viewer annotation needs finite coordinates, rotation, width and positive height.");
            _annotations.Add(new PreparedAnnotation(a.Text, pos, a.Height, a.RotationRadians, Math.Max(0, a.Width), a.Attachment, el, a.SheetKey, a.Color, modelKey));
        }
    }

    private void BuildSheets(List<ViewerSheet> sheets, Dictionary<long, int> elementIndex)
    {
        foreach (var s in sheets)
        {
            if (s is null || string.IsNullOrWhiteSpace(s.Key)) continue;
            var indices = new List<int>(s.ElementIds.Count);
            foreach (long id in s.ElementIds)
            {
                if (elementIndex.TryGetValue(id, out int idx)) indices.Add(idx);
            }
            _sheets.Add(new PreparedSheet(s.Key, string.IsNullOrEmpty(s.Name) ? s.Key : s.Name, s.IsModelSpace, s.Is2D,
                s.BackgroundColor, s.PaperBounds is { IsEmpty: false } pb ? pb : null, indices));
        }
    }

    private sealed record PreparedAnnotation(string Text, Vector3d Position, double Height, double Rotation, double Width,
        int Attachment, int Element, string? SheetKey, RgbaColor? Color, string? ModelKey);

    private sealed record PreparedSheet(string Key, string Name, bool IsModelSpace, bool Is2D,
        string? Background, BoundingBox3d? PaperBounds, List<int> ElementIndices);

    // Origin is META q.o: set for u16 grid-step positions, null for f32. Points marks a point-sprite geometry (no indices).
    private sealed record GeometryEntry(BlobView Positions, Vector3d? Origin, BlobView Indices, BlobView? Normals, BlobView? Uvs,
        BoundingBox3d Bounds, bool Points, bool Lines, BlobView? Colors, BlobView? Intensities);

    // An own-vertex mesh baked into RTC: Relative = float32 positions relative to Min, the exact minimum corner; Indices
    // with the winding reversed under a mirroring transform.
    private sealed record OwnShape(Vector3d[] Rtc, BoundingBox3d Box, Vector3d Min, float[] Relative, int[] Indices, short[]? Normals, float[]? Uvs);

    // The first own mesh of a shape, the geometry written for it and its instance translation (RTC).
    private readonly record struct OwnTwin(SceneGeometry Mesh, Transform3d? Transform, int Geometry, Vector3d Translation);

    private readonly record struct InstanceViews(BlobView Geometry, BlobView Material, BlobView Element, BlobView Matrix);
}
