import { useId, useRef, useState, type KeyboardEvent } from "react";

import { CarScopeJourney } from "./CarScopeJourney";
import { EditorialBlock as Block, EngineeringDetails as Details } from "./EngineeringParts";
import { ProjectVideo } from "./ProjectVideo";

const asset = "/assets/CarScope/";
const repo = "https://github.com/ppsssj/CarScope/blob/c02860f30a7298d21a3bd5e2a53b9d01499ff6f9/";

type Shot = { file: string; width: number; height: number; title: string; body: string; env: string; alt: string };
type Group = { id: string; label: string; shots: Shot[] };

const RELEASE = "제출용 앱 · 에뮬레이터";
const DEMO = "시연용 앱 · 에뮬레이터와 실제 휴대폰";
const BROWSER = "개발 중 브라우저 화면";
const MOCK = "개발 중 브라우저 화면 · 차량 상태는 모의 데이터";
const MODEL = "모델 변환 검증 도구 · 앱 화면 아님";
const PROTOTYPE = "직접 만든 초기 차체 · 앱의 차량 아님";

const groups: Group[] = [
  {
    id: "exterior",
    label: "차량 외관",
    shots: [
      { file: "vehicle-home.webp", width: 1280, height: 922, title: "차량 앱 첫 화면", body: "3D 모델을 돌리고 확대하며 점검을 시작합니다.", env: RELEASE, alt: "어두운 배경에 자동차 3D 모델과 차량 점검 버튼이 있는 차량 앱 첫 화면" },
      { file: "hood-highlight.webp", width: 1440, height: 900, title: "부위 선택", body: "고를 수 있는 부위를 모델 위에 강조합니다. 옆 목록에서도 같은 부위를 고를 수 있습니다.", env: BROWSER, alt: "보닛이 청록색으로 강조되고 오른쪽에 점검 부위 목록이 있는 화면" },
      { file: "summary.webp", width: 1260, height: 908, title: "전체 점검 요약", body: "17개 항목 가운데 끝낸 것과 남은 것을 부위별로 모아 봅니다.", env: DEMO, alt: "자동차 3D 모델 옆에 17개 중 1개 완료와 항목별 상태가 표시된 요약 화면" },
    ],
  },
  {
    id: "hood",
    label: "보닛 내부",
    shots: [
      { file: "hood-parts.webp", width: 1280, height: 922, title: "보닛을 열어 부품 찾기", body: "보닛이 열리면 워셔액, 냉각수, 브레이크액, 배터리, 퓨즈박스의 이름표가 나타납니다. 위치와 형상은 추정입니다.", env: RELEASE, alt: "보닛이 열린 차량 3D 모델 안에 부품 이름표가 붙어 있고 오른쪽에 부품 목록이 있는 화면" },
      { file: "washer-detail.webp", width: 1140, height: 800, title: "부품별 점검 방법", body: "부품 가까이 카메라를 옮기고 점검 순서, 주의 사항, 참고한 설명서를 함께 보여 줍니다.", env: BROWSER, alt: "워셔액 주입구가 강조되고 점검 방법과 주의 사항이 옆 패널에 표시된 화면" },
    ],
  },
  {
    id: "parts",
    label: "부품 시각화",
    shots: [
      { file: "tire-inspection.webp", width: 1280, height: 802, title: "타이어", body: "네 바퀴를 따로 고르고 눈으로 본 내용을 차량 화면에서 바로 기록합니다.", env: BROWSER, alt: "앞 타이어가 청록색으로 강조되고 점검 질문이 옆에 표시된 화면" },
      { file: "charge-port.webp", width: 1280, height: 802, title: "충전구", body: "충전구의 추정 형상과 차량이 보고한 상태를 나눠 보여 줍니다.", env: MOCK, alt: "차량 뒤쪽 옆면의 충전구 덮개가 강조된 화면" },
      { file: "wiper-selection.webp", width: 1280, height: 802, title: "와이퍼", body: "앞유리 와이퍼를 좌우로 나눠 고릅니다. 와이퍼는 추정해 추가한 형상입니다.", env: MOCK, alt: "앞유리의 와이퍼 하나가 청록색으로 강조된 화면" },
      { file: "headlight-selection.webp", width: 1280, height: 802, title: "전조등", body: "좌우의 하향등과 상향등을 나눠 강조합니다. 차량 상태는 좌우 구분이 없는 공통 값입니다.", env: MOCK, alt: "전조등 안쪽 영역이 청록색으로 강조된 화면" },
      { file: "battery-pack.webp", width: 1280, height: 922, title: "고전압 배터리", body: "차체 아래의 추정 위치를 보여 줍니다. 5초 넘게 새 보고가 없는 값은 오래된 값이라고 알립니다.", env: RELEASE, alt: "차량 바닥을 올려다본 시점에서 배터리 팩 영역이 강조된 화면" },
    ],
  },
  {
    id: "structure",
    label: "도어·내부 구조",
    shots: [
      { file: "doors-open-glb.png", width: 1108, height: 808, title: "네 도어 열기", body: "직접 만든 차체에서 도어마다 회전축을 두고 여는 동작을 구현했습니다.", env: PROTOTYPE, alt: "네 개의 도어가 모두 열린 회색 차체 3D 모델" },
      { file: "model-door-selected.png", width: 1108, height: 808, title: "도어 선택", body: "변환한 모델에서 누른 지점의 부품을 찾아내는지 확인했습니다. 이 모델의 도어는 열리지 않습니다.", env: MODEL, alt: "차량 옆면에서 앞쪽 도어가 파란색으로 선택된 화면" },
      { file: "model-shell-hidden.png", width: 1108, height: 808, title: "외피를 숨긴 실내", body: "차체와 유리를 숨겨 좌석, 바퀴, 조명이 별도 부품으로 나뉘어 있는지 확인했습니다.", env: MODEL, alt: "차체를 숨기고 좌석과 바퀴만 남긴 차량 3D 모델" },
    ],
  },
  {
    id: "phone",
    label: "휴대폰 연동",
    shots: [
      { file: "mobile-flow.webp", width: 1280, height: 835, title: "휴대폰으로 점검", body: "QR로 이어진 모바일 웹이 안전 확인부터 결과 전송까지 안내합니다.", env: DEMO, alt: "안전 확인, 직접 확인한 항목 선택, 결과 전송 단계를 보여 주는 휴대폰 화면 세 장" },
      { file: "result-received.webp", width: 1280, height: 922, title: "차량에 도착한 결과", body: "휴대폰에서 보낸 결과를 해당 부품에 표시합니다. 차량의 정상·안전 판정이 아니라는 점도 함께 알립니다.", env: DEMO, alt: "워셔액 부품이 강조되고 휴대폰 점검 결과가 옆 패널에 표시된 차량 앱 화면" },
      { file: "mobile-assistance.webp", width: 1200, height: 750, title: "초기 모바일 화면", body: "카메라 영상 위에 사용자가 직접 위치를 표시하던 초기 버전입니다. 자동 인식이 아닙니다.", env: "개발 중 화면 · 합성 카메라 영상", alt: "타이어 위치를 표시한 카메라 화면과 충전구 점검 기록 화면을 나란히 놓은 이미지" },
    ],
  },
];

