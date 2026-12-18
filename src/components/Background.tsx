"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { education, languages, volunteering } from "@/data/background";

function useInView<T extends Element>() {
  const ref = useRef<T>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const node = ref.current;
    if (!node) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { threshold: 0.3 },
    );
    io.observe(node);
    return () => io.disconnect();
  }, []);
  return [ref, inView] as const;
}

const VOL_TONE = {
  emerald: { box: "bg-emerald-400/10 text-emerald-400", code: "text-emerald-400" },
  rose: { box: "bg-rose-500/10 text-rose-400", code: "text-rose-400" },
} as const;

export default function Background() {
  const { t, lang } = useLanguage();
  const [langListRef, barsVisible] = useInView<HTMLUListElement>();

  return (
    <section id="background" className="relative border-t border-white/10 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto mb-14 max-w-3xl text-center">
          <span className="tech-mono mb-2 block text-xs font-semibold tracking-widest text-emerald-400 uppercase">
            {"// ACADEMIC_LINGUISTIC_AND_SERVICE_PROFILE"}
          </span>
          <h2 className="text-3xl font-black text-white sm:text-4xl">{t.backgroundHeading}</h2>
          <p className="mt-3 text-sm text-slate-400 sm:text-base">{t.backgroundSub}</p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
          {/* Education */}
          <div className="glass-panel hover-lift amber-hover rounded-3xl border-t-4 border-t-amber-gold p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-amber-gold/35 bg-amber-gold/15 text-xl text-amber-gold">
                <i aria-hidden className="fa-solid fa-graduation-cap" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-white">{t.eduHeading}</h3>
            </div>
            <ol className="space-y-4">
              {education.map((e) => (
                <li
                  key={e.tag}
                  className="flex items-start gap-4 rounded-2xl border border-amber-gold/20 bg-[#0A0E17]/80 p-4"
                >
                  <span className="tech-mono shrink-0 rounded-lg border border-amber-gold/30 bg-amber-gold/10 px-2.5 py-1 text-xs font-bold text-amber-gold">
                    {e.tag}
                  </span>
                  <span className="text-sm leading-relaxed font-semibold text-slate-100 sm:text-base">{e.label[lang]}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Languages */}
          <div className="glass-panel hover-lift rounded-3xl border-t-4 border-t-cyber-cyan p-7 sm:p-8">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-cyber-cyan/35 bg-cyber-cyan/15 text-xl text-cyber-cyan">
                <i aria-hidden className="fa-solid fa-language" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-white">{t.langHeading}</h3>
            </div>
            <ul ref={langListRef} className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              {languages.map((l) => (
                <li key={l.name.en} className="rounded-2xl border border-cyber-cyan/20 bg-[#0A0E17]/80 p-4">
                  <div className="mb-3 flex items-center justify-between gap-2">
                    <span className="text-base font-bold text-white">{l.name[lang]}</span>
                    <span
                      className={`rounded-full border px-2.5 py-1 text-[11px] font-bold ${
                        l.native
                          ? "border-cyber-cyan/35 bg-cyber-cyan/15 text-cyber-cyan"
                          : "border-white/15 bg-white/5 text-slate-200"
                      }`}
                    >
                      {l.level[lang]}
                    </span>
                  </div>
                  <div
                    className="lang-meter h-1.5 overflow-hidden rounded-full bg-white/10"
                    role="meter"
                    aria-valuemin={0}
                    aria-valuemax={100}
                    aria-valuenow={l.percent}
                    aria-label={`${l.name[lang]} — ${l.level[lang]}`}
                  >
                    {/* key={lang} replays the fill animation from the new reading start after a language switch */}
                    <span
                      key={lang}
                      className={`${l.native ? "bg-cyber-cyan" : "bg-cyber-cyan/70"} ${
                        barsVisible ? "animate-meter" : "scale-x-0"
                      }`}
                      style={{ width: `${l.percent}%` }}
                    />
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Volunteering & major events */}
          <div className="glass-panel hover-lift emerald-hover rounded-3xl border-t-4 border-t-emerald-400 p-7 sm:p-8 lg:col-span-2">
            <div className="mb-6 flex items-center gap-4">
              <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-400/15 text-xl text-emerald-400">
                <i aria-hidden className="fa-solid fa-hand-holding-heart" />
              </div>
              <h3 className="font-heading text-2xl font-extrabold text-white">{t.volHeading}</h3>
            </div>
            <ul className="grid grid-cols-1 gap-4 md:grid-cols-2">
              {volunteering.map((v) => (
                <li
                  key={v.code}
                  className="flex items-start gap-4 rounded-2xl border border-emerald-400/20 bg-[#0A0E17]/80 p-5"
                >
                  <div
                    className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${VOL_TONE[v.tone].box}`}
                  >
                    <i aria-hidden className={`${v.icon} text-lg`} />
                  </div>
                  <div className="min-w-0">
                    <span className={`tech-mono mb-1 block text-[11px] font-semibold ${VOL_TONE[v.tone].code}`}>
                      {v.code}
                    </span>
                    <p className="text-sm leading-relaxed font-semibold text-slate-100 sm:text-base">{v.label[lang]}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
