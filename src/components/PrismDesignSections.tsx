import { EngineeringDetails as Details, EngineeringSummary as Summary } from "./EngineeringParts";
import { ProjectVideo } from "./ProjectVideo";

const repo = "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/";

export function PrismDesignEngineering() {
  return (
    <section className="project-case-section case-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>입력이 비주얼을 움직이는 노드 런타임</h2>
          <p className="case-section-description">노드 그래프를 실시간으로 평가하는 방식과 구현의 한계를 함께 기록했습니다.</p>
        </div>
        <article className="case-eng-block" id="runtime">
          <p className="case-engineering__label">Node Runtime</p>
          <h3>그래프를 평가해 프리뷰를 그리고, 입력으로 파라미터를 움직이기</h3>
          <Summary
            problem="오디오, 마우스, 손 입력이 프레임마다 파라미터를 바꾸는데, 노드마다 미니 프리뷰까지 그려야 합니다. 같은 노드를 여러 번 계산하면 실시간성이 떨어집니다."
            solution="출력 노드에서 입력 방향으로 거슬러 올라가며 필요한 노드만 평가하고, 프레임마다 결과를 캐시해 같은 노드는 한 번만 계산합니다. TOP·SOP 오퍼레이터는 종류별 레지스트리로 등록해 노드를 추가해도 평가 코드를 건드리지 않게 했고, bypass한 노드는 입력을 그대로 통과시킵니다. CHOP 채널을 연결하면 대상 노드의 파라미터를 덮어써 오디오·마우스·손 입력이 비주얼을 움직입니다."
            result="오디오 반응형 비주얼과 손 제스처 제어를 브라우저에서 시연할 수 있습니다."
          />
          <Details
            summary="구현 범위와 한계"
            sources={[
              { label: "프리뷰 런타임", href: `${repo}frontend/src/studio/runtime/usePreviewRuntime.ts` },
              { label: "Hands CHOP", href: `${repo}frontend/src/studio/runtime/opsChop/handsChop.ts` },
              { label: "README", href: `${repo}README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>Hands CHOP은 MediaPipe의 손 랜드마크를 핀치, 손 펼침 정도, 손가락 수 등 13개 채널로 정규화합니다.</li>
              <li>Canvas 2D로 렌더링하며 WebGL은 쓰지 않습니다. 노드 수, 프리뷰 해상도, Hands 사용에 따라 FPS가 달라지며 측정하지 않았습니다.</li>
              <li>README의 dirty-flag 증분 평가와 OffscreenCanvas 분리는 최적화 방향이며, 현재 코드는 프레임별 캐시로 평가합니다.</li>
              <li>MediaPipe 모델은 CDN에서 불러옵니다. fileIn, envelope 오퍼레이터는 아직 구현되지 않았습니다.</li>
              <li>백엔드(Express, 인증, 그래프 저장)는 팀원이 담당했습니다.</li>
            </ul>
          </Details>
        </article>
      </div>
    </section>
  );
}

export function PrismDesignExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">노드를 연결하면 바로 보입니다</h2>
          <p className="case-section-description">오퍼레이터를 연결하고, 입력 신호로 비주얼을 움직입니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>노드 그래프 에디터</h3>
              <p>왼쪽 라이브러리에서 TOP·CHOP·SOP 오퍼레이터를 골라 연결하고, 노드마다 미니 프리뷰로 중간 결과를 확인합니다.</p>
            </div>
            <img className="case-video" src="/assets/PrismDesign/PrismDesign_assets1.png" width={1917} height={908} loading="lazy" alt="노드 그래프와 프리뷰가 보이는 PrismDesign 스튜디오 화면" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>오디오에 반응하는 비주얼</h3>
              <p>오디오 입력을 주파수로 분석한 채널이 지오메트리의 파라미터를 움직여, 소리에 따라 모양이 변합니다.</p>
            </div>
            <ProjectVideo src="/assets/PrismDesign/audio-reactive.mp4" poster="/assets/PrismDesign/audio-reactive-poster.jpg" label="오디오 입력에 따라 비주얼이 변하는 시연" width={900} height={428} controls />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>손으로 움직이는 비주얼</h3>
              <p>웹캠으로 손을 추적하는 Hands CHOP이 핀치와 손 위치를 채널로 내보내, 손 제스처로 파라미터를 조작합니다.</p>
            </div>
            <ProjectVideo src="/assets/PrismDesign/hand-tracking.mp4" poster="/assets/PrismDesign/hand-tracking-poster.jpg" label="웹캠 손 추적으로 비주얼을 조작하는 시연" width={720} height={342} controls />
          </article>
        </div>
        <p className="case-media-note">영상은 저장소 README의 데모 GIF를 MP4로 변환하고 브라우저 상단 영역을 잘라낸 것입니다. 현재 배포 버전의 화면과 다를 수 있습니다.</p>
      </div>
    </section>
  );
}
