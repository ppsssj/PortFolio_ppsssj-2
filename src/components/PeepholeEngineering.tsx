import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";
import { PeepholeArchitectureDiagram } from "./PeepholeArchitectureDiagram";

const repo = "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/";
const latest = "https://github.com/The-peephole/peephole/blob/84cd49a/docs/";

const modes = [
  ["지원 대상", "정적 HTML 또는 지원되는 Vite + React", "Vite + React + npm 프런트엔드 + Express + npm 백엔드 (서로 다른 디렉터리, 각 lockfile)"],
  ["격리 실행", "install·build 샌드박스 1개", "빌드 샌드박스에 더해 백엔드 샌드박스를 별도 수명주기로 실행"],
  ["접근 경로", "정적 결과를 격리된 HTTPS origin으로 제공", "같은 origin에서 /api 및 /api/* 요청만 백엔드로 전달. 백엔드는 공개 URL 없음"],
  ["데이터·설정", "없음", "조건을 만족하면 프리뷰별 임시 PostgreSQL, 서버 생성 비밀, 비민감 사용자 설정"],
  ["종료", "닫았다가 다시 표시해도 재빌드하지 않음", "정지 시 DB·role·샌드박스 회수. 서버 재시작 시 재구성하지 않고 무효화"],
];

const guards = [
  ["격리", "gVisor 안에서 non-root, 읽기 전용 rootfs로 실행. Firecracker와 비교한 뒤 일반 Linux 운영 환경에 맞는 gVisor를 선택"],
  ["자원", "CPU·메모리·프로세스 수·실행 시간 제한"],
  ["네트워크", "설치 중에는 필요한 공개망만 허용하고 내부망·메타데이터 접근 차단, 빌드 중에는 네트워크 차단"],
];

const status = [
  ["GitHub Release", "v0.3.0 · 2026.10.18", "Releases 페이지에서 Latest로 확인"],
  ["Chrome Web Store", "v0.3.1 · 저장소 분석 제공", "공개 스토어 페이지 기준 업데이트 2026.12.29 · 2027.01.02 확인"],
  ["운영 서버", "원격 미리보기 잠정 중단", "서버 비용을 고려해 중단했고 저장소 분석은 그대로 쓸 수 있습니다 (스토어 안내, 2027.01.02 확인). v0.3.0 당시 Release 본문은 배포된 운영 백엔드 대상 E2E 완료를 기록하지만, 저장소의 릴리스 준비 문서(2026.10.18)는 v0.3.0 미배포·M12 OFF로 기록해 서로 다릅니다"],
  ["풀스택 지원 범위", "Vite + React + npm / Express + npm (구현 범위)", "현재 공개 확장에서는 실행할 수 없습니다. 임시 PostgreSQL은 조건 충족 시, 설정은 비민감 값만. 외부 API 키·비밀과 임의 백엔드는 미지원"],
];

