"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { crmDemo as d } from "@/data/crm-demo";
import { customCrm } from "@/data/services";
import { serviceMessage, whatsappLink } from "@/lib/whatsapp";

/** CRM demo walkthrough video with the live demo and WhatsApp buttons under it. */
export default function CrmDemoVideo() {
  const { t, lang } = useLanguage();
  const button =
    "font-heading flex items-center justify-center gap-2.5 rounded-xl border px-4 py-3.5 text-base font-extrabold transition-all duration-300";

  return (
    <div id="crm-demo" className="mx-auto mt-12 max-w-4xl">
      <h3 className="font-heading mb-6 text-center text-xl leading-snug font-black text-white sm:text-2xl">
        {d.heading[lang]}
      </h3>

      <video
        controls
        muted
        playsInline
        preload="metadata"
        poster={d.poster}
        width={d.width}
        height={d.height}
        aria-label={d.heading[lang]}
        className="h-auto w-full rounded-xl border border-cyber-cyan/30 bg-midnight"
      >
        <source src={d.video} type="video/mp4" />
      </video>

      <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
        <a
          href={d.demoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border-cyber-cyan bg-cyber-cyan text-obsidian hover:brightness-110`}
        >
          <i aria-hidden className="fa-solid fa-arrow-up-right-from-square" />
          <span>{d.demoCta[lang]}</span>
        </a>
        <a
          href={whatsappLink(serviceMessage(customCrm.waName, lang))}
          target="_blank"
          rel="noopener noreferrer"
          className={`${button} border-metal-gold/45 bg-metal-gold/10 text-metal-gold hover:bg-metal-gold hover:text-midnight`}
        >
          <i aria-hidden className="fa-brands fa-whatsapp text-xl" />
          <span>{t.serviceCta}</span>
        </a>
      </div>
    </div>
  );
}
