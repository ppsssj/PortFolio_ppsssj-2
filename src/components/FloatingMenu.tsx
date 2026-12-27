import { useEffect, useMemo, useState } from "react";

import { GitHubIcon, GmailIcon } from "./ContactIcons";
import { navigationItems, siteMeta, type LinkItem } from "../data/portfolio";
import { scrollToAnchor } from "../utils/anchorScroll";

type FloatingMenuProps = {
  items?: LinkItem[];
  githubHref?: string;
  secondaryAction?: LinkItem;
  showMail?: boolean;
  autoHideOnScroll?: boolean;
};

function HomeIcon() {
  return (
    <svg className="ico-svg menu-float__home-icon" viewBox="0 0 24 24" width="18" aria-hidden="true">
      <path d="M3.4 11.1 12 3.8l8.6 7.3-1.3 1.5-1.2-1V20h-4.3v-5.2h-3.6V20H5.9v-8.4l-1.2 1-1.3-1.5Z" />
    </svg>
  );
}

function ExternalLinkIcon() {
  return (
    <svg className="ico-svg" viewBox="0 0 24 24" width="18" aria-hidden="true">
      <path d="M13 5h6v6M19 5l-8 8" />
      <path d="M17 13v6H5V7h6" />
    </svg>
  );
}

export function FloatingMenu({
  items = navigationItems,
  githubHref = siteMeta.visitHref,
  secondaryAction,
  showMail = true,
  autoHideOnScroll = false,
}: FloatingMenuProps) {
  const homeItem = useMemo(() => items.find((item) => item.label.toLowerCase() === "home"), [items]);
  const menuItems = useMemo(() => items.filter((item) => item.label.toLowerCase() !== "home"), [items]);
  const firstAnchorHref = menuItems.find((item) => item.href.startsWith("#"))?.href ?? menuItems[0]?.href ?? "";
  const [activeHref, setActiveHref] = useState(firstAnchorHref);
  const [isScrollHidden, setIsScrollHidden] = useState(false);

  useEffect(() => {
    if (!autoHideOnScroll) return;
    let previousY = window.scrollY;
    const onScroll = () => {
      const currentY = window.scrollY;
      const delta = currentY - previousY;
      if (currentY < 160 || delta < -3) setIsScrollHidden(false);
      else if (delta > 3) setIsScrollHidden(true);
      previousY = currentY;
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [autoHideOnScroll]);

  useEffect(() => {
    const anchorItems = menuItems.filter((item) => item.href.startsWith("#"));
    const sectionIds = anchorItems.map((item) => item.href.replace("#", ""));

    const updateActiveSection = () => {
      const viewportAnchor = window.scrollY + window.innerHeight * 0.42;
      let currentHref = anchorItems[0]?.href ?? menuItems[0]?.href ?? "";

      sectionIds.forEach((id) => {
        const section = document.getElementById(id);

        if (section && section.offsetTop <= viewportAnchor) {
          currentHref = `#${id}`;
        }
      });

      setActiveHref(currentHref);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, [firstAnchorHref, menuItems]);

  return (
    <div className={`menu-float menu-float--portfolio is-visible${autoHideOnScroll ? " menu-float--autohide" : ""}${isScrollHidden ? " is-scroll-hidden" : ""}`}>
      <div className="inner">
        <div className="menu-float__inner">
          <div className="menu-float__wrapper">
            {homeItem ? (
              <a
                className="button button--medium--rounded floating-action-button menu-float__home-button"
                href={homeItem.href}
                aria-label="Home"
                onClick={(event) => scrollToAnchor(event, homeItem.href, homeItem.scrollOffset)}
              >
                <span className="floating-action-button__icon">
                  <HomeIcon />
                </span>
                <span className="floating-action-button__text">Home</span>
              </a>
            ) : null}
            <div className="menu-float__bottom">
              <div className="menu-float__layout menu-float__layout--secondary">
                <div className="menu-float__content">
                  <div className="menu-float__progress">
                    <div className="menu-float__bar" />
                  </div>
                  <ul className="menu-float__nav">
                    {menuItems.map((item) => (
                      <li key={item.label}>
                        <a
                          className={`menu-float__item${activeHref === item.href ? " is-active" : ""}`}
                          href={item.href}
                          onClick={(event) => scrollToAnchor(event, item.href, item.scrollOffset)}
                        >
                          {item.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="menu-float__layout menu-float__layout--tertiary">
                <div className="menu-float__content">
                  <strong>
                    <a className="button button--medium--rounded floating-action-button" href={githubHref} target="_blank" rel="noreferrer" aria-label={siteMeta.visitLabel}>
                      <span className="floating-action-button__icon">
                        <GitHubIcon />
                      </span>
                      <span className="floating-action-button__text">{siteMeta.visitLabel}</span>
                    </a>
                  </strong>
                  {secondaryAction ? (
                    <a
                      className="button button--medium--rounded button--accent is-custom floating-action-button floating-action-button--external"
                      href={secondaryAction.href}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${secondaryAction.label} 열기`}
                      title={secondaryAction.label}
                    >
                      <span className="floating-action-button__icon">
                        <ExternalLinkIcon />
                      </span>
                      <strong className="floating-action-button__text">{secondaryAction.label}</strong>
                    </a>
                  ) : null}
                  {showMail ? (
                    <a
                      className="button button--medium--rounded button--accent is-custom floating-action-button"
                      href={siteMeta.secondaryCtaHref}
                      aria-label={siteMeta.secondaryCtaLabel}
                    >
                      <span className="floating-action-button__icon">
                        <GmailIcon />
                      </span>
                      <strong className="floating-action-button__text">{siteMeta.secondaryCtaLabel}</strong>
                    </a>
                  ) : null}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
