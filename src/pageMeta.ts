import { allProjectCards, getProjectSlug } from "./data/portfolio";

export const siteOrigin = "https://ppsssj.is-a.dev";
const home = {
  title: "박성진 | Software Engineer — Applications & Developer Tools",
  description:
    "웹 애플리케이션과 개발자 도구를 설계·구현하며, 프론트엔드부터 API·데이터·실행 환경까지 다루는 Software Engineer 박성진의 포트폴리오입니다.",
};

export type PageMeta = { path: string; title: string; description: string; bodyClass: string };

export function findProject(path: string) {
  const slug = path.match(/^\/projects\/([^/]+)\/?$/)?.[1];
  return allProjectCards.find((card) => getProjectSlug(card) === slug) ?? null;
}

/** The body classes match what each page adds on mount. Without them the layout moves when scripts start. */
export function getPageMeta(path: string): PageMeta {
  const project = findProject(path);
  if (!project) return { path: "/", ...home, bodyClass: "has-header-above has-content-header" };
  return {
    path: `/projects/${getProjectSlug(project)}`,
    title: `${project.title} | 박성진 · Software Engineer`,
    description: project.description,
    bodyClass: "has-content-header",
  };
}

export const pagePaths = ["/", ...allProjectCards.map((card) => `/projects/${getProjectSlug(card)}`)];
