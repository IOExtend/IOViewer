import { buildMeshPagesFromSource, buildWorkerPage } from './meshBuilder.js';

export { buildOverviewPage, buildWorkerPage, overviewReady } from './meshBuilder.js';

const WINDOW_BYTES = 64 * 1024;
const overviewWorkerLimit = 20;

function blobSource(file) {
  const reader = new FileReaderSync();
  let windowStart = -1, bytes;
  return {
    length: file.size,
    read(target, offset) {
      if (offset >= file.size || target.length === 0) return 0;
      const start = Math.floor(offset / WINDOW_BYTES) * WINDOW_BYTES;
      if (start !== windowStart) {
        bytes = new Uint8Array(reader.readAsArrayBuffer(file.slice(start, start + WINDOW_BYTES)));
        windowStart = start;
      }
      const inside = offset - start;
      const part = bytes.subarray(inside, inside + target.length);
      target.set(part);
      return part.length;
    },
  };
}

// Called in a dedicated worker. The caller owns the empty temporary output directory.
export async function buildLocalMeshPackage(file, directory, includeBim = true, onProgress) {
  return buildMeshPackage(blobSource(file), directory, includeBim, onProgress);
}

export async function buildLocalMeshPackageFromHandle(file, directory, includeBim = true, onProgress, overviewWorkerUrl) {
  const input = await file.createSyncAccessHandle();
  const overviewWorkers = startOverviewWorkers(overviewWorkerUrl);
  try {
    const source = { length: input.getSize(), read: (target, offset) => input.read(target, { at: offset }) };
    return await buildMeshPackage(source, directory, includeBim, onProgress, overviewWorkers);
  } finally {
    overviewWorkers?.close();
    input.close();
  }
}

function startOverviewWorkers(url) {
  const count = Math.min(overviewWorkerLimit, (globalThis.navigator?.hardwareConcurrency ?? 1) - 2);
  if (!url || typeof Worker !== 'function' || count < 2) return undefined;
  const workers = [];
  function discard(slot) {
    const worker = workers[slot];
    workers[slot] = undefined;
    worker?.terminate();
  }
  function close() {
    for (let slot = 0; slot < workers.length; slot++) discard(slot);
  }
  function waitForJob(worker, slot) {
    worker.onmessage = null;
    worker.onerror = worker.onmessageerror = () => discard(slot);
  }
  try {
    for (let slot = 0; slot < count; slot++) {
      const worker = new Worker(url, { type: 'module' });
      workers.push(worker);
      waitForJob(worker, slot);
    }
  } catch {
    close();
    return undefined;
  }
  // The buffers go to the worker, so a page its worker did not build is prepared again and built here.
  async function run(slot, prepare, buffersOf) {
    const worker = workers[slot];
    const message = prepare();
    if (!worker) return buildWorkerPage(message);
    try {
      return await new Promise((resolve, reject) => {
        worker.onmessage = ({ data }) => data?.page ? resolve(data.page) : reject(new Error(data?.error ?? 'Invalid overview worker response.'));
        worker.onerror = reject;
        worker.onmessageerror = reject;
        worker.postMessage(message, buffersOf(message));
      });
    } catch {
      discard(slot);
      return buildWorkerPage(prepare());
    } finally {
      if (workers[slot]) waitForJob(worker, slot);
    }
  }
  return {
    size: count,
    close,
    build: (slot, assemble, bounds) => run(slot, () => ({ mesh: assemble(), bounds }), ({ mesh }) => [
      mesh.position.buffer, mesh.normal.buffer, mesh.color.buffer, mesh.opaque.buffer, mesh.blended.buffer,
    ]),
    buildLeaf: (slot, prepare) => run(slot, () => ({ leaf: prepare() }), ({ leaf }) => [leaf.bytes.buffer]),
  };
}

async function buildMeshPackage(source, directory, includeBim, onProgress, overviewWorkers) {
  // OPFS acquisition is asynchronous. The mesh builder only uses synchronous reads and writes.
  const handles = new Map();
  try {
    for (const name of ['meshes.bin', 'shapes.bin', 'elements.bin', 'manifest.json']) {
      const file = await directory.getFileHandle(name, { create: true });
      const handle = await file.createSyncAccessHandle();
      handles.set(name, handle);
      if (handle.getSize() !== 0) throw new Error('Mesh output must be empty.');
    }
    return await buildMeshPagesFromSource(source, (name) => {
      const handle = handles.get(name);
      // Property records are appended once and only read after closing. Mesh
      // pages need immediate read-back while building the next overview level.
      const buffer = name === 'elements.bin' ? new Uint8Array(WINDOW_BYTES) : null;
      let end = 0, used = 0;
      function append(data) {
        for (let at = 0; at < data.length;) {
          const count = handle.write(data.subarray(at), { at: end });
          if (!Number.isInteger(count) || count <= 0 || count > data.length - at) {
            throw new Error('Could not write the local mesh package.');
          }
          at += count;
          end += count;
        }
      }
      function flush() {
        if (!used) return;
        const pending = buffer.subarray(0, used);
        used = 0; // close() runs even after a failed partial write. Never retry it.
        append(pending);
      }
      return {
        read: (target, offset) => handle.read(target, { at: offset }),
        write(data) {
          if (!buffer) return append(data);
          if (data.length > buffer.length - used) flush();
          if (data.length >= buffer.length) return append(data);
          buffer.set(data, used);
          used += data.length;
        },
        close() {
          flush();
          handle.close();
          handles.delete(name);
        },
      };
    }, includeBim, onProgress, overviewWorkers);
  } finally {
    for (const handle of handles.values()) handle.close();
  }
}
