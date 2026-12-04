import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadModelData, ModelDataError, readModelMeta } from '../../src/data.js';

const emptyMeta = {
  format: 2,
  elements: [],
  materials: [],
  geometries: [],
  instances: {
    count: 0,
    geometry: { o: 0, n: 0, t: 'u32' },
    material: { o: 0, n: 0, t: 'u32' },
    element: { o: 0, n: 0, t: 'i32' },
    matrix: { o: 0, n: 0, t: 'f32' },
  },
};
const emptyMetaBlock = { textContent: JSON.stringify(emptyMeta) };

test('accepts ordered grid paths and requires at least two finite points', () => {
  const read = (grids) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify({ ...emptyMeta, grids }) }) });
  const grids = [{ start: [0, 0, 0], end: [1, 0, 0] }, { points: [[0, 0, 0], [1, 1, 0], [2, 1, 0]] }];
  assert.deepEqual(read(grids).grids, grids);
  assert.throws(() => read([{ points: [[0, 0, 0]] }]), ModelDataError);
  assert.throws(() => read([{ points: [[0, 0, 0], [1, 0, null]] }]), ModelDataError);
});

test('accepts optional source identity and rejects malformed model or level keys', () => {
  const read = (meta) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify(meta) }) });
  const meta = { ...emptyMeta, models: [{ id: 0, name: 'Architecture' }], elements: [{ levelId: 4 }, { modelId: 0 }] };
  assert.deepEqual(read(meta), meta);
  assert.deepEqual(read({ ...emptyMeta, elements: [{ level: 'Level 1' }] }).elements, [{ level: 'Level 1' }]);
  for (const invalid of [
    { ...meta, models: [{ id: '0', name: 'Architecture' }] },
    { ...meta, models: [{ id: 0, name: null }] },
    { ...meta, elements: [{ modelId: '0' }] },
    { ...meta, elements: [{ levelId: 0.5 }] },
  ]) {
    assert.throws(() => read(invalid), ModelDataError);
  }
});

test('checks optional saved viewpoint state and explicit linked-file members', () => {
  const camera = { position: [2, 2, 2], target: [0, 0, 0] };
  const read = (meta) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify(meta) }) });
  const meta = { ...emptyMeta, elements: [{}], viewpoints: [{ camera }], linkedFiles: [{ key: 'link', members: [0] }] };
  assert.deepEqual(read(meta), meta);
  for (const invalid of [
    { ...meta, viewpoints: [{ camera, hiddenElements: [1] }] },
    { ...meta, viewpoints: [{ camera, hiddenModelKeys: [1] }] },
    { ...meta, viewpoints: [{ camera, sections: { planes: [{ normal: [0, 0, 0], offset: 1 }] } }] },
    { ...meta, linkedFiles: [{ key: 'link', members: [-1] }] },
  ]) {
    assert.throws(() => read(invalid), ModelDataError);
  }
});

test('incomplete must be a boolean when present', () => {
  const read = (meta) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify(meta) }) });
  assert.equal(read({ ...emptyMeta, incomplete: true }).incomplete, true);
  assert.equal(read(emptyMeta).incomplete, undefined);
  for (const incomplete of [1, 'true', {}]) {
    assert.throws(() => read({ ...emptyMeta, incomplete }), ModelDataError);
  }
});

test('checks BCF cameras, counts and component indices', () => {
  const read = (topic) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify({
    ...emptyMeta, elements: [{}], bcfTopics: [topic],
  }) }) });
  const view = {
    camera: { position: [0, 0, 1], target: [0, 1, 1], up: [0, 0, 1], projection: 'perspective', fov: 55 },
    hiddenElements: [], selectedElements: [0], missingComponents: 1, ambiguousComponents: 0,
  };
  const topic = { title: 'Inspect', viewpoints: [view] };
  assert.deepEqual(read(topic).bcfTopics, [topic]);
  for (const invalid of [
    { ...view, selectedElements: [1] }, { ...view, visibleElements: [] }, { ...view, missingComponents: -1 },
    { ...view, camera: { ...view.camera, fov: 0 } }, { ...view, camera: { ...view.camera, up: [0, 0, 0] } },
  ]) {
    assert.throws(() => read({ ...topic, viewpoints: [invalid] }), ModelDataError);
  }
});

