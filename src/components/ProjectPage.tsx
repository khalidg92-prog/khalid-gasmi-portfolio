"use client";

import Image from "next/image";
import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CONTACT } from "@/data/site";
import type { Localized } from "@/lib/types";
import { whatsappLink } from "@/lib/whatsapp";

const shared = {
  back: { ar: "الموقع الرئيسي", en: "Main site" },
  owner: { ar: "خاليد كاسمي", en: "Khalid Gasmi" },
  whatsapp: { ar: "هاتف / واتساب", en: "Phone / WhatsApp" },
  email: { ar: "البريد الإلكتروني", en: "Email" },
} satisfies Record<string, Localized>;

/** Header for a project's own page: logo, back link and language switch. */
export function ProjectHeader({ logo, name }: { logo: string; name: Localized }) {
  const { lang, t, toggleLang } = useLanguage();
  return (
    <header className="border-b border-white/10 bg-obsidian/85">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <div className="flex min-w-0 items-center gap-3">
          <Image src={logo} width={48} height={48} alt="" className="size-12 shrink-0 rounded-xl bg-white" />
          <div className="min-w-0 leading-tight">
            <span className="font-heading block truncate text-lg font-extrabold text-white">{name[lang]}</span>
            <span className="block text-xs text-slate-400">GASMI Ai</span>
          </div>
        </div>
        <div className="flex shrink-0 items-center gap-2">
          <Link
            href="/"
            aria-label={shared.back[lang]}
            className="inline-flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm font-bold text-slate-200 transition-colors hover:text-cyber-cyan"
          >
            <i aria-hidden className="fa-solid fa-house" />
            <span className="hidden sm:inline">{shared.back[lang]}</span>
          </Link>
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.toggleAria}
            lang={lang === "ar" ? "en" : "ar"}
            className="inline-flex items-center gap-2 rounded-xl border border-cyber-cyan/50 px-3 py-2.5 text-sm font-bold text-cyber-cyan transition-colors hover:bg-cyber-cyan hover:text-obsidian"
          >
            <i aria-hidden className="fa-solid fa-globe" />
            <span>{t.toggleBtn}</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export function WhatsAppButton({ message, label }: { message: string; label: string }) {
  return (
    <a
      href={whatsappLink(message)}
      target="_blank"
      rel="noopener noreferrer"
      className="font-heading inline-flex items-center justify-center gap-2.5 rounded-xl bg-metal-gold px-6 py-3.5 text-base font-extrabold text-midnight transition-all hover:brightness-110"
    >
      <i aria-hidden className="fa-brands fa-whatsapp text-xl" />
      <span>{label}</span>
    </a>
  );
}

/** Closing call to action with the official contact details. */
export function ProjectContact({
  title,
  body,
  cta,
  message,
  emailSubject,
}: {
  title: string;
  body: string;
  cta: string;
  message: string;
  emailSubject: string;
}) {
  const { lang } = useLanguage();
  return (
    <section id="contact" className="border-t border-metal-gold/15 bg-midnight">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-2 md:items-center lg:px-8">
        <div>
          <h2 className="text-3xl leading-snug font-black text-white">{title}</h2>
          <p className="mt-3 mb-7 max-w-prose leading-relaxed text-slate-300">{body}</p>
          <WhatsAppButton message={message} label={cta} />
        </div>
        <dl className="divide-y divide-white/10 border-y border-white/10">
          <div className="py-4">
            <dt className="text-sm text-slate-400">GASMI Ai</dt>
            <dd className="mt-1 text-lg font-bold text-white">{shared.owner[lang]}</dd>
          </div>
          <div className="py-4">
            <dt className="text-sm text-slate-400">{shared.whatsapp[lang]}</dt>
            <dd className="mt-1">
              <a href={`tel:+${CONTACT.whatsappNumber}`} className="tech-mono text-lg text-white hover:text-metal-gold">
                {CONTACT.whatsappDisplay}
              </a>
            </dd>
          </div>
          <div className="py-4">
            <dt className="text-sm text-slate-400">{shared.email[lang]}</dt>
            <dd className="mt-1">
              <a
                href={`mailto:${CONTACT.email}?subject=${encodeURIComponent(emailSubject)}`}
                className="tech-mono text-base break-all text-white hover:text-metal-gold sm:text-lg"
              >
                {CONTACT.email}
              </a>
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
