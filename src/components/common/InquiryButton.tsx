import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface InquiryButtonProps {
  text: string;
  url: string;
  variant?: "outline" | "solid";
  className?: string;
}

/** Primary call-to-action link styled as an outline or solid gold button. */
export default function InquiryButton({ text, url, variant = "outline", className }: InquiryButtonProps) {
  return (
    <Link href={url} className={cn(variant === "solid" ? "btn-solid" : "btn-gold", "group", className)}>
      {text}
      <ArrowRight className="h-4 w-4 transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
    </Link>
  );
}
