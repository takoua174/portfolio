import type { Project } from "@/types";

/**
 * To add a project: append an object to this array, drop screenshots in
 * public/images/projects/<slug>/ and reference them below. That's it.
 * Remove `githubUrl` / `liveUrl` / `mainImage` entirely when you don't have them.
 */
export const projects: Project[] = [
  {
    id: "ukla",
    slug: "ukla",
    title: "Ukla",
    shortDescription:
      "AI-powered food application with recipe extraction, nutrition estimation from photos and personalised recommendations.",
    fullDescription:
      "Ukla is an AI-powered food application I contributed to during my internship. I worked on backend functionality and on several AI features: extracting recipes automatically, estimating nutrition from food images, multilingual support, and a recommendation system.",
    categories: ["AI & ML", "Full-Stack"],
    technologies: [
      "Spring Boot",
      "FastAPI",
      "Angular",
      "Flutter",
      "MySQL",
      "Azure",
      "OpenAI",
      "Google Generative AI",
      "LightFM",
    ],
    featured: true,
    status: "in-progress",
    year: 2026,
    keyFeatures: [
      "AI-powered recipe extraction",
      "Nutrition estimation from food images",
      "Multilingual functionality",
      "Recommendation system built with LightFM",
      "Azure Blob Storage integration",
    ],  mainImage: {
    src: "/images/projects/ukla/logo-ukla.png",
    alt: "Ukla logo",
  },
  },
  {
    id: "gastevo",
    slug: "gastevo",
    title: "Gastevo",
    shortDescription:
      "Online POS platform with payments, subscriptions, exports and internationalization.",
    fullDescription:
      "Gastevo is an online point-of-sale platform. During my internship at TuniDev, and afterwards as a part-time engineer, I implemented more than 20 POS features, integrated payments and subscriptions, and helped maintain the application in production.",
    categories: ["Full-Stack"],
    technologies: ["React", "TypeScript", "Material UI", "NestJS", "PostgreSQL"],
    featured: true,
    status: "production",
    year: 2025,
    keyFeatures: [
      "20+ POS features implemented",
      "Konnect payments and subscription functionality",
      "PDF and Excel exports",
      "Internationalization and testing",
      "CI/CD improvements and production maintenance",
    ],
    mainImage: {
      src: "/images/projects/gastevo/gastevo-logo.png",
      alt: "Gastevo logo",
    },
  },
  {
    id: "dentex",
    slug: "dentex",
    title: "DENTEX",
    shortDescription: "Deep learning for dental X-ray analysis.",
    fullDescription:
      "DENTEX is a deep learning project applying computer vision to the analysis of dental X-ray images.",
    categories: ["AI & ML"],
    technologies: ["Python", "Deep Learning", "Computer Vision"],
    featured: true,
    status: "completed",
    mainImage: {
      src: "/images/projects/dentex/dentex.jpg",
      alt: "DENTEX dental X-ray analysis",
    },
  },
  {
    id: "software-knowledge-graph",
    slug: "software-knowledge-graph",
    title: "Software Knowledge Graph",
    shortDescription:
      "A Semantic Web knowledge graph for developers, companies, programming languages, frameworks, projects and skills.",
    fullDescription:
      "Software Knowledge Graph models relationships across the software development ecosystem using RDF and OWL. It combines an ontology, a SKOS skills vocabulary, sample Turtle data, predefined SPARQL queries and SHACL validation, with a Python CLI for exploring and validating the graph.",
    categories: ["Semantic Web", "Knowledge Graphs"],
    technologies: ["Python", "RDFLib", "RDF", "OWL", "SKOS", "SPARQL", "SHACL", "pytest"],
    githubUrl: "https://github.com/takoua174/software-knowledge-graph",
    featured: false,
    status: "completed",
    keyFeatures: [
      "OWL ontology for software developers and related entities",
      "SKOS skills concept scheme and hierarchy",
      "Five predefined SPARQL queries",
      "SHACL validation with readable reports",
      "CLI for graph statistics, queries, serialization and validation",
    ],
  },/*
  {
    id: "gitops-demo",
    slug: "gitops-demo",
    title: "GitOps Demo",
    shortDescription: "Kubernetes deployment driven by Argo CD and GitOps principles.",
    fullDescription:
      "A demonstration of GitOps-based continuous deployment, using Kubernetes and Argo CD.",
    categories: ["DevOps"],
    technologies: ["Kubernetes", "Argo CD", "GitOps", "Docker"],
    featured: false,
    status: "completed",
  },*/
];
