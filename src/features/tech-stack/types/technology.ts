export type TechnologyCategory = "frontend" | "backend" | "database" | "devops";

export type TechnologyId =
  | "react"
  | "nextjs"
  | "vuejs"
  | "nuxtjs"
  | "typescript"
  | "golang"
  | "nodejs"
  | "expressjs"
  | "nestjs"
  | "python"
  | "php"
  | "laravel"
  | "postgresql"
  | "mysql"
  | "redis"
  | "bigquery"
  | "git"
  | "github"
  | "gitlab"
  | "docker"
  | "jenkins"
  | "redhat"
  | "podman"
  | "tailwindcss";

/** Brand logo SVG in `public/icons/Logos`, with its intrinsic size from the design. */
export interface TechnologyLogo {
  src: string;
  width: number;
  height: number;
}

export interface Technology {
  id: TechnologyId;
  name: string;
  category: TechnologyCategory;
  logo?: TechnologyLogo;
}

export interface TechnologyCategoryGroup {
  category: TechnologyCategory;
  label: string;
  technologies: Technology[];
}
