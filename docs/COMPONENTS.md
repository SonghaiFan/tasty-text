# Six families, direct tags

The interface has six families. Authoring stays direct: use Line, Bar or Image, never Chart type or Media type. Defaults can be omitted.

## Text

Style words with Text, format numbers with Value. Ordinary bold and italic stay Markdown.

```mdx
The result is <Text color="green">positive</Text>; activation reached <Value value={0.72} format="percent" />.
```

## Icon

Choose an icon by name. React Icons is the default; kind is only needed for glyphs or emoji.

```mdx
The review is <Icon name="lu/LuCircleCheck">complete</Icon>.
```

## Status

A readable status label. Choose success, warning, neutral, error or info; the words carry its meaning.

```mdx
The release is <Status status="success">ready</Status>.
```

## Chart

Declare the chart directly. Common: Line, Bar, Pie, Progress. Advanced forms: Bullet, Box. Values are inline by default; data references remain available.

```mdx
Visits <Line values="12,18,15,23">increased overall</Line>.
The <Bar values="1:4,2:3,3:2">mix changed</Bar>.
We delivered <Pie value={3} total={4}>three quarters</Pie>, with <Progress value={3} total={4} /> complete.
```

## Reference

Wikipedia, Link and Term share a reference style, distinguished by their prefix icons. No Reference tag is needed.

### Wikipedia

Save an article summary and optional image. The Playground can fetch these from a Wikipedia link with `fetchWikipediaPreview`.

```mdx
The <Wikipedia url="https://en.wikipedia.org/wiki/Apollo_11" summary="The first crewed mission to land on the Moon.">Apollo 11 mission</Wikipedia> landed in 1969.
```

### Link

```mdx
Read the [NASA mission record](https://www.nasa.gov/mission/apollo-11/).
```

### Term

Click or use Enter/Space for a definition card; Escape closes it without reflowing the sentence.

```mdx
We reduced <Term definition="The delay between an action and its response.">latency</Term>.
```

## Media

Declare Image, Video or Audio directly. Images and videos open borderless modals; audio plays within the sentence. Media is an interface category, not a tag.

```mdx
See the <Image src="/moon.jpg" alt="An astronaut on the Moon">moonwalk</Image>, watch the <Video src="/walk.mp4">footage</Video>, and hear <Audio src="/speech.mp3">the words</Audio>.
```
