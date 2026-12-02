using IOScene;

namespace IOViewer.Model;

/// <summary>
/// The types of a family that the HTML viewer lists. The scene of the document holds the saved type; the other types
/// either place meshes of their own or say why they have none.
/// </summary>
/// <remarks>The viewer JSON and the clustered LOD source do not carry the types.</remarks>
public sealed class ViewerFamilyTypes
{
    /// <summary>Position in <see cref="Types"/> of the type the scene shows.</summary>
    public int SavedIndex { get; set; }

    /// <summary>The types in the order the viewer lists them.</summary>
    public List<ViewerFamilyType> Types { get; set; } = [];

    /// <summary>Geometries the types place besides those of the scene; their ids are not used by the scene.</summary>
    public List<SceneGeometry> Geometries { get; set; } = [];

    /// <summary>Materials of the type instances. A material id of the scene keeps the scene's material.</summary>
    public List<SceneMaterial> Materials { get; set; } = [];
}

/// <summary>One type of a family.</summary>
public sealed class ViewerFamilyType
{
    /// <summary>The name of the type, shown as text.</summary>
    public string Name { get; set; } = "";

    /// <summary>The parameters the type lists.</summary>
    public List<ViewerFamilyValue> Parameters { get; set; } = [];

    /// <summary>
    /// The meshes of a type that is not the saved one and has geometry, placing geometries of the scene or of
    /// <see cref="ViewerFamilyTypes.Geometries"/> for elements of the scene. Null for the saved type and for a type
    /// without geometry.
    /// </summary>
    public List<SceneInstance>? Instances { get; set; }

    /// <summary>Why a type that is not the saved one has no geometry, as a stable code; null otherwise.</summary>
    public string? RefusalCode { get; set; }

    /// <summary>What <see cref="RefusalCode"/> names.</summary>
    public string RefusalDetail { get; set; } = "";
}

/// <summary>A parameter of a family type; a null <paramref name="Text"/> means the value has no exact text.</summary>
public sealed record ViewerFamilyValue(string Name, string? Text);
