import type { Localized } from "@/lib/types";

export interface Service {
  id: string;
  code: string;
  icon: string;
  title: Localized<string>;
  description: Localized<string>;
  deliverables: Localized<string>[];
  /** Service name as written in the pre-filled WhatsApp message. */
  waName: Localized<string>;
}

export const services: Service[] = [
  {
    id: "ai-video",
    code: "SRV_01 // AI_VIDEO",
    icon: "fa-solid fa-clapperboard",
    title: { ar: "إعلانات وفيديوهات الذكاء الاصطناعي", en: "AI Video & Ad Content" },
    description: {
      ar: "نحوّل صور العقارات والمطاعم والمنتجات الخام إلى إعلانات Reels وTikTok سينمائية بتعليق صوتي بالعربية والإنجليزية.",
      en: "Raw property, restaurant or product photos transformed into cinematic Reels & TikTok ads with bilingual Arabic/English voiceover.",
    },
    deliverables: [
      { ar: "فيديوهات عمودية جاهزة للنشر", en: "Vertical, ready-to-post videos" },
      { ar: "تعليق صوتي عربي وإنجليزي", en: "Arabic & English voiceover" },
      { ar: "نصوص إعلانية وعناوين جذابة", en: "Ad scripts & scroll-stopping hooks" },
    ],
    waName: { ar: "إعلانات وفيديوهات الذكاء الاصطناعي", en: "AI Video & Ad Content" },
  },
  {
    id: "ai-agents",
    code: "SRV_02 // AI_AGENTS",
    icon: "fa-solid fa-robot",
    title: { ar: "وكلاء الذكاء الاصطناعي وأتمتة الواتساب", en: "AI Agents & WhatsApp Automation" },
    description: {
      ar: "ردود ذكية تلقائية على مدار الساعة، والتقاط العملاء المحتملين، وحجز المواعيد، مع ربط مباشر بنظام CRM وقواعد البيانات.",
      en: "24/7 smart auto-replies, lead capture and appointment booking, connected directly to your CRM and databases.",
    },
    deliverables: [
      { ar: "ردود فورية 24/7 بالعربية والإنجليزية", en: "Instant 24/7 replies in Arabic & English" },
      { ar: "التقاط العملاء وتأهيلهم تلقائيًا", en: "Automatic lead capture & qualification" },
      { ar: "حجز مواعيد وربط CRM", en: "Appointment booking & CRM sync" },
    ],
    waName: { ar: "وكلاء الذكاء الاصطناعي وأتمتة الواتساب", en: "AI Agents & WhatsApp Automation" },
  },
  {
    id: "web-apps",
    code: "SRV_03 // WEB_APPS",
    icon: "fa-solid fa-laptop-code",
    title: { ar: "تطوير المواقع والتطبيقات", en: "Web & App Development" },
    description: {
      ar: "مواقع Next.js سريعة ومهيأة لمحركات البحث، وتطبيقات Flutter، وأنظمة خلفية على Supabase مصممة لزيادة المبيعات.",
      en: "Fast, SEO-ready Next.js websites, Flutter apps and Supabase backends built to drive sales.",
    },
    deliverables: [
      { ar: "مواقع Next.js سريعة ومهيأة للبحث", en: "Fast, SEO-ready Next.js sites" },
      { ar: "تطبيقات Flutter للجوال", en: "Flutter mobile apps" },
      { ar: "أنظمة خلفية وقواعد بيانات Supabase", en: "Supabase backends & databases" },
    ],
    waName: { ar: "تطوير المواقع والتطبيقات", en: "Web & App Development" },
  },
];

/** Featured offering, shown as a full-width card under the service grid. */
export const customCrm = {
  code: "SRV_04 // CUSTOM_CRM",
  badge: { ar: "خدمة مميزة", en: "Featured service" },
  title: {
    ar: "تطوير أنظمة CRM عقارية مخصصة (مع ذكاء اصطناعي)",
    en: "Custom Real Estate CRM Development (AI-Powered)",
  },
  description: {
    ar: "نظام CRM يُبنى على طريقة عمل مكتبك العقاري في قطر: الملاك والعقارات والصفقات والشيكات والعمولات في مكان واحد، مبني بـ Next.js وSupabase.",
    en: "A CRM built around how your real estate office in Qatar works: landlords, properties, deals, cheques and commissions in one place, built with Next.js and Supabase.",
  },
  features: [
    {
      icon: "fa-solid fa-layer-group",
      text: { ar: "مبني خصيصًا لك بـ Next.js وSupabase", en: "Custom-built with Next.js + Supabase" },
    },
    {
      icon: "fa-solid fa-ban",
      text: { ar: "دون رسوم اشتراك SaaS شهرية", en: "No monthly SaaS fees" },
    },
    {
      icon: "fa-solid fa-building-user",
      text: { ar: "إدارة الملاك والعقارات", en: "Landlord & property management" },
    },
    {
      icon: "fa-solid fa-table-columns",
      text: { ar: "مسار صفقات تفاعلي (Pipeline) ومهام", en: "Interactive deal pipeline & tasks" },
    },
    {
      icon: "fa-solid fa-money-check-dollar",
      text: { ar: "متابعة الشيكات الآجلة والعمولات", en: "Post-dated cheque & commission tracking" },
    },
    {
      icon: "fa-solid fa-bell",
      text: { ar: "تنبيهات انتهاء العقود والبطاقة الشخصية (QID)", en: "Contract & QID expiry alerts" },
    },
    {
      icon: "fa-brands fa-whatsapp",
      text: { ar: "أتمتة واتساب بالذكاء الاصطناعي", en: "AI WhatsApp automation" },
    },
    {
      icon: "fa-solid fa-mobile-screen-button",
      text: { ar: "تطبيق PWA يُثبَّت على الهاتف والكمبيوتر", en: "Installable PWA for phone & desktop" },
    },
  ],
  waName: {
    ar: "تطوير نظام CRM عقاري مخصص (مع ذكاء اصطناعي)",
    en: "Custom Real Estate CRM Development (AI-Powered)",
  },
} as const satisfies {
  features: readonly { icon: string; text: Localized }[];
  [key: string]: unknown;
};

export interface HowStep {
  icon: string;
  title: Localized<string>;
  description: Localized<string>;
}

export const howItWorks: HowStep[] = [
  {
    icon: "fa-solid fa-bullseye",
    title: { ar: "شاركنا هدفك", en: "Share your goal" },
    description: {
      ar: "أرسل فكرتك أو مشروعك عبر الواتساب: ما تبيعه، ولمن، وما النتيجة التي تريدها.",
      en: "Message your idea on WhatsApp: what you sell, who it's for and the result you want.",
    },
  },
  {
    icon: "fa-solid fa-file-signature",
    title: { ar: "استلم عرضًا مخصصًا ونموذجًا", en: "Receive a tailored proposal & sample" },
    description: {
      ar: "تصلك خطة واضحة بالنطاق والمدة والتكلفة، مع نموذج يوضح شكل النتيجة.",
      en: "Get a clear plan with scope, timeline and price, plus a sample of the result.",
    },
  },
  {
    icon: "fa-solid fa-rocket",
    title: { ar: "انطلق بسرعة", en: "Launch fast" },
    description: {
      ar: "ننفذ ونسلّم بسرعة، ونطلق مشروعك جاهزًا لجذب العملاء.",
      en: "We build, deliver and launch quickly, ready to bring in customers.",
    },
  },
];
