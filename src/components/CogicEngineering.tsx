import type { ReactNode } from "react";
import type { ArchitectureSystemDiagram } from "../data/portfolio";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { EngineeringDetails } from "./EngineeringParts";

const REPO = "https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs";

function Source({ href, children }: { href: string; children: ReactNode }) {
  return <a className="case-engineering__source" href={href} target="_blank" rel="noreferrer">{children} ↗</a>;
}

function Block({ id, label, title, lead, children }: { id: string; label: string; title: string; lead: string; children: ReactNode }) {
  return (
    <article className="cx-block" id={id}>
      <header className="cx-block__head">
        <p className="case-engineering__label">{label}</p>
        <h3>{title}</h3>
        <p className="cx-block__lead">{lead}</p>
      </header>
      <div className="cx-block__body">{children}</div>
    </article>
  );
}

const methods = [
  { name: "기존 · 파일마다 Program 생성", time: "66.8–80.0초", result: "기준", verdict: "기준" },
  { name: "oldProgram만 전달", time: "90.5초", result: "같음", verdict: "제외" },
  { name: "Program + TypeChecker 공유", time: "9.2–9.6초", result: "다름", verdict: "제외" },
  { name: "SourceFile 재사용 + 새 해석", time: "12.2–12.6초", result: "같음", verdict: "선택", chosen: true },
];

const routeRows = [
  { kind: "효과", metric: "무관한 노드와의 교차", change: "감소 (9개 그래프 중 8개)" },
  { kind: "부작용", metric: "선 겹침", change: "+10–220%" },
  { kind: "부작용", metric: "꺾임", change: "1.6–16배" },
  { kind: "부작용", metric: "경로 길이", change: "+1–15%" },
];