function DiskPanel({ tone }: { tone: "before" | "after" }) {
  const after = tone === "after";
  const limitY = 78;
  const curve = after
    ? `M44,206 L150,196 L230,178 L262,128 L286,${limitY} L470,${limitY}`
    : "M44,206 L150,196 L230,178 L262,128 L290,52 L322,26";
  const polls = [92, 172, 252, 332, 412];
  return (
    <div className={`cx-disk__panel is-${tone}`}>
      <p className="cx-disk__tag">{after ? "개선 후" : "개선 전"}</p>
      <h4>{after ? "파일시스템이 상한을 직접 제한" : "디렉터리 용량을 주기적으로 측정"}</h4>
      <svg viewBox="0 0 520 250" role="img" aria-label={after ? "개선 후 개념도: 쓰기 용량이 고정 크기 ext4 상한에서 멈춘다" : "개선 전 개념도: 측정 시점 사이에 쓰기 용량이 상한을 넘고 다음 측정에서야 감지된다"}>
        <line className="cx-disk__axis" x1="44" y1="214" x2="500" y2="214" />
        <line className="cx-disk__axis" x1="44" y1="14" x2="44" y2="214" />
        <line className="cx-disk__limit" x1="44" y1={limitY} x2="500" y2={limitY} />
        <text className="cx-disk__label" x="500" y={limitY - 8} textAnchor="end">{after ? "ext4 용량 상한 (고정)" : "허용 용량"}</text>
        <text className="cx-disk__label" x="44" y="236">시간</text>
        <text className="cx-disk__label" x="52" y="26">사용량</text>
        {!after && polls.map((x) => <line key={x} className="cx-disk__tick" x1={x} y1="206" x2={x} y2="222" />)}
        {!after && <text className="cx-disk__label" x="500" y="236" textAnchor="end">▏측정 시점</text>}
        <path className="cx-disk__curve" d={curve} fill="none" />
        {!after && <rect className="cx-disk__gap" x="252" y="22" width="80" height="186" />}
        {!after && <text className="cx-disk__note" x="292" y="164" textAnchor="middle">측정 사이</text>}
        {!after && <text className="cx-disk__note" x="292" y="184" textAnchor="middle">상한 초과</text>}
        {after && <text className="cx-disk__note" x="380" y={limitY + 24} textAnchor="middle">한도에서 쓰기가 막힘</text>}
      </svg>
      <ul>
        {after ? (
          <>
            <li>job마다 고정 크기 ext4 파일시스템을 할당</li>
            <li>파일시스템 자체가 쓰기 상한을 강제</li>
            <li>디렉터리 측정은 보조 한도로만 유지</li>
          </>
        ) : (
          <>
            <li>측정 사이의 급격한 증가는 차단하기 어려움</li>
            <li>빠르게 쓰는 코드가 호스트 디스크를 채울 수 있음</li>
            <li>상한 초과는 다음 측정에서야 감지</li>
          </>
        )}
      </ul>
    </div>
  );
}

