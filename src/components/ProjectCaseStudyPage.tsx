import { CogicVideo } from "./CogicVideo";
import { CogicEngineering } from "./CogicEngineering";
import { useEffect, useLayoutEffect, useMemo, useRef } from "react";

import { getProjectSlug, projectCaseStudies, siteMeta, type HighlightCard } from "../data/portfolio";
import { AnimatedFavicon } from "./AnimatedFavicon";
import { ArchitectureDiagram } from "./ArchitectureDiagram";
import { ClientBackendDiagram } from "./ClientBackendDiagram";
import { GridArchitectureDiagram } from "./GridArchitectureDiagram";
import { PipelineArchitectureDiagram } from "./PipelineArchitectureDiagram";
import { SystemFlowDiagram } from "./SystemFlowDiagram";
import { FloatingMenu } from "./FloatingMenu";
import { FooterSection } from "./FooterSection";
import { MarketplaceDownloadChart } from "./MarketplaceDownloadChart";
import { ProjectHeroImageStack } from "./ProjectHeroImageStack";
import { ProjectScreenFlowCamera } from "./ProjectScreenFlowCamera";
import { SiteHeader } from "./SiteHeader";
import { resetWindowScrollToTop } from "../utils/scrollReset";

type ProjectCaseStudyPageProps = {
  card: HighlightCard;
};

function GitHubIcon() {
  return (
    <svg className="ico-svg project-case-hero__github-icon" viewBox="0 0 24 24" width="22" aria-hidden="true">
      <path d="M12 2.3c-5.5 0-9.9 4.4-9.9 9.9 0 4.4 2.8 8.1 6.7 9.4.5.1.7-.2.7-.5v-1.8c-2.7.6-3.3-1.2-3.3-1.2-.5-1.1-1.1-1.4-1.1-1.4-.9-.6.1-.6.1-.6 1 .1 1.6 1.1 1.6 1.1.9 1.6 2.4 1.1 2.9.8.1-.7.4-1.1.7-1.3-2.2-.2-4.5-1.1-4.5-4.9 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.6 0 0 .8-.3 2.7 1 .8-.2 1.6-.3 2.5-.3s1.7.1 2.5.3c1.9-1.3 2.7-1 2.7-1 .5 1.3.2 2.3.1 2.6.6.7 1 1.6 1 2.7 0 3.8-2.3 4.7-4.5 4.9.4.3.8 1 .8 2v3c0 .3.2.6.7.5 3.9-1.3 6.7-5 6.7-9.4 0-5.5-4.4-9.9-9.9-9.9Z" />
    </svg>
  );
}

function MarketplaceIcon() {
  return (
    <svg className="ico-svg project-case-hero__marketplace-icon" viewBox="0 0 24 24" width="22" aria-hidden="true">
      <path d="M6.2 8.5h11.6l1 11H5.2l1-11Z" />
      <path d="M9 9V7.4a3 3 0 0 1 6 0V9" />
      <path d="m9 14.4 2-2 2 1.6 2-1.6v5.2l-2-1.6-2 1.6-2-2Z" />
    </svg>
  );
}

function DocumentIcon() {
  return (
    <svg className="ico-svg project-case-hero__document-icon" viewBox="0 0 24 24" width="22" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M5 2h10l4 4v16H5V2Zm2 2v16h10V8h-4V4H7Zm8 .8V6h1.2L15 4.8ZM9 11h6v2H9v-2Zm0 4h6v2H9v-2Z"
      />
    </svg>
  );
}

function LiveSiteIcon() {
  return (
    <svg className="ico-svg project-case-hero__live-site-icon" viewBox="0 0 24 24" width="22" aria-hidden="true">
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M4 4h7v2H6v12h12v-5h2v7H4V4Zm10 0h6v6h-2V7.4l-7.3 7.3-1.4-1.4L16.6 6H14V4Z"
      />
    </svg>
  );
}

function DownIcon() {
  return (
    <svg className="ico-svg" viewBox="0 0 24 24" width="18" aria-hidden="true">
      <path d="M12 5v14M6 13l6 6 6-6" />
    </svg>
  );
}

function getProjectLinkLabel(label: string) {
  const normalizedLabel = label.toLowerCase();

  if (normalizedLabel === "github") {
    return "GitHub에서 코드 보기";
  }

  if (normalizedLabel === "marketplace") {
    return "Marketplace에서 확인하기";
  }

  return label;
}

