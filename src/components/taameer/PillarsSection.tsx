"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { countByTrack } from "@/data/projects";
import SectionHeading, { pad2 } from "./SectionHeading";

/** The two engineering tracks (formerly the architecture card in the hero), as numbered editorial pillars. */
export default function PillarsSection() {
  const { t } = useLanguage();

  const pillars = [
    { title: t.cardTrack1Title, desc: t.cardTrack1Desc, icon: "fa-microchip", count: countByTrack("hardware") },
    { title: t.cardTrack2Title, desc: t.cardTrack2Desc, icon: "fa-brain", count: countByTrack("software") },
  ];

  return (
    <section id="pillars" className="py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading section="pillars" kicker="KG_CORE_ARCHITECTURE.SYS" title={t.pillarsHeading} />

        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-[1fr_auto_1fr] lg:gap-8">
          {pillars.map((p, i) => (
            <div key={p.title} className="contents">
              {i === 1 && (
                <div className="flex items-center justify-center gap-3 lg:flex-col">
                  <span aria-hidden className="h-px flex-1 bg-white/10 lg:h-auto lg:w-px" />
                  <span className="tech-mono border border-white/10 px-3 py-1 text-[11px] whitespace-nowrap text-paper-muted">
                    SILICON ↔ CLOUD
                  </span>
                  <span aria-hidden className="h-px flex-1 bg-white/10 lg:h-auto lg:w-px" />
                </div>
              )}
              <article className="glass-panel hover-lift flex flex-col p-7 sm:p-9">
                <div className="mb-8 flex items-start justify-between gap-4">
                  <span className="font-display tnum text-6xl leading-none font-medium text-white/15">
                    {pad2(i + 1)}
                  </span>
                  <i aria-hidden className={`fa-solid ${p.icon} text-xl text-accent`} />
                </div>
                <h3 className="font-heading text-lg font-bold text-paper sm:text-xl">{p.title}</h3>
                <p className="mt-3 text-sm leading-relaxed text-paper-muted sm:text-base">{p.desc}</p>
                <a
                  href="#projects"
                  className="mt-8 flex items-baseline gap-2 border-t border-white/10 pt-5 text-sm text-slate-400 transition-colors hover:text-accent"
                >
                  <span className="font-display tnum text-2xl text-accent">{pad2(p.count)}</span>
                  <span>{t.projectsUnit}</span>
                </a>
              </article>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
