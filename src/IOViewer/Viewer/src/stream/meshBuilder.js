import { MeshoptSimplifier } from 'meshoptimizer/simplifier';
import { splitCells, unitNormals } from '../engine/chunks.js';
import { ELEMENT_FIELDS, INSTANCE_BYTES, isBounds, isPoint, MAX_ELEMENT_BYTES, MESH_FORMAT, MESH_MANIFEST_BYTES, PAGE_TRIANGLES, ROOT_BYTES, pageBytes, residentBytes, sizeOfPage, validateMeshPages, viewsOfPage } from './meshPages.js';
import { validateReviewMeta } from '../data.js';

const HEADER = 28, RECORD = 40;
const utf8 = new TextDecoder('utf-8', { ignoreBOM: true });
const channel = Array.from({ length: 256 }, (_, i) => {
  const x = i / 255;
  return Math.round(255 * (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4));
});
const linearColor = (color) => [channel[color & 255], channel[(color >>> 8) & 255], channel[(color >>> 16) & 255], color >>> 24];

function fill(source, target, offset, error) {
  for (let at = 0; at < target.length;) {
    const count = source.read(target.subarray(at), offset + at);
    if (!Number.isInteger(count) || count <= 0 || count > target.length - at) throw new Error(error);
    at += count;
  }
}

function read(source, bytes, offset) {
  const buffer = new ArrayBuffer(bytes);
  fill(source, new Uint8Array(buffer), offset, 'Truncated geometry source.');
  return buffer;
}

function recordsOf(source, includeBim) {
  const header = new DataView(read(source, HEADER, 0));
  const version = header.getUint32(0, true);
  const sharedFormat = version === 0x34534d49;
  const reviewFormat = sharedFormat || version === 0x33534d49;
  const annotated = reviewFormat || version === 0x32534d49;
  if (!annotated && version !== 0x31534d49) throw new Error('Expected an IOViewer .ivmesh source.');
  const origin = [4, 12, 20].map((i) => header.getFloat64(i, true));
  if (!isPoint(origin)) throw new Error('Invalid source origin.');
  const records = [];
  const size = source.length;
  const start = HEADER + (annotated ? 8 : 0), recordSize = RECORD + (sharedFormat ? 36 : reviewFormat ? 16 : annotated ? 8 : 0);
  const end = annotated ? Number(new DataView(read(source, 8, HEADER)).getBigInt64(0, true)) : size;
  if (!Number.isSafeInteger(end) || end < start || end > size) throw new Error('Invalid geometry directory offset.');
  const meta = new Float32Array(recordSize / 4), data = new Uint8Array(meta.buffer), counts = new Uint32Array(meta.buffer);
  const recordView = new DataView(meta.buffer);
  const slots = new Map(), elements = [], prototypes = new Map();
  let review, propertiesStart = end, textureCount = 0;
  if (reviewFormat) {
    const length = new DataView(read(source, 4, end)).getUint32(0, true);
    propertiesStart += 4 + length;
    if (!length || length > MESH_MANIFEST_BYTES || propertiesStart > size) throw new Error('Invalid cluster review size.');
    if (includeBim) {
      const { elements: sourceElements, ...fields } = JSON.parse(utf8.decode(read(source, length, end + 4)));
      validateReviewMeta({ ...fields, elements: sourceElements });
      review = fields;
      textureCount = fields.textures?.length ?? 0;
      for (const input of sourceElements) {
        const id = String(input.id);
        if (!/^-?\d+$/.test(id) || slots.has(id)) throw new Error('Invalid review element ID.');
        slots.set(id, elements.length);
        elements.push({ ...Object.fromEntries(Object.entries(input).filter(([, value]) => value != null)), id });
      }
    }
  }
  for (let offset = start; offset < end;) {
    const recordOffset = offset;
    if (offset + recordSize > end) throw new Error('Truncated mesh record.');
    fill(source, data, offset, 'Truncated mesh record.');
    const min = [...meta.subarray(0, 3)], max = [...meta.subarray(3, 6)];
    const [vertices, indices, rgba, normals] = counts.subarray(6);
    const texture = reviewFormat ? recordView.getInt32(RECORD + 8, true) : -1;
    const flags = reviewFormat ? recordView.getUint32(RECORD + 12, true) : 0;
    const uv = sharedFormat ? Boolean(flags & 2) : texture >= 0;
    const shape = sharedFormat ? Number(recordView.getBigInt64(RECORD + 16, true)) : -1;
    const shift = shape >= 0 ? [...meta.subarray((RECORD + 24) / 4)] : undefined;
    const bytes = vertices * (12 * (1 + normals) + (uv ? 8 : 0)) + indices * 4;
    offset += recordSize;
    const first = shape === recordOffset;
    const prototype = prototypes.get(shape);
    const inline = first || shape === -1;
    if (!isBounds({ min, max }) || !vertices || vertices > indices || !indices || indices % 3 || indices > PAGE_TRIANGLES * 3
      || normals > 1 || flags > (sharedFormat ? 3 : 1) || texture < -1 || (texture >= 0 && !uv)
      || (includeBim && texture >= textureCount) || (inline && bytes > end - offset)
      || (shape !== -1 && (!isPoint(shift) || (!first && (!prototype || prototype.vertices !== vertices
        || prototype.indices !== indices || prototype.normals !== normals || prototype.flags !== flags))))) throw new Error('Invalid mesh record.');
    if (first) prototypes.set(shape, { offset, vertices, indices, normals, flags });
    let element;
    if (annotated && includeBim) {
      const id = recordView.getBigInt64(RECORD, true).toString();
      element = slots.get(id);
      if (element === undefined) {
        element = elements.length;
        slots.set(id, element);
        elements.push({ id });
      }
      const bounds = elements[element];
      if (!bounds.min) Object.assign(bounds, { min: [...min], max: [...max] });
      else {
        for (let i = 0; i < 3; i++) {
          bounds.min[i] = Math.min(bounds.min[i], min[i]);
          bounds.max[i] = Math.max(bounds.max[i], max[i]);
        }
      }
    }
    records.push({ min, max, vertices, indices, rgba, normals, offset: inline ? offset : prototype.offset, bytes, element, texture,
      solid: Boolean(flags & 1), uv, includeBim, shape, shift });
    if (inline) offset += bytes;
  }
  if (!records.length) throw new Error('The source contains no triangle geometry.');
  const metadata = new Map();
  for (let at = propertiesStart; includeBim && at < size;) {
    const prefix = new DataView(read(source, 12, at));
    const id = prefix.getBigInt64(0, true).toString(), length = prefix.getUint32(8, true);
    at += 12;
    if (!slots.has(id) || metadata.has(id) || !length || length > MAX_ELEMENT_BYTES || at + length > size) throw new Error('Invalid element property record.');
    metadata.set(id, { at, length });
    at += length;
  }
  return { origin, records, elements, metadata, review };
}

