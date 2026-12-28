import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";
import { ProjectVideo } from "./ProjectVideo";

const repo = "https://github.com/ppsssj/PrismDesign/blob/f07ff9e1c192cd3aa4dba600086f6a249f3fd27d/";

const families = [
  ["TOP", "Texture · 2D 이미지", "noise, ramp, lookup, constant, transform, level, hsvAdjust, blur, edgeDetect, 합성(over · add · multiply · screen · subtract), textTop, output"],
  ["CHOP", "Channels · 입력 신호", "audioIn, fft, mouseIn, math, noiseCh, lfo, movieAudioIn, handsChop"],
  ["SOP", "Geometry · 메시", "sphere, grid, noise, torus, merge"],
];

const signalFlow = [
  { label: "입력", sub: "오디오 · 마우스 · 웹캠(손)" },
  { label: "CHOP 채널", sub: "0~1로 정규화된 값" },
  { label: "파라미터 덮어쓰기", sub: "대상 노드의 chop 핸들로 연결" },
  { label: "TOP · SOP 평가", sub: "출력에서 입력 방향으로" },
  { label: "Canvas 2D", sub: "노드 프리뷰 · 최종 출력" },
];

export function PrismDesignEngineering() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>입력이 비주얼을 움직이는 노드 런타임</h2>
          <p className="case-section-description">노드 그래프를 실시간으로 평가하는 방식과 구현의 한계를 함께 기록했습니다.</p>
        </div>

        <Block id="runtime" label="Node Runtime" title="그래프의 연결을 실시간 실행으로 바꾸다" lead="편집 화면과 데이터 평가, 렌더링을 분리해 노드의 조합을 시각적 결과로 연결했습니다.">
          <div className="cx-sub">
            <h4>구현된 노드 <small>저장소의 오퍼레이터 레지스트리 기준</small></h4>
            <div className="cx-table cx-table--ops" role="table" aria-label="TOP, CHOP, SOP 계열의 구현된 노드">
              {families.map(([name, role, nodes]) => (
                <div className="cx-table__row" role="row" key={name}>
                  <span role="cell">{name}<small>{role}</small></span><span role="cell">{nodes}</span>
                </div>
              ))}
            </div>
          </div>

          <div className="cx-flowrows">
            <div className="cx-flowrow">
              <span className="cx-flowrow__tag">입력 → 비주얼</span>
              <ol className="cx-flow cx-flow--dark cx-flow--terse">
                {signalFlow.map((step) => (
                  <li key={step.label}><strong>{step.label}</strong><small>{step.sub}</small></li>
                ))}
              </ol>
            </div>
          </div>
          <p className="cx-note cx-note--solo">출력 노드에서 입력 방향으로 거슬러 올라가며 필요한 노드만 평가하고, 같은 프레임에서는 같은 노드의 결과를 캐시해 다시 계산하지 않습니다. 기능별 구현은 오퍼레이터 레지스트리로 분리했고, bypass한 노드는 입력을 그대로 통과시킵니다. 손 추적(Hands CHOP)은 MediaPipe 랜드마크를 핀치·위치·손 펼침 정도·손가락 수 등 13개 채널로 바꿔 줍니다.</p>

          <div className="cx-split cx-split--even" aria-label="팀 프로젝트의 역할 구분">
            <section>
              <p className="cx-split__tag">2인 팀 프로젝트 · 내가 맡은 부분</p>
              <ul>
                <li>기획, 서비스 구조 설계</li>
                <li>UI/UX, 주요 프론트엔드 화면과 인터랙션</li>
              </ul>
            </section>
            <section className="is-research">
              <p className="cx-split__tag">팀원이 맡은 부분</p>
              <ul>
                <li>Express 인증과 그래프 저장 백엔드</li>
              </ul>
              <p className="cx-split__caveat">위 런타임은 팀 저장소의 구현 내용이며, 제 단독 성과를 뜻하지 않습니다.</p>
            </section>
          </div>

          <Details
            summary="구현 범위와 한계"
            sources={[
              { label: "프리뷰 런타임", href: `${repo}frontend/src/studio/runtime/usePreviewRuntime.ts` },
              { label: "Hands CHOP", href: `${repo}frontend/src/studio/runtime/opsChop/handsChop.ts` },
              { label: "README", href: `${repo}README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>Canvas 2D로 렌더링하며 WebGL은 쓰지 않습니다. 노드 수, 프리뷰 해상도, Hands 사용에 따라 FPS가 달라지며 측정하지 않았습니다.</li>
              <li>README의 dirty-flag 증분 평가와 OffscreenCanvas 분리는 개선 방향이며, 현재 코드는 프레임별 캐시로 평가합니다.</li>
              <li>MediaPipe 모델은 CDN에서 불러옵니다. fileIn, envelope 오퍼레이터는 아직 구현되지 않았습니다.</li>
            </ul>
          </Details>
        </Block>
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
