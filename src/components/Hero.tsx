"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useLanguage } from "@/components/providers/LanguageProvider";
import SceneFallback from "@/components/SceneFallback";
import { countByTrack, projects } from "@/data/projects";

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

const pad = (n: number) => `${String(n).padStart(2, "0")}+`;

export default function Hero() {
  const { t } = useLanguage();

  const stats = [
    { value: pad(countByTrack("hardware")), label: t.stat1, color: "text-amber-gold", border: "border-s-amber-gold" },
    { value: pad(projects.length), label: t.stat2, color: "text-cyber-cyan", border: "border-s-cyber-cyan" },
    { value: "2026–2030", label: t.stat3, color: "text-purple-400", border: "border-s-purple-400" },
  ];

  return (
    <section id="top" className="relative overflow-hidden pt-14 pb-20 lg:pt-24 lg:pb-28">
      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          {/* Main copy */}
          <div id="about" className="space-y-6 lg:col-span-7">
            <div className="flex items-center gap-4 sm:gap-6">
              {/* Pre-sized JPEG: served as-is (no /_next/image transformation needed). */}
              <Image
                src="/images/khalid-gasmi.jpg"
                alt="Khalid Gasmi - خاليد كاسمي"
                width={800}
                height={800}
                unoptimized
                preload
                className="size-28 shrink-0 rounded-3xl border-2 border-cyber-cyan/40 object-cover shadow-[0_0_30px_-6px_rgba(0,240,255,0.35)] sm:size-36 lg:size-40"
              />
              <div className="inline-flex flex-wrap items-center gap-2.5 rounded-3xl border border-white/10 bg-slate-900/90 px-4 py-2 text-xs sm:text-sm">
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyber-cyan opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-cyber-cyan" />
              </span>
              <span className="font-bold text-amber-gold">{t.heroBadgeLocation}</span>
              <span className="text-slate-600">|</span>
              <span className="font-semibold text-cyber-cyan">{t.heroBadgeRole}</span>
              </div>
            </div>

            <div className="space-y-3">
              <h1 className="text-3xl leading-tight font-black tracking-tight text-white sm:text-5xl lg:text-6xl">
                <span className="bg-linear-to-r from-cyber-cyan via-sky-300 to-amber-gold bg-clip-text text-transparent">
                  KHALID GASMI
                </span>
                <span className="mx-1 text-slate-500">|</span>
                <span lang="ar" className="text-white">
                  خاليد كاسمي
                </span>
              </h1>
              <h2 className="font-heading text-lg leading-relaxed font-bold text-slate-200 sm:text-2xl">
                {t.heroSubtitle}
              </h2>
            </div>

            <p className="max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">{t.heroBio}</p>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <a
                href="#projects"
                className="font-heading flex items-center gap-2.5 rounded-2xl bg-linear-to-r from-cyber-cyan to-sky-400 px-7 py-4 text-sm font-extrabold text-obsidian shadow-[0_10px_30px_-8px_rgba(0,240,255,0.45)] transition-all hover:brightness-110 sm:text-base"
              >
                <i aria-hidden className="fa-solid fa-layer-group" />
                <span>{t.ctaExplore}</span>
              </a>
              <a
                href="#contact"
                className="font-heading flex items-center gap-2.5 rounded-2xl border border-amber-gold/45 bg-slate-900/90 px-7 py-4 text-sm font-bold text-white transition-all hover:border-amber-gold hover:bg-slate-800 sm:text-base"
              >
                <i aria-hidden className="fa-solid fa-paper-plane text-amber-gold" />
                <span>{t.ctaContact}</span>
              </a>
            </div>

            {/* Key metrics */}
            <div className="grid grid-cols-1 gap-4 border-t border-white/10 pt-6 sm:grid-cols-3">
              {stats.map((s) => (
                <div key={s.label} className={`glass-panel hover-lift rounded-2xl border-s-2 p-4 ${s.border}`}>
                  <div className={`tech-mono text-xl font-bold ${s.color}`}>{s.value}</div>
                  <div className="mt-1 text-xs font-semibold text-slate-300 sm:text-sm">{s.label}</div>
                </div>
              ))}
            </div>
          </div>

          {/* 3D Invention Lab stage + system telemetry card */}
          <div className="lg:col-span-5">
            <div className="relative h-72 sm:h-96 lg:h-[25rem]">
              <div className="pointer-events-none absolute inset-6 rounded-full bg-cyan-500/10 blur-3xl" />
              <InventionScene3D />
              <div
                dir="ltr"
                className="tech-mono pointer-events-none absolute inset-x-0 top-0 flex items-start justify-between gap-3 text-[10px] text-slate-400 sm:text-[11px]"
              >
                <span className="rounded-full border border-cyber-cyan/30 bg-[#0A0E17]/70 px-2.5 py-1 text-cyber-cyan backdrop-blur">
                  INVENTION_CORE.3D {"//"} LIVE
                </span>
                <span className="flex items-center gap-2 rounded-full border border-white/10 bg-[#0A0E17]/70 px-2.5 py-1 backdrop-blur">
                  {CHANNELS.map((c) => (
                    <span key={c.label} className="flex items-center gap-1">
                      <span className={`h-1.5 w-1.5 animate-pulse rounded-full ${c.color}`} style={{ animationDelay: c.delay }} />
                      <span className="hidden sm:inline">{c.label}</span>
                    </span>
                  ))}
                </span>
              </div>
            </div>

            <div className="glass-panel hover-lift relative z-10 -mt-14 overflow-hidden rounded-3xl border border-cyber-cyan/30 p-6 sm:-mt-20 sm:p-8">
              <div className="pointer-events-none absolute -top-16 -left-16 h-44 w-44 rounded-full bg-cyber-cyan/15 blur-3xl" />
              <div className="pointer-events-none absolute -right-16 -bottom-16 h-44 w-44 rounded-full bg-amber-gold/15 blur-3xl" />

              <div className="mb-6 flex items-center justify-between border-b border-white/10 pb-4" dir="ltr">
                <div className="flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-rose-500" />
                  <span className="h-3 w-3 rounded-full bg-amber-gold" />
                  <span className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <span className="tech-mono text-xs text-cyber-cyan">KG_CORE_ARCHITECTURE.SYS</span>
              </div>

              <div className="relative z-10 space-y-4">
                <div className="rounded-2xl border border-amber-gold/35 bg-[#0A0E17]/85 p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-amber-gold">{t.cardTrack1Title}</span>
                    <i aria-hidden className="fa-solid fa-microchip text-amber-gold" />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">{t.cardTrack1Desc}</p>
                </div>

                <div className="flex items-center justify-center gap-3 text-xs text-slate-400">
                  <span className="h-px flex-1 bg-linear-to-r from-transparent via-amber-gold/50 to-transparent" />
                  <span className="tech-mono rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[11px] text-white">
                    SILICON ↔ CLOUD
                  </span>
                  <span className="h-px flex-1 bg-linear-to-r from-transparent via-cyber-cyan/50 to-transparent" />
                </div>

                <div className="rounded-2xl border border-cyber-cyan/35 bg-[#0A0E17]/85 p-4">
                  <div className="mb-1.5 flex items-center justify-between gap-3">
                    <span className="text-sm font-bold text-cyber-cyan">{t.cardTrack2Title}</span>
                    <i aria-hidden className="fa-solid fa-brain text-cyber-cyan" />
                  </div>
                  <p className="text-xs leading-relaxed text-slate-300">{t.cardTrack2Desc}</p>
                </div>

                <div className="flex items-center justify-between gap-2 pt-3 text-[11px] text-slate-400" dir="ltr">
                  <span className="tech-mono flex items-center gap-1.5 text-emerald-400">
                    <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-400" />
                    ONLINE {"//"} DOHA, QATAR
                  </span>
                  <span className="tech-mono">25.2854° N, 51.5310° E</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