// A data block as the DOM has it: its text in text nodes (`pieces` of it, one node each), read with substringData.
function textBlock(text, pieces = 1) {
  const size = Math.ceil(text.length / pieces);
  const childNodes = Array.from({ length: pieces }, (_, k) => {
    const data = text.slice(k * size, (k + 1) * size);
    return { length: data.length, substringData: (offset, count) => data.substr(offset, count) };
  });
  return { textContent: text, childNodes };
}

// BIN layout: f32[3] at 0 (12 bytes), u16[3] at 12 (6 bytes + 2 padding to the next 4-byte boundary).
function fakeDocument(propsJson) {
  const bytes = new Uint8Array(20);
  const view = new DataView(bytes.buffer);
  [1.5, -2, 3.25].forEach((v, i) => view.setFloat32(i * 4, v, true));
  [7, 65535, 0].forEach((v, i) => view.setUint16(12 + i * 2, v, true));
  const meta = {
    ...emptyMeta,
    title: 'Fake',
    positions: { o: 0, n: 3, t: 'f32' },
    indices: { o: 12, n: 3, t: 'u16' },
  };
  const propsReads = { count: 0 };
  const blocks = {
    'ioviewer-meta': { textContent: JSON.stringify(meta) },
    'ioviewer-bin': textBlock(Buffer.from(bytes).toString('base64')),
    'ioviewer-props': {
      get textContent() {
        propsReads.count++;
        return propsJson;
      },
    },
  };
  return { doc: { getElementById: (id) => blocks[id] ?? null }, propsReads };
}

test('decodes META and typed views from BIN', () => {
  const { doc } = fakeDocument('{}');
  const data = loadModelData(doc);

  assert.equal(data.meta.title, 'Fake');
  const positions = data.view(data.meta.positions);
  assert.ok(positions instanceof Float32Array);
  assert.deepEqual([...positions], [1.5, -2, 3.25]);
  const indices = data.view(data.meta.indices);
  assert.ok(indices instanceof Uint16Array);
  assert.deepEqual([...indices], [7, 65535, 0]);
});

test('decodes i32 and u32 views', () => {
  const bytes = new Uint8Array(8);
  new DataView(bytes.buffer).setInt32(0, -1, true);
  new DataView(bytes.buffer).setUint32(4, 4000000000, true);
  const blocks = {
    'ioviewer-meta': emptyMetaBlock,
    'ioviewer-bin': textBlock(Buffer.from(bytes).toString('base64')),
    'ioviewer-props': { textContent: '{}' },
  };
  const data = loadModelData({ getElementById: (id) => blocks[id] });
  assert.deepEqual([...data.view({ o: 0, n: 1, t: 'i32' })], [-1]);
  assert.deepEqual([...data.view({ o: 4, n: 1, t: 'u32' })], [4000000000]);
});

test('decodes i16 views (format 3 octahedral normals)', () => {
  const bytes = new Uint8Array(4);
  new DataView(bytes.buffer).setInt16(0, -32767, true);
  new DataView(bytes.buffer).setInt16(2, 12345, true);
  const blocks = {
    'ioviewer-meta': { textContent: JSON.stringify({ ...emptyMeta, format: 3 }) },
    'ioviewer-bin': textBlock(Buffer.from(bytes).toString('base64')),
    'ioviewer-props': { textContent: '{}' },
  };
  const view = loadModelData({ getElementById: (id) => blocks[id] }).view({ o: 0, n: 2, t: 'i16' });
  assert.ok(view instanceof Int16Array);
  assert.deepEqual([...view], [-32767, 12345]);
});

