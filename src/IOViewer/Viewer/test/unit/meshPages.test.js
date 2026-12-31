import assert from 'node:assert/strict';
import { mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { basename, dirname, join, resolve } from 'node:path';
import test from 'node:test';
import { buildMeshPages, focusBounds } from '../../build-mesh-pages.js';
import { buildMeshPagesFromSource, buildOverviewPage, buildWorkerPage, inOrder } from '../../src/stream/meshBuilder.js';
import { INSTANCE_BYTES, MAX_PAGE_BYTES, MESH_FORMAT, MESH_MANIFEST_BYTES, meshPendingLimit, meshUploadLimit,
  pageBytes, pagesToEvict, readPlacements, trimLocalTransfers, validateMeshPages, viewsOfPage } from '../../src/stream/meshPages.js';
import { openMeshPackage } from '../../src/stream/meshSource.js';
import { buildLocalMeshPackageFromHandle } from '../../src/stream/meshStorage.js';

const bounds = { min: [0, 0, 0], max: [1, 1, 0] };
const fixtureRoot = resolve(tmpdir());

async function removeFixture(folder) {
  assert.equal(dirname(resolve(folder)), fixtureRoot);
  assert.match(basename(folder), /^ioviewer-(mesh|bim)-pages-/);
  await rm(folder, { recursive: true, force: true, maxRetries: 3 });
}

test('drops the oldest pages for a new one, and none when it does not fit anyway', () => {
  const pages = () => [{ node: 'new', used: 3, bytes: 10 }, { node: 'old', used: 1, bytes: 10 }, { node: 'middle', used: 2, bytes: 10 }];
  assert.deepEqual(pagesToEvict(5, pages()), ['old']);
  assert.deepEqual(pagesToEvict(11, pages()), ['old', 'middle']);
  assert.deepEqual(pagesToEvict(30, pages()), ['old', 'middle', 'new']);
  assert.deepEqual(pagesToEvict(31, pages()), []);
  assert.deepEqual(pagesToEvict(1, []), []);
});

test('a manifest of hundreds of megabytes opens, and one too long for a string does not', async () => {
  const text = async () => { throw new Error('read'); };
  await assert.rejects(openMeshPackage(async () => ({ size: 256 * 2 ** 20, text })), /^Error: read$/);
  assert.ok(MESH_MANIFEST_BYTES < 2 ** 29 - 24);
  await assert.rejects(openMeshPackage(async () => ({ size: MESH_MANIFEST_BYTES + 1, text })), /Manifest exceeds its size limit/);
});

test('moving and remote views keep their per-frame upload and read limits', () => {
  const pages = Array.from({ length: 12 }, () => ({ node: {} }));
  const unused = () => assert.fail('Unexpected local page charge');
  for (const local of [false, true]) {
    for (const [interval, limit] of [[16, 3], [23, 2], [38, 1]]) {
      assert.equal(meshUploadLimit(local, true, interval, pages, unused), limit);
      assert.equal(meshPendingLimit(local, true, limit, 0), 6);
    }
  }
  assert.equal(meshUploadLimit(false, false, 16, pages, unused), 6);
  assert.equal(meshUploadLimit(false, false, 38, pages, unused), 3);
  assert.equal(meshPendingLimit(false, false, 6, 0), 12);
});

test('local uploads admit extra pages in order only within the full batch byte allowance', () => {
  const pages = Array.from({ length: 100 }, () => ({ node: { memory: MAX_PAGE_BYTES / 2 } }));
  const limit = (interval) => meshUploadLimit(true, false, interval, pages, (node) => node.memory);
  assert.equal(limit(16), 12);
  assert.equal(limit(38), 6);
  pages[5].node.memory++;
  assert.equal(limit(16), 11);
  assert.equal(limit(38), 5);
  // A page that does not fit must not be skipped to admit a smaller one.
  for (const { node } of pages) node.memory = 1;
  assert.equal(limit(16), 96);
  assert.equal(limit(38), 48);
  for (const { node } of pages) node.memory = MAX_PAGE_BYTES / 16;
  assert.equal(limit(16), 96);
  assert.equal(limit(38), 48);
  pages[0].node.memory++;
  assert.equal(limit(16), 95);
  assert.equal(limit(38), 47);
  for (const { node } of pages.slice(0, 7)) node.memory = MAX_PAGE_BYTES;
  assert.equal(limit(16), 6);
  // Large tagged or textured pages retain the ordinary slots, without extras.
  for (const { node } of pages) node.memory = MAX_PAGE_BYTES * 2;
  assert.equal(limit(16), 6);
  assert.equal(limit(38), 3);
});

test('local reads admit small pages up to the byte limit including the next page', () => {
  const budget = 12 * MAX_PAGE_BYTES;
  assert.equal(meshPendingLimit(true, false, 0, 1), 96);
  assert.equal(meshPendingLimit(true, false, 0, budget), 96);
  assert.equal(meshPendingLimit(true, false, 0, budget + 1), 12);
  // Staging releases reader slots even though the pages are still pending for this draw.
  assert.equal(meshPendingLimit(true, false, 7, budget), 103);
  assert.equal(meshPendingLimit(true, false, 7, budget + 1), 19);
});

test('starting to move releases the surplus local transfers but keeps the next uploads and active reads', () => {
  const nodes = Array.from({ length: 96 }, (_, i) => ({ memory: i + 1 }));
  const pending = new Set(nodes);
  const transfers = nodes.slice(0, 92).map((node) => ({ node }));
  const released = trimLocalTransfers(transfers, pending, (node) => node.memory);
  assert.equal(released, nodes.slice(6, 92).reduce((sum, node) => sum + node.memory, 0));
  assert.deepEqual([...pending], [...nodes.slice(0, 6), ...nodes.slice(92)]);
  assert.deepEqual(transfers.map(({ node }) => node), nodes.slice(0, 6));
  assert.equal(trimLocalTransfers(transfers, pending, (node) => node.memory), 0);
});

test('motion keeps an ordinary batch and never releases a page before its read finishes', () => {
  const transfers = Array.from({ length: 12 }, (_, id) => ({ node: { id } }));
  const pending = new Set(transfers.map(({ node }) => node));
  const unused = () => assert.fail('Unexpected release');
  assert.equal(trimLocalTransfers(transfers, pending, unused), 0);
  assert.equal(transfers.length, 12);
  pending.add({ id: 12 });
  assert.equal(trimLocalTransfers([], pending, unused), 0);
  assert.equal(pending.size, 13);
});

test('a local reader slot is reused once when staging succeeds or fails', () => {
  // Failed pages have already left pending. Successful pages remain until the draw.
  for (const [pending, staged, free] of [[12, 0, 0], [12, 6, 6], [11, 5, 6], [12, 12, 12], [0, 0, 12]]) {
    assert.equal(meshPendingLimit(true, false, staged, 13 * MAX_PAGE_BYTES) - pending, free);
  }
});

test('a shared shape has one byte range and instance batches validate their own placement data', () => {
  const shape = { vertices: 3, indices: 3, offset: 0 };
  const node = { ...bounds, ...shape, shape: 0, count: 2, pick: true, members: [0, 1],
    children: [], error: 0, opaque: 3, groups: [{ count: 3 }] };
  const manifest = { ...bounds, format: MESH_FORMAT, origin: [0, 0, 0], pages: [node], roots: [0],
    elements: ['1', '2'].map((id) => ({ ...bounds, id, offset: 0, size: 0 })),
    bytes: 2 * INSTANCE_BYTES, shapes: [shape], shapeBytes: pageBytes(3, 3), triangles: 2 };
  assert.equal(validateMeshPages(manifest), manifest);
  assert.throws(() => validateMeshPages({ ...manifest, pages: [{ ...node, shape: 1 }] }), /instance batch/);
  assert.throws(() => validateMeshPages({ ...manifest, triangles: 1 }), /totals/);
  const data = new DataView(new ArrayBuffer(manifest.bytes));
  data.setUint8(19, 255);
  data.setUint8(INSTANCE_BYTES + 19, 255);
  data.setFloat32(INSTANCE_BYTES, 2, true);
  data.setUint32(INSTANCE_BYTES + 12, 1, true);
  assert.deepEqual([...readPlacements(data.buffer, node).offset], [0, 0, 0, 2, 0, 0]);
  assert.deepEqual([...readPlacements(data.buffer, node).elements], [0, 1]);
  data.setUint32(INSTANCE_BYTES + 12, 2, true);
  assert.throws(() => readPlacements(data.buffer, node), /instance data/);
});

test('a cluster tree covers every leaf exactly once and bounds its error and byte ranges', () => {
  const page = { ...bounds, offset: 0, vertices: 3, indices: 3, opaque: 3, error: 0, children: [] };
  const step = pageBytes(3, 3);
  const manifest = { ...bounds, format: MESH_FORMAT, origin: [0, 0, 0], triangles: 2, bytes: 3 * step,
    pages: [page, { ...page, offset: step }, { ...page, offset: 2 * step, children: [0, 1], error: 0.01 }], roots: [2] };
  assert.equal(validateMeshPages(manifest), manifest);
  for (const patch of [{ children: [1, 1] }, { offset: 1 }, { children: [2] }, { max: [0.5, 0.5, 0] }]) {
    assert.throws(() => validateMeshPages({ ...manifest, pages: [...manifest.pages.slice(0, 2), { ...manifest.pages[2], ...patch }] }));
  }
  assert.throws(() => validateMeshPages({ ...manifest, roots: [0, 2] }));
});

test('the initial focus ignores a remote record with less than one percent of the triangles', () => {
  const outer = { min: [0, 0, 0], max: [1000, 3, 0] };
  const focus = focusBounds([{ ...bounds, indices: 1000 }, { min: [1, 1, 0], max: [2, 2, 0], indices: 1000 },
    { min: [999, 0, 0], max: [1000, 3, 0], indices: 3 }], outer);
  assert.deepEqual(focus, { min: [0.5, 0.5, 0], max: [1.5, 1.5, 0] });
});

test('concurrent overview pages are written in the same order and bytes as sequential pages', async () => {
  const records = 221, recordBytes = 124 + 76, end = 36 + records * recordBytes;
  const review = Buffer.from('{"elements":[]}');
  const sourceBytes = Buffer.alloc(end + 4 + review.length);
  sourceBytes.write('IMS4');
  sourceBytes.writeBigInt64LE(BigInt(end), 28);
  sourceBytes.writeUInt32LE(review.length, end);
  review.copy(sourceBytes, end + 4);
  for (let i = 0; i < records; i++) {
    const at = 36 + i * recordBytes;
    sourceBytes.writeFloatLE(i, at);
    sourceBytes.writeFloatLE(i + 1, at + 12);
    sourceBytes.writeFloatLE(1, at + 16);
    sourceBytes.writeUInt32LE(3, at + 24);
    sourceBytes.writeUInt32LE(3, at + 28);
    sourceBytes.writeUInt32LE(0xFFFFFFFF, at + 32);
    sourceBytes.writeInt32LE(-1, at + 48);
    sourceBytes.writeBigInt64LE(BigInt(at), at + 56);
    sourceBytes.writeFloatLE(i, at + 64);
    sourceBytes.writeFloatLE(1, at + 76 + 3 * 4);
    sourceBytes.writeFloatLE(1, at + 76 + 7 * 4);
    sourceBytes.writeUInt32LE(1, at + 116);
    sourceBytes.writeUInt32LE(2, at + 120);
    // A second placement of the same prototype has its own translation and color.
    const second = at + 124;
    sourceBytes.copy(sourceBytes, second, at, at + 76);
    sourceBytes.writeFloatLE(2, second + 4);
    sourceBytes.writeFloatLE(3, second + 16);
    sourceBytes.writeFloatLE(2, second + 68);
    sourceBytes.writeUInt32LE(0xFF0000FF, second + 32);
  }
  function copy(bytes, target, offset) {
    const part = bytes.subarray(offset, offset + target.length);
    target.set(part);
    return part.length;
  }
  async function build(workers) {
    let reads = 0;
    const input = { length: sourceBytes.length, read(target, offset) {
      if ((offset - 36) % recordBytes === 76) reads++;
      return copy(sourceBytes, target, offset);
    } };
    const files = new Map();
    const manifest = await buildMeshPagesFromSource(input, name => {
      let bytes = Buffer.alloc(0);
      return {
        read: (target, offset) => copy(bytes, target, offset),
        write: data => { bytes = Buffer.concat([bytes, data]); },
        close: () => { files.set(name, bytes); },
      };
    }, false, undefined, workers);
    // Each prototype is read once for the shape file and once for the overview.
    assert.equal(reads, records * 2);
    return { manifest, files };
  }
  const completed = [];
  const workers = {
    size: 3,
    async build(slot, assemble, bounds) {
      if (slot === 0) await new Promise(resolve => setImmediate(resolve));
      const mesh = assemble();
      if (!completed.length) {
        // Each pair contains one white and one red triangle, in either spatial order.
        for (let i = 0; i < mesh.position.length / 3; i += 3) {
          const shifted = mesh.position[i * 3 + 1] === 2;
          assert.equal(mesh.position[i * 3 + 7], shifted ? 3 : 1);
          const rgba = shifted ? [255, 0, 0, 255] : [255, 255, 255, 255];
          assert.deepEqual([...mesh.color.subarray(i * 4, i * 4 + 12)], [...rgba, ...rgba, ...rgba]);
        }
        assert.ok(mesh.position.some((y, i) => i % 3 === 1 && y === 3));
        assert.ok(mesh.position.some((y, i) => i % 3 === 1 && y === 0));
      }
      completed.push(slot);
      return buildOverviewPage(mesh, bounds);
    },
  };
  const sequential = await build();
  const concurrent = await build(workers);
  assert.ok(sequential.manifest.pages.length > records);
  // Slot 1 takes the next group while slot 0 is still busy with its first, and the pages are committed in order anyway.
  assert.deepEqual(completed.slice(0, 3), [1, 2, 1]);
  assert.deepEqual(concurrent, sequential);
});

test('full pages built by workers equal those built in place', async () => {
  const records = 52, triangles = 4200, bytes = 56 + triangles * 9 * 4 + triangles * 3 * 4;
  const start = 36, end = start + records * bytes, review = Buffer.from('{"elements":[]}');
  const sourceBytes = Buffer.alloc(end + 4 + review.length);
  sourceBytes.write('IMS3');
  sourceBytes.writeBigInt64LE(BigInt(end), 28);
  sourceBytes.writeUInt32LE(review.length, end);
  review.copy(sourceBytes, end + 4);
  for (let i = 0; i < records; i++) {
    const at = start + i * bytes;
    sourceBytes.writeFloatLE(i, at);
    sourceBytes.writeFloatLE(i + 1, at + 12);
    sourceBytes.writeFloatLE(1, at + 16);
    sourceBytes.writeUInt32LE(triangles * 3, at + 24);
    sourceBytes.writeUInt32LE(triangles * 3, at + 28);
    sourceBytes.writeUInt32LE(i % 3 ? 0xFF000000 + i : 0x80000000 + i, at + 32);
    sourceBytes.writeBigInt64LE(BigInt(i % 7 + 1), at + 40);
    sourceBytes.writeInt32LE(-1, at + 48);
    sourceBytes.writeUInt32LE(i % 2, at + 52);
    for (let v = 0; v < triangles * 3; v++) {
      sourceBytes.writeFloatLE(i + (v % 3 === 1 ? 1 : v / triangles / 3), at + 56 + v * 12);
      sourceBytes.writeFloatLE(v % 3 === 2 ? 1 : 0, at + 60 + v * 12);
      sourceBytes.writeUInt32LE(v, at + 56 + triangles * 36 + v * 4);
    }
  }
  function copy(from, target, offset) {
    const part = from.subarray(offset, offset + target.length);
    target.set(part);
    return part.length;
  }
  async function build(workers) {
    const files = new Map();
    const input = { length: sourceBytes.length, read: (target, offset) => copy(sourceBytes, target, offset) };
    const manifest = await buildMeshPagesFromSource(input, name => {
      let written = Buffer.alloc(0);
      return {
        read: (target, offset) => copy(written, target, offset),
        write: data => { written = Buffer.concat([written, data]); },
        close: () => { files.set(name, written); },
      };
    }, true, undefined, workers);
    return { manifest, files };
  }
  const completed = [], started = [];
  const workers = {
    size: 6,
    async build(slot, assemble, bounds) {
      started.push('overview');
      return buildOverviewPage(assemble(), bounds);
    },
    async buildLeaf(slot, prepare) {
      started.push('full');
      const message = structuredClone({ leaf: prepare() });
      for (let turn = slot === 0 ? 2 : 1; turn; turn--) await new Promise(resolve => setImmediate(resolve));
      completed.push(slot);
      return buildWorkerPage(message);
    },
  };
  const inPlace = await build();
  assert.deepEqual(await build(workers), inPlace);
  assert.ok(completed.length > 3);
  assert.deepEqual(completed.slice(0, 5), [1, 2, 3, 4, 5]);
  // An overview page does not wait for full pages that are not its own.
  assert.ok(started.indexOf('overview') < started.lastIndexOf('full'));

  sourceBytes.writeUInt32LE(triangles * 3, end - 4);
  await assert.rejects(build(workers), /Invalid mesh positions or indices/);
});

test('overview pages that wait for full pages stop at a limit of memory', async () => {
  const order = [], leaves = Array.from({ length: 400 }, (_, i) => ({ i }));
  let held = 0, most = 0;
  const tasks = leaves.map((node) => ({
    node,
    build: () => new Promise(resolve => setImmediate(() => resolve({ buffer: { byteLength: 0 } }))),
    commit: () => { node.id = order.push(node.i); },
  }));
  for (let i = 0; i < 100; i++) {
    const node = {};
    tasks.push({
      node, children: leaves.slice(i * 4, i * 4 + 4),
      async build() { most = Math.max(most, ++held); return { packed: { buffer: { byteLength: 10 } } }; },
      commit: () => { held--; node.id = order.push(400 + i); },
    });
  }
  await inOrder(tasks, 20, 50);
  assert.deepEqual(order, Array.from({ length: 500 }, (_, i) => i));
  assert.ok(most >= 5 && most < 5 + 20, `${most} pages were held`);
});

test('a slow first page bounds the full pages that finish before it is written', async () => {
  const order = [], size = 8192, workers = 8, leaves = Array.from({ length: 480 }, (_, i) => ({ i }));
  let queued = 0, peak = 0, release;
  const gate = new Promise(resolve => { release = resolve; });
  const tasks = leaves.map((node) => ({
    node,
    async build() {
      if (node.i === 0) await gate;
      const result = { buffer: { byteLength: size } };
      queued += size;
      peak = Math.max(peak, queued);
      return result;
    },
    commit: () => { queued -= size; node.id = order.push(node.i); },
  }));
  const run = inOrder(tasks, workers, 4 * size);
  for (let i = 0; i < 20; i++) await new Promise(resolve => setImmediate(resolve));
  assert.ok(peak <= workers * size, `${peak} bytes waited for the first page`);
  release();
  await run;
  assert.equal(queued, 0);
  assert.deepEqual(order, leaves.map(({ i }) => i));
});

test('a slow first overview page bounds the overview pages that finish before it is written', async () => {
  const order = [], started = [], size = 8192, workers = 8, leaf = {}, first = {};
  let queued = 0, peak = 0, release;
  const gate = new Promise(resolve => { release = resolve; });
  const tasks = [{
    node: leaf,
    build: () => new Promise(resolve => setImmediate(() => resolve({ buffer: { byteLength: 0 } }))),
    commit: () => { leaf.id = order.push(0); },
  }];
  for (let i = 1; i <= 100; i++) {
    const node = i === 1 ? first : {};
    tasks.push({
      // The first overview becomes ready after the copies; its parent joins the FIFO after it commits.
      node, children: i === 1 ? [leaf] : i === 100 ? [first] : [{ copies: [] }],
      async build() {
        started.push(i);
        if (i === 1) await gate;
        queued += size;
        peak = Math.max(peak, queued);
        return { packed: { buffer: { byteLength: size } } };
      },
      commit: () => { queued -= size; node.id = order.push(i); },
    });
  }
  const run = inOrder(tasks, workers, 4 * size);
  for (let i = 0; i < 20; i++) await new Promise(resolve => setImmediate(resolve));
  // The limit itself and what the workers had already started when it was reached.
  assert.ok(started.indexOf(1) >= 4, 'the first overview must start even with later pages filling the buffer');
  assert.equal(started.at(-1), 1, 'only the next page starts above the cap');
  assert.ok(peak <= (4 + workers) * size, `${peak} bytes waited for the first overview page`);
  release();
  await run;
  assert.equal(queued, 0);
  assert.deepEqual(started.filter(i => i !== 1), Array.from({ length: 99 }, (_, i) => i + 2));
  assert.equal(started.filter(i => i === 1).length, 1);
  assert.deepEqual(order, tasks.map((_, i) => i));
});

test('mesh pages reject invalid indices, positions and supplied normals', async () => {
  const bytes = Buffer.alloc(152);
  bytes.write('IMS1');
  bytes.writeUInt32LE(3, 52);
  bytes.writeUInt32LE(3, 56);
  bytes.writeUInt32LE(1, 64);
  const source = { length: bytes.length, read(target, offset) {
    return bytes.copy(target, 0, offset, offset + target.length);
  } };
  function build() {
    return buildMeshPagesFromSource(source, () => ({ close() {} }));
  }
  bytes.writeUInt32LE(3, 148);
  await assert.rejects(build(), /Invalid mesh positions or indices/);
  bytes.writeUInt32LE(2, 148);
  bytes.writeFloatLE(Infinity, 100);
  await assert.rejects(build(), /Invalid mesh positions or indices/);
  bytes.writeFloatLE(1, 100);
  bytes.writeFloatLE(NaN, 136);
  await assert.rejects(build(), /Invalid mesh normal/);
});

test('a native geometry record produces the same indexed triangle and preserves alpha', async () => {
  const folder = await mkdtemp(join(fixtureRoot, 'ioviewer-mesh-pages-'));
  const output = join(folder, 'output'), source = join(folder, 'one.ivmesh');
  try {
    const bytes = Buffer.alloc(116);
    bytes.write('IMS1');
    bytes.writeFloatLE(1, 40);
    bytes.writeFloatLE(1, 44);
    bytes.writeUInt32LE(3, 52);
    bytes.writeUInt32LE(3, 56);
    bytes.set([255, 0, 0, 128], 60);
    [0, 0, 0, 1, 0, 0, 0, 1, 0].forEach((n, i) => bytes.writeFloatLE(n, 68 + i * 4));
    [0, 1, 2].forEach((n, i) => bytes.writeUInt32LE(n, 104 + i * 4));
    await writeFile(source, bytes);
    const manifest = await buildMeshPages(source, output);
    const [page] = manifest.pages;
    assert.equal(manifest.triangles, 1);
    assert.equal(page.opaque, 0);
    const packed = await readFile(join(output, 'meshes.bin'));
    const mesh = viewsOfPage(new Uint8Array(packed).buffer, page);
    assert.deepEqual([...mesh.index], [0, 1, 2]);
    assert.deepEqual([...mesh.position], [0, 0, 0, 1, 0, 0, 0, 1, 0]);
    assert.deepEqual([...mesh.normal], [0, 0, 32767, 0, 0, 32767, 0, 0, 32767]);
    assert.deepEqual([...mesh.color], [255, 0, 0, 128, 255, 0, 0, 128, 255, 0, 0, 128]);
  } finally {
    await removeFixture(folder);
  }
});

test('a mixed-opacity page keeps its element tags in index order', async () => {
  const folder = await mkdtemp(join(fixtureRoot, 'ioviewer-bim-pages-'));
  try {
    const colors = [0x800000FF, 0xFF00FF00, 0xFFFF0000];
    const bytes = Buffer.alloc(36 + colors.length * 96);
    bytes.write('IMS2');
    bytes.writeBigInt64LE(BigInt(bytes.length), 28);
    for (const [index, color] of colors.entries()) {
      const at = 36 + index * 96;
      bytes.writeFloatLE(1, at + 12);
      bytes.writeFloatLE(1, at + 16);
      bytes.writeUInt32LE(3, at + 24);
      bytes.writeUInt32LE(3, at + 28);
      bytes.writeUInt32LE(color, at + 32);
      bytes.writeBigInt64LE(BigInt(index + 1), at + 40);
      bytes.writeFloatLE(1, at + 60);
      bytes.writeFloatLE(1, at + 76);
      bytes.writeUInt32LE(1, at + 88);
      bytes.writeUInt32LE(2, at + 92);
    }
    const source = join(folder, 'mixed.ivmesh'), output = join(folder, 'mesh');
    await writeFile(source, bytes);
    const manifest = await buildMeshPages(source, output);
    assert.equal(manifest.pages.length, 1);
    const [page] = manifest.pages;
    const mesh = viewsOfPage(new Uint8Array(await readFile(join(output, 'meshes.bin'))).buffer, page);
    assert.equal(page.opaque, 6);
    assert.deepEqual([...mesh.tags], [1, 2, 0]);
    assert.deepEqual([0, 3, 6].map(index => [...mesh.color.subarray(mesh.index[index] * 4, mesh.index[index] * 4 + 4)]),
      [[0, 255, 0, 255], [0, 0, 255, 255], [255, 0, 0, 128]]);
  } finally {
    await removeFixture(folder);
  }
});

function propertyPackage(sizes, write = bytes => bytes.length) {
  const records = Buffer.alloc(36 + sizes.length * 96);
  records.write('IMS2');
  records.writeBigInt64LE(BigInt(records.length), 28);
  const properties = sizes.map((size, i) => {
    const at = 36 + i * 96;
    records.writeFloatLE(1, at + 12);
    records.writeFloatLE(1, at + 16);
    records.writeUInt32LE(3, at + 24);
    records.writeUInt32LE(3, at + 28);
    records.writeUInt32LE(0xFFFFFFFF, at + 32);
    records.writeBigInt64LE(BigInt(i), at + 40);
    records.writeFloatLE(1, at + 60);
    records.writeFloatLE(1, at + 76);
    records.writeUInt32LE(1, at + 88);
    records.writeUInt32LE(2, at + 92);
    return Buffer.from(JSON.stringify({ id: String(i) }).padEnd(size));
  });
  const metadata = properties.map((data, i) => {
    const header = Buffer.alloc(12);
    header.writeBigInt64LE(BigInt(i));
    header.writeUInt32LE(data.length, 8);
    return Buffer.concat([header, data]);
  });
  // The file's property order need not match the manifest's element order.
  const input = Buffer.concat([records, ...metadata.reverse()]);
  const files = new Map(), calls = [];
  const source = { async createSyncAccessHandle() {
    return {
      getSize: () => input.length,
      read: (target, { at }) => input.copy(target, 0, at, at + target.length),
      close: () => files.set('source', null),
    };
  } };
  const directory = { async getFileHandle(name) {
    return { async createSyncAccessHandle() {
      let output = Buffer.alloc(0);
      return {
        getSize: () => output.length,
        write(bytes, { at }) {
          assert.equal(at, output.length);
          if (name === 'elements.bin') calls.push(bytes.length);
          const count = name === 'elements.bin' ? write(bytes) : bytes.length;
          output = Buffer.concat([output, bytes.subarray(0, count)]);
          return count;
        },
        close() {
          assert.ok(!files.has(name));
          files.set(name, output);
        },
      };
    } };
  } };
  return { files, calls, properties, build: () => buildLocalMeshPackageFromHandle(source, directory) };
}

test('OPFS batches small properties and preserves byte ranges across direct writes and the final flush', async () => {
  const sizes = [42, 75, 65536, 65537, 55000, 11000, 113];
  for (const limit of [Infinity, 8192]) {
    const { files, calls, properties, build } = propertyPackage(sizes, bytes => Math.min(limit, bytes.length));
    const manifest = await build();
    const data = files.get('elements.bin');
    assert.deepEqual(data, Buffer.concat(properties));
    assert.equal(manifest.propertyBytes, data.length);
    for (const [i, { offset, size }] of manifest.elements.entries()) {
      assert.deepEqual(data.subarray(offset, offset + size), properties[i]);
    }
    if (limit === Infinity) assert.deepEqual(calls, [117, 65536, 65537, 55000, 11113]);
    assert.ok(files.get('manifest.json').length > 0);
  }
});

test('OPFS never retries a failed property batch or publishes an incomplete package', async () => {
  for (const invalid of [0, -1, 1.5, NaN, undefined, 1000]) {
    let first = true;
    const { files, calls, build } = propertyPackage([42, 75, 65537], () => {
      if (!first) return invalid;
      first = false;
      return 7;
    });
    await assert.rejects(build(), /Could not write the local mesh package/);
    assert.deepEqual(calls, [117, 110]);
    assert.equal(files.get('manifest.json').length, 0);
    assert.equal(files.size, 5);
  }
  const failure = new Error('quota exceeded');
  const { files, calls, build } = propertyPackage([42, 75], () => { throw failure; });
  await assert.rejects(build(), error => error === failure);
  assert.deepEqual(calls, [117]);
  assert.equal(files.get('manifest.json').length, 0);
  assert.equal(files.size, 5);
});

test('IMS2 preserves exact IDs and property ranges and also packs geometry alone', async () => {
  const folder = await mkdtemp(join(fixtureRoot, 'ioviewer-bim-pages-'));
  const source = join(folder, 'one.ivmesh'), review = join(folder, 'review'), geometry = join(folder, 'geometry');
  const property = Buffer.from('{"id":"9007199254740993","name":"Slab","category":"Floors","properties":{"Identity":{"Type":"Slab"}}}');
  try {
    const end = 132;
    const input = Buffer.alloc(end + 12 + property.length);
    input.write('IMS2');
    input.writeBigInt64LE(BigInt(end), 28);
    input.writeFloatLE(1, 48);
    input.writeFloatLE(1, 52);
    input.writeUInt32LE(3, 60);
    input.writeUInt32LE(3, 64);
    input.set([255, 255, 255, 255], 68);
    input.writeBigInt64LE(9007199254740993n, 76);
    [0, 0, 0, 1, 0, 0, 0, 1, 0].forEach((n, i) => input.writeFloatLE(n, 84 + i * 4));
    [0, 1, 2].forEach((n, i) => input.writeUInt32LE(n, 120 + i * 4));
    input.writeBigInt64LE(9007199254740993n, end);
    input.writeUInt32LE(property.length, end + 8);
    property.copy(input, end + 12);
    await writeFile(source, input);
    const annotated = await buildMeshPages(source, review);
    assert.deepEqual(annotated.elements, [{ ...bounds, id: '9007199254740993', name: 'Slab', category: 'Floors', offset: 0, size: property.length }]);
    assert.deepEqual(await readFile(join(review, 'elements.bin')), property);
    const browserFiles = new Map(), progress = [];
    function copy(bytes, target, offset, size = target.length) {
      const part = bytes.subarray(offset, offset + Math.min(size, target.length));
      target.set(part);
      return part.length;
    }
    let inputClosed = 0;
    const sourceHandle = {
      async createSyncAccessHandle() {
        return {
          getSize: () => input.length,
          read: (target, { at }) => copy(input, target, at, 7),
          close: () => { inputClosed++; },
        };
      },
    };
    const outputDirectory = {
      async getFileHandle(name) {
        return { async createSyncAccessHandle() {
          let bytes = Buffer.alloc(0);
          return {
            getSize: () => bytes.length,
            read: (target, { at }) => copy(bytes, target, at),
            write(part, { at }) {
              assert.equal(at, bytes.length);
              bytes = Buffer.concat([bytes, part]);
              return part.length;
            },
            close() { if (bytes.length) browserFiles.set(name, bytes); },
          };
        } };
      },
    };
    const fromRanges = await buildLocalMeshPackageFromHandle(sourceHandle, outputDirectory, true, update => progress.push(update));
    assert.equal(inputClosed, 1);
    assert.deepEqual(fromRanges, annotated);
    assert.deepEqual(progress, [
      { phase: 'triangles', completed: 0, total: 1 },
      { phase: 'triangles', completed: 1, total: 1 },
      { phase: 'properties', completed: 0, total: 1 },
      { phase: 'properties', completed: 1, total: 1 },
    ]);
    for (const [name, data] of browserFiles) assert.deepEqual(data, await readFile(join(review, name)));

    const local = await openMeshPackage(async (name) => new Blob([browserFiles.get(name)]));
    const response = await local.fetch('/pages/0');
    assert.equal(Number(response.headers.get('Content-Length')), browserFiles.get('meshes.bin').length);
    assert.deepEqual(Buffer.from(await response.arrayBuffer()), browserFiles.get('meshes.bin'));
    assert.deepEqual(await (await local.fetch('/elements/0')).json(), JSON.parse(property));
    assert.equal((await local.fetch('/pages/01')).status, 404);
    const abort = new AbortController();
    abort.abort();
    await assert.rejects(local.fetch('/pages/0', { signal: abort.signal }), { name: 'AbortError' });
    const shape = await buildMeshPages(source, geometry, false);
    assert.equal(shape.elements, undefined);
    const detailed = viewsOfPage(Uint8Array.from(await readFile(join(review, 'meshes.bin'))).buffer, annotated.pages[0]);
    const bare = viewsOfPage(Uint8Array.from(await readFile(join(geometry, 'meshes.bin'))).buffer, shape.pages[0]);
    assert.deepEqual([...detailed.tags], [0]);
    assert.deepEqual(detailed.position, bare.position);
    assert.deepEqual(detailed.index, bare.index);
    input[0] = 0;
    await assert.rejects(buildLocalMeshPackageFromHandle(sourceHandle, outputDirectory), /Expected an IOViewer \.ivmesh source/);
    assert.equal(inputClosed, 2);
  } finally {
    await removeFixture(folder);
  }
});
