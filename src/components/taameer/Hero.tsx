"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import SceneFallback from "@/components/SceneFallback";
import { projects } from "@/data/projects";
import { pad2 } from "./SectionHeading";

// Three.js stays out of the initial bundle and never runs on the server.
const InventionScene3D = dynamic(() => import("@/components/InventionScene3D"), {
  ssr: false,
  loading: () => <SceneFallback />,
});

const CHANNELS = [
  { label: "CYAN", color: "bg-[#06b6d4]", delay: "0s" },
  { label: "EMERALD", color: "bg-[#10b981]", delay: "0.6s" },
  { label: "GOLD", color: "bg-[#f59e0b]", delay: "1.2s" },
];

/** Systems with their own page, live platform or store listing, in the order of the project list. */
const KEY_SYSTEMS = projects
  .map((project, i) => ({ project, number: i + 1 }))
  .filter(({ project }) => project.pagePath || project.liveUrl || project.playStoreUrl);

export default function Hero() {
  const { t, lang, isRTL } = useLanguage();

  return (
    <section id="top" className="relative overflow-hidden pt-8 pb-16 lg:pt-12 lg:pb-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Masthead line */}
        <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-b border-white/10 pb-4 text-xs">
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60" />
              <span className="relative inline-flex size-2 rounded-full bg-accent" />
            </span>
            <span className="font-semibold text-accent">{t.heroBadgeLocation}</span>
            <span aria-hidden className="text-slate-600">
              /
            </span>
            <span className="text-paper-muted">{t.heroBadgeRole}</span>
          </div>
          <div dir="ltr" className="tech-mono hidden items-center gap-4 text-[11px] text-slate-400 sm:flex">
            <span className="flex items-center gap-1.5 text-emerald-400">
              <span className="size-1.5 animate-pulse rounded-full bg-emerald-400" />
              ONLINE {"//"} DOHA, QATAR
            </span>
            <span>25.2854° N, 51.5310° E</span>
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-12 lg:mt-14 lg:grid-cols-12 lg:gap-14">
          {/* Editorial copy */}
          <div id="about" className="reveal lg:col-span-7">
            {/* Pre-sized JPEG: served as-is (no /_next/image transformation needed). */}
            <Image
              src="/images/khalid-gasmi.jpg"
              alt="Khalid Gasmi - خاليد كاسمي"
              width={800}
              height={800}
              unoptimized
              preload
              className="mb-8 size-24 border border-accent/40 object-cover sm:size-32"
            />

            <h1 className="font-display leading-[1.02] font-semibold text-paper">
              <span dir="ltr" className="block text-[2.6rem] tracking-tight sm:text-7xl lg:text-[5.25rem]">
                KHALID GASMI
              </span>
              <span lang="ar" className="mt-2 block font-cairo text-3xl text-accent sm:text-5xl">
                خاليد كاسمي
              </span>
            </h1>

            <h2 className="font-heading mt-8 max-w-2xl border-s-2 border-accent ps-5 text-lg leading-relaxed font-medium text-paper sm:text-2xl">
              {t.heroSubtitle}
            </h2>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-paper-muted sm:text-lg">{t.heroBio}</p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="font-heading flex items-center gap-3 bg-accent px-7 py-4 text-sm font-bold text-ink transition-colors hover:bg-accent-hover sm:text-base"
              >
                <span>{t.ctaExplore}</span>
                <i aria-hidden className={`fa-solid ${isRTL ? "fa-arrow-left" : "fa-arrow-right"} text-xs`} />
              </a>
              <a
                href="#contact"
                className="font-heading flex items-center gap-3 border border-white/20 px-7 py-4 text-sm font-semibold text-paper transition-colors hover:border-accent hover:text-accent sm:text-base"
              >
                <i aria-hidden className="fa-solid fa-paper-plane text-xs text-accent" />
                <span>{t.ctaContact}</span>
              </a>
            </div>
          </div>

          {/* 3D Invention Lab + quick index */}
          <div className="lg:col-span-5">
            <div className="relative h-72 border border-white/10 bg-surface sm:h-96 lg:h-[23rem]">
              <InventionScene3D />
              <div
                dir="ltr"
                className="tech-mono pointer-events-none absolute inset-x-3 top-3 flex items-start justify-between gap-3 text-[10px] text-slate-400 sm:text-[11px]"
              >
                <span className="border border-accent/40 bg-ink/75 px-2.5 py-1 text-accent backdrop-blur">
                  INVENTION_CORE.3D {"//"} LIVE
                </span>
                <span className="flex items-center gap-2 border border-white/10 bg-ink/75 px-2.5 py-1 backdrop-blur">
                  {CHANNELS.map((c) => (
                    <span key={c.label} className="flex items-center gap-1">
                      <span
                        className={`h-1.5 w-1.5 animate-pulse rounded-full ${c.color}`}
                        style={{ animationDelay: c.delay }}
                      />
                      <span className="hidden sm:inline">{c.label}</span>
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <nav aria-labelledby="hero-index-heading" className="mt-8">
              <h3
                id="hero-index-heading"
                className="tech-mono mb-1 text-[11px] font-medium tracking-[0.18em] text-slate-400 uppercase"
              >
                {t.heroIndexHeading}
              </h3>
              <ol data-testid="hero-index">
                {KEY_SYSTEMS.map(({ project, number }) => (
                  <li key={project.id}>
                    <a
                      href={`#project-${project.id}`}
                      className="group grid grid-cols-[2.5rem_1fr_auto] items-center gap-3 border-b border-white/10 py-3.5 transition-colors hover:border-accent/50"
                    >
                      <span className="tech-mono text-xs text-accent">{pad2(number)}</span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-paper transition-colors group-hover:text-accent">
                          {project.title[lang]}
                        </span>
                        <span className="block truncate text-xs text-slate-400">{project.badge[lang]}</span>
                      </span>
                      <i
                        aria-hidden
                        className={`fa-solid ${isRTL ? "fa-arrow-left" : "fa-arrow-right"} text-[10px] text-slate-500 transition-all group-hover:text-accent`}
                      />
                    </a>
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