function aggregateBounds(children) {
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const child of children) for (let i = 0; i < 3; i++) {
    min[i] = Math.min(min[i], child.min[i]);
    max[i] = Math.max(max[i], child.max[i]);
  }
  return { min, max };
}

// The initial camera fits the middle 98% of triangle-weighted record centres. The full bounds drive Fit All.
export function focusBounds(records, bounds) {
  const total = records.reduce((sum, record) => sum + record.indices, 0);
  const min = [], max = [];
  for (let axis = 0; axis < 3; axis++) {
    const centre = (entry) => (entry.min[axis] + entry.max[axis]) / 2;
    const ordered = [...records].sort((a, b) => centre(a) - centre(b));
    let weight = 0, low, high;
    for (const record of ordered) {
      weight += record.indices;
      if (low === undefined && weight >= total * 0.01) low = centre(record);
      if (weight >= total * 0.99) { high = centre(record); break; }
    }
    min.push(low < high ? low : bounds.min[axis]);
    max.push(low < high ? high : bounds.max[axis]);
  }
  return { min, max };
}

function assemble(parts, tagged = false, leaf = false) {
  let vertices = 0, opaqueCount = 0, blendedCount = 0;
  for (const part of parts) {
    vertices += part.position.length / 3;
    opaqueCount += part.opaque;
    blendedCount += part.index.length - part.opaque;
  }
  const position = new Float32Array(vertices * 3), normal = new Int16Array(vertices * 3), color = new Uint8Array(vertices * 4);
  const pixels = new Uint32Array(color.buffer);
  const uv = leaf && parts.some((part) => part.uv) ? new Float32Array(vertices * 2) : null;
  const groups = leaf && parts.some((part) => part.solid || part.texture !== undefined);
  const solidGroups = [], blendedGroups = [];
  const opaque = new Uint32Array(opaqueCount), blended = new Uint32Array(blendedCount);
  const tags = tagged ? new Uint32Array((opaqueCount + blendedCount) / 3) : null;
  if (groups) parts.sort((a, b) => (a.texture ?? -1) - (b.texture ?? -1) || Number(a.solid) - Number(b.solid));
  let at = 0, solidAt = 0, blendedAt = 0;
  for (const part of parts) {
    if (part.shift) {
      const [x, y, z] = part.shift;
      for (let i = 0, j = at * 3; i < part.position.length; i += 3, j += 3) {
        position[j] = part.position[i] + x;
        position[j + 1] = part.position[i + 1] + y;
        position[j + 2] = part.position[i + 2] + z;
      }
    } else position.set(part.position, at * 3);
    normal.set(part.normal, at * 3);
    if (part.color) color.set(part.color, at * 4);
    else {
      // Repeat the first RGBA pixel in native byte order.
      color.set(linearColor(part.rgba), at * 4);
      pixels.fill(pixels[at], at + 1, at + part.position.length / 3);
    }
    if (part.uv && uv) uv.set(part.uv, at * 2);
    if (groups) {
      const entries = part.opaque ? solidGroups : blendedGroups;
      const previous = entries.at(-1);
      const closed = part.solid || undefined, texture = part.texture;
      if (previous && previous.closed === closed && previous.texture === texture) previous.count += part.index.length;
      else entries.push({ count: part.index.length, closed, texture });
    }
    const solidStart = solidAt, blendStart = blendedAt;
    for (let j = 0; j < part.opaque; j++) opaque[solidAt++] = at + part.index[j];
    for (let j = part.opaque; j < part.index.length; j++) blended[blendedAt++] = at + part.index[j];
    if (tags) {
      tags.fill(part.element, solidStart / 3, solidAt / 3);
      tags.fill(part.element, (opaqueCount + blendStart) / 3, (opaqueCount + blendedAt) / 3);
    }
    at += part.position.length / 3;
  }
  return { position, normal, color, uv, groups: groups ? [...solidGroups, ...blendedGroups] : undefined,
    opaque, blended, tags };
}

