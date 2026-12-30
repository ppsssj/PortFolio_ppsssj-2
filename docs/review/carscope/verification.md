# CarScope(차보담) 상세 페이지 점검

기록일: 2026-12-30 · 기준 main `7821a57` · CarScope 기준 `c02860f`

## 사용한 이미지

`ppsssj/CarScope`의 `docs/visuals` 이미지 50장을 모두 보고 25장을 골랐다. 파일 이름만 바꿔 복사했고 다시 그리거나 보정하지 않았다.

| 구분 | 파일 | 원본 폴더 | 화면의 성격 |
| --- | --- | --- | --- |
| 제출용 앱 | vehicle-home, hood-parts, battery-pack | readme | Release APK, 에뮬레이터 |
| 시연용 앱 | mobile-flow, result-received, summary | readme | Debug 앱, 에뮬레이터와 실제 휴대폰 |
| 브라우저 | hood-highlight, washer-detail | p3-a4 | 로컬 Chrome |
| 브라우저 | tire-inspection, charge-port, wiper-selection, headlight-selection | readme | 로컬 Chrome. 뒤의 3장은 차량 상태가 모의 데이터 |
| 초기 모바일 | mobile-assistance | readme | 합성 카메라 영상 |
| 모델 변환 | model-exterior, model-door-selected, model-shell-hidden | p2-a6 | 검증 도구. 앱 화면이 아님 |
| 직접 만든 차체 | body-*, doors-open-glb, hood-*, fender-* | p2-a3-1, -1-1, -1-2 | 앱에서 쓰는 차량이 아님 |

- 제외: QR이 보이는 `p3-a4/flow-4-qr-handoff`, 같은 장면이 겹치는 이미지, 차체의 정면·측면·후면·상면.
- 시연 영상은 사용자가 제공한 원본(SHA-256 `f9419026…5fca32`, CarScope 이미지 기록의 원본과 같음)을 1080p 그대로 재인코딩했다. 길이 111초를 유지했다. 카메라 앱에 보이던 최근 사진(39.2~42.7초)은 검게 가렸다. QR 구간은 원본에서 이미 흐리게 처리돼 있고, 주소창에는 도메인만 보이는 것을 1초 간격으로 확인했다.
- 3D 모델 파일은 싣지 않았다. 모델 저작자와 라이선스는 갤러리 아래와 모델 변환 화면의 설명에 표시했다.

## 주장과 근거

| 페이지의 내용 | 근거 |
| --- | --- |
| 점검 항목 17개 | CarScope README, 모바일 점검 정의(`inspection-tasks.mjs`, `extra-tasks.mjs`)의 합계 |
| 브라우저 시나리오 23 / 23 | 2026-12-30 `test/react-browser.mjs` 로컬 실행. 모의 카메라·AI |
| 점검 규칙과 전송 모듈 유지 | React 전환(#127) 전후로 해당 6개 파일의 차이 없음 |
| 메시 44, 삼각형 37,350, 재질 30 | `docs/visuals/p2-a6/ioniq5-conversion.json` |
| 펜더 삼각형 688 → 2,312 | `docs/visuals/p2-a3-1-2/README.md` |
| 보닛 회전축 검사 | `docs/p3-a1-hood-hinge-feasibility.md` |
| 워셔액 1건 왕복 | CarScope README의 검증 표. 이번에 다시 실행하지 않음 |

## 회귀 확인

로컬 빌드를 Linux의 Chrome으로 열어 수정 전후를 비교했다.

- 메인과 상세 페이지를 1920, 1440, 390px에서 57회 방문. 가로 넘침, 깨진 이미지, 페이지 오류, 끊긴 내부 링크 0건.
- 기존 상세 8개는 본문 글과 페이지 높이가 수정 전과 같다. 이 비교 뒤 Peephole의 상태 표 2행만 바꿨다.
- 메인의 큰 카드 4개는 순서와 크기가 같다. 작은 카드는 4개에서 5개가 되어 폭이 319px에서 251px로 줄었다(1440px). 1025~1279px에서는 5열이면 카드가 220px보다 좁아져 3장과 2장의 두 줄로 나눴고, 1024px 이하는 기존처럼 한 열이다. 320~1920px의 12개 폭에서 글자 잘림과 가로 넘침이 없었다.
- 갤러리 화면 16장을 1440px과 390px에서 모두 열었고, 분류는 방향키로 이동된다.

## 확인하지 못한 것

- Safari, Firefox, 실제 휴대폰, 스크린리더.
- Marketplace 통계와 GitHub 기여 그래프. 이 환경에서 외부 요청이 막혀 수정 전후 모두 불러오지 못했다.
