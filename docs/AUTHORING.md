# A little more Markdown

Write the sentence first. Keep headings, lists, **bold**, *italic* and links as ordinary Markdown. Add a small component where it earns its place.

```mdx
The review is <Status status="success">complete</Status>.

Visits <Line values={[12, 18, 15, 23]}>grew steadily</Line>.

We reduced <Term definition="The delay between an action and its response.">latency</Term>.
```

## Values are props

```mdx
<Value value={0.72} format="percent" />
<Progress value={72} total={100} />
<Pie value={3} total={4}>three quarters</Pie>
<Bar values={[4, -3, null, 0, 6]} negativeColor="red">daily changes</Bar>
```

Use `null` for a missing observation. Charts calculate their domain by default; supply the same `domain={[0, 50]}` when comparing charts. Optional labels and units add detail. Keep written chart anchors descriptive.

Standard MDX supports expressions and exported variables. Reuse data without a special data model:

```mdx
export const visits = [12, 18, 15, 23]

<Line values={visits}>visits grew</Line> and <Bar values={visits}>varied each week</Bar>.
```

## Compose inline

```mdx
<MixedType letters="ANO" font="grand-hotel">MAKE ROOM</MixedType>
<Sticker name="fa6/FaHeart" size="1.2em" rotate={-15} offset={[0, -0.1]} />
```

Sticker is an independent inline element. MixedType changes selected letters. ArtText is an optional outer layout. See [typography](TYPOGRAPHY.md).

## Edit and reuse

The unified Playground offers one MDX editor and one live preview. Choose an example, change text or props, then copy the MDX. Syntax errors preserve the previous valid preview while you finish typing. All Tasty Text components are supplied in the playground; in your app, import them or pass `tastyComponents` as described in the [MDX guide](MDX.md).

Add ordinary source links when your writing needs attribution. The component library presents the data you provide; your application manages where it comes from.
