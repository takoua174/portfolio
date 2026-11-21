import { projects } from "@/data/projects";
import type { Experience, Project, ProjectStatus, SkillStatus } from "@/types";

export function cn(...classes: Array<string | false | null | undefined>) {
  return classes.filter(Boolean).join(" ");
}

/** "2025-06" -> "Jun 2025" */
export function formatMonth(value?: string): string {
  if (!value) return "";
  if (value === "present") return "Present";
  const [y, m] = value.split("-").map(Number);
  if (!y || !m) return value;
  return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString("en-US", {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
}

export function formatPeriod(start?: string, end?: string): string {
  if (!start && !end) return "";
  if (!end) return formatMonth(start);
  return `${formatMonth(start)} – ${formatMonth(end)}`;
}

export function sortExperience(list: Experience[]): Experience[] {
  return [...list].sort((a, b) => b.startDate.localeCompare(a.startDate));
}

/** Categories are derived from project data (never hardcoded in the UI). */
export function getCategories(list: Project[] = projects): string[] {
  return Array.from(new Set(list.flatMap((p) => p.categories))).sort();
}

export function getProjectBySlug(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export const projectStatusLabel: Record<ProjectStatus, string> = {
  production: "In production",
  completed: "Completed",
  "in-progress": "In progress",
  prototype: "Prototype",
  archived: "Archived",
};

export const skillStatusLabel: Record<SkillStatus, string> = {
  familiar: "Familiar",
  practicing: "Practicing",
  proficient: "Proficient",
  "currently-learning": "Currently learning",
};

export const skillStatusDot: Record<SkillStatus, string> = {
  familiar: "bg-muted/50",
  practicing: "bg-accent/60",
  proficient: "bg-accent",
  "currently-learning": "bg-transparent ring-2 ring-accent",
};
