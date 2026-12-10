"use client";

import { ArrowUp } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { FaWhatsapp } from "react-icons/fa";
import { useScrolled } from "@/hooks/useScrolled";
import { whatsappLink } from "@/lib/utils";

interface ScrollToTopProps {
  label: string;
  /** Optional floating WhatsApp shortcut shown alongside the back-to-top button. */
  whatsapp?: { number: string; text: string; label: string };
}

const FAB =
  "fixed bottom-5 z-40 grid h-12 w-12 place-items-center rounded-full border border-gold/60 bg-ink/90 text-gold-light backdrop-blur transition-colors hover:bg-gold hover:text-ink";

/**
 * Resets scroll on route change and reveals floating actions (back-to-top + WhatsApp)
 * once the visitor scrolls past the first screen, so they never cover hero controls.
 */
export default function ScrollToTop({ label, whatsapp }: ScrollToTopProps) {
  const pathname = usePathname();
  const visible = useScrolled(600);
  const firstRender = useRef(true);

  useEffect(() => {
    // Skip the initial load so deep links with #anchors keep their position.
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    if (!window.location.hash) window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  const anim = { initial: { opacity: 0, y: 16 }, animate: { opacity: 1, y: 0 }, exit: { opacity: 0, y: 16 }, transition: { duration: 0.35 } };

  return (
    <AnimatePresence>
      {visible && (
        <motion.button key="top" type="button" onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })} aria-label={label} className={`${FAB} right-5`} {...anim}>
          <ArrowUp className="h-5 w-5" aria-hidden="true" />
        </motion.button>
      )}
      {visible && whatsapp && (
        <motion.a
          key="wa"
          href={whatsappLink(whatsapp.number, whatsapp.text)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={whatsapp.label}
          className={`${FAB} left-5`}
          {...anim}
        >
          <FaWhatsapp className="h-5 w-5" aria-hidden="true" />
        </motion.a>
      )}
    </AnimatePresence>
  );
}
