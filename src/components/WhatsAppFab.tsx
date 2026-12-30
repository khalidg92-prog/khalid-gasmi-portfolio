"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { CONTACT } from "@/data/site";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

/** Floating WhatsApp CTA, pinned to the inline-end corner (right in LTR, left in RTL). */
export default function WhatsAppFab() {
  const { t, lang } = useLanguage();
  return (
    <a
      href={whatsappLink(generalMessage(lang))}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.fabAria}
      className="group fixed end-4 bottom-4 z-40 flex items-center gap-2.5 rounded-full border border-metal-gold/60 bg-midnight/95 p-1.5 shadow-[0_12px_32px_-10px_rgba(200,169,110,0.55)] backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-metal-gold hover:shadow-[0_16px_40px_-10px_rgba(200,169,110,0.8)] sm:end-6 sm:bottom-6 sm:pe-5"
    >
      <span className="relative flex size-12 items-center justify-center rounded-full bg-linear-to-br from-metal-gold to-[#a88a52] text-2xl text-midnight">
        <span aria-hidden className="absolute inset-0 animate-ping rounded-full bg-metal-gold/40 [animation-duration:2.4s]" />
        <i aria-hidden className="fa-brands fa-whatsapp relative" />
      </span>
      <span className="hidden flex-col leading-tight sm:flex">
        <span className="text-sm font-extrabold text-white">{t.fabLabel}</span>
        <span className="tech-mono text-xs text-metal-gold">{CONTACT.whatsappDisplay}</span>
      </span>
    </a>
  );
}
