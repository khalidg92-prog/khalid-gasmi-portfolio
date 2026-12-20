"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";

const LINKS = [
  { href: "#about", key: "navAbout" },
  { href: "#services", key: "navServices" },
  { href: "#skills", key: "navSkills" },
  { href: "#projects", key: "navProjects" },
  { href: "#background", key: "navBackground" },
] as const;

export default function Navbar() {
  const { t, toggleLang, lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0A0E17]/85 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex min-w-0 shrink items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-cyber-cyan/45 bg-linear-to-br from-cyber-cyan/20 to-amber-gold/20 shadow-[0_0_20px_rgba(0,240,255,0.15)] transition-all group-hover:border-cyber-cyan">
            <i aria-hidden className="fa-solid fa-microchip text-lg text-cyber-cyan" />
          </div>
          <div className="flex min-w-0 flex-col">
            <span className="tech-mono truncate text-sm font-bold tracking-wider text-white sm:text-base">
              <span className="hidden sm:inline">
                KG <span className="text-cyber-cyan">{"//"}</span>{" "}
              </span>
              KHALID GASMI
            </span>
            <span className="truncate text-[11px] font-semibold text-amber-gold">{t.subBrand}</span>
          </div>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-5 text-sm font-semibold whitespace-nowrap text-slate-300 lg:flex xl:gap-7">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="transition-colors hover:text-cyber-cyan">
              {t[link.key]}
            </a>
          ))}
          <a href="#contact" className="transition-colors hover:text-amber-gold">
            {t.navContact}
          </a>
        </nav>

        {/* Language switcher & mobile menu */}
        <div className="flex shrink-0 items-center gap-2.5">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.toggleAria}
            lang={lang === "ar" ? "en" : "ar"}
            className="flex items-center gap-2 rounded-xl border border-cyber-cyan/50 bg-linear-to-r from-cyber-cyan/15 to-amber-gold/15 px-4 py-2.5 text-sm font-bold text-cyber-cyan shadow-[0_0_18px_rgba(0,240,255,0.18)] transition-all duration-300 hover:from-cyber-cyan hover:to-cyber-cyan hover:text-obsidian"
          >
            <i aria-hidden className="fa-solid fa-globe" />
            <span className={lang === "ar" ? "tech-mono font-bold" : "font-bold"}>{t.toggleBtn}</span>
          </button>

          <button
            type="button"
            aria-label={t.menuAria}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="rounded-xl border border-white/10 bg-white/5 p-2.5 text-slate-200 hover:text-cyber-cyan lg:hidden"
          >
            <i aria-hidden className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} w-5 text-lg`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div
        id="mobile-nav-menu"
        hidden={!menuOpen}
        className="space-y-2 border-t border-white/10 bg-[#0A0E17]/95 px-4 py-4 lg:hidden"
      >
        {LINKS.map((link) => (
          <a
            key={link.href}
            href={link.href}
            onClick={() => setMenuOpen(false)}
            className="block rounded-xl px-3 py-2.5 font-semibold text-slate-200 hover:bg-white/5"
          >
            {t[link.key]}
          </a>
        ))}
        <a
          href="#contact"
          onClick={() => setMenuOpen(false)}
          className="block rounded-xl bg-cyber-cyan/10 px-3 py-2.5 font-bold text-cyber-cyan"
        >
          {t.navContact}
        </a>
      </div>
    </header>
  );
}
