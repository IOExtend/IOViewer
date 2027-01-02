# Changelog

All notable changes are documented here. The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project follows [Semantic Versioning](https://semver.org/spec/v2.0.0.html); versions before 1.0 may change the
API between minor releases.

## [Unreleased]

### Added

- Viewer navigation: Shift+middle drag orbits, as in Revit and Navisworks; a double click zooms to an object and a double
  middle click fits the model; two fingers pan and zoom on a touch screen; a dot marks the point an orbit turns about.
- The view cube can be dragged to orbit, and two buttons turn a top or bottom view by 90°.
- An orbit turns about the selected objects while their centre is in view, as in Revit, wherever the drag starts.

### Changed

- The view cube is larger and its arrows always show. From a view between faces they stop at multiples of 45°; on the top
  and bottom, left and right lead to the side faces. Faces, edges, corners and arrows now fit the selection, or the whole
  visible model when nothing is selected, instead of turning about wherever the camera target was left.
- Update the CLI to RvtIO.Scene 0.11.0 for schema-based Revit project decoding, display parameter values, and corrected group-template and family geometry handling.

### Fixed

- Viewer navigation no longer depends on a stale camera target. A pan keeps the grabbed point under the cursor instead of
  moving the model by a millimetre or out of sight, and keeps the bounding box of the model in view. The wheel zooms at a
  steady pace up to a surface and through it, unless hardly anything would be in view behind it, and zooming over empty
  space heads for the visible geometry nearest to the cursor.
  An orbit over empty space beside a detail no longer sweeps the camera across the site, and inside a model it turns about
  what is seen near the cursor instead of a point just in front of the camera.
- A trackpad pinch zooms as far as the fingers move, and a wheel notch in Firefox zooms as far as in Chromium.
- Saved views from straight above, or with a tilted horizon, can be orbited and turned with the view cube.
- A second click on a view cube arrow during its turn adds up instead of reaching the model, and the cube no longer acts
  in 2D mode. The projection button is lit only in the orthographic view.
- Switching from orthographic to perspective after zooming no longer puts the camera inside the model.
- Zooming to a low element in 2D no longer hides what is above it.
- The streaming viewer no longer takes the far side of a box around the camera for the surface under the cursor.
- Refresh picks and measurement snaps on overlapping lines when global opacity crosses between 100% and a lower value.
  The offline viewer applies line material opacity as well as global opacity and ignores fully transparent lines when picking.

- Keep unscoped text annotations from additional federated viewer snapshots, applying their model placement and preserving element and model associations, including free labels when toggling linked files.

## [0.4.6] - 2026-12-29

### Added

- `ClusterSourceWriter.WriteProperties` writes the element property records on their own, so a host can show the model
  before the properties are ready.
- `HtmlViewerOptions.BinaryScratch` takes a caller-owned, seekable stream in which the exporter keeps the binary geometry
  block while it writes the page, so a large export need not hold the block in memory. The page is the same as without it.
- In the streaming viewer, a host can set `globalThis.IOVIEWER_LOAD_PROPERTIES(elementId, signal)` to supply the
  property groups of the selected element. `meshStorage.js` exports `buildLocalMeshPackageFromHandle`, which builds the
  local mesh pages from an OPFS file handle and can pass the pages to a pool of module workers
  (`buildWorkerPage`, `overviewReady`).

### Changed

- The element list of the streaming viewer may take up to 480 MiB instead of 64 MiB, so models with several hundred
  thousand elements open.
- The streaming viewer builds its pages with up to 20 workers instead of 12, those of the full resolution too.
- OBJ face compaction shares corners with the same source vertex and identical normalized direction,
  even when the normal records differ. Distinct directions and vertex records remain separate.
- Parse OBJ position and normal indices directly from token spans, avoiding temporary index strings on slash-separated references.

- The HTML and clustered mesh exporters read the vertices, indices, normals and texture coordinates of each geometry once
  while they validate it and measure the scene bounds, and copy the lists they write to arrays once, so scenes that keep
  geometry in scratch storage are read far less often. The pages written are unchanged.
- Building local mesh pages for the streaming viewer decodes shared meshes once per instance page, reuses page buffers,
  writes attributes at their final offsets, batches small uploads and property writes, and refines small pages in bounded
  batches. Surplus transfers are released while the camera moves.
- The CLI distributes the point limit across the stations of a large E57 file with spherical photos instead of filling it from the first scans.
- When E57 sampling falls back to the point limit in file order, the CLI explains why and warns that later scans may be underrepresented.

### Fixed

- The streaming viewer draws both sides of a surface, as the standalone page does. Open sheets such as tree crowns, and faces
  wound away from the camera, were invisible from behind. Selection and measurement hit them from behind as well, and of
  two faces in one plane they take the later one, which is the one drawn. The nearer of two transparent faces stays on
  top, whichever way they are wound.

- The streaming viewer no longer reads and drops the same small pages without end when a larger page does not fit in its
  memory. A very large model could keep loading for good.
- A page whose frame has no size yet when it starts, such as an `iframe` the browser has not laid out, no longer stays
  empty: the first fit of the camera waits for the size instead of moving the camera to infinity.

- Reject an invalid or not-yet-defined OBJ position index in a face, line or point record instead of silently emitting partial geometry or accepting forward references in the same object. Optional unusable corner normals retain the position-only fallback.

- `JsonViewerImporter.Load` rejects a file whose `Kind` holds bytes that are not UTF-8 with `InvalidDataException`, as it
  does other damaged JSON. It threw `InvalidOperationException` from the JSON reader, which `Load` does not document.
- `GlbViewerImporter.Load` rejects a damaged GLB with `InvalidDataException`. A JSON or BIN chunk length of 2 GiB or more
  failed with `ArgumentOutOfRangeException`, a length the file does not hold allocated the declared size (up to 2 GiB from
  a 20-byte file) before failing, a truncated file escaped as `EndOfStreamException`, broken JSON as a JSON reader
  exception, and a missing value or a value of the wrong JSON type (for example a string in `baseColorFactor` or a node
  translation, or an accessor without `count`) as `InvalidOperationException` or `KeyNotFoundException`. Chunk lengths
  are now checked against the declared GLB length and, on a seekable stream, the bytes left; the chunks must end exactly
  at the declared length and be a multiple of 4 bytes. A complete chunk of an unknown type is skipped, while a second
  JSON chunk or a BIN chunk anywhere but right after JSON is rejected. JSON that is not valid UTF-8 is rejected instead
  of having its bytes replaced. An error from the caller's stream keeps its own type, and a valid BIN chunk read from a
  forward-only stream is held once; its JSON chunk reaches the parser as one array, so it is not copied again for
  parsing.
- Keep unnamed OBJ object and group declarations as separate selectable elements, matching IOScene.Formats.
- GLB import reads a forward-only stream and a stream that starts after other data; the BIN chunk was found from the
  stream position. `POSITION` and `NORMAL` accessors that are not float VEC3, such as quantized ones, give a
  `NotSupportedException` instead of misread geometry or a misleading buffer error.
- GLB import accepts exact integer values in decimal and exponent notation for standard scene, primitive and accessor fields,
  without rounding fractional values to integer indices or changing the private element ID convention.
- OBJ import rejects a `v` record it cannot read with `InvalidDataException` instead of dropping it, which made every
  later face use the wrong vertices.
- Interpret GLB constant material alpha using OPAQUE, BLEND and MASK (with alphaCutoff) instead of always blending; texture and vertex alpha masking remain unsupported. Fully transparent triangles no longer intercept picks.
- Keep GLB point primitive RGB from COLOR_0 in the viewer and JSON, including indexed point order and linear material color factors.
  A point primitive whose COLOR_0 accessor is missing, has a count that differs from POSITION, is not VEC3 or VEC4, or uses an
  unsupported component type (including non-normalized integer colors) is rejected with an error.

- OBJ import retains authored face corner normals when every corner has a usable normal, including hard edges and concave faces.
- OBJ import retains lines and points alongside faces, with all topologies of an object or group sharing its element identity.
- OBJ import triangulates small concave faces without filling their notches, preserving face winding.
- OBJ import joins continued vertex, face and object/group records and ignores inline comments in numeric records.
- COPC point clouds using LAS point formats 6–8 now import all points from each node, up to the existing viewer limit, with PclIO.Scene 0.1.4.

## [0.4.5] - 2026-12-19

### Added

- The CLI opens Revit families (`.rfa`) through `RvtIO.Scene`. When some of a family's geometry cannot be read, it
  prints `Warning: Family geometry is incomplete.` and the HTML page shows an **Incomplete geometry** banner. Viewer
  JSON keeps the mark in `ViewerDocument.GeometryIncomplete`.
- An HTML page of a family carries its types (`ViewerDocument.FamilyTypes`): their parameters, and for each type its
  meshes or the reason it has none. Viewer JSON, `.ivmesh` and `--add` outputs keep the saved type only, and the CLI
  prints `Warning: Family types are not carried to this output.`
- With two or more types, the viewer opens a **Family type** panel. Choosing a type shows its geometry and parameters,
  or says why it has no geometry; selection, measurement, sections and fitting see the chosen type only.
- On a page with family types, the vertex positions are written as float32 and the viewer keeps them: on the 1/1024 m
  grid a vertex moved by up to half a millimetre and the narrow facets of circles folded into dark lines. Each material
  is drawn slightly nearer than the one before it, by units of the depth buffer, so that faces of two parts that coincide
  (a flange bore on the ring it sits on) do not alternate between the two per pixel. The later material shows on a shared
  face. Without a graphics card some such faces still show as dashes at a grazing angle.
- A page with family types is shaded like Revit's shaded view, with a light fixed to the view that was fitted to
  Revit's pictures of a family, and a part with no material is grey 127. Highlight, tint and white mode look as on
  other pages. Other pages are written and drawn as before.
- The standalone and streaming viewers have a language picker for eleven languages: English, Russian, Spanish, German,
  French, Portuguese, Italian, Japanese, Korean, and simplified and traditional Chinese. **Auto** follows the browser's
  language preferences, with English as the fallback (#82).
- Clustered mesh pages can be built in and read from browser-local storage (OPFS). The cluster source writer accepts a
  seekable stream, and the streaming viewer reads mesh, shape and property ranges from local files without network
  requests (#81).
- A GLB with Revit source IDs can be linked to a CSV of its elements. The viewer shows the rows in a table that can be
  searched, filtered and grouped by category, with quantity totals, and downloads the matching rows as CSV (#98). When
  both files give a `uniqueId`, rows whose `uniqueId` differs from the GLB element are reported and left out (#99).
- The CLI opens Navisworks published models (`.nwd`) through `NwcIO.Scene`, as it opens `.nwc`. `.nwf` files are
  still rejected (#108).
- GLB import keeps all seven glTF primitive modes in the scene and the HTML page. `.ivmesh` sources hold triangles
  only: the CLI reports the point and line placements it skips, and they no longer move the export origin or change
  the triangle precision (#112).
- GLB import reads positions, normals and indices from sparse accessors and from zero-filled accessors without a buffer
  view, checks accessor ranges, limits decoded zero-filled data to 256 MiB, and reports files that require Draco
  compression (#113).

### Fixed

- A large standalone page no longer closes Chromium with an out-of-memory error when focus moves from the model search
  to an element row: the page removes its binary geometry script once it has read it (#101).
- OBJ import reads tokens separated by tabs as well as spaces. A tab after `v`, `f`, `o` or `g` no longer drops the
  vertex, face or object, which shifted the face indices after it, and an indented `o`/`g` line keeps its name.
- The CLI stops with exit code 1 before writing anything when the output or the `--json` file is the same file as an
  input (`<input>`, `--add` or `--bcf`) or as the other output (#79). It used to replace the source model with the page,
  or write the JSON over the page it had just exported. Different spellings of a path, links on it, hard links, the
  Windows verbatim and device prefixes and Windows 8.3 short names, also of a file or folder the export would create,
  count as the same file.

## [0.4.4] - 2026-12-03

### Fixed

- Standalone HTML follows point indices and keeps each selected point's color and intensity.
- Unused vertices in indexed points and lines no longer affect framing.

## [0.4.3] - 2026-12-02

### Added

- Standalone HTML renders native CAD line geometry alongside meshes and points and adds a top-down 2D view.
- CAD labels support rotation, wrapping and element visibility. Drawings with paper layouts can switch between sheets and model space.
- Viewer JSON preserves annotations, sheets and the initial sheet selection.

## [0.4.2] - 2026-11-27

### Changed

- The .NET tool downloads about 11 MB on Windows x64, 10 MB on Linux x64 and 13 MB on macOS ARM64.
  Other supported platforms receive the portable package. Installation requires the .NET 10 SDK or later.
  The CLI runs on .NET 8 or rolls forward when a newer runtime is available.

## [0.4.1] - 2026-11-26

### Added

- Standalone HTML exports render point clouds alongside triangle meshes, with source RGB and measured intensity
  when available. The CLI imports point-cloud formats through `PclIO.Scene` 0.1.3, including legacy Leica LGS and LGSx.
- The CLI exports registered Leica, FARO FLS and E57 panoramas. Legacy Leica JPEG XR panoramas require Windows.
  View the photos from their scan poses or switch to measured laser intensity when the source provides it.
- Open scan panoramas from 3D station markers or the minimap, and move directly between stations. The minimap supports
  zooming, panning and manual or automatic height levels.
- Select, hide or isolate scans in the viewer. Distance measurement snaps to visible points, and orbit and zoom can
  anchor on them. Point clouds share the section planes, section box, white mode and opacity controls with meshes.
- Export clustered mesh sources as `.ivmesh` for a local, streamed viewer of large BIM scenes with shared repeated meshes.
- Direct `.rvt` imports include building storeys and straight, circular and multi-segment grid axes through `RvtIO.Scene` 0.5.1.
- `ioviewer` reads Navisworks `.nwc` caches through `NwcIO.Scene` 0.13.0.
- Standalone HTML opens with the section box or cutting planes saved in `ViewerDocument`.
- Change or reset the viewport background color from the display menu.
- Saved viewpoints can restore clipping, hidden elements and linked-file checkboxes. The viewpoint list and the
  tour both use the saved state.
- Keyboard navigation and visible focus in the model tree and context menu.
- Select multiple elements in the model tree and open the viewer context menu from its rows.
- Filter the model tree by source model, level and category, and optionally isolate the matches in 3D.
- Export explicitly placed source models together in one standalone HTML viewer with independent visibility.
- Import BCF 2.1 topics and open their cameras, clipping and matched components in the offline viewer.
- Preview distance measurement points and snap to visible vertices, edge midpoints and edges near the pointer.
- Use each instance's projected size for orbit detail when the measured frame budget has room.
- Fill cut faces of closed meshes on demand and rotate the section box around Z with a ring or slider.
- Compute hard clashes and surface clearances between categories in the CLI with IOCoord, and export the results to HTML or JSON.

### Fixed

- Keep the CLI tool package within the NuGet.org upload limit by excluding SkiaSharp native debug symbols.
- Preserve all 64 bits of element IDs in HTML properties, Copy Id, clash results and 4D tasks.
- Report the required byte count and the limit when an HTML export exceeds its binary buffer capacity.
- Save HTML to a temporary sibling file and replace the destination after a complete write. Report invalid coordinates,
  duplicate element IDs, missing textures and conflicting legacy mesh arrays before publishing the output.
- Virtualize long clash lists. Show the existing localized messages for malformed model metadata and scenes without
  drawable geometry, and set the model title when WebGL 2 is unavailable.
- Keep close geometry visible and pickable in kilometre-scale models. Orthographic wheel zoom changes the
  magnification around the cursor while keeping the camera at the same depth.
- Speed up picking in large instanced models by skipping the trailing instances outside the pick tile.
- Keep the toolbar and model warning usable in narrow windows. Localize element counts and label unavailable menu actions.
- Close the context menu on viewer shortcuts and let Esc stop a viewpoint tour without clearing the current work.
- Preserve an active section box when reopening its controls, stabilize edge-on plane rotation, and fix view cube interaction.

## [0.3.1] - 2026-11-13

### Fixed
- `ioviewer`: an output that cannot be written (a locked file, a read-only folder, a folder where the file should be or
  a file where its folder should be) ends the run with `Error: Failed to export` and exit code 3 for the page, the
  JSON output and the `--json` file alike. Before, only the page caught rejected data, and an I/O error ended the tool
  with an unhandled exception.
- `ioviewer --serve`: when the preview server cannot start (a port in use or out of range) or fails while serving, the
  tool exits with the new code 5 after printing the error; the output has been written. Before, it exited with 0, or 4
  for an engine error.
- `JsonViewerExporter.Save` serializes the data once before it opens the file, so data the serializer rejects (such as
  a non-finite coordinate) leaves an existing file as it was, as the HTML export already did; before, the file was
  emptied first. The file is still rewritten in place and keeps its permissions. The JSON outputs of `ioviewer`
  (`-o *.json`, `--json`) get this too, and its export error names the output that failed:
  `Error: Failed to export '<input>' to '<output>': ...`.

## [0.3.0] - 2026-11-13

Version 0.3.0 builds the viewer on the scene model of the [IOScene](https://github.com/IOExtend/IOScene) package
(`IOScene` `[0.1.0, 0.2.0-0.0)`, a new dependency of the `IOViewer` package). This is a breaking change of the
library API. What breaks for existing users:

1. The model types move to namespace `IOScene` with `Scene*` names, `ViewerClash*` included; `doc.Elements` becomes
   `doc.Scene.Elements`, and the members in the table below change.
2. The documented quick start (a `ViewerMesh` with its own vertices) becomes `SceneDocument.AddMesh`.
3. Written JSON has a new shape. IOViewer 0.2.0 reads a 0.3.0 file as an empty document with exit code 0, because it
   ignores unknown members.
4. A page regenerated from an old snapshot shows each mesh without an element as an element (in the element count, the
   tree and hide).

Not broken: loading 0.1/0.2 JSON, existing HTML pages, the `ioviewer` arguments, the importer to exporter pipeline
(`GlbViewerImporter` to `HtmlViewerExporter`, `ViewerDocument.Title`) and the one-package install (`IOScene` comes with
the `IOViewer` package). The `IOViewer.Cli` tool only gains inputs.

### Migration from 0.2.0

| 0.2.0 (`IOViewer.Model`) | 0.3.0 |
|---|---|
| `Vector2d`, `Vector3d`, `BoundingBox3d`, `Transform3d`, `RgbaColor` | the same names in namespace `IOScene` |
| `Vector4d`, `Quaterniond` | removed, no replacement |
| `ViewerDocument.Elements`, `Meshes`, `Geometries`, `Materials`, `Textures`, `Viewpoints`, `ClashTests` | `ViewerDocument.Scene.Elements`, `Instances`, `Geometries`, `Materials`, `Textures`, `Viewpoints`, `ClashTests` |
| `ViewerDocument.SourcePath`, `Author`, `CreatedAt`, `Application` | `Scene.Models[0].Path`, `Author`, `CreatedAt`, `Application` |
| `ViewerDocument.Grids` (one grid system) | `Scene.Grids` (a list of `SceneGridSystem`, each with `ModelId`) |
| `ViewerDocument.TimeLiner` | `Scene.Schedules` (a list of `SceneSchedule`) |
| `ViewerDocument.LinkedFiles` (`ViewerLinkedFile` `Name`, `Path`, `Visible`) | `Scene.Models` (`SceneModel` with a unique `Key`, `Name`, `Path`); `Visible = false` is the model's key in `ViewerDocument.HiddenModelKeys` |
| `ViewerDocument.BoundingBox`, `ComputeBoundingBox()` | `Scene.ComputeBounds()` |
| `ViewerDocument.Title` (default `3D BIM Model`) | kept; it reads and writes `Scene.Title` (default empty) |
| `ViewerDocument.SectionPlanes`, `SectionBox`, `ViewerSectionPlane`, `ViewerSectionBox` | kept; their `Vector3d` is `IOScene.Vector3d` |
| - | `ViewerDocument.Scene`, `ViewerDocument.HiddenModelKeys`, `new ViewerDocument(SceneDocument)` |
| `ViewerElement` | `SceneElement` |
| `ViewerElement.LinkName` | `SceneElement.ModelId`, the id of a `SceneModel` |
| `ViewerElement.Level` (a string) | `SceneElement.LevelId`, the id of a `SceneLevel` in `Scene.Levels` |
| `ViewerElement.Properties`, `AddProperty(group, name, value)` | `ScenePropertySet` in `Scene.PropertySets` (`Name` = group), referenced by `SceneElement.PropertySetIds`; each `SceneProperty` has a `SceneValue` (`SceneValue.FromText` for a string) |
| `ViewerElement.MeshIndices`, `ViewerElement.BoundingBox` | removed; `SceneInstance.ElementId` links an element to its geometry |
| `ViewerMesh` | `SceneInstance`, which places a `SceneGeometry` for an element |
| `ViewerMesh.Vertices`, `Indices`, `Normals`, `UVs` (own geometry) | a `SceneGeometry` placed by one instance; `SceneDocument.AddMesh` adds both and the element |
| `ViewerMesh.ElementId` (optional) | `SceneInstance.ElementId` (required: every instance belongs to an element) |
| `ViewerMesh.GeometryId`, `Transform`, `MaterialId`, `Name` | `SceneInstance.GeometryId`, `Transform`, `MaterialId`, `Name` |
| `ViewerMesh.Color`, `ViewerMesh.Opacity`, `ViewerMaterial.Opacity` | the alpha of `SceneInstance.Color` or `SceneMaterial.Color`, the only opacity |
| `ViewerMesh.TextureIndex`, `ViewerMaterial.TextureIndex` | `SceneMaterial.TextureId`, the id of a `SceneTexture` |
| `ViewerMesh.Id`, `BoundingBox`, `ComputeBoundingBox()` | removed |
| `ViewerGeometry` | `SceneGeometry`, with `Topology` (`Triangles`, `Lines`, `Points`); empty `Indices` means non-indexed |
| `ViewerMaterial` | `SceneMaterial` |
| `ViewerTexture` (`Base64Data` string) | `SceneTexture` (`Data` bytes) |
| `ViewerGridSystem`, `ViewerGridLine` | `SceneGridSystem`, `SceneGridLine` |
| `ViewerViewpoint`, `ViewerCamera`, `ViewerProjection` | `SceneViewpoint`, `SceneCamera`, `SceneProjection` |
| `ViewerTimeLinerSchedule` | `SceneSchedule`; `GetOverallStart()` and `GetOverallEnd()` are removed |
| `ViewerTimeLinerTask`, `ViewerTimeLinerTaskType` | `SceneTask`, `SceneTaskType` |
| `ViewerTimeLinerTask.AttachedElementIds` | `SceneTask.ElementIds` |
| `ViewerTimeLinerTask.AttachedSetName` | removed |
| `ViewerClashTest`, `ViewerClashResult`, `ViewerClashStatus` | `SceneClashTest`, `SceneClashResult`, `SceneClashStatus` |
| `ViewerClashResult.Distance` (`double`) | `SceneClashResult.Distance` (`double?`, null when the source does not report it) |
| constructors with parameters (`new ViewerViewpoint(name, camera)` and others) | object initializers |

### Added
- `HtmlViewerExporter.Save`, `Export` and `ExportToString` take a `SceneDocument` too.
- `JsonViewerImporter` and the `ioviewer` tool read three kinds of JSON: viewer JSON (`"Kind": "ioviewer"`), IOScene
  scene files (`"Kind": "ioscene"`) and IOViewer 0.1/0.2 snapshots (no `Kind`). In a snapshot, meshes that share an
  `ElementId` no element has get one element with that id, and each other mesh without an element gets one of its own.
  A newer format, a missing or wrong `Format` and an unknown kind are rejected with `InvalidDataException`.
- The HTML viewer shows `SceneElement.SourceId`, the element's id in its source format (such as a Revit UniqueId or an
  IFC GlobalId), as its own row in the properties panel ("Source ID" / "ID источника"), and the model tree search finds
  it. It is written to the page's element list only when set.
- The `ioviewer` tool reads IFC (`.ifc`, `.ifczip`) through `IfcIO.Scene` 0.11.1 and Revit (`.rvt`) through
  `RvtIO.Scene` 0.4.0. The model key is the file name; the title is the IFC project name, or the Revit file name. What
  the engine could not convert (such as an element without geometry) is printed to standard error as one warning or
  error per kind with its count. When the engine reported an error (elements may be missing), the requested output
  (the page, the JSON or both) is still written and the tool exits with code 4. The `IOViewer` library still references no engine; only the `IOViewer.Cli` tool
  package ships IfcIO, RvtIO and their dependencies (see `THIRD-PARTY-NOTICES.md`).

### Changed
- `JsonViewerExporter` writes viewer JSON format 2: `{ "Kind": "ioviewer", "Format": 2, "Scene", "SectionPlanes",
  "SectionBox", "HiddenModelKeys" }`, with the scene in the encoding of IOScene's `SceneJson`.
- `GlbViewerImporter` and `ObjViewerImporter` return documents whose scene has one model and passes
  `SceneDocument.Validate()`.
- The viewer draws triangles only: instances of line or point geometry are skipped, and the `ioviewer` tool prints a
  warning with their number.
- Opacity is a colour alpha byte, so an opacity that is not a multiple of 1/255 is rounded (0.35 becomes 89/255).
- In an IOViewer 0.1/0.2 snapshot, an element `LinkName` that matches no linked file becomes a model of the scene, so
  a page made from the snapshot lists it in the linked files panel, where its elements can be hidden.
- The documentation states the model's units and axes: all coordinates and lengths are in metres, with Z up.
- A clash distance is nullable. The page writes `null` for a distance the source does not report and the clash list
  shows no distance for it, where it showed 0. A 0.1/0.2 snapshot keeps the distance it has (0 when it has none).
- `GlbViewerImporter` converts a material's base colour factor from glTF's linear values to sRGB. Imported GLB colours
  look lighter than in 0.2.0, which is now correct. The alpha stays linear; every channel is now rounded to the nearest
  byte, where it was truncated.
- A 4D task of a type this version does not know is shown as a construct task; it was left out of the schedule.
- The properties panel shows the property sets of an element that have the same name as one group, and a property name
  that repeats in a group gets a numbered suffix (`Height (2)`), so no property is lost. Elements that share an id,
  which `SceneDocument.Validate()` rejects, show the properties of all of them.

## [0.2.0] - 2026-11-12

### Fixed
- `JsonViewerImporter` keeps grid lines, 4D tasks with their attached element ids and child tasks, clash results,
  element properties and element mesh indices; they were silently dropped on load.
- The `IOViewer` package now includes the XML documentation file, so existing API comments show in IntelliSense.
- The release workflow runs only for version tags again, fails on any `gh release` error and no longer overwrites assets of an existing release.
- `tools/pack-release.ps1` fails when creating the source archive fails.
- Documentation no longer claims `.mtl` material support or mesh simplification, neither of which exists.
- The logo on the documentation site no longer covers half of the page; it is sized to the navigation bar.
- `GlbViewerImporter` and `ObjViewerImporter` create elements: one `ViewerElement` per GLB node that draws a mesh
  (category `GLB`) and per OBJ object or group (category `OBJ`), so converted models have a model tree and can be
  selected, hidden and isolated. Each OBJ mesh keeps only the vertices its faces use instead of every vertex read so
  far, and a face that references a vertex not yet read throws `InvalidDataException` on load.
- A document without elements (built through the API or loaded from older JSON) can still be listed, selected, hidden
  and isolated in the HTML viewer: meshes that share an `ElementId` appear as one element with that id, which 4D tasks
  and clashes match, and each other mesh appears on its own with its mesh id and name, as in 0.1.0. The document itself
  is not changed.

### Added
- A new HTML viewer built on three.js 0.186.1, embedded in the page, which still works offline without network requests:
  - floating panels (model tree with search, properties, views, sections, clashes, 4D, linked files), a toolbar with
    labelled groups, a status bar with selected and total counts, and a context menu;
  - Navisworks-style mouse: orbit around the point under the cursor, pan with the middle or right button, zoom to the
    cursor, Ctrl+click, window (left to right) and crossing (right to left) box selection; hotkeys H, I, Shift+H, F, Esc;
  - a view cube drawn from the camera orientation, with face clicks, 90° arrows and a home button;
  - up to six section planes moved and rotated with an in-scene gizmo, or a section box that keeps or cuts its inside,
    with face handles, a centre handle and a box around the selection;
  - distance measurement, display modes (materials, textures, white, wireframe), grid lines, global opacity,
    perspective or orthographic camera and fullscreen;
  - saved viewpoints with a tour, a clash list that flies to the clash and selects both elements, a 4D schedule player
    and linked-file visibility;
  - Russian or English interface, chosen from the browser language;
  - a message instead of a blank page when the browser has no WebGL 2, the model data cannot be read, the graphics
    context is lost or the model has more objects than the GPU can address.
- Shared geometry: `ViewerDocument.Geometries`, `ViewerGeometry`, `ViewerMesh.GeometryId`, `ViewerMesh.Transform` and
  the `Transform3d` affine transform. The HTML exporter writes each shared geometry once and also writes meshes that
  are exact translated copies of each other once.
- `ViewerClashResult.Element1Id` and `Element2Id`. The viewer selects clashing elements by Id, and by name only when the
  name is unique.
- The HTML exporter writes the projection of saved viewpoints, so orthographic viewpoints open orthographic.
- `THIRD-PARTY-NOTICES.md` with the three.js license, included in the NuGet packages and the release archives.
- A CI job for the viewer: it rebuilds the bundle, checks that the committed `dist/viewer.js` matches the sources and
  runs the unit and Playwright end-to-end tests. Dependabot also updates the viewer's npm packages.
- Links to the DeepWiki overview of the repository in the README and on the documentation site.

### Changed
- `GlbViewerImporter` keeps node transforms and shared meshes (one `ViewerGeometry` per mesh primitive, one
  `ViewerMesh` per node that uses it) and converts glTF's Y-up to the viewer's Z-up, so GLB models no longer lie on
  their side. A node hierarchy that is not a tree (a node referenced twice, or a cycle) now throws
  `InvalidDataException`.
- `HtmlViewerExporter` throws `InvalidDataException` for indices outside a mesh's or geometry's vertices, a
  `GeometryId` that is not in the document, a duplicate geometry id or a mesh with both a `GeometryId` and its own
  vertices, instead of writing broken geometry. `Save` checks these references before it opens the file, so reference
  validation failures leave an existing file as it was, and the CLI reports such input with exit code 3.
- `HtmlViewerOptions.MaxMeshVertices` defaults to no limit (was 5,000,000) and no longer cuts the model silently: when a
  lower limit leaves meshes out, the viewer shows a banner with the number of meshes written.
- The HTML payload uses format 3: one base64 binary block, positions quantized to 16-bit steps of 2⁻¹⁰ m (error at most
  0.49 mm, 0.85 mm for rotated shared geometry) and octahedral 16-bit normals. Geometry larger than about 64 m, and
  shared geometry that any instance scales up, stays 32-bit float. For a real 746 MB IFC water-supply model (via GLB)
  the page is 44.4 MB, about the size 0.1.0 wrote (44.1 MB) although it now also carries normals; with
  32-bit float positions and normals it would be 57.5 MB. The HTML is written to the output stream as it is produced.
- The viewer merges geometry into spatial chunks per material and keeps per-object state (hidden, selected, tint) in a
  texture, so hide, isolate, selection and 4D colouring never rebuild geometry. When merged data would exceed
  384 MiB, repeated shapes are drawn as instanced copies in spatially bounded cells instead.
- Measured on an integrated 2-CU AMD GPU: a model of 200,000 elements and 19.2 million triangles opens in about 1.3 s,
  orbits at 30 fps at full detail (60 fps on an RTX 4080), draws a full frame in 30.3 ms and shows a click, hide or
  show all in about 52 ms, using about 327 MB of GPU memory. A model of 1,000,000 elements opens in about 2.2 s, draws
  a full frame in 0.21 s and uses about 88 MB of GPU memory; it orbits at 20 fps (95th percentile), picking an object
  takes about 22 ms and a still frame costs about 23 ms of CPU time.
- Transparent objects are sorted back to front per chunk or cell, not per object.
- Package descriptions and documentation say "no external dependencies, works offline" instead of "zero-dependency".
- Tests run on both .NET 8 and .NET 10.
- `global.json`, CI workflows and repository settings follow the shared IOExtend conventions: SDK 10.0.100 without prerelease, NuGet vulnerability audit, Dependabot, LF line endings, issue and pull request templates.
- Copyright holder is `mahach666` in the license, package metadata and README.
- README and documentation state that IOViewer is not affiliated with Autodesk.
- `SECURITY.md` and `CONTRIBUTING.md` describe supported versions, security scope, development setup and the clean-room policy.
- `CONTRIBUTING.md` describes the viewer toolchain (Node.js 24, `npm ci`, `npm run build`, `npm test`, `npm run e2e`,
  manual `npm run perf`).

### Removed
- The turntable (automatic 360° rotation) of the old viewer.
- The previous hand-written WebGL viewer template, replaced by the three.js viewer.

### Known limitations
- `HtmlViewerExporter.Save` can truncate an existing output file before rejecting NaN or infinity in coordinates or
  metadata. Output replacement is not atomic.

## [0.1.0] - 2026-11-11

### Initial Release
- **Pure Managed 3D BIM & CAD Viewer Library (`IOViewer`)**:
  - Independent intermediate BIM/CAD document representation (`ViewerDocument`, `ViewerElement`, `ViewerMesh`, `ViewerMaterial`, `ViewerTexture`).
  - Standalone, zero-dependency self-contained interactive 3D WebGL HTML Viewer exporter (`HtmlViewerExporter`).
  - Packed binary Base64 geometry encoding (`Float32Array` positions and `Uint32Array`/`Uint16Array` indices) for ~3x payload reduction over JSON.
  - Relative-To-Center (RTC) coordinate shifting to eliminate WebGL 32-bit floating point precision jitter on large georeferenced coordinates.
  - Interactive 3D **ViewCube** with orientation faces and directional navigation arrows.
  - **Sectioning Suite**:
    - Arbitrary section planes with interactive in-scene 3D normal drag gizmo manipulator and direction flip.
    - 6-sided Section Box (bounding box volume, interactive scaling slider, fit-to-selection, and invert clipping mode).
  - **Display Modes**: Material colors with opacity, Diffuse Textures with real-world UV box projection, White/Clay architectural model, Wireframe, and global scene opacity slider.
  - **BIM Data Hierarchy & Navigation**: Category tree with element counts, Linked files panel, instant search with autocomplete and camera focus, properties inspector panel, and selection actions (Isolate, Hide, Show All).
  - **Coordination & Spatial Tools**: 3D spatial grids projection, interactive 3D point-to-point measurement, 4D TimeLiner schedule simulation player with status coloring, and clash detection inspection.
  - **Camera Animations**: Cubic Ease-In-Out transitions, Turntable 360° presentation orbit, and Saved Viewpoints Walkthrough Tour player.
- **File Format Importers**:
  - `GlbViewerImporter`: Load binary glTF 2.0 models (`.glb`) directly into `ViewerDocument`.
  - `ObjViewerImporter`: Load Wavefront OBJ models (`.obj`) into `ViewerDocument`.
  - `JsonViewerImporter`: Load structured JSON model snapshots into `ViewerDocument`.
- **Command Line Interface (`ioviewer`)**:
  - Convert GLB, OBJ, or JSON into self-contained HTML viewers.
  - Optional built-in HTTP preview server (`--serve`).
