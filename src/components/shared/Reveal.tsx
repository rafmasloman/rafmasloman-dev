"use client";

import { motion, type HTMLMotionProps } from "motion/react";

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

interface RevealProps extends Omit<HTMLMotionProps<"div">, "initial" | "animate" | "whileInView"> {
  delay?: number;
  /** `mount` animates on load (above the fold); `inView` animates once when scrolled into view. */
  trigger?: "mount" | "inView";
}

export function Reveal({ delay = 0, trigger = "inView", transition, ...props }: RevealProps) {
  const visible = { opacity: 1, y: 0 };

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      {...(trigger === "mount"
        ? { animate: visible }
        : { whileInView: visible, viewport: { once: true, margin: "0px 0px -10% 0px" } })}
      transition={{ duration: 0.6, ease: EASE_OUT, delay, ...transition }}
      {...props}
    />
  );
}
