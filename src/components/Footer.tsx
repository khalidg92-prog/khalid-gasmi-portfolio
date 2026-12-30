"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";

/** `fabSpace`: leaves room under the content for the floating WhatsApp button (home page only). */
export default function Footer({ fabSpace = false }: { fabSpace?: boolean }) {
  const { t } = useLanguage();
  return (
    <footer className={`border-t border-white/10 bg-[#0a0c0f] pt-10 ${fabSpace ? "pb-28" : "pb-10"}`}>
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-5 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="font-semibold tracking-[0.22em] text-paper" dir="ltr">
            KHALID GASMI
          </span>
          <span aria-hidden className="text-slate-600">
            /
          </span>
          <span lang="ar" className="font-cairo font-semibold text-accent">
            خاليد كاسمي
          </span>
          <span>{t.footerRights}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/qr" className="ed-link inline-flex items-center gap-1.5 font-semibold text-paper-muted hover:text-accent">
            <i aria-hidden className="fa-solid fa-qrcode" />
            <span>{t.qrCardLink}</span>
          </Link>
          <span className="tech-mono text-center text-slate-400">DOHA, QATAR {"//"} HARDWARE &amp; AI SYSTEMS</span>
        </div>
      </div>
    </footer>
  );
}
