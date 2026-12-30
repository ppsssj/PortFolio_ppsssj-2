import { useEffect, useRef, useState } from "react";

import { creatorCredits, heroGallery, siteMeta } from "../data/portfolio";

const iconPaths = {
  bookmark: "M7 4.5A1.5 1.5 0 0 1 8.5 3h7A1.5 1.5 0 0 1 17 4.5V21l-5-3-5 3V4.5Z",
  share: "M18 8a3 3 0 1 0-2.83-4A3 3 0 0 0 15 5l-6.2 3.1A3 3 0 1 0 9 13.9l6.2 3.1a3 3 0 1 0 .8-1.8l-6.2-3.1a3 3 0 0 0 0-2.2L16 6.8A3 3 0 0 0 18 8Z",
  link: "M10.6 13.4a4 4 0 0 0 5.66 0l2.14-2.14a4 4 0 0 0-5.66-5.66L11.5 6.84m1.9 3.76a4 4 0 0 0-5.66 0L5.6 12.74a4 4 0 1 0 5.66 5.66l1.24-1.24",
} as const;

function PortfolioIcon({ id }: { id: keyof typeof iconPaths }) {
  return (
    <svg className="ico-svg" viewBox="0 0 24 24" width="20" aria-hidden="true">
      <path d={iconPaths[id]} fill={id === "share" ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function CreditBadge({
  name,
  role,
  badge,
}: {
  name: string;
  role: string;
  badge?: string;
}) {
  const initials = badge ?? name.slice(0, 2).toUpperCase();

  return (
    <li>
      <div className="users-credits__item">
        <figure className="avatar-name">
          <div className="avatar-name__link">
            <div className="avatar-name__img avatar-name__img--placeholder">
              {initials}
            </div>
            <figcaption className="avatar-name__name">
              <strong className="link-underlined">{name}</strong>
              <span>{role}</span>
            </figcaption>
          </div>
        </figure>
      </div>
    </li>
  );
}

const stickyBrandIndexes = new Set([0, 3, 5]);

type StickyLetter = {
  char: string;
  index: number;
  left: number;
  targetLeft: number;
  top: number;
  width: number;
};

export function CreatorSection() {
  const [stickyLetters, setStickyLetters] = useState<StickyLetter[]>([]);
  const [isBrandSticky, setIsBrandSticky] = useState(false);
  const [brandGatherProgress, setBrandGatherProgress] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const letterRefs = useRef<Array<HTMLSpanElement | null>>([]);
  const stickyLettersRef = useRef<StickyLetter[]>([]);

  useEffect(() => {
    const measureLetters = () => {
      const measuredLetters = Array.from(stickyBrandIndexes)
        .map((index) => {
          const element = letterRefs.current[index];

          if (!element) {
            return null;
          }

          const rect = element.getBoundingClientRect();

          return {
            char: element.textContent ?? "",
            index,
            left: rect.left,
            targetLeft: rect.left,
            top: rect.top,
            width: rect.width,
          };
        })
        .filter((letter): letter is StickyLetter => Boolean(letter));

      if (measuredLetters.length > 0) {
        const totalWidth = measuredLetters.reduce(
          (sum, letter) => sum + letter.width,
          0,
        );
        const groupedStart = window.innerWidth / 2 - totalWidth / 2;
        let nextLeft = groupedStart;

        measuredLetters.forEach((letter) => {
          letter.targetLeft = nextLeft;
          nextLeft += letter.width;
        });
      }

      stickyLettersRef.current = measuredLetters;
      setStickyLetters(measuredLetters);
    };

    const updateStickyState = () => {
      const section = sectionRef.current;
      const firstLetter = stickyLettersRef.current[0];

      if (!section || !firstLetter) {
        return;
      }

      const sectionRect = section.getBoundingClientRect();
      const shouldStick =
        sectionRect.top < 0 && sectionRect.bottom > firstLetter.top + 20;
      const gatherDistance = Math.max(window.innerHeight * 0.52, 1);
      const isPastCreator = sectionRect.bottom <= firstLetter.top + 20;
      const progress = isPastCreator
        ? 1
        : Math.min(Math.max(-sectionRect.top / gatherDistance, 0), 1);

      setIsBrandSticky(shouldStick);
      setBrandGatherProgress(sectionRect.top >= 0 ? 0 : progress);
    };

    const handleScroll = () => {
      updateStickyState();
    };

    const handleResize = () => {
      measureLetters();
      updateStickyState();
    };

    measureLetters();
    updateStickyState();
    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return (
    <section className="anchor-section" id="creator" ref={sectionRef}>
      <div
        className={`brand-sticky-letters${isBrandSticky ? " is-visible" : ""}`}
        aria-hidden="true"
      >
        {stickyLetters.map((letter) => (
            <span
              className="brand-sticky-letters__item"
              key={`${letter.char}-${letter.index}`}
              style={
                {
                  "--brand-letter-left": `${letter.left}px`,
                  "--brand-letter-target-left": `${letter.targetLeft}px`,
                  "--brand-letter-progress": brandGatherProgress,
                  "--brand-letter-opacity": isBrandSticky ? 1 : 0,
                  left: `${letter.left}px`,
                  top: `${letter.top}px`,
                  width: `${letter.width}px`,
                } as React.CSSProperties
              }
            >
              {letter.char}
            </span>
        ))}
      </div>
      <div className="content-header">
        <div className="block">
          <div className="inner">
            <div className="head-site">
              <div className="head-toolbar">
                <div className="head-toolbar__right">
                  <ul className="toolbar-bts">
                    <li>
                      <span className="toolbar-bts__item">
                        <PortfolioIcon id="bookmark" />
                      </span>
                    </li>
                    <li>
                      <span className="toolbar-bts__item">
                        <PortfolioIcon id="share" />
                      </span>
                    </li>
                    <li>
                      <a
                        className="toolbar-bts__item"
                        href={siteMeta.visitHref}
                      >
                        <PortfolioIcon id="link" />
                      </a>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="c-heading text-center">
                <div className="c-heading__top">
                  <h2 className="text-default">{siteMeta.title}</h2>
                </div>
                <div className="c-heading__middle">
                  <h1 className="heading-1 hero-brand-title">
                    <a href={siteMeta.visitHref} aria-label={siteMeta.brand}>
                      {siteMeta.brand.split("").map((char, index) => (
                        <span
                          className={
                            stickyBrandIndexes.has(index) && isBrandSticky
                              ? "hero-brand-title__letter is-hidden"
                              : "hero-brand-title__letter"
                          }
                          key={`${char}-${index}`}
                          ref={(element) => {
                            letterRefs.current[index] = element;
                          }}
                          style={
                            stickyBrandIndexes.has(index)
                              ? {
                                  opacity:
                                    1 - Math.min(brandGatherProgress * 2.5, 1),
                                }
                              : {
                                  color: `rgb(${34 + (255 - 34) * brandGatherProgress} ${34 + (255 - 34) * brandGatherProgress} ${34 + (255 - 34) * brandGatherProgress})`,
                                  opacity:
                                    1 - Math.min(brandGatherProgress * 1.35, 1),
                                }
                          }
                        >
                          {char}
                        </span>
                      ))}
                    </a>
                  </h1>
                </div>
                <div className="c-heading__bottom">
                  <p className="c-heading__description">
                    {siteMeta.description}
                  </p>
                  <div className="head-site__credits">
                    <div className="users-credits">
                      <ul className="users-credits__details">
                        {creatorCredits.map((credit) => (
                          <CreditBadge key={credit.name} {...credit} />
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              <ul className="gallery-site" data-header-floating="show">
                {heroGallery.map((image) => (
                  <li key={image}>
                    <div className="box-figure">
                      <img
                        className="gallery-site__img"
                        src={image}
                        fetchPriority="high"
                        alt="Portfolio preview"
                      />
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
