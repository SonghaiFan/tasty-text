# 六类入口，直接声明

界面按六类整理，语法直接写 Line、Bar、Image，不使用 Chart type 或 Media type。能省的默认值就省。

## Text

Text 修改文字样式，Value 格式化数值。普通粗体与斜体继续使用 Markdown。

```mdx
The result is <Text color="green">positive</Text>; activation reached <Value value={0.72} format="percent" />.
```

## Icon

直接填写图标 name，默认 React Icons；使用文字符号或 emoji 时才需要 kind。

```mdx
The review is <Icon name="lu/LuCircleCheck">complete</Icon>.
```

## Status

状态标签保留文字含义。status 可选 success、warning、neutral、error、info。

```mdx
The release is <Status status="success">ready</Status>.
```

## Chart

直接声明图表：常用 Line、Bar、Pie、Progress；进阶形式 Bullet、Box。默认直接填写 values，也可引用 data。

```mdx
Visits <Line values="12,18,15,23">increased overall</Line>.
The <Bar values="1:4,2:3,3:2">mix changed</Bar>.
We delivered <Pie value={3} total={4}>three quarters</Pie>, with <Progress value={3} total={4} /> complete.
```

## Reference

Wikipedia、Link 和 Term 共用引用样式，以前缀图标区分；不需要 Reference 标签。

### Wikipedia

保存词条摘要和可选图片；Writer 与 Playground 可以从维基百科链接获取内容。

```mdx
The <Wikipedia url="https://en.wikipedia.org/wiki/Apollo_11" summary="The first crewed mission to land on the Moon.">Apollo 11 mission</Wikipedia> landed in 1969.
```

### Link

```mdx
Read the [NASA mission record](https://www.nasa.gov/mission/apollo-11/).
```

### Term

点击或按 Enter/空格打开释义卡片，Escape 关闭，不改变正文布局。

```mdx
We reduced <Term definition="The delay between an action and its response.">latency</Term>.
```

## Media

直接声明 Image、Video、Audio。图片和视频点击打开无边框模态窗口，音频在句内播放。Media 只是界面分类，不是标签。

```mdx
See the <Image src="/moon.jpg" alt="An astronaut on the Moon">moonwalk</Image>, watch the <Video src="/walk.mp4">footage</Video>, and hear <Audio src="/speech.mp3">the words</Audio>.
```
