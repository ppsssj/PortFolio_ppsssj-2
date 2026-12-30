let serverPath = "/";

/** Set by the prerender script before each page is rendered. */
export function setServerPath(path: string) {
  serverPath = path;
}

export function getCurrentPath() {
  return typeof window === "undefined" ? serverPath : window.location.pathname;
}
