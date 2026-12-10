import { cn } from "@/lib/utils";

interface OrnamentProps {
  className?: string;
  variant?: "diamond" | "lotus";
}

/** Fine gold divider with a central diamond or lotus — inspired by the brand reference. */
export default function Ornament({ className, variant = "diamond" }: OrnamentProps) {
  return (
    <div className={cn("flex items-center gap-3 text-gold", className)} aria-hidden="true">
      <span className="h-px w-12 bg-gradient-to-r from-transparent to-gold-antique sm:w-20" />
      {variant === "diamond" ? (
        <svg width="22" height="18" viewBox="0 0 22 18" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M1 6.5 5.5 1h11L21 6.5 11 17 1 6.5Z" />
          <path d="M1 6.5h20M5.5 1 11 17l5.5-16M8 6.5 11 1l3 5.5" />
        </svg>
      ) : (
        <svg width="28" height="18" viewBox="0 0 28 18" fill="none" stroke="currentColor" strokeWidth="1">
          <path d="M14 1c3 4 3 10 0 16-3-6-3-12 0-16Z" />
          <path d="M14 17C10 15 6 11 5 5c4 1 7 5 9 12ZM14 17c4-2 8-6 9-12-4 1-7 5-9 12Z" />
          <path d="M14 17C9 17 4 15 1 11c4-1 9 1 13 6ZM14 17c5 0 10-2 13-6-4-1-9 1-13 6Z" />
        </svg>
      )}
      <span className="h-px w-12 bg-gradient-to-l from-transparent to-gold-antique sm:w-20" />
    </div>
  );
}
