export function TrafficNoiseImplementation() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Core Implementation</p>
          <h2 id="experience-title">데이터에서 지도 위의 예측까지</h2>
          <p className="case-section-description">모델 학습부터 API, 지도 화면까지의 흐름입니다.</p>
        </div>
        <div className="case-features">
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>지도에서 24시간 예측</h3>
              <p>지도의 마커를 옮기면 API를 호출해 0~23시 예측 곡선과 주요 영향 요인(Top-5)이 즉시 갱신됩니다. 좌표는 서울 범위만 허용합니다.</p>
            </div>
            <img className="case-video" src="/assets/TrafficNoisePredictionSystem/Traffic Noise Prediction System.png" width={945} height={487} loading="lazy" alt="지도와 시간대별 소음 예측, 원인 분석 패널이 보이는 화면" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>데이터 처리와 모델 파이프라인</h3>
              <p>JSON 메타데이터에서 항공기·헬리콥터 같은 이상 신호를 제외하고, 시간(sin/cos)·거리(log)·도시 환경·날씨 특성을 만든 뒤 교통수단별로 CatBoost 모델을 학습합니다.</p>
            </div>
            <img className="case-video case-video--portrait" src="/assets/TrafficNoisePredictionSystem/Traffic-Noise-Prediction-System1.png" width={831} height={964} loading="lazy" alt="원본 JSON에서 전처리, 교통수단별 CatBoost 모델, 특성 중요도, React UI로 이어지는 파이프라인 그림" />
          </article>
          <article className="case-feature">
            <div className="case-feature__copy">
              <h3>무엇이 소음에 영향을 줄까</h3>
              <p>교통수단별 Top-15 특성 중요도로 거리, 시간, 위치, 도시 환경의 기여를 비교합니다. 그림은 자동차 모델입니다.</p>
            </div>
            <img className="case-video" src="/assets/TrafficNoisePredictionSystem/Traffic-Noise-Prediction-System2.png" width={798} height={502} loading="lazy" alt="자동차 모델의 Top-15 특성 중요도 막대그래프" />
          </article>
        </div>
        <div className="case-notes">
          <article>
            <h3>서빙 방식</h3>
            <p>Flask API가 교통수단별 모델(.pkl)을 불러오고, 입력 컬럼 순서와 범주형 정의를 JSON 스키마로 고정해 학습과 예측의 입력이 어긋나지 않게 했습니다. 백엔드와 프런트엔드는 따로 실행할 수 있습니다.</p>
          </article>
          <article>
            <h3>논문</h3>
            <p>시계열 데이터 분석 기반 서울시 교통·소음 예측 및 원인 분석 플랫폼 개발 · 2025 한국데이터사이언스학회 동계 종합학술대회 논문집(공저). 논문은 특성 중요도 분석을 중심으로 하며 예측 성능 수치는 이 페이지에 싣지 않았습니다.</p>
          </article>
        </div>
        <p className="case-media-note">화면과 그림은 저장소 README와 논문의 자료입니다.</p>
      </div>
    </section>
  );
}
