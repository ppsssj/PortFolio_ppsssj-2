import type { ArchitectureSystemDiagram } from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";

export function CogicEngineering({ diagram }: { diagram?: ArchitectureSystemDiagram }) {
  return (
    <section className="project-case-section cogic-engineering" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>분석과 탐색을 위한 설계</h2>
          <p className="cogic-section-description">정확성, 분석 성능, 그래프 가독성을 각각 검증하고 한계를 기록했습니다.</p>
        </div>
        <div className="cogic-engineering__items">
          <article id="accuracy">
            <p className="cogic-engineering__label">01 / Accuracy</p>
            <h3>관계 분석의 정확성</h3>
            <p>TypeScript의 Program과 TypeChecker로 선언과 관계를 분석하고, 테스트 사례와 실제 프로젝트에서 누락을 추적했습니다. Hono 사례에서 호출 누락과 소유자 오귀속을 재현해 별도로 조사했습니다.</p>
            <p className="cogic-engineering__evidence">Hono·Vite 과제의 도구 비교에서는 성공과 실패가 함께 기록됐습니다. P14 감사의 독립적인 사람 정답 검토와 현재 버전의 공식 정확도 평가는 완료되지 않았습니다.</p>
          </article>
          <article id="performance">
            <p className="cogic-engineering__label">02 / Performance</p>
            <h3>편집 중 분석 비용</h3>
            <p>변하지 않은 의존성의 SourceFile을 재사용했습니다. 2026-10-30 활성 편집 실험에서 analyzer 중앙값은 772.11ms에서 223.02ms로 71.1% 감소했습니다.</p>
            <p className="cogic-engineering__evidence">Group B, Node 22, 단일 환경의 분석 시간이며 UI 응답 시간은 아닙니다. 캐시 용량을 넘는 합성 작업에서는 오히려 느려진 조건도 있었습니다.</p>
          </article>
          <article id="readability">
            <p className="cogic-engineering__label">03 / Readability</p>
            <h3>그래프의 정보 밀도</h3>
            <p>Semantic Zoom은 배율에 따라 폴더·파일·심볼·상세 단계로 정보를 조절합니다. 선 경로 대안도 실험했지만 교차 감소와 선 겹침·계산 비용 사이의 상충을 고려해 기존 경로를 기본값으로 유지했습니다.</p>
            <p className="cogic-engineering__evidence">자동화된 비교는 사람의 이해도나 생산성을 측정하지 않았습니다. 사용자 연구는 아직 완료되지 않았습니다.</p>
          </article>
        </div>
        {diagram ? (
          <details className="cogic-engineering__architecture" id="architecture">
            <summary>시스템 구조 보기 <span aria-hidden="true">+</span></summary>
            <p>Extension Host가 분석을 수행하고, Webview와 타입이 정의된 메시지로 결과와 원본 이동 요청을 주고받습니다.</p>
            <p className="cogic-diagram-hint">다이어그램은 좌우로 스크롤할 수 있습니다.</p>
            <ArchitectureDiagram diagram={diagram} />
          </details>
        ) : null}
      </div>
    </section>
  );
}
