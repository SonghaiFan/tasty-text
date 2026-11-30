# Standard MDX, inline components

Tasty Text is a React library for small components inside sentences. Use your existing standard MDX compiler, import individual components, or pass our component map. There are no required block widgets or a proprietary document compiler on this path.


`tasty-text` and `tasty-text/mdx` are the same entry; examples use either.

## Connect your MDX document

Your application must already compile `.mdx` files (for example through `@mdx-js/rollup` in Vite). Import the shared CSS once. TastyText scopes styles and selects Pretext layout; it does not compile or evaluate MDX.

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

## Write a sentence

Standard MDX supports imports, exports and JavaScript expressions. Our components accept ordinary typed React props. Arrays and concise string values are both supported.

```mdx
import { Line, Bar, Status } from 'tasty-text/mdx';

export const visits = [12, 18, 15, 24]

Visits <Line values={visits}>grew steadily</Line>. Review is <Status status="success">complete</Status>.

Attendance <Bar values={[[12, 8], [15, 10]]} labels={['Monday', 'Tuesday']} groups={['Female', 'Male']}>varied</Bar>.
```

## Inline vocabulary

Text, Icon, Status, Value, Line, Bar, Pie, Progress, Bullet, Box, Term, Link, Wikipedia, Image, Video and Audio all render inline. Images and video remain text-sized triggers until opened. Keep component children phrased as meaningful text. Supply `label` when custom React children do not expose useful text. `className` and `interactive` are optional; charts use the same tooltips and validation as the reader.

## Pretext paragraphs

The component map includes `p: Paragraph` and `a: Link`. Choose natural, balanced or optimized on TastyText. For MDX which imports components directly, also pass the map (or `p: Paragraph`) to keep paragraph optimization. Explicit JSX `<p>` tags require an explicit Paragraph component. A host's map can override defaults; preserve its other components when merging. Balanced and optimized paragraphs prepare styled text runs and measured inline boxes with Pretext, then render its materialized line fragments. Balanced mode first chooses a shorter measure; optimized mode uses the available width. Standard inline styles and Text remain breakable. Interactive components keep one keyed React instance across line changes, including open media and focused controls. Native line boxes accommodate taller images. Oversized objects fall back to native wrapping.

```tsx
import { Paragraph, tastyComponents } from 'tasty-text/mdx';

const components = { ...tastyComponents, ...hostComponents, p: Paragraph };
```

## Playground

All examples use the same standard MDX editor and live preview. Edit component props directly, then copy the source. No separate data setup is needed.

Older restricted-document APIs remain available for existing integrations; they are not required for React or standard MDX.


## Reactive slider expressions

The Playground supports direct expressions for statically named sliders:

```mdx
<Slider name="minutes" label="Daily reading" min={10} max={60} defaultValue={30} />

Read {minutes} minutes each day, or {minutes * 7} pages a week.
```

For an application that compiles MDX, enable the transform alongside the usual `tastyComponents` map and `TastyText` scope:

```js
import mdx from '@mdx-js/rollup';
import { tastyVariablePlugins } from 'tasty-text/mdx-variables';

mdx({ ...tastyVariablePlugins });
```

The same options work with `compile` and `evaluate` from `@mdx-js/mdx`. Merge the plugin arrays if the application already uses other remark or recma plugins. Each static slider name introduces a reactive binding in the document body, including JSX prop expressions. Names must be valid JavaScript identifiers and unique in the document, and must not conflict with imports or declarations. Slider declaration attributes must be explicit. Module exports keep normal JavaScript scope. Independent `TastyText` scopes keep independent values. The existing `Variable` component and Slider render-prop syntax remain available without this compiler transform.

## Plain variables and conditions

With `tastyVariablePlugins`, write plain `const` declarations in standalone, unindented blocks anywhere between Markdown sections, separated from surrounding prose by blank lines. Declarations share document-wide scope, must use unique names, and initialize in source order. They do not create paragraph-local scopes. Fenced code, inline code, and quoted examples remain literal. These are document constants: editing them recompiles the preview; they are not slider state. Use `condition ? yes : no` for two choices, `condition && content` to show optional content, and an object lookup such as `labels[status]` for named cases. Standard MDX hosts without this plugin still require `export const`. Use standard JavaScript expressions inside braces; bare `if` and `switch` statements are not inline expressions.

```mdx
const year = 2026;
const eradicated = year >= 1980;
const labels = { success: 'Eradicated', warning: 'Not yet eradicated' };
const status = eradicated ? 'success' : 'warning';

<Status status={status}>{labels[status]}</Status>

{eradicated && <span>Milestone reached.</span>}
```
