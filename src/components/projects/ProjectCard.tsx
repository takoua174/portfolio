import Link from "next/link";
import { ExternalLink, Github } from "lucide-react";
import type { Project } from "@/types";
import { SafeImage } from "@/components/ui/SafeImage";
import { Tag } from "@/components/ui/Tag";
import { projectStatusLabel } from "@/lib/utils";

export function ProjectCard({ project }: { project: Project }) {
  const placeholder = (
    <div aria-hidden className="flex h-full w-full items-center justify-center bg-accent/10 font-display text-5xl font-semibold text-accent/70">
      {project.title.slice(0, 2)}
    </div>
  );

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-2xl border border-border bg-surface transition hover:border-accent/60">
      <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
        {project.mainImage ? (
          <SafeImage
            src={project.mainImage.src}
            alt={project.mainImage.alt}
            sizes="(min-width: 1024px) 380px, (min-width: 640px) 50vw, 100vw"
            className="object-cover transition duration-500 group-hover:scale-[1.02]"
            fallback={placeholder}
          />
        ) : (
          placeholder
        )}
      </div>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-center justify-between gap-2 text-xs text-muted">
          <span>{project.categories.join(" · ")}</span>
          <span>{[project.year, projectStatusLabel[project.status]].filter(Boolean).join(" · ")}</span>
        </div>

        <h3 className="mt-2 font-display text-xl font-semibold">
          {/* Stretched link: whole card is clickable, inner links stay valid HTML */}
          <Link href={`/projects/${project.slug}`} className="after:absolute after:inset-0 after:content-['']">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm text-muted">{project.shortDescription}</p>

        <ul className="mt-4 flex flex-wrap gap-1.5" aria-label="Technologies">
          {project.technologies.slice(0, 6).map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
          {project.technologies.length > 6 && (
            <li>
              <Tag>+{project.technologies.length - 6}</Tag>
            </li>
          )}
        </ul>

        {(project.githubUrl || project.liveUrl) && (
          <div className="relative z-10 mt-5 flex gap-4 text-sm">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-accent">
                <Github size={15} aria-hidden /> Code
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-muted hover:text-accent">
                <ExternalLink size={15} aria-hidden /> Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
