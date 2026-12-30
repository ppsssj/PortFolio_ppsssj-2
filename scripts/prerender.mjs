// Writes one complete HTML file per page after `vite build`, plus sitemap.xml, robots.txt and 404.html.
import { mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { getPageMeta, pagePaths, render, siteOrigin } from "../.ssr/entry-server.js";

const template = readFileSync("dist/index.html", "utf8");
const escape = (s) => s.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const heroPosition = readFileSync("scripts/hero-position.js", "utf8").replace(/^\/\/.*\n/gm, "").trim();
const font = readdirSync("dist/assets").find((f) => /^inter-tight-latin-wght-normal-.*\.woff2$/.test(f));
if (!font) throw new Error("Inter Tight latin font not found");
const urlOf = (path) => siteOrigin + path;

function swap(html, pattern, value) {
  if ((html.match(new RegExp(pattern.source, "g")) ?? []).length !== 1) throw new Error("index.html changed: " + pattern);
  return html.replace(pattern, () => value);
}

const person = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: "박성진",
  jobTitle: "Software Engineer",
  url: siteOrigin + "/",
  sameAs: ["https://github.com/ppsssj"],
};

for (const path of pagePaths) {
  const meta = getPageMeta(path);
  if (meta.path !== path) throw new Error("No page for " + path);
  const body = render(path);
  if ((body.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error(path + " must have exactly one h1");
  const title = escape(meta.title);
  const description = escape(meta.description);
  const extra = [
    `<link rel="canonical" href="${urlOf(path)}" />`,
    `<link rel="preload" href="/assets/${font}" as="font" type="font/woff2" crossorigin />`,
  ];
  // Holds the first paint until the hero is placed (Chromium; other browsers ignore it). The page is about 8 KB.
  if (path !== "/") extra.push(`<link rel="expect" href="#hero-placed" blocking="render" />`);
  if (path === "/") extra.push(`<script type="application/ld+json">${JSON.stringify(person)}</script>`);
  let html = template;
  html = swap(html, /<title>[^<]*<\/title>/, `<title>${title}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*" \/>/, `<meta name="description" content="${description}" />\n    ${extra.join("\n    ")}`);
  html = swap(html, /<meta property="og:url" content="[^"]*" \/>/, `<meta property="og:url" content="${urlOf(path)}" />`);
  for (const [attr, name, value] of [
    ["property", "og:title", title], ["property", "og:description", description],
    ["name", "twitter:title", title], ["name", "twitter:description", description],
  ]) html = swap(html, new RegExp(`<meta ${attr}="${name}" content="[^"]*" />`), `<meta ${attr}="${name}" content="${value}" />`);
  html = swap(html, /<body>/, `<body class="${meta.bodyClass}">`);
  html = swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>${path === "/" ? "" : `\n    <script>${heroPosition}</script>\n    <template id="hero-placed"></template>`}`);
  const dir = "dist" + (path === "/" ? "" : path);
  mkdirSync(dir, { recursive: true });
  writeFileSync(dir + "/index.html", html);
  console.log(path, html.length);
}

writeFileSync(
  "dist/sitemap.xml",
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pagePaths.map((p) => `  <url><loc>${urlOf(p)}</loc></url>`).join("\n")}\n</urlset>\n`,
);
writeFileSync("dist/robots.txt", `User-agent: *\nAllow: /\nSitemap: ${siteOrigin}/sitemap.xml\n`);
writeFileSync(
  "dist/404.html",
  `<!doctype html>
<html lang="ko"><head><meta charset="UTF-8" /><meta name="viewport" content="width=device-width, initial-scale=1.0" /><meta name="robots" content="noindex" />
<link rel="icon" type="image/svg+xml" href="/favicon.svg" /><title>페이지를 찾을 수 없습니다 | 박성진</title>
<style>body{margin:0;min-height:100vh;display:grid;place-content:center;gap:16px;padding:24px;font:16px/1.6 system-ui,sans-serif;color:#111;background:#fff}h1{margin:0;font-size:28px}p{margin:0}a{color:inherit}</style></head>
<body><h1>페이지를 찾을 수 없습니다</h1><p>주소가 바뀌었거나 없는 페이지입니다.</p><p><a href="/">포트폴리오 홈으로</a></p></body></html>
`,
);
rmSync(".ssr", { recursive: true, force: true });
