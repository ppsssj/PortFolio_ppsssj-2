const W = 1100;
const H = 310;
const NODE_H = 88;

type NodeProps = { x: number; y: number; w: number; title: string; sub: string };

function Node({ x, y, w, title, sub }: NodeProps) {
  return (
    <g>
      <rect className="arch-diagram__container case-arch__node" x={x} y={y} width={w} height={NODE_H} rx={14} />
      <text className="case-arch__title" x={x + w / 2} y={y + 38} textAnchor="middle">{title}</text>
      <text className="case-arch__sub" x={x + w / 2} y={y + 62} textAnchor="middle">{sub}</text>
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
  "Renderer는 preload가 노출한 API(IPC)로만 요청합니다. OS API를 직접 호출하지 않습니다.",
  "Main Process가 요청을 보낸 프레임을 검증하고, PowerShell 호스트에 줄 단위 JSON으로 전달합니다.",
  "호스트가 Win32·DWM API로 다른 앱의 창을 조회·이동하고 미리보기를 그립니다.",
];

export function InfiniteDeskArchitectureDiagram() {
  const y = 112;
  const mid = y + NODE_H / 2;
  const R = { x: 20, w: 220 };
  const M = { x: 330, w: 230 };
  const F = { x: 650, w: 250 };
  const WIN = { x: 990, w: 100 };
  return (
    <figure className="case-arch">
      <div className="arch-diagram arch-diagram--wide case-arch__scroll" role="img" aria-label="InfiniteDesk 구조: Renderer가 Preload IPC로 Main Process에 요청하고, Main이 창 제어 호스트와 DWM 미리보기 호스트(PowerShell)에 요청을 전달하며, 호스트가 Win32와 DWM API로 Windows의 실제 앱 창을 제어한다">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ minWidth: 820 }}>
          <defs>
            <marker id="id-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path className="arch-diagram__arrowhead" d="M0,0 L10,5 L0,10 Z" />
            </marker>
          </defs>
          <rect className="case-arch__frame" x={F.x - 12} y={14} width={F.w + 24} height={282} rx={16} />
          <text className="case-arch__frame-label" x={F.x + 2} y={34}>PowerShell 호스트 · 상주 프로세스</text>

          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${R.x + R.w},${mid} H${M.x}`} />
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${M.x + M.w},${mid} H${F.x - 12}`} />
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${F.x + F.w + 12},${mid} H${WIN.x}`} />

          <Node x={R.x} y={y} w={R.w} title="Renderer" sub="React · 캔버스 · 편집 상태" />
          <Node x={M.x} y={y} w={M.w} title="Main Process" sub="IPC 검증 · 호스트 관리" />
          <Node x={F.x} y={50} w={F.w} title="Window Control Host" sub="Win32 · 창 조회·이동" />
          <Node x={F.x} y={186} w={F.w} title="DWM Preview Host" sub="DWM Thumbnail · 미리보기" />
          <Node x={WIN.x} y={y} w={WIN.w} title="Windows" sub="실제 앱 창" />

          <Badge x={(R.x + R.w + M.x) / 2} y={mid} n={1} />
          <Badge x={(M.x + M.w + F.x - 12) / 2} y={mid} n={2} />
          <Badge x={(F.x + F.w + 12 + WIN.x) / 2} y={mid} n={3} />
        </svg>
      </div>
      <p className="case-diagram-hint">다이어그램은 좌우로 스크롤할 수 있습니다.</p>
      <ol className="case-arch__steps case-arch__steps--single" aria-label="구조도 번호별 설명">
        {steps.map((step, index) => (
          <li key={step}><span aria-hidden="true">{index + 1}</span>{step}</li>
        ))}
      </ol>
    </figure>
  );
}
