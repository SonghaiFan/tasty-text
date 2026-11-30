# Internal heuristic walkthrough — not participant findings

Status: an implementation/materials review performed while preparing this packet. No reader or author was recruited, observed, timed, or scored. The following entries are engineering checks and hypotheses for human sessions, not evidence that Tasty Text improves comprehension.

| Area | Evidence from implementation or packet | Strength / remaining question |
| --- | --- | --- |
| Matched information | The verifier compiles 13 fixtures; each three-condition document has identical prose projection and explicitly visible observations, domain, units, and synthetic source in every condition. | Avoids adding facts only to a visual condition. Repeated evidence text may create ceiling effects; test discoverability and clutter without withholding facts. |
| Quantity integrity | The data conditions reuse sidecar records for Value and Sparkline; main fixture percentage text matches generated labels. | Counts and displayed quantities stay aligned. Human interpretation of percentage versus absolute change still needs observation. |
| Missing observations | The garden fixture includes a null; a separate missing-data probe asks whether an unrecorded day is zero or known to rise. | The reader's graph has a broken path. Whether readers notice and correctly interpret the gap remains unknown. |
| Comparison scales | The scales probe supplies identical-looking proportional rises on domains 0–10 and 0–100, with explicit units/domains. | This can reveal magnitude comparison errors. It does not prove the present affordance prevents those errors. |
| Symbols | Typography conditions repeat the word “approved” with a redundant checkmark; prose states the source's limits in every condition. | The symbol adds no asserted fact. Readers may still overinterpret it; the probe tests this explicitly. |
| Text export | Strict export succeeds for all supplied fixtures and contains the shared evidence paragraphs; data conditions additionally include generated notes. | Information survives export. The extra duplicated notes may be verbose; observe whether source recovery benefits or suffers. |
| Authoring | Tasks exercise exact-span emphasis, evidence binding, a deliberate missing key, removal, and complete export. | The workflow is testable without a backend or model. Syntax/evidence editing may remain difficult for unfamiliar authors. |
| Accessibility | Inline controls and SVG alternatives are present in the implementation; study instructions include separate keyboard, enlarged-text, narrow-layout, and assistive-technology observations. | Automated/structural checks do not establish actual screen-reader usability or conformance. Human checks remain outstanding. |

No product defaults were changed on the basis of fictional participants. Next action: run a facilitator rehearsal, finalize consent/storage details, recruit actual participants, and record sessions using the blank templates. Stage 5 remains awaiting those human sessions and evidence-led revisions.
