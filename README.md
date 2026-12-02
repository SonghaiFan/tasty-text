<h1 align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/lockup-dark.svg" />
    <img src=".github/brand/lockup-light.svg" width="360" alt="Tasty Text" />
  </picture>
</h1>

<p align="center"><b>Inline React components for standard MDX with Pretext paragraph layout.</b></p>

<p align="center">面向标准 MDX 的行内 React 组件库，集成 Pretext 段落排版能力。</p>

<p align="center"><a href="https://songhaifan.github.io/tasty-text/">Website / 官网</a> · <a href="https://songhaifan.github.io/tasty-text/docs/">Docs / 文档</a> · <a href="https://tasty-text.vercel.app/">Playground</a> · <a href="https://github.com/SonghaiFan/tasty-text/issues">Issues</a></p>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/brand/overview-dark.svg" />
  <img src=".github/brand/overview-light.svg" width="1200" alt="Tasty Text workflow illustration; not an application screenshot." />
</picture>

Tasty Text provides composable inline React components (inline charts, icons/status, term/link context, stock quotes, and expandable media) for standard MDX pipelines, paired with optional `TastyText` paragraph layout powered by `@chenglou/pretext`. Visit [songhaifan.github.io/tasty-text](https://songhaifan.github.io/tasty-text/) for documentation and component guides, or try the live [Playground](https://tasty-text.vercel.app/).

Tasty Text 为标准 MDX 工作流提供可组合的行内 React 组件（行内图表、图标与状态、术语与链接上下文、行情快照及可展开媒体），并可选启用基于 `@chenglou/pretext` 的 `TastyText` 段落排版。组件文档与写作指南请访问 [songhaifan.github.io/tasty-text](https://songhaifan.github.io/tasty-text/)，在线体验见 [Playground](https://tasty-text.vercel.app/)。

## Quick Start / 本地运行

Prerequisites: Node.js 22+ (`>=22`, Node 24 in CI) and npm; peer dependencies are React / React DOM `18.3+` or `19`.

前置环境：Node.js 22+（`>=22`，CI 使用 Node 24）与 npm；消费方需提供 React / React DOM `18.3+` 或 `19`。

```bash
git clone https://github.com/SonghaiFan/tasty-text.git
cd tasty-text
npm ci

# Start local Vite dev server (open /playground/ for live MDX editing)
npm run dev
```

To build an installable package tarball from this checkout (`prepack` runs `npm run build:lib`):

从本地源码打包可安装的 `.tgz` 包（`prepack` 会自动执行 `npm run build:lib`）：

```bash
npm pack
```

Public exports include `tasty-text`, `tasty-text/styles.css`, `tasty-text/mdx`, `tasty-text/mdx-variables`, `tasty-text/server`, and `tasty-text/server/stock-price` (see [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) for separate home/docs/playground builds).

公开导出入口包括 `tasty-text`、`tasty-text/styles.css`、`tasty-text/mdx`、`tasty-text/mdx-variables`、`tasty-text/server` 与 `tasty-text/server/stock-price`（首页、文档与独立 Playground 构建说明见 [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md)）。

## Architecture & Structure / 技术栈与目录结构

- **Stack**: React 18.3/19, TypeScript 5.9, Vite 6, Vitest 5, MDX (`@mdx-js/mdx`, `unified`, `acorn`), `@chenglou/pretext`, `lucide-react`.<br>**技术栈**：React 18.3/19、TypeScript 5.9、Vite 6、Vitest 5、MDX（`@mdx-js/mdx`、`unified`、`acorn`）、`@chenglou/pretext`、`lucide-react`。

```text
src/tasty/                                      Core inline React components, styles, fonts, and Pretext layout
src/home/, src/docs/, src/playground/, src/showcase/  Homepage, documentation, MDX playground, and showcase apps
server/ & api/                                  Optional server helpers and Vercel API routes (link-preview, stock-price)
tests/                                          Vitest unit and React/MDX integration tests
scripts/                                        Bundle/package verification, icon/font/preview generators, and browser checks
docs/ & examples/                               Bilingual MDX, component, typography, StockPrice, and deployment guides
```

## Development & Testing / 开发与测试

| Command / 命令 | Description / 说明 |
| --- | --- |
| `npm run dev` | Start Vite dev server on `127.0.0.1`<br>在 `127.0.0.1` 启动 Vite 开发服务器 |
| `npm run typecheck` | Run TypeScript type checking (`tsc --noEmit`)<br>运行 TypeScript 类型检查（`tsc --noEmit`） |
| `npm test` | Run Vitest suite (`vitest run`)<br>运行 Vitest 测试套件（`vitest run`） |
| `npm run build` | Build library (`build:lib`) and demo site (`build:demo`) with bundle checks<br>构建组件库与演示站点并校验产物体积 |
| `npm run build:home` | Generate link previews and build homepage (`--mode home`)<br>生成链接预览并构建首页（`--mode home`） |
| `npm run build:playground` | Build standalone Playground (`--mode playground`) and check bundle<br>构建独立 Playground 并执行包体积检查 |
| `npm run test:package` | Verify packed npm package exports and consumer integration<br>校验打包后的 npm 导出与消费方兼容性 |
| `npm run check:bundle` | Run bundle constraints verification (`scripts/check-bundle.mjs`)<br>运行产物约束校验（`scripts/check-bundle.mjs`） |

## Contributing / 参与贡献

1. Fork this repository and create a branch from `main`.<br>Fork 本仓库并从 `main` 创建开发分支。
2. Run `npm run typecheck`, `npm test`, `npm run build`, `npm run build:playground`, and `npm run test:package` locally.<br>在本地运行 `npm run typecheck`、`npm test`、`npm run build`、`npm run build:playground` 与 `npm run test:package`。
3. Open a pull request summarizing your changes and verification results.<br>提交包含改动说明与验证结果的 Pull Request。

## License / 许可证

Original project code is available under the [MIT License](LICENSE). Third-party code, fonts, and media retain their own licenses; see [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md).

本项目原创代码采用 [MIT 许可证](LICENSE)。第三方代码、字体与媒体保留各自许可证，详见 [THIRD_PARTY_NOTICES.md](THIRD_PARTY_NOTICES.md)。

---

<!-- series-footer:start -->

<p align="center">
<a href="https://github.com/SonghaiFan/her-os"><picture data-monochrome="her-os"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/her-os-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/her-os.png" width="32" height="32" alt="her-os" title="her-os" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/leftopen"><picture data-monochrome="leftopen"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/leftopen-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/leftopen.png" width="32" height="32" alt="LeftOpen" title="LeftOpen" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/token-flow"><picture data-monochrome="token-flow"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/token-flow-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/token-flow.png" width="32" height="32" alt="Token Flow" title="Token Flow" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/aboard"><picture data-monochrome="aboard"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aboard-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/aboard.png" width="32" height="32" alt="Aboard" title="Aboard" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/roc-ui"><picture data-monochrome="roc"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/roc-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/roc.png" width="32" height="32" alt="ROC" title="ROC" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/structured-text"><picture data-monochrome="structured-text"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/structured-text-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/structured-text.png" width="32" height="32" alt="Structured Text" title="Structured Text" /></picture></a>&nbsp;
  <a href="https://github.com/SonghaiFan/tasty-text"><picture data-monochrome="tasty-text"><source media="(prefers-color-scheme: dark)" srcset="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/tasty-text-dark.png"><img src="https://raw.githubusercontent.com/SonghaiFan/SonghaiFan/main/assets/series/tasty-text.png" width="32" height="32" alt="Tasty Text" title="Tasty Text" /></picture></a>
</p>

<p align="center"><sub>Franklin series · Made by <a href="https://github.com/SonghaiFan">Songhai Fan</a></sub></p>

<!-- series-footer:end -->

<p align="right">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset=".github/brand/frank-signature-dark.svg" />
    <img src=".github/brand/frank-signature-light.svg" width="72" alt="Frank" />
  </picture>
</p>
