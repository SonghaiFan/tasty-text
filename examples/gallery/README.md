# Gallery sources

See [the case-by-case reading-value audit](AUDIT.md) for current decisions. This ledger also retains the sources of retired examples.

Verified 2026-11-20. Every card is ordinary MDX with direct props. Original-language excerpts are preferred. Attribution is kept in this project document, not displayed in gallery cards. Dates describe historical events, not live metrics.

| Component / scenario | Source |
| --- | --- |
| ArtText / literary poster | [Shakespeare, The Tempest 4.1](https://www.folger.edu/explore/shakespeares-works/the-tempest/read/4/1/) — public-domain text; uppercase and line breaks changed for typography. |
| Text · 文学奖报道 | [component-text](https://www.nobelprize.org/uploads/2024/10/press-literatureprize2024.pdf) |
| Icon · 文化旅行 | [component-symbol](https://whc.unesco.org/en/list/1418/) |
| Sticker · 太空随笔 | [sticker](https://science.nasa.gov/resource/voyager-pale-blue-dot-download/) |
| MixedType · 诗歌摘录 | [mixed-type](https://www.poetryfoundation.org/poems/42889/hope-is-the-thing-with-feathers-314) |
| Status · 公共卫生档案 | [component-badge](https://www.who.int/publications/i/item/WHA33-3) |
| Value · 央行新闻 | [component-value](https://www.federalreserve.gov/newsevents/pressreleases/monetary20241218a.htm) |
| Progress · 任务里程碑 | [component-meter](https://science.nasa.gov/blogs/webb/2022/01/19/webb-mirror-segment-deployments-complete/) |
| Line · 气候观测 | [component-sparkline](https://gml.noaa.gov/ccgg/trends/data.html) |
| Bar · 公司财报 | [component-barchart](https://www.apple.com/newsroom/pdfs/fy2024-q4/FY24_Q4_Consolidated_Financial_Statements.pdf) |
| Pie · 能源报道 | [component-piechart](https://ember-energy.org/latest-insights/global-electricity-review-2024/) |
| Bullet · 政策目标差距 | [component-bullet](https://www.unep.org/interactives/emissions-gap-report/2024/) |
| Box · 生物统计 | [component-boxplot](https://archive.ics.uci.edu/dataset/53/iris) |
| Term · 论文阅读 | [component-term](https://arxiv.org/abs/1706.03762) |
| Link · 科学新闻溯源 | [component-link](https://doi.org/10.1103/PhysRevLett.116.061102) |
| Wikipedia · 人物背景 | [component-wikipedia](https://en.wikipedia.org/wiki/Ada_Lovelace) |
| Image · 天文图像解读 | [component-image](https://science.nasa.gov/asset/webb/webbs-first-deep-field-nircam-image/) |
| Video · 历史现场 | [component-video](https://science.nasa.gov/resource/first-video-of-nasas-ingenuity-mars-helicopter-in-flight/) |
| Audio · 野外声学档案 | [component-audio](https://www.pmel.noaa.gov/acoustics/whales/sounds/sounds_whales_hump.html) |

## Data choices

- `co2-annmean-mlo.txt`: snapshot of [NOAA annual Mauna Loa means](https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_annmean_mlo.txt). Card selects 2019–2023; ppm, not global averages. Later revisions may differ.
- Apple: annual net sales in chronological fiscal-year order: FY2022 394,328; FY2023 383,285; FY2024 391,035 (USD million). Source: [Apple FY2024 Form 10-K](https://d18rn0p25nwr6d.cloudfront.net/CIK-0000320193/1e7e3da9-526f-477e-add2-b6ea6deb3d81.html). The prose is an editorial factual summary.
- Ember: renewables share of world electricity in 2023, rounded to 30% in the report’s original summary.
- UNEP: 2030 reductions relative to 2019. Bullet order is target 42, conditional-NDC projection 10, axis endpoint 100 (%). The axis endpoint is a visualization choice, not another finding.
- `iris.data`: unchanged UCI download; card includes all 50 Iris-setosa petal lengths (third column, cm), not a sample selected for an attractive plot. UCI notes transcription differences from the original Fisher paper; this example describes the UCI file. Fisher, R. (1936), Iris, DOI 10.24432/C56C76, CC BY 4.0.
- Webb progress describes mirror segment deployment on 2022-01-19, not completed optical alignment.

## Media and rights

- `webb-deep-field.jpg`: NASA/ESA/CSA/STScI NIRCam image STScI-01G8H1K2BCNATEZSKVRN9Z69SR. Resized to 1200 pixels and JPEG-compressed from the official image; false-color multi-filter composite. [Download](https://assets.science.nasa.gov/dynamicimage/assets/science/missions/webb/science/2022/07/STScI-01G8H1K2BCNATEZSKVRN9Z69SR.png?w=1200&h=1200&fit=clip).
- `ingenuity.mp4`: complete official Mastcam-Z first-flight video, compressed to 720px width; `ingenuity-poster.jpg` is a frame at 10 seconds. Credit NASA/JPL-Caltech/ASU/MSSS. [Original MP4](https://science.nasa.gov/wp-content/uploads/2021/04/mastcam-z-fullvideo-meatball.mp4).
- NASA assets are used for educational illustration under [NASA media guidelines](https://www.nasa.gov/nasa-brand-center/images-and-media/), with credited partner organizations retained. No endorsement implied.
- `humpback.wav`: unchanged [NOAA PMEL WAV](https://www.pmel.noaa.gov/acoustics/whales/sounds/whalewav/akhumphi1x.wav), identified by its source as an Alaska humpback whale. No recording date is invented. U.S. government scientific audio; source credit retained.
- Dickinson and Shakespeare are public-domain works; only short excerpts are reproduced. Nobel citation is a 19-word attributed excerpt. Table and dataset cards retain original labels; the UNEP comparison is explicitly labelled a data summary.
- Icons/stickers are decorative React Icons, not documentary photographs.

## Reading excerpts

Cards use prose excerpts rather than titles. WHO status text comes from [the 2010 commemoration](https://www.who.int/news/item/17-05-2010-statue-commemorates-smallpox-eradication); whale prose comes from [NOAA Fisheries](https://www.fisheries.noaa.gov/species/humpback-whale), with PMEL credited separately for audio. The NOAA trend sentence describes the full record; its inline chart explicitly selects 2019–2023. Apple, UNEP and the Iris range remain labelled factual data summaries, rather than invented quotations. Webb’s progress is an editorial parenthetical inside a quoted sentence.

The Shakespeare poster uses the bundled Spectral typeface; capitalization, line breaks and final punctuation are adapted. The custom swash font has been removed.

The literary poster mixes Spectral with Grand Hotel on the `d` and `m` of “dreams”. An inline moon-and-stars sticker reinforces that word’s imagery instead of sitting apart as a decorative footer. The excerpt’s capitalization and punctuation are adapted for the layout; its wording is retained.

## Current editorial decisions

The 2026-11-20 audit supersedes earlier poster experiments described above. The poster now changes only its opening capital W and contains no sticker. NOAA, Apple, UNEP and Iris cards use clearly documented factual summaries of their datasets. The remaining 11 gallery cards are curated reading scenarios, not a requirement to demonstrate every component.

## Context-specific replacements (2026-11-20)

These three cases replace the retired single-sentence uses; they do not undo the audit's criticism of those earlier contexts. There are now 14 gallery cards.

- **Icon / research formats**: [arXiv 1706.03762](https://arxiv.org/abs/1706.03762) supplies real [PDF](https://arxiv.org/pdf/1706.03762), [HTML](https://arxiv.org/html/1706.03762v7), and [TeX archive](https://arxiv.org/src/1706.03762) endpoints. Original title; short format explanations are editorial. These are functional format links, not a displayed Sources block. Icons identify different destination types before navigation; labels remain explicit.
- **Sticker / planetary comparison**: short original excerpts from NASA's [Venus](https://science.nasa.gov/venus/venus-facts/), [Earth](https://science.nasa.gov/earth/facts/), and [Mars](https://science.nasa.gov/mars/facts/) fact pages. The Venus excerpt ends after “effect”; full stop and object headings are editorial. The other sentences retain original wording. Conventional planetary symbols and a globe are visual identifiers, not photos or measurements; planet names carry meaning without relying on color. The sticker marks the start of each comparison entry instead of decorating an isolated mention of Earth.
- **Status / eradication milestones**: dated factual list, not verbatim prose or a live dashboard. Smallpox certification: [WHO WHA33.3](https://www.who.int/publications/i/item/WHA33-3), 1980. Wild poliovirus type 2 (2015) and type 3 (2019): [WHO poliomyelitis Q&A](https://www.who.int/news-room/questions-and-answers/item/poliomyelitis). Type 1 transmission in Afghanistan and Pakistan: [WHO statement published August 25, 2026](https://www.who.int/news/item/25-08-2026-statement-of-the-forty-fifth-meeting-of-the-polio-ihr-emergency-committee). “Eradicated” applies only to the named wild types, not to all poliovirus: vaccine-derived outbreaks are a separate issue. The visible date intentionally fixes the comparison in time; badges retain words as well as color.

## Stock price · MSFT

The seven hourly observations on 9 October 2026 are copied verbatim from `frankie-stocks/price_cache.json`, cache key `v6|MSFT|1mo|1h|560` (cache envelope date: 2026-11-09). Source project: `src/lib/stocks.ts` Yahoo chart data pipeline. Timestamps run from 13:30 to 19:30 UTC. This is an existing local cached dataset, not independently reverified against the provider or represented as live data. The sentence is an editorial description of that snapshot. The horizon visualization is adapted from `src/components/HorizonRow.tsx`: four positive/negative folded bands with linear or Fibonacci thresholds. Tasty Text uses straight segments between samples instead of D3's monotone curve, and adds keyboard scrubbing.


The Stock price gallery card defaults to a frozen seven-point snapshot from the archive described above, with an explicit observation timestamp and returns against its first sample. Authors can switch to `mode="live"` for the latest session, or remove saved props and use the editor’s freeze action to persist a new quote directly in MDX. Frozen examples need no live backend to read.

The stock card pairs that frozen session (`mode="freeze" range="1d"`) with a fetched one-month view (`mode="live" range="1mo"`). The two bullets explicitly distinguish archived and updating observations and their comparison baselines. Both use the standard editable MDX source.

The stock card presentation now focuses on one monthly Microsoft quote (`mode="live" range="1mo" width="6em"`). Freeze instructions and alternative ranges are MDX comments visible only to the author. The observation date is compact; the full UTC timestamp is available on hover and to assistive technology.


## Reading-value revision · 20 November 2026

- CO₂: 24 consecutive monthly means, January 2020–December 2021, from [NOAA monthly data](https://gml.noaa.gov/webdata/ccgg/trends/co2/co2_mm_mlo.txt), archived as `co2-monthly-mlo.txt`. Column 4 is the measured monthly mean, not the deseasonalized value. Editorial prose contrasts summer declines with the rising annual mean. All months are retained, exposing the seasonal cycle hidden by the former five annual observations.
- Heathrow replaces Apple: annual passengers (millions), 2019–2024: 80.9, 22.1, 19.4, 61.6, 79.2, 83.9. [Heathrow Transport Information Consultation Document, Figure 2.1, PDF page 63](https://www.heathrow.com/content/dam/heathrow/web/common/documents/expansion/consultation/supporting-information/transport-information/transport-information-consultation-document.pdf). Editorial prose states the recovery milestone; the bars add the depth and duration of the intervening collapse. Zero-based bars, chronological order, no omitted years. Earlier Apple and annual-CO₂ descriptions above are historical and superseded by this revision.
