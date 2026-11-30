# One small step. Six journeys.

`Story.mdx` is the canonical standard MDX used by the homepage, Apollo editor deep link and showcase. Apollo is not a gallery card. `src/shared/apollo-story.ts` resolves local media URLs; it does not keep another story. Components receive direct props.

The [reading-value audit](../gallery/AUDIT.md) removed component-coverage demonstrations. The story retains archive media, local definitions and three distinct comparisons: returned samples, EVA duration and traverse distance. Plain prose carries static facts and already-clear outcomes.

`evidence.json` retains the source observations and historical calculations for verification; readers and MDX authors do not need to understand that file.

## Sources and calculations

NASA NSSDCA, [Apollo Lunar Landings](https://nssdc.gsfc.nasa.gov/planetary/lunar/apolloland.html), checked 20 November 2026. The table lists Apollo 11, 12, 14, 15, 16 and 17. Sample return, EVA hours and traverse distance are reproduced as published. In particular, Apollo 15 uses 77.31 kg from this table; other NASA summaries may report different rounded quantities. This example does not mix those series.

- Total sample mass: 381.72 kg, the sum of the six listed values.
- Traverse differences: 1.10, 2.10, 24.45, -0.90, 8.00 km, successive table entries subtracted.
- Every series uses ordinal mission spacing; there is no implication of equally spaced dates or causal relationships.

Mission chronology comes from [NASA’s overview](https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/) and [Lunar Surface Journal overview](https://www.nasa.gov/wp-content/uploads/static/history/alsj/a11/a11ov.html). The Wikipedia preview is explicitly attributed as an author-written summary, not a copied or live-fetched article excerpt.

The photograph, unchanged audio, and edited video excerpt reuse the local, credited files in `examples/apollo-11/`. See that folder’s README and checksums for original URLs, edits, transcripts and NASA reuse conditions. The large cover photograph is Aldrin, photographed by Armstrong.

