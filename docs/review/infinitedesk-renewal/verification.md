# InfiniteDesk 상세 페이지 개편 검증

기록일: 2026-12-28 · 브랜치 `feat/portfolio-renewal`

## 근거로 확인한 자료

- 저장소 `ppsssj/InfiniteDesk`(main `f4de01a`, 2026-06-02 생성, 최종 push 2026-08-24, 커밋 52개 모두 `ppsssj`), Release v0.1.0(2026-08-15)·v0.2.0(08-16)·v0.3.0(08-24, 설치 파일 약 90 MB).
- README, RELEASE_NOTES, SECURITY/PRIVACY, `security.ts`, `window-control-client.ts`, `dwm-preview-client.ts`, `dwm-preview-host.ps1`, `recoverable-json-storage.ts`, `useEmbeddedWindowSync.ts`, 패키징·CI 설정, 가상 디스플레이 README와 입력 검증 문서(2026-08-17)를 읽고 커밋 기록과 대조했다.
- 직접 실행: 최신 main을 임시 폴더에 받아 `npm ci --ignore-scripts`(Electron 바이너리 제외), `tsc --noEmit` 통과, `vitest run` 8개 파일 81개 테스트 통과(Windows). 기존 포트폴리오의 "81" 수치와 일치한다. Win32/DWM 동작과 설치 파일은 실행하지 않았다.
- 기존 포트폴리오와의 차이: ① "Windows 10 호환 진행 중" 문구는 저장소 근거가 없어 삭제. ② Virtual Display를 "Windows 11에서 실제 앱 창을 가상 모니터에 렌더링해 입력 전달까지 직접 검증"했다고 쓴 부분은, 저장소 기록상 확인된 것이 두 번째 물리 모니터로 대신한 시험(2026-08-17)이므로 그 범위로 수정했다. 드라이버는 Microsoft IndirectDisplay 샘플 기반이며 공개 설치 파일에 포함되지 않는다. ③ 기획·실험 단계는 Engineering 세부 설명에 "실험 기능"으로만 두었다.
- 담당 역할: 개인 프로젝트로 표기(저장소 기여자 1명).

## 미디어

- 영상 1개(41초, 저장소 README의 공개 MP4 2.7 MB 그대로)와 정지 이미지 3장(Hero, 1장은 Product Experience에도 사용). Quick Launch(v0.2.0)·Mirror Control을 보여 주는 자료는 없어 텍스트로만 설명하고 페이지에 명시했다.
- 확인 필요: 미디어가 v0.2.0 이후 UI와 일치하는지 확인하지 못했다. 영상에는 촬영 PC의 작업 표시줄이 보인다(저장소 README에 이미 공개된 자료). 메인 카드가 사용하는 10 MB GIF와 `logo-concept.png`는 그대로 두었다(최종 최적화 단계).

## 변경

- `isRenewal`에 infinitedesk 추가. 신규 `InfiniteDeskEngineering`(구조·OS 연동·안정성/배포, 문제·해결·결과), `InfiniteDeskArchitectureDiagram`, `InfiniteDeskExperience`. 기존 Screen Flow, 프로세스·UX 섹션, 구조도 데이터는 제거했다.
- GraphMind Problem 문구를 수정했다(별도 커밋).

## 검증

- 높이: 1440 기준 16,639px → 7,665px, 390 기준 8,488px. 가로 넘침 0, 페이지·콘솔 오류 0. `<details>` 3개 키보드 펼침, 영상 재생(readyState 4) 확인.
- 회귀: Cogic 1440·390 요소 위치·크기 차이 0건. Peephole 직전 캡처와 차이 0건. GraphMind는 Problem 문구가 짧아진 만큼(약 28px)만 달라졌다.
- `tsc`, `npm run build` 통과. 이 저장소에는 lint/test 스크립트가 없다.

## 한계

- 성능·안정성 수치를 만들지 않았다. "카메라 이동 중 미리보기 안정화"는 릴리스 노트 기록이며 정량 측정은 없다. PowerShell 상주 전환의 효과도 측정하지 않았다.
- 클린 PC 설치 검증 기록과 코드 서명은 확인하지 못했다. Case Study PDF와 최종 미디어 교체는 보류.
