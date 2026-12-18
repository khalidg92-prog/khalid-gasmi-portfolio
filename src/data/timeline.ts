import type { Localized } from "@/lib/types";

export interface TimelinePhase {
  tag: string;
  tone: "amber" | "orange" | "cyan" | "purple";
  title: Localized;
  description: Localized;
}

export const timeline: TimelinePhase[] = [
  {
    tag: "PHASE 01",
    tone: "amber",
    title: { ar: "الإلكترونيات التناظرية والهندسة العكسية", en: "Analog Electronics & Reverse Engineering" },
    description: {
      ar: "تصميم دوائر الترددات اللاسلكية RF، إعادة توظيف المكونات الإلكترونية الدقيقة، وبناء أنظمة اتصالات هجينة تعمل خارج الشبكة.",
      en: "Designing RF circuits, repurposing precision micro-components, and building resilient off-grid hybrid communication nodes.",
    },
  },
  {
    tag: "PHASE 02",
    tone: "orange",
    title: { ar: "الأنظمة المدمجة والاستشعار الفيزيائي", en: "Embedded Systems & Physical Sensing" },
    description: {
      ar: "تطوير السترة الذكية بالموجات فوق الصوتية، العوامات البحرية، وابتكار الميكروفون الحراري الكمي للإنقاذ بدون الاعتماد على AI.",
      en: "Developing ultrasonic safety wearables, autonomous marine buoys, and the AI-free Quantum Thermal Microphone.",
    },
  },
  {
    tag: "PHASE 03",
    tone: "cyan",
    title: { ar: "البرمجيات السحابية ووكلاء الذكاء الاصطناعي", en: "Cloud Platforms & Autonomous AI Agents" },
    description: {
      ar: "إطلاق منصة ريتشي كار لتشخيص OBD-II، منظومات العقارات والتجارة الإلكترونية، ووكلاء الأتمتة المستقلين.",
      en: "Launching Richie Car OBD-II diagnostics, enterprise real estate & e-commerce ecosystems, and autonomous AI workflows.",
    },
  },
  {
    tag: "2026 – 2030",
    tone: "purple",
    title: { ar: "الدراسات المستقبلية والذكاء على الحافة", en: "Future R&D Studies & Edge Intelligence" },
    description: {
      ar: "أبحاث مصفوفات الإنقاذ الحراري تحت الأنقاض، الواجهات العصبية التكيفية، وشبكات الاستشعار الشمسية المستقلة في قطر.",
      en: "Researching sub-rubble thermal rescue arrays, neuro-adaptive interfaces, and solar-LoRa environmental grids in Qatar.",
    },
  },
];