export function CogicEngineering({ diagram }: { diagram?: ArchitectureSystemDiagram }) {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>분석과 탐색을 위한 설계</h2>
          <p className="case-section-description">정확성, 분석 성능, 그래프 가독성을 각각 검증하고 한계를 기록했습니다.</p>
        </div>

        {/* ── Accuracy ─────────────────────────────── */}
        <Block id="accuracy" label="01 / Accuracy" title="속도보다 분석 결과의 일관성을 선택했다" lead="잘못된 관계를 빠르게 제공하는 도구는 오히려 코드 이해를 방해합니다. 분석 구조를 바꾸면서 속도와 결과를 함께 비교했습니다.">
          <div className="cx-sub">
            <h4>분석 구조 비교 <small>Vite 실험</small></h4>
            <div className="cx-table" role="table" aria-label="분석 구조별 시간, 결과, 판단">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">방법</span><span role="columnheader">분석 시간</span><span role="columnheader">결과</span><span role="columnheader">판단</span>
              </div>
              {methods.map((m) => (
                <div className={`cx-table__row${m.chosen ? " is-chosen" : ""}`} role="row" key={m.name}>
                  <span role="cell">{m.name}</span><span role="cell">{m.time}</span><span role="cell">{m.result}</span><span role="cell">{m.verdict}</span>
                </div>
              ))}
            </div>
            <p className="cx-note">가장 빠른 방식은 일부 호출 관계와 함수 소유자 정보를 바꿨습니다. 결과가 같은 방식 중 빠른 구조를 선택했습니다.</p>
          </div>

          <div className="cx-sub">
            <h4>Hono 호출 경로 복구 <small>수정 전후</small></h4>
            <div className="cx-chains">
              <div className="cx-chain cx-chain--before" role="img" aria-label="수정 전: request와 fetch 사이 호출 누락, fetch에서 #dispatch로 가는 private 노드와 호출 누락, compose의 호출 소유자가 파일 노드">
                <span className="cx-chain__tag">수정 전</span>
                <ol>
                  <li className="cx-node">request</li>
                  <li className="cx-link is-missing"><span>호출·전달 누락</span></li>
                  <li className="cx-node">fetch</li>
                  <li className="cx-link is-missing"><span>private 노드·호출 누락</span></li>
                  <li className="cx-node is-absent">#dispatch</li>
                  <li className="cx-link is-missing"><span>소유자 = 파일 노드</span></li>
                  <li className="cx-node">compose</li>
                </ol>
              </div>
              <div className="cx-chain cx-chain--after" role="img" aria-label="수정 후: request, fetch, #dispatch, compose가 호출과 인자 전달로 연결됨">
                <span className="cx-chain__tag">수정 후</span>
                <ol>
                  <li className="cx-node">request</li>
                  <li className="cx-link"><span>env · executionCtx</span></li>
                  <li className="cx-node">fetch</li>
                  <li className="cx-link"><span>request · env · executionCtx</span></li>
                  <li className="cx-node">#dispatch</li>
                  <li className="cx-link"><span>middleware · onError · onNotFound</span></li>
                  <li className="cx-node">compose</li>
                </ol>
              </div>
            </div>
            <dl className="cx-facts">
              <div><dt>노드</dt><dd>36 → 40</dd></div>
              <div><dt>엣지</dt><dd>84 → 124</dd></div>
              <div><dt>기존 노드 36개</dt><dd>ID·속성 동일</dd></div>
            </dl>
          </div>

          <p className="cx-foot">고정된 Hono commit(TS/JS 315개 파일)의 사후 진단입니다. 전체 정확도나 새 오탐이 없다는 증명이 아니며, 독립적인 사람의 정답 검토는 완료되지 않았습니다. <Source href={`${REPO}/thesis-experiments/p14-call-ownership-fix/before-after.md`}>P14 수정 전후 기록</Source></p>
        </Block>

        {/* ── Performance ──────────────────────────── */}
        <Block id="performance" label="02 / Performance" title="같은 결과를 유지하며 분석 비용을 줄였다" lead="변하지 않은 파일은 재사용하되, 편집 중인 코드의 분석 결과는 바뀌지 않아야 합니다.">
          <div className="cx-hero-metric">
            <p className="cx-hero-metric__label">활성 편집 분석 시간 · 중앙값</p>
            <div className="cx-hero-metric__main">
              <div className="cx-compare" role="img" aria-label="캐시 없음 772.11밀리초, SourceFile 캐시 223.02밀리초, 71.1퍼센트 감소">
                <div className="cx-compare__row">
                  <span className="cx-compare__name">캐시 OFF</span>
                  <span className="cx-compare__bar"><i style={{ width: "100%" }} /></span>
                  <strong>772.11 ms</strong>
                </div>
                <div className="cx-compare__row is-after">
                  <span className="cx-compare__name">SourceFile 캐시</span>
                  <span className="cx-compare__bar"><i style={{ width: `${(223.02 / 772.11) * 100}%` }} /></span>
                  <strong>223.02 ms</strong>
                </div>
              </div>
              <p className="cx-hero-metric__delta">−71.1%</p>
            </div>
            <dl className="cx-hero-metric__checks">
              <div><dt>4,410건</dt><dd>정규화 결과 해시 비교</dd></div>
              <div><dt>0건</dt><dd>캐시 ON/OFF 불일치</dd></div>
            </dl>
            <p className="cx-hero-metric__cond">2026.10.30 · Group B · Node 22 · 단일 환경의 analyzer 측정입니다. UI 응답 시간이 아닙니다.</p>
          </div>

          <ol className="cx-steps" aria-label="분석 시간이 줄어든 이유">
            <li><strong>변하지 않은 의존성</strong><span>파싱된 SourceFile을 재사용합니다.</span></li>
            <li><strong>편집 중인 파일</strong><span>저장 전 내용도 항상 최신 텍스트로 다시 해석합니다.</span></li>
            <li><strong>결과 검증</strong><span>캐시 ON/OFF 결과를 정규화 해시로 비교합니다.</span></li>
          </ol>

          <EngineeringDetails summary="다른 조건의 실험과 캐시 한계" sources={[{ label: "EXP-02 측정 기록", href: `${REPO}/thesis-experiments/exp02-results.md` }, { label: "렌더러 비교 기록", href: "https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/P16_HANDOFF.md" }]}>
            <div className="cx-table cx-table--exp" role="table" aria-label="실험 조건별 성능 결과">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">실험</span><span role="columnheader">결과</span><span role="columnheader">해석 범위</span>
              </div>
              <div className="cx-table__row" role="row">
                <span role="cell">Vite 깊이 2</span>
                <span role="cell">65.6초 → 11.1초 (5.9×)</span>
                <span role="cell">활성 편집 실험과 다른 대상·조건이라 합산·비교하지 않습니다.</span>
              </div>
              <div className="cx-table__row" role="row">
                <span role="cell">확대·축소 화면</span>
                <span role="cell">21.3 → 105 FPS</span>
                <span role="cell">React Flow와 WebGL 시제품을 Vite 그래프로 비교한 3회 중앙값입니다. 확대한 상태의 이동은 92.4 → 82.1 FPS로 느려져, 고친 뒤 기본값으로 바꿨습니다.</span>
              </div>
              <div className="cx-table__row" role="row">
                <span role="cell">동일 요청 반복</span>
                <span role="cell">−99.5%</span>
                <span role="cell">Full Result Cache가 hit되는 최적 조건이며 일반 편집 성능이 아닙니다.</span>
              </div>
            </div>
            <p className="cx-note"><strong>캐시의 한계</strong> 변하지 않은 의존성만 재사용하며, 고정 용량(실험 버전 기본 800개)을 넘는 작업에서는 적중률이 낮아집니다. 합성 workspace에서는 오히려 10–17% 느려진 사례도 확인했습니다.</p>
          </EngineeringDetails>
        </Block>

        {/* ── Readability ──────────────────────────── */}
        <Block id="readability" label="03 / Readability" title="빨라져도 이해되지 않았다" lead="그래프를 빠르게 그리는 것만으로는 복잡한 코드가 이해되지 않았습니다. 여러 방법을 비교하며 무엇을 채택할지 판단했습니다.">
          <ol className="cx-path" aria-label="가독성 개선의 발전 흐름">
            <li><b>01</b><strong>접고 펼치기</strong><span>폴더·파일을 묶어 정보량을 줄임</span></li>
            <li><b>02</b><strong>WebGL</strong><span>큰 그래프를 표현하며 질문이 바뀜</span></li>
            <li><b>03</b><strong>Semantic Zoom</strong><span>가까울수록 구체적인 관계를 표시</span></li>
          </ol>

          <ol className="cx-levels" aria-label="같은 그래프, 다른 정보 밀도: Semantic Zoom 4단계">
            <li><span>Folder</span><strong>app</strong></li>
            <li><span>File</span><strong>order.ts</strong></li>
            <li><span>Symbol</span><strong>placeOrder()</strong></li>
            <li><span>Detail</span><strong>cart: Cart</strong></li>
          </ol>

          <div className="cx-sub">
            <h4>연결선 경로 비교 <small>구현상 측정 · 라이브 9개 그래프</small></h4>
            <div className="cx-table cx-table--route" role="table" aria-label="개선 경로(refined)의 기본 경로(canonical) 대비 변화">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">구분</span><span role="columnheader">개선(refined) 경로의 변화</span><span role="columnheader">기본 경로 대비</span>
              </div>
              {routeRows.map((r) => (
                <div className={`cx-table__row${r.kind === "효과" ? " is-gain" : ""}`} role="row" key={r.metric}>
                  <span role="cell">{r.kind}</span><span role="cell">{r.metric}</span><span role="cell">{r.change}</span>
                </div>
              ))}
              <div className="cx-table__row cx-table__row--verdict" role="row">
                <span role="cell">최종 선택</span><span role="cell">기존(canonical) 경로를 기본값으로 유지</span><span role="cell">개선 경로는 비교 대상으로 보존</span>
              </div>
            </div>
            <p className="cx-foot">사용자 검토 없이 기본값을 바꾸지 않았습니다. 과거 기록이며 새 비교나 보편적인 순위가 아닙니다. <Source href={`${REPO}/p18/p18g/FINAL-ROUTING-POLICY.md`}>경로 비교 기록</Source></p>
          </div>

          <div className="cx-split" aria-label="공개 릴리스와 연구 중인 기능 구분">
            <section>
              <p className="cx-split__tag">공개 릴리스 · v0.3.0</p>
              <ul>
                <li><strong>4단계 Semantic Zoom</strong> 배율 기준 전환 · WebGL 기능</li>
                <li><strong>Multi-Focus</strong> 비공식 피드백으로 개선</li>
                <li><strong>Architecture Health</strong> 비공식 피드백으로 추가</li>
              </ul>
            </section>
            <section className="is-research">
              <p className="cx-split__tag">연구 중 · 릴리스 미반영</p>
              <h4>Adaptive Semantic Zoom</h4>
              <ul>
                <li><strong>정식 사용자 평가</strong> IRB 승인을 받아 진행 중이며, 지금까지의 피드백에서 고정 배율 대신 정보량과 실제 가독성을 기준으로 전환하는 개선 방향을 도출했습니다.</li>
                <li><strong>구현상 실험</strong> 별도 개발 기록에서 9개 시나리오의 Symbol·File·Folder 접근을 확인했으나 Folder 진입 크기는 개선 과제로 남았습니다.</li>
              </ul>
              <p className="cx-split__caveat">생성자와 전달 값(Props) 표현도 의견을 반영해 다시 설계하고 있습니다. 최종 연구 결과와 사용자 효과는 확정되지 않았으며 공개 릴리스에도 반영되지 않았습니다.</p>
            </section>
          </div>
        </Block>

        {diagram ? (
          <details className="case-engineering__architecture" id="architecture">
            <summary>시스템 구조 보기 <span aria-hidden="true">+</span></summary>
            <p>Extension Host가 분석을 수행하고, Webview와 타입이 정의된 메시지로 결과와 원본 이동 요청을 주고받습니다.</p>
            <p className="case-diagram-hint">다이어그램은 좌우로 스크롤할 수 있습니다.</p>
            <ArchitectureDiagram diagram={diagram} />
          </details>
        ) : null}
      </div>
    </section>
  );
}
