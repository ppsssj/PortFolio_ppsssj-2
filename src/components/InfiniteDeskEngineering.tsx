import { EngineeringDetails as Details, EngineeringSummary as Summary } from "./EngineeringParts";
import { InfiniteDeskArchitectureDiagram } from "./InfiniteDeskArchitectureDiagram";

const repo = "https://github.com/ppsssj/InfiniteDesk/blob/f4de01af30a2f720c7085c1f1131e59c71254d92/";

export function InfiniteDeskEngineering() {
  return (
    <section className="project-case-section case-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>웹 UI로 데스크톱 창을 제어하는 설계</h2>
          <p className="case-section-description">OS 제어, 실시간 미리보기, 저장과 배포에서 부딪힌 문제와 해결, 확인하지 못한 범위를 함께 기록했습니다.</p>
        </div>

        <article className="case-eng-block" id="architecture">
          <p className="case-engineering__label">01 / Architecture & Runtime</p>
          <h3>UI와 OS 제어를 분리한 데스크톱 구조</h3>
          <Summary
            problem="캔버스 UI는 웹 기술로 만들지만 다른 프로그램의 창을 조회하고 움직이고 보여 주려면 Win32와 DWM API가 필요합니다. UI 코드가 이 권한을 직접 갖게 되는 것은 피하고 싶었습니다."
            solution="React 렌더러, 메인 프로세스, PowerShell 네이티브 호스트 세 계층으로 나눴습니다. 렌더러는 preload의 정해진 API로만 요청하고, 메인은 신뢰할 수 있는 렌더러의 요청만 처리하며 새 창·내비게이션·webview·권한 요청을 막습니다. 창 제어와 미리보기 호스트는 상주시켜 줄 단위 JSON으로 통신하고, 명령마다 id와 15초 타임아웃을 두며 호스트가 비정상 종료하면 대기 중인 요청을 실패 처리하고 다음 요청에서 다시 시작합니다."
            result="렌더러가 OS API를 직접 호출하지 않고, 호스트 오류는 요청 실패로 정리된 뒤 호스트가 다시 시작되는 구조입니다."
          />
          <InfiniteDeskArchitectureDiagram />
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
              <li>Windows 전용이며 Windows PowerShell 실행 환경에 의존합니다.</li>
            </ul>
          </Details>
        </article>

        <div className="case-eng-pair">
          <article className="case-eng-block" id="preview">
            <p className="case-engineering__label">02 / OS Integration</p>
            <h3>실시간 미리보기와 입력 전달의 안정화</h3>
            <Summary
              problem="웹 렌더러는 다른 앱의 실시간 화면을 그릴 수 없고, 카메라 이동·확대 중에는 미리보기가 어긋나거나 흔들렸습니다. 최소화된 창, 일시적인 캡처 오버레이 창, DPI 차이도 문제였습니다."
              solution="화면 캡처 대신 DWM Thumbnail로 원본 창을 컨트롤러 창 위에 올리고, 캔버스 카드 좌표를 화면 좌표로 바꿔 동기화합니다. 동기화가 처리 중이면 최신 요청 하나만 남겨 이어서 보내고, 창 이동은 마지막 값을 보장하는 스로틀로 전달합니다. 미리보기 위의 클릭·드래그·스크롤은 마우스 메시지로 원본 창에 보내고, 최소화된 창은 복원해 다룹니다."
              result="v0.3.0에 카메라 이동 중 미리보기 안정화를 포함했습니다. 정량 측정은 하지 않았습니다."
            />
            <Details
              summary="실험 기능과 한계"
              sources={[
                { label: "미리보기 동기화", href: `${repo}src/main/dwm-preview-client.ts` },
                { label: "가상 디스플레이 입력 검증", href: `${repo}scripts/prototypes/VIRTUAL-DISPLAY-INPUT-SPIKE.md` },
                { label: "v0.3.0 릴리스 노트", href: `${repo}RELEASE_NOTES_0.3.0.md` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>GPU 렌더링이나 보호 콘텐츠를 쓰는 창(예: 영상)은 미리보기가 끊기거나 검게 보일 수 있습니다.</li>
                <li>가상 디스플레이 입력은 Microsoft IndirectDisplay 샘플 기반의 개발자용 실험입니다. Windows 11 테스트 서명 환경이 필요하고 공개 설치 파일에는 포함되지 않습니다.</li>
                <li>실제 입력 전달은 두 번째 물리 모니터로 대신한 시험(2026-08-17)에서 확인한 기록이며, 가상 모니터 드라이버의 안정성은 검증된 범위가 아닙니다.</li>
              </ul>
            </Details>
          </article>

          <article className="case-eng-block" id="reliability">
            <p className="case-engineering__label">03 / Reliability & Distribution</p>
            <h3>데이터 보호와 안전한 배포</h3>
            <Summary
              problem="Workspace는 로컬 JSON 파일이라 저장 도중 종료되면 손상될 수 있습니다. 또 소프트웨어 렌더링으로 폴백되면 투명 창이 아예 보이지 않는 문제가 있었고, 실험용 드라이버가 공개 설치 파일에 섞이면 안 됩니다."
              solution="임시 파일에 쓴 뒤 교체하고 직전 정상본을 백업으로 남기며, 읽기에 실패하면 백업에서 복구하고 손상 파일은 보존합니다. 하드웨어 가속을 끄지 않도록 고정했습니다. 공개 빌드와 테스트 드라이버 빌드의 패키징 설정을 분리하고, 순수 로직은 Vitest와 CI로 검증합니다."
              result="Windows 설치 파일을 GitHub Release로 배포했고(v0.1.0 ~ v0.3.0), 최신 main에서 typecheck와 Vitest 81개 통과를 Windows에서 다시 확인했습니다."
            />
            <Details
              summary="검증 범위와 한계"
              sources={[
                { label: "저장소 복구 코드", href: `${repo}src/main/recoverable-json-storage.ts` },
                { label: "CI 설정", href: `${repo}.github/workflows/ci.yml` },
                { label: "패키징 설정", href: `${repo}electron-builder.yml` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>CI는 Ubuntu에서 typecheck와 Vitest만 실행합니다. Win32·DWM·Electron 동작과 설치 파일은 CI 밖에서 수동으로 확인해야 합니다.</li>
                <li>설치 파일은 코드 서명이 없어 Windows SmartScreen 경고가 표시될 수 있고 자동 업데이트는 없습니다.</li>
                <li>릴리스 노트에 SHA-256을 기재했습니다. 깨끗한 PC에서의 설치 검증 기록은 확인하지 못했습니다.</li>
                <li>분석·광고 SDK와 원격 텔레메트리를 사용하지 않으며 처리 범위는 개인정보 문서에 정리했습니다.</li>
              </ul>
            </Details>
          </article>
        </div>
      </div>
    </section>
  );
}
