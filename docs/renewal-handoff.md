# 포트폴리오 개편 인수인계

기록일: 2026-12-27 (최신 상태는 맨 아래 "2026-12-28 Case Study 고도화 병합·배포" 참고)

## 현재 상태와 작업 원칙

- 작업 브랜치: `feat/portfolio-renewal`. 이 문서를 작성하기 직전 HEAD는 `176ac5a`이며 작업 트리는 깨끗했다. 로컬에 저장된 `origin/main`(`6329396`)보다 14개 커밋 앞서 있었다. 원격을 새로 fetch하지 않았으므로 원격의 현재 상태를 뜻하지 않는다. 브랜치에 upstream은 설정돼 있지 않다.
- Cogic 상세 페이지는 **사용자 디자인 검토를 기다리는 시안**이다. 승인 전에는 이 상세 디자인을 다른 프로젝트에 일괄 적용하지 않는다.
- `main` 병합과 운영 배포는 수행하지 않았다. 다음 세션에서도 사용자 검토와 지시 없이 진행하지 않는다.
- 로컬 검토 서버가 이 문서 작성 시 `http://127.0.0.1:5180/`에서 응답했다. 프로세스가 다음 세션까지 유지된다는 보장은 없다. 필요하면 저장소 루트에서 `node node_modules/vite/bin/vite.js --host 127.0.0.1 --port 5180 --strictPort`로 시작한다. Cogic은 `/projects/cogic`이다.

## 완료된 작업

### 메인과 공통 UI

- Hero → Projects → Marketplace Stats → Stack → Records → Product Belief → GitHub Contributions → Contact 순으로 정리했다. Technologies & Tools는 렌더링에서 제외했다.
- 주요 프로젝트 Peephole·Cogic·GraphMind·InfiniteDesk는 2열, 기타 네 프로젝트는 4열로 배치했다. 기타 카드는 기존 검은 프레임과 호버 연출을 유지하며 작은 카드에 맞게 크기와 여백을 조정했다. `from` 문구를 제거했다.
- 내비게이션과 푸터 링크, Stack의 Java / Spring Boot 순서 및 활용 설명을 조정했다. Stack에서 gVisor 행을 제거했지만 Peephole 상세의 관련 설명은 남겼다.
- 상세 페이지에서 Marquee를 제거하고 메인에는 유지했다. 공통 플로팅 메뉴 높이를 데스크톱 기준 72px에서 55px로 줄였다. Cogic의 메뉴는 아래로 스크롤할 때 숨고 위로 스크롤하거나 키보드 포커스를 받으면 다시 나타난다. Cogic 모바일 메뉴는 최소 44px 터치 영역을 적용했다.
- Records에 사용자가 제공한 `우수상`, `2026 SCHU AI·SW Festival 연계 학과 우수작품 시상`, `2026.11`을 추가했다. 사용자 요청으로 항목 끝의 `Cogic` 표기는 제거했다. 상장 발급기관과 이미지는 입력하지 않았다.
- GitHub Contributions에 기존 기여 API의 연도별 합계를 표시했다. 이는 **커밋 수가 아닌 전체 기여 수**다. 조회 실패 시 가상 잔디 그래프나 0 대신 조회 불가 상태를 표시한다.

### Marketplace

- 표시 순서는 Cogic → Git Effects → Readme Maker다. 서버 함수는 세 Publisher Reports 요청을 `Promise.all`로 병렬 실행한다.
- 메인 통계와 상세 차트는 브라우저 내 진행 중인 요청 및 5분 메모리 캐시를 공유하고, 마지막 정상 응답을 `localStorage`에 보관한다. 갱신 실패 시 저장된 데이터가 있으면 오래된 데이터임을 표시한다. 첫 요청 전에 저장된 데이터가 없으면 오류 상태를 표시한다.
- 서버리스 함수 자체에는 영구적인 마지막 정상 데이터 저장소가 없다. CDN의 `s-maxage`/`stale-while-revalidate`와 브라우저 캐시는 별개이므로, 다른 브라우저나 새 서버 인스턴스까지 정상 데이터가 공유된다고 가정하지 않는다.
- 로컬 Vite는 `/api/marketplace-stats`를 운영 사이트로 프록시한다. 따라서 로컬 화면의 실제 통계 확인은 **변경한 로컬 서버리스 함수를 실행한 검증이 아니다**.

### Cogic 상세 시안

