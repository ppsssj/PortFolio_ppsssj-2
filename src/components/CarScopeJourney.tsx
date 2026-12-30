import { useEffect, useRef, useState, type KeyboardEvent, type PointerEvent } from "react";

const asset = "/assets/CarScope/journey/";
// Every clip is 1280 x 920. `turn` holds one full rotation, one degree per frame.
const RATIO = 1280 / 920;
const RENDERED = "제출용 앱의 화면을 브라우저에서 실행해 촬영했습니다. 차량 데이터는 연결하지 않았습니다.";
const RECORDED = "에뮬레이터의 차량 앱과 실제 휴대폰을 함께 녹화한 영상입니다(2026.11.14). 기다리는 구간을 줄이고 빠르게 재생합니다.";

type Step = { clip: string; title: string; body: string; hint?: string; note: string; alt: string };

const steps: Step[] = [
  { clip: "turn", title: "차를 돌려 보며 시작합니다", body: "차량 화면에 아이오닉 5를 본뜬 3D 참조 모델이 나타납니다.", hint: "화면을 좌우로 끌면 차가 돌아갑니다.", note: RENDERED, alt: "3D 자동차가 한 바퀴 도는 차량 앱 첫 화면" },
  { clip: "overview", title: "살펴볼 부위를 고릅니다", body: "부위를 고르면 카메라가 그곳으로 다가가고, 점검할 내용이 옆에 열립니다.", hint: "아래에서 부위를 골라 보세요.", note: RENDERED, alt: "자동차 3D 모델 옆에 점검할 부위 목록이 열린 화면" },
  { clip: "hood", title: "보닛을 엽니다", body: "보닛이 열리면 안쪽 부품의 이름표가 나타납니다. 어디를 봐야 하는지 몰라도 찾을 수 있습니다.", note: `${RENDERED} 부품의 위치와 형상, 보닛이 열리는 각도는 추정입니다.`, alt: "보닛이 열리고 워셔액, 냉각수, 브레이크액 등 부품 이름표가 나타나는 화면" },
  { clip: "washer", title: "부품 하나를 가까이 봅니다", body: "워셔액을 고르면 주입구를 확대하고 점검 순서와 주의 사항, 참고한 설명서를 보여 줍니다.", note: RENDERED, alt: "워셔액 주입구를 확대하고 점검 방법을 옆에 표시한 화면" },
  { clip: "phone", title: "휴대폰으로 이어 갑니다", body: "차량 화면의 QR을 스캔하면 같은 점검이 휴대폰에서 열립니다. 부품을 직접 보고, 확인한 것만 고릅니다.", note: `${RECORDED} QR은 흐리게 처리했습니다.`, alt: "휴대폰으로 QR을 스캔한 뒤 워셔액 점검 항목을 고르는 화면" },
  { clip: "result", title: "결과가 차로 돌아옵니다", body: "휴대폰에서 보낸 답이 서버를 거쳐 차량 앱에 도착하면, 부품의 색과 이름표가 바뀌고 전체 요약에 반영됩니다.", note: `${RECORDED} 제출용 앱에는 휴대폰 연동이 없습니다.`, alt: "휴대폰에서 보낸 결과가 차량 화면의 워셔액 부품과 전체 요약에 반영되는 화면" },
];

const parts = [
  { id: "tires", label: "타이어", top: 42.3 },
  { id: "ev-battery", label: "고전압 배터리", top: 49.9 },
  { id: "ev-charge", label: "충전구", top: 57.4 },
  { id: "wipers", label: "와이퍼", top: 64.9 },
  { id: "lights", label: "전조등", top: 72.5 },
];

/** Reduced motion or data saver: show each result as a still image and download no clip. */
function usePrefersStill() {
  const [still, setStill] = useState(false);
  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection;
    const update = () => setStill(query.matches || Boolean(connection?.saveData));
    update();
    query.addEventListener("change", update);
    return () => query.removeEventListener("change", update);
  }, []);
  return still;
}

function Sources({ clip }: { clip: string }) {
  // Phones get a smaller file. It is cut closer for the two phone steps, so the text stays readable.
  if (window.matchMedia("(max-width: 767px)").matches) return <source src={`${asset}${clip}.sm.mp4`} type="video/mp4" />;
  return (
    <>
      <source src={`${asset}${clip}.av1.mp4`} type='video/mp4; codecs="av01.0.08M.08"' />
      <source src={`${asset}${clip}.mp4`} type="video/mp4" />
    </>
  );
}

