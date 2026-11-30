# Architecture and trust boundaries

Tasty Text is a set of React components. Your application compiles MDX with its usual integration (for example `@mdx-js/rollup`); Tasty Text does not parse or evaluate documents.

```text
your MDX  →  your MDX compiler  →  React elements
                                     → Tasty component: validate props → derive label, ratio, series, description → inline render
                                     → Paragraph (p): Pretext rich-inline layout
```

## Entry points

- `tasty-text` (same as `tasty-text/mdx`): author components (`Text`, `Icon`, `Status`, `Value`, `Progress`, `Line`, `Bar`, `Pie`, `Bullet`, `Box`, `Discrete`, `Tristate`, `Term`, `Link`, `Wikipedia`, `Image`, `Video`, `Audio`, `StockPrice`, `Slider`, typography components), `TastyText`, `Paragraph`, the `tastyComponents` map, and helpers for icons, link previews, Wikipedia snapshots and stock quotes.
- `tasty-text/mdx-variables`: remark/recma plugins for `Slider` variables and standalone `const` blocks.
- `tasty-text/server`, `tasty-text/server/stock-price`: Node handlers for link previews and stock quotes.
- `tasty-text/styles.css`: opt-in styles and bundled fonts. React and React DOM are peer dependencies.

## Component contract

Each component accepts a fixed set of props and throws a descriptive error, named after the tag you wrote (for example `Line: Line fill must be none or soft.`), when a prop is unknown or invalid. Values are ordinary props: numbers, strings or arrays. Arrays reach the validator unchanged, so labels may contain commas; the string forms (`values="1,2,null"`, `values="1:2,3:4"` for stacks) are equivalent.

Validation enforces finite numbers, precision bounds, positive portion totals, in-range values, bounded series (500 observations), increasing domains that contain every observation, and safe URLs. Missing observations (`null`) stay as gaps, never zeros.

## Trust boundary

Standard MDX is code: expressions and imports run with your application's privileges. Compile only MDX you trust, or sandbox untrusted authoring (the playground evaluates locally typed source in the author's own browser). Within that boundary, Tasty Text still refuses unsafe link and media schemes (`javascript:`, `data:`, `blob:`, protocol-relative URLs) and never injects remote HTML: link previews and Wikipedia snapshots are plain text.

## Icons

Icons use Lucide kebab-case names, for example `<Icon name="heart">love</Icon>`. Lucide is the default; glyph and emoji marks are explicit choices. One shared collection loads on first use. Before server rendering, await `preloadLucideIcons(names)` to render SVG and reject unknown names. `LUCIDE_ICON_NAMES` is available for authoring tools. There are no collection prefixes or parallel icon libraries.

## Balanced reading layout

`TastyText layout` is `"balanced"` (default), `"optimized"` or `"natural"`. Measured modes use [Pretext rich-inline](https://github.com/chenglou/pretext#readme) to model styled text, letter spacing and inline atoms; balanced mode evens line lengths without adding lines. Server rendering, unsupported styles (bidi, transforms, explicit breaks) and environments without canvas keep native wrapping.

## Reader semantics

Icons repeat a written label and are hidden from assistive technology. Status keeps its written wording; color never replaces it. Charts have SVG names and descriptions with every observation, keyboard and touch inspection, and no modal. Term, Link and Wikipedia open one reading overlay at a time; Escape returns focus. Only one Tasty Text media item plays per document.

Automated DOM and keyboard tests do not prove screen-reader interoperability; manual review is still required.

Applications can explicitly register icons from an optional library; see [icons](ICONS.md). The official website bundles only Lucide.
