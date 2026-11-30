# Tasty Text 品牌资源

保留项目已有的手绘图标和 `Tasty Text` 名称，不沿用 Structured Text 的折页标志。二者是独立项目。

- 母版：`src/shared/assets/tasty-icon.svg`。保持原有路径、比例和手绘细节。
- 界面：`src/shared/Brand.tsx` 与 `brand.css`。深色界面沿用现有反相方式；网站使用 Geist / Geist Mono 及系统、CJK 回退。
- 标签页：`src/shared/assets/tasty-favicon.svg`。将原图按比例置于白色圆角底，保持深浅标签页的对比；没有重画原图。
- 首页、文档、MDX、Showcase、Poster、Playground 六个入口使用同一 favicon，交由 Vite 处理部署路径。

Favicon 内嵌的是原生 SVG 路径，没有位图或字体依赖。原图细节较多，目前没有另行确认的小尺寸简化稿；后续若要精修，先比较实际 16px 预览再决定，不直接替换现有母版。

母版更新后执行 `node scripts/generate-brand-assets.mjs` 重新生成 favicon。脚本保留原图的全部矢量子元素；若母版画布变化，会停止并要求先检查留白。

组件库继续继承使用方的排版与颜色。网站品牌资产属于展示站，不进入组件的公共 API。字体资源的修改另见 `FONTS.md`，本次不调整字体集合。
