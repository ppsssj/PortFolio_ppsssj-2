# 메인 페이지 최종 점검

기록일: 2026-12-28

이미 완료된 항목은 다시 구현하지 않고 다음만 확인했다.

- 구조: Hero → Projects → Marketplace → Stack → Records → Product Belief → GitHub Contributions → Contact. 주요 4개는 2열, 기타 4개는 가로 한 줄(1440), 모바일은 1열. Technologies & Tools 섹션은 렌더링되지 않는다. 프로젝트 카드 8개의 링크는 모두 `/projects/{slug}`로 열리며 상세 페이지 8개가 모두 렌더링된다.
- Marketplace: Cogic → Git Effects → Readme Maker 순서, 통계 표시 확인(수치는 운영 API 응답이며 로컬 서버리스 함수 검증은 아님).
- GitHub Contributions: 연도별 합계 표시(2,770 all-time, 커밋 수가 아닌 전체 기여 수).
- Stack: React, TypeScript, Node.js / Express, Java / Spring Boot, PostgreSQL, Linux / AWS EC2 순서.

## 수정한 문제

1. 모바일 Stack 표: 네 열이 좁게 눌려 Note가 글자 단위로 줄바꿈되었다. 768px 이하에서 값을 이름 아래로 쌓고 Note를 전체 폭으로 표시했다.
2. Stack의 Node.js 행 Note가 PrismDesign 백엔드(팀원 담당)를 본인 구현처럼 서술했다. "Peephole Preview API, Git Reflow API, GraphMind AI 프록시 구현"으로 바로잡았다.
3. Git Reflow 메인 카드 이미지가 세로로 긴 랜딩 캡처라 카드에서 거의 비어 보였다. 적용된 GitHub Home 화면으로 교체했다.

## 확인되지 않아 기록만 남기는 항목

- 수상의 공식 명칭: "최우수 논문상"(2025 한국데이터사이언스학회 동계 종합학술대회), "장려상"(2025 BLEP 데이터 활용 경진대회, BLEP의 정식 명칭 미확인), "우수상"(2026 SCHU AI·SW Festival 연계 학과 우수작품 시상, 발급기관·상장 이미지 미확인). Records와 상세 페이지는 저장소 README·사용자 제공 문구를 그대로 사용하며 임의로 확정하지 않았다.
- Records의 최신성: 정보처리기사(2026.09) 취득 정보, 이노베이션(주) 경력 기간은 사용자 제공 데이터를 그대로 두었다. 외부 근거로 재확인하지 않았다.
- 모바일 1열 프로젝트 카드 배치와 가독성은 확인했으나 실제 기기·타 브라우저는 확인하지 못했다.
