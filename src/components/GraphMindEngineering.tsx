import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";
import { GraphMindArchitectureDiagram } from "./GraphMindArchitectureDiagram";

const repo = "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/";

const toGraph = [
  { label: "입력 수식", sub: "2D 함수 · 3D 곡선·곡면" },
  { label: "Math.js 파싱", sub: "수식 → 함수" },
  { label: "정의역 샘플링", sub: "좌표 계산" },
  { label: "BufferGeometry", sub: "도형 생성" },
  { label: "R3F 렌더링", sub: "화면 표시" },
];

const toFormula = [
  { label: "점·노드 드래그", sub: "미리보기는 이력에 남기지 않음" },
  { label: "Fit", sub: "편집한 점에서 새 수식 계산" },
  { label: "수식 갱신", sub: "입력 수식과 겹쳐 비교" },
  { label: "그래프 다시 그림", sub: "Undo 1건 기록" },
];

const manipulation = [
  ["2D 함수", "점 이동", "규칙 모드(자유·선형·다항·sin·exp)에 따라 수식을 계산. 다항은 최소제곱 피팅(정규방정식 + 가우스 소거)"],
  ["3D 곡선", "t 위치의 노드 이동", "노드의 이동량을 t 기준 가우시안 가중평균으로 퍼뜨려 x(t)·y(t)·z(t)에 더함"],
  ["3D 곡면", "마커 이동", "기존 z(x, y)에 차수 1–6의 보정 다항식을 더해 마커에 가깝게 근사. 드래그 중 미리보기, 종료 시 최종 1회 Fit"],
];

const aiFlow = [
  { label: "자연어 요청", sub: "“최댓값 표시해줘”", who: "ai" },
  { label: "그래프 문맥 전달", sub: "탭 종류 · 수식 · 범위", who: "ai" },
  { label: "JSON 명령 반환", sub: "action · target · args", who: "ai" },
  { label: "허용 동작 확인", sub: "목록 밖이면 버림 · 인자 보정", who: "app" },
  { label: "수치 계산·실행", sub: "마커 · 단면 · 등고선 · 접선", who: "app" },
];

const actions = [
  ["2D 함수", "최대·최소·근 마커, 입력식과 피팅식의 교점 마커, 마커 지우기"],
  ["3D 곡선", "축을 지정한 최대·최소, 근·교점 마커, 가장 가까운 점, t 단면, 접선(수치 미분)"],
  ["3D 곡면", "최대·최소·근 마커, z 등고선, x·y 단면, 가장 가까운 점"],
];

const apis = [
  ["인증", "POST /api/v1/auth/register · login · logout", "BCrypt로 비밀번호 해시, 로그인 시 토큰 발급"],
  ["현재 사용자", "GET /api/v1/me", "토큰에서 확인한 사용자 정보"],
  ["Vault", "/api/v1/vault/items", "목록(summary·full) · 단건 · 생성·수정 · 메타·내용 PATCH · 삭제"],
  ["Studio", "/api/v1/studio/projects", "프로젝트 목록 · 생성 · 조회 · 수정 · 스냅샷"],
  ["이력", "/api/v1/history · /api/v1/ai/history", "작업 이력과 AI 기록 조회·저장"],
];

const authFlow = [
  { label: "로그인", sub: "BCrypt로 검증" },
  { label: "토큰 발급", sub: "UUID, 메모리에 보관" },
  { label: "Bearer 헤더 요청", sub: "Authorization" },
  { label: "AuthFilter", sub: "사용자 식별 후 컨트롤러로" },
];

const vaultFlow = [
  { label: "Studio에서 저장", sub: "type + 타입별 JSON content" },
  { label: "목록 조회", sub: "summary만 반환" },
  { label: "항목 선택", sub: "복원용 전체 조회" },
  { label: "Studio 복원", sub: "곡선·곡면·배열 payload 보존" },
];

function Flow({ steps, tone = "light", label, terse = false }: { steps: { label: string; sub: string }[]; tone?: "light" | "dark"; label: string; terse?: boolean }) {
  return (
    <div className="cx-flowrow">
      <span className="cx-flowrow__tag">{label}</span>
      <ol className={`cx-flow cx-flow--${tone}${terse ? " cx-flow--terse" : ""}`}>
        {steps.map((step) => (
          <li key={step.label}><strong>{step.label}</strong><small>{step.sub}</small></li>
        ))}
      </ol>
    </div>
  );
}

