import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";
import { InfiniteDeskArchitectureDiagram } from "./InfiniteDeskArchitectureDiagram";

const repo = "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/";

const layers = [
  ["Renderer", "캔버스 좌표, 창 카드, 편집 상태", "OS API를 직접 호출하지 않고 preload의 정해진 API로만 요청"],
  ["Main Process", "요청 검증, 호스트 수명주기, Workspace 저장", "신뢰할 수 있는 렌더러의 요청만 처리하고 새 창·내비게이션·webview·권한 요청을 차단"],
  ["PowerShell 호스트", "창 조회·이동(Win32), 미리보기(DWM)", "줄 단위 JSON으로 통신. 창 제어 명령마다 id와 15초 타임아웃, 비정상 종료 시 다음 요청에서 재시작"],
];

const applyFlow = [
  { label: "카드 배치", sub: "캔버스에서 이동·크기 조절" },
  { label: "IPC 요청", sub: "preload API" },
  { label: "Main 검증·전달", sub: "줄 단위 JSON" },
  { label: "호스트가 Win32 호출", sub: "위치·크기 변경" },
  { label: "실제 창 갱신", sub: "Apply Layout" },
];

const problems = [
  ["좌표 변환", "카메라를 옮기고 확대할 때마다 캔버스 좌표와 화면 좌표의 관계가 달라집니다.", "카드 좌표를 offset과 scale(0.01~2.5배)로 화면 좌표에 변환해 미리보기의 위치와 크기를 정하고, 카메라가 바뀔 때마다 갱신합니다."],
  ["미리보기", "웹 렌더러는 다른 앱의 실시간 화면을 그릴 수 없습니다.", "화면 캡처 대신 DWM Thumbnail로 원본 창을 컨트롤러 창 위에 올립니다."],
  ["창 상태·입력", "최소화된 창이 있고, 모니터마다 DPI가 다를 수 있습니다.", "미리보기 영역 기준의 정규화 좌표(0~1)로 입력 위치를 전달하고, DPI 차이를 고려해 원본 창 좌표로 바꿉니다. 최소화된 창은 복원한 뒤 처리합니다."],
];

function WindowCanvasDiagram() {
  return (
    <figure className="cx-winmap">
      <svg viewBox="0 0 600 300" role="img" aria-label="개념도: Scan Windows로 실제 Windows 창의 위치와 크기를 가상 캔버스의 카드로 가져오고, Apply Layout으로 캔버스에서 만든 배치를 실제 창에 적용한다">
        <defs>
          <marker id="wm-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
            <path d="M0,0 L10,5 L0,10 Z" fill="#1a1a1a" />
          </marker>
        </defs>
        <text className="cx-winmap__title" x="12" y="22">Windows 데스크톱</text>
        <rect className="cx-winmap__frame" x="12" y="36" width="224" height="170" />
        <rect className="cx-winmap__win" x="24" y="48" width="110" height="78" />
        <rect className="cx-winmap__win" x="142" y="58" width="82" height="60" />
        <rect className="cx-winmap__win" x="60" y="134" width="120" height="62" />
        <text className="cx-winmap__label" x="124" y="228" textAnchor="middle">실제 창 · 화면 좌표</text>

        <text className="cx-winmap__title" x="364" y="22">가상 캔버스</text>
        <rect className="cx-winmap__frame is-canvas" x="364" y="36" width="224" height="170" />
        <rect className="cx-winmap__card" x="378" y="52" width="76" height="54" />
        <rect className="cx-winmap__card" x="466" y="52" width="58" height="42" />
        <rect className="cx-winmap__card" x="392" y="122" width="84" height="46" />
        <rect className="cx-winmap__card" x="492" y="116" width="76" height="62" />
        <text className="cx-winmap__label" x="476" y="228" textAnchor="middle">카드 · 캔버스 좌표</text>

        <text className="cx-winmap__label" x="300" y="86" textAnchor="middle">Scan Windows</text>
        <path className="cx-winmap__arrow" d="M248,98 H354" markerEnd="url(#wm-arrow)" />
        <path className="cx-winmap__arrow" d="M354,150 H248" markerEnd="url(#wm-arrow)" />
        <text className="cx-winmap__label" x="300" y="172" textAnchor="middle">Apply Layout</text>

        <text className="cx-winmap__formula" x="300" y="272" textAnchor="middle">화면 좌표 = 캔버스 좌표 × scale + offset</text>
      </svg>
    </figure>
  );
}

