const W = 1100;
const H = 380;
const NODE_H = 88;
const COL = { renderer: 20, main: 330, host: 660, os: 930 };
const NODE_W = { renderer: 230, main: 250, host: 210, os: 150 };
const ROW = { top: 40, mid: 150, low: 262 };
const STORE_Y = 280;

function Node({ x, y, w, title, sub }: { x: number; y: number; w: number; title: string; sub: string }) {
  return (
    <g>
      <rect className="arch-diagram__container case-arch__node" x={x} y={y} width={w} height={NODE_H} rx={14} />
      <text className="case-arch__title" x={x + w / 2} y={y + 38} textAnchor="middle">{title}</text>
      <text className="case-arch__sub" x={x + w / 2} y={y + 61} textAnchor="middle">{sub}</text>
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
  "렌더러는 preload의 정해진 API로만 요청하고, 메인 프로세스는 요청을 보낸 프레임이 신뢰할 수 있는 렌더러일 때만 처리합니다.",
  "메인은 창 제어와 DWM 미리보기 PowerShell 호스트를 상주시키고 줄 단위 JSON으로 요청합니다. 요청마다 id와 타임아웃을 둡니다.",
  "호스트가 Win32와 DWM API로 다른 앱의 창을 조회·이동하고 미리보기를 컨트롤러 창 위에 그립니다.",
  "Workspace는 메인이 로컬 JSON으로 저장합니다. 임시 파일에 쓴 뒤 교체하고 직전 정상본을 백업으로 남깁니다.",
];

export function InfiniteDeskArchitectureDiagram() {
  const midY = ROW.mid + NODE_H / 2;
  const hostTopY = ROW.top + NODE_H / 2;
  const hostLowY = ROW.low + NODE_H / 2;
  const trunk = COL.main + NODE_W.main + 38;
  const osTrunk = COL.host + NODE_W.host + 36;
  const mainC = COL.main + NODE_W.main / 2;
  return (
    <figure className="case-arch case-arch--centered">
      <div className="arch-diagram arch-diagram--wide case-arch__scroll" role="img" aria-label="InfiniteDesk 구조: 렌더러, 메인 프로세스, 창 제어와 DWM 미리보기 PowerShell 호스트, Windows의 다른 앱 창, 로컬 저장소의 연결">
        <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid meet" style={{ minWidth: 760 }}>
          <defs>
            <marker id="id-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
              <path className="arch-diagram__arrowhead" d="M0,0 L10,5 L0,10 Z" />
            </marker>
          </defs>
          {/* ① Renderer ⇄ Main */}
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${COL.renderer + NODE_W.renderer},${midY} H${COL.main}`} />
          {/* ② Main ⇄ hosts */}
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${COL.main + NODE_W.main},${midY} H${trunk} V${hostTopY} H${COL.host}`} />
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${COL.main + NODE_W.main},${midY} H${trunk} V${hostLowY} H${COL.host}`} />
          {/* ③ hosts ⇄ Windows */}
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${COL.host + NODE_W.host},${hostTopY} H${osTrunk} V${midY} H${COL.os}`} />
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${COL.host + NODE_W.host},${hostLowY} H${osTrunk} V${midY}`} />
          {/* ④ Main ⇄ storage */}
          <path className="arch-diagram__edge" markerStart="url(#id-arrow)" markerEnd="url(#id-arrow)" d={`M${mainC},${ROW.mid + NODE_H} V${STORE_Y}`} />

          <Node x={COL.renderer} y={ROW.mid} w={NODE_W.renderer} title="Renderer" sub="React 캔버스 · 편집 상태" />
          <Node x={COL.main} y={ROW.mid} w={NODE_W.main} title="Main Process" sub="Preload API · IPC 검증" />
          <Node x={COL.host} y={ROW.top} w={NODE_W.host} title="Window Control Host" sub="PowerShell · Win32" />
          <Node x={COL.host} y={ROW.low} w={NODE_W.host} title="DWM Preview Host" sub="PowerShell · DWM" />
          <Node x={COL.os} y={ROW.mid} w={NODE_W.os} title="Windows" sub="다른 앱의 창" />
          <Node x={COL.main} y={STORE_Y} w={NODE_W.main} title="Local Storage" sub="Workspace JSON · 백업" />

          <Badge x={(COL.renderer + NODE_W.renderer + COL.main) / 2} y={midY} n={1} />
          <Badge x={trunk} y={(midY + hostTopY) / 2} n={2} />
          <Badge x={trunk} y={(midY + hostLowY) / 2} n={2} />
          <Badge x={osTrunk} y={(midY + hostTopY) / 2} n={3} />
          <Badge x={osTrunk} y={(midY + hostLowY) / 2} n={3} />
          <Badge x={mainC} y={(ROW.mid + NODE_H + STORE_Y) / 2} n={4} />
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
