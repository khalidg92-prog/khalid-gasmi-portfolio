"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { AppScreens, GooglePlayBadge } from "@/components/AppShowcase";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { TRACK_STYLES } from "@/lib/track-styles";
import type { Project } from "@/lib/types";

interface ProjectModalProps {
  project: Project | null;
  open: boolean;
  onClose: () => void;
}

const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';

export default function ProjectModal({ project, open, onClose }: ProjectModalProps) {
  const { t, lang, isRTL } = useLanguage();
  const boxRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  // Lock scroll, move focus in, restore focus on close, handle Escape + focus trap.
  useEffect(() => {
    if (!open) return;
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    closeBtnRef.current?.focus({ preventScroll: true });
    boxRef.current?.scrollTo({ top: 0 });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab" || !boxRef.current) return;
      const nodes = Array.from(boxRef.current.querySelectorAll<HTMLElement>(FOCUSABLE));
      if (nodes.length === 0) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previouslyFocused?.focus({ preventScroll: true });
    };
  }, [open, onClose]);

  const s = project ? TRACK_STYLES[project.track] : TRACK_STYLES.software;

  return (
    <div
      className={`modal-overlay fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-3 backdrop-blur-md sm:p-4 ${
        open ? "open" : ""
      }`}
      inert={!open}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div
        ref={boxRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
        className={`modal-box glass-panel relative max-h-[90vh] w-full overflow-y-auto rounded-3xl p-5 shadow-2xl sm:p-8 ${
          project?.image || project?.screens ? "max-w-3xl" : "max-w-2xl"
        } ${s.modalBorder}`}
      >
        <button
          ref={closeBtnRef}
          type="button"
          onClick={onClose}
          aria-label={t.modalClose}
          className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-slate-300 transition-all hover:bg-rose-500/20 hover:text-rose-400"
        >
          <i aria-hidden className="fa-solid fa-xmark text-lg" />
        </button>

        {project && (
          <div className="space-y-6">
            <div>
              <div className="mb-3 flex flex-wrap items-center gap-2">
                <span className={`inline-block rounded-full border px-3 py-1 text-xs font-bold ${s.modalBadge}`}>
                  {project.badge[lang]}
                </span>
                <span className="inline-block rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs font-semibold text-slate-200">
                  {project.status[lang]}
                </span>
              </div>
              <h3
                id="project-modal-title"
                className="font-heading text-2xl leading-tight font-black text-white sm:text-3xl"
              >
                {project.title[lang]}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">{project.shortDesc[lang]}</p>
              {project.playStoreUrl && <GooglePlayBadge href={project.playStoreUrl} className="mt-4" />}
            </div>

            {project.screens && (
              <figure className="space-y-3">
                <figcaption className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  <i aria-hidden className={`fa-solid fa-mobile-screen-button ${s.text}`} />
                  {t.modalScreensTitle}
                </figcaption>
                <AppScreens screens={project.screens} />
              </figure>
            )}

            {project.image && (
              <figure className="space-y-2">
                <figcaption className="flex items-center gap-2 text-xs font-bold tracking-wider text-slate-400 uppercase">
                  <i aria-hidden className={`fa-solid fa-display ${s.text}`} />
                  {t.modalScreenshotTitle}
                </figcaption>
                <a
                  href={project.liveUrl ?? project.image.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block overflow-hidden rounded-2xl border border-white/10 bg-[#0c0e11]"
                >
                  <Image
                    src={project.image.src}
                    width={project.image.width}
                    height={project.image.height}
                    alt={project.image.alt[lang]}
                    sizes="(min-width: 800px) 704px, 100vw"
                    className="h-auto w-full"
                  />
                </a>
              </figure>
            )}

            <div className="space-y-2 rounded-2xl border border-white/10 bg-[#0c0e11]/85 p-5">
              <h4 className={`flex items-center gap-2 text-sm font-bold ${s.text}`}>
                <i aria-hidden className="fa-solid fa-diagram-project" />
                <span>{t.modalArchTitle}</span>
              </h4>
              <p className="text-sm leading-relaxed text-slate-200">{project.architecture[lang]}</p>
            </div>

            <div className="space-y-2.5">
              <h4 className="flex items-center gap-2 text-sm font-bold text-white">
                <i aria-hidden className={`fa-solid fa-circle-check ${s.text}`} />
                <span>{t.modalHighlightsTitle}</span>
              </h4>
              <ul className="space-y-2">
                {project.highlights[lang].map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-slate-300">
                    <span className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${s.bg}`} />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="mb-3 text-xs font-bold tracking-wider text-slate-400 uppercase">{t.modalStackTitle}</h4>
              <ul className="flex flex-wrap gap-2" dir="ltr">
                {project.stack.map((tech) => (
                  <li
                    key={tech}
                    className={`tech-mono rounded-xl border bg-[#0c0e11] px-3 py-1.5 text-xs text-slate-100 ${s.stackBorder}`}
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/10 pt-4">
              <div className="flex flex-wrap items-center gap-3">
                {project.pagePath && (
                  <Link
                    href={project.pagePath}
                    onClick={onClose} // the page state survives navigation, so "Back" would reopen the dialog
                    className={`font-heading flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold text-obsidian transition-all hover:brightness-110 ${s.bg}`}
                  >
                    <i aria-hidden className="fa-solid fa-file-lines" />
                    <span>{t.projectPage}</span>
                  </Link>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-heading flex items-center gap-2 rounded-xl bg-linear-to-r from-cyber-cyan to-sky-400 px-6 py-3 text-sm font-extrabold text-obsidian shadow-[0_10px_30px_-8px_rgba(200,169,110,0.45)] transition-all hover:brightness-110"
                  >
                    <i aria-hidden className="fa-solid fa-arrow-up-right-from-square" />
                    <span>{t.modalLive}</span>
                  </a>
                )}
                <a
                  href="#contact"
                  onClick={onClose}
                  className={
                    project.liveUrl || project.pagePath
                      ? "font-heading flex items-center gap-2 rounded-xl border border-white/15 bg-white/5 px-6 py-3 text-sm font-bold text-white transition-all hover:border-cyber-cyan/60"
                      : `font-heading flex items-center gap-2 rounded-xl px-6 py-3 text-sm font-extrabold text-obsidian transition-all hover:opacity-90 ${s.bg}`
                  }
                >
                  <i aria-hidden className={`fa-solid fa-paper-plane ${isRTL ? "-scale-x-100" : ""}`} />
                  <span>{t.modalCta}</span>
                </a>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-white/5 px-5 py-3 text-sm font-semibold text-slate-300 transition-all hover:bg-white/10"
              >
                {t.modalClose}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
