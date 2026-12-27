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
            <p className="cogic-engineering__result">Hono 호출 관계 복구</p>
            <p>함수형 속성과 private 메서드에서 발생한 호출 누락·소유자 오귀속을 수정했습니다. 고정된 Hono 사례에서 request → fetch → #dispatch → compose 경로와 인자 전달을 확인했습니다.</p>
            <p className="cogic-engineering__evidence"><strong>범위와 한계</strong> 결과를 먼저 본 사후 진단입니다. 전체 정확도나 새 오탐이 없다는 증명은 아니며 독립적인 사람의 정답 검토는 미완료입니다.</p>
            <a className="cogic-engineering__source" href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/p14-call-ownership-fix/before-after.md" target="_blank" rel="noreferrer">P14 수정 전후 기록 ↗</a>
          </article>
          <article id="performance">
            <p className="cogic-engineering__label">02 / Performance</p>
            <h3>편집 중 분석 비용</h3>
            <p className="cogic-engineering__result">−71.1%</p>
            <p>변하지 않은 의존성의 SourceFile을 재사용해 활성 편집 실험의 analyzer 중앙값이 772.11ms에서 223.02ms로 감소했습니다.</p>
            <p className="cogic-engineering__evidence"><strong>측정 조건과 한계</strong> 2026-10-30, Group B, Node 22, 단일 환경의 분석 시간으로 UI 응답 시간이 아닙니다. 동일하게 정규화한 결과 4,410건의 해시 비교에서 불일치는 없었습니다. 캐시 용량을 넘는 합성 작업은 더 느려진 경우도 있었습니다.</p>
            <a className="cogic-engineering__source" href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/exp02-results.md" target="_blank" rel="noreferrer">EXP-02 측정 기록 ↗</a>
          </article>
          <article id="readability">
            <p className="cogic-engineering__label">03 / Readability</p>
            <h3>그래프의 정보 밀도</h3>
            <p className="cogic-engineering__result">4단계 Semantic Zoom</p>
            <p>배율에 따라 폴더·파일·심볼·상세로 정보 밀도를 조절합니다. 동료 피드백을 바탕으로 여러 함수를 함께 선택하는 Multi-Focus를 적용했습니다. 선 경로는 교차 감소와 선 겹침·계산 비용의 상충을 고려해 기존 경로를 기본값으로 유지했습니다.</p>
            <p className="cogic-engineering__evidence"><strong>범위와 한계</strong> 동료 의견은 비공식 피드백이며, 사람의 이해도나 생산성 향상을 측정한 정식 사용자 연구는 아직 완료되지 않았습니다. 경로 비교는 구현상의 측정입니다.</p>
            <a className="cogic-engineering__source" href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/p18/p18g/FINAL-ROUTING-POLICY.md" target="_blank" rel="noreferrer">경로 비교 기록 ↗</a>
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