- 문제·해결, 간결한 개요 및 성과, Accuracy / Performance / Readability, 제품 경험, 다운로드와 자료 순으로 정리했다. 다른 프로젝트는 기존 상세 구조를 유지한다.
- Hero 이미지 스택, 흰색→검은색 전환, 스크롤 화면 카메라, 영상, 다운로드 차트 및 키보드 조작을 유지했다. 밝은 본문 배경과 콘텐츠 기준 Hero 높이를 Cogic에만 적용했다. 구조도는 키보드로 펼쳐 볼 수 있다.
- Graph Explorer, Architecture Health, Export Inspector 화면 3개를 사용한다. 공식 소개 영상은 상세 페이지에 별도 배치하며, 화면 밖에서는 일시 정지한다. 화면은 현재 README에 연결된 P25 미디어에서 가져왔으나 **촬영 기록은 0.2.0 릴리스 후보 시점**이다. 0.3.0 UI와 완전히 일치하는지는 확인하지 못했다.
- 최신 공개 소스 `8e45a0d85d8947cc3cd20becb81a5851fa716218`의 릴리스와 연구 기록을 대조해 과거 Trace / Scaffold Lab 설명을 현재 Graph Debugger 등으로 수정했다. EXP-02의 71.1%는 특정 환경의 analyzer 측정이며 UI 응답 시간이 아니다. 독립적인 사람 정답 검토와 사용자 연구는 완료되지 않은 것으로 표시했다.
- Peephole은 공개 소스 `092d9398f7f007dd3807e47bea2709b564485277`를 근거로 제한된 풀스택 Canary와 이후 롤백을 명시했다. GraphMind의 Java / Spring Boot API도 공개 백엔드 README 및 컨트롤러를 확인해 Stack에 반영했다. 이것이 전체 프로젝트 콘텐츠 감사 완료를 뜻하지는 않는다.

## 변경 파일

아래 목록은 문서 작성 전 `origin/main...176ac5a` 기준이다. 상세 파일 목록은 `git diff --name-status origin/main...HEAD`로 확인할 수 있다.

- 서버/API: `api/marketplace-stats.js`.
- 페이지와 데이터: `src/components/PortfolioPage.tsx`, `ElementsSection.tsx`, `ProjectCaseStudyPage.tsx`, `ProjectScreenFlowCamera.tsx`, `RecordsSection.tsx`, `src/data/portfolio.ts`, `src/styles.css`.
- 공통 및 통계: `src/components/FloatingMenu.tsx`, `GitHubActivity.tsx`, `GitHubContributionsSection.tsx`, `MarketplaceStatsSection.tsx`, `MarketplaceDownloadChart.tsx`, `src/utils/marketplaceStats.ts`, `vite.config.js`.
- Cogic: 신규 `src/components/CogicEngineering.tsx`, `CogicVideo.tsx`; `public/assets/Cogic/cogic-film.mp4`, `graph-explorer-p25.png`, `architecture-health-p25.png`, `export-inspector-p25.png`. 기존 오래된 미디어 파일은 저장소에 남아 있으나 현재 Cogic 상세 전시 목록에는 사용하지 않는다.
- 검증 자료: `docs/renewal-verification.md`, `docs/review/before/`, `docs/review/after/`, `docs/review/cogic-phase1/`, `docs/review/cogic-light/`, `docs/review/cogic-compact/`. 각 폴더의 캡처는 해당 단계의 결과이며 항상 최종 화면은 아니다. 이 인수인계 문서는 `docs/renewal-handoff.md`다.

## 검증 결과

- 2026-12-27 최종 재실행: `npx tsc --noEmit` 통과, `npm run build` 통과, `git diff --check` 통과. `package.json`에 lint 또는 test 스크립트가 없어 해당 스크립트를 실행했다고 주장할 수 없다.
- Edge / Playwright에서 메인 8개 카드, 메인 Marquee 유지와 Cogic 상세 Marquee 제거를 확인했다. Cogic은 1920×855 및 모바일 390×844에서 가로 넘침이 없었고, 구조도 키보드 펼치기를 확인했다. 이전 단계에서 1920×1080, 1440×900, 850px 및 390px 화면도 점검했다.
- Hero 스택 완료, 갤러리 카메라 이동, 영상 재생 및 화면 밖 일시 정지, 차트 방향키, 메뉴 숨김·복귀를 확인했다. 이는 기능 점검이며 실제 프레임률이나 장시간 성능 보장은 아니다.
- 1920×855의 이전 커밋과 최종 Cogic 비교: 페이지 15,182→9,878px, Hero 섹션 4,453→2,534px, Hero 스택 종료 스크롤 3,815→1,793px, 갤러리 섹션 3,220→2,150px, 갤러리 스크롤 구간 2,365→1,295px. 구체적 측정과 한계는 `docs/review/cogic-compact/verification.md`를 참고한다.
- 이전 Marketplace 검증에서 운영 API 응답 1회가 약 1.10초였고, 120ms 지연의 모의 외부 요청 3개는 병렬 처리 시 약 129ms였다. 서로 다른 조건이므로 운영 전후 성능 비교가 아니다. 저장 데이터가 있는 상태에서 503 응답을 모의해 복구 표시를 확인했다.
- `npm audit --json`은 취약점 4건(critical 1, high 3)을 보고했다. 직접 의존성 `vite`가 critical로 보고됐으며 `nanoid`, `postcss`, `source-map-js`가 high로 보고됐다. 이번 작업에서 업데이트하거나 실제 영향 범위를 조사하지 않았다.

