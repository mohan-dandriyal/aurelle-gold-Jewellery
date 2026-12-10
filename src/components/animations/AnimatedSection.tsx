"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface AnimatedSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel distance in px. */
  y?: number;
  as?: "div" | "section" | "article" | "li";
}

/** Fades and lifts its children into view once, when scrolled into the viewport. */
export default function AnimatedSection({ children, className, delay = 0, y = 28, as = "div" }: AnimatedSectionProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      transition={{ duration: 0.5, delay }}
    >
      {children}
    </Component>
  );
}
