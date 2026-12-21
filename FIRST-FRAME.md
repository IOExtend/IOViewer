# RVT first-frame handoff for IOViewer

See the [cross-repository build matrix](https://github.com/IOExtend/RvtIO/blob/codex/rvt-first-frame-handoff/FIRST-FRAME.md). The timed runs used the unmodified IOViewer revision `aa0ecf940e488086e2ca55dde9f8b78cb88986f9`. This branch contains an independent candidate for the next experiment.

## What changed

While the overview workers run, the coordinator can process element properties in source element order. A MessageChannel schedules batches of up to 256 elements, stopping after crossing 64 KiB of property payload. A single record is never split. The channel closes after each level. The remaining writes finish before the manifest is published. Without workers, metadata or MessageChannel the coordinator uses the sequential path. A property write error must fail the package.

Compare **total package time and full first frame**. Some work moves from the properties interval to the overview interval. A shorter properties interval alone cannot establish a speedup.

## Verification

With Node 24 in `src/IOViewer/Viewer`, run `npm ci`, `npm run build`, then `node --test --test-concurrency=1 test/unit/*.test.js`. The local run used the pinned packages from the local cache. The generated viewer bundle was unchanged and 245 tests passed. The synthetic concurrent test checks byte equality and failure before publishing the manifest.

A public scene replay in Chromium used the OPFS package worker and verified all four SHA-256 digests against the control. It observed property reads during outstanding overview jobs and no worker errors. The full Playwright matrix and large-model timings for this candidate remain open. Rebuild the site's paged-storage module from this source before testing. Rebuilding the standalone viewer bundle alone does not update the site.

## Independent alternatives

Each [patch](experiments/first-frame) starts at `aa0ecf940e488086e2ca55dde9f8b78cb88986f9`. Use a separate checkout for each. Run `git apply --check` with the absolute patch path from the handoff checkout before applying it.

| Patch | Experiment |
|---|---|
| closure | Reuse vertex and edge tables when checking mesh closure in the cluster writer. |
| properties | Avoid general grouping for the instance and type property sets. |
| overview | Send source buffers to overview workers. Transfer volume went down, total runtime did not improve consistently. |
| propstream | Stream aligned property records with an indexed fallback for reordered records. |

Keep output order, element identity, full resolution triangles and picking, property offsets and package hashes intact. No speed claim is made for these alternatives.
