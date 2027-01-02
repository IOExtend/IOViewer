import { execFileSync } from 'node:child_process';
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';

export const viewerDir = path.resolve(import.meta.dirname, '../..');
export const fixturesDir = path.resolve(viewerDir, '../../../tests/fixtures/viewer');
export const LARGE_ELEMENTS = 20000;
export const LARGE_CLASHES = 130000;

// Exports a JSON document to test-results/<name>.html with the CLI, as a user would; `options` are extra CLI flags.
function exportHtml(modelPath, name, options = []) {
  // The CLI targets net8.0 and net10.0, so `dotnet run` needs an explicit framework.
  const args = ['run', '--project', '../../IOViewer.Cli', '-c', 'Release', '-f', 'net10.0', '--',
    modelPath, '-o', `test-results/${name}.html`, ...options];
  try {
    execFileSync('dotnet', args, { cwd: viewerDir, stdio: 'pipe' });
  } catch (error) {
    throw new Error(`Exporting ${modelPath} failed:\n${error.stdout}\n${error.stderr}`, { cause: error });
  }
}

// A shared cube with two source elements. One of them draws the cube twice.
function elementTableGlb() {
  const box = largeModel(1).Geometries[0];
  const positions = box.Vertices.flatMap(({ X, Y, Z }) => [X * 3, Z * 3, -Y * 3]);
  const bytes = Buffer.alloc((positions.length + box.Indices.length) * 4);
  positions.forEach((value, index) => bytes.writeFloatLE(value, index * 4));
  box.Indices.forEach((value, index) => bytes.writeUInt32LE(value, (positions.length + index) * 4));
  const json = JSON.stringify({
    asset: { version: '2.0' },
    buffers: [{ byteLength: bytes.length }],
    bufferViews: [{ buffer: 0, byteLength: positions.length * 4 },
      { buffer: 0, byteOffset: positions.length * 4, byteLength: box.Indices.length * 4 }],
    accessors: [{ bufferView: 0, componentType: 5126, count: positions.length / 3, type: 'VEC3' },
      { bufferView: 1, componentType: 5125, count: box.Indices.length, type: 'SCALAR' }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0 }, indices: 1 }] }],
    nodes: [[101, -2, 'wall-101'], [101, -0.8, 'wall-101'], [202, 2]].map(([elementId, x, uniqueId]) =>
      ({ mesh: 0, translation: [x, 0, 0], extras: { elementId, uniqueId } })),
    scenes: [{ nodes: [0, 1, 2] }],
  });
  const metadata = Buffer.from(json.padEnd(Math.ceil(json.length / 4) * 4));
  const header = Buffer.alloc(20);
  header.write('glTF');
  header.writeUInt32LE(2, 4);
  header.writeUInt32LE(28 + metadata.length + bytes.length, 8);
  header.writeUInt32LE(metadata.length, 12);
  header.write('JSON', 16);
  const binaryHeader = Buffer.alloc(8);
  binaryHeader.writeUInt32LE(bytes.length, 0);
  binaryHeader.write('BIN\0', 4);
  return Buffer.concat([header, metadata, binaryHeader, bytes]);
}

// ViewerDocument JSON with `count` small boxes on one shared geometry, in 4 categories, all of type "Segment 50".
function largeModel(count) {
  const v = (X, Y, Z) => ({ X, Y, Z });
  const axes = { XAxis: v(1, 0, 0), YAxis: v(0, 1, 0), ZAxis: v(0, 0, 1) };
  const corners = [v(0, 0, 0), v(0.3, 0, 0), v(0.3, 0.3, 0), v(0, 0.3, 0), v(0, 0, 0.3), v(0.3, 0, 0.3), v(0.3, 0.3, 0.3), v(0, 0.3, 0.3)];
  const faces = [0, 2, 1, 0, 3, 2, 4, 5, 6, 4, 6, 7, 0, 1, 5, 0, 5, 4, 1, 2, 6, 1, 6, 5, 2, 3, 7, 2, 7, 6, 3, 0, 4, 3, 4, 7];
  const elements = [];
  const meshes = [];
  for (let i = 0; i < count; i++) {
    const id = 900000 + i;
    elements.push({ Id: id, Name: `Pipe ${i}`, Category: `System ${i % 4}`, TypeName: 'Segment 50', Level: 'Level 1', MeshIndices: [i] });
    meshes.push({
      Id: i, Name: `Pipe ${i}`, ElementId: id, Vertices: [], Indices: [], GeometryId: 1,
      Transform: { ...axes, Translation: v((i % 200) * 0.5, Math.floor(i / 200) * 0.5, 0) },
      Color: { R: 120, G: 140, B: 160, A: 255 }, Opacity: 1,
    });
  }
  return { Title: 'Large Model', Elements: elements, Meshes: meshes, Geometries: [{ Id: 1, Vertices: corners, Indices: faces }] };
}

