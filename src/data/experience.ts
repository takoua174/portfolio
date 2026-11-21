import type { Experience } from "@/types";

export const experience: Experience[] = [
  {
    id: "tunidev",
    company: "TuniDev",
    position: "Software Engineering Intern",
    startDate: "2025-06",
    endDate: "2025-09",
    description:
      "Internship followed by part-time work on Gastevo, an online POS platform.",
    technologies: ["React", "TypeScript", "Material UI", "NestJS", "PostgreSQL"],
    responsibilities: [
      "Contributed to Gastevo, an online POS platform",
      "Implemented 20+ POS features",
      "Integrated Konnect payments and subscription functionality",
      "Developed PDF and Excel exports",
      "Worked on internationalization and testing",
      "Contributed to CI/CD improvements and production maintenance",
    ],
  },
  {
    id: "ukla",
    company: "Ukla",
    position: "Software Engineering Intern",
    startDate: "2026-06",
    endDate: "2026-09",
    description: "Internship on an AI-powered food application.",
    technologies: [
      "Spring Boot",
      "FastAPI",
      "Angular",
      "Flutter",
      "MySQL",
      "Azure",
      "OpenAI",
      "Google Generative AI",
    ],
    responsibilities: [
      "Contributed to an AI-powered food application",
      "Developed backend functionality",
      "Implemented AI-powered recipe extraction",
      "Worked on nutrition estimation from food images",
      "Implemented multilingual functionality",
      "Worked on recommendation systems using LightFM",
      "Integrated Azure Blob Storage",
    ],
  },
];
