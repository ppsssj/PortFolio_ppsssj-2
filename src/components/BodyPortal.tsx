import { useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";

const subscribe = () => () => {};

/** Renders into document.body in the browser. Prerendered HTML and hydration leave it out, so both agree. */
export function BodyPortal({ children }: { children: ReactNode }) {
  const inBrowser = useSyncExternalStore(subscribe, () => true, () => false);
  return inBrowser ? createPortal(children, document.body) : null;
}
