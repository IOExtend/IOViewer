# AGENTS.md

## Scope and workflow

- Read [CONTRIBUTING.md](CONTRIBUTING.md) and [README.md](README.md) before making changes. Check existing issues and pull requests; discuss larger changes in an issue first. Keep diffs focused and preserve unrelated edits.
- Follow the surrounding C# and JavaScript conventions, nullable reference types and warnings-as-errors policy. Document new or changed public APIs with XML comments; keep explanatory comments brief and in English. Library code must not write to the console; the CLI sends diagnostics to standard error.
- Develop independently under the clean-room policy. Do not use vendor/decompiled/leaked source, proprietary SDKs, copied viewer implementations or confidential/customer models. Use synthetic fixtures and keep private files and metadata outside version control. Follow [SECURITY.md](SECURITY.md) for private reporting of security issues.

## Repository boundaries

- `src/IOViewer`: managed viewer library, scene imports and HTML/JSON exports. It consumes the shared IOScene contract; keep the library dependent only on IOScene and the .NET runtime. Format-specific source readers belong in their own engine/adapter packages.
- `src/IOViewer.Cli`: CLI integration with source-format adapters. Keep existing exit codes and diagnostics meaningful. `tests/IOViewer.Tests` contains managed tests, and `tests/fixtures/viewer` contains browser fixtures.
- `src/IOViewer/Viewer`: three.js viewer source and browser tests. The generated HTML must remain self-contained and work offline without CDNs, remote fonts or network requests. Keep exact npm dependency pins; document any authorized third-party changes in THIRD-PARTY-NOTICES.md.
- Preserve scene identity, coordinate/placement conventions, geometry indices, and metadata across imports/exports. Test the actual generated output and user-visible behavior, not just internal helper results.

## Build and verification

Use the SDK specified by `global.json` and both .NET 8/10 runtimes. From the repository root:

```sh
dotnet restore IOViewer.slnx
dotnet build IOViewer.slnx -c Release --no-restore
dotnet test IOViewer.slnx -c Release --no-build
```

For changes in the JS viewer use Node.js 24 from `src/IOViewer/Viewer`:

```sh
npm ci
npm run build
npm test
npx playwright install chromium firefox
npm run e2e
npx playwright test --project=firefox
```

- Commit rebuilt `src/IOViewer/Viewer/dist/viewer.js` with its source changes; never edit the generated bundle by hand. CI checks that it matches the build. Linux headless environments may require browser system dependencies and Xvfb, as documented in CONTRIBUTING.md. Include keyboard/accessibility checks for affected UI interactions.
- For rendering performance changes, use `npm run perf` and the workloads in [the performance baseline](docs/viewer-performance-baseline.md). Report actual measured before/after results on the same configuration.
- For package or adapter dependency changes, follow the IOScene version-range and local-feed instructions in CONTRIBUTING.md. Do not commit local-feed configuration or reference an unpublished package lower bound. Run the package checks in `.github/workflows/ci.yml` for packaging changes.
- Add focused regression tests for behavior changes. In the PR, describe the problem/change, relevant generated HTML changes, exact checks and results, and anything not tested (such as private Revit fixture checks requiring `IOVIEWER_RVT_FILE`). Do not claim unrun tests. Leave merges, release tags and publishing to maintainers unless explicitly authorized.