test('decodes BIN larger than one 4 MB chunk', () => {
  // 3 MiB + 8 bytes: base64 text is just over 4 MiB and ends with '=' padding.
  const bytes = new Uint8Array(3 * 1024 * 1024 + 8);
  for (let i = 0; i < bytes.length; i++) bytes[i] = (i * 31 + (i >> 8)) & 0xff;
  const blocks = {
    'ioviewer-meta': emptyMetaBlock,
    'ioviewer-bin': textBlock(Buffer.from(bytes).toString('base64')),
    'ioviewer-props': { textContent: '{}' },
  };
  const data = loadModelData({ getElementById: (id) => blocks[id] });
  const decoded = data.view({ o: 0, n: bytes.length / 4, t: 'u32' });
  assert.deepEqual(decoded, new Uint32Array(bytes.buffer));
});

test('parses PROPS only on the first props() call', () => {
  const { doc, propsReads } = fakeDocument('{"42": {"Dimensions": {"Width": "200 mm"}}}');
  const data = loadModelData(doc);
  assert.equal(propsReads.count, 0);

  assert.deepEqual(data.props(42), { Dimensions: { Width: '200 mm' } });
  assert.equal(data.props(43), null);
  assert.equal(propsReads.count, 1);
});

test('empty BIN gives empty views', () => {
  const blocks = {
    'ioviewer-meta': emptyMetaBlock,
    'ioviewer-bin': textBlock(''),
    'ioviewer-props': { textContent: '{}' },
  };
  const data = loadModelData({ getElementById: (id) => blocks[id] });
  assert.equal(data.view({ o: 0, n: 0, t: 'u32' }).length, 0);
});

test('decodes BIN split over several text nodes at any character, with whitespace around it', () => {
  const bytes = Uint8Array.from({ length: 1000 }, (_, i) => (i * 7) & 0xff);
  const blocks = {
    'ioviewer-meta': emptyMetaBlock,
    'ioviewer-bin': textBlock(`
 ${Buffer.from(bytes).toString('base64')}
`, 7),
    'ioviewer-props': { textContent: '{}' },
  };
  const data = loadModelData({ getElementById: (id) => blocks[id] });
  assert.deepEqual(new Uint8Array(data.view({ o: 0, n: 250, t: 'u32' }).buffer, 0, 1000), bytes);
});

test('releaseBinary frees BIN: views throw afterwards, META and PROPS stay', () => {
  const { doc } = fakeDocument('{"42": {}}');
  const data = loadModelData(doc);
  data.releaseBinary();
  assert.throws(() => data.view(data.meta.positions), /released/);
  assert.equal(data.meta.title, 'Fake');
  assert.deepEqual(data.props(42), {});
});

test('reads a scoped typed view after releasing BIN, across text node and base64 boundaries', () => {
  const bytes = Uint8Array.from({ length: 23 }, (_, i) => i);
  const encoded = Buffer.from(bytes).toString('base64');
  const bin = 'ioviewer-bin';
  const blocks = { 'ioviewer-meta': emptyMetaBlock, 'ioviewer-props': { textContent: '{}' } };
  const view = { o: 4, n: 9, t: 'u16' };
  for (const text of [encoded, ` \n${encoded.slice(0, 9)}\t${encoded.slice(9)}\r\n`]) {
    blocks[bin] = textBlock(text, 7);
    const data = loadModelData({ getElementById: (id) => blocks[id] });
    const expected = Array.from(data.view(view));
    const tail = Array.from(data.view({ o: 20, n: 1, t: 'u16' }));
    data.releaseBinary();
    assert.deepEqual(Array.from(data.readView(view)), expected);
    assert.deepEqual(Array.from(data.readView({ o: 20, n: 1, t: 'u16' })), tail);
    assert.throws(() => data.readView({ ...view, o: 6 }), ModelDataError);
    assert.throws(() => data.view(view), /released/);
  }
});

