import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";

const repo = "https://github.com/ppsssj/Traffic-Noise-Prediction-System/blob/e7930812a89fadf2a1c6e3f64055f472d289522c/";
const IMG = "/assets/TrafficNoisePredictionSystem/";

const trainFlow = [
  { label: "원본 JSON", sub: "환경 · GPS · 녹음 · dB 메타데이터" },
  { label: "전처리", sub: "필수값 결측 제거 · 항공기·헬리콥터 제외" },
  { label: "특성 구성", sub: "시간 sin/cos · 거리 log · 환경 교차" },
  { label: "교통수단별 학습", sub: "CatBoost 회귀 3개 · 80:20 분할" },
  { label: "모델 저장", sub: "교통수단별 .pkl" },
];

const serveFlow = [
  { label: "Flask API", sub: "모델 로드 · 입력 특성 구성 · 예측" },
  { label: "React + Leaflet", sub: "위치 · 날씨 · 교통수단 입력" },
  { label: "Recharts", sub: "24시간 예측 · 주요 기여도 Top-5" },
];

const python = [
  ["데이터 처리", "json · glob · pandas · NumPy", "JSON 메타데이터를 병합하고 결측을 제거한 뒤, 시간(sin/cos)·거리(log)·환경 교차 특성을 생성"],
  ["모델링", "scikit-learn · CatBoost · joblib", "교통수단별 CatBoostRegressor 학습, 80:20 분할과 MAE·R² 계산, 모델을 .pkl로 저장"],
  ["서비스", "Flask · flask-cors", "모델 로드와 예측·기여도 API 3개, 서울 좌표 검증, 누락된 입력의 서버 기본값 보강"],
];

const charts = [
  { src: "Traffic-Noise-Prediction-System2.png", w: 798, h: 502, name: "자동차", top: "longitude · subCategory · duration · areaUse · category_03" },
  { src: "Traffic-Noise-Prediction-System3.png", w: 826, h: 519, name: "이륜자동차", top: "duration · latitude · subCategory · hour_group · sin_hour" },
  { src: "Traffic-Noise-Prediction-System4.png", w: 931, h: 585, name: "열차", top: "duration · district · cos_hour · place · areaUse" },
];

const research = [
  ["논문", "시계열 데이터 분석 기반 서울시 교통·소음 예측 및 원인 분석 플랫폼 개발", "박성진 · 송유정 (공저, 제1저자) · 2025 한국데이터사이언스학회 동계 종합학술대회 논문집"],
  ["수상", "최우수 논문상", "2025 한국데이터사이언스학회 · 2025.12"],
  ["수상", "장려상", "2025 BLEP 데이터 활용 경진대회 · 2025.11"],
];

function Flow({ steps, tone = "light", label, terse = false }: { steps: { label: string; sub: string }[]; tone?: "light" | "dark"; label: string; terse?: boolean }) {
  return (
    <div className="cx-flowrow">
      <span className="cx-flowrow__tag">{label}</span>
      <ol className={`cx-flow cx-flow--${tone}${terse ? " cx-flow--terse" : ""}`}>
        {steps.map((step) => (
          <li key={step.label}><strong>{step.label}</strong><small>{step.sub}</small></li>
        ))}
      </ol>
    </div>
  );
}

