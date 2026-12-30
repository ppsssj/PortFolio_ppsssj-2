import { renderToString } from "react-dom/server";

import App from "./App";
import { setServerPath } from "./utils/location";

export { getPageMeta, pagePaths, siteOrigin } from "./pageMeta";

export function render(path: string) {
  setServerPath(path);
  return renderToString(<App />);
}
