"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import TiltCard, { type GlowColor } from "@/components/TiltCard";
import { skillTracks, type SkillAccent, type SkillTrack } from "@/data/skills";

const ACCENT: Record<
  SkillAccent,
  { glow: GlowColor; hover: string; topBorder: string; iconBox: string; pill: string; itemBorder: string; text: string }
> = {
  amber: {
    glow: "amber",
    hover: "amber-hover",
    topBorder: "border-t-amber-gold",
    iconBox: "bg-amber-gold/15 border-amber-gold/35 text-amber-gold",
    pill: "bg-amber-gold/10 text-amber-gold border-amber-gold/30",
    itemBorder: "border-amber-gold/20",
    text: "text-amber-gold",
  },
  cyan: {
    glow: "cyan",
    hover: "",
    topBorder: "border-t-cyber-cyan",
    iconBox: "bg-cyber-cyan/15 border-cyber-cyan/35 text-cyber-cyan",
    pill: "bg-cyber-cyan/10 text-cyber-cyan border-cyber-cyan/30",
    itemBorder: "border-cyber-cyan/20",
    text: "text-cyber-cyan",
  },
  emerald: {
    glow: "emerald",
    hover: "emerald-hover",
    topBorder: "border-t-emerald-400",
    iconBox: "bg-emerald-400/15 border-emerald-400/35 text-emerald-400",
    pill: "bg-emerald-400/10 text-emerald-400 border-emerald-400/30",
    itemBorder: "border-emerald-400/20",
    text: "text-emerald-400",
  },
};

function TrackHeader({ track }: { track: SkillTrack }) {
  const { lang } = useLanguage();
  const a = ACCENT[track.accent];
  return (
    <>
      <div className="mb-6 flex items-center justify-between gap-3">
        <div className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border text-2xl ${a.iconBox}`}>
          <i aria-hidden className={track.icon} />
        </div>
        <span className={`tech-mono rounded-full border px-3 py-1 text-xs ${a.pill}`}>{track.code}</span>
      </div>
      <h3 className="font-heading mb-2 text-2xl font-extrabold text-white">{track.title[lang]}</h3>
      <p className="text-sm leading-relaxed text-slate-300">{track.description[lang]}</p>
    </>
  );
}

export default function Skills() {
  const { t, lang } = useLanguage();
  const [hardware, software, security] = skillTracks;

  return (
    <section id="skills" className="border-t border-white/10 bg-[#070A11]/75 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="tech-mono mb-2 block text-xs font-semibold tracking-widest text-cyber-cyan uppercase">
            {"// DUAL_DOMAIN_CAPABILITIES"}
          </span>
          <h2 className="text-3xl font-black text-white sm:text-4xl">{t.skillsHeading}</h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.skillsSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Tracks 01 & 02: technical stacks (always LTR, monospace) */}
          {[hardware, software].map((track) => {
            const a = ACCENT[track.accent];
            return (
              <TiltCard
                key={track.id}
                glow={a.glow}
                maxTilt={4}
                className={`glass-panel hover-lift ${a.hover} rounded-3xl border-t-4 p-7 sm:p-8 ${a.topBorder}`}
              >
                <TrackHeader track={track} />
                <ul className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2" dir="ltr">
                  {track.items.map((item) => (
                    <li
                      key={typeof item.label === "string" ? item.label : item.label.en}
                      className={`flex items-center gap-3 rounded-xl border bg-[#0A0E17]/80 p-3 ${a.itemBorder} ${
                        item.wide ? "sm:col-span-2" : ""
                      }`}
                    >
                      <i aria-hidden className={`${item.icon} text-sm ${a.text}`} />
                      <span className="tech-mono text-xs text-slate-200">
                        {typeof item.label === "string" ? item.label : item.label[lang]}
                      </span>
                    </li>
                  ))}
                </ul>
              </TiltCard>
            );
          })}

          {/* Track 03: Cybersecurity & Data (localized skill names) */}
          <TiltCard
            glow="emerald"
            maxTilt={2.5}
            className={`glass-panel hover-lift ${ACCENT.emerald.hover} rounded-3xl border-t-4 p-7 sm:p-8 lg:col-span-2 ${ACCENT.emerald.topBorder}`}
          >
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:gap-10">
              <div className="lg:w-5/12">
                <TrackHeader track={security} />
              </div>
              <ul className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:w-7/12">
                {security.items.map((item) => (
                  <li
                    key={typeof item.label === "string" ? item.label : item.label.en}
                    className={`flex items-center gap-3 rounded-xl border bg-[#0A0E17]/80 p-4 ${ACCENT.emerald.itemBorder}`}
                  >
                    <i aria-hidden className={`${item.icon} text-sm ${ACCENT.emerald.text}`} />
                    <span className="text-sm font-semibold text-slate-200">
                      {typeof item.label === "string" ? item.label : item.label[lang]}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </TiltCard>
        </div>
      </div>
    </section>
  );
}