## 미완료 및 다음 세션

1. 사용자가 Cogic 시안을 직접 검토한 뒤 피드백을 반영한다. 승인 전 다른 상세 페이지에 디자인을 전파하지 않는다.
2. 정확한 0.3.0 화면 일치가 필요하면 사용자에게 해당 버전의 이미지·영상 자료를 요청한다. 기존 Cogic Case Study PDF는 재생성하지 않아 최신 페이지와 다를 수 있다.
3. 디자인 방향이 확정되면 Peephole → GraphMind → InfiniteDesk → 기타 순으로 각 저장소의 최신 README, 릴리스 및 미디어를 다시 확인하고 프로젝트별 화면을 최대 4개로 선별한다. 다른 일곱 프로젝트에 대한 전체 미디어 감사와 4개 제한은 아직 적용하지 않았다.
4. 경력·활동·자격·논문 및 나머지 프로젝트의 출처와 링크를 종합 점검한다. Cogic 수상 상장 발급 후 공식 발급기관과 이미지를 확인한다.
5. 변경한 서버리스 Marketplace 함수를 적절한 로컬 또는 검토 환경에서 실제 구성과 실패 조건으로 검증하고, 향후 사용자 승인하에 검토 배포가 가능해지면 운영과 비교 가능한 성능을 측정한다. 브라우저 저장 데이터에 의존하는 현재 복구 범위도 재검토한다.
6. 전체 상세 페이지의 모바일 화면, 키보드 접근성, 브라우저 간 동작과 스크롤 프레임률을 더 확인한다. npm audit 항목의 영향과 안전한 의존성 업데이트를 조사한다. 필요한 lint / test 체계가 없으므로 도입 여부와 범위를 검토한다.

## 환경 메모

직전 세션에서 비교용 임시 체크아웃을 정리하는 과정에서 연결된 `node_modules`가 손상돼 `npm ci`로 잠금 파일 기준 복구했다. 그 뒤 타입 검사와 빌드는 통과했고 로컬 서버를 같은 포트로 다시 시작했다. `C:\Users\tt\AppData\Local\Temp\portfolio-cogic-before`의 남은 임시 파일 정리 명령은 자동 승인 검토에서 정책상 차단돼 남겨 두었다. 이 폴더에 남아 있는 junction이나 연결 대상의 삭제를 추측해서 시도하지 말 것.

## 후속 작업 — Cogic Hero와 Engineering

- 인수인계 문서 커밋 `c4e066c` 이후 Cogic Hero의 텍스트와 미디어 중심을 데스크톱에서 맞추고, 모바일 세로 배치를 유지했다. 기존 스크롤 계산이 크기 변경에도 다시 측정되도록 관련 높이를 갱신했다.
- Engineering에 P14-B Hono 사례 수정, EXP-02 성능, 4단계 Semantic Zoom을 핵심 성과로 표시하고 각 측정 범위·한계 및 원문 링크를 구분했다. 신규 섹션은 추가하지 않았다. Cogic 외 프로젝트에는 적용하지 않았다.
- 변경 전후 화면과 근거, 기능 검증은 `docs/review/cogic-engineering/verification.md`를 참고한다. 디자인은 여전히 사용자 검토 대상이며, 0.3.0 미디어와 기존 PDF의 확인 필요성은 위 미완료 목록과 같다.

## 후속 작업 — Cogic Product Experience

- Cogic의 중복 Screen Flow를 제거하고 소개 영상과 Semantic Zoom, Graph Debugger 실제 시연을 기능 설명과 통합했다. Hero 스택의 스크롤 거리를 줄이고 View stack 위치를 미디어 하단 기준으로 측정한다. 다른 프로젝트와 Engineering, Marketplace 차트는 변경하지 않았다.
- 전후 스크린샷, 페이지 길이, 영상 원본과 버전 확인 한계, 동작 검증은 `docs/review/cogic-product-experience/verification.md`에 기록했다. 현재 시연은 저장소의 2026-12-09 재촬영 자료이며 0.3.0 화면과 완전히 일치하는지는 확인되지 않았다. 정확한 0.3.0 영상이 필요하면 사용자에게 요청한다.
- 사용자 디자인 검토를 기다린다. 다른 프로젝트에 일괄 적용하거나 main에 병합하거나 운영 배포하지 않는다.

## 후속 작업 — Cogic 가독성 마무리

- Cogic 본문의 모든 주요 섹션을 최대 1,320px의 같은 좌측 기준에 맞추고, 소개 영상의 최대 폭과 기능 설명 간격, Engineering 본문 및 근거의 가독성을 조정했다. Hero, 스택, 기능별 시연, Marketplace 차트와 플로팅 내비게이션의 구조는 유지했다.
- 네 화면 크기의 전후 캡처, 정렬 수치, 영상 비율, 키보드 차트 조작 및 검증 조건은 `docs/review/cogic-final-readability/verification.md`를 참고한다. 실제 운영 API를 사용한 차트 회귀 검증은 이번 단계에 포함되지 않았다.
- 0.3.0에서 직접 촬영한 시연 자료와 현재 내용에 맞는 Case Study PDF는 아직 확인되지 않았다. 정확한 최신 자료가 필요하면 사용자에게 요청한다. 사용자 검토 전에 다른 프로젝트에 일괄 적용하거나 main 병합·운영 배포하지 않는다.

