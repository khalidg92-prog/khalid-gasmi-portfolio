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

/** Order message for a ready-made product, in the visitor's current language. */
export function productMessage(name: string, price: Localized<string>, lang: Lang) {
  const ar = `مرحباً م. خاليد كاسمي، أرغب في طلب قالب:\n${name}\nسعر الإطلاق: ${price.ar}`;
  const en = `Hello Khalid Gasmi, I'd like to order the template:\n${name}\nLaunch price: ${price.en}`;
  return lang === "ar" ? ar : en;
}

/** Request for one CRM package; `name` already contains both languages. */
export function packageMessage(name: string, lang: Lang) {
  return lang === "ar"
    ? `مرحباً م. خاليد كاسمي، أرغب في باقة CRM التالية:\n${name}`
    : `Hello Khalid Gasmi, I'm interested in this CRM package:\n${name}`;
}

/** Bilingual greeting for the floating button. */
export function generalMessage(lang: Lang) {
  const ar = "مرحباً م. خاليد كاسمي، أرغب في مناقشة مشروع.";
  const en = "Hello Khalid Gasmi, I'd like to discuss a project.";
  return lang === "ar" ? `${ar}\n${en}` : `${en}\n${ar}`;
}

/** Opening line for the /madar page, so these chats are easy to spot and count. */
export function madarMessage(lang: Lang) {
  const ar = "بخصوص مدار: أرغب في اجتماع لمدرستنا.\nاسم المدرسة: \nالمنصب: ";
  const en = "About Madar: I'd like a meeting for our school.\nSchool: \nPosition: ";
  return lang === "ar" ? ar : en;
}

/** Opening line for the /hamad page. */
export function hamadMessage(lang: Lang) {
  const ar = "بخصوص حمد: أرغب في الاطلاع على اللغة.\nالاسم والجهة: ";
  const en = "About Hamad: I'd like to take a closer look at the language.\nName and organisation: ";
  return lang === "ar" ? ar : en;
}
