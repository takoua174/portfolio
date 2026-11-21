import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/projects/ProjectCard";

export function FeaturedProjects() {
  const featured = projects.filter((p) => p.featured);
  if (featured.length === 0) return null;
  return (
    <Section id="projects" eyebrow="Featured Projects" title="Selected work">
      <ul className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p) => (
          <li key={p.id} className="flex">
            <div className="w-full">
              <ProjectCard project={p} />
            </div>
          </li>
        ))}
      </ul>
    </Section>
  );
}
