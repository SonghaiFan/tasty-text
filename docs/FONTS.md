# Built-in font catalog

Seven bundled families cover everyday sans serif, reading serif, monospace, script, rounded, and condensed display styles.

| Style | Family / API value | Files | License |
| --- | --- | ---: | --- |
| Sans serif | [Geist Sans](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569) · `geist` | 1 | [OFL-1.1](../src/tasty/fonts/Geist-LICENSE.txt) |
| Monospace | [Geist Mono](https://github.com/vercel/geist-font/tree/ef2597cfc42f4797676df105517ccc0a1cfa6569) · `geist-mono` | 1 | [OFL-1.1](../src/tasty/fonts/geist-mono-LICENSE.txt) |
| Condensed display | [Bebas Neue](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/bebasneue) · `bebas-neue` | 1 | [OFL-1.1](../src/tasty/fonts/bebas-neue-LICENSE.txt) |
| Script | [Grand Hotel](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/grandhotel) · `grand-hotel` | 1 | [OFL-1.1](../src/tasty/fonts/grand-hotel-LICENSE.txt) |
| Serif | [Spectral](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/spectral) · `spectral` | 14 | [OFL-1.1](../src/tasty/fonts/spectral-LICENSE.txt) |

| Rounded sans serif | [Allo](https://github.com/joshpuckett/allo/releases/tag/v1.0.3) · `allo` | 10 | [OFL-1.1](../src/tasty/fonts/allo-LICENSE.txt) |
| Sans serif | [Inter](https://github.com/google/fonts/tree/5bd87dfc525c8a0d1d8529d3684716e00c3fc59a/ofl/inter) · `inter` | 2 | [OFL-1.1](../src/tasty/fonts/inter-LICENSE.txt) |

## Loading and coverage

Import `tasty-text/styles.css` once. Use the same ID in `font` on TastyText and `face` on inline Text. `body`, `serif`, and `mono` remain available as inherited/system choices and do not bundle additional fonts. `TASTY_FONTS` includes category, source and license metadata; `TASTY_FONT_GROUPS` supplies picker group labels.

The 30 original font files total approximately 6.8 MB uncompressed. CSS declares every face, but the browser requests only faces used by rendered text. Original files are retained without conversion or subsetting. Unsupported characters, including Chinese, use the host’s fallback fonts. Grand Hotel and Bebas Neue work best for short accents and headings. Only bundled weights/styles are native; browsers may synthesize unavailable bold or italics. No remote font service is used.

Allo 1.0.3 includes its full variable upright (weight 100–900, optical size 9–32, roundness 0–100) and nine real oblique faces. Optical sizing follows text size automatically. To change its roundness, apply `font-variation-settings: "ROND" 0` (sharp) through `"ROND" 100` (round) to your Allo text; the default is 50. Inter includes normal and italic variable faces, weight 100–900.

```mdx
<TastyText font="allo">Friendly body text.</TastyText>

An inline <Text face="inter">Inter accent</Text>.
```

## License and provenance

Every binary has a SHA-256 digest and source link in `src/tasty/fonts/manifest.json`. Each font’s complete OFL-1.1 license is distributed beside its unmodified binaries. Retain those notices when distributing the assets.

The selection is reduced from the earlier 27-family catalog. Previously saved content that names a removed family should use one of the seven IDs above.