export function PeepholeEngineering() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>격리 실행을 위한 설계와 운영</h2>
          <p className="case-section-description">문제, 해결, 결과를 구조·보안·운영으로 나누고 검증 범위와 한계를 함께 기록했습니다.</p>
        </div>

        {/* ── Architecture ─────────────────────────── */}
        <Block id="architecture" label="01 / Architecture" title="분석부터 실행까지 역할과 책임을 분리한 시스템" lead="브라우저는 요청과 표시를 맡고, 서버는 실행 자격과 작업의 수명주기를 관리합니다. 신뢰할 수 없는 코드는 제어 영역과 섞이지 않는 gVisor 안에서만 실행합니다.">
          <PeepholeArchitectureDiagram />
          <div className="cx-sub">
            <h4>정적 프리뷰와 풀스택 프리뷰의 차이</h4>
            <div className="cx-table cx-table--modes" role="table" aria-label="정적 프리뷰와 풀스택 프리뷰 비교">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader" /><span role="columnheader">정적 프리뷰</span><span role="columnheader">풀스택 프리뷰</span>
              </div>
              {modes.map(([name, staticText, fullText]) => (
                <div className="cx-table__row" role="row" key={name}>
                  <span role="cell">{name}</span><span role="cell">{staticText}</span><span role="cell">{fullText}</span>
                </div>
              ))}
            </div>
          </div>
          <Details
            summary="지원 범위와 한계"
            sources={[
              { label: "아키텍처 문서", href: `${repo}ARCHITECTURE.md` },
              { label: "실행 환경 설계", href: `${repo}PREVIEW_RUNTIME.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>지원하지 않음: Vue·Svelte, pnpm·yarn, Next.js, 다른 백엔드 프레임워크, 일반 외부 접속</li>
              <li>백엔드가 pg와 DATABASE_URL을 선언하면 프리뷰별 임시 DB와 role을 만들고 종료·장애 시 회수</li>
              <li>사용자 환경 변수(M12)는 비민감 값만 받음</li>
            </ul>
          </Details>
        </Block>

        {/* ── Security ─────────────────────────────── */}
        <Block id="security" label="02 / Security" title="외부 코드를 실행하는 서비스의 위험을 구조적으로 제한했다" lead="공개 저장소의 코드와 의존성 설치 스크립트는 신뢰할 수 없는 입력으로 취급합니다. 실행할 커밋을 고정하고, 서버에서 지원 조건을 다시 검증합니다.">
          <div className="cx-sub">
            <h4>디스크 용량 제한 개선 <small>개념도 · 실측 그래프 아님</small></h4>
            <div className="cx-disk">
              <DiskPanel tone="before" />
              <DiskPanel tone="after" />
            </div>
            <p className="cx-note">디렉터리 크기를 반복 측정하는 방식은 측정 간격 사이의 초과를 막지 못했습니다. 그래서 상한을 확인하는 방식이 아니라 상한을 넘을 수 없는 구조로 바꿨습니다.</p>
          </div>

          <div className="cx-sub">
            <h4>실행 범위를 제한한 계층</h4>
            <div className="cx-table cx-table--guards" role="table" aria-label="격리, 자원, 네트워크 제한">
              {guards.map(([name, text]) => (
                <div className="cx-table__row" role="row" key={name}><span role="cell">{name}</span><span role="cell">{text}</span></div>
              ))}
            </div>
            <p className="cx-note">정책 설정에 실패하면 실행하지 않습니다.</p>
          </div>

          <Details
            summary="제한값과 검증 범위"
            sources={[
              { label: "디스크 보안", href: `${repo}SANDBOX_DISK_SECURITY.md` },
              { label: "실제 gVisor 검증", href: `${repo}M12_REAL_GVISOR_VERIFICATION.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>초기 기준값: 1 vCPU, 1 GiB, 128 PIDs, 총 180초</li>
              <li>install은 사설망·메타데이터·호스트·다른 job 접근을 호스트 커널 방화벽으로 차단하며, 규칙 생성에 실패하면 job을 중단</li>
              <li>생성 비밀·DB URL·사용자 설정은 process.env가 아닌 메모리 기반 파일로 전달</li>
              <li>운영과 유사한 환경에서 악성 스크립트를 실행하는 검증과 별도 보안 승인은 완료되지 않았습니다.</li>
            </ul>
          </Details>
        </Block>

        {/* ── Infrastructure & Reliability ─────────── */}
        <Block id="infrastructure" label="03 / Infrastructure & Reliability" title="기능 구현을 넘어 장애 발생과 자원 회수까지 고려했다" lead="AWS EC2 운영 환경과 별도 Linux 호스트에서 실행·종료·장애 상황을 검증했습니다. 샌드박스는 mount, loop 장치, 네트워크 namespace를 만들기 때문에 서버가 중단되면 자원이 남을 수 있습니다.">
          <ol className="cx-levels cx-levels--stack" aria-label="운영 구성">
            <li><span>AWS EC2</span><strong>Ubuntu · Linux</strong></li>
            <li><span>Caddy</span><strong>HTTPS origin</strong></li>
            <li><span>systemd</span><strong>서비스 관리</strong></li>
            <li><span>복구</span><strong>소유권 기반 회수</strong></li>
          </ol>
          <p className="cx-note cx-note--tight">비정상 종료 후 시작할 때 DB에 기록된 소유권과 실제 runsc·mount·네트워크를 대조해, 소유가 증명된 자원만 회수합니다. 모호하면 추측 삭제 대신 시작을 중단합니다.</p>

          <div className="cx-hero-metric cx-hero-metric--triple">
            <p className="cx-hero-metric__label">검증 결과 · 서로 다른 환경과 시점의 기록입니다</p>
            <dl className="cx-proofs">
              <div>
                <dt>12/12</dt>
                <dd><strong>실제 Linux·gVisor 호스트</strong>수명주기 사례 통과 (E 5/5 · G 6/6 · H 1/1)<small>2026.10.13 · 전용 Linux 호스트 · 커밋 5ed0f92</small></dd>
              </div>
              <div>
                <dt>306건</dt>
                <dd><strong>호스트 점검</strong>같은 실행의 Linux 호스트 점검 통과. 사례 수와는 다른 단위<small>2026.10.13 · 커밋 5ed0f92</small></dd>
              </div>
              <div>
                <dt>0건</dt>
                <dd><strong>제한된 운영 Canary 종료 후 잔여 자원</strong>풀스택 프리뷰 1회 종료 후, 점검 범위 내<small>2026.10.16 · 운영 호스트 · 이후 Stable 롤백</small></dd>
              </div>
            </dl>
          </div>

          <div className="cx-sub">
            <h4>환경변수 기능(M12)의 검증 구분</h4>
            <div className="cx-table cx-table--verify" role="table" aria-label="환경변수 기능 검증 환경별 범위">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">구분</span><span role="columnheader">확인한 것</span><span role="columnheader">확인하지 않은 것</span>
              </div>
              <div className="cx-table__row" role="row">
                <span role="cell">테스트 서버<small>전용 Linux·gVisor 호스트</small></span>
                <span role="cell">환경변수 전달과 수명주기 12/12, 호스트 점검 306건</span>
                <span role="cell">당시 실제 SIGKILL, PostgreSQL 연결, Chrome E2E는 미검증</span>
              </div>
              <div className="cx-table__row" role="row">
                <span role="cell">제한된 운영 Canary<small>2026.10.16 · 프리뷰 1회</small></span>
                <span role="cell">Chrome → 운영 풀스택 실행, 설정값 전달, 일반 종료, 잔여 자원 0 후 Stable 롤백</span>
                <span role="cell">정식 M12 활성화는 미완료. 일반 운영 배포가 아님</span>
              </div>
            </div>
          </div>

          <div className="cx-sub">
            <h4>릴리스·게시·배포 상태 <small>서로 다른 상태입니다</small></h4>
            <div className="cx-table cx-table--status" role="table" aria-label="GitHub Release, Chrome Web Store, 운영 서버 상태">
              {status.map(([name, state, basis]) => (
                <div className="cx-table__row" role="row" key={name}>
                  <span role="cell">{name}</span><span role="cell">{state}</span><span role="cell">{basis}</span>
                </div>
              ))}
            </div>
          </div>

          <Details
            summary="테스트 범위와 남은 과제"
            sources={[
              { label: "운영 smoke 검증", href: `${repo}PRODUCTION_SMOKE.md` },
              { label: "Canary 기록", href: `${repo}M12_PRODUCTION_CANARY_20261016.md` },
              { label: "v0.3.0 릴리스 기록", href: `${repo}RELEASE_V0.3.0.md` },
              { label: "중복 빌드 측정", href: `${latest}P2D_SUMMARY.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>Portable 테스트 3,165개 통과 · 150개 건너뜀: 릴리스 후보 d6bd6c3, Windows 11, Node 24.12의 환경 독립 검증이며 실제 gVisor·PostgreSQL 테스트는 포함하지 않음</li>
              <li>서버 SIGKILL, systemd 재시작, 큐 복구와 시작 시 정리를 운영 호스트에서 확인했고, 풀스택 M12 조건의 크래시 복구는 실행하지 않음</li>
              <li>12/12는 커밋 5ed0f92 기준이며 이후 수정은 portable 테스트로만 검증했습니다.</li>
              <li>중단 이후 저장소에 추가: 준비 상태 확인, 지표 수집, 같은 빌드의 중복 실행 방지. 지표와 중복 방지는 기본으로 꺼 두었고, 로컬 Linux 환경에서만 시험했습니다.</li>
              <li>같은 저장소를 동시에 요청한 6건이 모두 끝나는 시간은 69.0초에서 15.2초로 줄었습니다. 개인 컴퓨터(WSL2)에서 작업자 1개로 3회씩 잰 값이며 운영 성능이 아닙니다.</li>
              <li>남은 과제: 운영 환경에서의 모니터링 확인, 풀스택 smoke 자동화, 별도 보안 승인</li>
            </ul>
          </Details>
          <p className="cx-foot">GitHub Release, 확장 프로그램 게시, 서버 배포는 서로 다른 상태입니다. 원격 미리보기 서버는 현재 운영하지 않으며, 이후의 저장소 변경은 공개 서비스에 배포하지 않았습니다.</p>
        </Block>
      </div>
    </section>
  );
}
