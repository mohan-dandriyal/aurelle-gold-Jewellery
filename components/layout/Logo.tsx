import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

interface LogoProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

/** Transparent Aurélle Jewels logo linking home. Source asset is 900×311. */
export default function Logo({ src, alt, className, priority = false }: LogoProps) {
  return (
    <Link href="/" aria-label="Aurélle Jewels — home" className={cn("inline-block shrink-0", className)}>
      <Image src={src} alt={alt} width={900} height={311} priority={priority} className="h-auto w-full" sizes="(min-width: 1024px) 245px, (min-width: 640px) 180px, 165px" />
    </Link>
  );
}
