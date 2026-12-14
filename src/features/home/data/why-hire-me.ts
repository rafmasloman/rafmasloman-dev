/** Image placement inside its frame, as percentages of the frame (mirrors the design's crop). */
export interface ImageCrop {
  width: number;
  height: number;
  left: number;
  top: number;
}

export interface HireReason {
  title: string;
  description: string;
  image: {
    src: string;
    alt: string;
    crop: ImageCrop;
  };
}

/** Intrinsic size of every square reason illustration. */
export const HIRE_REASON_IMAGE_SIZE = 1024;

export const WHY_HIRE_ME_CONTENT = {
  eyebrow: "Why hire me?",
  title: "Engineering Skills That Go",
  titleHighlight: "Beyond Code.",
  description:
    "Technical depth, system thinking, and a practical understanding of business needs to build reliable and impactful software solutions.",
  illustration: {
    src: "/images/why-hire-me/why-hire-me-header.png",
    width: 1774,
    height: 887,
  },
} as const;

export const hireReasons: HireReason[] = [
  {
    title: "Fullstack Engineering",
    description:
      "Building end-to-end applications across frontend, backend, APIs, and databases with maintainable and scalable code.",
    image: {
      src: "/images/why-hire-me/fullstack-engineering.png",
      alt: "Illustrated developer coding on a laptop next to a code editor window",
      crop: { width: 166.96, height: 198, left: -38.79, top: -46.41 },
    },
  },
  {
    title: "System Architecture & Integration",
    description:
      "Designing system interactions, integrating external services, and choosing the right technologies for each solution.",
    image: {
      src: "/images/why-hire-me/system-architecture.png",
      alt: "Illustrated developer thinking beside a diagram connecting a database, a service, and the cloud",
      crop: { width: 161.29, height: 200, left: -30.63, top: -50.07 },
    },
  },
  {
    title: "Performance & Reliability",
    description:
      "Ensuring application performance, data consistency, and transaction integrity through optimization and proper engineering practices.",
    image: {
      src: "/images/why-hire-me/performance-reliability.png",
      alt: "Illustrated developer with a laptop beside a rising performance chart and a speed gauge",
      crop: { width: 182.34, height: 214.2, left: -45.68, top: -55.7 },
    },
  },
  {
    // Non-breaking hyphen (U+2011) keeps "Business‑Driven" on one line.
    title: "Business\u2011Driven Solutions",
    description:
      "Translating business requirements into practical technical solutions, collaborating with cross-functional teams, and delivering end-to-end value.",
    image: {
      src: "/images/why-hire-me/business-driven-solutions.png",
      alt: "Illustrated developer writing on a tablet beside a checklist and a team icon",
      crop: { width: 174.97, height: 203.24, left: -31.4, top: -50.73 },
    },
  },
];
