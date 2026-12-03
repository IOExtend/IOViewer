using System.Text.Json;
using System.Text.Json.Serialization;
using IOScene;
using IOViewer.Model;

namespace IOViewer.Exporters;

/// <summary>
/// Writes a <see cref="ViewerDocument"/> as viewer JSON: <c>{ "Kind": "ioviewer", "Format": 2, "Scene": {...},
/// "SectionPlanes", "SectionBox", "HiddenModelKeys", "ShowHostInModelList", "ViewpointStates" }</c>, with the scene in the encoding of scene JSON.
/// </summary>
/// <remarks>A scene alone is written as a scene file with <see cref="SceneJson"/>.</remarks>
public static class JsonViewerExporter
{
    private static readonly JsonSerializerOptions DefaultOptions = Options(indented: true);

    private static readonly JsonSerializerOptions CompactOptions = Options(indented: false);

    /// <summary>
    /// Writes viewer JSON to a file. The data is serialized once before the file is opened, so data the serializer
    /// rejects, such as a non-finite coordinate, leaves an existing file as it was. The file is then rewritten in place
    /// and keeps its permissions.
    /// </summary>
    public static void Save(ViewerDocument doc, string filePath, bool indented = true)
    {
        ArgumentNullException.ThrowIfNull(doc);
        ArgumentNullException.ThrowIfNull(filePath);

        var file = ViewerJsonFile.From(doc);
        var options = indented ? DefaultOptions : CompactOptions;
        // A pass that writes nothing: the serializer throws here, before the target is truncated, as it would below.
        JsonSerializer.Serialize(Stream.Null, file, options);
        using var fs = new FileStream(filePath, FileMode.Create, FileAccess.Write, FileShare.None);
        JsonSerializer.Serialize(fs, file, options);
    }

    public static void Export(ViewerDocument doc, Stream stream, bool indented = true)
    {
        ArgumentNullException.ThrowIfNull(doc);
        ArgumentNullException.ThrowIfNull(stream);

        JsonSerializer.Serialize(stream, ViewerJsonFile.From(doc), indented ? DefaultOptions : CompactOptions);
    }

    public static string ExportToString(ViewerDocument doc, bool indented = true)
    {
        ArgumentNullException.ThrowIfNull(doc);
        return JsonSerializer.Serialize(ViewerJsonFile.From(doc), indented ? DefaultOptions : CompactOptions);
    }

    private static JsonSerializerOptions Options(bool indented)
    {
        var options = SceneJson.CreateOptions();
        options.WriteIndented = indented;
        return options;
    }
}

/// <summary>The root of a viewer JSON file, in the order the file lists its members.</summary>
internal sealed class ViewerJsonFile
{
    public const string FileKind = "ioviewer";
    public const int CurrentFormat = 2;

    public string Kind { get; set; } = FileKind;
    public int Format { get; set; } = CurrentFormat;
    public SceneDocument Scene { get; set; } = new();
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Dictionary<int, string?>? GlbUniqueIds { get; set; }
    public List<ViewerSectionPlane> SectionPlanes { get; set; } = [];
    public ViewerSectionBox? SectionBox { get; set; }
    public List<string> HiddenModelKeys { get; set; } = [];
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
    public bool ShowHostInModelList { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingDefault)]
    public bool GeometryIncomplete { get; set; }
    public Dictionary<string, ViewerViewpointState>? ViewpointStates { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<ViewerBcfTopic>? BcfTopics { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public Dictionary<int, byte[]>? PointColors { get; set; }
    public Dictionary<int, byte[]>? PointIntensities { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<ViewerPanorama>? Panoramas { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<ViewerAnnotation>? Annotations { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public List<ViewerSheet>? Sheets { get; set; }
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? InitialSheetKey { get; set; }

    public static ViewerJsonFile From(ViewerDocument doc) => new()
    {
        Scene = doc.Scene,
        GlbUniqueIds = doc.GlbUniqueIds.Count > 0 ? doc.GlbUniqueIds : null,
        SectionPlanes = doc.SectionPlanes,
        SectionBox = doc.SectionBox,
        HiddenModelKeys = doc.HiddenModelKeys,
        ShowHostInModelList = doc.ShowHostInModelList,
        GeometryIncomplete = doc.GeometryIncomplete,
        ViewpointStates = doc.ViewpointStates is { Count: > 0 } ? doc.ViewpointStates : null,
        BcfTopics = doc.BcfTopics is { Count: > 0 } ? doc.BcfTopics : null,
        PointColors = doc.PointColors is { Count: > 0 } ? doc.PointColors : null,
        PointIntensities = doc.PointIntensities is { Count: > 0 } ? doc.PointIntensities : null,
        Panoramas = doc.Panoramas is { Count: > 0 } ? doc.Panoramas : null,
        Annotations = doc.Annotations is { Count: > 0 } ? doc.Annotations : null,
        Sheets = doc.Sheets is { Count: > 0 } ? doc.Sheets : null,
        InitialSheetKey = doc.InitialSheetKey,
    };

    public ViewerDocument ToDocument() => new(Scene)
    {
        GlbUniqueIds = GlbUniqueIds ?? [],
        SectionPlanes = SectionPlanes,
        SectionBox = SectionBox,
        HiddenModelKeys = HiddenModelKeys,
        ShowHostInModelList = ShowHostInModelList,
        GeometryIncomplete = GeometryIncomplete,
        ViewpointStates = ViewpointStates ?? [],
        BcfTopics = BcfTopics ?? [],
        PointColors = PointColors ?? [],
        PointIntensities = PointIntensities ?? [],
        Panoramas = Panoramas ?? [],
        Annotations = Annotations ?? [],
        Sheets = Sheets ?? [],
        InitialSheetKey = InitialSheetKey,
    };
}
