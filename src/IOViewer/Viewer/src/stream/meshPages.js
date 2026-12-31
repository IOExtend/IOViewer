import { MIB } from './manifest.js';
import { validateReviewMeta } from '../data.js';

export const MESH_FORMAT = 'ioviewer-mesh-clusters-1';
export const PAGE_TRIANGLES = 8192;
export const INSTANCE_BYTES = 20; // xyz, element slot, RGBA
export const ROOT_BYTES = 48 * MIB;
// The manifest is parsed from one string. V8 holds no more than 2^29 - 24 characters in it.
export const MESH_MANIFEST_BYTES = 480 * MIB;
export const align4 = (bytes) => (bytes + 3) & ~3;
export const pageBytes = (vertices, indices, pick = false, uv = false) => {
  const mesh = vertices * 22 + indices * 2;
  const end = pick ? align4(mesh) + (indices / 3) * 4 : mesh;
  return uv ? align4(end) + vertices * 8 : end;
};
export const sizeOfPage = ({ vertices, indices, pick, uv, count }) => count === undefined ? pageBytes(vertices, indices, pick, uv) : count * INSTANCE_BYTES;
export const residentBytes = (page, shapes) => sizeOfPage(page) + (page.shape === undefined ? 0 : sizeOfPage(shapes[page.shape]));
export const MAX_PAGE_BYTES = pageBytes(PAGE_TRIANGLES * 3, PAGE_TRIANGLES * 3);
export const isPoint = (p) => Array.isArray(p) && p.length === 3 && p.every(Number.isFinite);
export const isBounds = (value) => isPoint(value?.min) && isPoint(value?.max) && value.min.every((v, i) => v <= value.max[i]);
const contains = (outer, inner) => inner.min.every((n, i) => n >= outer.min[i] && inner.max[i] <= outer.max[i]);
const count = (n) => Number.isSafeInteger(n) && n > 0;
export const MAX_ELEMENT_BYTES = 16 * MIB;
export const ELEMENT_FIELDS = ['name', 'category', 'type', 'level', 'sourceId'];

// A local package can contain many small instance batches. Bound both the
// number of pages handled in one frame and their combined memory charge.
const LOCAL_BATCH_PAGES = 96;
const READ_SLOTS = 12;
const MOVING_READ_SLOTS = 6;

export function meshUploadLimit(local, moving, interval, transferred, pageMemory) {
  if (moving) return interval < 23 ? 3 : interval < 38 ? 2 : 1;
  const slots = interval < 38 ? 6 : 3;
  if (!local || transferred.length <= slots) return slots;
  let remaining = slots * MAX_PAGE_BYTES;
  const end = Math.min(transferred.length, interval < 38 ? LOCAL_BATCH_PAGES : LOCAL_BATCH_PAGES / 2);
  for (let i = 0; i < end; i++) {
    remaining -= pageMemory(transferred[i].node);
    if (remaining < 0) return Math.max(slots, i);
  }
  return end;
}

// Successfully staged pages stay pending until drawn, but no longer need a
// reader. Refill those slots while the camera is still and files are local.
export function meshPendingLimit(local, moving, staged, batchBytes) {
  if (moving) return MOVING_READ_SLOTS;
  if (!local) return READ_SLOTS;
  // Include the proposed page. Never skip a larger page to fill spare slots.
  const reads = batchBytes <= READ_SLOTS * MAX_PAGE_BYTES ? LOCAL_BATCH_PAGES : READ_SLOTS;
  return staged + reads;
}

// The least recently used pages that make room for `needed` bytes, or none when all of them together are too few.
// Dropping them anyway makes room for smaller pages only: those are read, dropped and read again without end.
export function pagesToEvict(needed, candidates) {
  if (candidates.reduce((sum, { bytes }) => sum + bytes, 0) < needed) return [];
  candidates.sort((a, b) => a.used - b.used);
  let count = 0;
  while (needed > 0) needed -= candidates[count++].bytes;
  return candidates.slice(0, count).map(({ node }) => node);
}

// A stationary batch can otherwise block requests for the new view for dozens
// of frames. Drop only completed transfers, never in-flight reads or residents.
export function trimLocalTransfers(transferred, pending, pageMemory) {
  if (pending.size <= READ_SLOTS) return 0;
  let released = 0;
  while (transferred.length > MOVING_READ_SLOTS) {
    const { node } = transferred.pop();
    pending.delete(node);
    released += pageMemory(node);
  }
  return released;
}