## Claude 인수인계 — Cogic 최종 마무리

- **현재 디자인 기준:** Cogic의 Hero 40:60 배치, 검은 제품 프레임·이미지 스택, 스크롤과 명암 전환, 밝은 본문, 1,320px 본문 정렬 및 기능별 Product Experience를 사용자와 조정한 현재 기준으로 유지한다. Screen Flow는 Cogic에서 제거된 상태다. 새 인터랙션이나 다른 프로젝트로의 일괄 적용은 요청되지 않았다.
- **공통 컴포넌트:** `ProjectCaseStudyPage.tsx`는 다른 프로젝트도 사용하므로 Cogic 조건 분기를 보존한다. `FloatingMenu.tsx`, `MarketplaceDownloadChart.tsx`, `ProjectScreenFlowCamera.tsx`, `SiteHeader`와 `src/styles.css`의 공통 규칙도 다른 페이지에 영향을 줄 수 있다. Cogic 전용 콘텐츠는 `CogicEngineering.tsx`, 화면 밖 재생을 중지하는 영상은 `CogicVideo.tsx`에 있다.
- **PDF 교체:** 사용자가 제공한 원본 포트폴리오 2~9쪽을 `public/data/docs/cogic/cogic-case-study.pdf`로 추출했다. 원본의 02/20~09/20 표기와 디자인, Cogic 내부 링크 8개는 유지했다. 첫 쪽의 GraphMind 언급 문장만 삭제하고 뒤 문구를 옮겼다. 옮긴 짧은 문구는 원형 보존을 위해 고해상도 이미지로 삽입되어 텍스트 검색·스크린리더로 읽히지 않는다. 원본 PDF의 수상 표기는 `졸업작품 학술제 우수상`이며 공식 상장 발급기관의 확인을 뜻하지 않는다. 웹의 두 PDF 다운로드 링크를 실제 클릭해 교체 파일과 해시 일치를 확인했다.
- **연구 검증:** 2026-12-27 재확인한 Cogic 공개 `main`은 `8e45a0d85d8947cc3cd20becb81a5851fa716218`, 최신 공개 릴리스는 `v0.3.0`이다. EXP-02 Group B에서 Node 22, 활성 편집 조건의 analyzer 중앙값 772.11→223.02ms와 정규화 해시 비교 4,410건 불일치 0을 근거와 한계와 함께 유지했다. P14 Hono 수정은 제한된 사례의 사후 진단이다. 사용자 제공 PDF의 동료 의견은 비공식 피드백으로 구분하며 독립적인 정답 검토와 정식 사용자 이해도·생산성 연구가 완료되었다고 주장하지 않는다.
- **미디어 상태:** 저장소 README가 사용하는 P25 데모·화면(2026-12-10)과 P23 Semantic Zoom·Graph Debugger 시연(2026-12-09)을 다시 확인했다. 기존 영상과 이미지보다 최신이면서 0.3.0을 직접 촬영했다고 확인되는 자료는 찾지 못했다. 0.3.0 화면과의 완전 일치는 여전히 미확인이며 필요하면 사용자에게 해당 버전 원본 자료를 요청한다. 원본 PDF 내용 역시 공개 연구 기록 전체와 일일이 검증했다는 뜻은 아니다.
- **이번 단계 검증:** 데스크톱 1440×900과 모바일 390×844에서 Engineering 렌더링 및 가로 넘침을 확인했다(`docs/review/cogic-final-engineering-1440.png`, `cogic-final-engineering-390.png`). TypeScript 검사와 빌드 통과. 원본 PDF의 대상 페이지 8장과 PDF 링크 8개를 확인했다. Marketplace 차트는 이번 변경에서 수정하지 않았다.
- **다음 작업:** 사용자가 검토할 때 피드백을 반영한다. 정확한 0.3.0 미디어, 공식 상장 발급기관 및 상장 이미지는 확인 후 반영한다. 다른 프로젝트의 콘텐츠와 미디어 검증 및 실제 변경 서버리스 Marketplace API 검증은 이전 미완료 항목을 참고한다. `main` 병합 및 운영 배포는 하지 않는다.

## Claude 인수인계 — Peephole 상세 개편 (2026-12-28, 미커밋)

