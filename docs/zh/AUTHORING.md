# 比 Markdown 多写一点

先写句子。标题、列表、粗体、斜体和链接继续使用普通 Markdown；需要时，加一个小组件。

```mdx
The review is <Status status="success">complete</Status>.

Visits <Line values={[12, 18, 15, 23]}>grew steadily</Line>.

We reduced <Term definition="The delay between an action and its response.">latency</Term>.
```

## 数据直接传 props

```mdx
<Value value={0.72} format="percent" />
<Progress value={72} total={100} />
<Pie value={3} total={4}>three quarters</Pie>
<Bar values={[4, -3, null, 0, 6]} negativeColor="red">daily changes</Bar>
```

缺失值用 `null`。图表默认自动计算范围；需要对比时，传入相同的 `domain={[0, 50]}`。共享数据用普通变量，不需要额外的数据模型。

```mdx
export const visits = [12, 18, 15, 23]

<Line values={visits}>visits grew</Line> and <Bar values={visits}>varied each week</Bar>.
```

## 自由组合

```mdx
<MixedType letters="ANO" font="grand-hotel">MAKE ROOM</MixedType>
<Sticker name="fa6/FaHeart" size="1.2em" rotate={-15} offset={[0, -0.1]} />
```

MixedType 只处理字母替换，Sticker 是独立行内元素，ArtText 提供可选的外层排版。

## 编辑与复用

在 Playground 的 Example 中选择示例，直接编辑 MDX 并查看预览，再复制源码。组件已内置；自己的应用里导入组件或传入 `tastyComponents` 即可。需要引用来源时写普通链接；数据的获取与管理由应用负责。
