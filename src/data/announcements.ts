import type { Localized } from "@/lib/types";

/** A piece of the sentence; `gold: true` shows it in gold, otherwise it is white. */
interface AnnouncementPart {
  text: string;
  gold?: boolean;
}

interface Announcement {
  /** "#section" on the home page, or the path of another page on this site. */
  href: string;
  parts: Localized<readonly AnnouncementPart[]>;
}

/** Links shown in the moving bar at the top of the home page, in order. */
export const announcements: readonly Announcement[] = [
  {
    href: "#qatar-crm",
    parts: {
      ar: [
        { text: "جديد: ", gold: true },
        { text: "Qatar Real Estate CRM — " },
        { text: "99 ر.ق ←", gold: true },
      ],
      en: [
        { text: "NEW: ", gold: true },
        { text: "Qatar Real Estate CRM — " },
        { text: "99 QAR →", gold: true },
      ],
    },
  },
  {
    href: "/madar",
    parts: {
      ar: [
        { text: "نظام مدار", gold: true },
        { text: " — نظام تشغيل تعليمي آمن لمدارس قطر " },
        { text: "←", gold: true },
      ],
      en: [
        { text: "Madar OS", gold: true },
        { text: " — Secure Educational OS for Qatar Schools " },
        { text: "→", gold: true },
      ],
    },
  },
  {
    href: "/hamad",
    parts: {
      ar: [
        { text: "لغة حمد البرمجية", gold: true },
        { text: " — لغة عربية تعليمية وتطبيقية " },
        { text: "←", gold: true },
      ],
      en: [
        { text: "Hamad Language", gold: true },
        { text: " — Arabic Systems Programming " },
        { text: "→", gold: true },
      ],
    },
  },
];
