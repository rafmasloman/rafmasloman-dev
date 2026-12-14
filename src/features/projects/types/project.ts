import type { TechnologyId } from "@/features/tech-stack/types/technology";
import type { YearMonth } from "@/types";

export type ProjectSlug =
  | "bangi-cafe-ledger"
  | "cngr-site-monitoring-system"
  | "kartjis"
  | "pegadaian-financial-modelling";

export interface ProjectImage {
  src: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}

export interface ProjectFeature {
  title: string;
  description: string;
}

export interface ProjectChallenge {
  title: string;
  challenge: string;
  resolution: string;
}

export interface EngineeringDecision {
  decision: string;
  rationale: string;
}

export interface ProjectArchitecture {
  summary: string;
  components?: string[];
  diagram?: ProjectImage;
}

export interface ProjectLinks {
  live?: string;
  repository?: string;
}

/**
 * Case-study content for `/projects/[slug]`.
 * Every section is optional so a page only renders content that has been verified.
 */
export interface ProjectDetails {
  overview?: string;
  businessBackground?: string;
  problemStatement?: string;
  objectives?: string[];
  solutions?: string[];
  role?: string;
  responsibilities?: string[];
  architecture?: ProjectArchitecture;
  keyFeatures?: ProjectFeature[];
  challenges?: ProjectChallenge[];
  engineeringDecisions?: EngineeringDecision[];
  gallery?: ProjectImage[];
}

export interface Project {
  slug: ProjectSlug;
  title: string;
  /** Compact title for project cards; falls back to `title`. */
  shortTitle?: string;
  client?: string;
  /** One-sentence summary used for metadata and listings. */
  summary: string;
  thumbnail: ProjectImage;
  technologies: TechnologyId[];
  startDate?: YearMonth;
  endDate?: YearMonth | null;
  featured: boolean;
  links?: ProjectLinks;
  details: ProjectDetails;
}

export interface AdjacentProjects {
  previous: Project | null;
  next: Project | null;
}
