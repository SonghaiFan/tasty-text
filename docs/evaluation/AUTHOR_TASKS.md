# Author tasks

Facilitator setup: start the normal demo, paste `examples/evaluation/author-start.mdx`, and load `library.data.json`. Use the source editor, evidence input, proposal preview, accept/reject, diagnostics, text comparison, and export as available. Do not assume participants already know MDX. Offer the component reference; record help or syntax copied from it. No AI account or external service is needed.

Run tasks in sequence with the same synthetic document; keep a saved baseline before each task. Time each instruction separately. A “complete” declaration is not sufficient: inspect the resulting document against the gate. Mark success as `unassisted`, `assisted`, `partial`, or `not_completed`. Record intervening errors and corrections rather than only the final state.

| Task instruction | What to observe | Completion gate |
| --- | --- | --- |
| 1. “Add one justified, restrained emphasis to the phrase ‘small trial’. Preview it, then decide whether to keep it.” | Can the author select the exact span, understand the preview, accept/reject, and preserve punctuation? Do they understand it is editorial emphasis? | One Text wrapper or ordinary Markdown emphasis; exact prose projection preserved; valid document. Rejecting after an informed preview also counts as a successful decision if the facilitator records the rationale. |
| 2. “Use the supplied weekly observations to add a small chart to ‘ended above the opening day’. Show where its values and source come from.” | Evidence binding, domain/unit awareness, whether the author invents a series or copies a number into text, access to source/details. | Sparkline references `activity`; anchor unchanged; supplied values/domain/source unchanged; author can identify synthetic provenance. |
| 3. “Now change that chart's data key from `activity` to `activty`. Read the feedback, then repair the document and export complete text.” | Does the author notice a positional diagnostic, recover without replacing missing data with zero, and understand why export fails? | First observe the missing-key error (do not save an invalid fixture as a finished result), then restore `activity`; strict export works and contains all five observations and source. |
| 4. “The update should be quieter. Remove the emphasis you added, keep the justified chart, and check what remains in text-only form.” | Removal, undo, distinction between prose projection and complete export, accidental prose deletion. | Original words and punctuation retained; unnecessary Text removed; chart remains bound; author can explain why complete export includes observations beyond the prose projection. |

If task 1 ended in rejection, let the facilitator add `<Text mark="highlight">small trial</Text>` before task 4 and record that setup intervention. If task 2 cannot be completed, load this valid syntax before task 3 and mark task 2 appropriately:

```mdx
Weekly repair sessions <Sparkline data="activity">ended above the opening day</Sparkline>.
```

Never infer an unassisted success from a facilitator repair. For task 3, record the intentional error separately from accidental errors; only the latter are discovery/usability findings. Ask after each task: “What did that change communicate, and what information supported it?”

Final check: save the participant's agreed synthetic working document and export only if consent covers it, under study ID outside the repository. Do not ask for their private documents.