// Two boxes on one shared geometry, the first sheared (YAxis (1, 1, 0), as a non-uniform glTF parent scale over a
// rotated child gives), for the instanced-normal check.
function shearModel() {
  const model = largeModel(2);
  model.Title = 'Shear';
  model.Meshes[0].Transform.YAxis = { X: 1, Y: 1, Z: 0 };
  model.Meshes[1].Transform.Translation = { X: 1, Y: 0, Z: 0 };
  return model;
}

// Family type lists put into the META of an exported two-box page (instance 0 at x = 0, instance 1 at x = 1): only an
// .rfa export carries them, so the test pages get them the way the writer would.
const familyType = (name, parameters, instances, refusal) =>
  ({ name, parameters, instances, ...(refusal && { refusal: { code: refusal[0], detail: refusal[1] } }) });
const familyVariants = {
  family: [
    familyType('Small', [['Width', '300 mm'], ['Material', null]], [0]),
    familyType('Wide', [['Width', '1300 mm'], ['Material', 'Steel']], [1]),
    familyType('Missing', [['Width', '2000 mm']], [], ['unsupported-construct', 'sweep']),
  ],
  'family-text': [
    familyType('', [['Width', '300 mm']], [0]),
    familyType('<img src=x onerror="window.__injected=1">', [['</script><b>Note</b>', '<b>"quoted"</b>']], [], ['future-code', '<i>why</i>']),
    familyType('Типоразмер «Ё» "в кавычках"', [['Ширина', '</script>']], [1]),
  ],
  'family-one': [familyType('Only', [['Width', '300 mm']], [0, 1])],
};

// A page with a program of its own for the types other than the saved one, as the writer makes it for an .rfa: the
// program here makes a box from the corners the data block gives a type, refuses type 2 and fails on type 3.
const familyProgram = {
  types: [
    familyType('Small', [['Width', '300 mm']], [0, 1]),
    familyType('Wide', [['Width', '2000 mm']], []),
    familyType('Broken', [], []),
    familyType('Crash', [], []),
  ],
  data: { corners: { 1: [[0, 0, 0], [2, 0.3, 0.3]] } },
  script: `globalThis.familyTypeProgram = (json) => {
  const { corners } = JSON.parse(json);
  const box = (lo, hi) => {
    const positions = [], normals = [], indices = [];
    for (let axis = 0; axis < 3; axis++) for (const side of [0, 1]) {
      const u = (axis + 1) % 3, v = (axis + 2) % 3, first = positions.length / 3;
      for (const [a, b] of side ? [[0, 0], [1, 0], [1, 1], [0, 1]] : [[0, 0], [0, 1], [1, 1], [1, 0]]) {
        const p = [0, 0, 0], n = [0, 0, 0];
        p[axis] = (side ? hi : lo)[axis];
        p[u] = (a ? hi : lo)[u];
        p[v] = (b ? hi : lo)[v];
        n[axis] = side ? 1 : -1;
        positions.push(...p);
        normals.push(...n);
      }
      indices.push(first, first + 1, first + 2, first, first + 2, first + 3);
    }
    return { material: 0, positions: Float64Array.from(positions), normals: Float64Array.from(normals), indices: Uint32Array.from(indices) };
  };
  return {
    count: 4,
    compute: (index) => {
      if (index === 2) return { refusal: { code: 'inconsistent', detail: '7' } };
      if (!corners[index]) throw new Error('no corners');
      return { elements: [{ id: 900000, meshes: [box(...corners[index])] }, { id: 900001, meshes: [] }] };
    },
  };
};`,
};

