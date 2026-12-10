import type { ElementType, ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ContainerProps {
  children: ReactNode;
  className?: string;
  as?: ElementType;
}

/** Centred content wrapper — max 1366px with responsive side gutters. */
export default function Container({ children, className, as: Tag = "div" }: ContainerProps) {
  return <Tag className={cn("mx-auto w-full max-w-site px-4 sm:px-6 lg:px-10", className)}>{children}</Tag>;
}