export function validateMeshPages(manifest) {
  if (manifest?.format !== MESH_FORMAT || !isBounds(manifest) || !isPoint(manifest.origin)
    || (manifest.focus !== undefined && (!isBounds(manifest.focus) || !contains(manifest, manifest.focus)))
    || (manifest.placements !== undefined && (!Array.isArray(manifest.placements) || !manifest.placements.length
      || !manifest.placements.every((placement) => isBounds(placement) && contains(manifest, placement))))
    || !Array.isArray(manifest.pages) || !manifest.pages.length || !Array.isArray(manifest.roots) || !manifest.roots.length
    || (manifest.elements !== undefined && !Array.isArray(manifest.elements))) {
    throw new Error('Invalid mesh cluster manifest.');
  }
  const parent = new Uint8Array(manifest.pages.length);
  let shapeBytes = 0;
  if (manifest.shapes !== undefined) {
    if (!Array.isArray(manifest.shapes) || !manifest.shapes.length) throw new Error('Invalid mesh shapes.');
    for (const shape of manifest.shapes) {
      if (!shape || !count(shape.vertices) || !count(shape.indices) || shape.indices > PAGE_TRIANGLES * 3
        || shape.indices % 3 || shape.vertices > shape.indices || shape.offset !== shapeBytes
        || (shape.uv !== undefined && typeof shape.uv !== 'boolean') || shape.pick !== undefined || shape.count !== undefined) {
        throw new Error('Invalid mesh shape.');
      }
      shapeBytes += sizeOfPage(shape);
    }
  }
  if ((manifest.shapeBytes ?? 0) !== shapeBytes) throw new Error('Invalid mesh shape byte total.');
  if (manifest.review !== undefined) {
    if (!manifest.review || typeof manifest.review !== 'object' || Array.isArray(manifest.review)) throw new Error('Invalid mesh review.');
    validateReviewMeta({ ...manifest.review, elements: manifest.elements ?? [] });
    if (manifest.review.textures?.some(({ mime, data, sx, sy }) => !/^image\/(?:png|jpeg|webp|gif|bmp|avif)$/.test(mime)
      || typeof data !== 'string' || !Number.isFinite(sx) || !Number.isFinite(sy))) throw new Error('Invalid review texture.');
  }
  let length = 0, triangles = 0;
  for (const [id, page] of manifest.pages.entries()) {
    if (!page || !isBounds(page) || !count(page.vertices) || !count(page.indices) || page.indices > PAGE_TRIANGLES * 3
      || page.vertices > page.indices || page.indices % 3 || !Number.isSafeInteger(page.opaque)
      || page.opaque < 0 || page.opaque > page.indices || page.opaque % 3 || !Number.isFinite(page.error) || page.error < 0
      || page.offset !== length || !Array.isArray(page.children) || page.children.length > 4
      || (page.shift !== undefined && !isPoint(page.shift)) || (page.pick !== undefined && typeof page.pick !== 'boolean')
      || (page.pick && (!manifest.elements?.length || page.children.length))
      || (page.uv !== undefined && typeof page.uv !== 'boolean')
      || (page.members !== undefined && (!page.pick || !Array.isArray(page.members) || !page.members.length
        || page.members.some((member, i) => !Number.isInteger(member) || member < 0 || member >= manifest.elements.length
          || (i > 0 && member <= page.members[i - 1]))))
      || (page.children.length === 0 && page.error !== 0)) throw new Error(`Invalid mesh cluster page ${id}.`);
    if (page.shape !== undefined || page.count !== undefined) {
      const shape = Number.isSafeInteger(page.shape) && manifest.shapes?.[page.shape];
      if (!shape || !count(page.count) || page.indices * page.count > PAGE_TRIANGLES * 3 || page.children.length
        || page.vertices !== shape.vertices || page.indices !== shape.indices || page.uv !== shape.uv
        || (page.opaque !== 0 && page.opaque !== page.indices) || page.groups?.length !== 1
        || (page.pick && !page.members)) throw new Error(`Invalid mesh instance batch ${id}.`);
    }
    if (page.groups !== undefined) {
      let at = 0;
      if (page.children.length || !Array.isArray(page.groups) || !page.groups.length || page.groups.some((group) => {
        if (!group || !count(group.count) || group.count % 3 || (group.closed !== undefined && typeof group.closed !== 'boolean')
          || (group.texture !== undefined && (!page.uv || !Number.isInteger(group.texture) || group.texture < 0
            || group.texture >= (manifest.review?.textures?.length ?? 0)))) return true;
        const start = at;
        at += group.count;
        return start < page.opaque && at > page.opaque;
      }) || at !== page.indices) throw new Error(`Invalid mesh groups at page ${id}.`);
    }
    length += sizeOfPage(page);
    if (!page.children.length) triangles += page.indices / 3 * (page.count ?? 1);
    for (const child of page.children) {
      if (!Number.isSafeInteger(child) || child < 0 || child >= id || parent[child] || manifest.pages[child].error > page.error) {
        throw new Error(`Invalid cluster hierarchy at page ${id}.`);
      }
      if (!contains(page, manifest.pages[child])) throw new Error(`A child exceeds the bounds of page ${id}.`);
      parent[child] = 1;
    }
  }
  let pinned = 0, overview = 0;
  for (const root of manifest.roots) {
    if (!Number.isSafeInteger(root) || root < 0 || root >= parent.length || parent[root]) throw new Error('Invalid mesh cluster root.');
    if (!contains(manifest, manifest.pages[root])) throw new Error('A root exceeds the scene bounds.');
    parent[root] = 1;
    overview += sizeOfPage(manifest.pages[root]);
    pinned += residentBytes(manifest.pages[root], manifest.shapes);
  }
  let propertyBytes = 0;
  for (const element of manifest.elements ?? []) {
    if (!isBounds(element) || typeof element.id !== 'string' || !/^-?\d+$/.test(element.id) || !Number.isSafeInteger(element.size)
      || element.size < 0 || element.size > MAX_ELEMENT_BYTES || element.offset !== propertyBytes
      || ELEMENT_FIELDS.some((field) => element[field] !== undefined && typeof element[field] !== 'string')) {
      throw new Error('Invalid mesh element record.');
    }
    propertyBytes += element.size;
  }
  if (!parent.every(Boolean) || !count(length) || length !== manifest.bytes || triangles !== manifest.triangles || pinned > ROOT_BYTES
    || (manifest.overview !== undefined && (manifest.overview !== overview || shapeBytes > 0)) || propertyBytes !== (manifest.propertyBytes ?? 0)) {
    throw new Error('Invalid cluster coverage or byte totals.');
  }
  return manifest;
}

