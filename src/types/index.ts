import type { IconType } from "react-icons";

/** Calendar month in `YYYY-MM` format, e.g. `2024-11`. */
export type YearMonth = `${number}-${number}`;

export type SectionId =
  | "home"
  | "projects"
  | "about"
  | "tech-stack"
  | "experience"
  | "why-hire-me"
  | "contact";

export interface NavItem {
  label: string;
  href: string;
  sectionId?: SectionId;
}

export type SocialPlatform = "linkedin" | "github" | "email";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  icon: IconType;
}

export interface SiteConfig {
  name: string;
  author: string;
  role: string;
  title: string;
  tagline: string;
  description: string;
  location: string;
  availability: string;
  email: string;
  cvPath: string;
  ogImage: string;
  locale: string;
  keywords: string[];
}

export interface Metric {
  label: string;
  value: number;
  suffix?: string;
  icon?: IconType;
}
