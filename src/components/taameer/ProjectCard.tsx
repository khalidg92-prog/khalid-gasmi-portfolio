"use client";

import Image from "next/image";
import Link from "next/link";
import { AppCardPreview, GooglePlayBadge } from "@/components/AppShowcase";
import TiltCard, { type GlowColor } from "@/components/TiltCard";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TRACK_STYLES } from "@/lib/track-styles";
import type { Project, ProjectTrack } from "@/lib/types";
import { pad2 } from "./SectionHeading";

const VISIBLE_STACK = 3;
const TRACK_GLOW: Record<ProjectTrack, GlowColor> = { hardware: "amber", software: "cyan", future: "purple" };

interface ProjectCardProps {
  project: Project;
  /** 1-based position in the full project list (stable across filters). */
  number: number;
  total: number;
  onOpen: (p: Project) => void;
}

export default function ProjectCard({ project, number, total, onOpen }: ProjectCardProps) {
  const { t, lang, isRTL } = useLanguage();
  const s = TRACK_STYLES[project.track];
  const extra = project.stack.length - VISIBLE_STACK;

  return (
    <TiltCard
      as="article"
      glow={TRACK_GLOW[project.track]}
      maxTilt={3}
      onClick={() => onOpen(project)}
      className={`glass-panel hover-lift ${s.hover} group flex h-full cursor-pointer flex-col justify-between rounded-xl p-6`}
    >
      {/* Anchor target for the hero index (scroll offset comes from html scroll-padding). */}
      <span id={`project-${project.id}`} aria-hidden className="absolute -top-2" />
      <div>
        <div className="mb-5 flex items-center justify-between gap-3 border-b border-white/10 pb-4">
          <span className="tech-mono text-xs text-slate-400" dir="ltr" data-testid="project-number">
            <span className="text-accent">{pad2(number)}</span> / {pad2(total)}
          </span>
          <span className={`border px-2.5 py-0.5 text-[11px] font-semibold ${s.cardBadge}`}>{project.badge[lang]}</span>
        </div>

        {project.screens && (
          <div className="relative mb-5 aspect-[16/9] overflow-hidden border border-white/10 bg-ink">
            <AppCardPreview screens={project.screens} icon={project.appIcon} />
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-ink to-transparent" />
            {project.playStoreUrl && (
              <span className="absolute start-3 top-3 z-10 flex items-center gap-1.5 border border-emerald-400/40 bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {t.playLiveBadge}
              </span>
            )}
          </div>
        )}
        {project.image && !project.screens && (
          <div className="relative mb-5 aspect-[16/9] overflow-hidden border border-white/10 bg-ink">
            <Image
              src={project.image.src}
              alt={project.image.alt[lang]}
              fill
              sizes="(min-width: 1280px) 384px, (min-width: 1024px) 30vw, (min-width: 768px) 45vw, 92vw"
              className="object-cover object-[70%_center] transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-ink/70 via-transparent to-transparent" />
            {project.liveUrl && (
              <span className="absolute start-3 top-3 flex items-center gap-1.5 border border-emerald-400/40 bg-ink/85 px-2.5 py-1 text-[11px] font-semibold text-emerald-400 backdrop-blur">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                {t.liveBadge}
              </span>
            )}
          </div>
        )}

        <div className="mb-3 flex items-center justify-between gap-3">
          <div className="flex items-center gap-1.5 text-[11px] font-medium text-slate-400">
            <span className={`h-1.5 w-1.5 shrink-0 rounded-full ${s.bg}`} />
            <span>{project.status[lang]}</span>
          </div>
          <i aria-hidden className={`fa-solid ${project.icon} shrink-0 text-base ${s.text}`} />
        </div>

        <h3
          className={`font-display mb-3 text-xl leading-snug font-semibold text-paper transition-colors sm:text-[1.35rem] ${s.groupHoverText}`}
        >
          {project.title[lang]}
        </h3>

        <p className="mb-5 text-sm leading-relaxed text-paper-muted">{project.shortDesc[lang]}</p>
      </div>

      <div>
        <ul className="mb-5 flex flex-wrap gap-1.5" dir="ltr">
          {project.stack.slice(0, VISIBLE_STACK).map((tech) => (
            <li key={tech} className="tech-mono border border-white/10 px-2 py-0.5 text-[11px] text-slate-300">
              {tech}
            </li>
          ))}
          {extra > 0 && <li className="tech-mono bg-white/5 px-2 py-0.5 text-[11px] text-slate-400">+{extra}</li>}
        </ul>

        {project.playStoreUrl && <GooglePlayBadge href={project.playStoreUrl} className="mb-2.5" />}
        {project.pagePath && (
          <Link
            href={project.pagePath}
            onClick={(e) => e.stopPropagation()}
            aria-label={`${t.projectPage}: ${project.title[lang]}`}
            className="font-heading mb-2.5 flex w-full items-center justify-between bg-accent px-4 py-3 text-xs font-bold text-ink transition-colors hover:bg-accent-hover sm:text-sm"
          >
            <span>{t.projectPage}</span>
            <i aria-hidden className="fa-solid fa-file-lines" />
          </Link>
        )}
        <button
          type="button"
          aria-haspopup="dialog"
          className="font-heading flex w-full items-center justify-between border-t border-white/10 pt-4 text-xs font-semibold text-paper transition-colors group-hover:text-accent sm:text-sm"
        >
          <span>{t.viewDetails}</span>
          <i
            aria-hidden
            className={`fa-solid ${isRTL ? "fa-arrow-left" : "fa-arrow-right"} text-xs transition-transform group-hover:translate-x-1 rtl:group-hover:-translate-x-1`}
          />
        </button>
      </div>
    </TiltCard>
  );
}
