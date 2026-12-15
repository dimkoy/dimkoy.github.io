export type Theme = "system" | "light" | "dark";

/** The theme the visitor chose, or "system" when nothing is stored. */
export function storedTheme(): Theme {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

/** Remembers the choice; "system" is stored as no choice at all. */
export function saveTheme(theme: Theme) {
  try {
    if (theme === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", theme);
  } catch {}
}

/** Sets data-theme on <html>, resolving "system" from the OS: Tailwind's `dark:` keys on it alone. */
export function showTheme(theme: Theme) {
  document.documentElement.dataset.theme =
    theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
}
