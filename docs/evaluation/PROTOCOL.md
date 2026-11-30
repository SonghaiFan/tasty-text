# Pilot protocol

## Purpose and limits

Find whether readers can recover quantities, make accurate comparisons, recognize missing data, and identify the information basis; find whether authors can add, bind, correct, and remove enrichments. Compare presentation while keeping factual information matched. This is a formative pilot, not a confirmatory test of benefits or a WCAG-conformance study.

Recruit 6–8 adult readers with varied familiarity with data-rich prose. Do not select only visualization specialists. Recruit a few researchers or developers separately for authoring (3–5 is a practical starting point). If someone does both, record that fact, complete reading first, and treat their authoring experience separately. Record relevant accessibility needs and offer preferred assistive technology without requiring disclosure of a diagnosis.

Choose one fixed viewport/font setup for the main reading comparison and document it. Do not mix device effects into the presentation comparison. Separately inspect keyboard, screen-reader, enlarged-text, and 320px reflow behavior; record these as accessibility observations rather than pooled comprehension outcomes. Do not infer screen-reader usability from DOM labels alone.

## Before recruitment

Set the facilitator, session dates, storage location, access list, retention/deletion date, and compensation (if any). Check applicable organizational ethics/review requirements before recruiting; this packet is not ethics approval or legal advice. Do not collect participant names in task CSVs. Assign random study IDs and keep contact/consent information separately if needed.

Ask permission separately for participation and any recording. Prefer notes only; do not screen-record by default. Do not collect real private documents or credentials. Participants can skip tasks or stop without giving a reason. Explain whether already collected notes can be removed and until what date; do not promise deletion that the chosen process cannot deliver. Set and communicate an actual retention period before starting.

## Opening script

“Thank you for helping us test a prototype for adding small visual cues to prose. We are testing the design, not you. The documents contain invented data. Please use the information on each page to answer the questions; it is fine to say something is unclear. You may skip a question or stop at any time. We will record task answers, approximate timing, and notes about usability. We will not record your screen unless you separately agree. Here is who can access the notes and when they will be deleted: [state the agreed details]. May we begin?”

Offer a brief practice using an unrelated ordinary paragraph. Explain where evidence text appears, but do not teach the answers to the misleading-case probes. Do not explain a chart's interpretation during a scored trial.

## Reader trial schedule

Conditions: P = plain text; T = typography/symbol; D = data-enriched text. Documents: A = library; B = garden; C = workshop. The first three rows form a Latin-square assignment; the next three reverse each row's order. This balances document, condition, and position across six readers and avoids giving a reader the same content twice.

| Participant allocation | Trial 1 | Trial 2 | Trial 3 |
| --- | --- | --- | --- |
| 1 | A / P | B / T | C / D |
| 2 | B / D | C / P | A / T |
| 3 | C / T | A / D | B / P |
| 4 | C / D | B / T | A / P |
| 5 | A / T | C / P | B / D |
| 6 | B / P | A / D | C / T |

Assign incoming participant IDs to available rows before inspecting any outcomes. If recruiting seven or eight, repeat rows 1 and 2 (or predeclare another fixed choice) and explicitly report the remaining imbalance. Do not claim complete counterbalancing for eight. A withdrawal leaves an incomplete block; record it rather than silently substituting a favorable result.

For each trial:

1. Open only the assigned HTML stimulus. Record document, condition, order, viewport, and any interruptions.
2. Start the reading timer when it is visible. Say: “Read this page at your own pace. Tell me when you are ready for the questions.” Stop that timer at readiness.
3. Keep the page visible. Ask its five questions from `QUESTIONS_AND_KEYS.md` in the listed order; start and stop a separate answer timer for the set. This measures supported retrieval/comprehension, not unaided recall.
4. Record verbatim answers before scoring. Offer no corrective feedback until all three trials and probes finish. If clarification or help is given, record exactly what and mark assisted.
5. Ask: “How visually cluttered did this page feel?” Use 1 = not at all, 2 = slightly, 3 = moderately, 4 = very, 5 = extremely. Ask what, if anything, distracted or helped. This is a participant report, not an objective density score.
6. Close the page before the next different document. Offer a short break.

Do not require concurrent think-aloud during timed reading; it can change task time. Ask retrospective questions after the timing stops. A pause, interruption, or assistive-technology setup issue should be logged; do not silently remove it from results.

After all three trials, show the scale, symbol, and missing-data probes in that order. Ask the probe questions, record answers before explanation, then debrief with the supplied answers. Treat these as diagnostic probes, not another randomized condition comparison.

## Author session

Run separately using the standard local demo, `author-start.mdx`, and `library.data.json`. Follow `AUTHOR_TASKS.md`; keep the initial document available for reset. Use a fresh copy for each participant. Time each task from the instruction to the participant's declaration of completion. Record whether the resulting document validates, any help, diagnostic repair steps, and whether prose/data meaning survived. Let participants think aloud here, and do not compare these times to silent reader times.

## Close and store

Ask: “Which cue would you keep? Which would you remove? Was anything more certain or verified than it should have seemed?” Explain the synthetic source and intentional probes. Offer the agreed withdrawal/contact route. Save only the agreed notes under study ID, outside Git. Record incomplete sessions and deviations. Inspect answers and observations together before expanding the component vocabulary.
