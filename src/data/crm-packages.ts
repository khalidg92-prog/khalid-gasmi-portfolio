import type { Localized } from "@/lib/types";

export interface CrmPackage {
  id: string;
  name: Localized;
  target: Localized;
  /** Small line above the price. */
  priceLabel?: Localized;
  price: Localized;
  /** Small line under the price. */
  priceNote?: Localized;
  features: Localized[];
  /** Shown as a badge; also gives the card its cyan highlight. */
  badge?: Localized;
  /** Package name as written in the pre-filled WhatsApp message (both languages). */
  waName: string;
}

export const crmPackagesText = {
  heading: { ar: "باقات وأسعار نظام CRM", en: "CRM Packages & Pricing" },
  cta: { ar: "اطلب هذه الباقة عبر واتساب", en: "Request this package on WhatsApp" },
  footnote: {
    ar: "ملاحظة: أسعار التطوير تُدفع مرة واحدة لبناء النظام نفسه. تكاليف الاستضافة، قاعدة بيانات Supabase، استخدام الذكاء الاصطناعي، ورسائل واتساب الرسمية تُحتسب بشكل منفصل حسب الاستهلاك الفعلي. خدمة نقل البيانات من الأنظمة القديمة تُسعَّر بشكل مستقل عند الطلب.",
    en: "Note: One-time development pricing applies to the software itself. Hosting, Supabase database, AI API usage, and WhatsApp Business messaging costs are billed separately based on actual usage. Data migration from legacy systems is priced separately if needed.",
  },
} as const satisfies Record<string, Localized>;

export const crmPackages: CrmPackage[] = [
  {
    id: "starter",
    name: { ar: "النسخة الأساسية (MVP)", en: "Starter" },
    target: { ar: "للمكاتب الصغيرة والفرق المستقلة", en: "Small offices & independent teams" },
    priceLabel: { ar: "ابتداءً من", en: "Starting at" },
    price: { ar: "8,000 ر.ق", en: "8,000 QAR" },
    features: [
      { ar: "إدارة الملاك والعملاء والعقارات", en: "Landlord, client & property management" },
      { ar: "مسار صفقات تفاعلي وحالة العملاء", en: "Interactive sales pipeline & lead status" },
      { ar: "تتبع المهام وأزرار واتساب المباشرة", en: "Task tracking & direct WhatsApp buttons" },
      { ar: "تطبيق ويب تقدمي (PWA) للجوال والكمبيوتر", en: "Fast installable PWA (mobile & desktop)" },
    ],
    waName: "Starter CRM Package / باقة CRM الأساسية",
  },
  {
    id: "business-pro",
    name: { ar: "باقة الأعمال المتكاملة", en: "Business Pro" },
    target: { ar: "للشركات العقارية النامية", en: "Growing real estate agencies" },
    priceLabel: { ar: "ابتداءً من", en: "Starting at" },
    price: { ar: "15,000 ر.ق", en: "15,000 QAR" },
    badge: { ar: "الأكثر طلباً", en: "Recommended" },
    features: [
      { ar: "جميع مميزات الباقة الأساسية", en: "Everything in Starter" },
      { ar: "صلاحيات متعددة للوسطاء وإعادة إسناد العملاء", en: "Multi-agent roles & lead reassignment" },
      { ar: "تتبع الشيكات المؤجلة وعمولات الوسطاء", en: "Post-dated cheques & commission splits tracking" },
      { ar: "تنبيهات انتهاء العقود والـ QID", en: "Contract & QID expiry alerts" },
      { ar: "أداة استيراد العقارات جماعياً (CSV/Excel)", en: "Bulk CSV/Excel property import tool" },
    ],
    waName: "Business Pro CRM Package / باقة الأعمال المتكاملة",
  },
  {
    id: "enterprise-ai",
    name: { ar: "الباقة المتقدمة بالذكاء الاصطناعي", en: "Enterprise AI" },
    target: { ar: "للشركات الكبرى", en: "Large agencies competing with full enterprise CRMs" },
    price: { ar: "عرض سعر مخصص", en: "Custom Quote" },
    priceNote: { ar: "ابتداءً من 25,000 ر.ق", en: "Starting at 25,000 QAR" },
    features: [
      { ar: "جميع مميزات باقة الأعمال", en: "Everything in Business Pro" },
      {
        ar: "وكيل ذكاء اصطناعي للواتساب (رد آلي وتأهيل عملاء بالعربي والإنجليزي)",
        en: "AI WhatsApp agent (AR/EN auto-reply & lead qualification)",
      },
      { ar: "روابط خاصة للعملاء والملاك لمتابعة العقار والمعاينات", en: "Client & owner live tracking portals" },
      { ar: "لوحة مؤشرات الأداء وتقارير الوسطاء", en: "KPI Workspace & agent performance analytics" },
      { ar: "خدمة نقل البيانات من النظام القديم (بتسعير منفصل)", en: "Optional data migration service (priced separately)" },
    ],
    waName: "Enterprise AI CRM Package / الباقة المتقدمة بالذكاء الاصطناعي",
  },
];