function VehicleGallery() {
  const id = useId();
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const [groupIndex, setGroupIndex] = useState(0);
  const [shotIndex, setShotIndex] = useState(0);
  const group = groups[groupIndex];
  const shot = group.shots[shotIndex];

  const openGroup = (index: number) => {
    setGroupIndex(index);
    setShotIndex(0);
  };
  const onKeyDown = (event: KeyboardEvent) => {
    const last = groups.length - 1;
    const targets: Record<string, number> = {
      ArrowRight: groupIndex === last ? 0 : groupIndex + 1,
      ArrowLeft: groupIndex === 0 ? last : groupIndex - 1,
      Home: 0,
      End: last,
    };
    const next = targets[event.key];
    if (next === undefined) return;
    event.preventDefault();
    openGroup(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className="case-gallery">
      <div className="case-gallery__tabs" role="tablist" aria-label="차보담 화면 분류">
        {groups.map((item, index) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            id={`${id}-${item.id}`}
            aria-selected={index === groupIndex}
            aria-controls={`${id}-panel`}
            tabIndex={index === groupIndex ? 0 : -1}
            ref={(node) => { tabs.current[index] = node; }}
            onClick={() => openGroup(index)}
            onKeyDown={onKeyDown}
          >
            {item.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" id={`${id}-panel`} aria-labelledby={`${id}-${group.id}`}>
        <figure className="case-gallery__figure">
          <div className="case-gallery__stage">
            <img key={shot.file} src={asset + shot.file} width={shot.width} height={shot.height} loading="lazy" alt={shot.alt} />
          </div>
          <figcaption aria-live="polite">
            <h3>{shot.title}</h3>
            <p>{shot.body}</p>
            <small>{shot.env}</small>
          </figcaption>
        </figure>
        <ul className="case-gallery__thumbs" aria-label={`${group.label} 화면`}>
          {group.shots.map((item, index) => (
            <li key={item.file}>
              <button type="button" aria-pressed={index === shotIndex} onClick={() => setShotIndex(index)}>
                <img src={asset + item.file} width={item.width} height={item.height} loading="lazy" alt="" />
                <span>{item.title}</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function CarScopeExperience() {
  return (
    <section className="project-case-section" id="experience" aria-labelledby="experience-title">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Product Experience</p>
          <h2 id="experience-title">차에서 찾고, 휴대폰으로 확인합니다</h2>
          <p className="case-section-description">실제 앱의 순서대로 따라가 보세요. 화면 안의 버튼도 눌러 볼 수 있습니다.</p>
        </div>
        <CarScopeJourney />
        <h3 className="case-subhead">화면별로 보기</h3>
        <VehicleGallery />
        <h3 className="case-subhead">처음부터 끝까지 이어 보기</h3>
        <ProjectVideo src={`${asset}carscope-demo.mp4`} poster={`${asset}carscope-demo-poster.jpg`} label="차량 앱에서 부품을 고르고 휴대폰으로 점검한 뒤 결과가 차량 화면에 돌아오는 111초 시연" controls />
        <p className="case-media-note case-media-note--video">
          왼쪽은 에뮬레이터의 차량 앱, 오른쪽은 실제 휴대폰의 모바일 웹입니다(2026.11.14, 111초, 소리 없음). 시연용 앱으로 촬영했으며 제출용 앱에는 휴대폰 연동이 없습니다. QR을 스캔하는 구간은 흐리게 처리했습니다.
        </p>
        <p className="case-media-note">
          차량 3D 모델: “Hyundai Ioniq 5” © 2022 <a href="https://sketchfab.com/andikapratamaw" target="_blank" rel="noreferrer">andikapratamaw</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">CC BY 4.0</a> · 수정본 OpenX Assets © 2026 Dogan Ulus, MPL-2.0 AND CC-BY-4.0 · CarScope에서 형식을 변환하고 추정 부품을 추가했습니다. 커뮤니티 모델이며 제조사의 공식 자료가 아닙니다.
        </p>
      </div>
    </section>
  );
}

type Side = { file: string; width: number; height: number; tag: string; body: string; alt: string };

function Pair({ sides, caption }: { sides: [Side, Side]; caption: string }) {
  return (
    <figure className="cx-beforeafter cx-beforeafter--model">
      <div className="cx-beforeafter__pair">
        {sides.map((side) => (
          <div key={side.file}>
            <img src={asset + side.file} width={side.width} height={side.height} loading="lazy" alt={side.alt} />
            <p><b>{side.tag}</b>{side.body}</p>
          </div>
        ))}
      </div>
      <figcaption>{caption}</figcaption>
    </figure>
  );
}

const linkFlow = [
  { label: "차량 앱", sub: "부품 선택, QR 표시" },
  { label: "모바일 웹", sub: "안전 확인, 직접 점검" },
  { label: "서버", sub: "결과 검증과 접수" },
  { label: "차량 앱", sub: "수신, 이력 저장, 3D 표시" },
];

const verification = [
  ["차량 앱", "에뮬레이터에서 3D 점검과 차량 상태 수신", "실제 차량, 실제 차량의 권한과 값"],
  ["휴대폰 연동", "시연용 앱과 실제 휴대폰으로 워셔액 1건 왕복 (2026.11.14)", "나머지 항목의 왕복. 제출용 앱에는 연동이 없음"],
  ["모바일 웹", "Chrome 브라우저 시나리오 23개 (2026.12.30, 모의 카메라·AI)", "iOS Safari, 스크린리더"],
  ["3D 모델", "변환 결과의 좌표와 삼각형 수, 부품 선택", "실제 차량의 치수, 힌지, 부품 위치"],
];

export function CarScopeEngineering() {
  return (
    <section className="project-case-section case-engineering case-engineering--editorial" id="engineering">
      <div className="inner">
        <div className="project-case-section__heading">
          <p>Engineering</p>
          <h2>차체를 만들고, 부품을 나누고, 휴대폰과 잇기</h2>
          <p className="case-section-description">3D 모델을 준비한 과정과 차량·휴대폰 사이의 결과 전달을 검증 범위와 함께 기록했습니다.</p>
        </div>

        <Block id="modeling" label="01 / 3D Modeling" title="코드로 차체를 만들며 필요한 형상을 확인했다" lead="처음에는 외부 차량 모델 없이 코드로 차체를 생성했습니다. 하나의 형상에서 SVG와 3D 파일을 함께 만들고, 평평한 면을 곡면으로 바꿔 갔습니다.">
          <Pair
            sides={[
              { file: "body-sedan.png", width: 1200, height: 894, tag: "처음 만든 세단", body: "특정 차종을 따르지 않은 일반 차체입니다.", alt: "선으로 그린 세단 형태의 차체" },
              { file: "body-suv.png", width: 1200, height: 894, tag: "치수를 반영한 SUV", body: "에뮬레이터가 제공한 길이, 너비, 높이와 축 간 거리에 맞췄습니다.", alt: "선으로 그린 SUV 형태의 차체와 치수" },
            ]}
            caption="두 차체를 같은 시점과 축척으로 비교한 화면입니다. 특정 제조사의 차량을 재현한 것이 아닙니다."
          />
          <Pair
            sides={[
              { file: "hood-before.png", width: 1090, height: 780, tag: "보닛 · 변경 전", body: "평평한 면이 꺾여 이어집니다.", alt: "평평한 면으로 된 보닛 확대 화면" },
              { file: "hood-after.png", width: 1090, height: 780, tag: "보닛 · 변경 후", body: "가운데가 솟은 단면을 이어 곡면으로 바꿨습니다.", alt: "완만한 곡면으로 바뀐 보닛 확대 화면" },
            ]}
            caption="같은 카메라와 배율로 렌더링한 결과입니다."
          />
          <Pair
            sides={[
              { file: "fender-before.png", width: 1050, height: 900, tag: "앞 펜더 · 변경 전", body: "바퀴 위의 면이 평평합니다.", alt: "평평한 앞 펜더 확대 화면" },
              { file: "fender-after.png", width: 1050, height: 900, tag: "앞 펜더 · 변경 후", body: "바퀴 아치를 따라 어깨를 둥글게 만들고 보닛의 높이에 맞췄습니다.", alt: "곡면으로 바뀐 앞 펜더 확대 화면" },
            ]}
            caption="앞 펜더의 삼각형은 688개에서 2,312개로 늘었습니다."
          />
          <Pair
            sides={[
              { file: "hood-wireframe.png", width: 1108, height: 808, tag: "보닛 와이어프레임", body: "새로 만든 곡면의 삼각형 배치입니다.", alt: "보닛에 삼각형 격자가 보이는 차체 3D 모델" },
              { file: "fender-wireframe.png", width: 1108, height: 808, tag: "앞 펜더 와이어프레임", body: "바퀴 아치를 따라 나뉜 삼각형입니다.", alt: "앞 펜더에 세로로 나뉜 격자가 보이는 차체 3D 모델" },
            ]}
            caption="같은 형상을 3D 파일로 내보내 브라우저에서 확인한 화면입니다."
          />
          <Details
            summary="도어와 곡면의 확인 범위"
            sources={[
              { label: "차체와 도어", href: `${repo}docs/visuals/p2-a3-1/README.md` },
              { label: "보닛 곡면", href: `${repo}docs/visuals/p2-a3-1-1/README.md` },
              { label: "앞 펜더 곡면", href: `${repo}docs/visuals/p2-a3-1-2/README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>네 도어의 회전은 여러 각도를 골라 충돌을 검사했습니다. 회전 전체에서 충돌이 없다는 증명은 아닙니다.</li>
              <li>보닛과 펜더의 경계는 기울기가 비슷하게 보이도록 맞췄으며, 수학적으로 연속인 곡면은 아닙니다.</li>
              <li>이 차체는 개발 과정의 참조 모델입니다. 갤러리의 차량 화면은 아래에서 설명하는 모델을 씁니다.</li>
            </ul>
          </Details>
        </Block>

        <Block id="model-conversion" label="02 / Model Conversion" title="공개 모델을 부품 단위로 다룰 수 있게 변환했다" lead="부품을 눌러 점검하려면 이름과 구조가 나뉜 차량 모델이 필요했습니다. 공개 라이선스의 Blender 파일을 읽는 변환기를 만들어 웹에서 쓰는 3D 형식으로 바꿨습니다.">
          <div className="cx-winrow">
            <figure className="cx-shot">
              <img src={`${asset}model-exterior.png`} width={1108} height={808} loading="lazy" alt="변환한 자동차 3D 모델과 저작권 표시, 부품 수가 보이는 검증 화면" />
              <figcaption>변환 결과를 확인하는 개발용 화면. “Hyundai Ioniq 5” © 2022 andikapratamaw, CC BY 4.0 · 수정본 OpenX Assets © 2026 Dogan Ulus, MPL-2.0 AND CC-BY-4.0</figcaption>
            </figure>
            <dl className="cx-facts">
              <div><dt>부품 메시</dt><dd>44개</dd></div>
              <div><dt>삼각형</dt><dd>37,350개</dd></div>
              <div><dt>재질</dt><dd>30개</dd></div>
            </dl>
          </div>
          <Details
            summary="보닛 회전과 추정한 형상"
            sources={[
              { label: "모델 변환 기록", href: `${repo}docs/p2-a6-ioniq5-asset.md` },
              { label: "보닛 회전축 검토", href: `${repo}docs/p3-a1-hood-hinge-feasibility.md` },
              { label: "이미지 출처 기록", href: `${repo}docs/visuals/readme/README.md` },
            ]}
          >
            <ul className="case-engineering__points">
              <li>보닛 회전축 후보 3개를 0~60° 범위에서 1° 간격으로 검사했고, 1개는 19°부터 차체와 겹쳤습니다. 실제 힌지 위치는 확인하지 못했습니다.</li>
              <li>보닛 안쪽 부품과 충전구, 와이퍼는 추정해 추가한 형상입니다. 실제 차량의 치수나 정비 절차를 재현하지 않습니다.</li>
              <li>원본 모델 파일과 변환한 3D 파일은 이 사이트에 포함하지 않았습니다.</li>
            </ul>
          </Details>
        </Block>

        <Block id="connection" label="03 / Vehicle & Phone" title="보낸 결과가 어디까지 갔는지 구분했다" lead="서버가 결과를 받은 것과 차량 앱이 받은 것은 다릅니다. 두 단계를 나눠 표시하고, 실패하면 같은 결과를 다시 보내거나 새 QR을 만들도록 안내합니다.">
          <div className="cx-flowrows">
            <div className="cx-flowrow">
              <span className="cx-flowrow__tag">점검의 흐름</span>
              <ol className="cx-flow cx-flow--dark">
                {linkFlow.map((step) => (
                  <li key={step.sub}><strong>{step.label}</strong><small>{step.sub}</small></li>
                ))}
              </ol>
            </div>
          </div>
          <div className="cx-sub">
            <h4>검증한 범위</h4>
            <div className="cx-table cx-table--verify" role="table" aria-label="영역별로 확인한 것과 확인하지 못한 것">
              <div className="cx-table__row cx-table__row--head" role="row">
                <span role="columnheader">영역</span><span role="columnheader">확인</span><span role="columnheader">미확인</span>
              </div>
              {verification.map(([area, checked, open]) => (
                <div className="cx-table__row" role="row" key={area}><span role="cell">{area}</span><span role="cell">{checked}</span><span role="cell">{open}</span></div>
              ))}
            </div>
          </div>
        </Block>
      </div>
    </section>
  );
}
