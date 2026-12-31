using System.Text.Json.Serialization;
using IOScene;

namespace IOViewer.Model;

/// <summary>
/// A 2D/3D text label attached to the drawing (such as CAD <c>TEXT</c> or <c>MTEXT</c>) rendered in the viewer overlay.
/// </summary>
public sealed class ViewerAnnotation
{
    /// <summary>Text string to display (newlines separate lines).</summary>
    public string Text { get; set; } = string.Empty;

    /// <summary>Anchor position in scene coordinates (metres, Z up).</summary>
    public Vector3d Position { get; set; }

    /// <summary>Text height in scene units (metres).</summary>
    public double Height { get; set; } = 0.25;

    /// <summary>Counter-clockwise rotation angle in the XY plane, in radians.</summary>
    public double RotationRadians { get; set; }

    /// <summary>Optional wrapping box width in scene units (0 disables wrapping).</summary>
    public double Width { get; set; }

    /// <summary>AutoCAD-compatible attachment point (1=TL, 2=TC, 3=TR, 4=ML, 5=MC, 6=MR, 7=BL, 8=BC, 9=BR).</summary>
    public int Attachment { get; set; } = 1;

    /// <summary>Optional foreground colour (sRGB); null falls back to adaptive foreground ink.</summary>
    public RgbaColor? Color { get; set; }

    /// <summary>Optional owning element id in <see cref="SceneDocument.Elements"/> so hiding/isolating hides the text too.</summary>
    public long? ElementId { get; set; }

    /// <summary>Optional scene model key for an annotation without an owning element, independently of element visibility.</summary>
    [JsonIgnore(Condition = JsonIgnoreCondition.WhenWritingNull)]
    public string? ModelKey { get; set; }

    /// <summary>Optional sheet key in <see cref="ViewerDocument.Sheets"/> when the annotation belongs to a specific sheet/space.</summary>
    public string? SheetKey { get; set; }
}
