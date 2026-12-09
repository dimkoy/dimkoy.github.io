import Link from "next/link";
import { GlassCard } from "@/components/liquid-glass/glass-card";
import { ProjectIcon } from "@/components/projects/ProjectIcon";
import { projectUrl } from "@/content/projects";
import type { Project } from "@/content/types";
import { formatPeriod } from "@/lib/format";
import { localePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";

type Props = { project: Project; locale: Locale; dict: Dictionary; /** h2 on the projects index, h3 when nested under a section heading */ headingLevel?: "h2" | "h3" };

export function ProjectCard({ project, locale, dict, headingLevel = "h3" }: Props) {
  const p = project.i18n[locale];
  const H = headingLevel;
  const external = Boolean(project.externalUrl);
  return (
    <GlassCard tint={0.55} className="flex rounded-2xl">
      <Link href={projectUrl(project, (path) => localePath(locale, path))} target={external ? "_blank" : undefined} rel={external ? "noopener" : undefined} className="group flex w-full flex-col rounded-2xl p-5">
        <div className="flex items-center justify-between gap-3 text-xs text-muted">
          <span className="uppercase tracking-wider">{dict.projects.kinds[project.kind]}</span>
          <span className="tnum">{formatPeriod(project.period.start, project.period.end, dict.home.present, locale)}</span>
        </div>
        <H className="mt-2 flex items-center gap-2 text-lg font-semibold group-hover:text-accent"><ProjectIcon src={project.icon} size={28} />{p.title}{external && <span aria-hidden="true"> ↗</span>}</H>
        <p className="mt-1 text-sm text-ink2">{p.tagline}</p>
        {project.metrics && (
          <dl className="mt-4 flex flex-wrap gap-x-5 gap-y-2">
            {project.metrics.slice(0, 3).map((m) => (
              <div key={m.label.en}>
                <dt className="sr-only">{m.label[locale]}</dt>
                <dd className="text-sm"><b className="font-semibold tnum">{m.value}</b> <span className="text-muted">{m.label[locale]}</span></dd>
              </div>
            ))}
          </dl>
        )}
        <p className="mt-auto pt-4 flex flex-wrap gap-1.5">
          {project.tech.slice(0, 5).map((t) => <span key={t} className="rounded-md border border-line bg-white/40 px-1.5 py-0.5 dark:bg-white/5 text-xs text-ink2">{t}</span>)}
        </p>
      </Link>
    </GlassCard>
  );
}
