"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { crmAnnouncement } from "@/data/product";

/** Copies per half of the track: enough to fill ultra-wide screens without a gap. */
const COPIES = [0, 1, 2, 3, 4, 5];

/**
 * Glowing marquee above the navbar that links to the product card.
 * It sits in the normal page flow (not fixed), so it never covers the sticky navbar.
 */
export default function AnnouncementBar() {
  const { lang } = useLanguage();
  const parts = crmAnnouncement[lang];

  return (
    <a href="#qatar-crm" className="announce-bar">
      <span className="sr-only">{parts.map((p) => p.text).join("")}</span>
      <span aria-hidden className="announce-track">
        {[0, 1].map((half) => (
          <span key={half} className="announce-half">
            {COPIES.map((i) => (
              <span key={i} className="announce-item">
                {parts.map((p) => (
                  <span key={p.text} className={p.gold ? "text-metal-gold" : "text-white"}>
                    {p.text}
                  </span>
                ))}
              </span>
            ))}
          </span>
        ))}
      </span>
    </a>
  );
}