- Peephole이 Cogic 개편 레이아웃을 사용한다. 공통 레이아웃 판단은 `ProjectCaseStudyPage.tsx`의 `isRenewal`, 프로젝트별 개요·Key Results·자료 링크는 `projectCaseStudies[slug].renewal`에 있다. Cogic 전용 클래스 이름은 `case-*`로 일반화했다(상세는 `docs/review/peephole-renewal/verification.md`).
- 콘텐츠: Engineering(Architecture / Security / Infrastructure & Reliability)과 간소화한 Release & Verification Status를 `PeepholeEngineering.tsx`에, 구조도를 `PeepholeArchitectureDiagram.tsx`에 둔다. 구현·스토어·운영 상태는 2026-10-18 저장소 기록 기준이며 이후 상태는 확인하지 않았다. 풀스택 시연 자료가 생기면 `PeepholeExperience.tsx`에 추가한다.
- 다음: GraphMind → InfiniteDesk 순으로 같은 방식(`renewal` 데이터 + 전용 Engineering 컴포넌트)을 적용한다. Peephole 케이스 스터디 PDF는 최신 내용과 다를 수 있다. main 병합·운영 배포는 하지 않았다.
- 2차 수정으로 Engineering을 문제·해결·결과 중심으로 정돈하고 구조도를 기본 펼침으로 바꿨다. 사용자 검토 대기 중이며 Case Study PDF 최신화와 풀스택 시연 영상은 보류 상태다. 다음은 GraphMind. main 병합·운영 배포는 하지 않았다.

## Claude 인수인계 — GraphMind 상세 개편 (2026-12-28)

- GraphMind가 Cogic·Peephole과 같은 개편 레이아웃을 사용한다(`isRenewal`). 콘텐츠는 `projectCaseStudies.graphmind.renewal`(개요·Key Results·핵심 기능 3개·자료 링크)과 `GraphMindEngineering.tsx`(Interactive Visualization / AI Integration / Full-stack Architecture), `GraphMindArchitectureDiagram.tsx`, `GraphMindExperience.tsx`에 있다. Summary/Details는 `EngineeringParts.tsx`를 Peephole과 공유한다.
- 근거는 `GraphMind-monorepo` main `fb2e7ea`, README와 소스, Release v0.1.0이다. 기간은 2025.08 - 2026.03으로 고쳤다. AI는 수식을 직접 바꾸지 않고 허용 목록 12개의 분석 동작만 실행하며, 백엔드 저장은 메모리 기반이다. 이 한계를 페이지에 명시했다.
- 시연 영상 3개는 Release v0.1.0 데모에서 잘라낸 것으로 2026-03 이후 UI와의 일치는 확인하지 못했다. 커밋 작성자 계정(`ppsssjj`/`ppsssj`) 확인, 사용하지 않는 큰 GIF 정리, Case Study PDF 갱신은 사용자 확인이나 후순위다. 검증 기록은 `docs/review/graphmind-renewal/verification.md`.
- 다음은 InfiniteDesk. InfiniteDesk 및 다른 프로젝트, main 병합, 운영 배포는 하지 않았다.

## Claude 인수인계 — InfiniteDesk 상세 개편 (2026-12-28)

- GraphMind Problem 문구를 수정했다(커밋 `8c75cea`). 작성자 계정(`ppsssjj`/`ppsssj`) 동일인 여부는 사용자 확인 사항으로 남아 있다. 미사용 GIF 정리, Case Study PDF와 최신 시연 영상 교체는 최종 최적화 단계로 보류한다.
- InfiniteDesk가 개편 레이아웃을 사용한다(`isRenewal`). 콘텐츠는 `projectCaseStudies.infinitedesk.renewal`, `InfiniteDeskEngineering.tsx`(Architecture & Runtime / OS Integration / Reliability & Distribution), `InfiniteDeskArchitectureDiagram.tsx`, `InfiniteDeskExperience.tsx`에 있다.
- 근거는 `InfiniteDesk` main `f4de01a`, 릴리스 v0.1.0 ~ v0.3.0, 직접 재실행한 typecheck와 Vitest 81개다. 기존 포트폴리오의 Windows 10 호환 문구는 삭제했고, 가상 디스플레이 입력은 "두 번째 물리 모니터로 대신한 시험" 범위의 개발자용 실험으로 정정했다.
- 확인 필요: 미디어(2026-08 공개 MP4와 스크린샷)가 v0.2.0 이후 UI와 일치하는지, 클린 PC 설치 검증 기록, Quick Launch·Mirror Control 시연 자료. 검증 기록은 `docs/review/infinitedesk-renewal/verification.md`.
- 남은 프로젝트: 기타 프로젝트(PrismDesign, Traffic Noise, Git Reflow, Git Effects)와 메인 페이지 잔여 작업. 기타 프로젝트 수정, main 병합, 운영 배포는 하지 않았다.

## Claude 인수인계 — 기타 프로젝트 4개와 메인 페이지 점검 (2026-12-28)

