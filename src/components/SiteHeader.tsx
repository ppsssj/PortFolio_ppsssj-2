import {
  useEffect,
  useRef,
  useState,
  type KeyboardEvent as ReactKeyboardEvent,
  type PointerEvent as ReactPointerEvent,
} from "react";
import { BodyPortal } from "./BodyPortal";
import { GitHubIcon, GmailIcon } from "./ContactIcons";
import { navigationItems, projectNavigationItems, type LinkItem } from "../data/portfolio";
import { scrollToAnchor } from "../utils/anchorScroll";
import { getCurrentPath } from "../utils/location";

type SiteHeaderProps = {
  items?: LinkItem[];
};

export function SiteHeader({ items }: SiteHeaderProps) {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [isDraggingProgress, setIsDraggingProgress] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const thumbRef = useRef<HTMLDivElement>(null);
  const progressShellRef = useRef<HTMLDivElement>(null);
  const progressControlRef = useRef<HTMLDivElement>(null);
  const isDraggingProgressRef = useRef(false);
  const isProgressNavigationRef = useRef(false);
  const moveFrameRef = useRef<number | null>(null);
  const settleFrameRef = useRef<number | null>(null);
  const settleTimeoutRef = useRef<number | null>(null);
  const pendingClientXRef = useRef(0);
  const targetScrollTopRef = useRef(0);
  const isScrolled = scrollProgress > 0.5;
  const isProjectPage = getCurrentPath().startsWith("/projects/");
  const headerNavigationItems = items ?? (isProjectPage ? projectNavigationItems : navigationItems);

  const getScrollableHeight = () =>
    Math.max(document.documentElement.scrollHeight, document.body.scrollHeight) - window.innerHeight;

  const clearSettleChecks = () => {
    if (settleFrameRef.current !== null) {
      window.cancelAnimationFrame(settleFrameRef.current);
      settleFrameRef.current = null;
    }

    if (settleTimeoutRef.current !== null) {
      window.clearTimeout(settleTimeoutRef.current);
      settleTimeoutRef.current = null;
    }
  };

  const finishProgressNavigation = () => {
    clearSettleChecks();
    isProgressNavigationRef.current = false;
  };

  const scheduleProgressNavigationRelease = () => {
    clearSettleChecks();

    const checkIfSettled = () => {
      if (Math.abs(window.scrollY - targetScrollTopRef.current) < 2) {
        finishProgressNavigation();
        return;
      }

      settleFrameRef.current = window.requestAnimationFrame(checkIfSettled);
    };

    settleFrameRef.current = window.requestAnimationFrame(checkIfSettled);
    settleTimeoutRef.current = window.setTimeout(finishProgressNavigation, 1400);
  };

  const setProgress = (nextProgress: number, shouldScroll: boolean) => {
    const clampedProgress = Math.min(100, Math.max(0, nextProgress));

    if (thumbRef.current) {
      thumbRef.current.style.left = `${clampedProgress}%`;
    }

    const hasScrolled = clampedProgress > 0.5;
    progressShellRef.current?.classList.toggle("is-scrolled", hasScrolled);
    progressControlRef.current?.classList.toggle("is-scrolled", hasScrolled);
    progressControlRef.current?.setAttribute("aria-valuenow", String(Math.round(clampedProgress)));
    setScrollProgress(clampedProgress);

    if (shouldScroll) {
      const scrollableHeight = getScrollableHeight();
      const targetScrollTop = scrollableHeight * (clampedProgress / 100);

      targetScrollTopRef.current = targetScrollTop;
      isProgressNavigationRef.current = true;
      window.scrollTo({
        top: targetScrollTop,
        behavior: isDraggingProgressRef.current ? "auto" : "smooth",
      });
      scheduleProgressNavigationRelease();
    }
  };

  const moveScrollToClientX = () => {
    const track = trackRef.current;

    if (!track) {
      return;
    }

    const rect = track.getBoundingClientRect();
    const rawProgress = ((pendingClientXRef.current - rect.left) / rect.width) * 100;

    setProgress(rawProgress, true);
    moveFrameRef.current = null;
  };

  const scheduleScrollMove = (clientX: number) => {
    pendingClientXRef.current = clientX;

    if (moveFrameRef.current !== null) {
      return;
    }

    moveFrameRef.current = window.requestAnimationFrame(moveScrollToClientX);
  };

  const navigateHome = () => {
    window.history.pushState(null, "", "/");
    window.dispatchEvent(new Event("pushstate"));
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleProgressPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.currentTarget.setPointerCapture(event.pointerId);
    isDraggingProgressRef.current = true;
    setIsDraggingProgress(true);
    scheduleScrollMove(event.clientX);
  };

  const handleProgressPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!isDraggingProgressRef.current) {
      return;
    }

    scheduleScrollMove(event.clientX);
  };

  const handleProgressPointerUp = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.currentTarget.hasPointerCapture(event.pointerId)) {
      event.currentTarget.releasePointerCapture(event.pointerId);
    }

    isDraggingProgressRef.current = false;
    setIsDraggingProgress(false);
  };

  const handleProgressKeyDown = (event: ReactKeyboardEvent<HTMLDivElement>) => {
    const step = event.shiftKey ? 10 : 5;
    let nextProgress: number | null = null;

    if (event.key === "ArrowRight" || event.key === "ArrowDown" || event.key === "PageDown") {
      nextProgress = scrollProgress + step;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowUp" || event.key === "PageUp") {
      nextProgress = scrollProgress - step;
    } else if (event.key === "Home") {
      nextProgress = 0;
    } else if (event.key === "End") {
      nextProgress = 100;
    }

    if (nextProgress !== null) {
      event.preventDefault();
      setProgress(nextProgress, true);
    }
  };

  useEffect(() => {
    const updateScrollProgress = () => {
      if (isDraggingProgressRef.current || isProgressNavigationRef.current) {
        return;
      }

      const scrollableHeight = getScrollableHeight();
      const nextProgress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;

      setProgress(nextProgress, false);
    };

    const cancelProgressNavigation = () => {
      if (!isDraggingProgressRef.current) {
        finishProgressNavigation();
      }
    };

    updateScrollProgress();
    window.addEventListener("scroll", updateScrollProgress, { passive: true });
    window.addEventListener("resize", updateScrollProgress);
    window.addEventListener("wheel", cancelProgressNavigation, { passive: true });
    window.addEventListener("touchmove", cancelProgressNavigation, { passive: true });
    window.addEventListener("keydown", cancelProgressNavigation);

    return () => {
      window.removeEventListener("scroll", updateScrollProgress);
      window.removeEventListener("resize", updateScrollProgress);
      window.removeEventListener("wheel", cancelProgressNavigation);
      window.removeEventListener("touchmove", cancelProgressNavigation);
      window.removeEventListener("keydown", cancelProgressNavigation);

      if (moveFrameRef.current !== null) {
        window.cancelAnimationFrame(moveFrameRef.current);
      }

      clearSettleChecks();
    };
  }, []);

  return (
    <>
      <a className="skip-link visually-hidden" href="#content">
        본문으로 건너뛰기
      </a>
      <header id="header">
      <div className="inner">
        <div className="c-header-main">
          <div className="header-main">
            <div className="header-main__overlay" />
            <div className="header-main__container">
              <div className="header-main__hamburger" aria-hidden="true">
                <svg className="ico-svg" viewBox="0 0 20 20" width="16" aria-hidden="true">
                  <path d="M3 6h14M3 10h14M3 14h14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
                </svg>
              </div>

              <a className="header-main__logo" href={isProjectPage ? "/" : "#creator"} aria-label="PPsssJ portfolio home">
                PPsssJ
              </a>

              <nav className="nav-header-main" aria-label="Primary">
                <ul className="nav-header-main__list">
                  {headerNavigationItems.map((item) => (
                    <li className="nav-header-main__item" key={item.label}>
                      <a
                        className="nav-header-main__link"
                        href={item.href}
                        onClick={(event) => {
                          if (item.href === "/") {
                            event.preventDefault();
                            navigateHome();
                            return;
                          }

                          scrollToAnchor(event, item.href, item.scrollOffset);
                        }}
                      >
                        {item.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>

              <div className="header-main__search" aria-hidden="true" />

              <div className="header-main__right">
                <div className="header-main__bts">
                  <a className="button button--small--rounded header-action-button" href="https://github.com/ppsssj" aria-label="GitHub">
                    <span className="header-action-button__text">GitHub</span>
                    <span className="header-action-button__icon">
                      <GitHubIcon />
                    </span>
                  </a>
                  <a
                    className="button button--small--outline--rounded header-action-button"
                    href="mailto:ppssjj020222@gmail.com"
                    aria-label="Send mail"
                  >
                    <span className="header-action-button__text">Send mail</span>
                    <span className="header-action-button__icon">
                      <GmailIcon />
                    </span>
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </header>

      <BodyPortal>
        <div
          ref={progressShellRef}
          className={`scroll-progress-shell${isProjectPage ? " is-project-page" : ""}${isScrolled ? " is-scrolled" : ""}${isDraggingProgress ? " is-dragging" : ""}`}
        >
          <div
            ref={progressControlRef}
            className={`scroll-progress${isScrolled ? " is-scrolled" : ""}${isDraggingProgress ? " is-dragging" : ""}`}
            role="slider"
            aria-label="Page scroll position"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(scrollProgress)}
            tabIndex={0}
            onPointerDown={handleProgressPointerDown}
            onPointerMove={handleProgressPointerMove}
            onPointerUp={handleProgressPointerUp}
            onPointerCancel={handleProgressPointerUp}
            onKeyDown={handleProgressKeyDown}
          >
            <div className="scroll-progress__track" ref={trackRef}>
              <div
                ref={thumbRef}
                className="scroll-progress__thumb"
                style={{ left: `${scrollProgress}%` }}
              />
            </div>
          </div>
        </div>
      </BodyPortal>
    </>
  );
}
