"use client";

import Image from "next/image";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppCardPreview, GooglePlayBadge } from "@/components/AppShowcase";
import ProjectModal from "@/components/ProjectModal";
import TiltCard, { type GlowColor } from "@/components/TiltCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { countByTrack, projects } from "@/data/projects";
import { TRACK_STYLES } from "@/lib/track-styles";
import type { Project, ProjectTrack } from "@/lib/types";

type Filter = "all" | ProjectTrack;

const FILTERS: {
  id: Filter;
  labelKey: "filterAll" | "filterHardware" | "filterSoftware" | "filterFuture";
  icon?: string;
  hover: string;
}[] = [
  { id: "all", labelKey: "filterAll", hover: "hover:text-cyber-cyan" },
  { id: "hardware", labelKey: "filterHardware", icon: "fa-microchip text-amber-gold", hover: "hover:text-amber-gold" },
  { id: "software", labelKey: "filterSoftware", icon: "fa-code text-cyber-cyan", hover: "hover:text-cyber-cyan" },
  { id: "future", labelKey: "filterFuture", icon: "fa-atom text-purple-400", hover: "hover:text-purple-400" },
];

const VISIBLE_STACK = 3;

const TRACK_GLOW: Record<ProjectTrack, GlowColor> = { hardware: "amber", software: "cyan", future: "purple" };

function ProjectCard({ project, onOpen }: { project: Project; onOpen: (p: Project) => void }) {
  const { t, lang, isRTL } = useLanguage();
  const s = TRACK_STYLES[project.track];
  const extra = project.stack.length - VISIBLE_STACK;

  return (
    <TiltCard
      as="article"
      glow={TRACK_GLOW[project.track]}
      onClick={() => onOpen(project)}
      className={`glass-panel hover-lift ${s.hover} group flex h-full cursor-pointer flex-col justify-between rounded-3xl p-6`}
    >
      <div>
        {project.screens && (
          <div className="relative -mx-1 mb-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E17]">
            <AppCardPreview screens={project.screens} icon={project.appIcon} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-[#0A0E17] to-transparent" />
            {project.playStoreUrl && (
              <span className="absolute start-3 top-3 z-10 flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#0A0E17]/85 px-2.5 py-1 text-[11px] font-bold text-emerald-400 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {t.playLiveBadge}
              </span>
            )}
          </div>
        )}
        {project.image && !project.screens && (
          <div className="relative -mx-1 mb-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0A0E17]">
            <Image
              src={project.image.src}
              alt={project.image.alt[lang]}
              fill
              sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
              className="object-cover object-[70%_center] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-[#0A0E17]/70 via-transparent to-transparent" />
            {project.liveUrl && (
              <span className="absolute start-3 top-3 flex items-center gap-1.5 rounded-full border border-emerald-400/40 bg-[#0A0E17]/85 px-2.5 py-1 text-[11px] font-bold text-emerald-400 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {t.liveBadge}
              </span>
            )}
          </div>
        )}

        <div className="mb-3 flex items-center justify-between gap-2">
          <span className={`rounded-full border px-3 py-1 text-xs font-bold ${s.cardBadge}`}>{project.badge[lang]}</span>
          <div
            className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/5 transition-transform group-hover:scale-110 ${s.text}`}
          >
            <i aria-hidden className={`fa-solid ${project.icon}`} />
          </div>
        </div>

        <div className="mb-2 flex items-center gap-1.5 text-[11px] font-semibold text-slate-400">
          <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.bg}`} />
          <span>{project.status[lang]}</span>
        </div>

        <h3
          className={`font-heading mb-3 text-xl leading-snug font-extrabold text-white transition-colors ${s.groupHoverText}`}
        >
          {project.title[lang]}
        </h3>

        <p className="mb-5 text-sm leading-relaxed text-slate-300">{project.shortDesc[lang]}</p>
      </div>

      <div>
        <ul className="mb-5 flex flex-wrap gap-1.5" dir="ltr">
          {project.stack.slice(0, VISIBLE_STACK).map((tech) => (
            <li
              key={tech}
              className="tech-mono rounded-md border border-white/10 bg-[#0A0E17]/90 px-2.5 py-1 text-[11px] text-slate-300"
            >
              {tech}
            </li>
          ))}
          {extra > 0 && (
            <li className="tech-mono rounded-md bg-white/5 px-2 py-1 text-[11px] text-slate-400">+{extra}</li>
          )}
        </ul>

        {project.playStoreUrl && <GooglePlayBadge href={project.playStoreUrl} className="mb-2.5" />}
        {project.pagePath && (
          <Link
            href={project.pagePath}
            onClick={(e) => e.stopPropagation()}
            aria-label={`${t.projectPage}: ${project.title[lang]}`}
            className={`font-heading mb-2.5 flex w-full items-center justify-between rounded-xl px-4 py-3 text-xs font-extrabold text-obsidian transition-all hover:brightness-110 sm:text-sm ${s.bg}`}
          >
            <span>{t.projectPage}</span>
            <i aria-hidden className="fa-solid fa-file-lines" />
          </Link>
        )}
        <button
          type="button"
          aria-haspopup="dialog"
          className={`font-heading flex w-full items-center justify-between rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-xs font-bold text-white transition-all sm:text-sm ${s.groupHoverButton}`}
        >
          <span>{t.viewDetails}</span>
          <i aria-hidden className={`fa-solid ${isRTL ? "fa-arrow-left" : "fa-arrow-right"}`} />
        </button>
      </div>
    </TiltCard>
  );
}

export default function Projects() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const clearTimer = useRef<number | undefined>(undefined);

  const visible = filter === "all" ? projects : projects.filter((p) => p.track === filter);

  const openProject = useCallback((p: Project) => {
    window.clearTimeout(clearTimer.current);
    setActive(p);
    setOpen(true);
  }, []);

  const closeProject = useCallback(() => {
    setOpen(false);
    // Keep content mounted until the fade-out transition finishes.
    clearTimer.current = window.setTimeout(() => setActive(null), 300);
  }, []);

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  return (
    <section id="projects" className="relative border-t border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <span className="tech-mono mb-2 block text-xs font-semibold tracking-widest text-amber-gold uppercase">
              {"// INNOVATIONS_SYSTEMS_AND_FUTURE_R&D"}
            </span>
            <h2 className="text-3xl font-black text-white sm:text-4xl">{t.projectsHeading}</h2>
            <p className="mt-2 max-w-2xl text-sm text-slate-400 sm:text-base">{t.projectsSub}</p>
          </div>

          <div
            role="group"
            aria-label={t.filterAria}
            className="flex flex-wrap gap-2 rounded-2xl border border-white/10 bg-slate-900/90 p-2"
          >
            {FILTERS.map((f) => {
              const selected = filter === f.id;
              const count = f.id === "all" ? projects.length : countByTrack(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f.id)}
                  className={`flex items-center gap-1.5 rounded-xl px-3.5 py-2.5 text-xs font-bold transition-all sm:text-sm ${
                    selected ? "bg-cyber-cyan text-obsidian shadow-md" : `text-slate-300 ${f.hover}`
                  }`}
                >
                  {f.icon && <i aria-hidden className={`fa-solid ${f.icon} ${selected ? "text-obsidian!" : ""}`} />}
                  <span>
                    {t[f.labelKey]} ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} onOpen={openProject} />
          ))}
        </div>
      </div>

      <ProjectModal project={active} open={open} onClose={closeProject} />
    </section>
  );
}
