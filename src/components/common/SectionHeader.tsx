import RevealHeading from "@/components/animations/RevealHeading";
import AnimatedSection from "@/components/animations/AnimatedSection";
import { cn } from "@/lib/utils";

interface SectionHeaderProps {
  subtitle?: string;
  title: string;
  description?: string;
  align?: "center" | "left";
  className?: string;
  as?: "h1" | "h2";
}

/** Eyebrow + animated display heading + optional short description. */
export default function SectionHeader({ subtitle, title, description, align = "center", className, as = "h2" }: SectionHeaderProps) {
  const centered = align === "center";
  return (
    <div className={cn("mb-10 md:mb-14", centered ? "mx-auto max-w-2xl text-center" : "max-w-xl", className)}>
      {subtitle && (
        <AnimatedSection y={12} className={cn("mb-4 flex items-center gap-4", centered && "justify-center")}>
          <span className={cn("h-px w-10 bg-gold-antique/70", !centered && "hidden")} aria-hidden="true" />
          <p className="eyebrow">{subtitle}</p>
          <span className="h-px w-10 bg-gold-antique/70" aria-hidden="true" />
        </AnimatedSection>
      )}
      <RevealHeading as={as} text={title} className="text-4xl text-ivory sm:text-5xl lg:text-[3.4rem]" />
      {description && (
        <AnimatedSection delay={0.15} y={16}>
          <p className="mt-5 text-base text-muted md:text-lg">{description}</p>
        </AnimatedSection>
      )}
    </div>
  );
}
