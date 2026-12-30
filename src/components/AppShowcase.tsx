"use client";

import Image from "next/image";
import type { MouseEvent } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import type { ProjectImage } from "@/lib/types";

/** Google Play four-colour triangle (brand colours, not currentColor). */
function PlayLogo({ size = 24 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" aria-hidden className="shrink-0">
      <path d="M3.6 2.3 13.3 12l-9.7 9.7a1.5 1.5 0 0 1-.6-1.2V3.5c0-.5.2-.9.6-1.2Z" fill="#00A0FF" />
      <path d="M3.6 2.3c.4-.3 1-.4 1.6-.1l11.3 6.5-3.2 3.3L3.6 2.3Z" fill="#00E676" />
      <path d="M16.5 8.7 20 10.7c1 .6 1 2 0 2.6l-3.5 2-3.2-3.3 3.2-3.3Z" fill="#FFC400" />
      <path d="M13.3 12l3.2 3.3-11.3 6.5c-.6.3-1.2.2-1.6-.1l9.7-9.7Z" fill="#FF3A44" />
    </svg>
  );
}

/** "Available on Google Play" store badge. Stops click propagation so it works inside clickable cards. */
export function GooglePlayBadge({ href, className = "" }: { href: string; className?: string }) {
  const { t } = useLanguage();
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={t.playBadgeAria}
      onClick={(e: MouseEvent) => e.stopPropagation()}
      className={`inline-flex items-center gap-3 rounded-xl border border-white/20 bg-black px-4 py-2 text-white transition-all hover:border-emerald-400/70 hover:shadow-[0_10px_30px_-10px_rgba(52,211,153,0.55)] ${className}`}
    >
      <PlayLogo size={26} />
      <span className="flex flex-col text-start leading-tight">
        <span className="text-[11px] text-slate-300">{t.playBadgeTop}</span>
        <span dir="ltr" className="font-heading text-base font-bold tracking-tight">
          Google Play
        </span>
      </span>
    </a>
  );
}

/** A phone-shaped frame around one portrait screenshot. */
function Phone({ shot, sizes, className = "" }: { shot: ProjectImage; sizes: string; className?: string }) {
  const { lang } = useLanguage();
  return (
    <div
      className={`relative shrink-0 rounded-[1.6rem] border border-white/15 bg-[#05070c] p-1.5 shadow-[0_20px_40px_-18px_rgba(0,0,0,0.9)] ${className}`}
    >
      <div className="absolute left-1/2 top-2.5 z-10 h-1.5 w-10 -translate-x-1/2 rounded-full bg-black/70" />
      <div className="relative aspect-[720/1303] overflow-hidden rounded-[1.2rem] bg-[#0c0e11]">
        {/* Pre-optimized 720px WebP files: served as-is (no /_next/image transformation needed). */}
        <Image src={shot.src} alt={shot.alt[lang]} fill sizes={sizes} unoptimized className="object-cover" />
      </div>
    </div>
  );
}

/** Card header: app icon plus two overlapping phones on the 16:9 dark stage. */
export function AppCardPreview({ screens, icon }: { screens: ProjectImage[]; icon?: string }) {
  return (
    <div className="absolute inset-0 flex items-start justify-center gap-4 bg-[radial-gradient(ellipse_at_top,rgba(200,169,110,0.16),transparent_65%)] px-4 pt-6">
      {icon && (
        <Image
          src={icon}
          unoptimized
          alt=""
          width={48}
          height={48}
          className="absolute end-3 top-3 z-10 h-12 w-12 rounded-xl border border-white/15 shadow-lg"
        />
      )}
      {screens.slice(0, 2).map((shot, i) => (
        <Phone
          key={shot.src}
          shot={shot}
          sizes="120px"
          className={`w-[30%] max-w-[130px] transition-transform duration-700 ease-out ${
            i === 0 ? "translate-y-2 group-hover:-translate-y-1" : "translate-y-8 group-hover:translate-y-4"
          }`}
        />
      ))}
    </div>
  );
}

/** Modal gallery: every screenshot in a phone frame, swipeable on small screens. */
export function AppScreens({ screens }: { screens: ProjectImage[] }) {
  return (
    <ul className="-mx-1 flex snap-x snap-mandatory gap-4 overflow-x-auto px-1 pb-2 sm:grid sm:grid-cols-4 sm:overflow-visible">
      {screens.map((shot) => (
        <li key={shot.src} className="w-[42%] shrink-0 snap-start sm:w-auto">
          <Phone shot={shot} sizes="(min-width: 640px) 170px, 42vw" />
        </li>
      ))}
    </ul>
  );
}
