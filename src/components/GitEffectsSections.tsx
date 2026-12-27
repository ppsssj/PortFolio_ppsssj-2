export function GitEffectsIdea() {
  return (
    <section className="project-case-section" id="approach">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Idea</p>
          <h2>개발 일상에 더하는 작은 즐거움</h2>
          <p className="case-section-description">효율을 높이려는 도구가 아니라, 잠깐 웃고 가는 도구입니다.</p>
        </div>
        <div className="case-idea">
          <p>개발하다 보면 git commit, push, pull을 자주 반복합니다. 명령이 끝나고 남는 건 터미널의 글자뿐입니다.</p>
          <p>그 순간에 작고 귀여운 캐릭터가 나타나 인사해 주면 어떨까요? Git Effects는 이 가벼운 상상에서 시작했습니다.</p>
          <p>개발 속도를 높이거나 문제를 해결하는 도구는 아닙니다. 익숙한 VS Code 안에서 잠깐 숨을 돌리고 미소 지을 수 있는, 작은 힐링 포인트를 목표로 했습니다.</p>
        </div>
        <ol className="case-solution-points" aria-label="Git Effects의 매력">
          <li>
            <span>01</span>
            <h4>콕, 하고 나타나요</h4>
            <p>push, pull, commit을 하면 오른쪽 패널에 캐릭터가 미끄러져 들어와 인사하고, 잠시 뒤 스르륵 사라집니다. 작업 흐름은 끊지 않습니다.</p>
          </li>
          <li>
            <span>02</span>
            <h4>내 취향대로 골라요</h4>
            <p>캐릭터 10종 중에서 마음에 드는 친구를 고르고, push·pull·commit·error마다 어떤 동작을 할지도 정할 수 있습니다.</p>
          </li>
          <li>
            <span>03</span>
            <h4>누구나 설치할 수 있어요</h4>
            <p>작은 아이디어를 VS Code Marketplace에 공개했습니다. 확장 탭에서 git-effects를 검색해 설치하면 됩니다.</p>
          </li>
        </ol>
      </div>
    </section>
  );
}

export function GitEffectsDemo() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Demo</p>
          <h2 id="experience-title">이렇게 나타나요</h2>
          <p className="case-section-description">실제로 동작하는 모습을 GIF로 담았습니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>Commit</h3>
              <p>커밋을 하면 캐릭터가 나타나 작업이 끝났다고 알려 줍니다.</p>
            </div>
            <img className="case-video" src="/assets/GitEffects/git_effect.gif" width={1280} height={693} loading="lazy" alt="VS Code에서 git commit을 하면 캐릭터가 나타나는 모습" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>Push</h3>
              <p>push가 끝나면 이번에도 캐릭터가 찾아옵니다. 패널은 포커스를 가져가지 않아서 하던 일을 계속할 수 있어요.</p>
            </div>
            <img className="case-video" src="/assets/GitEffects/git_effect2.gif" width={1280} height={693} loading="lazy" alt="VS Code에서 git push를 하면 캐릭터가 나타나는 모습" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>캐릭터와 동작 고르기</h3>
              <p>명령 팔레트(Ctrl+Shift+P)에서 Git Effects: Select Character를 실행하면 캐릭터를 고를 수 있습니다.</p>
              <p>Push, Pull, Commit, Error마다 Pop, Jump + Spin, Nod, Shake No 같은 동작을 정하고 Preview로 미리 볼 수 있어요.</p>
            </div>
            <img className="case-video case-video--portrait" src="/assets/GitEffects/Git_Effect_CharacterSelect.png" width={707} height={935} loading="lazy" alt="캐릭터 선택 화면에서 Push, Pull, Commit, Error 동작을 고르는 모습" />
          </article>
        </div>
        <p className="case-media-note">GIF와 이미지는 저장소 README의 데모 자료입니다. 이후 버전의 화면과 다를 수 있습니다.</p>
      </div>
    </section>
  );
}
