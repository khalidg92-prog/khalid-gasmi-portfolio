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
        { text: "قالب Qatar Real Estate CRM — تنبيهات الشيكات والعقود وحساب العمولات — " },
        { text: "سعر الإطلاق 99 ر.ق ←", gold: true },
      ],
      en: [
        { text: "NEW: ", gold: true },
        { text: "Qatar Real Estate CRM — Cheque & Contract Alerts + Commission Tracker — " },
        { text: "99 QAR →", gold: true },
      ],
    },
  },
  {
    href: "/madar",
    parts: {
      ar: [
        { text: "نظام مدار التعليمي", gold: true },
        { text: " — منصة ذكية متكاملة للمدارس والتعليم " },
        { text: "←", gold: true },
      ],
      en: [
        { text: "Madar Educational OS", gold: true },
        { text: " — Smart Integrated School & Learning Platform " },
        { text: "→", gold: true },
      ],
    },
  },
  {
    href: "/hamad",
    parts: {
      ar: [
        { text: "لغة حمد البرمجية", gold: true },
        { text: " — لغة برمجة عربية تعليمية وتطبيقية " },
        { text: "←", gold: true },
      ],
      en: [
        { text: "Hamad Systems Language", gold: true },
        { text: " — Arabic Educational & Systems Programming Language " },
        { text: "→", gold: true },
      ],
    },
  },
];
