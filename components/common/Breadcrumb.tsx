import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbPath } from "@/types/template.type";
import { cn } from "@/lib/utils";

interface BreadcrumbProps {
  paths: BreadcrumbPath[];
  className?: string;
}

/** Accessible breadcrumb trail. The last item is the current page. */
export default function Breadcrumb({ paths, className }: BreadcrumbProps) {
  return (
    <nav aria-label="Breadcrumb" className={className}>
      <ol className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs uppercase tracking-[0.22em] text-muted">
        {paths.map((path, i) => {
          const last = i === paths.length - 1;
          return (
            <li key={`${path.label}-${i}`} className="flex items-center gap-2">
              {path.url && !last ? (
                <Link href={path.url} className="transition-colors hover:text-gold-light">
                  {path.label}
                </Link>
              ) : (
                <span className={cn(last && "text-gold")} aria-current={last ? "page" : undefined}>
                  {path.label}
                </span>
              )}
              {!last && <ChevronRight className="h-3 w-3 text-gold-antique" aria-hidden="true" />}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
