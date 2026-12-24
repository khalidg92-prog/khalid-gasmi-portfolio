import type { Localized, ProjectImage } from "@/lib/types";

/** Ready-made product sold directly over WhatsApp (shown inside the Services section). */
export const crmProduct = {
  code: "PRODUCT // GOOGLE_SHEETS",
  /** Official product name: kept in English in both languages. */
  name: "Qatar Real Estate CRM, Cheques & Commission Tracker",
  badge: { ar: "منتج جاهز", en: "Ready-made product" },
  title: {
    ar: "نظام العملاء والشيكات والعمولات العقارية",
    en: "Leads, cheques and commissions in one file",
  },
  description: {
    ar: "قالب Google Sheets جاهز للوسطاء والمكاتب العقارية الصغيرة في قطر. تدفع مرة واحدة، وتبقى النسخة وبياناتها في حسابك على Google.",
    en: "A ready-made Google Sheets template for brokers and small real estate offices in Qatar. Pay once, and keep the file and its data in your own Google account.",
  },
  features: [
    { ar: "7 أوراق مترابطة ولوحة تحكم بـ 12 مؤشرًا", en: "7 connected sheets and a 12-figure dashboard" },
    { ar: "حساب العمولة وحصة الوسيط بالريال القطري", en: "Commission and agent split calculated in QAR" },
    {
      ar: "تنبيهات داخل الملف للشيكات المرتجعة والمتأخرة والعقود القريبة من الانتهاء",
      en: "In-file alerts for returned and overdue cheques and contracts ending soon",
    },
    { ar: "بالعربية والإنجليزية، مع دليل استخدام PDF", en: "Arabic and English, with a PDF user guide" },
  ],
  priceLabel: { ar: "سعر الإطلاق", en: "Launch price" },
  price: { ar: "99 ر.ق", en: "QAR 99" },
  regularLabel: { ar: "السعر الأساسي", en: "Regular price" },
  regularPrice: { ar: "149 ر.ق", en: "QAR 149" },
  priceNote: { ar: "دفعة واحدة، دون اشتراك شهري", en: "One-time payment, no monthly subscription" },
  refundNote: {
    ar: "منتج رقمي — البيع نهائي وغير قابل للاسترجاع.",
    en: "Digital product — all sales are final and non-refundable.",
  },
  cta: { ar: "اطلب القالب عبر واتساب", en: "Order on WhatsApp" },
  previewNote: { ar: "معاينة ببيانات تجريبية", en: "Preview with sample data" },
  image: {
    src: "/images/qatar-crm/dashboard.webp",
    width: 1600,
    height: 814,
    alt: {
      ar: "لوحة تحكم القالب: مؤشرات العملاء والعمولات، وتنبيهات الشيكات والعقود",
      en: "Template dashboard: lead and commission figures, with cheque and contract alerts",
    },
  },
} as const satisfies {
  code: string;
  name: string;
  features: readonly Localized[];
  image: ProjectImage;
  [key: string]: unknown;
};

/** Announcement bar text, split into gold and white parts (joined, they form the full sentence). */
export const crmAnnouncement: Record<"ar" | "en", readonly { text: string; gold?: boolean }[]> = {
  ar: [
    { text: "جديد: ", gold: true },
    { text: "قالب Qatar Real Estate CRM — تنبيهات الشيكات والعقود وحساب العمولات — " },
    { text: "سعر الإطلاق 99 ر.ق (دفعة واحدة)", gold: true },
    { text: " — " },
    { text: "اضغط للطلب ←", gold: true },
  ],
  en: [
    { text: "NEW: ", gold: true },
    { text: "Qatar Real Estate CRM — Cheque & Contract Alerts + Commission Tracker — " },
    { text: "Launch Price 99 QAR (One-Time)", gold: true },
    { text: " — " },
    { text: "Click to Order →", gold: true },
  ],
};
