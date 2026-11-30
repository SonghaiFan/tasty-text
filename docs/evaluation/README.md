# Formative evaluation packet

Status: **study-ready materials; no participant sessions conducted or results claimed**. This packet prepares stage 5 of the plan. Stage 5 remains open until human reader and author sessions are run, observations are reviewed, and any resulting changes are verified.

Use a small pilot to find confusing or misleading behavior, not to establish a population-level comprehension benefit. All content and measurements in the fixtures are synthetic. Do not use the fixture values as research findings.

## Run the materials

From the repository root:

```sh
npm run build:lib
node examples/evaluation/verify.mjs --html
python3 -m http.server 5180 --directory examples/evaluation/rendered
```

Open `http://localhost:5180/` locally. Give participants only the HTML file assigned for the current trial. The filenames reveal conditions to the facilitator, so do not share the directory listing during a session. Every fixture also works in the demo by pasting its MDX source and its matching JSON evidence.

The verifier compiles and strictly exports all 13 fixtures. For each of the three main documents it checks exactly equal prose projections across plain, typography/symbol, and data conditions, and verifies that every complete export includes the same explicit evidence section. Source, observations, missingness, units, and scale are always visible in every main condition. In the generated study host, redundant automatic details are suppressed; this does not remove any study information. Use the standard demo with its normal details for author tasks and source-inspection observations.

Generated HTML is ignored by Git. Regenerate after library or fixture changes. `generate.mjs` regenerates the nine main-condition MDX files and their sidecars from synthetic constants; probes and the author starter are maintained separately.

## Packet contents

- `PROTOCOL.md`: facilitator script, counterbalance schedule, task sequence, measurements, and privacy choices.
- `QUESTIONS_AND_KEYS.md`: participant questions and facilitator-only scoring keys. Do not expose the answer keys before a session.
- `AUTHOR_TASKS.md`: four authoring tasks and observable completion criteria.
- `DECISION_RUBRIC.md`: how to turn observations into product decisions without overclaiming.
- `INTERNAL_WALKTHROUGH.md`: implementation-based review, explicitly not a participant study.
- `recruitment-template.md`: neutral invitation text; not sent.
- `reader-responses.csv`, `author-responses.csv`, `probe-responses.csv`, `session-log.csv`: blank data templates with headers only.
- `observation-log.md`: blank qualitative template.

Keep completed participant records outside this repository. The blank templates are safe to version; real responses and any contact/consent records should not be committed.