function partFromRecord(source, record, local = false) {
  const buffer = read(source, record.bytes, record.offset), n = record.vertices * 3;
  const position = new Float32Array(buffer, 0, n);
  const index = new Uint32Array(buffer, n * 4 * (1 + record.normals), record.indices);
  for (let i = 0; i < index.length; i++) {
    if (index[i] >= record.vertices) throw new Error('Invalid mesh positions or indices.');
  }
  for (let i = 0; i < n; i++) {
    if (!Number.isFinite(position[i])) throw new Error('Invalid mesh positions or indices.');
  }
  const normals = record.normals ? new Float32Array(buffer, n * 4, n) : unitNormals({ positions: position, indices: index });
  const normal = new Int16Array(n);
  for (let i = 0; i < n; i++) {
    const x = normals[i];
    if (!Number.isFinite(x)) throw new Error('Invalid mesh normal.');
    normal[i] = Math.round(Math.max(-1, Math.min(1, x)) * 32767);
  }
  const texture = record.includeBim && record.texture >= 0 ? record.texture : undefined;
  const uv = record.uv && (texture !== undefined || local)
    ? new Float32Array(buffer, index.byteOffset + index.byteLength, record.vertices * 2) : null;
  if (uv?.some((value) => !Number.isFinite(value))) throw new Error('Invalid mesh UV.');
  return { position, normal, rgba: record.rgba, index, uv, texture, solid: record.solid,
    opaque: record.rgba >>> 24 === 255 ? index.length : 0, element: record.element };
}

