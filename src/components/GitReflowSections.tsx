import { EngineeringDetails as Details, EngineeringSummary as Summary } from "./EngineeringParts";

const repo = "https://github.com/ppsssj/git-reflow/blob/d0f0a5cac7ac34571daae881d956b744cc94c031/";

export function GitReflowEngineering() {
  return (
    <section className="project-case-section case-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>바뀌는 GitHub 화면에 템플릿을 입히는 방법</h2>
          <p className="case-section-description">남의 서비스 화면 위에서 동작하는 확장이 마주한 문제와 현재의 한계를 기록했습니다.</p>
        </div>
        <article className="case-eng-block" id="dom">
          <p className="case-engineering__label">Extension</p>
          <h3>GitHub DOM 변화에 견디는 적용 로직</h3>
          <Summary
            problem="GitHub의 화면 구조는 사용자가 통제할 수 없고 자주 바뀝니다. 화면이 다시 그려지면 적용한 스타일이 사라지거나 어긋날 수 있습니다."
            solution="경로와 DOM으로 현재 화면(Home, 저장소, 프로필)을 판별하고, 블록마다 selector 후보 목록을 순서대로 시도해 요소를 찾습니다. MutationObserver로 DOM 변화를 감지해 짧은 지연 뒤 다시 적용하되 재진입을 막고, 스타일은 body 클래스 아래로 범위를 한정했습니다. 템플릿은 공유 스키마 검증을 거쳐 저장하고 적용합니다."
            result="Home, 저장소 README, 프로필 세 화면에 템플릿을 적용합니다."
          />
          <Details
            summary="구현 범위와 한계"
            sources={[
              { label: "확장 content script", href: `${repo}Extension%20App/content.js` },
              { label: "공유 스키마", href: `${repo}packages/shared/src/templateSchema.js` },
              { label: "백엔드 README", href: `${repo}web/BE/README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>GitHub 마크업이 바뀌면 selector를 보강해야 합니다. 저장소의 개발 메모도 이를 전제로 합니다.</li>
              <li>확장은 개발자 모드의 Load unpacked로 설치하는 형태이며, Chrome Web Store 게시 여부는 확인되지 않았습니다.</li>
              <li>백엔드는 Node.js와 SQLite로 구성했고 Google ID 토큰 검증, 세션 만료(기본 7일), 요청 제한, CORS 허용 목록을 적용했습니다.</li>
              <li>자동 테스트와 성능 측정은 저장소에서 확인하지 못했습니다. 확장 README는 Home 화면 중심 설명으로 현재 구현보다 오래되었습니다.</li>
            </ul>
          </Details>
        </article>
      </div>
    </section>
  );
}

export function GitReflowExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">만들고, 적용하고, 공유합니다</h2>
          <p className="case-section-description">웹에서 만든 템플릿이 실제 GitHub 화면이 됩니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>템플릿 에디터</h3>
              <p>GitHub 화면을 영역별로 나누고, 블록을 숨기거나 옮기며 색과 배경, 간격을 조정합니다.</p>
            </div>
            <img className="case-video" src="/assets/git-reflow/gitreflow_templates_edit.webp" width={1920} height={1624} loading="lazy" alt="Git Reflow 템플릿 에디터 화면" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>실제 GitHub에 적용</h3>
              <p>저장한 템플릿을 Chrome 확장이 불러와 GitHub Home에 적용합니다. 저장소 README와 프로필 화면도 같은 방식으로 꾸밉니다.</p>
            </div>
            <img className="case-video" src="/assets/git-reflow/github_home.jpg" width={1920} height={1569} loading="lazy" alt="템플릿이 적용된 GitHub Home 화면" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>Template Network</h3>
              <p>다른 사용자가 공개한 템플릿을 둘러보고, 미리 본 뒤 내 라이브러리로 가져옵니다.</p>
            </div>
            <img className="case-video" src="/assets/git-reflow/gitreflow_network_list.webp" width={1920} height={1001} loading="lazy" alt="공개 템플릿을 탐색하는 Template Network 화면" />
          </article>
        </div>
        <p className="case-media-note">화면은 저장소 README의 스크린샷입니다.</p>
      </div>
    </section>
  );
}