export function ProjectCaseStudyPage({ card }: ProjectCaseStudyPageProps) {
  const slug = getProjectSlug(card);
  const caseStudy = projectCaseStudies[slug];
  const caseStudyPdf = card.caseStudyPdf;
  const galleryImages = useMemo(() => card.detailImages ?? [card.image], [card.detailImages, card.image]);
  const heroStackCount = Math.min(galleryImages.length, 5);
  const githubLink = card.detail.links?.find((link) => link.label.toLowerCase() === "github");
  const secondaryActionLink = card.detail.links?.find((link) => link.label.toLowerCase() !== "github");
  const marketplaceLink = card.detail.links?.find((link) => link.label.toLowerCase() === "marketplace");
  const chromeWebStoreLink = card.detail.links?.find(
    (link) => link.href.includes("chromewebstore.google.com"),
  );
  const liveSiteLink = card.detail.links?.find(
    (link) => link.label.toLowerCase() === "live site",
  );
  const marketplaceExtensionId = marketplaceLink
    ? new URL(marketplaceLink.href).searchParams.get("itemName")
    : null;
  const caseNavigationItems = slug === "cogic" ? [
    { label: "Home", href: "/" },
    { label: "Problem", href: "#approach", scrollOffset: 96 },
    { label: "Engineering", href: "#engineering", scrollOffset: 96 },
    { label: "Features", href: "#cogic-film", scrollOffset: 96 },
    { label: "Resources", href: "#downloads", scrollOffset: 96 },
  ] : [
    { label: "Home", href: "/" },
    { label: "Overview", href: "#overview", scrollOffset: 96 },
    ...(slug === "cogic"
      ? [{ label: "Problem", href: "#approach", scrollOffset: 96 }, { label: "Results", href: "#result", scrollOffset: 96 }]
      : [{ label: "Result", href: "#result", scrollOffset: 96 }, { label: "Approach", href: "#approach", scrollOffset: 96 }]),
    ...(caseStudy?.architecture ? [{ label: "System", href: "#architecture", scrollOffset: 96 }] : []),
    ...(caseStudy?.performance ? [{ label: "Performance", href: "#performance", scrollOffset: 96 }] : []),
    ...(caseStudy?.process ? [{ label: "Process", href: "#process", scrollOffset: 96 }] : []),
    ...(caseStudy?.uxFlow ? [{ label: "UX", href: slug === "cogic" ? "#cogic-film" : "#uxflow", scrollOffset: 96 }] : []),
    { label: "Screens", href: "#screens", scrollOffset: 96 },
    ...(slug === "cogic" && marketplaceLink ? [{ label: "Downloads", href: "#downloads", scrollOffset: 96 }] : []),
    { label: "Works", href: "#structure", scrollOffset: 96 },
    ...(slug !== "cogic" && marketplaceLink ? [{ label: "Downloads", href: "#downloads", scrollOffset: 96 }] : []),
  ];
  const heroRef = useRef<HTMLElement | null>(null);
  const heroMediaWrapRef = useRef<HTMLDivElement | null>(null);
  const heroStackTargetRef = useRef(0);
  const heroStackScrollFrameRef = useRef<number | null>(null);

  useLayoutEffect(() => {
    document.body.classList.add("has-content-header");
    const hero = heroRef.current;
    const mediaWrap = heroMediaWrapRef.current;

    resetWindowScrollToTop();

    hero?.classList.remove("is-media-fixed", "is-media-stacked");
    hero?.style.setProperty("--hero-media-progress", "0");
    hero?.style.setProperty("--hero-media-shift", "0px");
    hero?.style.setProperty("--hero-media-shift-y", "0px");
    hero?.style.setProperty("--hero-media-scale", "1");
    hero?.style.setProperty("--hero-copy-opacity", "1");
    hero?.style.setProperty("--hero-copy-y", "0px");
    hero?.style.setProperty("--hero-result-progress", "0");
    hero?.style.setProperty("--hero-surface-blend", "0");
    hero?.style.setProperty("--hero-carousel-opacity", "0");
    const stackDistancePerCard = slug === "cogic" ? 700 : 1200;
    hero?.style.setProperty("--hero-stack-extra", `${Math.max(0, heroStackCount - 1) * stackDistancePerCard}px`);
    mediaWrap?.style.removeProperty("inline-size");

    return () => {
      document.body.classList.remove("has-content-header");
    };
  }, [slug, heroStackCount]);

  useEffect(() => {
    const hero = heroRef.current;
    const mediaWrap = heroMediaWrapRef.current;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const compactLayout = window.matchMedia("(max-width: 1024px)");
    let animationFrame = 0;
    let layout = {
      shift: 0,
      shiftY: 0,
      releasePoint: 1,
      stackReleasePoint: 1,
      scale: 1,
    };

    if (!hero || !mediaWrap || reduceMotion.matches || compactLayout.matches) {
      return undefined;
    }

    const clamp = (value: number, min = 0, max = 1) => Math.min(max, Math.max(min, value));
    const smoothstep = (value: number) => {
      const nextValue = clamp(value);

      return nextValue * nextValue * (3 - 2 * nextValue);
    };
    const lerp = (start: number, end: number, progress: number) => start + (end - start) * progress;
    const smootherstep = (value: number) => {
      const nextValue = clamp(value);

      return nextValue * nextValue * nextValue * (nextValue * (nextValue * 6 - 15) + 10);
    };

    const measureLayout = () => {
      hero.classList.remove("is-media-fixed");
      hero.classList.remove("is-media-stacked");
      mediaWrap.style.removeProperty("inline-size");
      if (slug === "cogic") hero.style.removeProperty("--cogic-hero-content-height");
      const media = mediaWrap.querySelector<HTMLElement>(".project-case-hero__media");

      if (!media) {
        return;
      }

      if (slug === "cogic") {
        const grid = hero.querySelector<HTMLElement>(".project-case-hero__grid");
        if (grid) {
          const gridHeight = grid.offsetHeight;
          hero.style.setProperty("--cogic-hero-content-height", `${gridHeight}px`);
          const menu = document.querySelector<HTMLElement>(".menu-float");
          const menuWrapper = menu?.querySelector<HTMLElement>(".menu-float__wrapper");
          const menuBottom = menu ? Number.parseFloat(getComputedStyle(menu).bottom) || 0 : 0;
          const bottomReserve = (menuWrapper?.offsetHeight ?? 55) + menuBottom + 16;
          const heroTop = hero.getBoundingClientRect().top + window.scrollY;
          const topPadding = clamp((window.innerHeight - heroTop - bottomReserve - gridHeight) / 2, 36, 180);
          hero.style.setProperty("--cogic-hero-top-padding", `${topPadding.toFixed(2)}px`);
        }
      }

      const positionParent = mediaWrap.offsetParent as HTMLElement | null;
      const positionParentRect = positionParent?.getBoundingClientRect();
      const positionParentDocumentTop = positionParentRect ? positionParentRect.top + window.scrollY : 0;
      const positionParentLeft = positionParentRect?.left ?? 0;
      const mediaRect = media.getBoundingClientRect();
      if (slug === "cogic") {
        hero.style.setProperty("--cogic-stack-jump-top", `${(mediaRect.bottom + window.scrollY - (hero.getBoundingClientRect().top + window.scrollY) + 10).toFixed(2)}px`);
      }
      const wrapRect = mediaWrap.getBoundingClientRect();
      const resultSection = document.getElementById(slug === "cogic" ? "approach" : "result");
      const resultDocumentTop = resultSection
        ? resultSection.getBoundingClientRect().top + window.scrollY
        : hero.getBoundingClientRect().top + window.scrollY + hero.offsetHeight;
      const layoutLeft = mediaRect.left;
      const width = Math.max(1, mediaRect.width);
      const height = Math.max(1, mediaRect.height);
      const wrapWidth = Math.max(1, wrapRect.width);
      const currentCenter = layoutLeft + width / 2;
      const targetCenter = window.innerWidth / 2;
      const currentCenterY = mediaRect.top + height / 2;
      const targetCenterY = window.innerHeight / 2;
      const horizontalInset = clamp(window.innerWidth * 0.08, 80, 150);
      const verticalInset = clamp(window.innerHeight * 0.12, 80, 120);
      const availableWidth = Math.max(width, window.innerWidth - horizontalInset);
      const availableHeight = Math.max(height, window.innerHeight - verticalInset);
      const scaleByWidth = availableWidth / width;
      const scaleByHeight = availableHeight / height;
      const targetScale = clamp(Math.min(scaleByWidth, scaleByHeight), 1, 2.45);
      const finalWidth = width * targetScale;
      const finalHeight = height * targetScale;
      const finalLeft = targetCenter - finalWidth / 2;
      const finalTop = targetCenterY - finalHeight / 2;
      const finalBottom = targetCenterY + finalHeight / 2;
      const releasePoint = Math.max(1, resultDocumentTop - finalBottom);
      const stackReleasePoint = releasePoint;
      const stackJumpPoint = heroStackCount > 1 ? releasePoint * 0.96 : releasePoint;

      layout = {
        shift: targetCenter - currentCenter,
        shiftY: targetCenterY - currentCenterY,
        releasePoint,
        stackReleasePoint,
        scale: targetScale,
      };
      heroStackTargetRef.current = stackJumpPoint;

      hero.style.setProperty("--hero-media-base-left", `${wrapRect.left.toFixed(2)}px`);
      hero.style.setProperty("--hero-media-base-top", `${wrapRect.top.toFixed(2)}px`);
      hero.style.setProperty("--hero-media-base-width", `${wrapWidth.toFixed(2)}px`);
      hero.style.setProperty("--hero-media-stack-left", `${(finalLeft - positionParentLeft).toFixed(2)}px`);
      hero.style.setProperty("--hero-media-stack-top", `${(stackReleasePoint + finalTop - positionParentDocumentTop).toFixed(2)}px`);
      hero.style.setProperty("--hero-media-stack-width", `${finalWidth.toFixed(2)}px`);
      mediaWrap.style.inlineSize = `${wrapWidth.toFixed(2)}px`;
      hero.classList.add("is-media-fixed");
    };

    const setProgress = () => {
      const hero = heroRef.current;

      if (!hero) {
        return;
      }

      const rawProgress = clamp(window.scrollY / layout.releasePoint);
      const hasHeroStack = heroStackCount > 1;
      const mediaProgress = smootherstep(hasHeroStack ? rawProgress / 0.38 : rawProgress);
      const copyProgress = smoothstep(rawProgress / 0.34);
      const resultProgress = smoothstep((rawProgress - (hasHeroStack ? 0.82 : 0.56)) / (hasHeroStack ? 0.16 : 0.36));
      const surfaceBlendProgress = smootherstep((rawProgress - (hasHeroStack ? 0.4 : 0.68)) / (hasHeroStack ? 0.18 : 0.32));
      const carouselProgress = 0;

      hero.style.setProperty("--hero-media-progress", mediaProgress.toFixed(4));
      hero.style.setProperty("--hero-media-shift", `${(layout.shift * mediaProgress).toFixed(2)}px`);
      hero.style.setProperty("--hero-media-shift-y", `${(layout.shiftY * mediaProgress).toFixed(2)}px`);
      hero.style.setProperty("--hero-media-scale", (1 + (layout.scale - 1) * mediaProgress).toFixed(4));
      hero.style.setProperty("--hero-copy-opacity", (1 - copyProgress).toFixed(4));
      hero.style.setProperty("--hero-copy-y", `${(-26 * copyProgress).toFixed(2)}px`);
      hero.style.setProperty("--hero-result-progress", resultProgress.toFixed(4));
      hero.style.setProperty("--hero-surface-blend", surfaceBlendProgress.toFixed(4));
      hero.style.setProperty("--hero-carousel-opacity", carouselProgress.toFixed(4));
      hero.classList.toggle("is-stack-complete", window.scrollY >= layout.stackReleasePoint);

      const stackCards = Array.from(hero.querySelectorAll<HTMLElement>(".project-case-hero__stack-card"));
      const stackTotal = stackCards.length;

      stackCards.forEach((stackCard, index) => {
        const stackStart = index === 0 ? 0.56 : Math.min(0.61 + (index - 1) * 0.07, 0.94);
        const stackEnd = Math.min(stackStart + 0.04, 0.985);
        const isLast = index === stackTotal - 1;
        const targetScale = isLast ? 1 : Math.max(0.5, 1 - (stackTotal - index - 1) * 0.1);
        const settleProgress = smoothstep((rawProgress - stackStart) / (0.985 - stackStart));
        const enterProgress = smoothstep((rawProgress - stackStart) / (stackEnd - stackStart));
        const startY = index === 0 ? 0 : 360 + index * 120;
        const settledY = index === 0 ? 0 : index * 16;
        const y = lerp(startY, settledY, enterProgress);
        const scale = lerp(1, targetScale, settleProgress);
        const opacity = index === 0 || stackTotal === 1 ? 1 : enterProgress;

        stackCard.style.opacity = opacity.toFixed(4);
        stackCard.style.transform = `translate3d(0, ${y.toFixed(2)}px, 0) scale(${scale.toFixed(4)})`;
      });

      if (window.scrollY >= layout.stackReleasePoint) {
        hero.classList.remove("is-media-fixed");
        hero.classList.add("is-media-stacked");
        mediaWrap.style.removeProperty("inline-size");
      } else {
        hero.classList.remove("is-media-stacked");
        hero.classList.add("is-media-fixed");
        mediaWrap.style.inlineSize = `${Number.parseFloat(getComputedStyle(hero).getPropertyValue("--hero-media-base-width")).toFixed(2)}px`;
      }
    };

    const updateHeroMediaProgress = () => {
      if (animationFrame) {
        return;
      }

      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = 0;
        setProgress();
      });
    };
    const handleResize = () => {
      measureLayout();
      updateHeroMediaProgress();
    };
    const mediaImage = mediaWrap.querySelector("img");
    let active = true;

    measureLayout();
    updateHeroMediaProgress();
    if (slug === "cogic") void document.fonts.ready.then(() => { if (active) handleResize(); });
    mediaImage?.addEventListener("load", handleResize);
    window.addEventListener("scroll", updateHeroMediaProgress, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      active = false;
      if (animationFrame) {
        window.cancelAnimationFrame(animationFrame);
      }

      mediaImage?.removeEventListener("load", handleResize);
      window.removeEventListener("scroll", updateHeroMediaProgress);
      window.removeEventListener("resize", handleResize);
      hero.classList.remove("is-media-fixed");
      hero.classList.remove("is-media-stacked");
      mediaWrap.style.removeProperty("inline-size");
    };
  }, [slug, heroStackCount]);

  if (!caseStudy) {
    return null;
  }

  const scrollToHeroStack = () => {
    const targetY = heroStackTargetRef.current;

    if (!targetY) {
      return;
    }

    const startY = window.scrollY;
    const distance = targetY - startY;
    const duration = slug === "cogic"
      ? Math.min(3000, Math.max(1800, Math.abs(distance) * 1.1))
      : Math.min(6200, Math.max(3400, Math.abs(distance) * 0.95));
    const startTime = window.performance.now();
    const easeOutSine = (value: number) => Math.sin((value * Math.PI) / 2);

    if (heroStackScrollFrameRef.current) {
      window.cancelAnimationFrame(heroStackScrollFrameRef.current);
    }

    const root = document.documentElement;
    const previousScrollBehavior = root.style.scrollBehavior;
    root.style.scrollBehavior = "auto";

    const step = (currentTime: number) => {
      const progress = Math.min(1, (currentTime - startTime) / duration);
      const easedProgress = easeOutSine(progress);

      window.scrollTo({ top: startY + distance * easedProgress, behavior: "auto" });

      if (progress < 1) {
        heroStackScrollFrameRef.current = window.requestAnimationFrame(step);
      } else {
        heroStackScrollFrameRef.current = null;
        root.style.scrollBehavior = previousScrollBehavior;
      }
    };

    heroStackScrollFrameRef.current = window.requestAnimationFrame(step);
  };

  const approachSection = (
    <section className="project-case-section" id="approach">
          <div className="inner">
            <div className="project-case-section__heading">
              <p>{slug === "cogic" ? "Problem & Solution" : "Approach"}</p>
              <h2>{slug === "cogic" ? "문제와 해결" : "Why it was built this way."}</h2>
              {slug === "cogic" ? <p className="cogic-section-description">흩어진 코드 관계를 편집기 안에서 이해하고 다시 원본으로 이동하는 흐름을 설계했습니다.</p> : null}
            </div>
            <div className="project-case-approach">
              {slug !== "cogic" ? <article className="project-case-approach__item">
                <h3>Overview</h3>
                <p>{card.detail.overview}</p>
              </article> : null}
              <article className="project-case-approach__item">
                <h3>Problem</h3>
                <p>{card.detail.problem}</p>
              </article>
              <article className="project-case-approach__item project-case-approach__item--wide">
                <h3>Solution</h3>
                <p>{card.detail.solution}</p>
              </article>
            </div>
          </div>
        </section>
  );

  return (
    <div className={`page-shell project-case-page project-case-page--${slug}`}>
      <AnimatedFavicon />
      <SiteHeader items={caseNavigationItems} />
      <main className="wrapper project-case" id="content">
        <section className="project-case-hero" id="overview" ref={heroRef}>
          <div className="inner">
            <div className="project-case-hero__grid">
              <div className="project-case-hero__copy">
                <p className="project-case-kicker">{card.category}</p>
                <h1>{card.title}</h1>
                <p>{card.description}</p>
                <div className="project-case-hero__actions">
                  {githubLink ? (
                    <a href={githubLink.href} target="_blank" rel="noreferrer" aria-label={`Open ${card.title} GitHub repository`}>
                      <GitHubIcon />
                    </a>
                  ) : null}
                  {marketplaceLink ? (
                    <a
                      href={marketplaceLink.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${card.title} Visual Studio Marketplace page`}
                    >
                      <MarketplaceIcon />
                    </a>
                  ) : null}
                  {chromeWebStoreLink ? (
                    <a
                      href={chromeWebStoreLink.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${card.title} Chrome Web Store page`}
                    >
                      <MarketplaceIcon />
                    </a>
                  ) : null}
                  {liveSiteLink ? (
                    <a
                      href={liveSiteLink.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`Open ${card.title} live site`}
                    >
                      <LiveSiteIcon />
                    </a>
                  ) : null}
                  {caseStudyPdf ? (
                    <a
                      href={caseStudyPdf.href}
                      download={caseStudyPdf.downloadName}
                      aria-label={`${card.title} 문서 PDF 다운로드`}
                    >
                      <DocumentIcon />
                    </a>
                  ) : null}
                  {slug === "cogic" ? <a href="#cogic-film" className="cogic-hero-film-link">소개 영상 보기 <span aria-hidden="true">↘</span></a> : null}
                </div>
              </div>
              <div className="project-case-hero__media-wrap" ref={heroMediaWrapRef}>
                <div className="project-case-hero__media">
                  <ProjectHeroImageStack card={card} images={galleryImages} />
                </div>
              </div>
            </div>
          </div>
          {heroStackCount > 1 ? (
            <button className="project-case-hero__stack-jump" type="button" onClick={scrollToHeroStack}>
              View stack <DownIcon />
            </button>
          ) : null}
        </section>

        {slug === "cogic" ? approachSection : null}

        <section className="project-case-section project-case-section--dark" id="result">
          <div className="inner">
            {slug === "cogic" ? (
              <>
                <div className="project-case-section__heading">
                  <p>Overview</p>
                  <h2>프로젝트 개요</h2>
                </div>
                <dl className="cogic-overview">
                  <div><dt>Period</dt><dd>{card.detail.period}</dd></div>
                  <div><dt>Role</dt><dd>정적 분석 · 그래프 시각화 · 확장 프로그램 설계 및 개발</dd></div>
                  <div><dt>Stack</dt><dd>{card.detail.stack.join(" · ")}</dd></div>
                </dl>
                <div className="cogic-results">
                  <p className="cogic-results__label">Key Results</p>
                  <ul className="cogic-results__list">
                    <li><strong>v0.3.0</strong><span>VS Code Marketplace 안정화 릴리스 · 2026.12</span></li>
                    <li><strong>−71.1%</strong><span>활성 편집 조건의 analyzer 중앙값 · 캐시 재측정</span></li>
                    <li><strong>우수상</strong><span>2026 SCHU AI·SW Festival 연계 학과 우수작품 시상</span></li>
                  </ul>
                  <p className="cogic-results__note">성능 수치는 특정 실험 환경의 분석 시간입니다. 측정 조건은 아래에서 설명합니다.</p>
                </div>
              </>
            ) : <>
            <div className="project-case-section__heading">
              <p>Project Detail</p>
              <h2>What the project actually contains.</h2>
            </div>
            <div className="project-case-metrics">
              <article className={`project-case-metric${card.detail.role.length > 28 ? " project-case-metric--long" : ""}`}>
                <span>Role</span>
                <strong>{card.detail.role}</strong>
                <p>제가 맡은 설계와 구현 범위입니다.</p>
              </article>
              {card.detail.period ? (
                <article className="project-case-metric">
                  <span>Period</span>
                  <strong>{card.detail.period}</strong>
                  <p>작업 기간과 프로젝트 진행 맥락입니다.</p>
                </article>
              ) : null}
              <article className={`project-case-metric${card.detail.stack.join(", ").length > 28 ? " project-case-metric--long" : ""}`}>
                <span>Stack</span>
                <strong>{card.detail.stack.slice(0, 4).join(", ")}</strong>
                <p>{card.detail.stack.slice(4).join(", ") || "핵심 구현에 사용한 주요 기술입니다."}</p>
              </article>
              {card.detail.awards?.length ? (
                <article className="project-case-metric project-case-metric--award">
                  <span>Award</span>
                  <strong className="project-case-metric__body-text">{card.detail.awards.join("\n")}</strong>
                </article>
              ) : null}
            </div>
            <ul className="project-case-outcomes">
              {card.detail.highlights.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
            </>}
          </div>
        </section>

        {card.title === "Peephole" ? (
          <section className="project-case-section" aria-labelledby="peephole-fullstack-title">
            <div className="inner">
              <div className="project-case-section__heading"><p>Full-stack preview</p><h2 id="peephole-fullstack-title">격리된 실행과 운영 검증</h2></div>
              <div className="project-case-approach">
                <article className="project-case-approach__item"><h3>실행 경계</h3><p>지원되는 풀스택 조합에서는 백엔드를 별도의 non-root gVisor 샌드박스에서 실행합니다. 외부 송신을 차단하고 필요한 임시 데이터베이스는 프리뷰 단위로 생성하고 회수합니다.</p></article>
                <article className="project-case-approach__item"><h3>검증 범위</h3><p>2026년 10월 제한된 운영 Canary에서 확장을 통한 프런트엔드와 백엔드 실행, 종료 후 자원 정리를 확인했습니다. 이후 안정 버전으로 롤백했으며 일반 운영 배포와 최종 확장 버전의 운영 환경 종단 검증은 남아 있습니다.</p><a href="https://github.com/The-peephole/peephole/blob/092d9398f7f007dd3807e47bea2709b564485277/docs/M12_PRODUCTION_CANARY_20261016.md" target="_blank" rel="noreferrer">Canary 검증 기록 ↗</a></article>
              </div>
            </div>
          </section>
        ) : null}
        {slug !== "cogic" ? approachSection : null}

        {slug === "cogic" ? <CogicEngineering diagram={caseStudy.architecture?.diagram} /> : null}

        {caseStudy.architecture && slug !== "cogic" ? (
          <section className="project-case-section" id="architecture">
            <div className="inner">
              <div className="project-case-section__heading">
                <p>{caseStudy.architecture.eyebrow}</p>
                <h2>{slug === "cogic" ? "시스템 구조" : caseStudy.architecture.title}</h2>
                {slug === "cogic" ? <p className="cogic-section-description">분석 엔진과 Webview를 타입이 정의된 메시지 계약으로 연결합니다.</p> : null}
              </div>
              {slug === "cogic" ? <p className="cogic-diagram-hint">다이어그램은 좌우로 스크롤할 수 있습니다.</p> : null}
              {caseStudy.architecture.diagram ? <ArchitectureDiagram diagram={caseStudy.architecture.diagram} /> : null}
              {caseStudy.architecture.flowDiagram ? <SystemFlowDiagram diagram={caseStudy.architecture.flowDiagram} /> : null}
              {caseStudy.architecture.clientBackendDiagram ? (
                <ClientBackendDiagram diagram={caseStudy.architecture.clientBackendDiagram} />
              ) : null}
              {caseStudy.architecture.pipelineDiagram ? (
                <PipelineArchitectureDiagram diagram={caseStudy.architecture.pipelineDiagram} />
              ) : null}
              {caseStudy.architecture.gridDiagram ? <GridArchitectureDiagram diagram={caseStudy.architecture.gridDiagram} /> : null}
              {slug === "cogic" ? (
                <div className="cogic-architecture-notes">
                  <p><strong>분석</strong> Extension Host가 TypeScript Program과 TypeChecker로 코드 관계를 분석합니다.</p>
                  <p><strong>표현</strong> Webview는 전달받은 그래프를 렌더링하고 탐색 동작을 처리합니다.</p>
                  <p><strong>연결</strong> 두 영역은 타입이 정의된 메시지로 분석 결과와 원본 이동 요청을 주고받습니다.</p>
                </div>
              ) : <div className="project-case-approach">
                {caseStudy.architecture.items.map((item, index, items) => (
                  <article
                    className={`project-case-approach__item${
                      index === items.length - 1 && items.length % 2 !== 0 ? " project-case-approach__item--wide" : ""
                    }`}
                    key={item.title}
                  >
                    <h3>{item.title}</h3>
                    <p>{item.body}</p>
                    {item.table ? (
                      <table className="project-case-table">
                        <thead>
                          <tr>
                            <th>{item.table.columns[0]}</th>
                            <th>{item.table.columns[1]}</th>
                          </tr>
                        </thead>
                        <tbody>
                          {item.table.rows.map((row) => (
                            <tr key={row.join("-")}>
                              <td>{row[0]}</td>
                              <td>{row[1]}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    ) : item.points?.length ? (
                      <ul>
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>}
            </div>
          </section>
        ) : null}

        {caseStudy.performance && slug !== "cogic" ? (
          <section className="project-case-section project-case-section--dark" id="performance">
            <div className="inner">
              <div className="project-case-section__heading">
                <p>{caseStudy.performance.eyebrow}</p>
                <h2>{slug === "cogic" ? "분석 성능과 정합성" : caseStudy.performance.title}</h2>
                {slug === "cogic" ? <p className="cogic-section-description">활성 편집과 반복 요청을 구분해 캐시 효과와 결과 일치 여부를 측정했습니다.</p> : null}
              </div>
              <div className="project-case-stats">
                {caseStudy.performance.stats.map((stat) => (
                  <article className={`project-case-stats__item${stat.tone ? ` project-case-stats__item--${stat.tone}` : ""}`} key={stat.label}>
                    <strong>{stat.value}</strong>
                    <span>{stat.label}</span>
                    <p className="project-case-stats__note">{stat.note}</p>
                    {stat.detail ? <p className="project-case-stats__detail">{stat.detail}</p> : null}
                  </article>
                ))}
              </div>
              {slug === "cogic" ? (
                <div className="cogic-cache-summary">
                  <p><strong>Full Result Cache</strong><span>동일한 분석 요청의 결과를 재사용합니다. 반복 요청 결과는 최적 조건으로 별도 표기했습니다.</span></p>
                  <p><strong>SourceFile Cache</strong><span>편집 중 바뀌지 않은 의존성 파일의 파싱 결과를 재사용합니다.</span></p>
                  <p><strong>측정 범위</strong><span>Workspace 파일 목록 캐시는 위 analyzer 성능 측정에 포함하지 않았습니다.</span></p>
                </div>
              ) : caseStudy.performance.layers?.length ? (
                <div className="project-case-pipeline-wrap">
                  <p className="project-case-pipeline-wrap__caption">
                    Full Result Cache와 SourceFile Cache를 분리해, 동일 요청 반복과 실제 편집 중 dependency 재사용을 서로 다른 계층에서 처리합니다.
                  </p>
                  <div className="project-case-pipeline">
                    {caseStudy.performance.flowInput ? (
                      <div className="project-case-pipeline__io">
                        <span>{caseStudy.performance.flowInput.label}</span>
                        <p>{caseStudy.performance.flowInput.note}</p>
                      </div>
                    ) : null}
                    <span className="project-case-pipeline__arrow" aria-hidden="true" />
                    <ol className="project-case-pipeline__layers" aria-label="캐시 계층 구조">
                      {caseStudy.performance.layers.map((layer) => (
                        <li key={layer.badge}>
                          <div className="project-case-pipeline__layer-main">
                            <span className="project-case-pipeline__badge">{layer.badge}</span>
                            <strong>{layer.title}</strong>
                            <p>{layer.detail}</p>
                          </div>
                          {layer.tags?.length ? (
                            <div className="project-case-pipeline__layer-keys">
                              <span>Cache Key</span>
                              <div className="project-case-chips">
                                {layer.tags.map((tag) => (
                                  <span className="project-case-chip" key={tag}>
                                    {tag}
                                  </span>
                                ))}
                              </div>
                            </div>
                          ) : null}
                        </li>
                      ))}
                    </ol>
                    <span className="project-case-pipeline__arrow" aria-hidden="true" />
                    {caseStudy.performance.flowOutput ? (
                      <div className="project-case-pipeline__io">
                        <span>{caseStudy.performance.flowOutput.label}</span>
                        <p>{caseStudy.performance.flowOutput.note}</p>
                      </div>
                    ) : null}
                  </div>
                </div>
              ) : null}
              {slug !== "cogic" ? <ul className="project-case-outcomes">
                {caseStudy.performance.notes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul> : null}
              {slug === "cogic" ? (
                <p className="cogic-performance-source">캐시 용량을 넘는 합성 작업에서는 성능이 저하된 조건도 있었습니다. <a href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/exp02-results.md" target="_blank" rel="noreferrer">측정 조건과 결과 보기 ↗</a></p>
              ) : null}
            </div>
          </section>
        ) : null}

        {caseStudy.process ? (
          <section className="project-case-section project-case-section--dark" id="process">
            <div className="inner">
              <div className="project-case-section__heading">
                <p>{caseStudy.process.eyebrow}</p>
                <h2>{caseStudy.process.title}</h2>
              </div>
              <div className="project-case-process-body">
                <div className="project-case-process-flows">
                  {caseStudy.process.flows.map((flow) => (
                    <div className="project-case-hpipeline" key={flow.title}>
                      <p className="project-case-hpipeline__title">{flow.title}</p>
                      <ol className="project-case-hpipeline__steps" aria-label={flow.title}>
                        {flow.steps.map((step) => (
                          <li key={step}>{step}</li>
                        ))}
                      </ol>
                      <p className="project-case-hpipeline__caption">{flow.caption}</p>
                    </div>
                  ))}
                </div>
                {caseStudy.process.tables?.length ? (
                  <div className="project-case-process-table">
                    {caseStudy.process.tables.map((table) => (
                      <div className="project-case-process-table__item" key={table.title}>
                        <p className="project-case-hpipeline__title">{table.title}</p>
                        <table className="project-case-table project-case-table--dark">
                          <thead>
                            <tr>
                              <th>{table.columns[0]}</th>
                              <th>{table.columns[1]}</th>
                            </tr>
                          </thead>
                          <tbody>
                            {table.rows.map((row) => (
                              <tr key={row.join("-")}>
                                <td>{row[0]}</td>
                                <td>{row[1]}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>
          </section>
        ) : null}

        {card.title === "Cogic" ? (
          <section className="project-case-section" id="cogic-film" aria-labelledby="cogic-film-title">
            <div className="inner">
              <div className="project-case-section__heading"><p>Product Experience</p><h2 id="cogic-film-title">탐색 경험</h2><p className="cogic-section-description">소스 코드의 관계를 그래프로 살펴보고 원본으로 이동합니다.</p></div>
              <CogicVideo />
              <div className="cogic-features">
                <article className="cogic-feature">
                  <div className="cogic-feature__copy"><h3>Semantic Zoom</h3><p>확대 수준에 따라 Folder·File·Symbol·Detail 네 단계로 정보 밀도를 조절합니다. 폴더 관계에서 심볼과 시그니처까지 필요한 맥락을 살펴볼 수 있습니다.</p><p>수동 View 제어는 WebGL 렌더러에서 사용할 수 있습니다.</p></div>
                  <CogicVideo src="/assets/Cogic/semantic-zoom-p23.mp4" poster="/assets/Cogic/semantic-zoom-p23-poster.png" label="Semantic Zoom 단계별 그래프 탐색 시연" width={1440} height={774} controls />
                </article>
                <article className="cogic-feature">
                  <div className="cogic-feature__copy"><h3>Graph Debugger</h3><p>시작과 끝 심볼을 선택해 정적 호출 관계의 대표 경로를 그래프에서 확인합니다. VS Code 디버거의 중단 지점 스택 샘플도 별도로 살펴볼 수 있습니다.</p><p>실행 샘플은 전체 실행 추적이 아닙니다.</p></div>
                  <CogicVideo src="/assets/Cogic/graph-debugger-static.mp4" poster="/assets/Cogic/graph-debugger-static-poster.png" label="Graph Debugger의 정적 호출 경로 탐색 시연" width={1400} height={1032} controls />
                </article>
              </div>
            </div>
          </section>
        ) : null}
        {caseStudy.uxFlow && slug !== "cogic" ? (
          <section className="project-case-section" id="uxflow">
            <div className="inner">
              <div className="project-case-section__heading">
                <p>{caseStudy.uxFlow.eyebrow}</p>
                <h2>{slug === "cogic" ? "코드 탐색 경험" : caseStudy.uxFlow.title}</h2>
                {slug === "cogic" ? <p className="cogic-section-description">그래프 탐색부터 원본 이동, 실행 맥락 확인과 결과 공유까지 이어집니다.</p> : null}
              </div>
              <div className="project-case-approach">
                {caseStudy.uxFlow.items.map((item) => (
                  <article className="project-case-approach__item" key={item.tag}>
                    <h3>
                      <span className="project-case-approach__tag">{item.tag}</span>
                      {item.title}
                    </h3>
                    <p>{item.body}</p>
                    {item.points?.length ? (
                      <ul>
                        {item.points.map((point) => (
                          <li key={point}>{point}</li>
                        ))}
                      </ul>
                    ) : null}
                  </article>
                ))}
              </div>
            </div>
          </section>
        ) : null}

        {slug !== "cogic" ? <ProjectScreenFlowCamera card={card} images={galleryImages} /> : null}

        {slug === "cogic" && marketplaceLink && marketplaceExtensionId ? (
          <MarketplaceDownloadChart extensionId={marketplaceExtensionId} marketplaceHref={marketplaceLink.href} />
        ) : null}
        <section className="project-case-section project-case-finale" id="structure">
          <div className="inner">
            {slug !== "cogic" ? <div className="project-case-finale__grid">
              <article className="project-case-finale__flow">
                <p>{caseStudy.finale.flow.eyebrow}</p>
                <h2>{slug === "cogic" ? "분석 흐름" : caseStudy.finale.flow.title}</h2>
                <ol className="project-case-flow" aria-label={`${card.title} 핵심 작동 흐름`}>
                  {caseStudy.finale.flow.steps.map((step, index) => (
                    <li key={step.label}>
                      <span className="project-case-flow__index" aria-hidden="true">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <strong>{step.label}</strong>
                        <p>{step.detail}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </article>
              <article className="project-case-finale__decisions">
                <p>{caseStudy.finale.decisions.eyebrow}</p>
                <h2>{slug === "cogic" ? "탐색 설계" : caseStudy.finale.decisions.title}</h2>
                <ul>
                  {caseStudy.finale.decisions.points.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            </div> : null}
            {card.detail.links?.length || caseStudyPdf ? (
              <>
              {slug === "cogic" ? <div className="project-case-section__heading cogic-resources-heading"><p>Resources</p><h2>관련 자료</h2></div> : null}
              <nav className="project-case-finale__cta" aria-label={`${card.title} 프로젝트 링크`}>
                {card.detail.links?.map((link) => (
                  <a href={link.href} target="_blank" rel="noreferrer" key={`${link.label}-${link.href}`}>
                    {getProjectLinkLabel(link.label)}
                    <span aria-hidden="true">↗</span>
                  </a>
                ))}
                {caseStudyPdf ? (
                  <a href={caseStudyPdf.href} download={caseStudyPdf.downloadName}>
                    Case Study PDF
                    <span aria-hidden="true">↓</span>
                  </a>
                ) : null}
                {slug === "cogic" ? <a href="https://github.com/ppsssj/Cogic/tree/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments" target="_blank" rel="noreferrer">연구 및 실험 자료 <span aria-hidden="true">↗</span></a> : null}
                {slug === "cogic" ? <a href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/exp02-results.md" target="_blank" rel="noreferrer">캐시 성능 실험 <span aria-hidden="true">↗</span></a> : null}
                {slug === "cogic" ? <a href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/p14-accuracy/README.md" target="_blank" rel="noreferrer">정확도 감사 <span aria-hidden="true">↗</span></a> : null}
                {slug === "cogic" ? <a href="https://github.com/ppsssj/Cogic/blob/8e45a0d85d8947cc3cd20becb81a5851fa716218/docs/thesis-experiments/p13-tool-comparison/results-real-world.md" target="_blank" rel="noreferrer">도구 비교 결과 <span aria-hidden="true">↗</span></a> : null}
              </nav>
              </>
            ) : null}
          </div>
        </section>
        {slug !== "cogic" && marketplaceLink && marketplaceExtensionId ? (
          <MarketplaceDownloadChart extensionId={marketplaceExtensionId} marketplaceHref={marketplaceLink.href} />
        ) : null}
      </main>
      <FloatingMenu
        items={caseNavigationItems}
        githubHref={githubLink?.href ?? siteMeta.visitHref}
        secondaryAction={secondaryActionLink}
        showMail={false}
        autoHideOnScroll={slug === "cogic"}
      />
      <FooterSection />
    </div>
  );
}