function reducedIndices(mesh, target, bounds) {
  const { position, normal, color } = mesh;
  const scale = Math.max(...bounds.max.map((n, i) => n - bounds.min[i]));
  const attributes = new Float32Array(position.length / 3 * 7);
  for (let i = 0, j = 0; j < color.length; i += 7, j += 4) {
    attributes[i] = color[j] / 255;
    attributes[i + 1] = color[j + 1] / 255;
    attributes[i + 2] = color[j + 2] / 255;
    attributes[i + 3] = color[j + 3] / 255;
    for (let a = 0; a < 3; a++) attributes[i + 4 + a] = normal[j / 4 * 3 + a] / 32767;
  }
  let error = 0;
  const n = mesh.opaque.length + mesh.blended.length;
  const output = ['opaque', 'blended'].map((kind) => {
    const input = mesh[kind];
    if (!input.length) return input;
    const limit = Math.max(3, Math.floor(target * input.length / n / 3) * 3);
    if (input.length <= limit) return input;
    let [indices, deviation] = MeshoptSimplifier.simplifyWithAttributes(input, position, 3, attributes, 7,
      [0.25, 0.25, 0.25, 0.5, 0.1, 0.1, 0.1], null, limit, scale, ['ErrorAbsolute', 'LockBorder', 'Sparse']);
    if (indices.length > limit) {
      // shortcut: preserve cuts where simplification allows it; relax borders on a page that otherwise cannot fit.
      [indices, deviation] = MeshoptSimplifier.simplifyWithAttributes(input, position, 3, attributes, 7,
        [0.25, 0.25, 0.25, 0.5, 0.1, 0.1, 0.1], null, limit, scale, ['ErrorAbsolute', 'Permissive', 'Sparse']);
    }
    if (indices.length > limit) {
      // shortcut: grid simplification handles disconnected triangle soup; revisit for continuous locked borders.
      [indices, deviation] = MeshoptSimplifier.simplifySloppy(input, position, 3, null, limit, 1);
      deviation *= scale;
    }
    if (!indices.length) {
      // The cluster still has a surface and the full original remains available in its children.
      indices = input.slice(0, 3);
      deviation = scale;
    }
    if (indices.length > limit) {
      indices = indices.slice(0, limit);
      deviation = scale;
    }
    if (indices.length < input.length) deviation = Math.max(deviation, scale * 1e-5);
    error = Math.max(error, deviation);
    return indices;
  });
  return { opaque: output[0], blended: output[1], error };
}

function pack(mesh, opaque, blended, tags = null) {
  const index = new Uint32Array(opaque.length + blended.length);
  index.set(opaque);
  index.set(blended, opaque.length);
  const [remap, vertices] = MeshoptSimplifier.compactMesh(index);
  const pick = tags ? true : undefined;
  const uv = mesh.uv ? true : undefined;
  const buffer = new ArrayBuffer(pageBytes(vertices, index.length, pick, uv));
  const output = viewsOfPage(buffer, { vertices, indices: index.length, pick, uv });
  for (let old = 0; old < remap.length; old++) {
    const next = remap[old];
    if (next >= vertices) continue;
    for (let axis = 0; axis < 3; axis++) {
      output.position[next * 3 + axis] = mesh.position[old * 3 + axis];
      output.normal[next * 3 + axis] = mesh.normal[old * 3 + axis];
    }
    for (let c = 0; c < 4; c++) output.color[next * 4 + c] = mesh.color[old * 4 + c];
    if (uv) {
      output.uv[next * 2] = mesh.uv[old * 2];
      output.uv[next * 2 + 1] = mesh.uv[old * 2 + 1];
    }
  }
  output.index.set(index);
  if (tags) output.tags.set(tags);
  return { buffer, vertices, indices: index.length, opaque: opaque.length, pick, uv,
    members: tags ? [...new Set(tags)].sort((a, b) => a - b) : undefined, groups: mesh.groups };
}

export const overviewReady = MeshoptSimplifier.ready;

export function buildOverviewPage(mesh, bounds) {
  const limit = Math.min(PAGE_TRIANGLES * 3 - 3, Math.max(6, (mesh.opaque.length + mesh.blended.length) / 5));
  const { opaque, blended, error } = reducedIndices(mesh, limit, bounds);
  return { packed: pack(mesh, opaque, blended), error };
}

// A page at full resolution from the records of one leaf.
function buildLeafPage(source, records, tagged) {
  const mesh = assemble(records.map((record) => partFromRecord(source, record)), tagged, true);
  return pack(mesh, mesh.opaque, mesh.blended, mesh.tags);
}

// The message for a page worker: the records of one leaf with their bytes, read here because the source has one reader.
function leafMessage(source, records, tagged) {
  const bytes = new Uint8Array(records.reduce((sum, record) => sum + record.bytes, 0));
  let end = 0;
  const leaf = records.map((record) => {
    const offset = end;
    end += record.bytes;
    fill(source, bytes.subarray(offset, end), record.offset, 'Truncated geometry source.');
    return { ...record, offset };
  });
  return { bytes, records: leaf, tagged };
}

