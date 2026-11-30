import {storySource} from '../shared/apollo-story';
import image from '../../examples/gallery/webb-deep-field.jpg?url';
import video from '../../examples/gallery/ingenuity.mp4?url';
import poster from '../../examples/gallery/ingenuity-poster.jpg?url';
import audio from '../../examples/gallery/humpback.wav?url';
import {typographyExample} from '../shared/typography-example';
export {typographyExample} from '../shared/typography-example';

// Curated reading situations, not one card per component. Sources and decisions: examples/gallery/AUDIT.md.
export const playgroundExamples = [
 {id:'apollo',label:'Apollo · One small step. Six journeys.',source:storySource},
 {id:'reading-plan',label:'交互阅读 · 让变量进入正文',source:`**每天留一点时间给阅读。**

<Slider name="minutes" label="每天阅读" min={10} max={60} step={5} defaultValue={30} unit="分钟" />

每天读 **{minutes} 分钟**，一周就能读 **{minutes * 7} 页**。
一本 300 页的书，大约 **{Math.ceil(300 / minutes)} 天**可以读完。

{minutes >= 45 ? '今天可以多读一个章节。' : '慢慢读，也在向前。'}

<small>按每分钟阅读 1 页估算。</small>`},
 {id:'stock-price' ,label:'市场观察 · 一个月的走势',source:`Microsoft’s shares over the past month:

<StockPrice symbol="MSFT" mode="live" range="1mo" idiom="sparkline" width="6em" />

{/* Chart idioms: "sparkline" (with a reference line) or "horizon".
    Other ranges: "1d", "5d", "3mo", "6mo", "ytd", "1y", "5y", "max".
    To save a dated observation, change mode to "freeze",
    then choose 冻结行情到 MDX. */}`},
 {id:'typography' ,label:'文学摘录 · 首字母排版',source:typographyExample},
 {id:'component-symbol',label:'论文资料 · 识别文件类型',source:`**Attention Is All You Need** · Vaswani et al.

- <a href="https://arxiv.org/pdf/1706.03762" target="_blank" rel="noreferrer"><Icon name="fa6/FaFilePdf">PDF</Icon></a> — typeset paper
- <a href="https://arxiv.org/html/1706.03762v7" target="_blank" rel="noreferrer"><Icon name="fa6/FaGlobe">HTML</Icon></a> — browser-readable version
- <a href="https://arxiv.org/src/1706.03762" target="_blank" rel="noreferrer"><Icon name="fa6/FaFileZipper">TeX source</Icon></a> — source archive`},
 {id:'sticker',label:'行星对比 · 标识阅读对象',source:`**Three rocky worlds**

- <Sticker name="fa6/FaVenus" size="1.2em" style={{color:"#a56d21"}} /> **Venus.** Its thick atmosphere traps heat in a runaway greenhouse effect.
- <Sticker name="fa6/FaEarthAmericas" size="1.2em" style={{color:"#287b92"}} /> **Earth** has a very hospitable temperature and mix of chemicals that have made life abundant here.
- <Sticker name="fa6/FaMars" size="1.2em" style={{color:"#b45137"}} /> **Mars** — the fourth planet from the Sun — is a dusty, cold, desert world with a very thin atmosphere.`},
 {id:'component-badge',label:'公共卫生 · 对比根除状态',source:`**Eradication milestones**

const year = 2026;

Selected year: **{year}**.

- Smallpox — <Status status={year >= 1980 ? 'success' : 'warning'}>{year >= 1980 ? 'Eradicated' : 'Not yet eradicated'}</Status>. Eradication declared in 1980.
- Wild poliovirus type 2 — <Status status={year >= 2015 ? 'success' : 'warning'}>{year >= 2015 ? 'Eradicated' : 'Not yet eradicated'}</Status>. Eradication declared in 2015.
- Wild poliovirus type 3 — <Status status={year >= 2019 ? 'success' : 'warning'}>{year >= 2019 ? 'Eradicated' : 'Not yet eradicated'}</Status>. Eradication declared in 2019.
- Wild poliovirus type 1 — <Status status="warning">Not eradicated</Status> throughout this timeline.

<small>Edit the year variable above to compare historical milestones through August 2026.</small>`},
 {id:"component-sparkline",label:"气候模拟 · 公式生成趋势",source:`**CO₂ seasonality** · Formula-generated example

const months = Array.from({ length: 24 }, (_, i) => i);
const baseline = 414;
const annualRise = 2.4;
const amplitude = 3;
const values = months.map(m => Number((baseline + annualRise * m / 12 + amplitude * Math.cos(2 * Math.PI * (m - 4) / 12)).toFixed(2)));
const labels = months.map(m => (2020 + Math.floor(m / 12)) + '-' + String(m % 12 + 1).padStart(2, '0'));

In this simplified model, monthly CO₂ <Line values={values} labels={labels} unit="ppm" color="default">rises and falls seasonally</Line> while the underlying trend increases by **{annualRise} ppm per year**.

<small>Simulated values for 2020–2021, illustrating a rising trend plus a seasonal wave; not measured Mauna Loa observations.</small>`},
 {id:"component-barchart",label:"航空复苏 · 骤降之后",source:`Heathrow’s <Bar values={[80.9,22.1,19.4,61.6,79.2,83.9]} labels={["2019","2020","2021","2022","2023","2024"]} unit="million passengers" barWidth={7} barSpacing={2}>passenger traffic</Bar> finally exceeded its pre-pandemic peak in 2024, reaching 83.9 million.`},
 {id:"component-bullet",label:"气候政策 · 对照目标",source:`Full implementation of conditional NDCs would reduce 2030 emissions by <Bullet values={[42,10,100]} unit="%">10% from 2019 levels, compared with the 42% needed for a 1.5°C pathway</Bullet>.`},
 {id:"component-boxplot",label:"生物统计 · 看见分布",source:`Among 50 Iris-setosa specimens, <Box values={[1.4,1.4,1.3,1.5,1.4,1.7,1.4,1.5,1.4,1.5,1.5,1.6,1.4,1.1,1.2,1.5,1.3,1.4,1.7,1.5,1.7,1.5,1.0,1.7,1.9,1.6,1.6,1.5,1.4,1.6,1.6,1.5,1.5,1.4,1.5,1.2,1.3,1.5,1.3,1.5,1.3,1.3,1.3,1.6,1.9,1.4,1.6,1.4,1.5,1.4]} unit="cm">petal lengths</Box> range from 1.0 to 1.9 cm.`},
 {id:"component-term",label:"论文阅读 · 就地释义",source:`We propose a new simple network architecture, the <Term definition="A model for converting one sequence into another—for example, translating an English sentence into German. An encoder reads the input; a decoder produces the output. Editorial explanation of the paper’s terminology.">Transformer</Term>, based solely on attention mechanisms, dispensing with recurrence and convolutions entirely.`},
 {id:"component-link",label:"科学新闻 · 预览原文",source:`This is the [first direct detection of gravitational waves](https://arxiv.org/abs/1602.03837) and the first observation of a binary black hole merger.`},
 {id:"component-wikipedia",label:"人物背景 · 按需展开",source:`<Wikipedia url="https://en.wikipedia.org/wiki/Ada_Lovelace" title="Ada Lovelace" summary="Ada Lovelace (1815–1852) wrote notes on Babbage’s Analytical Engine, including a procedure for calculating Bernoulli numbers. Editorial summary of the linked article." attribution="author">Ada Lovelace</Wikipedia> is often considered the first computer programmer.`},
 {id:"component-image",label:"天文报道 · 查看图像",source:`Thousands of galaxies flood this <Image src="${image}" alt="Distant galaxies and gravitational lensing arcs surrounding the galaxy cluster SMACS 0723." caption="Webb’s First Deep Field · NIRCam · July 2022. NASA, ESA, CSA, STScI. Multi-filter color composite.">near-infrared image</Image> of galaxy cluster SMACS 0723.`},
 {id:"component-video",label:"历史现场 · 观看动作",source:`These images from the rover’s Mastcam-Z cameras show the <Video src="${video}" poster="${poster}" caption="Ingenuity’s first flight · April 19, 2021. NASA/JPL-Caltech/ASU/MSSS. Full official footage, resized and compressed.">helicopter hovering</Video> above the Red Planet's surface.`},
 {id:"component-audio",label:"声学档案 · 听见声音",source:`Other research is focused on the acoustic environment of cetaceans, including <Audio src="${audio}" caption="Alaska · NOAA PMEL Acoustics. Original akhumphi1x.wav recording.">humpback whales</Audio>.`},
];
