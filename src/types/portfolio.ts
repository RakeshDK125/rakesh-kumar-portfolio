export type ProjectCategory =
  | "Research & Innovation"
  | "Data Engineering"
  | "Artificial Intelligence"
  | "Data Science & Analytics"
  | "Blockchain Technology"
  | "Intelligent Systems & GPU Monitoring";

export interface ConfirmableValue<T> {
  value: T;
  confirmed: boolean;
}

export interface ProfessionalProfile {
  name: string;
  monogram: string;
  headline: string;
  heroStatement: string;
  supportingIntro: string;
  aboutParagraphs: string[];
  availability: string;
  interests: string[];
  university: string;
  universityShort: string;
  programme: string;
  academicPeriod: ConfirmableValue<string>;
  expectedGraduation: ConfirmableValue<string>;
  cgpa: ConfirmableValue<string>;
  email: string;
  emailUri: string;
  phone: string;
  phoneUri: string;
  githubUsername: string;
  githubUrl: string;
  linkedinUrl: string;
  behanceUrl: string;
  portrait: {
    avif: string;
    webp: string;
    fallback: string;
    alt: string;
    width: number;
    height: number;
  };
}

export interface ResumeConfig {
  available: boolean;
  filePath: string;
  fileName: string;
  lastUpdatedLabel?: string;
}

export interface ProjectVisual {
  id: string;
  title: string;
  caption: string;
  kind: "architecture" | "pipeline" | "workflow" | "telemetry";
  src?: string;
  isActualScreenshot: boolean;
}

export interface ProjectSectionBlock {
  heading: string;
  content: string;
}

export interface ProjectItem {
  slug: string;
  title: string;
  subtitle?: string;
  fullTitle?: string;
  category: ProjectCategory;
  shortDescription: string;
  overview: string;
  keyCapabilities: string[];
  implementedFeatures?: string[];
  plannedFeatures?: string[];
  detailBlocks?: ProjectSectionBlock[];
  evaluationNote?: string;
  disclaimer?: string;
  technologies: string[];
  status: string;
  contribution: string;
  visuals: ProjectVisual[];
  architectureSummary: string[];
  githubRepoName?: string;
  repositoryUrl?: string;
  liveUrl?: string;
  behanceUrl?: string;
  featured: boolean;
  isResearchFlagship?: boolean;
}

export interface ResearchProfile {
  slug: string;
  title: string;
  category: string;
  shortDescription: string;
  overview: string;
  objective: string;
  methodology: string[];
  contribution: string;
  architecturePillars: {
    title: string;
    description: string;
  }[];
  journal: ConfirmableValue<string>;
  manuscriptStatus: ConfirmableValue<string>;
  repositoryUrl: string;
  githubRepoName: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  summary: string;
  items: string[];
}

export interface EducationEntry {
  id: string;
  institution: string;
  location: string;
  degree: string;
  period: ConfirmableValue<string>;
  expectedGraduation: ConfirmableValue<string>;
  cgpa: ConfirmableValue<string>;
  highlights: string[];
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  issuedDate: string;
  credentialId?: string;
  credentialUrl?: string;
  summary?: string;
  tags?: string[];
  verified: boolean;
}

export interface GitHubRepoSummary {
  name: string;
  htmlUrl: string;
  description: string;
  language: string | null;
  stars: number;
  forks: number;
  updatedAt: string;
  mappedProjectSlug?: string;
  mappedProjectTitle?: string;
  isFallback?: boolean;
}
