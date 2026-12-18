"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { timeline, type TimelinePhase } from "@/data/timeline";

const TONE: Record<TimelinePhase["tone"], { card: string; pill: string }> = {
  amber: {
    card: "amber-hover border-t-amber-gold",
    pill: "text-amber-gold bg-amber-gold/10 border-amber-gold/30",
  },
  orange: {
    card: "amber-hover border-t-orange-400",
    pill: "text-orange-400 bg-orange-400/10 border-orange-400/30",
  },
  cyan: {
    card: "border-t-cyber-cyan",
    pill: "text-cyber-cyan bg-cyber-cyan/10 border-cyber-cyan/30",
  },
  purple: {
    card: "purple-hover border-t-purple-500",
    pill: "text-purple-400 bg-purple-500/10 border-purple-500/30",
  },
};

export default function Timeline() {
  const { t, lang } = useLanguage();

  return (
    <section id="timeline" className="relative overflow-hidden border-t border-white/10 bg-[#060911]/90 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="tech-mono mb-2 block text-xs font-semibold tracking-widest text-purple-400 uppercase">
            {"// ENGINEERING_EVOLUTION_TIMELINE"}
          </span>
          <h2 className="text-3xl font-black text-white sm:text-4xl">{t.timelineHeading}</h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.timelineSub}</p>
        </div>

        <ol className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-4">
          {timeline.map((phase) => {
            const tone = TONE[phase.tone];
            return (
              <li key={phase.tag} className={`glass-panel hover-lift relative rounded-3xl border-t-4 p-6 ${tone.card}`}>
                <span className={`tech-mono rounded-full border px-3 py-1 text-xs font-bold ${tone.pill}`}>
                  {phase.tag}
                </span>
                <h3 className="font-heading mt-4 mb-2 text-lg font-extrabold text-white">{phase.title[lang]}</h3>
                <p className="text-xs leading-relaxed text-slate-300 sm:text-sm">{phase.description[lang]}</p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
