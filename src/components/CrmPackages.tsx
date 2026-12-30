"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { crmPackages, crmPackagesText as x } from "@/data/crm-packages";
import { packageMessage, whatsappLink } from "@/lib/whatsapp";

/** Three CRM packages with prices, shown under the custom CRM card. The badged one is highlighted in cyan. */
export default function CrmPackages() {
  const { lang } = useLanguage();

  return (
    <div id="crm-packages" className="mt-12">
      <h3 className="font-heading mb-8 text-center text-2xl font-black text-white sm:text-3xl">{x.heading[lang]}</h3>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {crmPackages.map((p) => {
          const accent = p.badge ? "text-cyber-cyan" : "text-metal-gold";
          return (
            <article
              key={p.id}
              className={`glass-panel glass-navy relative flex flex-col rounded-3xl p-7 ${
                p.badge ? "border-cyber-cyan/60! shadow-[0_0_36px_-10px_rgba(200,169,110,0.4)]" : ""
              }`}
            >
              {p.badge && (
                <span className="absolute start-7 -top-3 rounded-full bg-cyber-cyan px-3 py-1 text-xs font-extrabold text-obsidian">
                  {p.badge[lang]}
                </span>
              )}

              <h4 className="font-heading text-xl leading-snug font-extrabold text-white">{p.name[lang]}</h4>
              <p className="mt-1.5 text-sm text-slate-400 lg:min-h-10">{p.target[lang]}</p>

              <div className="mt-5 flex flex-col justify-center border-y border-white/10 py-5 lg:min-h-28">
                {p.priceLabel && <span className={`text-xs font-bold ${accent}`}>{p.priceLabel[lang]}</span>}
                <span className="font-heading text-3xl leading-tight font-black text-white">{p.price[lang]}</span>
                {p.priceNote && <span className={`mt-1 text-xs font-bold ${accent}`}>{p.priceNote[lang]}</span>}
              </div>

              <ul className="mt-6 mb-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f.en} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <i aria-hidden className={`fa-solid fa-circle-check mt-0.5 ${accent}`} />
                    <span>{f[lang]}</span>
                  </li>
                ))}
              </ul>

              <a
                href={whatsappLink(packageMessage(p.waName, lang))}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${x.cta[lang]}: ${p.name[lang]}`}
                className={`font-heading mt-auto flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-extrabold transition-all duration-300 ${
                  p.badge
                    ? "border-cyber-cyan bg-cyber-cyan text-obsidian hover:brightness-110"
                    : "border-metal-gold/45 bg-metal-gold/10 text-metal-gold hover:bg-metal-gold hover:text-midnight"
                }`}
              >
                <i aria-hidden className="fa-brands fa-whatsapp text-lg" />
                <span>{x.cta[lang]}</span>
              </a>
            </article>
          );
        })}
      </div>

      <p className="mx-auto mt-6 max-w-4xl text-center text-xs leading-relaxed text-slate-400">{x.footnote[lang]}</p>
    </div>
  );
}