export function InfiniteDeskEngineering() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>웹 UI로 데스크톱 창을 제어하는 설계</h2>
          <p className="case-section-description">OS 제어, 실시간 미리보기, 저장과 배포에서 부딪힌 문제와 해결, 확인하지 못한 범위를 함께 기록했습니다.</p>
        </div>

        {/* ── Architecture ─────────────────────────── */}
        <Block id="architecture" label="01 / Architecture" title="웹 UI를 Windows의 실제 창 관리와 연결했다" lead="웹 기반 UI와 실제 Windows 창 제어를 별도의 계층으로 분리했습니다. UI 코드가 다른 프로그램의 창을 다룰 권한을 직접 갖지 않도록 했습니다.">
          <InfiniteDeskArchitectureDiagram />
          <div className="cx-table cx-table--layers" role="table" aria-label="계층별 역할과 제약">
            <div className="cx-table__row cx-table__row--head" role="row">
              <span role="columnheader">계층</span><span role="columnheader">역할</span><span role="columnheader">제약</span>
            </div>
            {layers.map(([name, role, limit]) => (
              <div className="cx-table__row" role="row" key={name}><span role="cell">{name}</span><span role="cell">{role}</span><span role="cell">{limit}</span></div>
            ))}
          </div>
          <Details
            summary="구현 범위와 한계"
            sources={[
              { label: "IPC 검증", href: `${repo}src/main/security.ts` },
              { label: "창 제어 클라이언트", href: `${repo}src/main/window-control-client.ts` },
              { label: "README", href: `${repo}README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>렌더러는 contextIsolation과 sandbox를 켜고 nodeIntegration을 끈 상태로 실행합니다.</li>
              <li>PowerShell 호스트를 상주 프로세스로 전환한 기록이 있으나 전환 전후 성능은 측정하지 않았습니다.</li>
              <li>Windows 전용이며 Windows PowerShell 실행 환경에 의존합니다. Workspace는 Main Process가 로컬 JSON으로 저장합니다.</li>
            </ul>
          </Details>
        </Block>

        {/* ── Window Management ────────────────────── */}
        <Block id="window-management" label="02 / Window Management" title="여러 프로그램의 창을 하나의 작업 공간에서 다룬다" lead="실행 중인 창을 가상 캔버스의 카드로 가져와 배치하고, 그 배치를 다시 실제 창에 적용합니다. 실제 창과 캔버스의 좌표를 이어 주는 일이 핵심이었습니다.">
          <div className="cx-winrow">
            <figure className="cx-shot">
              <img src="/assets/InfiniteDesk/workspace-screenshot1.webp" width={1916} height={1033} loading="lazy" alt="실행 중인 Windows 창 5개가 실시간 미리보기 카드로 캔버스에 배치된 InfiniteDesk 화면" />
              <figcaption>실행 중인 창이 캔버스 카드로 나타난 공개 저장소 시연 화면</figcaption>
            </figure>
            <WindowCanvasDiagram />
          </div>

          <div className="cx-flowrows">
            <div className="cx-flowrow">
              <span className="cx-flowrow__tag">창 배치 적용</span>
              <ol className="cx-flow cx-flow--dark cx-flow--terse">
                {applyFlow.map((step) => (
                  <li key={step.label}><strong>{step.label}</strong><small>{step.sub}</small></li>
                ))}
              </ol>
            </div>
          </div>

          <div className="cx-sub">
            <h4>마주한 문제와 해결</h4>
            <div className="cx-table cx-table--problems" role="table" aria-label="좌표 변환, 미리보기, 창 상태 처리의 문제와 해결">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">구분</span><span role="columnheader">문제</span><span role="columnheader">해결</span>
              </div>
              {problems.map(([name, problem, fix]) => (
                <div className="cx-table__row" role="row" key={name}><span role="cell">{name}</span><span role="cell">{problem}</span><span role="cell">{fix}</span></div>
              ))}
            </div>
          </div>

          <p className="cx-foot">Mirror Control은 미리보기 위의 클릭·드래그·스크롤을 원본 창으로 전달하는 기능입니다. GPU 렌더링이나 보호 콘텐츠를 쓰는 창은 미리보기가 끊기거나 검게 보일 수 있습니다. 가상 디스플레이를 통한 입력은 개발자용 실험이며 아래 Reliability에서 구분해 설명합니다.</p>
        </Block>

        {/* ── Reliability ──────────────────────────── */}
        <Block id="reliability" label="03 / Reliability" title="운영체제와 연결된 앱의 상태 관리와 복구를 고려했다" lead="창 위치 동기화 요청이 밀리거나 저장 도중 앱이 종료되는 상황을 다뤘습니다. 두 문제 모두 저장소의 수정 커밋에서 전후 코드를 확인했습니다.">
          <div className="cx-cmp">
            <div className="cx-cmp__panel is-before">
              <p className="cx-cmp__tag">개선 전 · 미리보기 동기화</p>
              <h4>요청을 받는 대로 호스트에 모두 기록</h4>
              <ol className="cx-queue" aria-label="요청 A, B, C가 모두 순서대로 전달됨">
                <li className="is-sent"><b>요청 A</b>전달</li>
                <li className="is-sent"><b>요청 B</b>전달</li>
                <li className="is-sent"><b>요청 C</b>전달</li>
              </ol>
              <p>카메라를 움직이는 동안 쌓인 요청이 처리 여부와 상관없이 호스트로 모두 전달됩니다.</p>
            </div>
            <div className="cx-cmp__panel is-after">
              <p className="cx-cmp__tag">개선 후 · v0.3.0</p>
              <h4>처리 중인 요청 1개와 최신 요청 1개만</h4>
              <ol className="cx-queue" aria-label="요청 A는 처리 중, 요청 B는 새 요청으로 대체, 요청 C만 대기하다 A가 끝나면 전송">
                <li className="is-run"><b>요청 A</b>호스트 처리 중</li>
                <li className="is-drop"><b>요청 B</b>대체됨</li>
                <li className="is-wait"><b>요청 C</b>최신만 대기</li>
              </ol>
              <p>A가 끝났다는 신호를 받으면 대기 중인 최신 요청 C만 전송합니다.</p>
            </div>
          </div>

          <div className="cx-cmp">
            <div className="cx-cmp__panel is-before">
              <p className="cx-cmp__tag">개선 전 · Workspace 저장</p>
              <h4>기존 파일에 바로 덮어쓰기</h4>
              <ol className="cx-queue cx-queue--stack" aria-label="저장 파일을 직접 덮어쓰고 읽기 실패 시 오류">
                <li className="is-sent"><b>저장</b>기존 파일에 직접 덮어쓰기</li>
                <li className="is-drop"><b>읽기</b>JSON 파싱 실패 시 오류</li>
              </ol>
              <p>저장 도중 종료되면 파일이 온전하지 않은 채 남을 수 있었고, 복구 수단이 없었습니다.</p>
            </div>
            <div className="cx-cmp__panel is-after">
              <p className="cx-cmp__tag">개선 후 · 복구 가능한 저장</p>
              <h4>임시 파일에 쓴 뒤 교체, 정상본은 백업</h4>
              <ol className="cx-queue cx-queue--stack" aria-label="정상본을 백업하고 임시 파일에 쓴 뒤 교체, 읽기 실패 시 백업에서 복구">
                <li className="is-run"><b>1 · 백업</b>직전 정상본을 .bak으로 보존</li>
                <li className="is-wait"><b>2 · 기록</b>새 데이터를 임시 파일에 작성</li>
                <li className="is-wait"><b>3 · 교체</b>임시 파일을 정상본으로 교체</li>
              </ol>
              <p>읽기에 실패하면 손상 파일을 따로 보존하고 백업에서 복구합니다. 백업도 없으면 빈 목록으로 시작합니다.</p>
            </div>
          </div>

          <div className="cx-split cx-split--even" aria-label="자동 테스트 범위와 그 밖의 검증">
            <section>
              <p className="cx-split__tag">자동 테스트 · Vitest 81개 (8개 파일)</p>
              <h4>순수 로직만 대상입니다</h4>
              <ul>
                <li>캔버스 좌표 변환, 레이아웃, 영역, 창 목록 처리</li>
                <li>Dock 식별, 미리보기 계산 보조 함수</li>
                <li>저장 복구(임시 파일·백업·손상 파일 보존)</li>
              </ul>
              <p className="cx-split__caveat">CI(Ubuntu)는 typecheck와 Vitest만 실행합니다. Windows에서도 81개 통과를 다시 확인했습니다.</p>
            </section>
            <section className="is-research">
              <p className="cx-split__tag">자동 테스트 밖</p>
              <h4>Windows 네이티브 동작은 수동 확인 대상입니다</h4>
              <ul>
                <li>Win32·DWM 호출과 PowerShell 호스트, Electron IPC</li>
                <li>설치 파일. 깨끗한 PC에서의 설치 검증 기록은 확인하지 못했습니다.</li>
              </ul>
            </section>
          </div>

          <div className="cx-split cx-split--even" aria-label="공개 설치 파일과 개발자용 실험 구분">
            <section>
              <p className="cx-split__tag">공개 설치 파일 · v0.3.0</p>
              <h4>GitHub Release의 Windows 설치 파일</h4>
              <ul>
                <li>창 배치·미리보기·Mirror Control 등 일반 기능</li>
                <li>코드 서명이 없어 SmartScreen 경고가 표시될 수 있고 자동 업데이트는 없습니다.</li>
                <li>릴리스 노트에 SHA-256을 기재했습니다.</li>
              </ul>
            </section>
            <section className="is-research">
              <p className="cx-split__tag">개발자용 실험 · 설치 파일 미포함</p>
              <h4>가상 디스플레이 입력</h4>
              <ul>
                <li>Windows 11 x64의 테스트 서명 모드와 별도로 설치한 테스트 드라이버가 필요합니다.</li>
                <li>드라이버·호스트·인증서는 공개 설치 파일에 포함되지 않으며, 패키징 설정을 분리했습니다.</li>
                <li>입력 전달은 두 번째 물리 모니터로 대신한 시험(2026-08-17)의 기록입니다. 드라이버의 안정성은 검증된 범위가 아닙니다.</li>
              </ul>
            </section>
          </div>

          <Details
            summary="검증 근거와 남은 한계"
            sources={[
              { label: "저장소 복구 코드", href: `${repo}src/main/recoverable-json-storage.ts` },
              { label: "미리보기 동기화", href: `${repo}src/main/dwm-preview-client.ts` },
              { label: "CI 설정", href: `${repo}.github/workflows/ci.yml` },
              { label: "v0.3.0 릴리스 노트", href: `${repo}RELEASE_NOTES_0.3.0.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>미리보기 안정화는 릴리스 노트의 개선 기록이며 프레임 시간이나 지연 시간은 정량 측정하지 않았습니다.</li>
              <li>소프트웨어 렌더링으로 폴백되면 투명 메인 창이 보이지 않는 회귀가 있어 하드웨어 가속을 끄지 않도록 고정했습니다.</li>
              <li>분석·광고 SDK와 원격 텔레메트리를 사용하지 않으며, 처리 범위는 개인정보 문서에 정리했습니다.</li>
            </ul>
          </Details>
        </Block>
      </div>
    </section>
  );
}
