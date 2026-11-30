# Composing display typography

`MixedType` replaces selected letters with a bundled font. `Sticker` is an independent inline component: insert it anywhere you can place a span, inside or outside the effect. Neither requires `ArtText`.

```tsx
import {ArtText, MixedType, Sticker} from 'tasty-text/mdx';
import 'tasty-text/styles.css';

<ArtText template="poster">
  <MixedType>
    {"ANYTHING\nWORTH HAVING\nTAKES "}
    <Sticker kind="globe" />
    {" TIME"}
  </MixedType>
</ArtText>

<p>Make <MixedType>TIME</MixedType> <Sticker kind="sparkles" /></p>
```

`ArtText` only provides the optional poster layout: background, base font, spacing and responsive sizing. Remove `MixedType` for plain type. Newlines are preserved in the poster. The effect substitutes a deterministic selection of A, E, H, I, M, N and O; other characters keep their inherited font. Native inline elements retain their markup; custom components keep control of their own content.

`Sticker` supports `kind="globe"` or `kind="sparkles"`, or your own image with `<Sticker src="/eye.png" alt="Eye" />`. Its size defaults to `1em`; use `size="1.5em"` when needed. Stickers are decorative by default; provide `alt` for meaningful images. Standard span attributes and styles work on both inline components.

The lower-level primitives below are for **template authors**, not required to use an artwork template.

Use `TypeComposition`, `TypeLine`, `TypeRun` and `TypeSlot` for posters, expressive headings and mixed-font wordmarks. They render actual text in normal flow, with separate controls for the width a run occupies and the shape of its visible letters.

These components are exported from both `tasty-text` and `tasty-text/mdx`, and included in `tastyComponents` for standard compiled MDX. They are React/standard MDX composition primitives, not additions to the restricted data-only document grammar. Inline prose still uses `Text` and the existing paragraph layouts.

```tsx
import {TypeComposition, TypeLine, TypeRun, TypeSlot} from 'tasty-text/mdx';
import 'tasty-text/styles.css';

<TypeComposition
  as="h1"
  font="bebas-neue"
  variants={{
    plain: {weight: 600},
    swash: {fontFamily: 'My Swash', size: .85, advance: .8},
  }}
>
  <TypeLine fit leading={.94}>
    <TypeRun variant="plain">A</TypeRun>
    <TypeRun variant="swash" kern={-.04}>N</TypeRun>
    <TypeRun variant="plain">YTHING</TypeRun>
  </TypeLine>
  <TypeLine fit>
    <TypeRun>TAKES </TypeRun>
    <TypeSlot width={1.2} height={.8}>
      <img src="/eye.jpg" alt="" />
    </TypeSlot>
    <TypeRun> TIME</TypeRun>
  </TypeLine>
</TypeComposition>
```

Supply a real font face for custom families. The library uses bundled font IDs through `font`, or any host-provided CSS font family through `fontFamily`. The poster uses the bundled Spectral family; no custom glyph font is included.

## Controls

| Component | Controls |
| --- | --- |
| `TypeComposition` | Semantic `as` (`div`, `h1`, `h2`, `h3`, `p`), base `font` / `fontFamily` / `weight`, reusable `variants` |
| `TypeLine` | `fit`, `leading` (fitted line height multiplier), `gap` (em), `align` (unfitted lines), normal HTML attributes and styles |
| `TypeRun` | Built-in `font` or custom `fontFamily`, `weight`, `italic`, `size` multiplier, `tracking` in em |
| `TypeRun` geometry | `advance` in em, preceding `kern` in em, `scale` number or `[x,y]`, `offset` in em `[x,y]`, `rotate` in degrees |
| `TypeRun` OpenType | `features={{swsh: 1, ss01: 1}}`, `axes={{wght: 800, opsz: 72}}`; requires a font that supports those tags |
| `TypeSlot` | `width`, `height`, `offset` in em; arbitrary image, video or ornament content, decorative by default |

