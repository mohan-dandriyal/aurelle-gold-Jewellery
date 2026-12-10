"use client";

import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ChevronDown, X } from "lucide-react";
import { useState } from "react";
import Logo from "@/components/layout/Logo";
import type { HeaderData } from "@/types/template.type";
import { cn, normalizePath } from "@/lib/utils";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useLockBodyScroll } from "@/hooks/useLockBodyScroll";

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  data: HeaderData;
  pathname: string;
}

/** Slide-in mobile navigation with accordion sub-menus. */
export default function MobileMenu({ open, onClose, data, pathname }: MobileMenuProps) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const current = normalizePath(pathname);
  useLockBodyScroll(open);
  useEscapeKey(open, onClose);

  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm light:bg-black/35 lg:hidden"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            aria-hidden="true"
          />
          <motion.div
            id="mobile-menu"
            role="dialog"
            aria-modal="true"
            aria-label="Main menu"
            className="fixed inset-y-0 right-0 z-[70] flex w-full max-w-sm flex-col border-l border-line bg-ink-2 lg:hidden"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ duration: 0.5 }}
          >
            <div className="flex items-center justify-between border-b border-line/60 px-5 py-4">
              <Logo src={data.logo} alt={data.logoAlt} className="w-36" />
              <button type="button" onClick={onClose} aria-label="Close menu" className="grid h-11 w-11 place-items-center rounded-full border border-line text-gold-light">
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-5 py-4">
              <ul>
                {data.navLinks.map((item) => {
                  const hasChildren = !!item.subLinks?.length;
                  const childActive = item.subLinks?.some((s) => s.url === current);
                  const isOpen = expanded === item.id;
                  if (!hasChildren && item.url) {
                    const active = current === item.url;
                    return (
                      <li key={item.id} className="border-b border-line/40">
                        <Link href={item.url} onClick={onClose} aria-current={active ? "page" : undefined} className={cn("block py-4 font-display text-2xl", active ? "text-gold" : "text-ivory")}>
                          {item.label}
                        </Link>
                      </li>
                    );
                  }
                  return (
                    <li key={item.id} className="border-b border-line/40">
                      <button
                        type="button"
                        className={cn("flex w-full items-center justify-between py-4 text-left font-display text-2xl", childActive ? "text-gold" : "text-ivory")}
                        aria-expanded={isOpen}
                        aria-controls={`m-${item.id}`}
                        onClick={() => setExpanded(isOpen ? null : item.id)}
                      >
                        {item.label}
                        <ChevronDown className={cn("h-5 w-5 text-gold transition-transform duration-300", isOpen && "rotate-180")} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {isOpen && (
                          <motion.ul
                            id={`m-${item.id}`}
                            className="overflow-hidden"
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.35 }}
                          >
                            {item.subLinks?.map((sub) => {
                              const active = current === sub.url;
                              return (
                                <li key={sub.id}>
                                  <Link
                                    href={sub.url}
                                    onClick={onClose}
                                    aria-current={active ? "page" : undefined}
                                    className={cn("block py-2.5 pl-4 text-sm tracking-wide", active ? "text-gold" : "text-muted hover:text-ivory")}
                                  >
                                    {sub.label}
                                  </Link>
                                </li>
                              );
                            })}
                            <li className="h-3" aria-hidden="true" />
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="border-t border-line/60 p-5">
              <Link href={data.enquireButton.url} onClick={onClose} className="btn-solid w-full">
                {data.enquireButton.text}
              </Link>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
