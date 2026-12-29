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
      "Ukla is an AI-powered food application with a Flutter app, an Angular backoffice, Spring Boot services and Python/FastAPI AI services. As an AI and software engineering intern, I built an offline hybrid recommender (LightFM, WARP loss) combining favorite and meal-plan interactions with 17 user and recipe features, with a cold-start fallback from hybrid to content-only to trending. Optuna tuning of 23 hyperparameters and feature weights over 50 trials improved validation NDCG@10 by 21.8% and doubled catalog coverage. I also built a multimodal service estimating food items, portions, weights and macronutrients; a pipeline importing recipes from YouTube, TikTok, Instagram and X; recipe portion optimization and AI-assisted translation; and merchant price collection for recipe cost estimation.",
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
      "Recommendations served with FastAPI: allergy, disliked-ingredient and status filters, seasonal boosts and MMR diversity reranking",
      "Food-image analysis with validated JSON and server-side nutrition recalculation, using OpenAI or Gemini",
      "On a 100-image benchmark, GPT-4o gave 100% valid structured outputs (vs 63% for Gemini) at 4.4 s vs 9.4 s average latency; Gemini had lower calorie error",
      "Recipe import with yt-dlp, FFmpeg, Azure Blob Storage, transcription and LLM generation, with live progress over SSE",
      "Transcription benchmark against Azure Speech: 41.3% lower word error rate and 7–8× lower latency",
      "LLM comparison using structural checks and blind LLM-as-judge evaluation",
      "Portion alternatives within calorie and macronutrient tolerances",
      "Price collection from MG, Monoprix, Géant and Carrefour with ingredient matching",
    ],
    mainImage: {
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
      "Gastevo is a web-based point-of-sale platform used by real clients. I joined TuniDev as a software engineering intern and continued as a part-time full-stack developer, building core features including client and supplier management, and maintaining the application in production with Git workflows and code reviews.",
    liveUrl: "https://gastevo.com",
    categories: ["Full-Stack"],
    technologies: ["React", "TypeScript", "Material UI", "NestJS", "PostgreSQL"],
    featured: true,
    status: "production",
    year: 2025,
    keyFeatures: [
      "20+ POS features implemented",
      "Konnect payments: subscription renewal, upgrade and downgrade with webhook-based verification",
      "PDF settlement reports filtered by client, payment method and date range (PDFKit)",
      "PDF and Excel exports",
      "Jest tests for payment and reporting features",
      "Internationalization, CI/CD improvements and production maintenance",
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
    shortDescription: "Two-stage, per-tooth diagnosis on panoramic dental X-rays.",
    fullDescription:
      "A group final-year project on panoramic dental X-rays from the DENTEX 2023 (MICCAI) dataset. A single-stage YOLO baseline reached only 0.37 precision and recall on small lesions, so we replaced it with a two-stage pipeline: segment each tooth, then diagnose it. A U-Net with a pretrained ResNet-34 encoder performs 33-class FDI segmentation, and a fine-tuned EfficientNet-B3 classifies each tooth crop.",
    categories: ["AI & ML"],
    technologies: ["Python", "PyTorch", "U-Net", "ResNet-34", "EfficientNet-B3"],
    featured: true,
    status: "completed",
    year: 2026,
    keyFeatures: [
      "Segmentation F1 from 0.72 to 0.83 and IoU from 0.58 to 0.72 compared with a U-Net trained from scratch",
      "3-channel classifier input: CLAHE anatomy, mask attention and context overlay",
      "Imbalance (83% normal teeth, 0.65% periapical lesions) handled with weighted sampling and focal loss",
      "On 50 held-out X-rays (1,457 crops): macro recall 0.616, AP 55.5%, F1 0.89 on impacted teeth",
      "Higher recall than two of four published DENTEX methods, and higher precision than one",
    ],
    mainImage: {
      src: "/images/projects/dentex/dentex.jpg",
      alt: "DENTEX dental X-ray analysis",
    },
  },
  {
    id: "music-streaming-pipeline",
    slug: "music-streaming-pipeline",
    title: "Big Data Music Analytics",
    shortDescription:
      "End-to-end streaming and batch pipeline on a 550K-song Spotify dataset.",
    fullDescription:
      "A group project: Python producers feed Kafka topics, Spark handles streaming and nightly batch jobs, and a React app and dashboards present the results.",
    categories: ["AI & ML", "Full-Stack"],
    technologies: ["Kafka", "Spark", "Cassandra", "PostgreSQL", "Elasticsearch", "Grafana", "Metabase", "React", "Docker", "Python"],
    featured: true,
    status: "completed",
    year: 2026,
    keyFeatures: [
      "Live mood tracking, sliding-window trends and anomaly detection",
      "K-Means clustering, ALS recommendations and lyrics sentiment",
      "React app with mood map, search and recommendations",
    ],
  },
  {
    id: "ai-cv-generator",
    slug: "ai-cv-generator",
    title: "AI CV Generator",
    shortDescription:
      "Local web tool that tailors a LaTeX CV and cover letter to a job description.",
    fullDescription:
      "A personal tool that reads a job description and generates tailored CV sections and a cover letter in English or French, with preview before saving.",
    categories: ["AI & ML", "Full-Stack"],
    technologies: ["Python", "Flask", "Gemini", "OpenAI", "Claude", "LaTeX", "JavaScript"],
    featured: false,
    status: "completed",
    year: 2026,
    keyFeatures: [
      "Pluggable LLM provider layer",
      "Local PDF compilation with editable fields",
      "Excel application tracker updated after confirmation",
    ],
  },
  {
    id: "nmap-scanner",
    slug: "nmap-scanner",
    title: "Nmap Scanner",
    shortDescription: "Web interface for Nmap scans with saved history.",
    fullDescription:
      "A full-stack app that wraps Nmap behind a FastAPI REST API and stores structured results in MongoDB.",
    categories: ["Full-Stack"],
    technologies: ["Python", "FastAPI", "React", "MongoDB", "Pydantic", "Nmap"],
    featured: false,
    status: "completed",
    year: 2025,
    keyFeatures: [
      "Quick, full-port, OS-detection and service-version scans",
      "Scan history and one-click re-run",
    ],
  },
  {
    id: "delivery-agent",
    slug: "delivery-agent",
    title: "Delivery Agent",
    shortDescription: "Route planner comparing eight search strategies on a grid.",
    fullDescription:
      "A search-based route planner handling traffic costs, blocked roads and tunnels, with an animated HTML visualization of the routes.",
    categories: ["AI & ML"],
    technologies: ["Java", "Maven", "JUnit 5", "HTML", "CSS", "JavaScript"],
    featured: false,
    status: "completed",
    year: 2025,
    keyFeatures: [
      "BFS, DFS, iterative deepening, UCS, greedy and A*",
      "Tests for path correctness and optimality",
    ],
    mainImage: {
      src: "/images/projects/delivery-agent/delivery-agent.png",
      alt: "Delivery Agent route planner",
    },
  },
  {
    id: "db-sync-rabbitmq",
    slug: "db-sync-rabbitmq",
    title: "Distributed DB Sync",
    shortDescription: "Message-driven sync from branch databases to a central one.",
    fullDescription:
      "Sales data from two branch MySQL databases is published through RabbitMQ and consumed by the head office database.",
    categories: ["Full-Stack"],
    technologies: ["Java", "RabbitMQ", "MySQL", "JDBC"],
    featured: false,
    status: "completed",
    year: 2025,
    keyFeatures: ["Idempotent batch upserts", "Modular, externally configured code"],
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
    mainImage: {
      src: "/images/projects/knowledge-graph/knowledge-graph.png",
      alt: "Software Knowledge Graph",
    },
  },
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
    mainImage: {
      src: "/images/projects/gitops/gitops.png",
      alt: "GitOps Demo",
    },
  },
];
