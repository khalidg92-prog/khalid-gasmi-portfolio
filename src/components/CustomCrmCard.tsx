"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { customCrm as c } from "@/data/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";

/** Featured service: custom real estate CRM development, ordered over WhatsApp. */
export default function CustomCrmCard() {
  const { t, lang } = useLanguage();

  return (
    <article
      id="custom-crm"
      className="glass-panel glass-navy mt-8 grid grid-cols-1 gap-8 rounded-3xl border-t-4! border-t-metal-gold! p-7 sm:p-8 lg:grid-cols-2 lg:gap-12"
    >
      <div className="flex flex-col">
        <div className="mb-5 flex flex-wrap items-center gap-2.5">
          <span className="rounded-full bg-metal-gold px-3 py-1 text-xs font-extrabold text-midnight">
            {c.badge[lang]}
          </span>
          <span className="tech-mono rounded-full border border-metal-gold/30 bg-metal-gold/10 px-3 py-1 text-[0.6875rem] text-metal-gold">
            {c.code}
          </span>
        </div>

        <h3 className="font-heading text-2xl leading-snug font-extrabold text-white sm:text-3xl">{c.title[lang]}</h3>
        <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">{c.description[lang]}</p>

        <a
          href={whatsappLink(serviceMessage(c.waName, lang))}
          target="_blank"
          rel="noopener noreferrer"
          className="font-heading mt-8 flex items-center justify-center gap-2.5 rounded-xl bg-metal-gold px-4 py-3.5 text-base font-extrabold text-midnight transition-all duration-300 hover:bg-[#ffc75f] hover:shadow-[0_10px_28px_-10px_rgba(200,169,110,0.7)] lg:mt-auto"
        >
          <i aria-hidden className="fa-brands fa-whatsapp text-xl" />
          <span>{t.serviceCta}</span>
        </a>
      </div>

      <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {c.features.map((f) => (
          <li
            key={f.text.en}
            className="flex items-center gap-3 rounded-2xl border border-metal-gold/20 bg-metal-gold/5 p-4 text-sm font-semibold text-slate-200"
          >
            <i aria-hidden className={`${f.icon} w-6 shrink-0 text-center text-lg text-metal-gold`} />
            <span>{f.text[lang]}</span>
          </li>
        ))}
      </ul>
    </article>
  );
}
