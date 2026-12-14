import { FaEnvelope, FaGithub, FaLinkedinIn } from "react-icons/fa";

import type { NavItem, SiteConfig, SocialLink } from "@/types";

export const SITE_CONFIG: SiteConfig = {
  name: "Rafdev",
  author: "Rafly Ramdhani Putra",
  role: "Software Engineer | Fullstack Engineer",
  title: "Rafly Ramdhani Putra — Software Engineer | Fullstack Engineer",
  tagline: "Software Engineering for Real Business Impact.",
  description:
    "Portfolio of Rafly Ramdhani Putra, a Software Engineer who bridges business needs and technology — from understanding workflows and designing system architecture to choosing the right technology stack and infrastructure.",
  location: "Jakarta, Indonesia",
  availability: "Open to Remote Opportunities",
  email: "raflymasloman20@gmail.com",
  cvPath: "/files/rafly-cv.pdf",
  ogImage: "/og-image.webp",
  locale: "en_US",
  keywords: [
    "Rafly Ramdhani Putra",
    "Rafdev",
    "Software Engineer",
    "Fullstack Engineer",
    "Next.js",
    "Golang",
    "Jakarta",
    "Portfolio",
  ],
};

export const NAV_ITEMS: NavItem[] = [
  { label: "Home", href: "/#home", sectionId: "home" },
  { label: "Projects", href: "/#projects", sectionId: "projects" },
  { label: "Experience", href: "/#experience", sectionId: "experience" },
  { label: "Contact", href: "/#contact", sectionId: "contact" },
];

export const SOCIAL_LINKS: SocialLink[] = [
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/rafmasloman/",
    icon: FaLinkedinIn,
  },
  {
    platform: "github",
    label: "GitHub",
    // PLACEHOLDER: replace with the real GitHub profile URL.
    href: "https://github.com/your-username",
    icon: FaGithub,
  },
  {
    platform: "email",
    label: "Email",
    href: `mailto:${SITE_CONFIG.email}`,
    icon: FaEnvelope,
  },
];
