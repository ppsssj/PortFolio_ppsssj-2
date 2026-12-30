import { ProjectVideo } from "./ProjectVideo";

export function InfiniteDeskExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">작업 흐름</h2>
          <p className="case-section-description">열린 창을 한곳에서 보고, 배치하고, 실제 데스크톱에 다시 적용합니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>열린 창을 한 캔버스에서</h3>
              <p>실행 중인 창이 실시간 미리보기 카드로 나타나고, 카드를 옮겨 배치합니다. 캔버스를 이동하고 확대하며 창을 살펴봅니다.</p>
              <p>Ctrl+Drag로 여러 창을 선택해 함께 옮길 수 있습니다.</p>
            </div>
            <ProjectVideo src="/assets/InfiniteDesk/infinitedesk-demo.mp4" poster="/assets/InfiniteDesk/infinitedesk-demo-poster.jpg" label="InfiniteDesk 캔버스에서 실행 중인 창의 미리보기를 보고 이동하는 시연" width={1280} height={720} controls />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>Workspace 저장과 앱 실행</h3>
              <p>만든 배치를 Workspace로 저장하고 Apply Layout으로 실제 창에 적용합니다. 아래 Dock에서 설치된 앱을 검색해 고정하고 실행합니다.</p>
            </div>
            <img className="case-video" src="/assets/InfiniteDesk/workspace-screenshot2.webp" width={1918} height={1029} loading="lazy" alt="Scan Windows, Save Workspace, Apply Layout 도구 모음과 Dock의 앱 검색 화면" />
          </article>
        </div>
        <div className="case-notes">
          <article>
            <h3>Quick Launch Preview (v0.2.0)</h3>
            <p>작업 중 계속 보고 싶은 창을 화면 좌우 사이드 패널에 임시로 고정합니다. 패널은 끌어서 옮기고 크기를 조절하며, 중앙으로 옮기면 가까운 쪽 사이드로 스냅됩니다. 현재 실행 세션에서만 유지됩니다.</p>
          </article>
          <article>
            <h3>Mirror Control</h3>
            <p>미리보기 영역의 클릭, 드래그, 스크롤을 원본 창에 전달해 캔버스를 떠나지 않고 앱을 조작합니다.</p>
          </article>
        </div>
        <p className="case-media-note">영상과 이미지는 저장소 README에 공개된 자료(2026-08)입니다. Quick Launch와 Mirror Control을 보여 주는 별도 자료는 없고, v0.2.0 이후 화면과의 일치는 확인하지 못했습니다.</p>
      </div>
    </section>
  );
}
