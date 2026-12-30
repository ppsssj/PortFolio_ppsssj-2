import { ProjectVideo } from "./ProjectVideo";

export function GraphMindExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">작업 흐름</h2>
          <p className="case-section-description">수식, 직접 조작, AI 요청이 하나의 Studio 안에서 이어집니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>수식과 그래프의 연동</h3>
              <p>수식을 sin(x)*cos(y)에서 cos(y)로 바꾸면 3D 곡면이 다시 계산되어 그려집니다. 범위와 해상도를 바꿔 같은 수식을 여러 시점에서 살펴봅니다.</p>
            </div>
            <ProjectVideo src="/assets/GraphMind/formula-graph-sync.mp4" poster="/assets/GraphMind/formula-graph-sync-poster.jpg" label="수식을 바꾸면 3D 곡면이 다시 그려지는 시연" width={1440} height={682} controls />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>그래프 직접 조작</h3>
              <p>곡면 위에 노드를 놓고 끌어 모양을 바꾸면, 노드에 맞춰 근사한 수식으로 갱신됩니다. 조작은 Undo/Redo로 되돌릴 수 있습니다.</p>
            </div>
            <ProjectVideo src="/assets/GraphMind/direct-manipulation.mp4" poster="/assets/GraphMind/direct-manipulation-poster.jpg" label="곡면 위 노드를 끌어 수식이 갱신되는 시연" width={1440} height={682} controls />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>AI 그래프 조작</h3>
              <p>AI Panel에서 현재 그래프의 설명을 받고, 그래프 조작 탭에서 최대값이나 근 표시를 요청하면 곡면 위에 마커가 표시됩니다.</p>
              <p>AI는 허용된 분석 동작만 실행하며 수식을 직접 바꾸지 않습니다.</p>
            </div>
            <ProjectVideo src="/assets/GraphMind/ai-graph-editing.mp4" poster="/assets/GraphMind/ai-graph-editing-poster.jpg" label="AI Panel에서 그래프를 설명하고 마커를 표시하는 시연" width={1440} height={682} controls />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>Vault에서 이어서 작업</h3>
              <p>저장한 리소스는 태그로 연결된 Vault 그래프에서 탐색하고, Studio에서 다시 열어 같은 상태로 편집합니다.</p>
            </div>
            <img className="case-video" src="/assets/GraphMind/GraphMind_vault.webp" width={1896} height={901} loading="lazy" alt="태그로 연결된 리소스를 보여 주는 GraphMind Vault 그래프 화면" />
          </article>
        </div>
        <p className="case-media-note">시연 영상은 v0.1.0 Release(2026-01-14)의 데모 영상에서 잘라 사용했습니다. 이후 커밋(2026-03)의 변경이 화면에 반영되지 않았을 수 있습니다.</p>
      </div>
    </section>
  );
}
