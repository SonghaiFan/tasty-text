<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
    <img src=".github/brand/lockup-light.svg" width="360" alt="Tasty Text" />
  </picture>
</h1>

<p align="center"><b>A little more Markdown. A little more taste.</b></p>

<p align="center">一点 Markdown，一点文字的趣味。</p>

<p align="center"><a href="https://github.com/SonghaiFan/tasty-text">GitHub</a> · <a href="https://songhaifan.github.io/tasty-text/">Homepage / 首页</a> · <a href="https://songhaifan.github.io/tasty-text/docs/">Documentation / 文档</a> · <a href="#use-with-react-and-standard-mdx--接入-react-与标准-mdx">Use with React / React 接入</a> · <a href="https://visually-enriched-text-playground.vercel.app/">Playground</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/overview-dark.svg" />
  <img src=".github/brand/overview-light.svg" width="1200" alt="Tasty Text workflow illustration; not an application screenshot." />
</picture>

Tasty Text adds small, composable React components to ordinary writing. Keep Markdown for the sentence; add an inline chart, icon, definition or media item where it helps someone read.

Tasty Text 为普通写作补充小型、可组合的 React 组件。句子继续使用 Markdown；需要时加入行内图表、图标、定义或媒体，让内容更容易阅读。

```mdx
Visits <Line values={[12, 18, 15, 23]}>grew steadily</Line>.
The review is <Status status="success">complete</Status>.
<Sticker name="fa6/FaHeart" rotate={-15} />
```

## Use with React and standard MDX / 接入 React 与标准 MDX

Use Node.js 22+ and React / React DOM 18.3 or 19. To build an installable package from this checkout:

需要 Node.js 22+，React / React DOM 18.3 或 19。本地源码可打包后安装：

```sh
npm install
npm pack
# Install the resulting .tgz in your consuming project.
```

Your app compiles MDX through its own integration. Import the component map and stylesheet once:

使用方通过自己的 MDX 集成编译文档，导入组件映射和一次样式即可：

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

组件接收普通 props。`TastyText` 可统一字体、locale，以及 natural、balanced、optimized 段落布局。

## A small vocabulary / 一组小型写作词汇

| Role / 用途 | Components / 组件 |
| --- | --- |
| Text / 文字 | `Text`, `Value`, `MixedType`; optional `ArtText` poster layout<br>`Text`、`Value`、`MixedType`；可选 `ArtText` 海报布局 |
| Icons and state / 图标与状态 | `Icon`, `Sticker`, `Status`, `Progress` |
| Inline charts / 行内图表 | `Line`, `Bar`, `Pie`, `Bullet`, `Box`, `StockPrice` |
| Context / 上下文 | `Term`, `Link`, `Wikipedia` |
| Media / 媒体 | `Image`, `Video`, `Audio`, opened from a phrase<br>`Image`、`Video`、`Audio`，从词句展开 |

Keep the words meaningful. Use compact Line and Bar charts for ordered data; use a labelled chart or table when readers need category comparisons.

先让文字本身有意义。紧凑 Line / Bar 用于有序数据；类别比较需要清楚的标签、完整图表或表格。

## Playground and local development / Playground 与本地开发

```sh
npm install
npm run dev
```

Open the printed Vite URL, then `/playground/`. Choose an example, edit standard MDX and read its live preview. Copy MDX to reuse it. Drafts survive example switching within the page; copy them before refreshing.

打开终端输出的 Vite 地址，再进入 `/playground/`。选择示例、编辑标准 MDX，旁边实时预览。复制 MDX 即可复用；当前页面切换示例时保留草稿，刷新前请先复制。

```sh
npm run typecheck
npm test
npm run build
npm run test:package
```

The homepage, documentation and standalone Playground have separate builds; see [deployment](docs/DEPLOYMENT.md). Brand assets belong to the website, while library styles inherit the consuming app's fonts and colors.

首页、文档与独立 Playground 分开构建，详见[部署说明](docs/DEPLOYMENT.md)。网站品牌与组件库样式分开，组件继承使用方的字体和颜色。

## Guides and boundaries / 指南与边界

- [MDX integration](docs/MDX.md), [components](docs/COMPONENTS.md) and [authoring](docs/AUTHORING.md).<br>[MDX 接入](docs/zh/MDX.md)、[组件](docs/zh/COMPONENTS.md)、[写作](docs/zh/AUTHORING.md)。
- [Typography](docs/TYPOGRAPHY.md), [fonts](docs/FONTS.md) and [link previews](docs/LINK_PREVIEWS.md).<br>[排版](docs/TYPOGRAPHY.md)、[字体](docs/FONTS.md)、[链接预览](docs/LINK_PREVIEWS.md)。
- [StockPrice](docs/stock-price.md): frozen snapshots, opt-in live mode, history ranges and backend setup. Static hosting displays saved quotes; fetching fresh quotes requires a server endpoint.<br>[StockPrice](docs/stock-price.md)：保存行情快照、主动开启实时模式、历史区间与后端配置。纯静态站可展示已保存报价；获取新报价需要服务器接口。
- [Upgrade from 0.2](docs/upgrading-0.3.md): 0.3 uses React and standard MDX; the old restricted-document pipeline and Writer app were removed.<br>[从 0.2 升级](docs/upgrading-0.3.md)：0.3 使用 React 与标准 MDX，旧的受限文档流水线和 Writer 应用已移除。
- [Third-party notices](THIRD_PARTY_NOTICES.md) and [brand assets](docs/brand-assets.md).<br>[第三方说明](THIRD_PARTY_NOTICES.md)与[品牌资源](docs/brand-assets.md)。

## License / 许可证

Original project code is available under the [MIT license](LICENSE). Third-party code, fonts and media retain their own licenses; see [third-party notices](THIRD_PARTY_NOTICES.md).

本项目原创代码采用 [MIT 许可证](LICENSE)。第三方代码、字体和媒体保留各自的许可证，见[第三方声明](THIRD_PARTY_NOTICES.md)。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/her-os"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/her-os.svg" width="32" height="32" alt="her-os" title="her-os" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/leftopen"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/leftopen.svg" width="32" height="32" alt="LeftOpen" title="LeftOpen" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/token-flow"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/token-flow.svg" width="32" height="32" alt="Token Flow" title="Token Flow" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aboard"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aboard.svg" width="32" height="32" alt="Aboard" title="Aboard" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/roc-ui"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/roc.svg" width="32" height="32" alt="ROC" title="ROC" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/structured-text"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/structured-text.svg" width="32" height="32" alt="Structured Text" title="Structured Text" /></a>&nbsp;
  <a href="https://github.com/SonghaiFan/tasty-text"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/tasty-text.svg" width="32" height="32" alt="Tasty Text" title="Tasty Text" /></a>
</p>

<p align="center"><sub>Franklin series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/frank-signature-dark.svg" />
    <img src=".github/brand/frank-signature-light.svg" width="72" alt="Frank" />
  </picture>
</p>
