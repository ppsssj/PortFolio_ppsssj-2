# Portfolio renewal verification

Date: 2026-12-27

## Baseline

- Branch before work: `main`, clean working tree.
- Production site: `https://ppsssj.vercel.app/`; one request to `/api/marketplace-stats` returned HTTP 200 in 1.10 s. This is a single observation, not a benchmark.
- `npx tsc --noEmit` failed on the pre-existing ES2023 `findLast` call; Vite production build succeeded.
- The API requested three Publisher Reports sequentially. Production response is CDN cached, so its latency cannot be compared directly with the local mock below.

## Changes and verification

- TypeScript check and Vite production build passed.
- Edge/Playwright checked the home page at 1440 px and 390 px: eight project cards, no document-level horizontal overflow, and Cogic navigation to its detail page.
- A mocked API request with three 120 ms upstream delays completed in 129 ms with three concurrent requests and the correct sum. A serial implementation would require at least 360 ms of upstream waiting; this is a controlled comparison, not production timing.
- Browser test loaded mock Marketplace data, then reloaded with a 503 response and verified the saved-data indicator.
- Cogic film is the original `https://cogic-web.vercel.app/media/m01-deliberate-60fps.mp4` (7,297,419 bytes). It is used only on the case study; the home card uses the existing product demonstration.
- GraphMind's public `backend/README.md` and controllers describe Java/Spring Boot and the Auth, Vault, Studio and History APIs: https://github.com/ppsssj/GraphMind-monorepo/tree/fb2e7eabd2959165c92baf9b97f30400671edfa3/backend

## Follow-up

- There is no lint or test script configured in package.json. The checks above are targeted manual/automated checks, not a full regression suite.
- Production API performance after the change cannot be measured without deploying this branch. Local Vite does not run the Vercel API function.
- The user supplied the 2026 Cogic award and event details. The issuer and certificate image remain unconfirmed and are not displayed.
- A comprehensive audit of all project histories, source code, links, research records, certifications and publications remains; avoid presenting unverified claims as confirmed.
- Full case-study editorial redesign, all detail-page mobile visual review, and broader accessibility and performance profiling remain.

## Follow-up review — 2026-12-27

- Paired viewport captures for all eight project result sections at 1440 × 900 and 390 × 900 are in `docs/review/before` and `docs/review/after`. Playwright confirmed each route rendered, its common section headings were left aligned, and the document did not overflow horizontally at either viewport. These checks do not substitute for a complete visual or accessibility audit of every section.
- Peephole details were checked against the public repository at `092d9398f7f007dd3807e47bea2709b564485277`, including the limited full-stack canary and rollback. Cogic was checked against `8e45a0d85d8947cc3cd20becb81a5851fa716218`, its 0.3.0 changelog and EXP-02 results. The public README says independent ground-truth review and user study are not complete.
- Local Vite proxies the Marketplace endpoint to the production API for preview. Browser verification compared the displayed acquisition total with that response. A simulated failed refresh with saved data was checked separately in the previous pass. This proxy does not execute the modified local serverless function.
- The Cogic case-study video played when visible and paused after scrolling away in Edge. This is a functional check, not a frame-rate or long-session performance benchmark.
- The Stack order and removal of gVisor from Stack were verified in the browser; the Peephole case study still includes gVisor.
- Remaining: full research and link audit across the other six projects, detailed visual review of all page sections, a quantitative scroll-performance profile, and production testing of the changed serverless API. No lint or test scripts are configured.
