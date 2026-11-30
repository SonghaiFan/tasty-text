# Built-in font catalog

Eleven bundled families cover everyday sans serif, reading serif, monospace, script, rounded, and condensed display styles.

| Style | Family / API value | Files | License |
| --- | --- | ---: | --- |
| Sans serif | [Geist Sans](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569) · `geist` | 1 | [OFL-1.1](../src/tasty/fonts/Geist-LICENSE.txt) |
| Monospace | [Geist Mono](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569) · `geist-mono` | 1 | [OFL-1.1](../src/tasty/fonts/geist-mono-LICENSE.txt) |
| Condensed display | [Bebas Neue](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/bebasneue) · `bebas-neue` | 1 | [OFL-1.1](../src/tasty/fonts/bebas-neue-LICENSE.txt) |
| Script | [Grand Hotel](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/grandhotel) · `grand-hotel` | 1 | [OFL-1.1](../src/tasty/fonts/grand-hotel-LICENSE.txt) |
| Serif | [Spectral](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/spectral) · `spectral` | 14 | [OFL-1.1](../src/tasty/fonts/spectral-LICENSE.txt) |
| Rounded sans serif | [Allo](https://github.com/joshpuckett/allo/releases/tag/v1.0.3) · `allo` | 10 | [OFL-1.1](../src/tasty/fonts/allo-LICENSE.txt) |
| Sans serif | [Inter](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/inter) · `inter` | 2 | [OFL-1.1](../src/tasty/fonts/inter-LICENSE.txt) |
| Rounded sans serif | [Goeist Sans](https://github.com/shadcn-labs/goeist-font/tree/085f5090d43813e72304b712f6ab8e0630007520) · `goeist` | 2 | [OFL-1.1](../src/tasty/fonts/goeist-LICENSE.txt) |
| Monospace | [Goeist Mono](https://github.com/shadcn-labs/goeist-font/tree/085f5090d43813e72304b712f6ab8e0630007520) · `goeist-mono` | 2 | [OFL-1.1](../src/tasty/fonts/goeist-LICENSE.txt) |
| Serif | [Goeist Serif](https://github.com/shadcn-labs/goeist-font/tree/085f5090d43813e72304b712f6ab8e0630007520) · `goeist-serif` | 1 | [OFL-1.1](../src/tasty/fonts/goeist-LICENSE.txt) |
| Handwritten | [Caveat](https://github.com/google/fonts/tree/5026800714d07231937d92eb4cceabf06e05d74e/ofl/caveat) · `caveat` | 1 | [OFL-1.1](../src/tasty/fonts/caveat-LICENSE.txt) |

## Loading and coverage

Import `tasty-text/styles.css` once. Use the same ID in `font` on TastyText and `face` on inline Text. `body`, `serif`, and `mono` remain available as inherited/system choices and do not bundle additional fonts. `TASTY_FONTS` includes category, source and license metadata; `TASTY_FONT_GROUPS` supplies picker group labels.

The 36 WOFF2 font files total approximately 3.7 MB. CSS declares every face, but the browser requests only faces used by rendered text. TTF sources are losslessly compressed into WOFF2 containers without removing glyphs, weights, styles, or variable axes. Unsupported characters, including Chinese, use the host’s fallback fonts. Grand Hotel and Bebas Neue work best for short accents and headings. Only bundled weights/styles are native; browsers may synthesize unavailable bold or italics. No remote font service is used.

Allo 1.0.3 includes its full variable upright (weight 100–900, optical size 9–32, roundness 0–100) and nine real oblique faces. Optical sizing follows text size automatically. To change its roundness, apply `font-variation-settings: "ROND" 0` (sharp) through `"ROND" 100` (round) to your Allo text; the default is 50. Inter includes normal and italic variable faces, weight 100–900.

```mdx
<TastyText font="allo">Friendly body text.</TastyText>

An inline <Text face="inter">Inter accent</Text>.
```

## License and provenance

Every binary has a SHA-256 digest and source link; converted faces also record the source digest and conversion method in `src/tasty/fonts/manifest.json`. Each font’s complete OFL-1.1 license is distributed beside its WOFF2 binaries. Retain those notices when distributing the assets.

## Goeist

Goeist Sans and Mono include upright and italic variable faces with weights 100–900. Goeist Serif has one regular-weight face with its original Element Shape (`ELSH`) axis intact. Use `font-variation-settings: "ELSH" 0` for round dots, or the upstream square, triangle and heart settings at 25, 50 and 100. All five files are unchanged upstream WOFF2 binaries from the pinned source commit; the Goeist and original Geist copyright notices are retained.

```mdx
<Text face="goeist">A softer interface.</Text>
<Text face="goeist-mono">const hello = "world";</Text>
<Text face="goeist-serif">An editorial voice.</Text>
```

## Caveat

Caveat by Pablo Impallari / The Caveat Project Authors provides a casual handwritten voice for short annotations and body text. The bundled variable face covers weights 400–700 in one WOFF2 file, with its original glyph coverage and OpenType features retained. Use `<Text face="caveat">A note to remember.</Text>` or `<TastyText font="caveat">` for a whole document.