test('BIN without its padding decodes as atob does', () => {
  const blocks = { 'ioviewer-meta': emptyMetaBlock, 'ioviewer-bin': textBlock('QUJDRA'), 'ioviewer-props': { textContent: '{}' } };
  const data = loadModelData({ getElementById: (id) => blocks[id] });
  assert.deepEqual(new Uint8Array(data.view({ o: 0, n: 1, t: 'u32' }).buffer, 0, 4), new Uint8Array([65, 66, 67, 68]));
});

test('uses the native Uint8Array.setFromBase64 where there is one, with the same result', () => {
  const native = Object.getOwnPropertyDescriptor(Uint8Array.prototype, 'setFromBase64');
  let calls = 0;
  // A counting wrapper of the native one, or a stand-in with the standard's contract: decodes into this array and
  // returns { read, written }.
  Uint8Array.prototype.setFromBase64 = function (text) {
    calls++;
    if (native) return native.value.call(this, text);
    const decoded = Buffer.from(text, 'base64');
    this.set(decoded);
    return { read: text.length, written: decoded.length };
  };
  try {
    const bytes = Uint8Array.from({ length: 5 * 1024 * 1024 }, (_, i) => (i * 13) & 0xff);
    const blocks = {
      'ioviewer-meta': emptyMetaBlock,
      'ioviewer-bin': textBlock(Buffer.from(bytes).toString('base64'), 3),
      'ioviewer-props': { textContent: '{}' },
    };
    const data = loadModelData({ getElementById: (id) => blocks[id] });
    assert.ok(calls > 1);
    assert.deepEqual(new Uint8Array(data.view({ o: 0, n: bytes.length / 4, t: 'u32' }).buffer, 0, bytes.length), bytes);
  } finally {
    if (native) Object.defineProperty(Uint8Array.prototype, 'setFromBase64', native);
    else delete Uint8Array.prototype.setFromBase64;
  }
});

test('damaged data blocks throw ModelDataError: bad JSON, bad base64, a missing block', () => {
  const blocks = (meta, bin) => ({ getElementById: (id) => ({ 'ioviewer-meta': meta, 'ioviewer-bin': bin })[id] ?? null });
  assert.throws(() => loadModelData(blocks({ textContent: '{"format": 3,' }, textBlock(''))), ModelDataError);
  assert.throws(() => loadModelData(blocks(emptyMetaBlock, textBlock('A*B$'))), ModelDataError);
  assert.throws(() => loadModelData(blocks(emptyMetaBlock, undefined)), ModelDataError);
});

test('wrong META structure fails before reading the binary block', () => {
  for (const meta of [[], {}, { ...emptyMeta, instances: { ...emptyMeta.instances, count: 1 } },
    { ...emptyMeta, elements: [null] }, { ...emptyMeta, geometries: [{}] },
    { ...emptyMeta, clashTests: [{ clashes: {} }] }]) {
    const doc = {
      getElementById(id) {
        assert.equal(id, 'ioviewer-meta');
        return { textContent: JSON.stringify(meta) };
      },
    };
    assert.throws(() => loadModelData(doc), ModelDataError);
  }
});

test('views outside BIN, misaligned or of an unknown type throw ModelDataError (a truncated file)', () => {
  const { doc } = fakeDocument('{}');
  const data = loadModelData(doc);
  assert.throws(() => data.view({ o: 12, n: 3, t: 'f32' }), ModelDataError); // 24 bytes, BIN has 20
  assert.throws(() => data.view({ o: 2, n: 1, t: 'f32' }), ModelDataError);
  assert.throws(() => data.view({ o: 0, n: -1, t: 'u16' }), ModelDataError);
  assert.throws(() => data.view({ o: 0, n: 1, t: 'f64' }), ModelDataError);
  assert.deepEqual([...data.view({ o: 16, n: 1, t: 'u32' })], [0]); // up to the last byte
});

