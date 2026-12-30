"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CONTACT } from "@/data/site";
import SectionHeading from "./SectionHeading";

async function copyText(value: string) {
  try {
    await navigator.clipboard.writeText(value);
    return true;
  } catch {
    // Fallback for older browsers / non-secure contexts.
    const el = document.createElement("textarea");
    el.value = value;
    el.style.position = "fixed";
    el.style.opacity = "0";
    document.body.appendChild(el);
    el.select();
    const ok = document.execCommand("copy");
    document.body.removeChild(el);
    return ok;
  }
}

const inputClass =
  "w-full border border-white/10 bg-ink px-4 py-3 text-sm text-paper placeholder:text-slate-500 transition-colors focus:border-accent focus:outline-none";
const labelClass = "mb-2 block text-xs font-medium text-paper-muted";

export default function ContactSection() {
  const { t, lang } = useLanguage();
  const toast = useToast();
  const [name, setName] = useState("");
  const [topicIdx, setTopicIdx] = useState(0);
  const [message, setMessage] = useState("");

  const onCopy = async (value: string) => {
    const ok = await copyText(value);
    toast(ok ? `${t.copiedToast} ${value}` : value);
  };

  const send = (channel: "whatsapp" | "email") => {
    const n = name.trim();
    const m = message.trim();
    if (!n || !m) {
      toast(t.validationToast, true);
      return;
    }
    const topic = t.formTopics[topicIdx];
    const composed =
      lang === "ar"
        ? `السلام عليكم مهندس خاليد كاسمي،\nالاسم: ${n}\nالمجال: ${topic}\nالتفاصيل:\n${m}`
        : `Hello Eng. Khalid Gasmi,\nName: ${n}\nTrack: ${topic}\nProject Details:\n${m}`;

    if (channel === "whatsapp") {
      window.open(
        `https://wa.me/${CONTACT.whatsappNumber}?text=${encodeURIComponent(composed)}`,
        "_blank",
        "noopener,noreferrer",
      );
      toast(t.dispatchWaToast);
    } else {
      const subject = lang === "ar" ? `تواصل مشروع (${topic}) - ${n}` : `Project Inquiry (${topic}) - ${n}`;
      window.location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(composed)}`;
      toast(t.dispatchEmailToast);
    }
  };

  const channels = [
    {
      label: t.labelEmail,
      icon: "fa-solid fa-envelope",
      href: `mailto:${CONTACT.email}`,
      display: CONTACT.email,
      external: false,
    },
    {
      label: t.labelPhone1,
      icon: "fa-brands fa-whatsapp",
      href: `https://wa.me/${CONTACT.whatsappNumber}`,
      display: CONTACT.whatsappDisplay,
      external: true,
    },
  ];

  return (
    <section id="contact" className="border-t border-white/10 bg-surface py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading section="contact" kicker="// DIRECT_CONNECT_PROTOCOL" title={t.contactHeading} sub={t.contactSub} />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Direct channels */}
          <div className="lg:col-span-5">
            <ul className="divide-y divide-white/10 border-y border-white/10">
              {channels.map((c) => (
                <li key={c.display} className="flex items-center justify-between gap-3 py-5">
                  <div className="flex min-w-0 items-center gap-4">
                    <span className="flex size-11 shrink-0 items-center justify-center border border-accent/40 text-accent">
                      <i aria-hidden className={`${c.icon} text-lg`} />
                    </span>
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-400">{c.label}</span>
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className="tech-mono ed-link block truncate text-sm text-paper sm:text-base"
                      >
                        {c.display}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(c.display)}
                    aria-label={`${t.btnCopy} ${c.display}`}
                    className="flex shrink-0 items-center gap-1.5 border border-white/15 px-3 py-2 text-xs font-semibold text-paper-muted transition-colors hover:border-accent hover:text-accent"
                  >
                    <i aria-hidden className="fa-regular fa-copy" />
                    <span>{t.btnCopy}</span>
                  </button>
                </li>
              ))}
            </ul>

            <Link
              href="/qr"
              className="group mt-6 flex items-center gap-4 border border-white/10 bg-ink p-5 transition-colors hover:border-accent/50"
            >
              <span className="flex size-12 shrink-0 items-center justify-center border border-white/10 text-xl text-accent">
                <i aria-hidden className="fa-solid fa-qrcode" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-semibold text-paper">{t.qrCardLink}</span>
                <span className="block text-xs text-slate-400">{t.qrCardSub}</span>
              </span>
              <i
                aria-hidden
                className="fa-solid fa-arrow-right text-slate-500 transition-colors group-hover:text-accent rtl:rotate-180"
              />
            </Link>
          </div>

          {/* Live bilingual message composer */}
          <div className="border border-white/10 bg-ink p-6 sm:p-8 lg:col-span-7">
            <div className="mb-7 flex items-start justify-between gap-3 border-b border-white/10 pb-5">
              <div className="min-w-0">
                <span className="tech-mono block text-[11px] tracking-[0.12em] break-all text-slate-400">{"// LIVE_MESSAGE_DISPATCHER"}</span>
                <h3 className="font-display mt-2 text-2xl font-semibold text-paper">{t.composerHeading}</h3>
              </div>
              <span className="tech-mono shrink-0 border border-accent/40 px-2.5 py-1 text-[11px] text-accent">
                MODE: {lang.toUpperCase()}
              </span>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-5">
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="input-name" className={labelClass}>
                    {t.formNameLabel}
                  </label>
                  <input
                    id="input-name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={t.formNamePlaceholder}
                    className={inputClass}
                  />
                </div>
                <div>
                  <label htmlFor="input-topic" className={labelClass}>
                    {t.formTopicLabel}
                  </label>
                  <select
                    id="input-topic"
                    value={topicIdx}
                    onChange={(e) => setTopicIdx(Number(e.target.value))}
                    className={inputClass}
                  >
                    {t.formTopics.map((topic, idx) => (
                      <option key={idx} value={idx}>
                        {topic}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="input-message" className={labelClass}>
                  {t.formMsgLabel}
                </label>
                <textarea
                  id="input-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={t.formMsgPlaceholder}
                  className={`${inputClass} resize-none`}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 pt-1 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => send("whatsapp")}
                  className="font-heading flex w-full items-center justify-center gap-2 bg-accent px-5 py-3.5 text-sm font-bold text-ink transition-colors hover:bg-accent-hover"
                >
                  <i aria-hidden className="fa-brands fa-whatsapp text-lg" />
                  <span>{t.btnSendWhatsApp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => send("email")}
                  className="font-heading flex w-full items-center justify-center gap-2 border border-white/20 px-5 py-3.5 text-sm font-semibold text-paper transition-colors hover:border-accent hover:text-accent"
                >
                  <i aria-hidden className="fa-solid fa-envelope" />
                  <span>{t.btnSendEmail}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