- InfiniteDesk 구조도를 본문 안에서 가운데 정렬하고 최대 폭을 880에서 1,040px로 키웠다(커밋 `c6b94f5`). 다른 구조도는 변경하지 않았다.
- PrismDesign, Traffic Noise, Git Reflow, Git Effects가 개편 레이아웃을 사용한다(`isRenewal`은 이제 `caseStudy.renewal` 유무로 결정한다). 프로젝트별 콘텐츠는 `renewal` 데이터와 `PrismDesignSections.tsx`, `TrafficNoiseSections.tsx`, `GitReflowSections.tsx`, `GitEffectsSections.tsx`에 있다. `renewal.nav`로 내비게이션 문구와 Engineering 유무, `compactTitle`로 긴 제목의 Hero 글자 크기를 조정한다. Git Effects는 Problem & Solution 없이 Idea + Demo 구성이고 Marketplace 다운로드 차트를 유지한다.
- 사실 확인에서 고친 것: PrismDesign의 담당 역할과 기간(백엔드는 팀원 담당, README 팀 역할 기준), Git Effects 기간, Git Reflow 기간과 지원 화면, Traffic Noise 논문 공저 관계와 성능 수치 미기재. 자세한 대조표는 `docs/review/other-projects/verification.md`.
- 메인 페이지는 구조와 항목을 다시 구현하지 않고 모바일 Stack 표, Stack Note의 부정확한 서술, Git Reflow 카드 이미지만 고쳤다. 점검 기록은 `docs/review/main-final/verification.md`.
- 사용자 확인 필요: 수상 공식 명칭(BLEP 정식 명칭, 한국데이터사이언스학회 수상명, SCHU 우수상 발급기관·상장), Records 경력·자격 정보의 최신성, 대회·논문 외 팀 프로젝트(PrismDesign) 팀원 표기 동의, GraphMind 작성자 계정 동일인 여부.
- 보류: Case Study PDF 교체(8개 프로젝트 모두 이전 내용 가능), 신규 영상 촬영, 미사용 미디어(대용량 GIF 등) 정리, 상세 페이지 컴포넌트에 남은 구 레이아웃 코드(`!isRenewal` 분기) 제거. main 병합과 운영 배포는 하지 않았다.

## Claude 인수인계 — 최종 점검과 배포 준비 (2026-12-28)

상세 근거와 측정값은 `docs/review/final-qa/verification.md`, 미사용 자산 후보는 `docs/review/unused-assets-candidates.md`에 있다. **main 병합과 운영 배포는 하지 않았고, 사용자 최종 승인 전에는 하지 않는다.**

### 현재 상태

- 브랜치 `feat/portfolio-renewal`, 작업 트리 깨끗함(이 문서 커밋 이후). `origin/main`(6329396)과 충돌 없음, 브랜치가 29개 커밋 앞서며 fast-forward 병합이 가능하다.
- 주요 4개와 기타 4개 상세 페이지, 메인 페이지의 개편이 완료되었다. 이번 라운드: Records 가독성, Git Effects 문구, 카드 역할 문구 통일, 카드 썸네일 GIF → MP4 교체(메인 초기 전송 16.3 MB → 1.5 MB, 프로덕션 빌드 측정), 로고·아바타 축소, 플로팅 메뉴 라벨 잘림 수정.
- 검증: 프로덕션 빌드에서 9개 페이지 × 1920/1440/390px 가로 넘침·콘솔 오류·깨진 미디어 0건, PDF 9개 다운로드 정상, 타입 검사와 빌드 통과.

### 배포 전 반드시 확인할 것

1. 사용자의 최종 검토와 승인. 특히 Records 변경(글자 크기·폭)과 Git Effects 문구.
2. **`api/marketplace-stats.js`의 변경은 로컬에서 실제 실행해 검증하지 못했다.** 로컬 Vite는 운영 API로 프록시한다. 검토용 배포(preview deployment)가 가능해지면 응답 시간, 부분 실패, 캐시 헤더를 실제로 확인한다. 현재는 운영의 이전 함수 응답으로만 확인했다.
3. 수상·자격·경력 정보의 사실 확인(아래 "최종 확인 목록"). 틀린 정보가 공개되지 않도록 배포 전에 확인한다.
4. 이전 문서(`docs/renewal-verification.md`)에 기록된 `npm audit` 취약점 4건(critical 1, high 3, `vite` 포함)의 영향 검토. 업데이트하지 않았다.
5. 실제 기기(iOS Safari, Android Chrome)와 Firefox에서의 확인. 이번 검증은 Edge(Chromium) 에뮬레이션뿐이다.
6. 병합 직전에 `origin/main`을 다시 fetch해 충돌 여부를 재확인한다.

### 배포 이후에 처리해도 되는 것

- Case Study PDF 교체(불일치 목록은 `final-qa/verification.md` 5항). Cogic만 교체되어 있다.
- 신규 시연 영상 촬영, 풀스택 시연 자료(Peephole), 0.3.0 시점 Cogic 영상.
- 미사용 자산 정리(24개, 약 44.7 MB, `public/`은 `dist/`에 그대로 복사됨). 삭제는 사용자 확인 후.
- 상세 페이지 컴포넌트에 남은 구 레이아웃 분기(`!isRenewal`) 코드 제거, 사용하지 않는 구 데이터 필드 정리.
- lint/test 체계 도입, Lighthouse·React Profiler 측정, 실제 기기 프레임률 측정.
- 상세 페이지 코드 분할(`lazy`)은 이득이 작아 보류했다.

