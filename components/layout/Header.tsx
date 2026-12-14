import Link from "next/link";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { site } from "@/lib/site";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, dict }: { locale: Locale; dict: Dictionary }) {
  const items = [
    { href: localePath(locale, "/"), label: dict.nav.resume },
    { href: localePath(locale, "/projects"), label: dict.nav.projects },
    { href: localePath(locale, "/blog"), label: dict.nav.blog },
    { href: localePath(locale, "/stats"), label: dict.nav.stats },
  ];
  return (
    <header className="sticky top-0 z-20 px-3 pt-3 sm:px-4">
      <GlassCard tint={0.7} blur={8} className="mx-auto flex max-w-5xl flex-wrap items-center gap-x-3 gap-y-2 sm:gap-x-6 rounded-3xl px-5 py-2.5 sm:rounded-full sm:pl-6 sm:pr-3">
        <Link href={localePath(locale, "/")} className="font-semibold tracking-tight text-ink">
          {site.name}
        </Link>
        <nav aria-label="Main" className="order-3 flex w-full gap-4 text-sm sm:order-none sm:w-auto">
          {items.map((i) => (
            <Link key={i.href} href={i.href} className="text-ink2 hover:text-ink">
              {i.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-1 sm:gap-2">
          <LocaleSwitcher current={locale} />
          <ThemeToggle labels={{ ...dict.theme }} />
        </div>
      </GlassCard>
    </header>
  );
}
