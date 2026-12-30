"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProjectModal from "@/components/ProjectModal";
import { useLanguage } from "@/components/providers/LanguageProvider";
import { countByTrack, projects } from "@/data/projects";
import type { Project, ProjectTrack } from "@/lib/types";
import ProjectCard from "./ProjectCard";
import SectionHeading, { pad2 } from "./SectionHeading";

type Filter = "all" | ProjectTrack;

const FILTERS: { id: Filter; labelKey: "filterAll" | "filterHardware" | "filterSoftware" | "filterFuture" }[] = [
  { id: "all", labelKey: "filterAll" },
  { id: "hardware", labelKey: "filterHardware" },
  { id: "software", labelKey: "filterSoftware" },
  { id: "future", labelKey: "filterFuture" },
];

/** Stable 1-based numbers from the full list, so a card keeps its number under every filter. */
const NUMBER = new Map(projects.map((p, i) => [p.id, i + 1]));

export default function ProjectsSection() {
  const { t } = useLanguage();
  const [filter, setFilter] = useState<Filter>("all");
  const [active, setActive] = useState<Project | null>(null);
  const [open, setOpen] = useState(false);
  const clearTimer = useRef<number | undefined>(undefined);
  const pendingScroll = useRef<string | null>(null);

  // "All" renders the full list; a track filter narrows it, nothing else is ever hidden.
  const visible = filter === "all" ? projects : projects.filter((p) => p.track === filter);

  const openProject = useCallback((p: Project) => {
    window.clearTimeout(clearTimer.current);
    setActive(p);
    setOpen(true);
  }, []);

  const closeProject = useCallback(() => {
    setOpen(false);
    // Keep content mounted until the fade-out transition finishes.
    clearTimer.current = window.setTimeout(() => setActive(null), 300);
  }, []);

  useEffect(() => () => window.clearTimeout(clearTimer.current), []);

  // Hero index links (#project-<id>): if a filter hides that card, show all, then scroll once it is rendered.
  useEffect(() => {
    const onHash = () => {
      const target = decodeURIComponent(window.location.hash.slice(1));
      if (!target.startsWith("project-") || document.getElementById(target)) return; // visible: native jump
      pendingScroll.current = target;
      setFilter("all");
    };
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    const target = pendingScroll.current;
    if (!target) return;
    pendingScroll.current = null;
    document.getElementById(target)?.scrollIntoView({ block: "start" });
  }, [filter]);

  return (
    <section id="projects" className="relative py-20 lg:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          section="projects"
          kicker="// INNOVATIONS_SYSTEMS_AND_FUTURE_R&D"
          title={t.projectsHeading}
          sub={t.projectsSub}
        >
          <div
            role="group"
            aria-label={t.filterAria}
            className="mt-8 flex flex-wrap gap-x-1 gap-y-2 border-b border-white/10"
          >
            {FILTERS.map((f) => {
              const selected = filter === f.id;
              const count = f.id === "all" ? projects.length : countByTrack(f.id);
              return (
                <button
                  key={f.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setFilter(f.id)}
                  className={`-mb-px flex items-baseline gap-2 border-b-2 px-3 py-3 text-xs font-semibold transition-colors sm:text-sm ${
                    selected
                      ? "border-accent text-paper"
                      : "border-transparent text-slate-400 hover:border-white/30 hover:text-paper"
                  }`}
                >
                  {/* One text node: a label split around reused "(" / ")" nodes can keep the
                      mirrored RTL glyphs after switching from Arabic to English. */}
                  <span>{`${t[f.labelKey]} (${count})`}</span>
                </button>
              );
            })}
          </div>
          <p className="tech-mono mt-4 text-xs text-slate-400" aria-live="polite" data-testid="projects-shown">
            <span dir="ltr">
              <span className="text-accent">{pad2(visible.length)}</span> / {pad2(projects.length)}
            </span>
          </p>
        </SectionHeading>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
              number={NUMBER.get(project.id) ?? 0}
              total={projects.length}
              onOpen={openProject}
            />
          ))}
        </div>
      </div>

      <ProjectModal project={active} open={open} onClose={closeProject} />
    </section>
  );
}
