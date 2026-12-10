"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

interface StaggerGroupProps {
  children: ReactNode;
  className?: string;
  stagger?: number;
  as?: "div" | "ul" | "ol";
}

interface StaggerItemProps {
  children: ReactNode;
  className?: string;
  as?: "div" | "li" | "article";
}

/** Container that reveals its <StaggerItem> children one after another. */
export function StaggerGroup({ children, className, stagger = 0.06, as = "div" }: StaggerGroupProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -5% 0px" }}
      variants={{ hidden: {}, show: { transition: { staggerChildren: stagger } } }}
    >
      {children}
    </Component>
  );
}

export function StaggerItem({ children, className, as = "div" }: StaggerItemProps) {
  const Component = motion[as];
  return (
    <Component
      className={className}
      variants={{ hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } }}
      transition={{ duration: 0.45 }}
    >
      {children}
    </Component>
  );
}