export function viewsOfPage(buffer, { vertices, indices, pick, uv }) {
  if (buffer.byteLength !== pageBytes(vertices, indices, pick, uv)) throw new Error('Truncated mesh page.');
  return {
    position: new Float32Array(buffer, 0, vertices * 3),
    normal: new Int16Array(buffer, vertices * 12, vertices * 3),
    color: new Uint8Array(buffer, vertices * 18, vertices * 4),
    index: new Uint16Array(buffer, vertices * 22, indices),
    tags: pick ? new Uint32Array(buffer, align4(vertices * 22 + indices * 2), indices / 3) : null,
    uv: uv ? new Float32Array(buffer, align4(pageBytes(vertices, indices, pick)), vertices * 2) : null,
  };
}

export function readPlacements(buffer, page) {
  if (buffer.byteLength !== sizeOfPage(page)) throw new Error('Truncated mesh instance batch.');
  const data = new DataView(buffer), offset = new Float32Array(page.count * 3);
  const rgba = new Uint8Array(page.count * 4), elements = page.pick ? new Uint32Array(page.count) : null;
  for (let i = 0; i < page.count; i++) {
    const at = i * INSTANCE_BYTES;
    for (let axis = 0; axis < 3; axis++) offset[i * 3 + axis] = data.getFloat32(at + 4 * axis, true);
    rgba.set(new Uint8Array(buffer, at + 16, 4), i * 4);
    if (elements) elements[i] = data.getUint32(at + 12, true);
    if ((rgba[i * 4 + 3] === 255) !== Boolean(page.opaque)) throw new Error('Invalid instance alpha.');
  }
  const members = new Set(elements ?? []);
  if (!offset.every(Number.isFinite) || (elements && (members.size !== page.members.length || page.members.some((i) => !members.has(i))))) {
    throw new Error('Invalid mesh instance data.');
  }
  return { offset, rgba, elements };
}
