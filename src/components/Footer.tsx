"use client";

import Link from "next/link";
import { useLanguage } from "@/components/providers/LanguageProvider";

export default function Footer() {
  const { t } = useLanguage();
  return (
    <footer className="border-t border-white/10 bg-[#06090F] py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-400 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-center justify-center gap-2">
          <span className="tech-mono font-bold text-white">KHALID GASMI</span>
          <span>|</span>
          <span lang="ar" className="font-bold text-cyber-cyan">
            خاليد كاسمي
          </span>
          <span>{t.footerRights}</span>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2">
          <Link href="/qr" className="inline-flex items-center gap-1.5 font-bold text-slate-300 transition-colors hover:text-cyber-cyan">
            <i aria-hidden className="fa-solid fa-qrcode" />
            <span>{t.qrCardLink}</span>
          </Link>
          <span className="tech-mono text-center text-slate-500">DOHA, QATAR {"//"} HARDWARE &amp; AI SYSTEMS</span>
        </div>
      </div>
    </footer>
  );
}
