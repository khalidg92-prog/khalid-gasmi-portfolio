import { CONTACT } from "@/data/site";
import type { Lang, Localized } from "@/lib/types";

/** wa.me link to the single CTA number (+974 51509966), optionally with a pre-filled message. */
export function whatsappLink(text?: string) {
  const base = `https://wa.me/${CONTACT.whatsappNumber}`;
  return text ? `${base}?text=${encodeURIComponent(text)}` : base;
}

/** Bilingual message naming one service; the visitor's current language comes first. */
export function serviceMessage(service: Localized<string>, lang: Lang) {
  const ar = `مرحباً م. خاليد كاسمي، أرغب في خدمة: ${service.ar}.\nهدفي: `;
  const en = `Hello Khalid Gasmi, I'm interested in your ${service.en} service.\nMy goal: `;
  return lang === "ar" ? `${ar}\n\n${en}` : `${en}\n\n${ar}`;
}

/** Bilingual greeting for the floating button. */
export function generalMessage(lang: Lang) {
  const ar = "مرحباً م. خاليد كاسمي، أرغب في مناقشة مشروع.";
  const en = "Hello Khalid Gasmi, I'd like to discuss a project.";
  return lang === "ar" ? `${ar}\n${en}` : `${en}\n${ar}`;
}
