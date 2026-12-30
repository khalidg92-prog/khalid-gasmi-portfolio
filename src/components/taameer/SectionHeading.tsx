import type { ReactNode } from "react";

/** Order of the numbered sections on the home page (one place to renumber them). */
export const SECTION_NUMBER = {
  pillars: 1,
  services: 2,
  skills: 3,
  projects: 4,
  timeline: 5,
  background: 6,
  contact: 7,
} as const;

export const pad2 = (n: number) => String(n).padStart(2, "0");

interface SectionHeadingProps {
  section: keyof typeof SECTION_NUMBER;
  /** Monospace label kept from the original design, e.g. "// SERVICES_FOR_CLIENTS". */
  kicker: string;
  title: ReactNode;
  sub?: ReactNode;
  /** Extra controls under the heading (e.g. project filters). */
  children?: ReactNode;
}

/** Editorial section header: a large tabular index number, a hairline rule, the title and its lead. */
export default function SectionHeading({ section, kicker, title, sub, children }: SectionHeadingProps) {
  return (
    <header className="reveal mb-12 grid grid-cols-1 gap-x-10 gap-y-5 border-t border-white/10 pt-7 lg:mb-16 lg:grid-cols-12">
      <div className="flex items-baseline gap-4 lg:col-span-4 lg:flex-col lg:gap-3">
        <span className="font-display tnum text-5xl leading-none font-medium text-accent sm:text-6xl">
          {pad2(SECTION_NUMBER[section])}
        </span>
        <span className="tech-mono text-[11px] tracking-[0.18em] break-all text-slate-400 uppercase">{kicker}</span>
      </div>
      <div className="min-w-0 lg:col-span-8">
        <h2 className="font-display text-3xl leading-[1.15] font-semibold text-paper sm:text-4xl lg:text-5xl">
          {title}
        </h2>
        {sub && <p className="mt-4 max-w-2xl text-sm leading-relaxed text-paper-muted sm:text-base">{sub}</p>}
        {children}
      </div>
    </header>
  );
}
