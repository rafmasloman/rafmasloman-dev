import type {
  Technology,
  TechnologyCategory,
  TechnologyCategoryGroup,
  TechnologyId,
  TechnologyLogo,
} from "../types/technology";

export const TECHNOLOGY_CATEGORY_LABELS: Record<TechnologyCategory, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  devops: "DevOps & Tools",
};

function logo(file: string, width = 30, height = width): TechnologyLogo {
  return { src: `/icons/Logos/${file}.svg`, width, height };
}

/** Listed in the Tech Stack section, in the order shown in the design. */
export const technologies: Technology[] = [
  { id: "react", name: "React", category: "frontend", logo: logo("react-original") },
  { id: "nextjs", name: "Next.js", category: "frontend", logo: logo("nextjs-original") },
  { id: "vuejs", name: "Vue.js", category: "frontend", logo: logo("vuejs-original") },
  { id: "nuxtjs", name: "Nuxt.js", category: "frontend", logo: logo("nuxtjs-original") },
  { id: "typescript", name: "TypeScript", category: "frontend", logo: logo("typescript-original") },
  { id: "golang", name: "Golang", category: "backend", logo: logo("go-original-wordmark") },
  { id: "nodejs", name: "Node.js", category: "backend", logo: logo("nodejs-original") },

  { id: "expressjs", name: "Express.js", category: "backend", logo: logo("express-original", 25) },
  { id: "nestjs", name: "NestJS", category: "backend", logo: logo("nestjs-plain", 31, 30) },
  { id: "python", name: "Python", category: "backend", logo: logo("python-original") },
  { id: "php", name: "PHP", category: "backend", logo: logo("php-plain") },
  { id: "laravel", name: "Laravel", category: "backend", logo: logo("laravel-plain") },
  { id: "postgresql", name: "PostgreSQL", category: "database", logo: logo("postgresql-original") },
  { id: "mysql", name: "MySQL", category: "database", logo: logo("mysql-plain") },

  { id: "git", name: "Git", category: "devops", logo: logo("git-plain") },
  { id: "github", name: "GitHub", category: "devops", logo: logo("github-original") },
  { id: "gitlab", name: "GitLab", category: "devops", logo: logo("gitlab-original-wordmark") },
  { id: "docker", name: "Docker", category: "devops", logo: logo("docker-original") },
  { id: "jenkins", name: "Jenkins", category: "devops", logo: logo("jenkins-original") },
  { id: "redhat", name: "Red Hat", category: "devops", logo: logo("redhat-original", 25) },
  { id: "podman", name: "Podman", category: "devops", logo: logo("podman-original") },

  { id: "bigquery", name: "Google BigQuery", category: "database", logo: logo("googlecloud-plain", 25) },
  { id: "redis", name: "Redis", category: "database", logo: logo("redis-original", 25) },
];

/** Referenced by project tags but not listed in the Tech Stack section. */
const supportingTechnologies: Technology[] = [
  { id: "tailwindcss", name: "Tailwind CSS", category: "frontend" },
];

const technologyById = new Map(
  [...technologies, ...supportingTechnologies].map((technology) => [technology.id, technology]),
);

export function getTechnology(id: TechnologyId): Technology {
  const technology = technologyById.get(id);
  if (!technology) {
    throw new Error(`Unknown technology id: ${id}`);
  }
  return technology;
}

export function getTechnologies(ids: TechnologyId[]): Technology[] {
  return ids.map(getTechnology);
}

export function getTechnologiesByCategory(): TechnologyCategoryGroup[] {
  return (Object.keys(TECHNOLOGY_CATEGORY_LABELS) as TechnologyCategory[]).map((category) => ({
    category,
    label: TECHNOLOGY_CATEGORY_LABELS[category],
    technologies: technologies.filter((technology) => technology.category === category),
  }));
}