// What a page worker answers to one message, see the workers in meshStorage.js.
export function buildWorkerPage({ leaf, mesh, bounds }) {
  if (!leaf) return buildOverviewPage(mesh, bounds);
  const { bytes, records, tagged } = leaf;
  const source = { read(target, at) {
    const part = bytes.subarray(at, at + target.length);
    target.set(part);
    return part.length;
  } };
  return { packed: buildLeafPage(source, records, tagged) };
}

// Full pages in work at once: enough to keep the one reader of the source busy. The results of started pages count in
// the uncommitted window until they are written, so a slow page bounds how far later pages can run ahead.
const LEAVES_IN_WORK = 4;
// Finished pages wait in memory until every page before them is written. Above this size the only overview page that
// starts is the next one to be written, so the wait does not grow with the model.
const HELD_BYTES = 256 * 1024 * 1024;

// Runs the pages on the workers and commits them in their own order. A page starts once the children it reads back are
// committed; copies come from the source. Pages with children go first: they take the workers' time, while the full pages
// mostly wait for the reader of the source.
export async function inOrder(tasks, workers, heldLimit = HELD_BYTES) {
  const ready = [], readyTasks = new Set(), leaves = [], parents = new Map();
  let nextReady = 0;
  let taken = 0, committed = 0, leavesInWork = 0, uncommitted = 0, held = 0, failed = false, wake, changed;
  const announce = () => { wake?.(); changed = new Promise((resolve) => { wake = resolve; }); };
  const resultBytes = (task) => (task.children ? task.result.packed.buffer : task.result.buffer).byteLength;
  function enqueue(task) {
    ready.push(task);
    readyTasks.add(task);
  }
  for (const task of tasks) {
    if (task.done) taken++;
    else if (!task.children) leaves.push(task);
    else {
      task.waiting = 0;
      for (const child of task.children) if (child.id === undefined && !child.copies) {
        task.waiting++;
        parents.set(child, task);
      }
      if (!task.waiting) enqueue(task);
    }
  }
  leaves.reverse();
  function commit() {
    while (committed < tasks.length && tasks[committed].done) {
      const task = tasks[committed++];
      if (task.result) {
        held -= resultBytes(task);
        if (!task.children) uncommitted--;
      }
      task.commit(task.result);
      task.result = undefined;
      const parent = parents.get(task.node);
      if (parent && --parent.waiting === 0) enqueue(parent);
    }
  }
  function takeReady() {
    if (!readyTasks.size) {
      ready.length = nextReady = 0;
      return;
    }
    if (held >= heldLimit) {
      // The next page to be written frees those behind it. Leave its FIFO entry to be skipped later.
      const next = tasks[committed];
      return readyTasks.delete(next) ? next : undefined;
    }
    while (nextReady < ready.length) {
      const task = ready[nextReady++];
      if (readyTasks.delete(task)) return task;
    }
  }
  announce();
  commit();
  await Promise.all(Array.from({ length: Math.min(workers, tasks.length - taken) }, async (_, slot) => {
    try {
      while (taken < tasks.length && !failed) {
        const canStartLeaf = uncommitted < workers;
        const task = (canStartLeaf && leavesInWork < LEAVES_IN_WORK && leaves.pop())
          || takeReady()
          || (canStartLeaf ? leaves.pop() : undefined);
        if (!task) { await changed; continue; }
        taken++;
        if (!task.children) { leavesInWork++; uncommitted++; }
        task.result = await task.build(slot);
        held += resultBytes(task);
        if (!task.children) leavesInWork--;
        task.done = true;
        commit();
        announce();
      }
    } catch (error) {
      failed = true;
      throw error;
    } finally {
      announce();
    }
  }));
}

