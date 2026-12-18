import type { Localized } from "@/lib/types";

export interface EducationEntry {
  tag: string;
  label: Localized;
}

export interface LanguageEntry {
  name: Localized;
  level: Localized;
  /** 0–100, drives the animated proficiency bar. */
  percent: number;
  native?: boolean;
}

export interface VolunteerEntry {
  code: string;
  icon: string;
  tone: "emerald" | "rose";
  label: Localized;
}

export const education: EducationEntry[] = [
  { tag: "2002", label: { ar: "خريج مدرسة تكوين المعلمين", en: "Teacher Training Institute Graduate" } },
  {
    tag: "MP",
    label: {
      ar: "سنة ثانية جامعية — علوم رياضية وفيزيائية (MP)",
      en: "2nd Year University Studies — Mathematics & Physics (MP)",
    },
  },
  { tag: "1998", label: { ar: "بكالوريا علوم تجريبية", en: "Baccalaureate in Experimental Sciences" } },
];

export const languages: LanguageEntry[] = [
  { name: { ar: "العربية", en: "Arabic" }, level: { ar: "اللغة الأم", en: "Native" }, percent: 100, native: true },
  { name: { ar: "الإنجليزية", en: "English" }, level: { ar: "إنجليزية مهنية", en: "Proficient" }, percent: 80 },
  { name: { ar: "الفرنسية", en: "French" }, level: { ar: "متمكن", en: "Proficient" }, percent: 80 },
  { name: { ar: "الإسبانية", en: "Spanish" }, level: { ar: "متمكن", en: "Proficient" }, percent: 80 },
];

export const volunteering: VolunteerEntry[] = [
  {
    code: "TOURNAMENT SECURITY",
    icon: "fa-solid fa-futbol",
    tone: "emerald",
    label: {
      ar: "أمن البطولة في كأس العالم قطر وكأس العالم للأندية",
      en: "Tournament Security — FIFA World Cup Qatar & FIFA Club World Cup",
    },
  },
  {
    code: "QRCS VOLUNTEER",
    icon: "fa-solid fa-kit-medical",
    tone: "rose",
    label: {
      ar: "متطوع بالهلال الأحمر القطري",
      en: "Active Volunteer — Qatar Red Crescent Society (QRCS)",
    },
  },
];
