# Cogic compact case-study review

## Measurements

Measured in the same Edge/Playwright environment at 1920 × 855, with the previous commit (`b526d32`) in a separate comparison checkout. Values depend on viewport, loaded fonts and assets.

| Measurement | Before | After |
| --- | ---: | ---: |
| Full document | 15,182 px | 9,878 px |
| Hero section | 4,453 px | 2,534 px |
| Hero scroll to stack release | 3,815 px | 1,793 px |
| Screen-flow section | 3,220 px | 2,150 px |
| Screen-flow scroll span | 2,365 px | 1,295 px |

The full page is about 35% shorter. The hero now sizes its non-animation portion from the measured grid content plus an image-count-dependent scroll runway. The screenshots labelled `hero-1920x1080` and `hero-1440x900` compare the hero immediately before and after that sizing change; their before state already includes the other work in this pass.

## Interaction checks

- The hero still progresses to the stacked state and the white-to-dark-to-light transition remains. Its scroll-jump completes after the shorter animation duration.
- The screen-flow board reached matching camera positions at 10%, 35%, 65% and 90% of its scroll span before and after. Three product screens remain.
- Video played when visible and paused offscreen; the Marketplace chart responded to arrow keys. The architecture diagram can be opened with keyboard and retains horizontal scrolling on narrow screens.
- The Cogic floating navigation hides while scrolling down, returns when scrolling up and is revealed by keyboard focus. Links and the GitHub/Marketplace actions remain available. At 390 px, menu touch targets were at least 44 px in both dimensions.
- The shared desktop floating bar's height changed from 72 px to 55 px, approximately 24% smaller. Cogic, Peephole and the home page were checked; the home marquee remains and detail-page marquees were removed.
- Edge checks covered 1920 × 855, 1920 × 1080, 1440 × 900, 850 px and 390 px widths. No document-level horizontal overflow was observed in the tested Cogic views. The reduced-motion hero avoids the animation's extra scroll runway.

## Research and limitations

Engineering text is based on Cogic source and research records at `8e45a0d85d8947cc3cd20becb81a5851fa716218`. The P14 accuracy audit records a diagnostic Hono case and notes the absence of independent human ground-truth review. EXP-02 Group B is an analyzer benchmark on one machine, not a UI response measurement. P13 tool comparisons include both successful and failed tasks and are not a user study. P18 routing evidence records readability trade-offs rather than a universal winner.

The P25 media used in the gallery remains the material linked by the current Cogic README; the recordings predate the 0.3.0 stabilization release, so exact 0.3.0 visual equivalence is not independently confirmed. The existing PDF was not regenerated in this pass and may not reflect the updated page. Tests are functional checks, not quantitative frame-rate profiling or a complete cross-browser/accessibility audit. The other projects retain their existing layouts, apart from the separately requested shared navigation sizing and removal of the detail-page marquee.
