import { projects } from "@/data/projects";
import { Section } from "@/components/ui/Section";
import { ProjectsExplorer } from "@/components/projects/ProjectsExplorer";

export function AllProjects() {
  return (
    <Section id="all-projects" eyebrow="All Projects" title="Everything I've built">
      <ProjectsExplorer projects={projects} />
    </Section>
  );
}
