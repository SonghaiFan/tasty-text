# 标准 MDX，行内组件

Tasty Text 为句子提供文字大小的 React 组件。使用现有 MDX 编译器，直接导入组件或传入组件映射。


`tasty-text` 与 `tasty-text/mdx` 是同一个入口，示例中两种写法都可以。

## 接入 MDX 文档

应用先配置标准 MDX 编译，例如 Vite 的 @mdx-js/rollup。导入一次样式；TastyText 提供样式作用域和 Pretext 设置，本身不编译 MDX。

```tsx
import Content from './story.mdx';
import { TastyText, tastyComponents } from 'tasty-text/mdx';
import 'tasty-text/styles.css';

export default function App() {
  return <TastyText layout="optimized">
    <Content components={tastyComponents} />
  </TastyText>;
}
```

## 写一句话

标准 MDX 支持导入、导出和 JavaScript 表达式。组件接受普通 React props；数据支持数组或简短字符串。

```mdx
import { Line, Bar, Status } from 'tasty-text/mdx';

export const visits = [12, 18, 15, 24]

Visits <Line values={visits}>grew steadily</Line>. Review is <Status status="success">complete</Status>.

Attendance <Bar values={[[12, 8], [15, 10]]} labels={['Monday', 'Tuesday']} groups={['Female', 'Male']}>varied</Bar>.
```

## 行内组件

Text、Icon、Status、Value、Line、Bar、Pie、Progress、Bullet、Box、Term、Link、Wikipedia、Image、Video 和 Audio 均在句子内呈现。图片和视频在打开前保持文字尺寸。子节点应为独立可读的文字；自定义 React 子节点无法提供文字时使用 label。className 和 interactive 可选。

## Pretext 段落

组件映射包含 p: Paragraph 和 a: Link。TastyText 支持 natural、balanced、optimized。直接导入组件时仍传入段落映射；显式 JSX 的 p 标签请改为 Paragraph。balanced 和 optimized 将带字体样式的文本片段及测量后的行内对象交给 Pretext，再按其返回的行片段渲染。balanced 先选择均衡宽度，optimized 使用可用宽度。普通行内样式和 Text 可跨行换行，交互组件在重新排版时保留同一个 React 实例，包括已打开的媒体和获得焦点的控件。行高由浏览器适应图片等较高对象，过宽对象回退到原生换行。合并宿主映射时保留已有组件。

```tsx
import { Paragraph, tastyComponents } from 'tasty-text/mdx';

const components = { ...tastyComponents, ...hostComponents, p: Paragraph };
```

## Playground

所有示例共用标准 MDX 编辑器与实时预览。直接修改组件 props，再复制源码，无需额外的数据设置。

旧的受限文档 API 保留兼容，不是 React 或标准 MDX 的使用前提。


## Slider 响应式表达式

Playground 已支持直接引用静态命名 Slider 的变量：

```mdx
<Slider name="minutes" label="Daily reading" min={10} max={60} defaultValue={30} />

Read {minutes} minutes each day, or {minutes * 7} pages a week.
```

在自己的应用中，除 `tastyComponents` 映射和 `TastyText` 作用域外，还需启用编译插件：

```js
import mdx from '@mdx-js/rollup';
import { tastyVariablePlugins } from 'tasty-text/mdx-variables';

mdx({ ...tastyVariablePlugins });
```

这些选项也适用于 `@mdx-js/mdx` 的 `compile` 和 `evaluate`。已有其他插件时合并 remarkPlugins 和 recmaPlugins 数组。静态 Slider 名称会在正文（包括 JSX 属性表达式）中引入响应式变量。名称须为合法 JavaScript 标识符，在文档内唯一，且不与导入或声明冲突。Slider 声明须显式填写属性。模块导出仍遵循普通 JavaScript 作用域；各 `TastyText` 作用域独立保存变量。原来的 `Variable` 和 Slider 回调写法仍可在没有编译插件时使用。

## 普通变量与条件

启用 `tastyVariablePlugins` 后，可以在 Markdown 各段之间，用独立、不缩进的 `const` 声明块定义变量，并用空行与前后正文分隔。变量在整篇文档共享作用域，名称必须唯一，按声明顺序初始化；段落不会产生局部作用域。代码围栏、行内代码和引用示例保持原样。它们是文档常量：编辑后预览会重新编译，不是 Slider 状态。两种情况用 `condition ? yes : no`，可选内容用 `condition && content`，多个命名情况用 `labels[status]` 这样的对象查表。未启用插件的标准 MDX 宿主仍需写 `export const`。花括号中使用 JavaScript 表达式，不能直接写 `if` 或 `switch` 语句。

```mdx
const year = 2026;
const eradicated = year >= 1980;
const labels = { success: 'Eradicated', warning: 'Not yet eradicated' };
const status = eradicated ? 'success' : 'warning';

<Status status={status}>{labels[status]}</Status>

{eradicated && <span>Milestone reached.</span>}
```
