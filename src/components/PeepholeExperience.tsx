const steps = ["프런트엔드·백엔드 후보 선택", "비민감 환경 변수 입력", "Run full-stack preview", "한 origin에서 /api 라우팅", "Stop full-stack preview"];

export function PeepholeExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">프리뷰 경험</h2>
          <p className="case-section-description">GitHub 저장소 화면에서 분석하고 Side Panel에서 결과를 확인합니다. 아래 미리보기는 원격 실행을 운영하던 때의 화면과 흐름이며, 현재는 저장소 분석만 쓸 수 있습니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>분석과 정적 프리뷰</h3>
              <p>framework, package manager, build plan, blocker를 근거와 함께 보여줍니다. 운영 당시에는 지원되는 대상의 정확한 commit을 빌드해 Side Panel에서 바로 확인했습니다.</p>
              <p>이 시연은 정적 프리뷰입니다. 풀스택 프리뷰는 포함하지 않습니다.</p>
            </div>
            <img className="case-video" src="/assets/Peephole/peephole-demo.gif" width={960} height={510} loading="lazy" alt="Peephole이 GitHub 저장소를 분석하고 정적 프리뷰를 Side Panel에 표시하는 시연" />
          </article>
        </div>
        <div className="case-notes">
          <article>
            <h3>풀스택 프리뷰</h3>
            <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
            <p>공개할 수 있는 풀스택 시연 자료가 아직 없어 흐름으로 설명합니다.</p>
          </article>
          <article>
            <h3>지원 범위 밖의 저장소</h3>
            <p>backend, secret, monorepo처럼 계약 밖의 조건은 숨은 fallback 없이 분석 결과와 blocker 이유로 표시합니다. 사용자는 실행하지 못하는 이유를 바로 확인하고 다음 행동을 결정할 수 있습니다.</p>
          </article>
        </div>
      </div>
    </section>
  );
}
