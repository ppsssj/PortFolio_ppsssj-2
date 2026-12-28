const W = 1100;
const H = 500;
const NODE_H = 84;
const NODE_W = 220;
const COL = { c1: 20, c2: 300, c3: 580, c4: 860 };
const ROW = { a: 46, b: 196, c: 346 };

type NodeProps = { x: number; y: number; title: string; sub: string; dashed?: boolean };

function Node({ x, y, title, sub }: NodeProps) {
  return (
    <g>
      <rect className="arch-diagram__container case-arch__node" x={x} y={y} width={NODE_W} height={NODE_H} rx={14} />
      <text className="case-arch__title" x={x + NODE_W / 2} y={y + 38} textAnchor="middle">{title}</text>
      <text className="case-arch__sub" x={x + NODE_W / 2} y={y + 60} textAnchor="middle">{sub}</text>
    </g>
  );
}

function Badge({ x, y, n }: { x: number; y: number; n: number }) {
  return (
    <g>
      <circle className="case-arch__badge" cx={x} cy={y} r={12} />
      <text className="case-arch__badge-text" x={x} y={y + 4.5} textAnchor="middle">{n}</text>
    </g>
  );
}

const steps = [
  "확장이 GitHub 저장소를 분석하고 job을 요청합니다.",
  "Preview API가 OAuth·commit SHA·실행 조건을 다시 검증해 job을 기록합니다.",
  "Worker가 PostgreSQL 작업 큐에서 job을 lease해 가져갑니다.",
  "Worker가 gVisor 안에서 install·build를 실행합니다.",
  "빌드 결과를 Artifact Host에 게시합니다.",
  "풀스택은 Caddy가 /api 요청만 별도 백엔드 샌드박스로 전달합니다. 백엔드는 공개 URL이 없습니다.",
  "격리된 HTTPS origin의 결과를 Side Panel에 표시합니다.",
];

export function PeepholeArchitectureDiagram() {
  const a = ROW.a + NODE_H / 2;
  const b = ROW.b + NODE_H / 2;
  const c = ROW.c + NODE_H / 2;
  const c1 = COL.c1 + NODE_W / 2;
  const c2 = COL.c2 + NODE_W / 2;
  const c3 = COL.c3 + NODE_W / 2;
  const c4 = COL.c4 + NODE_W / 2;
  const bend = ROW.b + NODE_H + 22;
  const topLine = 22;
  return (
    <figure className="case-arch">
      <div className="arch-diagram arch-diagram--wide case-arch__scroll" role="img" aria-label="Peephole 시스템 구조: Chrome 확장이 Preview API에 요청하고, API는 PostgreSQL 작업 큐에 job을 기록하며, Worker가 job을 가져가 gVisor 격리 영역에서 빌드하고 Caddy Artifact Host에 게시합니다. 풀스택은 gVisor의 백엔드 샌드박스와 임시 PostgreSQL을 추가로 사용합니다.">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="pp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path className="arch-diagram__arrowhead" d="M0,0 L10,5 L0,10 Z" />
            </marker>
          </defs>
          <rect className="case-arch__frame" x={COL.c2 - 16} y={ROW.c - 20} width={COL.c3 + NODE_W - COL.c2 + 32} height={NODE_H + 66} rx={16} />
          <text className="case-arch__frame-label" x={COL.c2 - 2} y={ROW.c + NODE_H + 30}>gVisor 격리 실행 영역 · non-root</text>

          {/* ① 확장 ⇄ API */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${COL.c1 + NODE_W},${a} H${COL.c2}`} />
          {/* ② API ⇄ PostgreSQL */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${COL.c2 + NODE_W},${a} H${COL.c3}`} />
          {/* ③ PostgreSQL ⇄ Worker (lease · 상태) */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${c3},${ROW.a + NODE_H} V${ROW.b}`} />
          {/* ④ Worker → Build Sandbox */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${COL.c3 + 50},${ROW.b + NODE_H} V${bend} H${c2} V${ROW.c}`} />
          {/* ⑤ Worker → Artifact Host */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${COL.c3 + NODE_W},${b} H${COL.c4}`} />
          {/* ⑥ Artifact Host → Backend (/api) */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${COL.c4 + 50},${ROW.b + NODE_H} V${bend} H${c3} V${ROW.c}`} />
          {/* ⑦ Artifact Host → Side Panel */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${c4},${ROW.b} V${topLine} H${c1} V${ROW.a}`} />
          {/* Backend ⇢ 임시 PostgreSQL */}
          <path className="arch-diagram__edge arch-diagram__edge--dashed" markerEnd="url(#pp-arrow)" d={`M${COL.c3 + NODE_W},${c} H${COL.c4}`} />

          <Node x={COL.c1} y={ROW.a} title="Chrome Extension" sub="GitHub 페이지 · Side Panel" />
          <Node x={COL.c2} y={ROW.a} title="Preview API" sub="Node.js · 재검증 · job 생성" />
          <Node x={COL.c3} y={ROW.a} title="PostgreSQL" sub="작업 큐 · lease · cache" />
          <Node x={COL.c3} y={ROW.b} title="Worker" sub="job 실행 조정" />
          <Node x={COL.c4} y={ROW.b} title="Artifact Host" sub="Caddy · 격리된 HTTPS origin" />
          <Node x={COL.c2} y={ROW.c} title="Build Sandbox" sub="의존성 설치 · 빌드" />
          <Node x={COL.c3} y={ROW.c} title="Backend Runtime" sub="Express · /api 전용 (풀스택)" />
          <Node x={COL.c4} y={ROW.c} title="임시 PostgreSQL" sub="프리뷰별 DB · role (풀스택)" />

          <Badge x={(COL.c1 + NODE_W + COL.c2) / 2} y={a} n={1} />
          <Badge x={(COL.c2 + NODE_W + COL.c3) / 2} y={a} n={2} />
          <Badge x={c3} y={(ROW.a + NODE_H + ROW.b) / 2} n={3} />
          <Badge x={(c2 + COL.c3 + 50) / 2} y={bend} n={4} />
          <Badge x={(COL.c3 + NODE_W + COL.c4) / 2} y={b} n={5} />
          <Badge x={(c3 + COL.c4 + 50) / 2} y={bend} n={6} />
          <Badge x={(c1 + c4) / 2} y={topLine} n={7} />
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
