# GraphMind 상세 페이지 개편 검증

기록일: 2026-12-28 · 브랜치 `feat/portfolio-renewal`

## 근거로 확인한 자료

- 저장소: `ppsssj/GraphMind-monorepo`(main `fb2e7ea`, 최종 push 2026-03-11, 프런트엔드 + Spring Boot 백엔드)와 이전 프런트엔드 저장소 `ppsssj/GraphMind`(첫 커밋 2025-08-27). 프로젝트 기간을 `2025.08 - 2026.03`으로 수정했다(기존 2025.08 - 2025.12).
- README, 백엔드 README, `AIPanel.jsx`, `ai-proxy-server.js`, `Studio.jsx`, `polynomial.js`, `AuthFilter`, `InMemoryStore`, `VaultItem`, `VaultFlowIntegrationTest`, Release v0.1.0(2026-01-14, 데모 영상 MP4 56 MB)를 읽고 대조했다.
- 구현된 것: 2D 함수·3D 곡선·곡면·3차원 배열 편집, 점·노드 드래그와 다항식 피팅/Fit, Undo/Redo, OBJ 내보내기, Vault 태그 그래프, AI Panel(설명·수식 도우미·질문·그래프 조작·History), 허용 목록 12개 동작, Node.js AI 프록시, Spring Boot 인증·Vault·Studio·History API.
- 기존 포트폴리오에서 바로잡은 내용: AI 허용 명령이 4개로 적혀 있었으나 실제는 12개이며 검증은 동작 이름만 확인한다(인자 검증 아님). Vault의 공개·비공개 설정은 코드에 없어 삭제했다. 저장소가 메모리 기반인 점과 토큰 만료 부재를 명시했다.
- AI는 수식을 직접 수정하지 않고 마커·단면·등고선·접선 등 분석 동작만 실행한다. 페이지에서 "AI 그래프 편집" 대신 "AI 그래프 조작"으로 표기하고 이를 명시했다.

## 미디어

- 시연 영상 3개(수식 연동 8초, 직접 조작 20초, AI 조작 26초)는 Release v0.1.0 데모 영상을 브라우저 상단 UI를 잘라내고(다른 탭·계정 정보 제외) 1440px로 재인코딩했다(각 약 0.2~0.5 MB, 음성 제거). Vault는 기존 정지 이미지를 사용한다. Hero는 기존 정지 이미지 3장이다.
- 확인 필요: 영상은 2026-01-14 시점이며 이후(2026-03) 커밋의 UI와 일치하는지는 확인하지 못했다(페이지에 명시). 이전에 쓰던 GIF 2종(최대 15 MB)은 더 이상 사용하지 않지만 저장소에 남아 있다.

## 변경

- `isRenewal`에 graphmind 추가, `renewal.solutionPoints`(핵심 기능 3개) 지원. 신규 `GraphMindEngineering`, `GraphMindArchitectureDiagram`, `GraphMindExperience`. Summary/Details를 `EngineeringParts.tsx`로 추출해 Peephole과 공유했다.
- 기존 GraphMind용 Screen Flow, 프로세스·UX 섹션, 구조도 데이터는 제거했다.

## 검증

- 높이: 1440 기준 14,983px → 8,325px, 390 기준 8,512px. 가로 넘침 0, 페이지·콘솔 오류 0.
- `<details>` 3개 키보드 펼침, 영상 3개 재생(readyState 4), 앵커 4개 확인. 모바일 구조도는 좌우 스크롤.
- Cogic 회귀: 1440·390에서 98개 요소 위치·크기 차이 0건. Peephole: 이전 캡처와 비교해 Status 하단 문구 레이아웃(이전 단계의 의도된 변경)만 다르고 나머지는 동일.
- `tsc`, `npm run build` 통과. lint/test 스크립트는 없다.

## 한계

- 백엔드 테스트(`VaultFlowIntegrationTest` 등)와 프런트엔드 테스트는 실행하지 않았다. 페이지에도 "작성했다"고만 적었다.
- 성능, AI 응답 정확도, 사용자 효과는 측정하지 않았고 수치를 만들지 않았다.
- 모노레포 커밋 작성자 계정이 `ppsssjj`(25)와 `ppsssj`(3)로 나뉘어 있다. 역할 서술은 기존 포트폴리오 기재와 코드 내용에 근거했다. 계정 동일 여부는 사용자 확인이 필요하다.
- Case Study PDF는 갱신하지 않았다(보류).

## 후속 수정 (2026-12-28)

- Problem 문구에서 기존 수학 도구에 대한 포괄적 단정을 제거했다. 그래프에서 발견한 변화를 수식에 반영하는 번거로움과 GraphMind의 기획 의도(수학적 표현과 시각적 조작의 연결)만 서술한다. 다른 제품의 한계나 개인 경험은 적지 않았다.
- 시연 영상과 Engineering은 변경하지 않았다. `tsc` 통과.
- 확인 사항으로 남김: 커밋 작성자 계정 `ppsssjj`/`ppsssj`의 동일인 여부. 보류: 미사용 GIF 정리, Case Study PDF·최신 시연 영상 교체(최종 최적화 단계).
