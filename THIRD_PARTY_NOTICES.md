# Third-party notices

## jQuery Sparkline

Tasty Text adapts region selection, segmented area fill and spot selection from jQuery Sparkline by Gareth Watts / Splunk. Upstream: https://github.com/gwatts/jquery.sparkline ; revision `657f42892ee384691e2540fae1f04058da4145d5` (version.txt: 2.1.3). The upstream project page advertises release 2.1.2; this snapshot is the repository revision, not that release.

Copyright (c) 2012, Splunk Inc.
All rights reserved.

Redistribution and use in source and binary forms, with or without modification,
are permitted provided that the following conditions are met:

    * Redistributions of source code must retain the above copyright notice,
      this list of conditions and the following disclaimer.
    * Redistributions in binary form must reproduce the above copyright notice,
      this list of conditions and the following disclaimer in the documentation
      and/or other materials provided with the distribution.
    * Neither the name of Splunk Inc nor the names of its contributors may
      be used to endorse or promote products derived from this software without
      specific prior written permission.

THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS AND CONTRIBUTORS "AS IS" AND ANY
EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE IMPLIED WARRANTIES
OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR PURPOSE ARE DISCLAIMED. IN NO EVENT
SHALL THE COPYRIGHT OWNER OR CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL,
SPECIAL, EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO, PROCUREMENT
OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR PROFITS; OR BUSINESS INTERRUPTION)
HOWEVER CAUSED AND ON ANY THEORY OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY,
OR TORT (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE OF THIS
SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.

## Built-in typefaces

The original font binaries are distributed unmodified. The full font-specific
copyright and license notices are in `src/tasty/fonts/*-LICENSE.txt` and ship in
`dist/fonts/`. The manifest in the same directory records source URLs and SHA-256
checksums. See [the font catalog](docs/FONTS.md) for collection provenance and the
reviewed licenses. These font licenses are separate from the library’s license.

- **Geist Sans** — OFL-1.1. [Geist-LICENSE.txt](src/tasty/fonts/Geist-LICENSE.txt); [source](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569).
- **Geist Mono** — OFL-1.1. [geist-mono-LICENSE.txt](src/tasty/fonts/geist-mono-LICENSE.txt); [source](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569).
- **Bebas Neue** — OFL-1.1. [bebas-neue-LICENSE.txt](src/tasty/fonts/bebas-neue-LICENSE.txt); [source](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/bebasneue).
- **Grand Hotel** — OFL-1.1. [grand-hotel-LICENSE.txt](src/tasty/fonts/grand-hotel-LICENSE.txt); [source](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/grandhotel).
- **Spectral** — OFL-1.1. [spectral-LICENSE.txt](src/tasty/fonts/spectral-LICENSE.txt); [source](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/spectral).

- **Allo** — OFL-1.1. [allo-LICENSE.txt](src/tasty/fonts/allo-LICENSE.txt); [source](https://github.com/joshpuckett/allo/releases/tag/v1.0.3).
- **Inter** — OFL-1.1. [inter-LICENSE.txt](src/tasty/fonts/inter-LICENSE.txt); [source](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/inter).

### Website and poster assets

The site foundation in `src/styles/report-base.css` is original project CSS. No Vercel/GeistCN stylesheet or Vercel logo masks are bundled. The old poster reference image is excluded. Fonts and documentary media retain the licenses and credits below.


## Source-backed gallery examples

See [gallery sources and transformations](examples/gallery/README.md) for the source of every card.

- Webb deep field: NASA, ESA, CSA, STScI.
- Ingenuity first-flight video and extracted poster: NASA/JPL-Caltech/ASU/MSSS.
- Humpback recording: NOAA PMEL Acoustics Program; original WAV retained.
- CO₂ measurements: NOAA Global Monitoring Laboratory; source header retained in the snapshot.
- Iris data: Fisher, R. (1936), UCI Machine Learning Repository, https://doi.org/10.24432/C56C76, [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). The card selects the 50 Iris-setosa petal lengths from the unchanged downloaded dataset.
- Shakespeare and Emily Dickinson: public-domain text excerpts. Nobel Prize citation: short attributed excerpt, © Nobel Foundation. Other reports are factual summaries with source links; their underlying publications retain their respective rights.

Media are educational illustrations, not endorsements. NASA partner credits are preserved; these materials are not relicensed as library code.

Run `npm ci` and `npm run notices` after dependency updates. The generated inventory is platform-specific; other-platform binary distributions retain their own package notices.

## Icons

Lucide retains its ISC license. The application uses one shared Lucide collection with kebab-case names. Preserve the full package notice when redistributing icons.

## Goeist fonts

Goeist Sans, Goeist Mono and Goeist Serif by Aniket Pawar / Shadcn Labs are distributed under OFL-1.1. The unchanged WOFF2 files are pinned to [upstream commit 085f509](https://github.com/shadcn-labs/goeist-font/tree/085f5090d43813e72304b712f6ab8e0630007520). The full [license](src/tasty/fonts/goeist-LICENSE.txt) retains the Goeist modifications and original Geist / Vercel / basement.studio copyright notices. Source URLs and SHA-256 hashes are recorded in the font manifest.

## Caveat font

Caveat is Copyright 2014 The Caveat Project Authors and distributed under OFL-1.1. The [pinned Google Fonts source](https://github.com/google/fonts/tree/5026800714d07231937d92eb4cceabf06e05d74e/ofl/caveat) is losslessly compressed into a WOFF2 container without glyph subsetting. The full [license](src/tasty/fonts/caveat-LICENSE.txt), source checksum and bundled checksum are retained.
