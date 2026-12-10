"use client";

import { motion } from "motion/react";
import { cn } from "@/lib/utils";

interface RevealHeadingProps {
  text: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
  delay?: number;
  /** Animate on mount instead of when scrolled into view (used in heroes). */
  immediate?: boolean;
}

/** Heading whose words rise out of a mask, one after another. */
export default function RevealHeading({ text, as = "h2", className, delay = 0, immediate = false }: RevealHeadingProps) {
  const Tag = motion[as];
  const words = text.split(" ");
  const trigger = immediate ? { animate: "show" } : { whileInView: "show", viewport: { once: true, margin: "0px 0px -5% 0px" } };

  return (
    <Tag
      className={cn(className)}
      initial="hidden"
      {...trigger}
      variants={{ hidden: {}, show: { transition: { staggerChildren: 0.04, delayChildren: delay } } }}
      aria-label={text}
    >
      {words.map((word, i) => (
        <span key={`${word}-${i}`} aria-hidden="true" className="inline-block overflow-hidden pb-[0.12em] align-bottom">
          <motion.span
            className="inline-block"
            variants={{ hidden: { y: "110%" }, show: { y: "0%" } }}
            transition={{ duration: 0.5 }}
          >
            {word}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