export function GraphMindEngineering() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>수식과 시각적 조작을 연결하는 설계</h2>
          <p className="case-section-description">시각화, AI 연동, 풀스택 구조에서 부딪힌 문제와 해결, 현재 구현의 한계를 함께 기록했습니다.</p>
        </div>

        {/* ── Interactive Visualization ────────────── */}
        <Block id="visualization" label="01 / Interactive Visualization" title="수식을 고쳐야만 바뀌던 그래프를 직접 조작하게 했다" lead="수식으로 그래프를 그리는 데서 끝나지 않고, 그래프에서 발견한 변화를 직접 조작해 다시 수식에 반영하도록 설계했습니다.">
          <div className="cx-flowrows">
            <Flow label="수식 → 그래프" steps={toGraph} terse />
            <Flow label="그래프 → 수식" steps={toFormula} tone="dark" />
          </div>

          <figure className="cx-beforeafter">
            <div className="cx-beforeafter__pair">
              <div>
                <img src="/assets/GraphMind/direct-before.jpg" width={1000} height={811} loading="lazy" alt="3D 곡면 위 노드를 끌어 옮기는 중인 GraphMind Studio 화면. 수식은 cos(y)" />
                <p><b>조작 중</b>노드를 끌어 옮깁니다. 수식은 아직 <code>cos(y)</code>입니다.</p>
              </div>
              <div>
                <img src="/assets/GraphMind/direct-after.jpg" width={1000} height={811} loading="lazy" alt="Fit 이후 수식이 cos(y)에 보정항이 더해진 형태로 바뀐 GraphMind Studio 화면" />
                <p><b>Fit 이후</b>수식이 <code>(cos(y)) + (보정 다항식)</code> 형태로 갱신됩니다.</p>
              </div>
            </div>
            <figcaption>실제 시연 영상(Product Experience의 “그래프 직접 조작”)에서 1초 간격으로 추출한 프레임입니다.</figcaption>
          </figure>

          <div className="cx-sub">
            <h4>대상별 직접 조작과 수식 갱신 방식</h4>
            <div className="cx-table cx-table--manip" role="table" aria-label="2D 함수, 3D 곡선, 3D 곡면의 직접 조작 방식">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">대상</span><span role="columnheader">조작</span><span role="columnheader">수식 갱신 방식</span>
              </div>
              {manipulation.map(([target, op, how]) => (
                <div className="cx-table__row" role="row" key={target}>
                  <span role="cell">{target}</span><span role="cell">{op}</span><span role="cell">{how}</span>
                </div>
              ))}
            </div>
            <p className="cx-note">편집한 점에서 <strong>새 수식을 근사</strong>하는 방식입니다. 모든 수식을 역으로 계산하지는 않으며, 곡선과 곡면은 기존 수식에 보정항을 더한 형태가 됩니다. Undo/Redo는 탭마다 이력을 두고 한 번의 드래그를 하나의 변경으로 기록합니다.</p>
          </div>

          <Details
            summary="구현 범위와 한계"
            sources={[
              { label: "다항식 피팅", href: `${repo}frontend/src/utils/polynomial.js` },
              { label: "Studio 유틸", href: `${repo}frontend/src/pages/studio/studioUtils.js` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>2D 다항 피팅은 작은 규모를 가정한 구현이며, 높은 차수의 수치 안정성과 렌더링 성능은 검증하지 않았습니다.</li>
              <li>3D 곡면 Fit은 보정 다항식에 릿지 정규화(λ=1e-4)와 격자 앵커를 두어 원래 형태에서 크게 벗어나지 않도록 했습니다. 마커를 정확히 지나지 않을 수 있습니다.</li>
              <li>카메라 손 제스처(MediaPipe Hand Landmarker) 입력을 옵션으로 구현했지만 시연 자료는 없습니다.</li>
              <li>상태와 로직이 Studio 페이지 한 파일(약 3,300줄)에 집중돼 있어 분리 정리가 남아 있습니다.</li>
            </ul>
          </Details>
        </Block>

        {/* ── AI Integration ───────────────────────── */}
        <Block id="ai" label="02 / AI Integration" title="자연어 요청을 허용된 그래프 동작으로 연결했다" lead="AI에게 수치 계산을 맡기지 않고 사용자의 의도를 해석하게 했습니다. 처음에는 좌표를 모두 넘기려 했지만 3D 데이터가 크고 응답을 그대로 적용하기 어려워, 현재 수식·범위·그래프 종류만 문맥으로 전달하는 방식으로 바꿨습니다.">
          <div className="cx-lanes" role="group" aria-label="자연어 요청이 그래프에 반영되는 처리 흐름">
            <p className="cx-lanes__label is-ai">LLM · 의도 해석</p>
            <p className="cx-lanes__label is-app">앱 · 검증과 계산</p>
            <ol className="cx-lanes__steps">
              {aiFlow.map((step) => (
                <li className={`is-${step.who}`} key={step.label}><em className="cx-lanes__tag">{step.who === "ai" ? "LLM" : "앱"}</em><strong>{step.label}</strong><small>{step.sub}</small></li>
              ))}
            </ol>
          </div>

          <div className="cx-aisplit">
            <div className="cx-sub">
              <h4>응답 예시 <small>LLM이 반환하는 JSON</small></h4>
              <pre className="cx-code" aria-label="JSON 명령 응답 예시">{`{
  "action": "mark_max",
  "target": "typed",
  "args": {},
  "message": "최댓값 표시"
}`}</pre>
              <p className="cx-note">허용 목록에 없는 동작은 실행하지 않고, 동작 이름만 검증한 뒤 인자는 기본값으로 보정합니다.</p>
            </div>
            <div className="cx-sub">
              <h4>그래프 종류별 허용 동작 <small>11개 동작과 none</small></h4>
              <div className="cx-table cx-table--guards" role="table" aria-label="그래프 종류별 허용 동작">
                {actions.map(([kind, text]) => (
                  <div className="cx-table__row" role="row" key={kind}><span role="cell">{kind}</span><span role="cell">{text}</span></div>
                ))}
              </div>
            </div>
          </div>

          <p className="cx-foot">허용 목록에는 수식을 바꾸는 동작이 없어 AI가 수식을 직접 편집하지 않습니다. 로컬 Node.js 프록시가 서버 환경변수의 키로 LLM API를 호출하며 배포 구성은 없습니다. AI의 정확도와 응답 지연 시간은 측정하지 않았습니다.</p>

          <Details
            summary="인자와 기본값"
            sources={[
              { label: "AI Panel 소스", href: `${repo}frontend/src/components/ai/AIPanel.jsx` },
              { label: "AI 프록시", href: `${repo}frontend/ai-proxy-server.js` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>탐색 샘플 수 기본값: 2D 2,500 · 3D 곡선 800 · 3D 곡면 80×80, 근·교점은 최대 12개, 허용 오차 1e-6</li>
              <li>축은 언급이 없으면 z, 기준점은 지정이 없으면 원점, 등고선 높이는 0으로 보정</li>
              <li>의도가 불분명하면 none을 반환해 되묻고, 설명·수식 정리·질문 탭은 일반 응답을 보여 주는 용도입니다. 기록은 브라우저와 History API에 저장합니다.</li>
            </ul>
          </Details>
        </Block>

        {/* ── Full-stack Architecture ──────────────── */}
        <Block id="architecture" label="03 / Full-stack Architecture" title="그래프 편집 환경을 Java 기반 백엔드와 연결했다" lead="편집한 그래프를 저장하고 이어서 작업할 수 있도록 Java 17·Spring Boot REST API를 설계하고 구현했습니다. 서로 다른 수학 리소스를 하나의 API로 관리하고 Studio에서 복원합니다.">
          <ol className="cx-levels cx-levels--stack cx-levels--wide" aria-label="기술 구성">
            <li><span>Frontend</span><strong>React 19 · JavaScript</strong></li>
            <li><span>Visualization</span><strong>Three.js · Math.js</strong></li>
            <li><span>Backend</span><strong>Java 17 · Spring Boot 4.0.1</strong></li>
            <li><span>Repository</span><strong>모노레포 · frontend / backend</strong></li>
          </ol>

          <GraphMindArchitectureDiagram />

          <div className="cx-flowrows">
            <Flow label="인증" steps={authFlow} tone="dark" />
            <Flow label="저장·복원" steps={vaultFlow} />
          </div>

          <p className="cx-note cx-note--solo">Vault 리소스는 type과 타입별 JSON content로 2D 수식·곡선·곡면·배열을 구분합니다. 목록용 요약과 복원용 전체 조회를 나누고, 메타데이터와 내용은 개별 PATCH로 수정해 사용자별로 분리해 관리합니다.</p>

          <div className="cx-limits">
            <h4>현재 구현의 한계</h4>
            <p>대부분 메모리 저장소를 사용해 <strong>서버를 재시작하면 데이터가 사라집니다.</strong> AI 기록만 JSON 파일에 저장합니다. 토큰은 UUID를 메모리에 보관하며 <strong>만료와 갱신이 없습니다.</strong> DB 영속화와 JWT·권한 정책 고도화는 향후 과제입니다.</p>
          </div>

          <Details summary="REST API 구성" sources={[{ label: "VaultController", href: `${repo}backend/src/main/java/com/graphmind/backend/api/VaultController.java` }]}>
            <div className="cx-table cx-table--api" role="table" aria-label="REST API 구성">
              {apis.map(([name, path, role]) => (
                <div className="cx-table__row" role="row" key={name}><span role="cell">{name}</span><span role="cell"><code>{path}</code></span><span role="cell">{role}</span></div>
              ))}
            </div>
          </Details>

          <Details
            summary="테스트 범위"
            sources={[
              { label: "백엔드 README", href: `${repo}backend/README.md` },
              { label: "통합 테스트", href: `${repo}backend/src/test/java/com/graphmind/backend/api/VaultFlowIntegrationTest.java` },
              { label: "AuthFilter", href: `${repo}backend/src/main/java/com/graphmind/backend/config/AuthFilter.java` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>통합 테스트 2건을 작성했습니다. Vault API가 인증 없이는 거부되는지, Vault 저장에서 복원까지 Studio payload가 보존되는지를 확인합니다.</li>
              <li>이번 정리에서 테스트를 다시 실행하지는 않았습니다.</li>
            </ul>
          </Details>
        </Block>
      </div>
    </section>
  );
}
