import type { IconType } from "react-icons";
import { CgCode, CgDatabase } from "react-icons/cg";
import { RiStackLine } from "react-icons/ri";
import { TbTargetArrow } from "react-icons/tb";

export type OrbitPosition = "top" | "right" | "bottom" | "left";

export interface HeroCapability {
  label: string;
  icon: IconType;
  position: OrbitPosition;
  iconClassName?: string;
}

export const HERO_CONTENT = {
  greeting: "Hi, I'm Rafly Ramdhani",
  headline: "Engineering Solutions",
  headlineHighlight: "Beyond Code.",
  introduction:
    "I'm a Software Engineer who bridges business needs and technology. I turn business requirements into practical software solutions — from understanding workflows and designing system architecture to choosing the right technology stack and infrastructure.",
  portrait: {
    src: "/images/profile/rafly-portrait.png",
    alt: "Portrait of Rafly Ramdhani Putra",
  },
} as const;

/** Listed in reading order; `position` places each badge on the orbit. */
export const heroCapabilities: HeroCapability[] = [
  { label: "System Design & Architecture", icon: RiStackLine, position: "top" },
  { label: "Business Understanding", icon: TbTargetArrow, position: "left" },
  { label: "End-to-End Engineering", icon: CgCode, position: "right", iconClassName: "size-3.5" },
  { label: "Technology & Infrastructure", icon: CgDatabase, position: "bottom" },
];
