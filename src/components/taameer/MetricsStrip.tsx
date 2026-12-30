"use client";

import { useLanguage } from "@/components/providers/LanguageProvider";
import { countByTrack, projects } from "@/data/projects";

const plus = (n: number) => `${String(n).padStart(2, "0")}+`;

/** Horizontal statistics band under the hero; the counts come from the project data. */
export default function MetricsStrip() {
  const { t } = useLanguage();

  const metrics = [
    { value: plus(countByTrack("hardware")), label: t.stat1 },
    { value: plus(projects.length), label: t.stat2 },
    { value: "2026–2030", label: t.stat3 },
  ];

  return (
    <section aria-label={t.stat2} className="border-y border-white/10 bg-surface">
      <dl
        data-testid="metrics"
        className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-white/10 px-4 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-6 lg:px-8"
      >
        {metrics.map((m) => (
          <div key={m.label} className="flex flex-col-reverse gap-2 py-7 sm:px-8 sm:first:ps-0 sm:last:pe-0">
            <dt className="text-xs font-medium text-paper-muted sm:text-sm">{m.label}</dt>
            <dd className="font-display tnum text-4xl font-medium text-accent sm:text-5xl">
              <span dir="ltr">{m.value}</span>
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
