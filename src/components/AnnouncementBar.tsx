"use client";

import Link from "next/link";
import type { FocusEvent } from "react";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { announcements } from "@/data/announcements";

/** Even number: the track slides by exactly half its width, so the loop has no visible jump. */
const COPIES = [0, 1, 2, 3, 4, 5, 6, 7];

/** Keyboard users: the bar stops, and the focused link is brought into view. */
function revealFocused(e: FocusEvent<HTMLElement>) {
  if (e.target.matches(":focus-visible")) e.target.scrollIntoView({ inline: "center", block: "nearest" });
}

/**
 * Glowing marquee above the navbar; every item is its own link.
 * It sits in the normal page flow (not fixed), so it never covers the sticky navbar.
 */
export default function AnnouncementBar() {
  const { lang } = useLanguage();

  return (
    <nav
      className="announce-bar"
      aria-label={lang === "ar" ? "إعلانات" : "Announcements"}
      onFocus={revealFocused}
      onBlur={(e) => {
        e.currentTarget.scrollLeft = 0;
      }}
    >
      <div className="announce-track">
        {COPIES.map((copy) => (
          // Only the first copy is exposed to screen readers and the Tab key.
          <div key={copy} className="announce-group" aria-hidden={copy > 0 || undefined}>
            {announcements.map(({ href, parts }) => {
              const content = parts[lang].map((p) => (
                <span key={p.text} className={p.gold ? "text-metal-gold" : "text-white"}>
                  {p.text}
                </span>
              ));
              const props = { href, className: "announce-link", tabIndex: copy > 0 ? -1 : undefined };
              return (
                <div key={href} className="announce-item">
                  {href.startsWith("#") ? <a {...props}>{content}</a> : <Link {...props}>{content}</Link>}
                  <span aria-hidden className="announce-sep" />
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </nav>
  );
}
