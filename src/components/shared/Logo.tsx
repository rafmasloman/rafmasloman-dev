import Image from "next/image";
import Link from "next/link";

import { SITE_CONFIG } from "@/lib/constants";
import { cn } from "@/lib/utils";

const tones = {
  light: { mark: "/icons/rafdev-logo-primary.svg", text: "text-primary-foreground" },
  dark: { mark: "/icons/rafdev-logo-secondary.svg", text: "text-foreground" },
} as const;

interface LogoProps {
  /** `light` for primary-colored surfaces, `dark` for light surfaces. */
  tone?: keyof typeof tones;
  className?: string;
}

export function Logo({ tone = "light", className }: LogoProps) {
  const { mark, text } = tones[tone];

  return (
    <Link
      href="/"
      aria-label={`${SITE_CONFIG.name} — back to home`}
      className={cn("inline-flex items-center gap-3 rounded-md sm:gap-4", className)}
    >
      <Image src={mark} alt="" width={30} height={41} className="h-8 w-auto sm:h-10" />
      <span className={cn("text-xl leading-none font-bold sm:text-2xl", text)}>
        {SITE_CONFIG.name}
      </span>
    </Link>
  );
}
