import type { Localized } from "@/lib/types";

/** Walkthrough video of the CRM demo, shown above the CRM packages. */
export const crmDemo = {
  heading: {
    ar: "نظام إدارة العملاء العقاري — جولة سريعة في الديمو (عربي / إنجليزي)",
    en: "Real Estate CRM — Interactive Demo Walkthrough (EN / AR)",
  },
  video: "/videos/qatar-crm-promo.mp4",
  poster: "/videos/qatar-crm-poster.jpg",
  width: 848,
  height: 478,
  demoUrl: "https://qatar-crm-demo.vercel.app",
  demoCta: { ar: "جرّب الديمو المباشر", en: "Live Demo" },
} as const satisfies Record<string, Localized | string | number>;
