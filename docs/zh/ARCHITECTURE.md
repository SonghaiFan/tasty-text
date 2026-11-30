# 架构与信任边界

Tasty Text 是一组 React 组件。应用用自己现有的方式编译 MDX（例如 `@mdx-js/rollup`）；Tasty Text 不解析、也不执行文档。

```text
你的 MDX  →  你的 MDX 编译器  →  React 元素
                                  → Tasty 组件：校验 props → 生成标签、比例、序列与描述 → 行内渲染
                                  → Paragraph (p)：Pretext rich-inline 排版
```

## 入口

- `tasty-text`（与 `tasty-text/mdx` 相同）：作者组件（`Text`、`Icon`、`Status`、`Value`、`Progress`、`Line`、`Bar`、`Pie`、`Bullet`、`Box`、`Discrete`、`Tristate`、`Term`、`Link`、`Wikipedia`、`Image`、`Video`、`Audio`、`StockPrice`、`Slider`、排版组件），以及 `TastyText`、`Paragraph`、`tastyComponents` 映射和图标、链接预览、维基百科快照、股票行情等辅助函数。
- `tasty-text/mdx-variables`：用于 `Slider` 变量和独立 `const` 块的 remark/recma 插件。
- `tasty-text/server`、`tasty-text/server/stock-price`：链接预览和股票行情的 Node 处理函数。
- `tasty-text/styles.css`：按需引入的样式和内置字体。React 与 React DOM 为 peer dependency。

## 组件约定

每个组件只接受固定的 props。prop 未知或无效时会抛出说明性错误，错误以作者写的标签名开头（例如 `Line: Line fill must be none or soft.`）。数值就是普通 props：数字、字符串或数组。数组原样传给校验器，因此标签可以包含逗号；字符串写法（`values="1,2,null"`，堆叠为 `values="1:2,3:4"`）与之等价。

校验内容包括：有限数值、精度范围、正的总量、值在范围内、序列长度上限（500 个观测）、递增且包含全部观测的值域，以及安全 URL。缺失观测（`null`）保持为空缺，不会当作 0。

## 信任边界

标准 MDX 就是代码：表达式和 import 以应用自身的权限运行。只编译可信的 MDX，或把不可信的写作放进沙箱（playground 只在作者自己的浏览器里执行其本地输入）。在此前提下，Tasty Text 仍会拒绝不安全的链接和媒体协议（`javascript:`、`data:`、`blob:`、协议相对 URL），也不会注入远程 HTML：链接预览和维基百科快照都是纯文本。

## 图标

图标统一使用 Lucide 的短横线名称，例如 `<Icon name="heart">喜爱</Icon>`。默认使用 Lucide，文字符号与 emoji 通过 kind 显式选择。唯一的共享图标集在首次使用时加载。服务端渲染前，先 `await preloadLucideIcons(names)`，以输出 SVG 并校验名称。作者工具可使用 `LUCIDE_ICON_NAMES`；内置图标无需集合前缀。自行部署时，可用 `registerIcons` 显式注册 React Icons 等可选图标，详见 [图标接入](../ICONS.md)。

## 均衡阅读排版

`TastyText layout` 可取 `"balanced"`（默认）、`"optimized"` 或 `"natural"`。测量模式使用 [Pretext rich-inline](https://github.com/chenglou/pretext#readme) 计算带样式文字、字距和行内元素；balanced 模式在不增加行数的前提下让各行长度更均匀。服务端渲染、不支持的样式（双向文字、变换、显式换行）以及没有 canvas 的环境，保持浏览器原生换行。

## 阅读语义

图标重复书面标签，并对辅助技术隐藏。Status 保留文字表述，颜色不取代文字。图表带有包含全部观测的 SVG 名称与描述，支持键盘和触控查看，不使用模态框。Term、Link 与维基百科同一时间只打开一个阅读浮层；按 Escape 返回焦点。每个文档同一时间只播放一个 Tasty Text 媒体。

自动化 DOM 与键盘测试不能证明屏幕阅读器的兼容性，仍需人工检查。
