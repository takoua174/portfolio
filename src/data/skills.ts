import type { SkillCategory } from "@/types";

/**
 * Add / remove skills or whole categories here.
 * `status` is optional and is NEVER assigned automatically:
 *   "familiar" | "practicing" | "proficient" | "currently-learning"
 * Example: { name: "RAG", status: "currently-learning" }
 * Optional: icon: "/images/skills/python.svg", description: "…", proficiencyLabel: "…"
 */
export const skills: SkillCategory[] = [
  {
    category: "Programming Languages",
    items: [
      { name: "Python" },
      { name: "Java" },
      { name: "TypeScript" },
      { name: "JavaScript" },
      { name: "SQL" },
    ],
  },
  {
    category: "Frontend",
    items: [
      { name: "React" },
      { name: "Next.js" },
      { name: "Angular" },
      { name: "HTML" },
      { name: "CSS" },
      { name: "Tailwind CSS" },
      { name: "Material UI" },
    ],
  },
  {
    category: "Backend",
    items: [
      { name: "Spring Boot" },
      { name: "FastAPI" },
      { name: "NestJS" },
      { name: "Node.js" },
      { name: "REST APIs" },
    ],
  },
  {
    category: "AI & Machine Learning",
    items: [
      { name: "LLM Integration" },
      { name: "Generative AI" },
      { name: "RAG" },
      { name: "Embeddings" },
      { name: "Vector Search" },
      { name: "Recommendation Systems" },
      { name: "Deep Learning" },
      { name: "Computer Vision" },
      { name: "OpenAI API" },
      { name: "Google Generative AI" },
    ],
  },
  {
    category: "Databases",
    items: [{ name: "PostgreSQL" }, { name: "MySQL" }],
  },
  {
    category: "DevOps & Cloud",
    items: [
      { name: "Docker" },
      { name: "Kubernetes" },
      { name: "Git" },
      { name: "GitHub Actions" },
      { name: "Argo CD" },
      { name: "Azure" },
      { name: "CI/CD" },
      { name: "GitOps" },
    ],
  },
];
