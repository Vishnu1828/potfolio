export interface NavItem {
  /** Section id on the home page (without the leading #). */
  id: string;
  label: string;
}

export interface SocialLinks {
  /** Public contact email. `null` hides every email link. */
  email: string | null;
  /** Full profile URL. `null` hides the link. */
  github: string | null;
  /** Full profile URL. `null` hides the link. */
  linkedin: string | null;
}

export interface SiteConfig {
  name: string;
  wordmark: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  location: string;
  company: string;
  summary: string[];
  /** Site origin without a trailing slash. */
  url: string;
  /** Path of the resume inside /public. */
  resumePath: string;
  /** File name offered to the visitor on download. */
  resumeFileName: string;
  /** First month of full-time professional work, as YYYY-MM. */
  careerStart: string;
  social: SocialLinks;
}

export interface Highlight {
  value: string;
  label: string;
}

export interface Principle {
  title: string;
  description: string;
}

export type ExpertiseId = "frontend" | "backend" | "mobile" | "game" | "cloud";

export interface ExpertiseArea {
  id: ExpertiseId;
  title: string;
  summary: string;
  technologies: string[];
}

export interface ArchitectureLayer {
  label: string;
  nodes: string[];
}

export interface ProjectChallenge {
  title: string;
  detail: string;
}

export type ProjectSlug =
  | "casino-game-platform"
  | "iot-device-control"
  | "hrms-saas-platform"
  | "payroll-management-system";

export interface Project {
  slug: ProjectSlug;
  /** True while the project is still being built. */
  ongoing: boolean;
  title: string;
  domain: string;
  tagline: string;
  overview: string;
  problem: string;
  responsibilities: string[];
  challenges: ProjectChallenge[];
  solution: string[];
  architecture: {
    summary: string;
    layers: ArchitectureLayer[];
  };
  stack: string[];
  features: string[];
  outcomes: string[];
}

export type SkillIcon =
  | "languages"
  | "frontend"
  | "state"
  | "backend"
  | "mobile"
  | "game"
  | "database"
  | "cloud"
  | "testing";

export interface Skill {
  name: string;
  /** Two-character inventory code, like an element symbol. */
  code: string;
  description: string;
}

export interface SkillCategory {
  id: SkillIcon;
  title: string;
  skills: Skill[];
}

export interface ExperienceEntry {
  role: string;
  company: string;
  /** YYYY-MM */
  start: string;
  /** YYYY-MM, or `null` for a current role. */
  end: string | null;
  summary: string;
  points: string[];
  tags: string[];
}

export interface EducationEntry {
  degree: string;
  field: string;
  institution: string;
  location: string;
  period: string;
  grade: string;
}

export interface LiveGame {
  id: string;
  name: string;
  /** Screenshot in /public used as the game's poster. */
  poster: string;
  genre: string;
  url: string;
}
