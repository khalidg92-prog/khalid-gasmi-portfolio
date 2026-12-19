"use client";

import Link from "next/link";
import { useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { useToast } from "@/components/providers/ToastProvider";
import { CONTACT } from "@/data/site";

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
  "w-full rounded-xl border border-white/10 bg-[#0A0E17]/90 px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-cyber-cyan focus:outline-none";

export default function Contact() {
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
      icon: "fa-solid fa-envelope text-lg",
      iconBox: "bg-cyber-cyan/10 text-cyber-cyan",
      href: `mailto:${CONTACT.email}`,
      display: CONTACT.email,
      linkHover: "hover:text-cyber-cyan",
      copyHover: "hover:bg-cyber-cyan",
      external: false,
    },
    {
      label: t.labelPhone1,
      icon: "fa-brands fa-whatsapp text-xl",
      iconBox: "bg-emerald-500/10 text-emerald-400",
      href: `https://wa.me/${CONTACT.whatsappNumber}`,
      display: CONTACT.whatsappDisplay,
      linkHover: "hover:text-emerald-400",
      copyHover: "hover:bg-emerald-500",
      external: true,
    },
    {
      label: t.labelPhone2,
      icon: "fa-solid fa-phone text-base",
      iconBox: "bg-amber-gold/10 text-amber-gold",
      href: `tel:${CONTACT.phone2Tel}`,
      display: CONTACT.phone2Display,
      linkHover: "hover:text-amber-gold",
      copyHover: "hover:bg-amber-gold",
      external: false,
    },
  ];

  return (
    <section id="contact" className="border-t border-white/10 bg-[#070A11]/80 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Direct quick-connect */}
          <div className="space-y-6 lg:col-span-5">
            <div>
              <span className="tech-mono text-xs font-semibold text-cyber-cyan">{"// DIRECT_CONNECT_PROTOCOL"}</span>
              <h2 className="mt-2 text-3xl font-black text-white sm:text-4xl">{t.contactHeading}</h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-400 sm:text-base">{t.contactSub}</p>
            </div>

            <ul className="glass-panel hover-lift space-y-4 rounded-3xl border-cyber-cyan/25 p-6">
              {channels.map((c) => (
                <li
                  key={c.display}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-[#0A0E17]/85 p-4"
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${c.iconBox}`}>
                      <i aria-hidden className={c.icon} />
                    </div>
                    <div className="min-w-0">
                      <span className="block text-xs text-slate-400">{c.label}</span>
                      <a
                        href={c.href}
                        {...(c.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                        className={`tech-mono block truncate text-sm text-white transition-colors ${c.linkHover}`}
                      >
                        {c.display}
                      </a>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onCopy(c.display)}
                    aria-label={`${t.btnCopy} ${c.display}`}
                    className={`flex shrink-0 items-center gap-1.5 rounded-xl bg-white/5 px-3 py-2 text-xs font-bold text-slate-300 transition-all hover:text-obsidian ${c.copyHover}`}
                  >
                    <i aria-hidden className="fa-regular fa-copy" />
                    <span>{t.btnCopy}</span>
                  </button>
                </li>
              ))}
            </ul>

            <Link
              href="/qr"
              className="glass-panel group flex items-center gap-4 rounded-3xl border border-white/10 p-5 transition-colors hover:border-cyber-cyan/50"
            >
              <span className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-linear-to-br from-[#06b6d4]/20 via-[#10b981]/15 to-[#f59e0b]/20 text-xl text-white">
                <i aria-hidden className="fa-solid fa-qrcode" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-extrabold text-white">{t.qrCardLink}</span>
                <span className="block text-xs text-slate-400">{t.qrCardSub}</span>
              </span>
              <i
                aria-hidden
                className="fa-solid fa-arrow-right text-slate-500 transition-colors group-hover:text-cyber-cyan rtl:rotate-180"
              />
            </Link>
          </div>

          {/* Live bilingual message composer */}
          <div className="glass-panel hover-lift rounded-3xl border border-white/10 p-6 sm:p-8 lg:col-span-7">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <span className="tech-mono text-xs font-semibold text-amber-gold">{"// LIVE_MESSAGE_DISPATCHER"}</span>
                <h3 className="font-heading mt-1 text-2xl font-extrabold text-white">{t.composerHeading}</h3>
              </div>
              <span className="tech-mono shrink-0 rounded-full border border-cyber-cyan/30 bg-cyber-cyan/10 px-3 py-1 text-xs text-cyber-cyan">
                MODE: {lang.toUpperCase()}
              </span>
            </div>

            <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="input-name" className="mb-2 block text-xs font-semibold text-slate-300">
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
                  <label htmlFor="input-topic" className="mb-2 block text-xs font-semibold text-slate-300">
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
                <label htmlFor="input-message" className="mb-2 block text-xs font-semibold text-slate-300">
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

              <div className="grid grid-cols-1 gap-3 pt-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => send("whatsapp")}
                  className="font-heading flex w-full items-center justify-center gap-2 rounded-xl bg-linear-to-r from-emerald-500 to-emerald-600 px-5 py-3.5 text-sm font-extrabold text-obsidian shadow-lg shadow-emerald-500/20 transition-all hover:from-emerald-400 hover:to-emerald-500"
                >
                  <i aria-hidden className="fa-brands fa-whatsapp text-lg" />
                  <span>{t.btnSendWhatsApp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => send("email")}
                  className="font-heading flex w-full items-center justify-center gap-2 rounded-xl border border-cyber-cyan/40 bg-cyber-cyan/15 px-5 py-3.5 text-sm font-extrabold text-cyber-cyan transition-all hover:bg-cyber-cyan hover:text-obsidian"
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
