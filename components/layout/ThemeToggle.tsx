"use client";

import { useSyncExternalStore } from "react";

type Theme = "system" | "light" | "dark";
const order: Theme[] = ["system", "light", "dark"];
const EVENT = "themechange";

function read(): Theme {
  try {
    const t = localStorage.getItem("theme");
    return t === "light" || t === "dark" ? t : "system";
  } catch {
    return "system";
  }
}

function subscribe(cb: () => void) {
  window.addEventListener("storage", cb);
  window.addEventListener(EVENT, cb);
  return () => {
    window.removeEventListener("storage", cb);
    window.removeEventListener(EVENT, cb);
  };
}

function apply(theme: Theme) {
  const root = document.documentElement;
  root.dataset.theme = theme === "system" ? (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light") : theme;
  try {
    if (theme === "system") localStorage.removeItem("theme");
    else localStorage.setItem("theme", theme);
  } catch {}
  window.dispatchEvent(new Event(EVENT));
}

export function ThemeToggle({ labels }: { labels: Record<Theme, string> & { label: string } }) {
  const theme = useSyncExternalStore(subscribe, read, () => "system" as Theme);
  const next = order[(order.indexOf(theme) + 1) % order.length];
  const icon = theme === "light" ? "☀︎" : theme === "dark" ? "☾" : "◐";

  // Matches the GlassTabs size="sm" pill beside it in the header: 36 px tall (h-7 + p-1), same track and focus colours.
  return (
    <button
      type="button"
      onClick={() => apply(next)}
      className="inline-flex size-9 items-center justify-center rounded-full bg-black/[0.05] text-sm text-ink2 outline-none transition-colors hover:bg-black/[0.09] hover:text-ink focus-visible:ring-2 focus-visible:ring-[#3291FF] dark:bg-white/[0.08] dark:hover:bg-white/[0.14]"
      aria-label={`${labels.label}: ${labels[theme]}`}
      title={`${labels.label}: ${labels[theme]}`}
    >
      <span aria-hidden="true">{icon}</span>
    </button>
  );
}
