const W = 900;
const H = 380;
const NODE_H = 88;
const COL = { client: 20, api: 340, store: 650 };
const NODE_W = 230;
const ROW = { top: 40, bottom: 250 };

function Node({ x, y, title, sub }: { x: number; y: number; title: string; sub: string }) {
  return (
    <g>
      <rect className="arch-diagram__container case-arch__node" x={x} y={y} width={NODE_W} height={NODE_H} rx={14} />
      <text className="case-arch__title" x={x + NODE_W / 2} y={y + 38} textAnchor="middle">{title}</text>
      <text className="case-arch__sub" x={x + NODE_W / 2} y={y + 61} textAnchor="middle">{sub}</text>
    </g>
  );
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle className="case-arch__badge" cx={x} cy={y} r={11} />
      <text className="case-arch__badge-text" x={x} y={y + 4} textAnchor="middle">{n}</text>
    </g>
  );
}

const steps = [
  "클라이언트가 Bearer 토큰으로 인증·Vault·Studio·History API를 호출합니다. AI 기록도 History API에 저장합니다.",
  "AuthFilter가 토큰을 확인하고, 컨트롤러와 서비스가 사용자별 리소스를 메모리 저장소에서 처리합니다.",
  "AI Panel이 현재 그래프 문맥과 요청을 Node.js 프록시로 보내고, 응답의 JSON 명령 중 허용 목록을 통과한 동작만 실행합니다.",
  "프록시는 서버 환경변수의 키로 LLM을 호출하고 응답을 그대로 전달합니다.",
];

export function GraphMindArchitectureDiagram() {
  const clientY = (ROW.top + ROW.bottom) / 2;
  const topMid = ROW.top + NODE_H / 2;
  const botMid = ROW.bottom + NODE_H / 2;
  const trunkX = COL.client + NODE_W + 40;
  return (
    <figure className="case-arch case-arch--compact">
      <div className="arch-diagram arch-diagram--wide case-arch__scroll" role="img" aria-label="GraphMind 구조: React 클라이언트가 Spring Boot API와 통신하고, AI 요청은 Node.js 프록시를 거쳐 LLM으로 전달되는 흐름">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ minWidth: 760 }}>
          <defs>
            <marker id="gm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path className="arch-diagram__arrowhead" d="M0,0 L10,5 L0,10 Z" />
            </marker>
          </defs>
          {/* ① Client ⇄ API */}
          <path className="arch-diagram__edge" markerStart="url(#gm-arrow)" markerEnd="url(#gm-arrow)" d={`M${COL.client + NODE_W},${clientY + NODE_H / 2 - 24} H${trunkX} V${topMid} H${COL.api}`} />
          {/* ② API ⇄ Store */}
          <path className="arch-diagram__edge" markerStart="url(#gm-arrow)" markerEnd="url(#gm-arrow)" d={`M${COL.api + NODE_W},${topMid} H${COL.store}`} />
          {/* ③ Client ⇄ Proxy */}
          <path className="arch-diagram__edge" markerStart="url(#gm-arrow)" markerEnd="url(#gm-arrow)" d={`M${COL.client + NODE_W},${clientY + NODE_H / 2 + 24} H${trunkX} V${botMid} H${COL.api}`} />
          {/* ④ Proxy ⇄ LLM */}
          <path className="arch-diagram__edge" markerStart="url(#gm-arrow)" markerEnd="url(#gm-arrow)" d={`M${COL.api + NODE_W},${botMid} H${COL.store}`} />

          <Node x={COL.client} y={clientY} title="React Client" sub="Studio · Vault · AI Panel" />
          <Node x={COL.api} y={ROW.top} title="Spring Boot API" sub="AuthFilter · Controller · Service" />
          <Node x={COL.store} y={ROW.top} title="In-memory Store" sub="사용자 · Vault · Studio · History" />
          <Node x={COL.api} y={ROW.bottom} title="AI Proxy" sub="Node.js · Express" />
          <Node x={COL.store} y={ROW.bottom} title="LLM API" sub="외부 모델 서비스" />

          <Badge x={trunkX + 25} y={topMid} n={1} />
          <Badge x={(COL.api + NODE_W + COL.store) / 2} y={topMid} n={2} />
          <Badge x={trunkX + 25} y={botMid} n={3} />
          <Badge x={(COL.api + NODE_W + COL.store) / 2} y={botMid} n={4} />
        </svg>
      </div>
      <p className="case-diagram-hint">다이어그램은 좌우로 스크롤할 수 있습니다.</p>
      <ol className="case-arch__steps" aria-label="구조도 번호별 설명">
        {steps.map((step, index) => (
          <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
