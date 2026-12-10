"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "motion/react";
import { ArrowUpRight, ChevronDown, Menu } from "lucide-react";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
} from "react";

import Container from "@/components/common/Container";
import Logo from "@/components/layout/Logo";
import MegaMenu from "@/components/layout/MegaMenu";
import MobileMenu from "@/components/layout/MobileMenu";

import type { HeaderData, NavLink } from "@/types/template.type";

import { cn, normalizePath } from "@/lib/utils";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useScrolled } from "@/hooks/useScrolled";

interface HeaderProps {
  data: HeaderData;
}

const easing = [0.22, 1, 0.36, 1] as const;

export default function Header({ data }: HeaderProps) {
  const pathname = usePathname();
  const current = normalizePath(pathname);

  const scrolled = useScrolled(40);
  const reduceMotion = useReducedMotion();

  /* Scroll progress line (smoothed) */
  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 28,
    mass: 0.3,
  });

  const [openMenu, setOpenMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);

  const closeTimer = useRef<number | null>(null);
  const triggerRefs = useRef<Record<string, HTMLButtonElement | null>>({});

  const clearCloseTimer = useCallback(() => {
    if (closeTimer.current !== null) {
      window.clearTimeout(closeTimer.current);
      closeTimer.current = null;
    }
  }, []);

  const closeMenus = useCallback(() => {
    clearCloseTimer();
    setOpenMenu(null);
  }, [clearCloseTimer]);

  const closeMobile = useCallback(() => {
    setMobileOpen(false);
  }, []);

  /* Close menus on route change */
  useEffect(() => {
    clearCloseTimer();
    setOpenMenu(null);
    setMobileOpen(false);
  }, [pathname, clearCloseTimer]);

  /* Clear a pending timer when the header unmounts */
  useEffect(() => clearCloseTimer, [clearCloseTimer]);

  useEscapeKey(openMenu !== null, () => {
    const id = openMenu;
    closeMenus();
    if (id) triggerRefs.current[id]?.focus();
  });

  const isActive = (item: NavLink) => {
    if (item.url && normalizePath(item.url) === current) return true;

    return (
      item.subLinks?.some((sub) => normalizePath(sub.url) === current) ??
      false
    );
  };

  const openWithHover = (id: string) => {
    clearCloseTimer();
    setOpenMenu(id);
  };

  const closeWithDelay = () => {
    clearCloseTimer();

    closeTimer.current = window.setTimeout(() => {
      setOpenMenu(null);
      closeTimer.current = null;
    }, 180);
  };

  const onItemBlur = (event: FocusEvent<HTMLLIElement>) => {
    if (
      !event.currentTarget.contains(event.relatedTarget as Node | null)
    ) {
      closeMenus();
    }
  };

  const onTriggerKey = (
    event: KeyboardEvent<HTMLButtonElement>,
    id: string
  ) => {
    if (event.key === "ArrowDown") {
      event.preventDefault();
      openWithHover(id);

      window.requestAnimationFrame(() => {
        document
          .getElementById(`menu-${id}`)
          ?.querySelector<HTMLAnchorElement>("a")
          ?.focus();
      });
    }
  };

  const navClass =
    "group relative flex h-full items-center justify-center " +
    "gap-1 px-2.5 text-[11px] font-semibold xl:gap-1.5 xl:px-3.5 xl:text-[12px] " +
    "uppercase tracking-[0.18em] whitespace-nowrap " +
    "transition-colors duration-300";

  /* Active marker: short gold bar with a small diamond above the header edge */
  const ActiveMarker = () => (
    <motion.span
      layoutId="header-active-indicator"
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: easing,
      }}
      className="pointer-events-none absolute inset-x-0 bottom-3
                 flex items-center justify-center gap-1.5"
    >
      <span className="h-px w-3 bg-gold" />
      <span className="size-[5px] rotate-45 bg-gold" />
      <span className="h-px w-3 bg-gold" />
    </motion.span>
  );

  const menuMidpoint = Math.ceil(data.navLinks.length / 2);

  const renderNavItem = (item: NavLink) => {
    const active = isActive(item);
    const open = openMenu === item.id;
    const menuId = `menu-${item.id}`;

    const hoverLine = (visible: boolean) => (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute bottom-3 left-1/2 h-px w-6",
          "-translate-x-1/2 origin-center bg-gold/70",
          "transition-transform duration-300",
          visible ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
        )}
      />
    );

    /* Normal navigation link */

    if (item.type === "link" && item.url) {
      return (
        <li
          key={item.id}
          className="h-full"
          onMouseEnter={closeMenus}
        >
          <Link
            href={item.url}
            aria-current={active ? "page" : undefined}
            onClick={closeMenus}
            className={cn(
              navClass,
              active ? "text-gold" : "text-ivory/85 hover:text-gold"
            )}
          >
            <span className="transition-transform duration-300 group-hover:-translate-y-px">
              {item.label}
            </span>

            {active ? <ActiveMarker /> : hoverLine(false)}
          </Link>
        </li>
      );
    }

    /* Dropdown and mega menu */

    return (
      <li
        key={item.id}
        className={cn(
          "flex h-full items-center",
          item.type === "dropdown" && "relative"
        )}
        onMouseEnter={() => openWithHover(item.id)}
        onMouseLeave={closeWithDelay}
        onBlur={onItemBlur}
      >
        <button
          ref={(el) => {
            triggerRefs.current[item.id] = el;
          }}
          type="button"
          aria-expanded={open}
          aria-controls={open ? menuId : undefined}
          onClick={(event) => {
            clearCloseTimer();
            // Pointer hover already opens the panel before a click reaches the button.
            setOpenMenu(event.detail === 0 && open ? null : item.id);
          }}
          onKeyDown={(event) => onTriggerKey(event, item.id)}
          className={cn(
            navClass,
            active || open ? "text-gold" : "text-ivory/85 hover:text-gold"
          )}
        >
          <span className="transition-transform duration-300 group-hover:-translate-y-px">
            {item.label}
          </span>

          <ChevronDown
            size={12}
            strokeWidth={1.6}
            className={cn(
              "transition-transform duration-300",
              open && "rotate-180"
            )}
            aria-hidden="true"
          />

          {active ? <ActiveMarker /> : hoverLine(open)}
        </button>

        <AnimatePresence>
          {/* Mega menu */}
          {open && item.type === "mega" && (
            <MegaMenu
              item={item}
              id={menuId}
              pathname={pathname}
              onNavigate={closeMenus}
            />
          )}

          {/* Standard dropdown */}
          {open && item.type === "dropdown" && (
            <motion.ul
              id={menuId}
              onMouseEnter={clearCloseTimer}
              initial={{ opacity: 0, y: reduceMotion ? 0 : 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: reduceMotion ? 0 : 8 }}
              transition={{
                duration: reduceMotion ? 0 : 0.3,
                ease: easing,
              }}
              className="absolute left-1/2 top-full z-10 w-[260px]
                         -translate-x-1/2 border border-line/60
                         border-t-2 border-t-gold bg-white p-2
                         shadow-[0_24px_60px_rgba(44,34,18,0.16)]"
            >
              {item.subLinks?.map((sub, subIndex) => {
                const subActive = normalizePath(sub.url) === current;

                return (
                  <motion.li
                    key={sub.id}
                    initial={{ opacity: 0, x: reduceMotion ? 0 : -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: reduceMotion ? 0 : 0.3,
                      delay: reduceMotion ? 0 : subIndex * 0.04,
                    }}
                  >
                    <Link
                      href={sub.url}
                      onClick={closeMenus}
                      aria-current={subActive ? "page" : undefined}
                      className={cn(
                        "group/sub flex items-center justify-between gap-3",
                        "border-b border-line/30 px-4 py-3 last:border-b-0",
                        "font-display text-lg transition-all duration-300",
                        subActive
                          ? "bg-gold/10 text-gold"
                          : "text-ivory/85 hover:bg-gold/5 hover:pl-5 hover:text-gold"
                      )}
                    >
                      <span className="flex items-center gap-3">
                        <span
                          className={cn(
                            "size-1.5 rotate-45 border border-gold",
                            "transition-transform duration-300",
                            "group-hover/sub:rotate-[225deg]",
                            subActive && "bg-gold"
                          )}
                        />
                        {sub.label}
                      </span>

                      <ArrowUpRight
                        size={14}
                        strokeWidth={1.4}
                        className="opacity-0 transition-all duration-300
                                   group-hover/sub:opacity-100"
                      />
                    </Link>
                  </motion.li>
                );
              })}
            </motion.ul>
          )}
        </AnimatePresence>
      </li>
    );
  };

  return (
    <>
      <header
        data-theme="light"
        onMouseEnter={clearCloseTimer}
        onMouseLeave={closeWithDelay}
        className={cn(
          "sticky top-0 z-50 border-b border-line/60 bg-white transition-shadow",
          scrolled && "shadow-[0_10px_40px_rgba(44,34,18,0.10)]",
        )}
      >
        <Container>
          <nav
            aria-label="Main navigation"
            className="grid h-[76px] grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-3 sm:gap-x-6 lg:h-[92px]"
          >
            <ul className="col-start-1 row-start-1 hidden h-full items-center justify-end lg:flex">
              {data.navLinks.slice(0, menuMidpoint).map(renderNavItem)}
            </ul>

            <div
              className="col-start-2 row-start-1 flex items-center justify-center"
              onMouseEnter={closeMenus}
            >
              <Logo
                src={data.logo}
                alt={data.logoAlt}
                priority
                className="w-[148px] sm:w-[172px] lg:w-[188px] xl:w-[220px]"
              />
            </div>

            <ul className="col-start-3 row-start-1 hidden h-full items-center justify-start lg:flex">
              {data.navLinks.slice(menuMidpoint).map(renderNavItem)}
            </ul>

            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label={data.mobileMenuLabel}
              aria-expanded={mobileOpen}
              aria-controls="mobile-menu"
              className="col-start-3 row-start-1 flex size-11 items-center
                         justify-center justify-self-end rounded-full border
                         border-gold/50 bg-white text-gold
                         transition-all duration-300 hover:bg-gold
                         hover:text-white lg:hidden"
            >
              <Menu size={22} strokeWidth={1.5} aria-hidden="true" />
            </button>
          </nav>
        </Container>

        {/* Scroll progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left
                     bg-gradient-to-r from-gold/40 via-gold to-gold/40"
        />
      </header>

      {/* ================= MOBILE NAVIGATION ================= */}

      <MobileMenu
        open={mobileOpen}
        onClose={closeMobile}
        data={data}
        pathname={pathname}
      />
    </>
  );
}