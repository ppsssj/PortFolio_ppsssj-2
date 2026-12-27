# Peephole 상세 페이지 개편 검증

기록일: 2026-12-28 · 브랜치 `feat/portfolio-renewal` (미커밋 작업 트리)

## 변경 요약

- 개편 레이아웃(Hero 스택, 밝은 본문, 1,320px 정렬, 플로팅 내비게이션)을 `isRenewal`(Cogic·Peephole)로 공통화했다. 콘텐츠 분기는 `slug`와 `caseStudy.renewal` 데이터로 분리했다.
- Cogic 전용 이름을 일반화했다: `.project-case-page--cogic` → `--renewal`, `.cogic-*` → `.case-*`, `--cogic-*` 변수 → `--case-*`, `#cogic-film` → `#experience`, `CogicVideo` → `ProjectVideo`(src·poster·label 필수).
- Peephole 전용 콘텐츠: `PeepholeEngineering.tsx`, `PeepholeExperience.tsx`, `projectCaseStudies.peephole.renewal`.
- 삭제한 수치: v0.1.0 Release, portable CI 585, gVisor 15/15(출처 미확인). 교체: v0.3.0, 3,165 passed / 150 skipped(환경 독립), 12/12·306 host checks(실제 호스트).

## Cogic 회귀 비교 (before = 작업 전 HEAD 600a7d7)

- 1440×900, 390×844 모두 페이지 높이 동일(7,959 / 7,055px), 클래스·id가 있는 98개 요소의 위치·크기 차이 0건(이름 변경은 정규화 후 비교).
- 스크린샷 픽셀 비교: 차이는 영상 프레임(재생 시점)과 Hero 스택 애니메이션 시점에서만 발생했다. 같은 코드를 두 번 캡처해도 같은 영역이 달라진다.
- 영상 재생·화면 밖 일시정지, 다운로드 차트 키보드 조작은 이번에 다시 실행하지 않았다(코드 변경 없음).

## Peephole 결과

- 높이 12,200 → 6,109px(1440 기준), 모바일 390 기준 8,134px. 가로 넘침 0, 콘솔 오류 0.
- 내비게이션 앵커 4개, 구조도 `<details>` 키보드(Enter) 펼침 확인.
- `npx tsc --noEmit`, `npm run build` 통과. lint/test 스크립트는 없다.

## 한계

- 풀스택 시연 자료는 없다. 정적 프리뷰 GIF만 사용하고 풀스택은 흐름 텍스트로 설명한다.
- Chrome Web Store의 현재 공개 버전과 운영 서버의 현재 상태는 확인하지 못했다. 2026-10-18 저장소 기록을 기준으로 표기했다.
- `public/data/docs/Peephole/peephole-case-study.pdf`는 이번에 교체하지 않았다. 이전 버전 내용이 남아 있을 수 있다.
- 다른 프로젝트(GraphMind·InfiniteDesk·Git Reflow)는 변경하지 않았고 렌더링 오류·가로 넘침이 없음만 확인했다(작업 전 레이아웃 대조는 하지 않았다).

## 2차 수정 (Engineering 정돈, 2026-12-28)

- Engineering을 Architecture(전체 폭) → Security / Infrastructure & Reliability(2열) 순으로 재구성하고 각 항목을 문제·해결·결과로 줄였다. 제한값, 커밋 번호, 테스트 환경은 `<details>`와 저장소 문서 링크로 옮겼다.
- 구조도를 `PeepholeArchitectureDiagram.tsx`로 새로 만들어 기본 펼침으로 Architecture 바로 아래에 배치했다. 화살표는 저장소 README의 구조도(확장⇄API, API⇄DB, DB⇄Worker lease·상태, API→Worker·Backend 오케스트레이션, Worker→Artifact, Artifact→Backend `/api`, Artifact→Side Panel, Backend⇢임시 DB)를 따랐고 번호별 설명을 아래에 붙였다.
- Release & Verification Status는 4행으로 줄이고 세부 조건은 릴리스·Canary 기록으로 연결했다.
- Cogic 회귀: 1440·390 모두 높이 동일, 98개 요소 위치·크기 차이 0건. 이전 단계의 `GridArchitectureDiagram` 변경은 되돌렸다.
- Peephole 높이 1440 기준 6,795px, 모바일 7,943px. 가로 넘침 0, 페이지 오류 0, `<details>` 3개 키보드 펼침 확인. `tsc`·`build` 통과.
- 한계: 구조도는 README 기준이며 현재 코드 전체를 다시 추적하지는 않았다. 모바일에서는 구조도를 좌우 스크롤로 본다.
