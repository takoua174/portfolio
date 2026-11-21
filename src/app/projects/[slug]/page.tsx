import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ExternalLink, Github } from "lucide-react";
import { projects } from "@/data/projects";
import { getProjectBySlug, projectStatusLabel } from "@/lib/utils";
import { SafeImage } from "@/components/ui/SafeImage";
import { Tag } from "@/components/ui/Tag";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const project = getProjectBySlug(params.slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.shortDescription,
    openGraph: { title: project.title, description: project.shortDescription, type: "article" },
  };
}

export default function ProjectPage({ params }: { params: { slug: string } }) {
  const project = getProjectBySlug(params.slug);
  if (!project) notFound();

  const gallery = [project.mainImage, ...(project.images ?? [])].filter(
    (img): img is NonNullable<typeof img> => Boolean(img),
  );

  return (
    <article className="container-page max-w-4xl py-14 sm:py-20">
      <Link href="/#projects" className="inline-flex items-center gap-2 text-sm text-muted hover:text-accent">
        <ArrowLeft size={16} aria-hidden /> Back to projects
      </Link>

      <header className="mt-6">
        <p className="text-sm text-muted">
          {project.categories.join(" · ")}
          {project.year ? ` · ${project.year}` : ""} · {projectStatusLabel[project.status]}
        </p>
        <h1 className="mt-2 font-display text-4xl font-semibold sm:text-5xl">{project.title}</h1>
        <p className="mt-4 text-lg text-muted">{project.shortDescription}</p>
        {(project.githubUrl || project.liveUrl) && (
          <div className="mt-6 flex flex-wrap gap-3">
            {project.githubUrl && (
              <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn btn-ghost">
                <Github size={16} aria-hidden /> GitHub
              </a>
            )}
            {project.liveUrl && (
              <a href={project.liveUrl} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                <ExternalLink size={16} aria-hidden /> Live demo
              </a>
            )}
          </div>
        )}
      </header>

      {gallery.length > 0 && (
        <section aria-label="Screenshots" className="mt-10 grid gap-4">
          {gallery.map((img, i) => (
            <div key={img.src} className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-border bg-surface">
              <SafeImage
                src={img.src}
                alt={img.alt}
                priority={i === 0}
                sizes="(min-width: 896px) 896px, 100vw"
                className="object-cover"
                fallback={<div className="flex h-full items-center justify-center text-sm text-muted">Screenshot unavailable</div>}
              />
            </div>
          ))}
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Overview</h2>
        <p className="mt-3 leading-relaxed text-muted">{project.fullDescription}</p>
      </section>

      {project.keyFeatures && project.keyFeatures.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">Key features</h2>
          <ul className="mt-3 list-disc space-y-1.5 pl-5 text-muted marker:text-accent">
            {project.keyFeatures.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
        </section>
      )}

      {project.challenges && project.challenges.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">Challenges & solutions</h2>
          <dl className="mt-3 space-y-4">
            {project.challenges.map((c) => (
              <div key={c.challenge} className="rounded-xl border border-border bg-surface p-4">
                <dt className="font-medium">{c.challenge}</dt>
                <dd className="mt-1 text-sm text-muted">{c.solution}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      {project.details && project.details.length > 0 && (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-semibold">Details</h2>
          <dl className="mt-3 grid gap-3 sm:grid-cols-2">
            {project.details.map((d) => (
              <div key={d.label} className="rounded-xl border border-border bg-surface p-4">
                <dt className="text-sm text-muted">{d.label}</dt>
                <dd className="font-medium">{d.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      )}

      <section className="mt-10">
        <h2 className="font-display text-2xl font-semibold">Technologies</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {project.technologies.map((t) => (
            <li key={t}>
              <Tag>{t}</Tag>
            </li>
          ))}
        </ul>
      </section>
    </article>
  );
}
