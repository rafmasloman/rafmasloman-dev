import type { Experience } from "../types/experience";

/** Ordered from most recent to oldest start date. */
export const experiences: Experience[] = [
  {
    id: "pegadaian",
    company: "PT Pegadaian",
    contractedVia: "PT Pesonna Optima Jasa",
    role: "Software Engineer / Fullstack Engineer",
    employmentType: "contract",
    startDate: "2024-11",
    endDate: null,
    relatedProjectSlug: "pegadaian-financial-modelling",
    featured: true,
  },
  {
    id: "bangi-cafe-sunset",
    company: "Bangi Cafe Sunset",
    role: "Fullstack Engineer",
    employmentType: "freelance",
    startDate: "2024-08",
    endDate: "2024-12",
    relatedProjectSlug: "bangi-cafe-ledger",
    featured: false,
  },
  {
    id: "kartjis",
    company: "Kartjis.id",
    role: "Software Engineer – Frontend",
    startDate: "2024-01",
    endDate: "2024-08",
    relatedProjectSlug: "kartjis",
    featured: true,
  },
  {
    id: "bangkit-academy",
    company: "Bangkit Academy",
    role: "Cloud Computing Mentor",
    employmentType: "mentorship",
    startDate: "2023-02",
    endDate: "2023-07",
    featured: true,
  },
];
