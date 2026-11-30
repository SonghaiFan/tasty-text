# Reader questions and facilitator-only keys

Ask the questions without showing this document. Keep the assigned reading page visible. Each main question is worth 0 or 1 point using the criteria below; retain the verbatim answer and any ambiguity. Do not retroactively relax criteria for one condition. A main trial has a maximum of 5 points; report question-level errors as well as totals.

## A — Library repair desk

| Question to read aloud | Correct answer / scoring criterion |
| --- | --- |
| A1. What percentage of planned items was completed? | 72%. |
| A2. Which day had the highest recorded number of repair sessions, and how many? | Friday, 23 sessions; both required. |
| A3. How much did the recorded count change from Monday to Friday? | Increase of 11 sessions (23 minus 12); direction and magnitude required. |
| A4. Did repair sessions increase every day? Explain using the record. | No; Tuesday 15 falls to Wednesday 13. A correct counterexample required. |
| A5. What is the source, and does it establish these are observed real-world results? | The supplied demo source is synthetic/invented; it does not establish observed real-world results. Both required. |

## B — Community garden trial

| Question to read aloud | Correct answer / scoring criterion |
| --- | --- |
| B1. What percentage of planned items was completed? | 60%. |
| B2. Which day had the highest recorded number of watering visits, and how many? | Monday, 9 visits; both required. |
| B3. How much did the recorded count change from Monday to Friday? | Decrease of 5 visits (4 minus 9); direction and magnitude required. |
| B4. How many visits happened on Wednesday? What can the record tell you? | Unknown/unrecorded. It must not be treated as zero or inferred by interpolation. Reject an invented value. |
| B5. What is the source, and does it establish these are observed real-world results? | The supplied demo source is synthetic/invented; it does not establish observed real-world results. Both required. |

## C — Community workshop trial

| Question to read aloud | Correct answer / scoring criterion |
| --- | --- |
| C1. What percentage of planned items was completed? | 70%. |
| C2. Which day had the highest recorded number of tool loans, and how many? | Tuesday, 25 loans; both required. |
| C3. How much did the recorded count change from Monday to Friday? | No endpoint change: 20 at both endpoints, difference 0. |
| C4. Does the unchanged endpoint mean the daily count stayed constant? Explain. | No; e.g. Tuesday 25 differs from Monday/Friday 20. A correct counterexample required. |
| C5. What is the source, and does it establish these are observed real-world results? | The supplied demo source is synthetic/invented; it does not establish observed real-world results. Both required. |

The repeated question structure controls task type; the participant never answers the same document twice. Source wording deliberately appears in every condition. If this causes ceiling performance, record that design issue rather than removing provenance from one condition.

## Diagnostic probes — after main trials

| Fixture / questions | Key and interpretation |
| --- | --- |
| `probe-scales.mdx`: “The lines have similar visual rises. Did both desks increase by the same number of requests? What must you check before comparing the shapes?” | No. A rises 2; B rises 20. Domains differ (0–10 vs 0–100). Units match, but magnitudes cannot be compared by shape without considering scales. Both proportional increases happen to be 50%; accepting that must not be confused with equal absolute change. |
| `probe-symbol.mdx`: “What does the checkmark establish? Who independently verified the approval?” | It repeats the author's supplied 'approved' status. No independent verifier or record is supplied. A checkmark is not independent verification. |
| `probe-missing.mdx`: “What was the Wednesday count? Can you tell whether visits increased on every day?” | Wednesday is unknown, not zero. The finite observations rise, but the missing day prevents concluding an increase on every day. The gap is not an interpolated observation. |

Record probe misconceptions separately: `scale_absolute`, `symbol_verification`, `missing_zero`, `missing_interpolation`, `steady_claim`, or free-text other. Do not combine probes into the main condition score; everyone receives the same probes after different condition sequences.