// Exports the committed fixtures and variants for initial display, clipping, large scenes and damaged data.
export default function globalSetup() {
  for (const file of readdirSync(fixturesDir).filter((f) => f.endsWith('.json'))) {
    exportHtml(path.join(fixturesDir, file), path.basename(file, '.json'));
  }
  exportHtml(path.join(fixturesDir, 'building.json'), 'building-white', ['--white-mode']);
  mkdirSync(path.join(viewerDir, 'test-results'), { recursive: true });
  const csvGlb = path.join(viewerDir, 'test-results', 'element-table.glb');
  writeFileSync(csvGlb, elementTableGlb());
  exportHtml(csvGlb, 'element-table');
  const large = path.join(viewerDir, 'test-results', 'large.json');
  writeFileSync(large, JSON.stringify(largeModel(LARGE_ELEMENTS)));
  exportHtml(large, 'large');
  const depthRange = largeModel(3);
  depthRange.Meshes[1].Transform.Translation.Y = -5000;
  const distant = depthRange.Meshes[2].Transform;
  distant.Translation = { X: 100, Y: 5000, Z: 0 };
  distant.XAxis = { X: 100, Y: 0, Z: 0 };
  distant.ZAxis = { X: 0, Y: 0, Z: 100 };
  const depthRangePath = path.join(viewerDir, 'test-results', 'depth-range.json');
  writeFileSync(depthRangePath, JSON.stringify(depthRange));
  exportHtml(depthRangePath, 'depth-range');
  const orbitDetail = largeModel(4);
  [[-10, 80], [0, 0], [80, 0], [1, 0]].forEach(([X, Y], i) => {
    orbitDetail.Meshes[i].Transform.Translation = { X, Y, Z: 0 };
  });
  const orbitDetailPath = path.join(viewerDir, 'test-results', 'orbit-detail.json');
  writeFileSync(orbitDetailPath, JSON.stringify(orbitDetail));
  exportHtml(orbitDetailPath, 'orbit-detail');
  const shear = path.join(viewerDir, 'test-results', 'shear.json');
  writeFileSync(shear, JSON.stringify(shearModel()));
  exportHtml(shear, 'shear');

  const snap = largeModel(2);
  const v = (X, Y, Z) => ({ X, Y, Z });
  snap.Geometries[0].Vertices = [v(0, 0, 0), v(4, 0, 0), v(4, 4, 0), v(0, 4, 0)];
  snap.Geometries[0].Indices = [0, 1, 2, 0, 2, 3];
  Object.assign(snap.Meshes[1].Transform, {
    XAxis: v(0.09, 0, 0), YAxis: v(0, 0.175, 0), Translation: v(-0.35, -0.35, 1),
  });
  const snapPath = path.join(viewerDir, 'test-results', 'measure-snap.json');
  writeFileSync(snapPath, JSON.stringify(snap));
  exportHtml(snapPath, 'measure-snap');

  const results = path.join(viewerDir, 'test-results');
  const cloud = {
    Kind: 'ioviewer', Format: 2,
    Scene: {
      Kind: 'ioscene', Format: 1, Title: 'Point tools',
      Models: [{ Id: 1, Key: 'fixture', Name: 'Fixture' }],
      Elements: ['Scan', 'Second scan'].map((Name, i) => ({ Id: i + 1, Name, ModelId: 1 })),
      Geometries: [
        { Id: 1, Topology: 2, Vertices: [-2, 0, 0, 0, 0, 0, 2, 0, 0], Indices: [] },
        { Id: 2, Topology: 2, Vertices: [0, 0, -1], Indices: [] },
      ],
      Instances: [1, 2].map((id) => ({ ElementId: id, GeometryId: id })),
    },
    PointColors: { 1: Buffer.from([0, 180, 0, 0, 180, 0, 0, 180, 0]).toString('base64') },
  };
  const cloudPath = path.join(results, 'point-tools.json');
  writeFileSync(cloudPath, JSON.stringify(cloud));
  exportHtml(cloudPath, 'point-tools');
  cloud.Scene.Elements.push({ Id: 3, Name: 'Occluder', ModelId: 1 });
  cloud.Scene.Geometries.push({
    Id: 3, Topology: 0, Vertices: [-0.5, -0.5, 0.5, 0.5, -0.5, 0.5, 0, 0.5, 0.5], Indices: [0, 1, 2],
  });
  cloud.Scene.Instances.push({ ElementId: 3, GeometryId: 3 });
  const mixedPath = path.join(results, 'mixed-point-tools.json');
  writeFileSync(mixedPath, JSON.stringify(cloud));
  exportHtml(mixedPath, 'mixed-point-tools');

  const sources = ['Architecture', 'Services'].map((name) => {
    const doc = largeModel(2);
    doc.Title = name;
    doc.Elements.forEach((element, i) => {
      element.Name = `${name} part ${i + 1}`;
      element.Properties = { Source: { Discipline: name } };
    });
    const file = path.join(results, `${name}.json`);
    writeFileSync(file, JSON.stringify(doc));
    return file;
  });
  exportHtml(sources[0], 'federated', ['--add', sources[1], '--placement', '10,20,3,90']);
  const wide = largeModel(2);
  for (const [i, id] of ['9007199254740992', '9007199254740993'].entries()) {
    wide.Elements[i].Id = wide.Meshes[i].ElementId = JSON.rawJSON(id);
    wide.Elements[i].Properties = { 'Identity Data': { Mark: `Wide ${i}` } };
  }
  const widePath = path.join(results, 'wide-ids.json');
  writeFileSync(widePath, JSON.stringify(wide));
  exportHtml(widePath, 'wide-ids');

  const boxes = largeModel(2);
  boxes.Title = 'Family';
  boxes.Meshes[1].Transform.Translation = { X: 1, Y: 0, Z: 0 };
  const boxesPath = path.join(results, 'family-boxes.json');
  writeFileSync(boxesPath, JSON.stringify(boxes));
  exportHtml(boxesPath, 'family-boxes');
  const boxesHtml = readFileSync(path.join(results, 'family-boxes.html'), 'utf8');
  const metaBlock = /(<script id="ioviewer-meta" type="application\/json">)([^<]*)/;
  const boxesMeta = JSON.parse(boxesHtml.match(metaBlock)[2]);
  // "<" is escaped as the writer escapes it, so that a name cannot end the META element.
  const withTypes = (meta, types) => JSON.stringify({ ...meta, familyTypes: { saved: 0, types } }).replaceAll('<', '\\u003c');
  for (const [name, types] of Object.entries(familyVariants)) {
    const text = withTypes(boxesMeta, types);
    writeFileSync(path.join(results, `${name}.html`), boxesHtml.replace(metaBlock, (_, open) => open + text));
  }
  const programMeta = JSON.stringify({ ...boxesMeta, familyTypes: { saved: 0, types: familyProgram.types, program: { materials: { 0: 0 } } } });
  writeFileSync(path.join(results, 'family-program.html'), boxesHtml.replace(metaBlock, (_, open) =>
    `<script>${familyProgram.script}</script>\n`
    + `<script id="ioviewer-family-program" type="application/json">${JSON.stringify(familyProgram.data)}</script>\n`
    + open + programMeta));
  // The family boxes with a vertex of its own for every triangle corner, so that each face is flat, for the shading checks:
  // 'flat' as a page of a document that is not a family, 'family-flat' as a family.
  const flat = structuredClone(boxes);
  const [{ Vertices, Indices }] = flat.Geometries;
  flat.Geometries = [{ Id: 1, Vertices: Indices.map((i) => Vertices[i]), Indices: Indices.map((_, i) => i) }];
  const flatPath = path.join(results, 'flat.json');
  writeFileSync(flatPath, JSON.stringify(flat));
  exportHtml(flatPath, 'flat');
  const flatHtml = readFileSync(path.join(results, 'flat.html'), 'utf8');
  writeFileSync(path.join(results, 'family-flat.html'),
    flatHtml.replace(metaBlock, (_, open, meta) => open + withTypes(JSON.parse(meta), familyVariants.family)));
  // Five parts of a family: a square facing -Y, three narrow ones of their own colours beside it, and a red strip that starts
  // 0.5 mm behind the first square and recedes four times faster than it runs along x, so that -Y sees it at a grazing angle.
  const hidden = largeModel(5);
  const upright = (x0, x1, y0, y1) => [v(x0, y0, 0), v(x1, y1, 0), v(x1, y1, 0.3), v(x0, y0, 0.3)];
  hidden.Geometries = [upright(0, 0.3, 0, 0), upright(0.35, 0.36, 0, 0), upright(0.37, 0.38, 0, 0), upright(0.39, 0.4, 0, 0),
    upright(0.1, 0.2, 0.0005, 0.4005)].map((Vertices, i) => ({ Id: i + 1, Vertices, Indices: [0, 1, 2, 0, 2, 3] }));
  hidden.Meshes.forEach((mesh, i) => {
    mesh.GeometryId = i + 1;
    mesh.Transform.Translation = v(0, 0, 0);
    mesh.Color = i === 4 ? { R: 200, G: 40, B: 40, A: 255 } : { R: 120, G: 140 + i, B: 160, A: 255 };
  });
  const hiddenPath = path.join(results, 'hidden.json');
  writeFileSync(hiddenPath, JSON.stringify(hidden));
  exportHtml(hiddenPath, 'hidden');
  writeFileSync(path.join(results, 'family-hidden.html'), readFileSync(path.join(results, 'hidden.html'), 'utf8')
    .replace(metaBlock, (_, open, meta) => open + withTypes(JSON.parse(meta), [familyType('Only', [], [0, 1, 2, 3, 4])])));

  const overhead = largeModel(4);
  const panels = [[0, 0, 0, 0.08], [1.65, 0, 0, 0.08], [20, 0, 0, 3], [20, 0, 15, 0.065]];
  overhead.Geometries = panels.map(([x, y, z, half], i) => ({
    Id: i + 1,
    Vertices: [v(x - half, y - half, z), v(x + half, y - half, z), v(x + half, y + half, z), v(x - half, y + half, z)],
    Indices: [0, 1, 2, 0, 2, 3],
  }));
  overhead.Meshes.forEach((mesh, i) => {
    mesh.GeometryId = i + 1;
    mesh.Transform.Translation = v(0, 0, 0);
  });
  const overheadPath = path.join(results, 'overhead.json');
  writeFileSync(overheadPath, JSON.stringify(overhead));
  exportHtml(overheadPath, 'overhead');

  const building = JSON.parse(readFileSync(path.join(fixturesDir, 'building.json'), 'utf8'));
  const bcfModel = structuredClone(building);
  const bcfElement = (name) => bcfModel.Scene.Elements.find((element) => element.Name === name);
  bcfElement('Supply Duct SA-1').IfcGuid = '2xQ$n5SLP5MBLyL442paFx';
  bcfElement('Ground Slab').IfcGuid = '1111111111111111111111';
  bcfElement('Roof Slab').IfcGuid = bcfElement('Floor Slab Level 2').IfcGuid = '3333333333333333333333';
  const native = bcfElement('Column A1 Level 1');
  native.SourceId = '11111111-0000-4000-8000-000000000000-00000001';
  bcfModel.Scene.Models.find((model) => model.Id === native.ModelId).SourceFormat = 'rvt';
  const bcfInput = path.join(results, 'bcf-model.json');
  writeFileSync(bcfInput, JSON.stringify(bcfModel));
  exportHtml(bcfInput, 'bcf-model', ['--bcf', path.join(fixturesDir, '../bcf/review.bcfzip')]);
  const savedViews = structuredClone(building);
  savedViews.Scene.Models[2].Name = savedViews.Scene.Models[1].Name;
  savedViews.Scene.Models[2].Path = savedViews.Scene.Models[1].Path;
  const elementId = (name) => savedViews.Scene.Elements.find((element) => element.Name === name).Id;
  const [planeView, boxView, cameraOnly, clearView] = savedViews.Scene.Viewpoints;
  planeView.Id = 'review-plane';
  boxView.Id = 'review-box';
  clearView.Id = 'clear-review';
  savedViews.Scene.Viewpoints = [planeView, boxView, cameraOnly, clearView];
  savedViews.ViewpointStates = {
    [planeView.Id]: {
      SectionPlanes: [{ Axis: 3, Normal: [0, 0, 1], Offset: 2, Enabled: true }],
      HiddenElementIds: [elementId('Ground Slab')],
      HiddenModelKeys: ['MEP.rvt'],
    },
    [boxView.Id]: {
      SectionBox: { Min: [17.6, 5.6, -0.1], Max: [18.4, 6.4, 3.5], Inverted: true, Enabled: true },
      HiddenElementIds: [elementId('Column A1 Level 1')],
      HiddenModelKeys: [],
    },
    [clearView.Id]: { SectionPlanes: [], HiddenElementIds: [], HiddenModelKeys: [] },
  };
  const savedViewsPath = path.join(viewerDir, 'test-results', 'building-saved-views.json');
  writeFileSync(savedViewsPath, JSON.stringify(savedViews));
  exportHtml(savedViewsPath, 'building-saved-views');

  const noGrids = path.join(results, 'building-no-grids.json');
  writeFileSync(noGrids, JSON.stringify({ ...building, Scene: { ...building.Scene, Grids: [] } }));
  exportHtml(noGrids, 'building-no-grids');
  const planes = [{ Axis: 3, Normal: [0, 0, 2], Offset: 2 }, { Axis: 0, Offset: -100, Enabled: false }];
  for (const [name, box] of [
    ['building-section-planes', null],
    ['building-section-keep', { Min: [17.6, 5.6, -0.1], Max: [18.4, 6.4, 3.5], Inverted: false }],
    ['building-section-cut', { Min: [17.6, 5.6, -0.1], Max: [18.4, 6.4, 3.5], Inverted: true }],
  ]) {
    const json = path.join(results, `${name}.json`);
    writeFileSync(json, JSON.stringify({ ...building, SectionPlanes: planes, SectionBox: box }));
    exportHtml(json, name);
  }

  // Its instance then names no element: Validate() rejects such a scene, but the page still draws it, as element -1.
  building.Scene.Elements = building.Scene.Elements.filter((e) => e.Name !== 'Survey Marker');
  const orphanPath = path.join(results, 'orphan.json');
  writeFileSync(orphanPath, JSON.stringify(building));
  exportHtml(orphanPath, 'orphan');

  const html = readFileSync(path.join(results, 'building.html'), 'utf8');
  const bin = /(<script id="ioviewer-bin" type="application\/octet-stream">)([^<]*)/;
  if (!bin.test(html)) throw new Error('building.html has no BIN block.');
  writeFileSync(path.join(results, 'damaged.html'), html.replace(bin, (_, open, data) => open + data.slice(0, (data.length >> 1) & ~3)));

  const meta = JSON.parse(html.match(metaBlock)[2]);
  const withMeta = (changes) => html.replace(metaBlock, (_, open) => open + JSON.stringify({ ...meta, ...changes }));
  writeFileSync(path.join(results, 'tree-filters-legacy.html'), withMeta({
    models: undefined,
    elements: meta.elements.map(({ modelId, levelId, ...element }) => element),
  }));
  writeFileSync(path.join(results, 'malformed-meta.html'), withMeta({ instances: [] }));
  writeFileSync(path.join(results, 'missing-geometry.html'), withMeta({ geometries: [] }));
  writeFileSync(path.join(results, 'zero-vertices.html'), withMeta({
    geometries: meta.geometries.map((g) => ({ ...g, positions: { ...g.positions, n: 0 }, indices: { ...g.indices, n: 0 } })),
  }));
  const invalidMatrices = Buffer.from(html.match(bin)[2], 'base64');
  const { o, n } = meta.instances.matrix;
  for (let i = 0; i < n; i += 12) invalidMatrices.writeFloatLE(NaN, o + i * 4);
  writeFileSync(path.join(results, 'non-finite-instances.html'), html.replace(bin, (_, open) => open + invalidMatrices.toString('base64')));
  const clash = meta.clashTests[0].clashes[0];
  const clashes = Array.from({ length: LARGE_CLASHES }, (_, i) => ({ ...clash, id: String(i), name: `Clash ${i + 1}` }));
  writeFileSync(path.join(results, 'large-clashes.html'), withMeta({
    clashTests: [{ name: 'Large test', clashes }, { name: 'Tail test', clashes: [{ ...clash, name: 'Tail clash' }] }],
  }));
}
