namespace IOViewer.Exporters;

/// <summary>
/// Configuration options for standalone 3D HTML viewer generation.
/// </summary>
public sealed class HtmlViewerOptions
{
    public string Title { get; set; } = "3D BIM Viewer";
    public bool IncludeProperties { get; set; } = true;
    public bool IncludeViewpoints { get; set; } = true;
    public bool IncludeGrids { get; set; } = true;
    public bool IncludeTimeLiner { get; set; } = true;
    public bool IncludeClashes { get; set; } = true;
    public bool InitialWireframe { get; set; }
    public bool InitialWhiteMode { get; set; }
    public bool Initial2DMode { get; set; }
    public string? InitialBackground { get; set; }

    /// <summary>
    /// Optional caller-owned stream for the binary geometry block during export. Supply an empty, readable, writable,
    /// seekable stream at position zero, separate from the HTML destination.
    /// </summary>
    public Stream? BinaryScratch { get; set; }

    /// <summary>
    /// Maximum total number of mesh vertices written to the viewer (each mesh counts the vertices it draws).
    /// When the model exceeds it, meshes are written in order while they fit, the rest are left out, and the
    /// viewer shows that the model was truncated. Meshes that only family types place come after the model's: a type
    /// whose meshes do not all fit is listed without geometry. A type computed in the browser has the same limit
    /// applied to its own meshes. Defaults to <see cref="int.MaxValue"/> (no limit).
    /// </summary>
    public int MaxMeshVertices { get; set; } = int.MaxValue;
}
