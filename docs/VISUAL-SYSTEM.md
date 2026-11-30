# Visual system

The homepage, bilingual documentation and Playground share the unchanged Vercel report foundation supplied in the visual brief. Tasty Text keeps its own identity; this styling does not imply Vercel authorship or endorsement.

- Geist Sans carries interface text, reading text, headings and numbers. Geist Mono is reserved for source code and technical identifiers. System and CJK fallbacks remain available when web fonts cannot load.
- Neutral surfaces and typography establish hierarchy. Color is reserved for meaningful states, with written labels as well as color.
- Light and dark presentation follow the system preference. Focus, selected controls, diagnostics, component disclosures and text export remain part of the accessible reading flow.
- The three site layouts use public foundation tokens. The vendored stylesheet is not edited. See `src/styles/vendor/README.md` for its source.
- The published `styles.css` remains independent. It inherits the consumer's font and uses the `--tasty-*` properties for component colors. Consumers do not need the website foundation or web fonts.

When updating visuals, check the three entry points, both interface languages, narrow screens, dark mode, keyboard focus and the live component examples. Keep authoring behavior, evidence geometry and numeric labels unchanged.
