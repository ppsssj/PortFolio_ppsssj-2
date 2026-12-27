import type { ReactNode } from "react";
import { PeepholeArchitectureDiagram } from "./PeepholeArchitectureDiagram";

const repo = "https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/";

type Source = { label: string; href: string };

function Summary({ problem, solution, result }: { problem: string; solution: string; result: string }) {
  return (
    <dl className="case-prs">
      <div><dt>문제</dt><dd>{problem}</dd></div>
      <div><dt>해결</dt><dd>{solution}</dd></div>
      <div><dt>결과</dt><dd>{result}</dd></div>
    </dl>
  );
}

function Details({ summary, children, sources }: { summary: string; children: ReactNode; sources: Source[] }) {
  return (
    <details className="case-details">
      <summary>{summary} <span aria-hidden="true">+</span></summary>
      <div className="case-details__body">
        {children}
        <p className="case-details__sources">
          {sources.map((source) => (
            <a className="case-engineering__source" href={source.href} target="_blank" rel="noreferrer" key={source.href}>{source.label} ↗</a>
          ))}
        </p>
      </div>
    </details>
  );
}

const status: [string, string][] = [
  ["GitHub Release", "v0.3.0 게시 (2026-10-18)"],
  ["Chrome Web Store", "v0.1.0 게시 확인 · v0.3.0 게시 여부는 확인되지 않음"],
  ["운영 서버", "2026-10-18 기록은 안정 빌드이며 v0.3.0은 배포 전 · 이후 상태는 확인하지 않음"],
  ["풀스택 운영 검증", "서버 경로는 운영 호스트에서 검증 · 최종 v0.3.0 확장의 운영 종단 검증은 미완료"],
];

