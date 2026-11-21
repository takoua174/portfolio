"use client";

import { useMemo, useState } from "react";
import type { Project } from "@/types";
import { cn, getCategories } from "@/lib/utils";
import { ProjectCard } from "./ProjectCard";

const ALL = "All";

export function ProjectsExplorer({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState(ALL);
  const categories = useMemo(() => [ALL, ...getCategories(projects)], [projects]);
  const visible = useMemo(
    () => (active === ALL ? projects : projects.filter((p) => p.categories.includes(active))),
    [active, projects],
  );

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-2">
        {categories.map((c) => (
          <button
            key={c}
            type="button"
            aria-pressed={active === c}
            onClick={() => setActive(c)}
            className={cn(
              "rounded-full border px-4 py-1.5 text-sm transition",
              active === c ? "border-accent bg-accent text-accent-fg" : "border-border bg-surface text-muted hover:border-accent hover:text-fg",
            )}
          >
            {c}
          </button>
        ))}
      </div>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3" data-testid="project-list" aria-live="polite">
        {visible.map((p) => (
          <li key={p.id} className="flex">
            <div className="w-full">
              <ProjectCard project={p} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
