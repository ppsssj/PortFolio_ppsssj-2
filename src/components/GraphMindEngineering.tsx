import { EngineeringDetails as Details, EngineeringSummary as Summary } from "./EngineeringParts";
import { GraphMindArchitectureDiagram } from "./GraphMindArchitectureDiagram";

const repo = "https://github.com/ppsssj/GraphMind-monorepo/blob/fb2e7eabd2959165c92baf9b97f30400671edfa3/";

export function GraphMindEngineering() {
  return (
    <section className="project-case-section case-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>수식과 시각적 조작을 연결하는 설계</h2>
          <p className="case-section-description">시각화, AI 연동, 풀스택 구조에서 부딪힌 문제와 해결, 현재 구현의 한계를 함께 기록했습니다.</p>
        </div>

        <div className="case-eng-pair">
          <article className="case-eng-block" id="visualization">
            <p className="case-engineering__label">01 / Interactive Visualization</p>
            <h3>수식과 그래프를 양방향으로 연결한 Studio</h3>
            <Summary
              problem="수식으로 만든 그래프는 입력을 고칠 때만 바뀝니다. 그래프의 점을 움직여 보려 해도 수식과 화면이 어긋나고, 2D 함수·3D 곡선·곡면·배열은 표현 방식이 서로 달랐습니다."
              solution="Math.js로 수식을 파싱해 정의역을 샘플링하고 Three.js(React Three Fiber)로 네 가지 리소스를 같은 Studio에서 그립니다. 2D는 편집한 점을 지나는 다항식을 피팅해 입력 수식과 겹쳐 비교하고, 3D는 노드를 끌어 Fit으로 수식에 되돌립니다. 한 번의 드래그를 하나의 Undo/Redo 이력으로 기록합니다."
              result="2D 함수, 3D 곡선, 3D 곡면, 3차원 배열을 하나의 편집 흐름에서 다루고 OBJ로 내보낼 수 있습니다."
            />
            <Details
              summary="구현 범위와 한계"
              sources={[
                { label: "다항식 피팅", href: `${repo}frontend/src/utils/polynomial.js` },
                { label: "프로젝트 README", href: `${repo}README.md` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>2D 보기: 입력 수식(Typed), 피팅 수식(Fit), 둘을 함께 보는 모드</li>
                <li>피팅은 정규방정식과 가우스 소거를 사용합니다. 작은 규모를 가정한 구현이며 높은 차수의 수치 안정성은 검증하지 않았습니다.</li>
                <li>카메라 손 제스처(MediaPipe Hand Landmarker) 입력을 옵션으로 구현했지만 시연 자료는 없습니다.</li>
                <li>렌더링 성능은 측정하지 않았습니다. 상태와 로직이 Studio 페이지 한 파일(약 3,300줄)에 집중돼 있어 분리 정리가 남아 있습니다.</li>
              </ul>
            </Details>
          </article>
          <article className="case-eng-block" id="ai">
            <p className="case-engineering__label">02 / AI Integration</p>
            <h3>자연어 요청을 허용된 동작으로 연결</h3>
            <Summary
              problem="LLM 응답은 자유로운 텍스트라 그대로 그래프 상태에 반영하기 어렵고, 같은 요청도 2D·곡선·곡면마다 필요한 동작이 다릅니다."
              solution="그래프 조작 요청에 현재 탭의 종류, 수식, 범위를 문맥으로 붙여 JSON 명령 하나만 반환하도록 요청합니다. 응답에서 JSON을 추출해 허용 목록 밖의 동작은 버리고, 통과한 명령은 앱의 수치 루틴(극값, 근, 단면, 등고선)으로 계산해 마커로 표시합니다. API 키는 로컬 Node.js 프록시의 환경변수에만 둡니다."
              result="LLM은 허용된 동작을 고르기만 하고, 그래프 상태는 앱이 계산한 결과로만 바뀝니다."
            />
            <Details
              summary="동작 목록과 한계"
              sources={[
                { label: "AI Panel 소스", href: `${repo}frontend/src/components/ai/AIPanel.jsx` },
                { label: "AI 프록시", href: `${repo}frontend/ai-proxy-server.js` },
              ]}
            >
              <ul className="case-engineering__points">
                <li>허용 동작 12개: 최대·최소·근·교점 마커, 마커 지우기, 가까운 점, t·x·y 단면, 접선, z 등고선</li>
                <li>AI는 수식을 직접 수정하지 않습니다. 검증은 동작 이름만 확인하고 인자는 기본값으로 보정합니다.</li>
                <li>설명, 수식 정리, 질문 탭은 일반 응답을 보여 주는 용도입니다. 기록은 브라우저와 History API에 저장합니다.</li>
                <li>프록시는 로컬 개발용(localhost)이며 배포 구성은 없습니다. 응답 정확도와 지연 시간은 측정하지 않았습니다.</li>
              </ul>
            </Details>
          </article>
        </div>

        <article className="case-eng-block" id="architecture">
          <p className="case-engineering__label">03 / Full-stack Architecture</p>
          <h3>React 클라이언트와 Spring Boot API 연계</h3>
          <Summary
            problem="Vault에 저장하는 리소스는 2D 수식, 곡선, 곡면, 배열처럼 구조가 달라, 하나의 API로 목록 표시와 Studio 복원을 모두 만족시켜야 했습니다."
            solution="Java 17·Spring Boot 백엔드가 리소스를 type과 타입별 JSON content로 표현하고, 목록용 요약과 복원용 전체 조회를 나눴습니다. 토큰 기반 AuthFilter와 BCrypt 해시로 API를 보호하고 사용자별로 리소스를 분리했으며, 메타와 내용 수정을 각각의 PATCH로 제공합니다."
            result="Vault 저장에서 Studio 복원까지 곡선·곡면·배열 payload가 보존되는지와 인증 필수 조건을 통합 테스트로 작성했습니다."
          />
          <GraphMindArchitectureDiagram />
          <Details
            summary="저장소와 인증의 한계"
            sources={[
              { label: "백엔드 README", href: `${repo}backend/README.md` },
              { label: "통합 테스트", href: `${repo}backend/src/test/java/com/graphmind/backend/api/VaultFlowIntegrationTest.java` },
              { label: "AuthFilter", href: `${repo}backend/src/main/java/com/graphmind/backend/config/AuthFilter.java` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>저장소는 메모리 기반이라 서버를 재시작하면 데이터가 사라집니다. AI 기록만 JSON 파일에 저장합니다. DB 영속화는 로드맵입니다.</li>
              <li>토큰은 UUID를 메모리에 보관하며 만료와 갱신이 없습니다. JWT·권한 정책 고도화도 로드맵입니다.</li>
              <li>Spring Boot 4.0.1, Gradle. 이번 정리에서 테스트를 다시 실행하지는 않았습니다.</li>
            </ul>
          </Details>
        </article>
      </div>
    </section>
  );
}
