"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname, useRouter } from "next/navigation";
import { GlassTabs } from "@/components/liquid-glass/glass-tabs";
import { localePath, locales, localeNames, type Locale } from "@/lib/i18n/config";

const LOCALE_PREFIX = new RegExp(`^/(${locales.join("|")})(?=/|$)`);
const options = locales.map((l) => ({
  value: l,
  label: (
    <span lang={l} title={localeNames[l]}>
      {l.toUpperCase()}
    </span>
  ),
}));

/**
 * Language switch as a Liquid Glass segmented control. A click switches at once. From the
 * keyboard the arrows only move the lens and Enter or Space switches, so a keyboard user can
 * pass a language without the page reloading under them.
 */
export function LocaleSwitcher({ current }: { current: Locale }) {
  const router = useRouter();
  const pathname = usePathname() ?? `/${current}/`;
  const [value, setValue] = useState<Locale>(current);
  const byKeyboard = useRef(false);

  // A page restored from the back/forward cache must show its own language again.
  useEffect(() => {
    const reset = (e: PageTransitionEvent) => e.persisted && setValue(current);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, [current]);

  function go(l: Locale) {
    if (l === current) return;
    try {
      localStorage.setItem("locale", l);
    } catch {}
    router.push(localePath(l, pathname.replace(LOCALE_PREFIX, "")));
  }

  return (
    <div
      onPointerDownCapture={() => (byKeyboard.current = false)}
      onKeyDownCapture={() => (byKeyboard.current = true)}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          go(value);
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setValue(current);
      }}
    >
      <GlassTabs
        aria-label="Language"
        size="sm"
        options={options}
        value={value}
        onValueChange={(l) => {
          setValue(l);
          if (!byKeyboard.current) go(l);
        }}
      />
    </div>
  );
}
