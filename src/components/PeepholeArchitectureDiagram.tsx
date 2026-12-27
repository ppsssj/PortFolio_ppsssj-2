const W = 1100;
const H = 490;
const NODE_H = 84;
const ROW = { top: 56, mid: 206, low: 346 };
const COL = { ext: 20, api: 290, worker: 580, art: 870 };
const NODE_W = { ext: 200, api: 200, worker: 210, art: 210 };

type NodeProps = { x: number; y: number; w: number; title: string; sub: string };

function Node({ x, y, w, title, sub }: NodeProps) {
  return (
    <g>
      <rect className="arch-diagram__container case-arch__node" x={x} y={y} width={w} height={NODE_H} rx={14} />
      <text className="case-arch__title" x={x + w / 2} y={y + 36} textAnchor="middle">{title}</text>
      <text className="case-arch__sub" x={x + w / 2} y={y + 58} textAnchor="middle">{sub}</text>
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
  "확장이 GitHub 저장소를 분석하고 job을 요청하며 상태를 조회합니다.",
  "API가 요청을 다시 검증해 job과 캐시 상태를 PostgreSQL에 기록합니다.",
  "Worker가 job을 lease해 가져가고 진행 상태와 결과 메타데이터를 기록합니다.",
  "풀스택은 API가 프런트엔드 빌드와 백엔드 실행을 각각 지시합니다.",
  "Worker가 빌드한 정적 결과를 Artifact Host에 게시합니다.",
  "Caddy는 /api 요청만 백엔드로 전달합니다. 백엔드는 공개 URL이 없습니다.",
  "격리된 HTTPS origin의 결과를 Side Panel에 표시합니다.",
];

export function PeepholeArchitectureDiagram() {
  const midY = ROW.mid + NODE_H / 2;
  const lowY = ROW.low + NODE_H / 2;
  const apiC = COL.api + NODE_W.api / 2;
  const workerC = COL.worker + NODE_W.worker / 2;
  const artC = COL.art + NODE_W.art / 2;
  const extC = COL.ext + NODE_W.ext / 2;
  const topLine = 24;
  return (
    <figure className="case-arch">
      <div className="arch-diagram arch-diagram--wide case-arch__scroll" role="img" aria-label="Peephole 시스템 구조: 확장, Preview API, PostgreSQL 작업 큐, gVisor Worker와 백엔드, Caddy Artifact Host의 연결과 데이터 흐름">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet">
          <defs>
            <marker id="pp-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path className="arch-diagram__arrowhead" d="M0,0 L10,5 L0,10 Z" />
            </marker>
          </defs>
          <rect className="case-arch__frame" x={COL.worker - 16} y={ROW.mid - 22} width={NODE_W.worker + 32} height={ROW.low + NODE_H - ROW.mid + 58} rx={16} />
          <text className="case-arch__frame-label" x={COL.worker - 2} y={ROW.low + NODE_H + 30}>gVisor sandbox · non-root</text>

          {/* ① 확장 ⇄ API */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${COL.ext + NODE_W.ext},${midY} H${COL.api}`} />
          {/* ② API ⇄ PostgreSQL */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${apiC},${ROW.mid} V${ROW.top + NODE_H}`} />
          {/* ③ PostgreSQL ⇄ Worker (lease · 상태 기록) */}
          <path className="arch-diagram__edge" markerStart="url(#pp-arrow)" markerEnd="url(#pp-arrow)" d={`M${COL.api + NODE_W.api},${ROW.top + NODE_H / 2} H${workerC} V${ROW.mid}`} />
          {/* ④ API → Worker, API → Backend */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${COL.api + NODE_W.api},${midY} H${COL.worker}`} />
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${apiC},${ROW.mid + NODE_H} V${lowY} H${COL.worker}`} />
          {/* ⑤ Worker → Artifact Host */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${COL.worker + NODE_W.worker},${midY} H${COL.art}`} />
          {/* ⑥ Artifact Host → Backend (/api) */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${artC},${ROW.mid + NODE_H} V${ROW.mid + NODE_H + 28} H${workerC} V${ROW.low}`} />
          {/* ⑦ Artifact Host → Side Panel */}
          <path className="arch-diagram__edge" markerEnd="url(#pp-arrow)" d={`M${artC},${ROW.mid} V${topLine} H${extC} V${ROW.mid}`} />
          {/* Backend ⇢ 임시 PostgreSQL */}
          <path className="arch-diagram__edge arch-diagram__edge--dashed" markerEnd="url(#pp-arrow)" d={`M${COL.worker + NODE_W.worker},${lowY} H${COL.art}`} />

          <Node x={COL.ext} y={ROW.mid} w={NODE_W.ext} title="Chrome Extension" sub="GitHub 페이지 · Side Panel" />
          <Node x={COL.api} y={ROW.mid} w={NODE_W.api} title="Preview API" sub="Node.js · 검증 · job 생성" />
          <Node x={COL.api} y={ROW.top} w={NODE_W.api} title="PostgreSQL" sub="Job queue · lease · cache" />
          <Node x={COL.worker} y={ROW.mid} w={NODE_W.worker} title="Build Worker" sub="commit 고정 install · build" />
          <Node x={COL.worker} y={ROW.low} w={NODE_W.worker} title="Backend Runtime" sub="Express · /api 전용" />
          <Node x={COL.art} y={ROW.mid} w={NODE_W.art} title="Artifact Host" sub="Caddy · 격리된 HTTPS origin" />
          <Node x={COL.art} y={ROW.low} w={NODE_W.art} title="임시 PostgreSQL" sub="프리뷰별 DB · role" />

          <Badge x={(COL.ext + NODE_W.ext + COL.api) / 2} y={midY} n={1} />
          <Badge x={apiC} y={(ROW.top + NODE_H + ROW.mid) / 2} n={2} />
          <Badge x={workerC} y={ROW.top + NODE_H / 2 + 52} n={3} />
          <Badge x={(COL.api + NODE_W.api + COL.worker) / 2} y={midY} n={4} />
          <Badge x={apiC} y={lowY - 46} n={4} />
          <Badge x={(COL.worker + NODE_W.worker + COL.art) / 2} y={midY} n={5} />
          <Badge x={(workerC + artC) / 2 + 40} y={ROW.mid + NODE_H + 28} n={6} />
          <Badge x={(extC + artC) / 2} y={topLine} n={7} />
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