export function PeepholeEngineering() {
  return (
    <section className="project-case-section case-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>격리 실행을 위한 설계와 운영</h2>
          <p className="case-section-description">문제, 해결, 결과를 구조·보안·운영으로 나누고 검증 범위와 한계를 함께 기록했습니다.</p>
        </div>

        <article className="case-eng-block" id="architecture">
          <p className="case-engineering__label">01 / Architecture</p>
          <h3>프런트엔드와 백엔드를 분리해 실행하는 구조</h3>
          <Summary
            problem="저장소마다 빌드 방식과 백엔드가 달라, 분석·빌드·실행·표시를 한곳에서 처리하면 신뢰할 수 없는 코드가 제어 영역과 섞입니다."
            solution="확장은 요청과 표시만 맡고, Node.js Preview API가 검증한 job을 PostgreSQL 큐에 기록합니다. Worker가 job을 가져가 commit 단위로 gVisor에서 빌드하고, 풀스택은 백엔드를 별도 샌드박스에서 실행해 /api 요청만 전달합니다."
            result="정적 HTML, Vite + React, Express 백엔드 1개로 지원 범위를 제한해 범위 밖 저장소는 실행하지 않고 blocker 이유를 표시합니다."
          />
          <PeepholeArchitectureDiagram />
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
        </article>

        <div className="case-eng-pair">
          <article className="case-eng-block" id="security">
            <p className="case-engineering__label">02 / Security</p>
            <h3>gVisor 격리와 디스크 상한</h3>
            <Summary
              problem="공개 저장소의 install·build 스크립트는 신뢰할 수 없고, 빠르게 쓰는 코드는 호스트 디스크를 채울 수 있습니다. 디렉터리 크기를 반복 측정하는 방식은 측정 간격 사이의 초과를 막지 못했습니다."
              solution="install·build와 백엔드를 non-root gVisor에서만 실행하고 자원과 네트워크를 제한했습니다. 디스크는 job마다 고정 크기 ext4 이미지를 마운트해 파일시스템의 하드 상한으로 바꿨습니다."
              result="실제 Linux·gVisor 호스트 검증 12/12 (호스트 점검 306건, 2026-10-13)."
            />
            <Details
              summary="제한값과 검증 범위"
              sources={[
                { label: "디스크 보안", href: `${repo}SANDBOX_DISK_SECURITY.md` },
                { label: "실제 gVisor 검증", href: `${repo}M12_REAL_GVISOR_VERIFICATION.md` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>초기 기준값: 1 vCPU, 1 GiB, 128 PIDs, 총 180초</li>
                <li>build는 네트워크 차단, install은 사설망·메타데이터·호스트·다른 job 접근을 호스트 커널 방화벽으로 차단하며 규칙 생성에 실패하면 job을 중단</li>
                <li>생성 비밀·DB URL·사용자 설정은 process.env가 아닌 메모리 기반 파일로 전달</li>
                <li>12/12는 M12 수명주기 사례이며 커밋 5ed0f92 기준입니다. 이후 수정은 portable 테스트로만 검증했습니다.</li>
                <li>운영과 유사한 환경에서 악성 스크립트를 실행하는 검증과 별도 보안 승인은 완료되지 않았습니다.</li>
              </ul>
            </Details>
          </article>

          <article className="case-eng-block" id="infrastructure">
            <p className="case-engineering__label">03 / Infrastructure & Reliability</p>
            <h3>AWS 운영 환경과 장애 후 자원 회수</h3>
            <Summary
              problem="샌드박스는 컨테이너, mount, loop 장치, 네트워크 namespace를 만들기 때문에 서버가 중단되면 자원이 남을 수 있습니다."
              solution="AWS EC2 Ubuntu에서 systemd가 서비스를 관리하고 Caddy가 HTTPS origin을 제공합니다. 자원 소유권을 기록해 시작 시 소유가 증명된 것만 정리하고, 모호하면 추측 삭제 대신 시작을 중단합니다. 배포 후에는 공개 API 점검과 호스트 잔여 자원 점검으로 검증합니다."
              result="제한된 운영 Canary(2026-10-16)에서 풀스택 프리뷰 종료 후 runsc·네트워크·lease·임시 DB 잔여 0을 확인한 뒤 안정 버전으로 롤백했습니다."
            />
            <Details
              summary="테스트 범위와 남은 과제"
              sources={[
                { label: "운영 smoke 검증", href: `${repo}PRODUCTION_SMOKE.md` },
                { label: "Canary 기록", href: `${repo}M12_PRODUCTION_CANARY_20261016.md` },
                { label: "v0.3.0 릴리스 기록", href: `${repo}RELEASE_V0.3.0.md` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>portable 테스트 3,165개 통과 · 150개 건너뜀: 릴리스 후보 d6bd6c3, Windows 11, Node 24.12의 환경 독립 검증이며 실제 gVisor·PostgreSQL 테스트는 포함하지 않음</li>
                <li>서버 SIGKILL, systemd 재시작, 큐 복구와 시작 시 정리를 운영 호스트에서 확인했고, 풀스택 M12 조건의 크래시 복구는 실행하지 않음</li>
                <li>풀스택 프리뷰는 서버 재시작 시 재구성하지 않고 무효화</li>
                <li>남은 과제: 운영 모니터링, 풀스택 smoke 자동화, 현재 후보의 Linux 수명주기 점검과 별도 보안 승인</li>
              </ul>
            </Details>
          </article>
        </div>

        <div className="case-status" id="status">
          <p className="case-results__label">Release & Verification Status</p>
          {status.map(([name, text]) => (
            <p key={name}><strong>{name}</strong><span>{text}</span></p>
          ))}
          <p className="case-status__note">2026-10-18 저장소 기록 기준이며 이후의 스토어·운영 상태는 확인하지 않았습니다. 상세 조건과 미완료 점검은 <a href={`${repo}RELEASE_V0.3.0.md`} target="_blank" rel="noreferrer">릴리스 기록 ↗</a>과 <a href={`${repo}M12_PRODUCTION_CANARY_20261016.md`} target="_blank" rel="noreferrer">Canary 기록 ↗</a>을 참고합니다.</p>
        </div>
      </div>
    </section>
  );
}
