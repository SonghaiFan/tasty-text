<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
    <img src=".github/brand/lockup-light.svg" width="360" alt="Tasty Text" />
  </picture>
</h1>

<p align="center"><b>A little more Markdown. A little more taste.</b></p>

<p align="center"><a href="https://github.com/SonghaiFan/tasty-text">GitHub</a> · <a href="https://songhaifan.github.io/tasty-text/">Homepage</a> · <a href="https://songhaifan.github.io/tasty-text/docs/">Documentation</a> · <a href="#use-with-react-and-standard-mdx">Use with React</a> · <a href="https://visually-enriched-text-playground.vercel.app/">Playground</a> · <a href="README.zh-CN.md">中文</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/overview-dark.svg" />
  <img src=".github/brand/overview-light.svg" width="1200" alt="Tasty Text workflow illustration; not an application screenshot." />
</picture>

Tasty Text adds small, composable React components to ordinary writing. Keep Markdown for the sentence; add an inline chart, icon, definition or media item where it helps someone read.

```mdx
Visits <Line values={[12, 18, 15, 23]}>grew steadily</Line>.
The review is <Status status="success">complete</Status>.
<Sticker name="fa6/FaHeart" rotate={-15} />
```

## Use with React and standard MDX

Use Node.js 22+ and React / React DOM 18.3 or 19. To build an installable package from this checkout:

```sh
npm install
npm pack
# Install the resulting .tgz in your consuming project.
```

Your app compiles MDX through its own integration. Import the component map and stylesheet once:

```tsx
import Content from './story.mdx';
import { TastyText, tastyComponents } from 'tasty-text';
import 'tasty-text/styles.css';

export default function App() {
  return <TastyText layout="balanced">
    <Content components={tastyComponents} />
  </TastyText>;
}
```

Components receive ordinary props. `TastyText` optionally supplies font, locale and natural, balanced or optimized paragraph layout.

## A small vocabulary

| Role | Components |
| --- | --- |
| Text | Text, Value, MixedType; optional ArtText poster layout |
| Icons and state | Icon, Sticker, Status, Progress |
| Inline charts | Line, Bar, Pie, Bullet, Box, StockPrice |
| Context | Term, Link, Wikipedia |
| Media | Image, Video, Audio, opened from a phrase |

Keep the words meaningful. Use compact Line and Bar charts for ordered data; use a labelled chart or table when readers need category comparisons.

## Playground and local development

```sh
npm install
npm run dev
```

Open the printed Vite URL, then `/playground/`. Choose an example, edit standard MDX and read its live preview. Copy MDX to reuse it. Drafts survive example switching within the page; copy them before refreshing.

```sh
npm run typecheck
npm test
npm run build
npm run test:package
```

The homepage, documentation and standalone Playground have separate builds; see [deployment](docs/DEPLOYMENT.md). Brand assets belong to the website, while library styles inherit the consuming app's fonts and colors.

## Guides and boundaries

- [MDX integration](docs/MDX.md), [components](docs/COMPONENTS.md) and [authoring](docs/AUTHORING.md).
- [Typography](docs/TYPOGRAPHY.md), [fonts](docs/FONTS.md) and [link previews](docs/LINK_PREVIEWS.md).
- [StockPrice](docs/stock-price.md): frozen snapshots, opt-in live mode, history ranges and backend setup. Static hosting displays saved quotes; fetching fresh quotes requires a server endpoint.
- [Upgrade from 0.2](docs/upgrading-0.3.md): 0.3 uses React and standard MDX; the old restricted-document pipeline and Writer app were removed.
- [Third-party notices](THIRD_PARTY_NOTICES.md) and [brand assets](docs/brand-assets.md).

<br />

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/her-os"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/her-os.svg" width="32" height="32" alt="her-os" title="her-os" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/leftopen"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/leftopen.svg" width="32" height="32" alt="LeftOpen" title="LeftOpen" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/token-flow"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/token-flow.svg" width="32" height="32" alt="Token Flow" title="Token Flow" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aboard"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aboard.svg" width="32" height="32" alt="Aboard" title="Aboard" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/roc-ui"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/roc.svg" width="32" height="32" alt="ROC" title="ROC" /></a>&nbsp;
  <a href="https://structured-text.vercel.app/"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/structured-text.svg" width="32" height="32" alt="Structured Text" title="Structured Text" /></a>&nbsp;
  <a href="https://songhaifan.github.io/tasty-text/"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/tasty-text.svg" width="32" height="32" alt="Tasty Text" title="Tasty Text" /></a>
</p>

<p align="center"><a href="https://github.com/SonghaiFan/rea">REA</a> · <a href="https://github.com/SonghaiFan/franklin-comments">Franklin Comments</a> · <a href="https://github.com/SonghaiFan/obsidian-blog-publisher">Obsidian Blog Publisher</a></p>

<p align="center"><sub>Franklin series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/frank-signature-dark.svg" />
    <img src=".github/brand/frank-signature-light.svg" width="72" alt="Frank" />
  </picture>
</p>

## License

Original project code is available under the [MIT license](LICENSE). Third-party code, fonts and media retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).