export async function buildMeshPagesFromSource(input, createFile, includeBim = true, onProgress, overviewWorkers) {
  await MeshoptSimplifier.ready;
  let output, shapeFile;
  try {
    const { origin, records, elements, metadata, review } = recordsOf(input, includeBim);
    output = createFile('meshes.bin');
    const pages = [];
    const shared = new Map(), shapes = [];
    const weights = Uint32Array.from(records, ({ indices }) => indices / 3);
    const triangles = weights.reduce((sum, n) => sum + n, 0);
    const centres = Float64Array.from(records.flatMap(({ min, max }) => min.map((n, i) => (n + max[i]) / 2)));
    let bytes = 0;
    let writtenTriangles = 0;
    function write({ buffer, ...sizes }, bounds, error, children) {
      output.write(new Uint8Array(buffer));
      pages.push({ ...bounds, ...sizes, error, children, offset: bytes });
      bytes += buffer.byteLength;
      if (onProgress && children.length === 0) {
        writtenTriangles += sizes.indices / 3 * (sizes.count ?? 1);
        onProgress({ phase: 'triangles', completed: writtenTriangles, total: triangles });
      }
      return pages.length - 1;
    }
    const batches = new Map(), ordinary = [];
    for (const [id, record] of records.entries()) {
      if (record.shape === -1) { ordinary.push(id); continue; }
      const key = `${record.shape}/${includeBim ? record.texture : -1}/${record.rgba >>> 24 === 255}`;
      if (!batches.has(key)) batches.set(key, []);
      batches.get(key).push(id);
    }
    onProgress?.({ phase: 'triangles', completed: 0, total: triangles });
    const tagged = elements.length > 0;
    let tasks = [], roots = [];
    // A node is a page of the tree. It has its id once it is written.
    function addLeaf(parts, task) {
      const node = { bounds: aggregateBounds(parts), error: 0, id: undefined };
      roots.push(node);
      tasks.push({ ...task, node });
      return node;
    }
    for (const leaf of splitCells(centres, weights, ordinary, PAGE_TRIANGLES)) {
      const parts = [...leaf].map((i) => records[i]);
      const node = addLeaf(parts, {
        build: async (slot) => overviewWorkers ? (await overviewWorkers.buildLeaf(slot, () => leafMessage(input, parts, tagged))).packed
          : buildLeafPage(input, parts, tagged),
        commit: (packed) => { node.id = write(packed, node.bounds, 0, []); },
      });
    }
    const instanced = batches.size > 0;
    let shapeBytes = 0;
    for (const batch of batches.values()) for (const leaf of splitCells(centres, weights, batch, PAGE_TRIANGLES)) {
      const parts = [...leaf].map((id) => records[id]);
      // An instance page only lists its placements, so it is written without a worker.
      const node = addLeaf(parts, { done: true, commit: () => { node.id = writeInstances(parts, node.bounds); } });
      node.copies = parts;
    }
    function writeInstances(parts, bounds) {
      const record = parts[0];
      let shape = shared.get(record.shape);
      if (shape === undefined) {
        const part = partFromRecord(input, record, true);
        const mesh = { ...part, color: new Uint8Array(record.vertices * 4).fill(255) };
        const { buffer, vertices, indices, uv } = pack(mesh, part.index, []);
        shapeFile ??= createFile('shapes.bin');
        shapeFile.write(new Uint8Array(buffer));
        shape = shapes.length;
        shapes.push({ vertices, indices, uv, offset: shapeBytes });
        shapeBytes += buffer.byteLength;
        shared.set(record.shape, shape);
      }
      const { vertices, indices, uv } = shapes[shape];
      const buffer = new ArrayBuffer(parts.length * INSTANCE_BYTES), data = new DataView(buffer);
      for (const [i, part] of parts.entries()) {
        const at = i * INSTANCE_BYTES;
        for (let axis = 0; axis < 3; axis++) data.setFloat32(at + 4 * axis, part.shift[axis], true);
        data.setUint32(at + 12, part.element ?? 0, true);
        new Uint8Array(buffer, at + 16, 4).set(linearColor(part.rgba));
      }
      const pick = elements.length > 0 ? true : undefined;
      const members = pick ? [...new Set(parts.map((part) => part.element))].sort((a, b) => a - b) : undefined;
      const texture = includeBim && record.texture >= 0 ? record.texture : undefined;
      const opaque = record.rgba >>> 24 === 255 ? indices : 0;
      return write({ buffer, vertices, indices, uv, opaque, pick, members, shape, count: parts.length,
        groups: [{ count: indices, closed: record.solid || undefined, texture }] }, bounds, 0, []);
    }
    if (instanced && roots.length > 1) {
      const pageCentres = Float64Array.from(roots.flatMap(({ bounds: { min, max } }) => min.map((n, i) => (n + max[i]) / 2)));
      roots = splitCells(pageCentres, new Uint32Array(roots.length).fill(1), roots.keys(), 1).map((ids) => roots[ids[0]]);
    }
    console.log(`${roots.length} full-resolution mesh pages`);

    function overviewMesh(children) {
      return assemble(children.flatMap(({ id, copies }) => {
        if (!copies) {
          const page = pages[id];
          return [{ ...viewsOfPage(read(output, sizeOfPage(page), page.offset), page), opaque: page.opaque }];
        }
        // A batch shares its original vertex order, texture and opacity class.
        // Apply each placement only when writing the combined overview mesh.
        const part = partFromRecord(input, copies[0]);
        return copies.map(({ shift, rgba, element }) => ({ ...part, shift, rgba, element }));
      }));
    }
    let level = 0;
    function addLevel() {
      // Separate instance batches can push a level just over the root count limit.
      const fanout = instanced && roots.length > 48 ? Math.min(4, Math.ceil(roots.length / 48)) : 4;
      const total = Math.ceil(roots.length / fanout), at = ++level, next = [];
      for (let group = 0; group < total; group++) {
        const children = roots.slice(group * fanout, (group + 1) * fanout);
        const single = children.length === 1;
        const node = { bounds: aggregateBounds(children.map((child) => child.bounds)), error: 0, id: undefined };
        next.push(node);
        tasks.push({
          node, children, done: single,
          build: (slot) => overviewWorkers ? overviewWorkers.build(slot, () => overviewMesh(children), node.bounds)
            : buildOverviewPage(overviewMesh(children), node.bounds),
          commit(result) {
            if (group === 0) onProgress?.({ phase: 'overview', completed: 0, total, level: at });
            if (single) Object.assign(node, children[0]);
            else {
              node.error = result.error + Math.max(...children.map((child) => child.error));
              node.id = write(result.packed, node.bounds, node.error, children.map((child) => child.id));
            }
            onProgress?.({ phase: 'overview', completed: group + 1, total, level: at });
            if (group === total - 1) console.log(`${total} pages at the next level`);
          },
        });
      }
      roots = next;
    }
    // The count of pages settles most levels before any page exists. The size of the last one can ask for more.
    do {
      while (roots.length > 48) addLevel();
      await inOrder(tasks, overviewWorkers?.size ?? 1);
      tasks = [];
      if (roots.reduce((sum, { id }) => sum + residentBytes(pages[id], shapes), 0) > ROOT_BYTES / 2) addLevel();
    } while (tasks.length);
    roots = roots.map(({ id }) => id);
    const bounds = aggregateBounds(records);
    let propertyBytes = 0;
    const props = metadata.size ? createFile('elements.bin') : null;
    try {
      if (elements.length) onProgress?.({ phase: 'properties', completed: 0, total: elements.length });
      for (const [index, element] of elements.entries()) {
        if (!element.min) Object.assign(element, { min: [0, 0, 0], max: [0, 0, 0], noGeometry: true });
        const record = metadata.get(element.id);
        element.offset = propertyBytes;
        element.size = record?.length ?? 0;
        if (record) {
          const encoded = new Uint8Array(read(input, record.length, record.at));
          const meta = JSON.parse(utf8.decode(encoded));
          if (meta?.id !== element.id) throw new Error('Mismatched element ID in properties.');
          for (const field of ELEMENT_FIELDS) if (typeof meta[field] === 'string' && meta[field]) element[field] = meta[field];
          props.write(encoded);
        }
        propertyBytes += element.size;
        onProgress?.({ phase: 'properties', completed: index + 1, total: elements.length });
      }
    } finally { props?.close(); }
    const manifest = validateMeshPages({ format: MESH_FORMAT, origin, ...bounds, focus: focusBounds(records, bounds), pages, roots, bytes, triangles,
      ...(shapes.length ? { shapes, shapeBytes } : {}),
      ...((elements.length || review) ? { elements, propertyBytes } : {}), ...(review ? { review } : {}) });
    const manifestFile = createFile('manifest.json');
    try { manifestFile.write(new TextEncoder().encode(JSON.stringify(manifest))); }
    finally { manifestFile.close(); }
    console.log(`${triangles} triangles, ${pages.length} total pages, ${bytes} bytes`);
    return manifest;
  } finally {
    shapeFile?.close();
    output?.close();
  }
}