test('familyTypes with an instance number out of range or a wrong shape is rejected', () => {
  const instances = {
    count: 2, geometry: { o: 0, n: 2, t: 'u32' }, material: { o: 0, n: 2, t: 'u32' },
    element: { o: 0, n: 2, t: 'i32' }, matrix: { o: 0, n: 24, t: 'f32' },
  };
  const read = (familyTypes) => readModelMeta({ getElementById: () => ({ textContent: JSON.stringify({ ...emptyMeta, instances, familyTypes }) }) });
  const saved = { name: 'A', parameters: [['Width', '900 mm'], ['Cost', null]], instances: [0] };
  const refused = { name: 'B', parameters: [], instances: [], refusal: { code: 'not-computed', detail: '' } };
  assert.equal(read({ saved: 0, types: [saved, refused] }).familyTypes.types.length, 2);
  for (const familyTypes of [
    1,
    { saved: 0 },
    { saved: 0, types: [null] },
    { saved: -1, types: [saved] },
    { saved: 2, types: [saved, refused] },
    { saved: 1, types: [saved, refused] },
    ...[[2], [-1], [0.5], 'x', undefined].map((value) => ({ saved: 0, types: [{ ...saved, instances: value }] })),
    ...[1, undefined].map((name) => ({ saved: 0, types: [{ ...saved, name }] })),
    ...['x', [['a']], [['a', 1]], [[1, 'a']], [null]].map((parameters) => ({ saved: 0, types: [{ ...saved, parameters }] })),
    ...[1, { code: 1, detail: '' }, { code: 'x' }].map((refusal) => ({ saved: 0, types: [saved, { ...refused, refusal }] })),
    { saved: 0, types: [saved, { ...refused, instances: [1] }] },
  ]) {
    assert.throws(() => read(familyTypes), ModelDataError, JSON.stringify(familyTypes));
  }
});

test('a family with a program names its materials, and its other types have no instances of their own', () => {
  const instances = {
    count: 1, geometry: { o: 0, n: 1, t: 'u32' }, material: { o: 0, n: 1, t: 'u32' },
    element: { o: 0, n: 1, t: 'i32' }, matrix: { o: 0, n: 12, t: 'f32' },
  };
  const meta = { ...emptyMeta, rtcOffset: [0, 0, 0], materials: [{ color: [0, 0, 0], opacity: 1 }], instances };
  const saved = { name: 'A', parameters: [], instances: [0] };
  const other = { name: 'B', parameters: [], instances: [] };
  const program = { materials: { 0: 0, 4376: 0 } };
  const read = (familyTypes, extra = {}) =>
    readModelMeta({ getElementById: () => ({ textContent: JSON.stringify({ ...meta, familyTypes, ...extra }) }) });
  const valid = { saved: 0, types: [saved, other], program };
  assert.equal(read(valid).familyTypes.program.materials['4376'], 0);
  assert.equal(read({ ...valid, program: { ...program, maxVertices: 0 } }).familyTypes.program.maxVertices, 0);
  for (const familyTypes of [
    ...[1, {}, { materials: [0] }].map((value) => ({ ...valid, program: value })),
    ...[-1, 1.5, '3', null].map((maxVertices) => ({ ...valid, program: { ...program, maxVertices } })),
    ...[{}, { 5: 0 }, { 0: 1 }, { 0: -1 }, { 0: 0.5 }, { 0: '0' }].map((materials) => ({ ...valid, program: { materials } })),
    { ...valid, types: [saved, { ...other, instances: [0] }] },
  ]) {
    assert.throws(() => read(familyTypes), ModelDataError, JSON.stringify(familyTypes));
  }
  assert.throws(() => read(valid, { rtcOffset: undefined }), ModelDataError);
  const none = (n, t) => ({ o: 0, n, t });
  const empty = { count: 0, geometry: none(0, 'u32'), material: none(0, 'u32'), element: none(0, 'i32'), matrix: none(0, 'f32') };
  assert.throws(() => read(valid, { points: empty }), ModelDataError);
  assert.throws(() => read(valid, { lines: empty }), ModelDataError);
});
