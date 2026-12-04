using IOScene;

namespace IOViewer.Model;

/// <summary>
/// The types of a family that the HTML viewer lists. The scene of the document holds the saved type; each other type
/// places meshes of its own, is computed in the page by <see cref="Program"/>, or says why it has no geometry.
/// </summary>
/// <remarks>The viewer JSON and the clustered LOD source do not carry the types.</remarks>
public sealed class ViewerFamilyTypes
{
    /// <summary>
    /// The program that computes in the page every type that is not the saved one and has no refusal; such a type then has no
    /// instances. Null when the types are stored.
    /// </summary>
    public ViewerFamilyProgram? Program { get; set; }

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
    /// The meshes of a stored type that is not the saved one, placing geometries of the scene or of
    /// <see cref="ViewerFamilyTypes.Geometries"/> for elements of the scene. Null for the saved type, for a type the page
    /// computes and for a type without geometry.
    /// </summary>
    public List<SceneInstance>? Instances { get; set; }

    /// <summary>Why a type that is not the saved one has no geometry, as a stable code; null otherwise.</summary>
    public string? RefusalCode { get; set; }

    /// <summary>What <see cref="RefusalCode"/> names.</summary>
    public string RefusalDetail { get; set; } = "";
}

/// <summary>A parameter of a family type; a null <paramref name="Text"/> means the value has no exact text.</summary>
public sealed record ViewerFamilyValue(string Name, string? Text);

/// <summary>The code that computes the types of one family in the viewer page, and what it reads about that family.</summary>
/// <param name="Script">JavaScript that assigns <c>globalThis.familyTypeProgram(data)</c>, which returns an object, or a
/// promise of one, whose <c>compute(index)</c> gives <c>{ elements: [{ id, meshes: [{ material, positions, normals,
/// indices }] }] }</c> for the type at <c>index</c> of <see cref="ViewerFamilyTypes.Types"/>, in the coordinates of the scene
/// and with the ids of its elements and materials (0 or less for none), or <c>{ refusal: { code, detail } }</c>. It runs as
/// part of the page: give only code you trust.</param>
/// <param name="Data">The JSON text passed to it.</param>
/// <param name="Materials">The ids, in the scene or in <see cref="ViewerFamilyTypes.Materials"/>, of the materials a computed
/// mesh can name.</param>
public sealed record ViewerFamilyProgram(string Script, string Data, IReadOnlyList<int> Materials);
