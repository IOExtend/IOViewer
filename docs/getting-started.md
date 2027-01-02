# Getting started with IOViewer

## Installation

Install the global CLI tool:

```sh
dotnet tool install --global IOViewer.Cli
```

Install platform-specific CLI releases with the .NET 10 SDK or later. The command selects the package for
your system, with a portable fallback. The CLI runs on .NET 8 or rolls forward to a newer installed runtime.

Add the library to your .NET project:

```sh
dotnet add package IOViewer
```

## Command line usage

Convert a glTF 2.0 Binary (`.glb`), Wavefront OBJ (`.obj`), IFC (`.ifc`, `.ifczip`), Revit (`.rvt`) or
Navisworks cache or published model (`.nwc`, `.nwd`) into a self-contained 3D HTML viewer:

```sh
# Convert 3D model into an interactive standalone HTML viewer
ioviewer model.glb -o viewer.html

# IFC, Revit and Navisworks models; conversion diagnostics are printed on standard error,
# and an error (elements may be missing) gives exit code 4 after the output is written
ioviewer model.ifc
ioviewer model.rvt
ioviewer model.nwc --json model.viewer.json
ioviewer published.nwd -o viewer.html

# Launch local preview server and open in default browser
ioviewer model.glb --serve
```

Direct `.nwc` and `.nwd` input are available in CLI builds from this repository, subject to the linked NwcIO.Scene version. Published `IOViewer.Cli` 0.3.1 uses the
[IOScene JSON handoff](#navisworks-cache) for Navisworks models.
NwcIO.Scene 0.20.0 adds legacy NWD compatibility and length-unit metadata support. Older adapter versions reject some NWD files. The CLI reports `.nwf` as unsupported (exit code 3); an NWF project is a reference list that must be assembled with NwcIO before exporting a scene.

### Check for clashes

In builds from this repository, pass one `--clash <category-a> <category-b>` rule to check triangle surfaces after
all input models have been placed. Use the exact category names from the model tree and quote names with spaces.
You can use the same category on both sides to check distinct elements within it.

```sh
ioviewer building.ifc --clash IFCWALL IFCSLAB -o hard-clashes.html
ioviewer building.rvt --clash Walls Floors --clash-clearance 0.05 -o clearances.html
```

Hard checks report a surface contact point and use the overlap of the contacting mesh bounds to estimate
penetration depth. The distance is negative for estimated penetration and zero for contacts with zero depth.
Clearance mode reports the nearest gap at or below the limit in metres, with its midpoint as the result point.
Touching surfaces report zero gap. For enclosed solids, use the separate `SceneClash.FindSolidContainments`
query in [IOCoord](https://github.com/IOExtend/IOScene/blob/main/docs/tools.md#clash-checks-revision-comparison-grids-and-bcf).

Open the **Clashes** panel in the HTML, or use `--json` to save the same results in a viewer snapshot. If a
category is absent, the CLI reports a usage error before writing the output.

## C# API usage

The model data is a `SceneDocument` from the [IOScene](https://github.com/IOExtend/IOScene) package: models, elements,
geometries and the instances that place geometries for elements, in metres with Z up. Build one and export it to HTML:

```csharp
using IOScene;
using IOViewer.Exporters;

var scene = new SceneDocument { Title = "Commercial Tower" };
scene.AddMesh("Column C1", [new(0, 0, 0), new(1, 0, 0), new(0, 1, 0)], [0, 1, 2], new RgbaColor(70, 130, 180));

HtmlViewerExporter.Save(scene, "tower_viewer.html");
```

`ViewerDocument` (namespace `IOViewer.Model`) wraps a scene with what only the viewer uses: section planes, a section
box and the keys of the models hidden at start. `JsonViewerExporter` writes it as viewer JSON, and `JsonViewerImporter`
reads viewer JSON, IOScene scene files and IOViewer 0.1/0.2 snapshots.

## Navisworks cache

Add `NwcIO.Scene` alongside `IOViewer` in your .NET project.

```sh
dotnet add package NwcIO.Scene --version 0.20.0
```

Read a supported `.nwc` or `.nwd` file into an IOScene document and export it to HTML.

```csharp
using IOViewer.Exporters;
using NwcIO.Scene;

var result = NwcSceneReader.Read("Tower.nwc");
HtmlViewerExporter.Save(result.Document, "Tower.html");
```

Inspect `result.Diagnostics` for warnings and errors. See the [NwcIO.Scene guide](https://github.com/IOExtend/NwcIO/blob/v0.20.0/docs/scene.md)
for supported caches, diagnostics and conversion limits.

The adapter is in preview. Some caches, including the IFC-derived office and terrain caches in the
[Safe Software Navisworks example](https://support.safe.com/hc/en-us/articles/37510812360717-Getting-Started-with-Navisworks),
fail to load with `NwcIO.Scene` 0.13.0. If you have the original IFC or Revit file, you can pass it directly to `ioviewer`.

For the IOScene JSON handoff, save the scene with `IOScene.SceneJson.Save(result.Document, "Tower.scene.json")`.
Then open it with the CLI, including `IOViewer.Cli` 0.3.1.

```sh
ioviewer Tower.scene.json -o Tower.html
```

## Sharing geometry between instances

Repeated shapes, such as identical fittings or columns, are stored once in `SceneDocument.Geometries` and placed by
each `SceneInstance` with `GeometryId` and `Transform`. The HTML file then holds the vertices once and the viewer draws
the copies. Every instance belongs to an element:

```csharp
scene.Geometries.Add(new SceneGeometry
{
    Id = 7,
    Vertices = [new(0, 0, 0), new(0.3, 0, 0), new(0, 0.3, 0)],
    Indices = [0, 1, 2]
});

for (int i = 0; i < 100; i++)
{
    scene.Elements.Add(new SceneElement { Id = 100 + i, ModelId = scene.Models[0].Id, Name = $"Fitting {i}" });
    scene.Instances.Add(new SceneInstance
    {
        ElementId = 100 + i,
        GeometryId = 7,
        Transform = Transform3d.Translate(new(i * 6.0, 0, 0)),
        Color = new RgbaColor(120, 120, 120)
    });
}
```

`GlbViewerImporter` fills these lists from glTF nodes and meshes. A geometry placed by one instance only is written
like any other; the exporter also writes exact translated copies of such geometries once. `scene.Validate()` lists
what breaks the scene contract, such as an instance that names a missing element.

GLB accessors without a base buffer view start with zero values. The importer applies any sparse replacements
and limits the combined decoded size of these zero-filled accessors to 256 MiB per file.

## Using the viewer

The model's up axis is +Z. The interface is in Russian when the browser language is Russian and in English otherwise.

Viewer JSON can store drawing labels in `Annotations` and layouts in `Sheets`. Set `InitialSheetKey` to choose the first layout shown.
A label can reference an `ElementId` so it follows that element's visibility. Its optional `Width` sets the wrap width in scene metres.

Point clouds have a collapsible minimap showing their XY footprint and the camera heading. Colored point cloud inputs keep their source RGB.
A viewer snapshot can also contain `PointColors`, a dictionary using scene geometry IDs and base64 RGB triplets in vertex order,
and `Panoramas`, a list with `ElementId`, XYZ `Position` in scene metres, and a base64 `Jpeg`. Use a 2:1 equirectangular JPEG with its
centre looking along +X, or set `YawDegrees` to turn the photo about +Z. Select a photo station on the minimap. Drag the image or use the
arrow keys to look around, and use the wheel to zoom. Arrows inside the photograph move to other scan stations and retain the current
heading. The minimap remains available while the photo panel is open. The generated HTML embeds the photographs.
Calibrated, unmasked E57 spherical photographs linked to a scan by GUID use their own camera pose.
A camera with a translation and no rotation keeps that position and uses the file axes.
The CLI preserves the angular coverage in the embedded panorama; uncovered directions are black.
Encoded E57 images over 16 MiB and photos outside the decoder pixel limits are not imported.

Use **Enlarge** to expand a panorama. Pick a minimap size, drag the plan to pan it and use the wheel or the zoom buttons to change its scale.
Use **Intensity** to view the scan points from the panorama's station, shaded by their measured laser signal.
Viewer JSON can carry `PointIntensities` as base64 display-intensity bytes keyed by point geometry id, one byte per vertex.
Zero indicates a missing measurement. A panorama's optional `IntensityJpeg` is used where the measured points are unavailable.
The blue spheres mark camera positions in the 3D view. Click a sphere to open its panorama. Use **Panorama spheres in 3D**
on the minimap to hide or show the spheres. The spheres follow the selected height band and the model's visibility.
The **+** beside the level list starts a level from two clicks in a panorama, lower elevation first. Each elevation comes from the
sampled scan point at that location. Selecting a level filters the map points and stations to that height range. Clear station groups
separated vertically by more than 2 m can create levels automatically. Use **All heights** to return to the full plan. Level ranges
are saved in the browser for that HTML file when local storage is available.

Click a point to select its scan. Zoom anchors to the point under the cursor, and so does an orbit when
nothing is selected. The distance tool snaps to nearby visible
scan points. The **White** display mode and the opacity slider also apply to clouds. Section planes and both
section box modes clip points and meshes together. Wireframe and surface textures apply to meshes.

- Left click selects, Ctrl+click adds or removes, a click on empty space clears the selection.
- To turn an object, select it and drag with the left button (or Shift+middle): the view orbits around the selection while
  its centre is in view, and around the point under the cursor when nothing is selected.
- Middle or right drag pans; the wheel or a trackpad pinch zooms towards the cursor and, notch by notch, through a
  surface.
- A double click zooms to an object, a double middle click fits the whole model. On a touch screen one finger orbits, two
  pan and zoom.
- Drag the view cube to orbit. Its faces, edges, corners and arrows show the selection, or the whole model when nothing
  is selected, from that side.
- Shift+left drag selects with a box: left to right selects objects fully inside, right to left selects objects it touches.
- A right click without moving opens the context menu.
- H hides the selection, I isolates it, Shift+H shows everything, F zooms to the selection (or fits the model), Esc
  stops the viewpoint tour, closes the open menu or popup, clears the measurement, or clears the selection. Each
  Esc press handles one action.

In the **Sections** panel, enable **Fill cut faces** to fill the cross-sections of consistently wound, closed meshes.
The fill is visual. Picking and measurement continue to use the source geometry. Large models take extra work while
fill is enabled.

Turn a section box around Z with the blue ring or the **Rotation around Z** slider. Face handles resize along the
box's rotated axes. Fitting a new box or restoring a saved section starts from its axis-aligned bounds.