export function CarScopeJourney() {
  const still = usePrefersStill();
  const root = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const items = useRef<Array<HTMLLIElement | null>>([]);
  const video = useRef<HTMLVideoElement | null>(null);
  const drag = useRef<{ x: number; time: number } | null>(null);
  const seekTo = useRef<number | null>(null);

  const [near, setNear] = useState(false);
  const [visible, setVisible] = useState(false);
  const [step, setStep] = useState(0);
  const [part, setPart] = useState<string | null>(null);
  const [leaving, setLeaving] = useState<string | null>(null);
  const [ready, setReady] = useState<string | null>(null);
  const [playing, setPlaying] = useState(false);
  const [angle, setAngle] = useState(0);

  const clip = step === 1 && part ? part : steps[step].clip;
  const next = steps[step + 1]?.clip;
  // Keep the last picture under the new clip until the new one is on screen, then through its fade.
  // Derived while rendering, so the old video element is never taken out and put back.
  const under = ready && ready !== clip ? ready : leaving;

  // Nothing is downloaded until the section comes close; clips stop when it leaves the screen.
  useEffect(() => {
    const element = root.current;
    if (!element) return;
    const loader = new IntersectionObserver(([entry]) => { if (entry.isIntersecting) { setNear(true); loader.disconnect(); } }, { rootMargin: "400px 0px" });
    const watcher = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting));
    loader.observe(element);
    if (stage.current) watcher.observe(stage.current);
    return () => { loader.disconnect(); watcher.disconnect(); };
  }, []);

  // The step whose text crosses the reading line is the active one.
  useEffect(() => {
    const line = window.matchMedia("(max-width: 1024px)").matches ? "-76% 0px -23% 0px" : "-50% 0px -49% 0px";
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) if (entry.isIntersecting) {
        setStep(items.current.indexOf(entry.target as HTMLLIElement));
        setPart(null);
      }
    }, { rootMargin: line });
    items.current.forEach((item) => item && observer.observe(item));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    drag.current = null;
    seekTo.current = null;
    setPlaying(false);
  }, [clip]);

  useEffect(() => {
    const element = video.current;
    if (!element || still) return;
    if (visible) { if (!element.ended && !drag.current) void element.play().catch(() => {}); }
    else element.pause();
  }, [visible, still, clip, near]);

  const onReady = (id: string) => {
    if (ready !== id) setLeaving(ready);
    setReady(id);
  };
  useEffect(() => {
    if (!leaving) return;
    const timer = window.setTimeout(() => setLeaving(null), 320);
    return () => window.clearTimeout(timer);
  }, [leaving]);

  const go = (index: number) => {
    const item = items.current[index];
    const sticky = stage.current?.parentElement;
    if (!item || !sticky) return;
    const behavior = still ? "auto" : "smooth";
    if (window.innerWidth > 1024) { item.scrollIntoView({ block: "center", behavior }); return; }
    // One column: bring the text just under the pinned screen.
    const pinned = Number.parseFloat(getComputedStyle(sticky).top) + sticky.offsetHeight;
    window.scrollTo({ top: item.getBoundingClientRect().top + window.scrollY - pinned, behavior });
  };
  const replay = () => {
    const element = video.current;
    if (!element) return;
    if (!element.paused) { element.pause(); return; }
    if (element.ended || element.currentTime >= element.duration - 0.05) element.currentTime = 0;
    void element.play().catch(() => {});
  };

  // One seek at a time: the next one starts when the browser has shown the last.
  const flushSeek = () => {
    const element = video.current;
    if (!element || element.seeking || seekTo.current === null) return;
    const time = seekTo.current;
    seekTo.current = null;
    element.currentTime = time;
  };
  const rotateTo = (time: number) => {
    const element = video.current;
    if (!element || !Number.isFinite(element.duration)) return;
    const wrapped = ((time % element.duration) + element.duration) % element.duration;
    seekTo.current = Math.min(wrapped, element.duration - 0.03);
    setAngle(Math.round((wrapped / element.duration) * 360) % 360);
    flushSeek();
  };
  const onPointerDown = (event: PointerEvent<HTMLDivElement>) => {
    const element = video.current;
    if (step !== 0 || !element || event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    element.pause();
    drag.current = { x: event.clientX, time: element.ended ? 0 : element.currentTime };
  };
  const onPointerMove = (event: PointerEvent<HTMLDivElement>) => {
    const element = video.current;
    if (!drag.current || !element) return;
    rotateTo(drag.current.time + ((event.clientX - drag.current.x) / event.currentTarget.clientWidth) * element.duration);
  };
  const onRotateKey = (event: KeyboardEvent) => {
    const element = video.current;
    const turn = { ArrowRight: 10, ArrowLeft: -10 }[event.key];
    if (!element || turn === undefined) return;
    event.preventDefault();
    element.pause();
    rotateTo((seekTo.current ?? (element.ended ? 0 : element.currentTime)) + (turn / 360) * element.duration);
  };

  // With still images only the rotation keeps its video: it moves when the visitor drags it, never by itself.
  const useVideo = near && (!still || clip === "turn");
  const active = steps[step];

  return (
    <div className="cs-journey" ref={root}>
      <div className="cs-journey__sticky">
        <div className="cs-journey__stage" ref={stage} style={{ aspectRatio: RATIO }} data-step={clip}>
          <img className="cs-journey__layer" src={`${asset}${still ? clip : "turn"}.webp`} width={1280} height={920} loading="lazy" alt={active.alt} />
          {under && under !== clip && useVideo ? (
            <video className="cs-journey__layer is-ready" key={under} muted playsInline preload="auto" aria-hidden="true"
              ref={(node) => { if (node && node !== video.current) node.pause(); }}><Sources clip={under} /></video>
          ) : null}
          {useVideo ? (
            <video
              className={`cs-journey__layer${ready === clip ? " is-ready" : ""}`}
              key={clip}
              ref={(node) => { if (node) video.current = node; }}
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              onLoadedData={() => onReady(clip)}
              onPlay={() => setPlaying(true)}
              onPause={() => setPlaying(false)}
              onEnded={() => setPlaying(false)}
              onSeeked={flushSeek}
            >
              <Sources clip={clip} />
            </video>
          ) : null}
          {step === 0 ? (
            <>
              <div className="cs-journey__drag" role="slider" tabIndex={0} aria-label="차량 돌려 보기" aria-valuemin={0} aria-valuemax={359} aria-valuenow={angle} aria-valuetext={`${angle}도`}
                onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={() => { drag.current = null; }} onPointerCancel={() => { drag.current = null; }} onKeyDown={onRotateKey} />
              <button type="button" className="cs-journey__spot is-pill" style={{ left: "41.3%", top: "81.5%", width: "17.3%", height: "6%" }} aria-label="차량 점검 시작" onClick={() => go(1)} />
            </>
          ) : null}
          {step === 1 && !part ? (
            <>
              <button type="button" className="cs-journey__spot" style={{ left: "70.8%", top: "34.5%", width: "26.2%", height: "5.6%" }} aria-label="보닛 열기" onClick={() => go(2)} />
              {parts.map((item) => (
                <button type="button" key={item.id} className="cs-journey__spot" style={{ left: "70.8%", top: `${item.top}%`, width: "26.2%", height: "5.6%" }} aria-label={`${item.label} 보기`} onClick={() => setPart(item.id)} />
              ))}
            </>
          ) : null}
          {step === 1 && part ? <button type="button" className="cs-journey__spot is-pill" style={{ left: "1.5%", top: "1.8%", width: "5.8%", height: "5%" }} aria-label="부위 목록으로 돌아가기" onClick={() => setPart(null)} /> : null}
          {step === 2 ? <button type="button" className="cs-journey__spot" style={{ left: "70.8%", top: "17.9%", width: "26.2%", height: "5.8%" }} aria-label="워셔액 보기" onClick={() => go(3)} /> : null}
        </div>
        <div className="cs-journey__bar">
          <ol className="cs-journey__nav" aria-label="점검 순서">
            {steps.map((item, index) => (
              <li key={item.clip}><button type="button" aria-label={`${index + 1} ${item.title}`} aria-current={index === step ? "step" : undefined} onClick={() => go(index)}>{index + 1}</button></li>
            ))}
          </ol>
          {still ? null : <button type="button" className="cs-journey__replay" onClick={replay}>{playing ? "멈추기" : "다시 보기"}</button>}
        </div>
        <p className="cs-journey__note">{active.note}</p>
        {/* Loads the next clip while the visitor reads, so the step change has no gap. */}
        {near && !still && visible && next && ready === clip ? <video key={next} className="cs-journey__preload" muted playsInline preload="auto" aria-hidden="true"><Sources clip={next} /></video> : null}
      </div>
      <ol className="cs-journey__steps">
        {steps.map((item, index) => (
          <li key={item.clip} ref={(node) => { items.current[index] = node; }} className={index === step ? "is-active" : undefined}>
            <span aria-hidden="true">{String(index + 1).padStart(2, "0")}</span>
            <h3>{item.title}</h3>
            <p>{item.body}</p>
            {item.hint ? <p className="cs-journey__hint">{item.hint}</p> : null}
            {index === 1 ? (
              <div className="cs-journey__parts" role="group" aria-label="부위 고르기">
                {parts.map((choice) => (
                  <button type="button" key={choice.id} aria-pressed={step === 1 && part === choice.id} onClick={() => { if (step !== 1) go(1); setPart(part === choice.id ? null : choice.id); }}>{choice.label}</button>
                ))}
              </div>
            ) : null}
          </li>
        ))}
      </ol>
    </div>
  );
}
