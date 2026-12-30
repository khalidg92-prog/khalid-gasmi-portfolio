"use client";

import { useEffect, useState } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { CONTACT } from "@/data/site";
import { generalMessage, whatsappLink } from "@/lib/whatsapp";

const LINKS = [
  { href: "#about", key: "navAbout" },
  { href: "#services", key: "navServices" },
  { href: "#skills", key: "navSkills" },
  { href: "#projects", key: "navProjects" },
  { href: "#background", key: "navBackground" },
  { href: "#contact", key: "navContact" },
] as const;

/** Sticky editorial top bar: brand, section links, language switch and a direct WhatsApp line. */
export default function Header() {
  const { t, toggleLang, lang } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-ink/90 backdrop-blur-md">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <a href="#top" className="group flex min-w-0 shrink items-center gap-3">
          <span className="font-display flex size-10 shrink-0 items-center justify-center border border-accent/60 text-sm font-semibold tracking-wider text-accent transition-colors group-hover:bg-accent group-hover:text-ink">
            KG
          </span>
          <span className="flex min-w-0 flex-col">
            <span className="truncate text-[13px] font-semibold tracking-[0.08em] text-paper sm:text-sm sm:tracking-[0.22em]" dir="ltr">
              KHALID GASMI
            </span>
            <span className="truncate text-[11px] text-slate-400">{t.subBrand}</span>
          </span>
        </a>

        {/* Desktop links */}
        <nav className="hidden items-center gap-6 text-[13px] font-medium whitespace-nowrap text-paper-muted lg:flex xl:gap-8">
          {LINKS.map((link) => (
            <a key={link.href} href={link.href} className="ed-link pb-0.5 hover:text-paper">
              {t[link.key]}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={t.toggleAria}
            lang={lang === "ar" ? "en" : "ar"}
            className="flex h-10 items-center gap-2 border border-white/15 px-3 text-sm font-semibold text-paper transition-colors hover:border-accent hover:text-accent"
          >
            <i aria-hidden className="fa-solid fa-globe text-xs text-accent" />
            <span className={lang === "ar" ? "tech-mono" : ""}>{t.toggleBtn}</span>
          </button>

          <a
            href={whatsappLink(generalMessage(lang))}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={t.fabAria}
            data-testid="header-whatsapp"
            className="flex h-10 items-center gap-2 bg-accent px-3 text-sm font-semibold text-ink transition-colors hover:bg-accent-hover"
          >
            <i aria-hidden className="fa-brands fa-whatsapp text-base" />
            <span className="tech-mono hidden xl:inline">{CONTACT.whatsappDisplay}</span>
          </a>

          <button
            type="button"
            aria-label={t.menuAria}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-menu"
            onClick={() => setMenuOpen((o) => !o)}
            className="flex size-10 items-center justify-center border border-white/15 text-paper hover:text-accent lg:hidden"
          >
            <i aria-hidden className={`fa-solid ${menuOpen ? "fa-xmark" : "fa-bars"} w-4`} />
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <div id="mobile-nav-menu" hidden={!menuOpen} className="border-t border-white/10 bg-ink px-4 pb-5 lg:hidden">
        <ol className="divide-y divide-white/10">
          {LINKS.map((link, i) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 py-3.5 font-medium text-paper hover:text-accent"
              >
                <span className="tech-mono text-xs text-accent">{String(i + 1).padStart(2, "0")}</span>
                <span>{t[link.key]}</span>
              </a>
            </li>
          ))}
        </ol>
        <a
          href={whatsappLink(generalMessage(lang))}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => setMenuOpen(false)}
          className="mt-3 flex items-center justify-center gap-2 bg-accent px-4 py-3 text-sm font-semibold text-ink"
        >
          <i aria-hidden className="fa-brands fa-whatsapp text-base" />
          <span className="tech-mono">{CONTACT.whatsappDisplay}</span>
        </a>
      </div>
    </header>
  );
}