export function TrafficNoiseImplementation() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Core Implementation</p>
          <h2 id="experience-title">데이터에서 지도 위의 예측까지</h2>
          <p className="case-section-description">모델 학습부터 API, 지도 화면까지의 흐름과 결과를 정리했습니다.</p>
        </div>

        <Block id="pipeline" label="01 / Data → Service" title="소음 데이터를 모델로, 모델을 서비스로" lead="비정형 교통 소음 메타데이터를 학습용 특성으로 변환하고, 교통수단별 예측 모델을 서비스로 연결했습니다.">
          <div className="cx-flowrows">
            <Flow label="학습 · Python" steps={trainFlow} tone="dark" />
            <Flow label="서비스" steps={serveFlow} />
          </div>

          <div className="cx-sub">
            <h4>Python으로 구현한 부분</h4>
            <div className="cx-table cx-table--python" role="table" aria-label="Python으로 구현한 데이터 처리, 모델링, 서비스">
              {python.map(([name, libs, what]) => (
                <div className="cx-table__row" role="row" key={name}><span role="cell">{name}<small>{libs}</small></span><span role="cell">{what}</span></div>
              ))}
            </div>
            <p className="cx-note">교통수단마다 소음 특성이 달라 모델을 따로 학습했습니다. 학습과 예측의 입력 컬럼 순서와 범주형 정의는 <code>feature_list.json</code>, <code>cat_cols.json</code>으로 고정해 서로 어긋나지 않게 했습니다.</p>
          </div>

          <figure className="cx-shot cx-shot--map">
            <img src={`${IMG}Traffic Noise Prediction System.png`} width={945} height={487} loading="lazy" alt="서울 지도와 시간대별 소음 예측, 원인 분석 패널이 보이는 화면" />
            <figcaption>지도의 마커를 옮기면 API를 호출해 0~23시 예측 곡선과 주요 기여도(Top-5)가 갱신됩니다. 좌표는 서울 범위만 허용합니다.</figcaption>
          </figure>

          <Details
            summary="학습 설정과 전체 파이프라인 그림"
            sources={[
              { label: "학습 코드", href: `${repo}AI-Backend/noise_predictor_advaced.py` },
              { label: "예측 API 소스", href: `${repo}AI-Backend/app.py` },
              { label: "프로젝트 README", href: `${repo}readme.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>학습 코드의 CatBoostRegressor 설정은 iterations 1000, depth 8입니다. 교통수단별 데이터가 부족하면 해당 모델은 건너뜁니다.</li>
              <li>백엔드와 프런트엔드는 따로 실행할 수 있습니다.</li>
            </ul>
            <img className="cx-paperfig" src={`${IMG}Traffic-Noise-Prediction-System1.png`} width={831} height={964} loading="lazy" alt="원본 JSON에서 전처리, 교통수단별 CatBoost 모델, 특성 중요도, React UI로 이어지는 논문의 파이프라인 그림" />
          </Details>
        </Block>

        <Block id="result" label="02 / Result" title="예측값을 넘어, 영향 요인을 이해하도록" lead="특성 중요도와 개별 예측의 기여도를 함께 제공해 모델이 어떤 정보를 활용하는지 살펴볼 수 있습니다.">
          <div className="cx-charts">
            {charts.map((chart) => (
              <figure key={chart.name}>
                <img src={`${IMG}${chart.src}`} width={chart.w} height={chart.h} loading="lazy" alt={`${chart.name} 모델의 Top-15 특성 중요도 막대그래프`} />
                <figcaption><b>{chart.name}</b>상위 5개 · {chart.top}</figcaption>
              </figure>
            ))}
          </div>
          <p className="cx-caution"><strong>해석 범위</strong> 특성 중요도와 SHAP 기여도는 모델이 예측에 활용한 정도를 보여 주는 것으로, 실제 소음 원인의 인과관계를 검증한 결과가 아닙니다. 시간대를 선택하면 CatBoost SHAP 기여도의 절댓값 상위 5개를 확인할 수 있습니다.</p>
          <p className="cx-foot">학습 코드에 80:20 분할과 MAE·R² 계산이 포함되어 있습니다. 확보한 자료에서 검증된 성능 수치는 확인하지 못해 기재하지 않았습니다. 논문도 특성 중요도 분석을 중심으로 하며 예측 성능 수치를 싣지 않았습니다.</p>
        </Block>

        <Block id="research" label="03 / Research" title="논문과 수상" lead="연구 결과는 논문으로 정리했고, 같은 시스템으로 대회와 학회에서 수상했습니다.">
          <div className="cx-table cx-table--research" role="table" aria-label="논문과 수상">
            {research.map(([kind, title, meta]) => (
              <div className="cx-table__row" role="row" key={title}><span role="cell">{kind}</span><span role="cell"><b>{title}</b></span><span role="cell">{meta}</span></div>
            ))}
          </div>
          <p className="cx-foot">
            <a className="case-engineering__source" href="/data/docs/thesis/2025박성진데이터사이언스학회동계.pdf" target="_blank" rel="noreferrer">논문 PDF ↗</a>
            <a className="case-engineering__source" href="https://www.manuscriptlink.com/society/kds/conference/kads2025_winter/notice/article/1290" target="_blank" rel="noreferrer">학회 논문집 공지 ↗</a>
            수상명은 저장소 README의 표기를 따랐습니다. 대회의 팀 구성과 개인 역할은 확인하지 못했습니다.
          </p>
        </Block>
      </div>
    </section>
  );
}
