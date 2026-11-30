# Version 0.2.0 — 11 November 2026

This continuation completes the six-component authoring helper and delivers a constrained external AI-proposal workflow. It also prepares the formative evaluation without claiming that human sessions have occurred.

## Changes

- All six components are available in selected-span authoring. Quantities bind compatible evidence; generated labels that change wording require a separate explicit approval.
- MDX source and JSON evidence can be saved and reopened. Imports are bounded, undoable, and cannot overwrite edits made while a file is being read.
- Proposal APIs retain exact local offsets, complete grapheme boundaries, selected text and revision. Model context omits local source offsets and full source snapshots.
- External typed JSON proposals are reviewed against the canonical component/data contract. Quantitative suggestions cannot invent literal measurements; definitions must reuse author-supplied text.
- Acceptance revalidates the source, evidence and reviewed text. The demo advances its revision on source and evidence edits, visibly stales previous reviews, and retains undo.
- Supported endpoint and steady-direction claims receive deterministic contradiction checks. Other text–data relationships receive author-review cautions, not claims of verified semantic truth.
- The evaluation packet supplies 13 validated synthetic fixtures, three information-matched reading conditions, a counterbalanced six-person schedule, separate author tasks, misleading-case probes, questions/keys, blank records and a decision rubric.
- GitHub CI checks a clean install, typechecking, tests, both builds, evaluation fixtures and independent packed-library consumption.

## Verification

- 133 unit/renderer/fixture/proposal tests pass.
- Strict TypeScript checks, ESM/declaration build and production demo build pass.
- All 13 evaluation fixtures compile and strictly export; the three condition sets have identical prose projections and always-visible factual evidence.
- A separate npm consumer passes public ESM imports, React server rendering, complete export, CSS resolution and proposal-context/review/application APIs.
- Browser acceptance passes all six manual insertions, explicit numeric wording approval, external sample-proposal review/acceptance, stale source/evidence revision rejection, downloaded source/evidence and local import round trips.
- Existing browser checks pass keyboard disclosure, text download, malformed JSON recovery, forbidden expression rejection, 320px reflow, 200% reader text, SVG naming, dark mode and print data-note layout.
- An independent agent reviewed the proposal and demo trust boundaries and found no consequential blocker.

Run `npm run typecheck`, `npm test`, `npm run build`, `npm run test:evaluation`, and `npm run test:package`. The desktop browser suite uses `npm run test:browser` with Ego Lite configured and the local demo running on port 5184; it is separate from CI's portable checks.

## Delivered boundaries

The demo has **no connected model service**. Users can copy context to their chosen external model and paste its response; Tasty Text validates and applies only the reviewed proposal. The sample-proposal button is explicitly a local fixture, not AI generation. No credentials, model SDK, backend or automatic network transmission was added.

Browser acceptance used Chromium through Ego Lite. Actual screen-reader interoperability and other browsers remain unverified. The roughly 636 kB minified / 193 kB gzip demo bundle includes the parser; Vite's standard chunk-size warning remains a performance follow-up.

The human-study gate remains open in [issue #1](https://github.com/SonghaiFan/tasty-text/issues/1) and [the stage-5 milestone](https://github.com/SonghaiFan/tasty-text/milestone/1). No participants were contacted, no results were invented, and no comprehension or accessibility-conformance benefit is claimed. The internal walkthrough is implementation review only.

The repository and release assets are private on GitHub. The library is not published to npm. The [project website and documentation](https://songhaifan.github.io/tasty-text/) are hosted on GitHub Pages; the [public Playground](https://visually-enriched-text-playground.vercel.app/) is hosted on Vercel. The original v0.1 milestone history and tag remain intact.
