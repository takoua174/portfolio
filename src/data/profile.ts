import type { Profile } from "@/types";

/**
 * Single source of truth for personal information.
 * Empty strings (email, githubUrl, linkedinUrl) are simply hidden in the UI
 * until you fill them in.
 */
export const profile: Profile = {
  fullName: "Takoua Ayadi",
  title: "Software Engineer | AI Developer | Full-Stack Developer",
  introduction:
    "I'm a Software Engineering student passionate about building intelligent applications and scalable software solutions. I combine full-stack development with AI technologies to turn ideas into practical products.",
  about: [
    "I'm a final-year Software Engineering student at INSAT (National Institute of Applied Sciences and Technology) in Tunisia, with hands-on experience building production software and AI-powered applications.",
    "My interests span artificial intelligence and machine learning, large language models, retrieval-augmented generation, backend development and software architecture, full-stack development, and cloud computing with DevOps.",
    "I'm looking for a mandatory end-of-studies internship (PFE) starting in February 2027, ideally in AI engineering, AI-powered software development, or full-stack engineering. I enjoy learning continuously and shipping practical work.",
  ],
  image: {
    src: "/images/profile/avatar.jpg",
    alt: "Portrait of Takoua Ayadi",
    objectPosition: "50% 30%",
    zoom: 1,
    shape: "circle",
  },
  email: "takoua.ayadi4@gmail.com", // e.g. "you@example.com"
  githubUrl: "https://github.com/takoua174", // e.g. "https://github.com/your-username"
  linkedinUrl: "https://www.linkedin.com/in/takwa-ayadi-301066310/", // e.g. "https://www.linkedin.com/in/your-handle"
  resumePath: "/resume.pdf",
  location: "Tunisia",
  availability: { open: true, label: "Open to PFE opportunities — February 2027" },
  internshipStartDate: "2027-02",
  siteUrl: "",
};
