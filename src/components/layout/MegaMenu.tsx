"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "motion/react";
import { ArrowRight } from "lucide-react";
import Container from "@/components/common/Container";
import type { NavLink } from "@/types/template.type";
import { cn, normalizePath } from "@/lib/utils";

interface MegaMenuProps {
  item: NavLink;
  id: string;
  pathname: string;
  onNavigate: () => void;
}

/** Full-width desktop mega menu. Uses image tiles when links carry images, otherwise an editorial list. */
export default function MegaMenu({ item, id, pathname, onNavigate }: MegaMenuProps) {
  const links = item.subLinks ?? [];
  const withImages = links.some((link) => link.image);

  return (
    <motion.div
      id={id}
      className="absolute inset-x-0 top-full border-y border-line/70 bg-ink/97 shadow-[0_30px_60px_-30px_var(--shadow-strong)] backdrop-blur-xl"
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.35 }}
    >
      <Container className="grid gap-8 py-8 lg:grid-cols-[1fr_280px]">
        {withImages ? (
          <ul className="grid grid-cols-3 gap-4 xl:grid-cols-6">
            {links.map((link) => {
              const active = normalizePath(pathname) === link.url;
              return (
                <li key={link.id}>
                  <Link href={link.url} onClick={onNavigate} className="group block" aria-current={active ? "page" : undefined}>
                    <div className="theme-dark relative aspect-[4/5] overflow-hidden rounded-md border border-line/70">
                      {link.image && (
                        <Image src={link.image} alt="" fill sizes="180px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
                      <span className="absolute inset-x-3 bottom-3 font-display text-xl text-ivory">{link.label}</span>
                    </div>
                    {link.description && <p className="mt-2 text-xs text-muted">{link.description}</p>}
                  </Link>
                </li>
              );
            })}
          </ul>
        ) : (
          <ul className="grid grid-cols-2 gap-x-10 gap-y-1 xl:grid-cols-3">
            {links.map((link) => {
              const active = normalizePath(pathname) === link.url;
              return (
                <li key={link.id}>
                  <Link
                    href={link.url}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn("group flex items-start justify-between gap-4 border-b border-line/40 py-3.5 transition-colors", active ? "text-gold" : "text-ivory hover:text-gold-light")}
                  >
                    <span>
                      <span className="block font-display text-[1.35rem] leading-tight">{link.label}</span>
                      {link.description && <span className="mt-1 block text-xs text-muted">{link.description}</span>}
                    </span>
                    <ArrowRight className="mt-1.5 h-4 w-4 shrink-0 text-gold-antique transition-transform duration-500 group-hover:translate-x-1" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>
        )}

        {item.featured && (
          <Link href={item.featured.url} onClick={onNavigate} className="theme-dark group relative hidden overflow-hidden rounded-md border border-line/70 lg:block">
            <Image src={item.featured.image} alt={item.featured.alt} fill sizes="280px" className="object-cover transition-transform duration-700 group-hover:scale-105" />
            <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/30 to-transparent" />
            <div className="absolute inset-x-5 bottom-5">
              <p className="eyebrow mb-2">Featured</p>
              <p className="font-display text-2xl text-ivory">{item.featured.title}</p>
              <p className="mt-1 text-sm text-muted">{item.featured.text}</p>
            </div>
          </Link>
        )}
      </Container>
    </motion.div>
  );
}
