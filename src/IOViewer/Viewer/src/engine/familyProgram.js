import { binaryViewType } from '../data.js';
import { octEncodeInto } from './quantize.js';

// The meshes the program of a family page computed for one type (familyTypeProgram's compute) as model data like the
// page's own: the same elements and materials, a geometry and an instance per mesh. The meshes are in the coordinates
// of the scene; a geometry starts at the least corner of its mesh, which its instance places, so float32 holds it well.
export function familyTypeData(base, { elements }) {
  const { meta } = base;
  const numberOf = new Map(meta.elements.map((element, index) => [element.id, index]));
  const arrays = []; // [byte offset, typed array] of the views in the one buffer of the data
  let size = 0;
  const store = (array, t) => {
    const view = { o: size, n: array.length, t };
    arrays.push([size, array]);
    size += Math.ceil(array.byteLength / 4) * 4;
    return view;
  };
  const geometries = [];
  const placed = []; // [material, element, translation] of each instance
  for (const { id, meshes } of elements) {
    const element = numberOf.get(id);
    if (element === undefined) throw new Error(`The family program names the unknown element ${id}.`);
    for (const mesh of meshes) {
      const material = meta.familyTypes.program.materials[mesh.material > 0 ? mesh.material : 0];
      if (material === undefined) throw new Error(`The family program names the unknown material ${mesh.material}.`);
      const local = mesh.positions.map((value, k) => value - meta.rtcOffset[k % 3]);
      const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
      for (let k = 0; k < local.length; k++) {
        min[k % 3] = Math.min(min[k % 3], local[k]);
        max[k % 3] = Math.max(max[k % 3], local[k]);
      }
      const vertices = local.length / 3;
      const normals = new Int16Array(vertices * 2);
      for (let v = 0; v < vertices; v++) octEncodeInto(normals, v * 2, ...mesh.normals.subarray(v * 3, v * 3 + 3));
      geometries.push({
        positions: store(Float32Array.from(local, (value, k) => value - min[k % 3]), 'f32'),
        indices: vertices > 65536 ? store(mesh.indices, 'u32') : store(Uint16Array.from(mesh.indices), 'u16'),
        normals: store(normals, 'i16'),
        uvs: null,
        bbox: { min: [0, 0, 0], max: max.map((value, a) => value - min[a]) },
      });
      placed.push([material, element, min]);
    }
  }
  const count = placed.length;
  const matrices = new Float32Array(count * 12);
  placed.forEach(([, , translation], i) => matrices.set([1, 0, 0, 0, 1, 0, 0, 0, 1, ...translation], i * 12));
  const instances = {
    count,
    geometry: store(Uint32Array.from(placed, (_, i) => i), 'u32'),
    material: store(Uint32Array.from(placed, ([material]) => material), 'u32'),
    element: store(Int32Array.from(placed, ([, element]) => element), 'i32'),
    matrix: store(matrices, 'f32'),
  };
  const buffer = new ArrayBuffer(size);
  for (const [offset, array] of arrays) new array.constructor(buffer, offset, array.length).set(array);
  const view = (v) => new (binaryViewType(v, size))(buffer, v.o, v.n);
  return { meta: { ...meta, geometries, instances }, view, readView: view, releaseBinary() {}, props: base.props };
}

/**
 * The types a page with a program computes. start() starts the program once — the script the exporter wrote, reading the
 * `ioviewer-family-program` block, which may unpack what it holds before it is ready. After it, build(index) gives
 * `{ data }` (model data, see familyTypeData) or `{ refusal: { code, detail } }`. `base` is the data of the page itself,
 * which holds the saved type.
 */
export function computedTypes(base, doc = document) {
  let starting, program, failure;
  const run = async () => {
    try {
      program = await globalThis.familyTypeProgram(doc.getElementById('ioviewer-family-program').textContent);
    } catch (error) {
      failure = error; // every type then says why it has no geometry
    }
  };
  return {
    base,
    start: () => (starting ??= run()),
    build(index) {
      try {
        if (failure) throw failure;
        const result = program.compute(index);
        if (result.refusal) return { refusal: result.refusal };
        let remaining = base.meta.familyTypes.program.maxVertices;
        if (remaining !== undefined) {
          for (const { meshes } of result.elements) {
            for (const { positions } of meshes) {
              remaining -= positions.length / 3;
              if (remaining < 0) return { refusal: { code: 'too-large', detail: '' } };
            }
          }
        }
        return { data: familyTypeData(base, result) };
      } catch (error) {
        console.error(error); // the page stays usable, and the type says why it has no geometry
        return { refusal: { code: 'failed', detail: error.message } };
      }
    },
  };
}
