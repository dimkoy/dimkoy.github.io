"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { showTheme, storedTheme } from "./theme";

// Always sets data-theme, resolving "system" from the OS and following it when it changes: Tailwind's
// `dark:` variant (and the glass components built on it) keys on data-theme alone.
const script = `(function(){var d=document.documentElement,m=matchMedia("(prefers-color-scheme: dark)");function s(){var t=null;try{t=localStorage.getItem("theme")}catch(e){}d.dataset.theme=t==="light"||t==="dark"?t:m.matches?"dark":"light"}s();m.addEventListener("change",s)})();`;

const subscribe = () => () => {};

/**
 * Applies the persisted theme before hydration to avoid a flash of the wrong theme.
 * The inline <script> is emitted only in server HTML: after hydration the component renders
 * nothing, so React never creates a raw <script> on the client (which it warns about and
 * would not execute anyway — the theme has already been applied by then).
 */
export function ThemeScript() {
  const isServerHtml = useSyncExternalStore(subscribe, () => false, () => true);
  // Switching locale remounts the root layout, and React then clears every attribute of <html>
  // (it is a singleton) before setting `lang` again. This puts data-theme back before paint.
  useLayoutEffect(() => {
    if (!document.documentElement.dataset.theme) showTheme(storedTheme());
  }, []);
  if (!isServerHtml) return null;
  return <script dangerouslySetInnerHTML={{ __html: script }} />;
}
