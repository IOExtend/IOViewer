# Third-party notices

The IOViewer library embeds a prebuilt viewer script (`src/IOViewer/Viewer/dist/viewer.js`) in every generated HTML
file. That script bundles the third-party component listed below. Apart from it, IOViewer uses only the .NET runtime
libraries (MIT, copyright (c) .NET Foundation and Contributors).

Development and build-time tools (esbuild, Playwright, xunit, xunit.runner.visualstudio, Microsoft.NET.Test.Sdk) are
not part of the published packages or the generated HTML.

The offline mesh LOD builder also uses meshoptimizer 1.3.0. It is a build-time dependency and ships under the MIT
license, copyright © 2016–2026 Arseny Kapoulkine. [Source and license](https://github.com/zeux/meshoptimizer/tree/v1.3)

## three.js 0.186.1

- Source: <https://github.com/mrdoob/three.js>
- License: MIT

```text
The MIT License

Copyright © 2010-2026 three.js authors

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in
all copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN
THE SOFTWARE.
```

## IOViewer.Cli tool package

The `IOViewer.Cli` tool package reads IFC, Revit and Navisworks cache files and computes clash results. Besides
`IOViewer` and `IOScene` (MIT, copyright (c) 2026 mahach666) it ships the assemblies listed below. The `IOViewer`
library package references none of them.

| Component | Use | License |
|---|---|---|
| [PclIO and PclIO.Scene](https://github.com/IOExtend/PclIO) | read point clouds | MIT, copyright (c) 2026 mahach666 |
| [Microsoft.Data.Sqlite](https://github.com/dotnet/efcore) | read scanner project metadata | MIT, copyright (c) Microsoft Corporation |
| [SQLitePCLRaw](https://github.com/ericsink/SQLitePCL.raw) and [SQLite](https://sqlite.org/copyright.html) | SQLite bindings and database runtime | Apache-2.0, copyright (c) 2014–2024 SourceGear, LLC, and SQLite in the public domain |
| [SkiaSharp and native assets](https://github.com/mono/SkiaSharp) | decode and encode photographs | MIT, copyright (c) 2015–2016 Xamarin, Inc. and 2017–2018 Microsoft Corporation |
| [IOCoord](https://github.com/IOExtend/IOScene) 0.1.0-preview.1 | hard clash and clearance checks | MIT, copyright (c) 2026 mahach666 |
| [IfcIO](https://github.com/IOExtend/IfcIO) 0.11.1 and IfcIO.Scene 0.11.1 | read IFC files into a scene | MIT, copyright (c) 2026 IfcIO contributors |
| [NwcIO](https://github.com/IOExtend/NwcIO) 0.13.0 and NwcIO.Scene 0.13.0 | read Navisworks caches into a scene | MIT, copyright (c) 2026 mahach666 |
| [RvtIO](https://github.com/IOExtend/RvtIO) 0.4.0 and RvtIO.Scene 0.4.0 | read Revit files into a scene | MIT, copyright (c) 2026 mahach666 |
| .NET runtime libraries (DeflateManaged sources, compiled into RvtIO) | managed inflate implementation adapted for tolerant decoding | MIT, copyright (c) .NET Foundation and Contributors |
| [OpenMcdf](https://github.com/openmcdf/openmcdf) 3.4.0, used by RvtIO | reads the compound file container of Revit files | MPL-2.0, copyright (c) 2010-2026 Federico Blaseotto, Jeremy Powell |
| [SharpZipLib](https://github.com/icsharpcode/SharpZipLib) 1.4.2, used by RvtIO | stream decompression | MIT, copyright (c) 2000-2022 SharpZipLib Contributors |
| [BouncyCastle.Cryptography](https://github.com/bcgit/bc-csharp) 2.7.0, used by RvtIO | streaming SHA-256 in browser builds | MIT-based, copyright (c) 2000-2026 The Legion of the Bouncy Castle Inc. |

SQLitePCLRaw uses the [Apache License 2.0](https://www.apache.org/licenses/LICENSE-2.0). The CLI package includes the SkiaSharp native asset notices in `licenses/SkiaSharp-NOTICES.txt`.

OpenMcdf is distributed unmodified under the Mozilla Public License 2.0 (<https://mozilla.org/MPL/2.0/>); its source
code is available at <https://github.com/openmcdf/openmcdf>.

The MIT-licensed components above are distributed under the following terms, each with the copyright line given in the
table:

```text
Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

## Bouncy Castle license

From the BouncyCastle.Cryptography 2.7.0 NuGet package, `LICENSE.md`
([upstream release](https://github.com/bcgit/bc-csharp/blob/release-2.7.0/LICENSE.md)).

```text
MIT License (https://opensource.org/licenses/MIT)

Copyright (c) 2000-2026 The Legion of the Bouncy Castle Inc. (https://www.bouncycastle.org).
Permission is hereby granted, free of charge, to any person obtaining a copy of this software and
associated documentation files (the "Software"), to deal in the Software without restriction,
including without limitation the rights to use, copy, modify, merge, publish, distribute,
sub license, and/or sell copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions: The above copyright notice and this
permission notice shall be included in all copies or substantial portions of the Software.

**THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT
NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND
NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM,
DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT
OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.**
```

buildingSMART and IFC are registered trademarks or standards of buildingSMART International Ltd.; IfcIO is an
independent implementation of the IFC schemas. Autodesk and Revit are trademarks of Autodesk, Inc.; RvtIO is not
affiliated with, endorsed by or sponsored by Autodesk.
