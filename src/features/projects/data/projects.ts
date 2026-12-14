import type { Project } from "../types/project";

/**
 * PLACEHOLDER CONTENT: summaries and case-study details must be replaced with
 * verified information before publishing.
 */
export const projects: Project[] = [
  {
    slug: "bangi-cafe-ledger",
    title: "Bangi Cafe Ledger",
    shortTitle: "Bangi Ledger",
    client: "Bangi Cafe Sunset",
    summary: "PLACEHOLDER: one-sentence summary of the Bangi Cafe Ledger project.",
    thumbnail: {
      src: "/images/projects/bangi-cafe/bangi-ledger.png",
      alt: "Bangi Cafe Ledger mobile dashboard showing sales, average, collection, and services totals",
      width: 1254,
      height: 1254,
    },
    technologies: ["nextjs", "expressjs", "postgresql"],
    startDate: "2024-08",
    endDate: "2024-12",
    featured: true,
    details: {
      role: "Fullstack Engineer (Freelance / Project-based)",
    },
  },
  {
    slug: "cngr-site-monitoring-system",
    title: "CNGR Site Monitoring System",
    shortTitle: "Site Monitoring System",
    summary: "PLACEHOLDER: one-sentence summary of the CNGR Site Monitoring System project.",
    thumbnail: {
      src: "/images/projects/cngr/cngr-monitoring-system.png",
      alt: "CNGR Monitoring System dashboard on desktop and mobile",
      width: 1254,
      height: 1254,
    },
    technologies: ["nextjs", "golang", "postgresql"],
    featured: true,
    details: {},
  },
  {
    slug: "kartjis",
    title: "Kartjis.id",
    client: "Kartjis.id",
    summary: "PLACEHOLDER: one-sentence summary of the Kartjis.id project.",
    thumbnail: {
      src: "/images/projects/kartjis/kartjis-id.png",
      alt: "Kartjis.id event organizer and ticketing management dashboard",
      width: 1254,
      height: 1254,
    },
    technologies: ["nextjs", "tailwindcss", "react"],
    startDate: "2024-01",
    endDate: "2024-08",
    featured: true,
    details: {
      role: "Software Engineer – Frontend",
    },
  },
  {
    slug: "pegadaian-financial-modelling",
    title: "Pegadaian Financial Modelling",
    client: "PT Pegadaian",
    summary: "PLACEHOLDER: one-sentence summary of the Pegadaian Financial Modelling project.",
    thumbnail: {
      // PLACEHOLDER: asset not available yet.
      src: "/images/projects/pegadaian/thumbnail.webp",
      alt: "Pegadaian Financial Modelling application screenshot",
      width: 1200,
      height: 900,
    },
    technologies: [],
    startDate: "2024-11",
    endDate: null,
    featured: false,
    details: {
      role: "Software Engineer / Fullstack Engineer (Contract)",
    },
  },
];
