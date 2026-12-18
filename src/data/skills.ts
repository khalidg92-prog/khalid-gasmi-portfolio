import type { Localized } from "@/lib/types";

export type SkillAccent = "amber" | "cyan" | "emerald";

export interface SkillItem {
  /** Full Font Awesome class, e.g. "fa-solid fa-memory" or "fa-brands fa-react". */
  icon: string;
  /** Technical labels stay as-is (LTR mono); plain-language skills are localized. */
  label: string | Localized;
  wide?: boolean;
}

export interface SkillTrack {
  id: string;
  code: string;
  accent: SkillAccent;
  icon: string;
  title: Localized;
  description: Localized;
  items: SkillItem[];
}

export const skillTracks: SkillTrack[] = [
  {
    id: "hardware",
    code: "TRACK 01 // HARDWARE",
    accent: "amber",
    icon: "fa-solid fa-microchip",
    title: { ar: "العتاد الصلب والابتكارات الهندسية", en: "Hardware & Inventions" },
    description: {
      ar: "تصميم النماذج الأولية الوظيفية، هندسة المستشعرات المتقدمة، وأنظمة الاتصالات المدمجة المستقلة عن الشبكات.",
      en: "Functional 3D prototyping, physical acoustic/thermal sensing, automotive telemetry, and off-grid wireless communication.",
    },
    items: [
      { icon: "fa-solid fa-memory", label: "ESP32 & Raspberry Pi" },
      { icon: "fa-solid fa-wave-square", label: "Ultrasonic & Quantum Thermal Sensing" },
      { icon: "fa-solid fa-tower-broadcast", label: "Off-Grid LoRa & RF Comms" },
      { icon: "fa-solid fa-car-battery", label: "OBD-II Automotive Telemetry" },
      { icon: "fa-solid fa-bolt", label: "PCB Prototyping & Power Regulation (LM2596 / TP4056)", wide: true },
    ],
  },
  {
    id: "software",
    code: "TRACK 02 // SOFTWARE & AI",
    accent: "cyan",
    icon: "fa-solid fa-code",
    title: { ar: "هندسة البرمجيات والذكاء الاصطناعي", en: "Software & AI Engineering" },
    description: {
      ar: "بناء منصات الويب وتطبيقات الجوال المتكاملة، وتصميم وكلاء الذكاء الاصطناعي وأنظمة الأتمتة السحابية.",
      en: "Production bilingual web platforms, cross-platform mobile apps, autonomous AI agents, and cloud API orchestration.",
    },
    items: [
      { icon: "fa-brands fa-react", label: "Next.js, React & TypeScript" },
      { icon: "fa-solid fa-mobile-screen", label: "Flutter (Android & iOS)" },
      { icon: "fa-solid fa-database", label: "Supabase, PostgreSQL & Vercel" },
      { icon: "fa-solid fa-robot", label: "AI Agents & Workflow Automation" },
      { icon: "fa-brands fa-python", label: "Python" },
      { icon: "fa-brands fa-html5", label: "HTML5 & CSS3" },
      { icon: "fa-brands fa-whatsapp", label: "Bilingual Web/E-Commerce & WhatsApp Cloud API", wide: true },
    ],
  },
  {
    id: "security",
    code: "TRACK 03 // SECURITY & DATA",
    accent: "emerald",
    icon: "fa-solid fa-shield-halved",
    title: { ar: "الأمن السيبراني والبيانات", en: "Cybersecurity & Data" },
    description: {
      ar: "حماية الأنظمة والشبكات، وتحليل البيانات لاستخلاص مؤشرات تدعم القرار.",
      en: "Protecting systems and networks, and analyzing data to surface decision-ready insights.",
    },
    items: [
      { icon: "fa-solid fa-user-shield", label: { ar: "الأمن السيبراني", en: "Cybersecurity" } },
      { icon: "fa-solid fa-network-wired", label: { ar: "أمن الشبكات", en: "Network Security" } },
      { icon: "fa-solid fa-chart-line", label: { ar: "تحليل البيانات", en: "Data Analysis" } },
    ],
  },
];
