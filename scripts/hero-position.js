// Inlined into prerendered project pages. Places the desktop hero before the first paint with the same
// arithmetic as measureLayout() in ProjectCaseStudyPage.tsx, so the page does not move when React starts.
(function () {
  var hero = document.querySelector(".project-case-page--renewal .project-case-hero");
  var grid = hero && hero.querySelector(".project-case-hero__grid");
  if (!grid || matchMedia("(max-width: 1024px)").matches || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  var menu = document.querySelector(".menu-float");
  var wrapper = menu && menu.querySelector(".menu-float__wrapper");
  var reserve = (wrapper ? wrapper.offsetHeight : 55) + (menu ? parseFloat(getComputedStyle(menu).bottom) || 0 : 0) + 16;
  var top = hero.getBoundingClientRect().top + scrollY;
  var padding = Math.min(180, Math.max(36, (innerHeight - top - reserve - grid.offsetHeight) / 2));
  hero.style.setProperty("--case-hero-top-padding", padding.toFixed(2) + "px");
  var media = hero.querySelector(".project-case-hero__media");
  if (media) hero.style.setProperty("--case-stack-jump-top", (media.getBoundingClientRect().bottom - hero.getBoundingClientRect().top + 10).toFixed(2) + "px");
})();