### 최종 확인 목록 (임의로 확정하지 않은 항목)

- 수상: BLEP 정식 명칭, "최우수 논문상"의 정확한 수상명과 시상 주체, "우수상"(2026 SCHU AI·SW Festival 연계 학과 우수작품 시상)의 발급기관·상장 이미지.
- Records: 정보처리기사 취득 시점(2026.09), 이노베이션(주) 인턴 기간(2026.04–2026.08), AICS 연구생 등 경력 정보의 최신성(사용자 제공 데이터를 그대로 사용).
- 작성자 계정: GraphMind 모노레포의 `ppsssjj`(25)와 `ppsssj`(3)가 동일인인지, Spring Boot API 구현 범위.
- PrismDesign 팀원 역할 표기 동의, Traffic Noise 대회의 팀 구성과 개인 역할.
- 운영 상태: Peephole의 Chrome Web Store 현재 공개 버전과 운영 서버 상태(2026-10-18 기록 기준), Git Reflow 확장의 스토어 게시 여부.
- 미디어 일치: 모든 미디어가 각 저장소 README·릴리스 시점 자료이며 최신 UI와의 일치는 미확인(Cogic 0.3.0, GraphMind 2026-03 이후, InfiniteDesk v0.2.0 이후 등).

## 배포 기록 (2026-12-28)

사용자의 최종 승인 후 배포했다.

