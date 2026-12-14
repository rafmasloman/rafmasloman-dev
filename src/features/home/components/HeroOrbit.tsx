"use client";

import { motion } from "motion/react";
import Image from "next/image";

import { cn } from "@/lib/utils";

import { HERO_CONTENT, heroCapabilities, type OrbitPosition } from "../data/hero";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

const positionClasses: Record<OrbitPosition, string> = {
  top: "sm:top-0 sm:left-1/2",
  right: "sm:top-[47%] sm:left-full",
  bottom: "sm:top-full sm:left-1/2",
  left: "sm:top-[47%] sm:left-0",
};

export function HeroOrbit({ className }: { className?: string }) {
  const { portrait } = HERO_CONTENT;

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.8, ease: EASE_OUT, delay: 0.2 }}
      className={cn(
        "relative w-fit [--orbit:17rem] sm:mx-19 sm:my-6 sm:[--orbit:22rem] lg:[--orbit:19rem] xl:[--orbit:25rem]",
        className,
      )}
    >
      <div className="relative size-(--orbit)">
        <motion.div
          aria-hidden="true"
          className="absolute inset-0"
          animate={{ rotate: 360 }}
          transition={{ duration: 90, ease: "linear", repeat: Infinity }}
        >
          <Image
            src="/images/profile/orbit-ring.png"
            alt=""
            fill
            sizes="(min-width: 80rem) 25rem, 22rem"
            className="select-none"
          />
        </motion.div>

        <div className="absolute top-1/2 left-1/2 aspect-[240/262.5] w-[calc(var(--orbit)*0.6)] -translate-x-1/2 -translate-y-1/2">
          <div
            aria-hidden="true"
            className="absolute right-0 bottom-0 h-[94.3%] w-[93.75%] rounded-3xl border border-primary-foreground"
          />
          <div className="absolute top-0 left-0 h-[94.3%] w-[93.75%] overflow-hidden rounded-3xl bg-[color-mix(in_oklab,var(--muted-foreground)_55%,var(--background))]">
            <div className="absolute inset-x-0 bottom-0 aspect-square">
              <Image
                src={portrait.src}
                alt={portrait.alt}
                fill
                preload
                sizes="(min-width: 80rem) 225px, 200px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </div>

      <ul className="mt-8 grid grid-cols-2 gap-3 sm:absolute sm:inset-0 sm:mt-0 sm:block">
        {heroCapabilities.map(({ label, icon: Icon, position, iconClassName }, index) => (
          <motion.li
            key={label}
            animate={{ y: [0, -6, 0] }}
            transition={{
              duration: 5 + index * 0.7,
              ease: "easeInOut",
              repeat: Infinity,
              delay: index * 0.4,
            }}
            className={cn(
              "flex items-center gap-3 rounded-full bg-secondary-soft px-3 py-2.5 text-sm leading-tight font-medium text-secondary-foreground sm:absolute sm:w-37.5 sm:-translate-x-1/2 sm:-translate-y-1/2",
              positionClasses[position],
            )}
          >
            <Icon aria-hidden="true" className={cn("size-5 shrink-0", iconClassName)} />
            {label}
          </motion.li>
        ))}
      </ul>
    </motion.div>
  );
}
