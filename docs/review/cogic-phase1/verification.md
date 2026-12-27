# Cogic case-study review

This is a Cogic-only prototype on `feat/portfolio-renewal`. Other projects retain their existing page structure; the shared hero animation still uses the original release target for those projects.

## Interaction baseline and review

- Desktop hero stack jump: before and after, the scroll progress reached 1 and the image stack completed. The Cogic hero now measures its release against the first section, Problem & Solution, because that section moved ahead of Overview.
- Desktop screen-flow camera: before and after, its board transform changed while scrolling through the screen section. Mobile keeps the existing compact layout.
- Official film: before and after, playback started when visible and paused when scrolled out of view. It remains in Product Experience; the hero links directly to it so the existing image-stack interaction stays intact.
- Marketplace download chart: after the change, keyboard arrow navigation changed the active point. The chart remains available and was moved before Resources for Cogic.
- Viewports: checked at 1440 × 900 and 390 × 900; neither had document-level horizontal overflow. Paired section screenshots are in `before/` and `after/`. The removed UX section was consolidated into Product Experience.

## Content sources and limits

- Cogic public source and release notes at `8e45a0d85d8947cc3cd20becb81a5851fa716218` describe v0.3.0, Graph Debugger, Semantic Zoom and export; older Trace and Scaffold Lab screen assets are retained and identified as earlier screens.
- EXP-02 Group B reports a 71.1% median analyzer reduction in a specific active-edit condition; it is not a UI-response result. The page identifies the benchmark and its limits, including conditions where the cache slowed analysis.
- The repository states that a user study and independent ground-truth review have not been completed. No user-evaluation or accuracy improvement is presented as established.
- The award and event were provided by the user. Issuer and certificate image remain unconfirmed.

## Remaining review

These checks establish that the tested interactions still operate; they do not establish a quantitative frame-rate improvement or cover every viewport, assistive technology or browser. No other project's content audit or redesign was undertaken in this phase. The design is awaiting user review before applying any direction elsewhere.
