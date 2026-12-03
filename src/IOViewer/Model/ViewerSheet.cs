using IOScene;

namespace IOViewer.Model;

/// <summary>
/// A switchable drawing space or paper layout inside <see cref="ViewerDocument"/> (such as Model Space or Paper Space Sheet).
/// </summary>
public sealed class ViewerSheet
{
    /// <summary>Unique sheet/space key (e.g. <c>model</c>, <c>Layout1</c>).</summary>
    public string Key { get; set; } = string.Empty;

    /// <summary>Display label shown in the viewer sheet switcher.</summary>
    public string Name { get; set; } = string.Empty;

    /// <summary>True when this sheet represents Model Space rather than a Paper Space layout.</summary>
    public bool IsModelSpace { get; set; }

    /// <summary>Preferred 2D CAD view lock when switching to this sheet.</summary>
    public bool Is2D { get; set; } = true;

    /// <summary>Optional preferred background hex colour (<c>#RRGGBB</c>) when activating this sheet.</summary>
    public string? BackgroundColor { get; set; }

    /// <summary>Optional paper extents drawn as a subtle sheet frame when active.</summary>
    public BoundingBox3d? PaperBounds { get; set; }

    /// <summary>Element ids belonging to this sheet (elements absent from active sheet are hidden when it is selected).</summary>
    public IReadOnlyList<long> ElementIds { get; set; } = [];
}