A run may contain a whole word, a substring or one letter. Split only where the treatment or pair spacing changes. Named variants are local to a composition; explicit props override the variant. `features` and `axes` replace their corresponding variant maps. Unknown variants and invalid numeric geometry/OpenType tags throw useful errors.

`advance` is independent of `scale` and `offset`: a swash can extend into a neighboring cell without pushing every later letter away. Negative `kern` brings a pair closer. Numeric spacing/advance values use the line's em; the run's `offset` uses its own scaled font size. The default preserves the font's natural width.

Fitting observes the available container width, intrinsic run size and font-load completion. It scales the entire line uniformly, preserving relative spacing and updating its reserved height. It does not alter the content or replace letters with paths. Give each fitted line a definite available width; keep padding on a parent. `leading` below 1 deliberately permits ink overlap between adjacent lines. Before client measurement, server-rendered text remains readable at the measurement size.

## Semantics and reuse

Keep real spaces between words in the children. Do not put interactive controls in decorative slots. Set `aria-hidden={false}` on a slot and supply meaningful image alt text when the image conveys content. When the visible lettering is split into decorative rows, give the heading a complete `aria-label` and mark those rows `aria-hidden`, as the poster does. Selection still contains the rendered text.

The complete [poster recipe](../examples/type-poster/Composition.tsx) demonstrates three fitted rows, bundled font variants, pair spacing and an image slot. Its page also exposes the source for copying. Styles for page navigation, stars and other unrelated decoration remain in the host app.

## Visual playground

Open `/playground/` and choose Typography in Example. Edit standard MDX directly beside a live preview. `tastyComponents` is supplied automatically, so `ArtText`, `MixedType`, and `Sticker` need no imports in this editor. Change text, composition, fonts, offsets and rotations in the same source. **复制 MDX** copies exactly what you edited. Syntax errors show a diagnostic while retaining the last valid preview; corrected code renders automatically. All examples use this same standard MDX editor. The library’s restricted document parser remains available separately.

### Simple effect and sticker controls

```tsx
<MixedType letters="ANO" font="grand-hotel">
  {"ANYTHING "}<Sticker kind="globe" offset={[0.15, -0.2]} />
</MixedType>
```

`letters` replaces every matching character, case-sensitively; omit it for the default curated selection, or pass `""` to replace none. `font` accepts any bundled font ID and defaults to `"grand-hotel"`. Explicitly selected letters are not restricted to a partial alphabet. Use `fontFamily="My Script"` for a custom font you have loaded; this overrides `font`.

Sticker `offset={[x, y]}` moves the decoration visually in em without changing its reserved inline space. Positive x moves right; positive y moves down. Each Sticker can have its own offset. Edit those props directly in the playground MDX source.

Use `<Sticker kind="globe" offset={[0.15, -0.2]} rotate={-15} />` to rotate around the sticker center. `rotate` is in degrees (positive clockwise), defaults to zero, and composes with offset without changing inline space. Each sticker’s rotation is edited independently in MDX.

### Shared icon source

`Sticker` and `Icon` share the same Lucide catalog, loader and cache:

```mdx
<Icon name="heart" />
<Sticker name="heart" size="1.5em" offset={[0, -0.1]} rotate={-15} />
```

Use the same Lucide kebab-case name, such as `heart`, for icons and stickers. Stickers inherit text color (or set `style={{color: "red"}}`). Existing `kind="globe"`, `kind="sparkles"` and custom `src` remain available; `src` takes precedence over `name`, which takes precedence over `kind`. For server rendering, await `preloadLucideIcons` for the icon names, just as for Icon.

`ArtText` offers `template="poster"` and `template="literary"`. The literary template uses Spectral, with simple child spans for lines, an em element for the focal word, and small elements for the heading and signature.

Applications can explicitly register icons from an optional library; see [icons](ICONS.md). The official website bundles only Lucide.
