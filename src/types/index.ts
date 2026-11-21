/* ---------- Profile ---------- */
export interface ProfileImage {
  /** Path inside /public, e.g. "/images/profile/avatar.png" */
  src: string;
  alt: string;
  /** CSS object-position, e.g. "50% 20%" to move the crop */
  objectPosition?: string;
  /** Zoom factor, 1 = no zoom */
  zoom?: number;
  /** "circle" or "rounded" */
  shape?: "circle" | "rounded";
}

export interface Profile {
  fullName: string;
  title: string;
  introduction: string;
  about: string[];
  image: ProfileImage;
  email: string;
  githubUrl: string;
  linkedinUrl: string;
  resumePath: string;
  location: string;
  availability: { open: boolean; label: string };
  /** ISO month, e.g. "2027-02" */
  internshipStartDate: string;
  /** Optional production URL, used for SEO (e.g. https://takoua.vercel.app) */
  siteUrl?: string;
}

/* ---------- Projects ---------- */
export type ProjectStatus =
  | "production"
  | "completed"
  | "in-progress"
  | "prototype"
  | "archived";

export interface ProjectImage {
  /** Path inside /public, e.g. "/images/projects/ukla/home.png" */
  src: string;
  alt: string;
}

export interface Project {
  id: string;
  slug: string;
  title: string;
  shortDescription: string;
  fullDescription: string;
  categories: string[];
  technologies: string[];
  mainImage?: ProjectImage;
  images?: ProjectImage[];
  githubUrl?: string;
  liveUrl?: string;
  featured: boolean;
  status: ProjectStatus;
  year?: number;
  keyFeatures?: string[];
  challenges?: { challenge: string; solution: string }[];
  details?: { label: string; value: string }[];
}

/* ---------- Skills ---------- */
export type SkillStatus =
  | "familiar"
  | "practicing"
  | "proficient"
  | "currently-learning";

export interface Skill {
  name: string;
  /** Optional icon: path inside /public, e.g. "/images/skills/python.svg" */
  icon?: string;
  /** Only shown when set. Never assigned automatically. */
  status?: SkillStatus;
  /** Optional free-text label that overrides the default status label */
  proficiencyLabel?: string;
  description?: string;
}

export interface SkillCategory {
  category: string;
  items: Skill[];
}

/* ---------- Experience ---------- */
export interface Experience {
  id: string;
  company: string;
  position: string;
  /** ISO month "YYYY-MM" */
  startDate: string;
  /** ISO month "YYYY-MM" or "present" */
  endDate: string | "present";
  description: string;
  technologies: string[];
  responsibilities: string[];
  logo?: string;
  location?: string;
}

/* ---------- Education ---------- */
export type EducationKind = "degree" | "certification" | "training";

export interface Education {
  id: string;
  kind: EducationKind;
  institution: string;
  program: string;
  level?: string;
  startDate?: string;
  endDate?: string | "present";
  location?: string;
  description?: string;
  logo?: string;
}

/* ---------- Navigation ---------- */
export interface NavItem {
  label: string;
  href: string;
}
