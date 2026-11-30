# Gallery reading-value audit

2026-11-20. The baseline is the same sentence in plain Markdown, not an empty page. Keep an enrichment only when it adds information, reduces a useful lookup, or serves a specific typographic purpose. A component being available is not a reason to put it in the gallery.

This is an editorial judgment, not a claim of measured usability improvement. No source panels or audit annotations are rendered in the cards. Sources remain in README.md. Components removed from the gallery remain available in the library and API documentation.

| Original case | What does plain text already do? | Decision and actual benefit |
| --- | --- | --- |
| Shakespeare / ArtText | Communicates the quotation completely. | **Revise.** MixedType changes only the opening capital W, marking the start of a literary excerpt. Preserve complete word shapes. Remove the moon sticker and mixed letters inside “dreams”. This is optional typographic hierarchy, not added factual information. |
| Han Kang / Text | The short award citation is already easy to read; Markdown emphasis can emphasize a phrase. | **Remove.** No defined annotation or scanning task justifies the extra component. |
| Fujisan / Icon | The name and surrounding historical sentence identify the subject. | **Remove.** A mountain icon adds no navigation, category distinction or new information here. |
| Pale Blue Dot / Sticker | The sentence already says Earth. | **Remove.** A generic globe is not the actual photograph and does not help interpret the distant speck. Sticker needs an editorial illustration use case, not a compulsory place in this gallery. |
| Dickinson / MixedType | The poem already has its rhythm and line breaks. | **Remove duplicate.** Changing H and f arbitrarily disrupts the word shapes. Opening-capital typography is demonstrated in the Shakespeare card. |
| Smallpox / Status | “Eradication had been achieved” states the outcome unambiguously. | **Remove.** Green success styling merely repeats a historical fact; this is not a live status list to scan. |
| Fed / Value | A literal percentage is just as readable and easier to author. | **Remove.** A static historical number does not demonstrate the real benefit of reusable numeric or locale formatting. |
| Webb / Progress | “Completed” already conveys 100%. | **Remove.** The progress graphic is redundant and risks conflating deployment with optical alignment. |
| NOAA / Line | Two endpoints convey the net change but omit the intervening years. | **Revise and keep.** Show the five annual means next to a sentence about 2019–2023 growth. The old “longest record” sentence was not supported by a five-year chart. Dates and ppm remain in the sentence and inspection labels. |
| Apple / Bar | Annual order makes the shape meaningful without category labels. | **Revise and keep.** FY2022–FY2024 net sales in chronological order; no product-category comparison. |
| Ember / Pie | A single 30% figure is already readily understood. | **Remove.** A tiny pie repeats the one number; there is no composition breakdown or comparison task in this sentence. |
| UNEP / Bullet | The two percentages give the figures but require a mental comparison. | **Keep.** The actual-to-target geometry makes the shortfall visible. It remains explicitly a conditional-NDC projection for 2030 versus a required pathway, relative to 2019—not achieved progress. |
| Iris / Box | The range provides endpoints but hides concentration, median and outliers. | **Revise and keep.** Attach the distribution to “petal lengths”, keep the complete 50-observation subgroup, and remove the unrelated introductory quote and explanation of what the UI does. Appropriate for a statistical reader, not universally easier than plain prose. |
| Transformer / Term | The surrounding sentence already says “attention-based architecture”. | **Revise and keep.** Replace that circular definition with encoder/input and decoder/output roles plus the concrete translation task. Readers unfamiliar with the terminology can get context without interrupting others. |
| LIGO / Link | A standard link supplies access, but requires navigation to identify the paper. | **Keep.** Fetched title/abstract helps evaluate the linked research before leaving the sentence. The link remains the source of the detection claim. |
| Lovelace / Wikipedia | The claim alone gives no biographical or historical context. | **Revise and keep.** Use the full name. Open a short biography only when requested; the added context explains the Analytical Engine and Bernoulli-number work. |
| Webb deep field / Image | “Thousands of galaxies” cannot convey the image's structure or lensing arcs. | **Keep.** The actual image is the subject, not decoration. A short inline phrase opens it at useful size. |
| Ingenuity / Video | Prose describes hovering but not the observed motion. | **Keep.** Actual Mastcam-Z footage adds movement and duration. Keep the anchor to “helicopter hovering”, with the rest of the sentence flowing normally. |
| Humpback / Audio | A species name or transcript cannot convey an acoustic signal. | **Keep.** The authentic recording supplies the sound. It is an example recording, not proof of the generic research claim; provenance remains in its caption and repository source notes. |

## Apollo: audit the combined story too

The homepage and editor still share one standard MDX source. Keep the historical narrative and all substantive comparison sections, but remove component coverage as an editorial goal.

- Remove the moon icon, green “safely home” badge, formatted constant headcount and 2/3 crew pie: ordinary words say the same thing.
- Replace the bullet chart of lunar stay versus full flight with its plain duration: these are nested durations, not progress versus a target, and the chart previously needed a long decoding instruction.
- Keep Armstrong's actual audio, restored film and Aldrin photograph: each is a primary record with content prose cannot reproduce.
- Keep the lunar-place and EVA definitions: they resolve genuine ambiguities at the point of reading.
- Keep one sample-mass comparison. Remove the line and box plot repeating those six mission totals.
- Remove the retrospective sample-return progress bar: the final total was not a pre-existing target.
- Keep EVA times and traverse distances, which answer different questions. Express the one negative traverse difference in prose instead of adding a separate sign chart of the same data.
- Remove the closing paragraph explaining how the demo's graphics work, decorative script sign-off, highlighting, and on-page Sources block. Original-source links still occur where the narrative uses them; full provenance remains in repository documentation and media captions.

## Result

19 gallery cards → 11 curated cases, plus the shared Apollo homepage/editor story. The gallery is not a component checklist. Remaining charts must retain honest units, denominators and dates; prose paraphrases are recorded as data summaries in README.md rather than presented as verbatim source quotations.

## Context correction: three replacement cases

The earlier removal decisions apply to those exact sentences, not to the components in general. Following review, Icon, Sticker and Status each receive a new context:

| Component | New context | Why it earns its place |
| --- | --- | --- |
| Icon | A paper's PDF, HTML and TeX source links | Distinguishes file/destination types in a compact list before navigation. |
| Sticker | Venus, Earth and Mars comparison entries | Consistent object markers help locate and return to entries; planet names remain explicit. This is optional visual orientation, not new scientific evidence. |
| Status | Dated smallpox and wild-poliovirus eradication milestones | Repeated status labels make the outstanding transmission row easy to distinguish from completed eradications. |

Current gallery: 14 cards. First search for a suitable authentic reading context before deciding whether a component lacks value. New cases remain ordinary MDX and add no UI-only source block or component-specific editing system.

Micro Line and Bar examples must encode chronological or meaningful ordinal order. Unordered product, country, or department categories belong in labelled tables or full charts, not these inline shapes. Apollo mission bars retain launch order; NOAA and stock charts retain time order.

### Reading value, not merely valid encoding
The annual CO₂ line and three-year Apple bars were valid but added little. Replaced by monthly CO₂ seasonality (2020–2021) and Heathrow’s pandemic collapse/recovery (2019–2024). The CO₂ example now generates its series from a stated formula (trend plus seasonal wave) and is labelled as simulated; tests keep it within 4 ppm of the NOAA monthly record in `co2-monthly-mlo.txt`. Keep a micro chart only when its shape adds a pattern, interruption, or trajectory beyond the prose’s headline number.