- **병합**: `feat/portfolio-renewal`을 `main`에 fast-forward로 병합(`6329396` → `46b1584`, 34개 커밋)하고 `origin/main`에 push했다. 병합 전 `origin/main`은 브랜치보다 앞선 커밋이 없었다. 병합 직전 타입 검사와 `npm run build`를 다시 통과했다.
- **배포 방식**: 기존 방식 그대로 Vercel Git 연동이다(`main` push → production 자동 배포, 프로젝트 `ppsssj`, 프레임워크 vite). 별도 수동 배포는 하지 않았다.
- **배포 결과**: 배포 `dpl_5MC63jdcHvySmr8uhoeTdGkgkVop`, 커밋 `46b15840674d2c3e3069c51da32c8f1679f94d4a`, 상태 READY, `ppsssj.is-a.dev`·`ppsssj.vercel.app`에 alias 연결(aliasError 없음). 운영 사이트가 새 번들(`index-Bsav4t_E.js`, 로컬 빌드와 동일 해시)을 서빙한다.
- **직전 운영 배포(롤백 후보)**: `dpl_9ZdgB7cv6wVGWmr2pWkfhZTo8SDv`(커밋 `6329396`, 2026-10-12). 문제가 생기면 Vercel에서 이 배포로 롤백할 수 있다.
- **운영 검증(https://ppsssj.is-a.dev, 실제 Edge)**: 메인 + 상세 8개를 1440px·390px로 방문해 18조합 모두 가로 넘침 0, 페이지·콘솔 오류 0, 깨진 이미지·영상 0, 4xx 응답 0. `/api/marketplace-stats` 200(운영 서버리스 함수, 확장 3개, updatedAt 2026-12-27T16:50Z)이며 메인·Cogic·Git Effects 페이지에서 정상 호출됐다. 카드·상세 영상 포함 미디어 17개 200. PDF 9개 모두 200 · `application/pdf` · 파일 크기 일치. 링크 72개(외부 62, 내부 10)를 확인했고 응답하지 않은 3건은 Marketplace 항목 페이지가 파이썬 요청을 404로 거부한 것이며 curl로 재확인하면 모두 200이다.
- **확인하지 못한 것**: 변경한 `api/marketplace-stats.js`의 부분 실패·캐시 헤더 동작은 운영에서 의도적으로 실패시켜 보지 않았다(정상 응답만 확인). 실제 모바일 기기와 Firefox/Safari는 확인하지 못했다.
- **후속(승인된 보류 항목)**: `npm audit` 취약점 4건(강제 업데이트는 하지 않음), Case Study PDF 최신화, 신규 영상 촬영, 미사용 자산 정리. 사실 확인 목록은 위 "최종 확인 목록" 참고.

## 2026-12-28 Case Study 고도화 병합·배포

사용자의 최종 승인 후 병합하고 배포했다. 위 구간별 인수인계(Peephole 미커밋 등)는 당시 기록이며, 현재 상태는 이 절이 기준이다.

### 변경 내용

- **Engineering 개편**: Cogic, Peephole, GraphMind, InfiniteDesk, PrismDesign, Traffic Noise 상세 페이지를 공통 편집 레이아웃(`case-engineering--editorial`, 공통 컴포넌트 `EditorialBlock`·`EngineeringDetails`, 스타일 `.cx-*`)으로 다시 구성했다. 좌측 상단 제목, 본문 16~18px, 표 내부 15~16px, 접이식 상세를 쓴다. 프로젝트별 콘텐츠는 각 `*Engineering.tsx`·`*Sections.tsx`에 있다. Git Reflow는 접이식 글자 크기·색만 맞췄고 Git Effects는 변경하지 않았다.
- **사실 정정**: Peephole 스토어 상태를 "v0.3.0 게시 확인(공개 스토어 페이지 기준 0.3.0, 업데이트 2026-10-19, 2026-12-28 확인)"으로 바꿨다. GraphMind의 "그 점을 지나는 수식" 표현은 근사(최소제곱·보정항) 설명으로 고쳤다. Peephole 기간은 `2026.08 - 2026.11`, Cogic·InfiniteDesk v0.3.0 날짜는 일 단위(2026.12.14, 2026.08.24)로 PDF와 맞췄다.
- **메인 페이지**: 위쪽 4개 카드(Peephole, Cogic, GraphMind, InfiniteDesk)에 한 줄 설명을 노출한다(`#highlights … .card-slide__description`). 아래 4개 카드는 기존대로 숨김이다.
- **자산**: PrismDesign 스크린샷 2개와 Traffic Noise 지도 1개를 WebP로 교체했다(합계 약 2.6 MB → 약 230 KB). 원본 PNG 3개는 남아 있으며 이제 미사용이다. GraphMind 조작 전후 프레임 2장(`direct-before.jpg`, `direct-after.jpg`)은 기존 시연 영상에서 추출했다.
- Case Study PDF 6개는 이전 배포(`d9fb3f0`)에서 최종본으로 교체됐고 이번에는 수정하지 않았다.

### 병합·배포

- `feat/case-study-engineering`을 `main`에 fast-forward 병합했다(`119f268` → `0a892f9`, 10개 커밋). 병합 전 `origin/main`은 브랜치보다 앞선 커밋이 없었고 충돌도 없었다. 병합 전 `tsc --noEmit`과 `vite build`가 통과했다.
- 배포는 기존 Vercel Git 연동(main push → production)이다. 배포 `dpl_Fmxdvoypfn7udnGJAhNxU1P3yJNb`, 커밋 `0a892f943b0601365489a3914da4bf77d4433316`, 상태 READY.
- **직전 운영 배포(롤백 후보)**: `dpl_DyonbL2k5MeRi32jgQQCKmHS1qSv`(커밋 `119f268`, Records 목차 강조 배포).
- 이후 이 문서 갱신 커밋이 push되어 문서만 바뀐 배포가 한 번 더 생긴다(코드 동일).

### 운영 검증 (https://ppsssj.is-a.dev, https://ppsssj.vercel.app)

- 두 주소 모두 새 번들(`index-Bk-tYzR9.js`)을 서빙하는 것을 확인한 뒤, 메인과 상세 8개를 1440px·390px로 방문했다(36조합). 가로 넘침 0, 깨진 이미지 0, 콘솔·페이지 오류 0, 4xx 응답 0.
- 메인: 위쪽 4개 카드 설명이 보이고 아래 4개는 숨김. 영상 3개 재생, `/api/marketplace-stats` 200.
- 상세: 6개 프로젝트의 새 Engineering 영역이 렌더링됨. 영상 재생(Cogic 3, Peephole 1, GraphMind 3, InfiniteDesk 1, PrismDesign 2), Case Study PDF 7개 200·`application/pdf`(Git Effects는 PDF 없음). WebP 자산 200·`image/webp`.
- 코드의 외부 링크 55개는 모두 200이었다(배포 전 확인).

### 후속 수정 사항 (이번 범위 밖)

- **Peephole Case Study PDF 7쪽 각주**: "현재 운영·스토어 게시 상태 미확인"이 남아 있다. 스토어 v0.3.0 게시는 확인했으므로(운영 서버 배포 상태는 여전히 미확인) 다음 PDF 편집본에서 고쳐야 한다. PDF는 이번에 수정하지 않았다.
- 확인하지 못한 것: Peephole 운영 서버의 현재 배포 상태(Release 본문과 릴리스 준비 문서가 서로 다름), Git Reflow 확장의 스토어 게시 여부, 수상 공식 명칭과 증빙, 자기소개서와의 대조(저장소에 자기소개서가 없음), Traffic Noise의 10종 그래프 실험 기록(코드에서 찾지 못해 사용하지 않음).
- 정리 대상: 미사용 PNG(WebP로 교체한 3개 포함)와 기존 미사용 자산 목록(`docs/review/unused-assets-candidates.md`), 개편 이후 남은 `!isRenewal` 구 레이아웃 분기, `npm audit` 취약점 4건(강제 업데이트 안 함).
- 개발 중 Vite 개발 서버가 파일을 연속 교체한 직후 빈 모듈을 캐시해 빈 화면을 보인 적이 있다. 서버 재시작으로 해결되며 코드 문제가 아니다.

