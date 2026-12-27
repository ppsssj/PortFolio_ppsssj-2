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
- Cogic film is the original `https://cogic-web.vercel.app/media/m01-deliberate-60fps.mp4` (7,297,419 bytes). The 640px, 24fps silent preview is 241,408 bytes; original remains unchanged for the case study.
- GraphMind's public `backend/README.md` and controllers describe Java/Spring Boot and the Auth, Vault, Studio and History APIs: https://github.com/ppsssj/GraphMind-monorepo/tree/fb2e7eabd2959165c92baf9b97f30400671edfa3/backend

## Follow-up

- There is no lint or test script configured in package.json. The checks above are targeted manual/automated checks, not a full regression suite.
- Production API performance after the change cannot be measured without deploying this branch. Local Vite does not run the Vercel API function.
- Confirm the official 2026 Cogic award title and awarding organization before adding it; no authoritative evidence was identified in this pass.
- A comprehensive audit of all project histories, source code, links, research records, certifications and publications remains; avoid presenting unverified claims as confirmed.
- Full case-study editorial redesign, all detail-page mobile visual review, and broader accessibility and performance profiling remain.
