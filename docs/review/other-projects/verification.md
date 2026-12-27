# 기타 프로젝트 4개 상세 페이지 검증

기록일: 2026-12-28 · 브랜치 `feat/portfolio-renewal`

## 근거와 기존 내용과의 차이

| 프로젝트 | 확인한 근거 | 기존 포트폴리오에서 바로잡은 내용 |
| --- | --- | --- |
| PrismDesign | 저장소(`f07ff9e`), README의 Team & Roles, 프리뷰 런타임·Hands CHOP 소스, 배포 문서, 라이브 사이트(200) | 기존 역할 "runtime/evaluator design, Express integration"은 README 팀 역할과 달랐다. README 기준 본인은 기획·UI/UX·프런트엔드, 팀원(`shindonghwagit`)이 Express 백엔드와 API를 담당한다. 기간을 2026.02에서 2026.03 - 2026.08로 수정(첫 커밋 2026-03-02, 배포 준비 커밋 2026-08-27). 런타임은 dirty-flag 증분 평가가 아니라 재귀 평가 + 프레임별 캐시이므로 그렇게 서술했다. |
| Traffic Noise | 저장소(`e793081`, 커밋 8개 모두 본인), README, 논문(2025 한국데이터사이언스학회 동계 종합학술대회 논문집, 박성진·송유정) 본문 | 기간을 2025.11 - 2026.02로 수정. 논문은 2인 공저(제1저자)이며 저장소 기여자는 1명이다. 논문 본문에서 정확도 수치를 확인하지 못해 싣지 않았다. 스택에 Leaflet·Recharts 추가(package.json 기준). |
| Git Reflow | 저장소(`d0f0a5c`, 커밋 65개 모두 본인), README, 확장 content script, 백엔드 README | 기간을 2026.06에서 2026.04 - 2026.06으로 수정. Home뿐 아니라 저장소 README·프로필 화면도 지원한다(확장 README는 Home 중심으로 오래됨). Chrome Web Store 게시는 확인되지 않아 "로컬에서 불러와 사용"으로 표기. |
| Git Effects | 저장소(`45cad92`), README 릴리스 로그(v0.0.1 2026-02-23 ~ v0.0.9 2026-06-16), 캐릭터 모델 폴더 | 기간을 2025.01에서 2026.02 - 2026.06으로 수정. 사용자 요청에 따라 Problem & Solution과 Engineering 없이 "작은 즐거움" 중심의 Idea + Demo로 구성했다. |

## 미디어

- PrismDesign: README GIF 2개를 MP4(각 약 0.3 MB)로 변환하며 브라우저 상단 탭 영역(다른 탭 제목)을 잘라냈다. 정지 이미지 1장 추가 사용.
- Traffic Noise: 기존 지도 UI 화면, 논문의 파이프라인 그림, 자동차 특성 중요도 그래프.
- Git Reflow: 에디터, 적용된 GitHub Home, Template Network 스크린샷.
- Git Effects: README의 Commit·Push GIF 2개(애니메이션 그대로)와 캐릭터 선택 화면.
- 확인 필요: 모든 자료가 각 저장소 README 시점의 것이며 최신 버전과 일치하는지는 확인하지 못했다. 사용하지 않게 된 큰 GIF는 정리하지 않았다(보류).

## 검증

- 페이지 높이(1440): PrismDesign 6,695px, Traffic Noise 6,241px, Git Reflow 7,327px, Git Effects 6,363px.
- 8개 프로젝트 + 메인을 1440·390에서 방문해 가로 넘침 0, 페이지·콘솔 오류 0, 깨진 이미지·영상 0을 확인했다.
- 외부 링크 62개 모두 HTTP 2xx, 내부 파일 링크 25개 모두 존재.
- Cogic·Peephole·GraphMind는 직전 캡처와 요소 위치·크기 차이 0건(InfiniteDesk는 구조도만 변경).
- `tsc`, `npm run build` 통과.
