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
import {
  ArrowUpRight,
  ChevronDown,
  Gem,
  Menu,
} from "lucide-react";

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
import ThemeToggle from "@/components/common/ThemeToggle";

import type {
  HeaderData,
  NavLink,
  ThemeToggleLabels,
} from "@/types/template.type";

import { cn, normalizePath } from "@/lib/utils";
import { useEscapeKey } from "@/hooks/useEscapeKey";
import { useScrolled } from "@/hooks/useScrolled";

interface HeaderProps {
  data: HeaderData;
  themeLabels: ThemeToggleLabels;
}

const easing = [0.22, 1, 0.36, 1] as const;

export default function Header({
  data,
  themeLabels,
}: HeaderProps) {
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

  const triggerRefs = useRef<
    Record<string, HTMLButtonElement | null>
  >({});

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

  /* Close menus on route change (an effect, not setState during render) */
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

    if (id) {
      triggerRefs.current[id]?.focus();
    }
  });

  const isActive = (item: NavLink) => {
    if (item.url && normalizePath(item.url) === current) {
      return true;
    }

    return (
      item.subLinks?.some(
        (sub) => normalizePath(sub.url) === current
      ) ?? false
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
      !event.currentTarget.contains(
        event.relatedTarget as Node | null
      )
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
    "gap-1.5 px-3 xl:px-5 text-[12px] font-medium " +
    "uppercase tracking-[0.15em] whitespace-nowrap " +
    "transition-colors duration-300";

  /* Active marker: gold line with a small diamond under it */
  const ActiveMarker = () => (
    <motion.span
      layoutId="header-active-indicator"
      transition={{
        duration: reduceMotion ? 0 : 0.45,
        ease: easing,
      }}
      className="pointer-events-none absolute inset-x-3 bottom-0
                 flex flex-col items-center"
    >
      <span className="h-[2px] w-full bg-gold" />
      <span
        className="absolute -bottom-[3px] size-[6px] rotate-45
                   bg-gold"
      />
    </motion.span>
  );

  return (
    <>
      <motion.header
        initial={reduceMotion ? false : { y: -30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: easing }}
        onMouseEnter={clearCloseTimer}
        onMouseLeave={closeWithDelay}
        className={cn(
          "fixed inset-x-0 top-0 z-50",
          "border-b border-line/60 bg-ink/95",
          "backdrop-blur-xl transition-shadow duration-500",
          scrolled && "shadow-[0_10px_40px_rgba(0,0,0,0.22)]"
        )}
      >
        {/* Decorative top line with a travelling shimmer */}
        <div
          aria-hidden="true"
          className="relative h-px w-full overflow-hidden
                     bg-gradient-to-r from-transparent via-gold/60
                     to-transparent"
        >
          {!reduceMotion && (
            <motion.span
              className="absolute inset-y-0 w-1/4 bg-gradient-to-r
                         from-transparent via-white to-transparent
                         opacity-80"
              initial={{ left: "-25%" }}
              animate={{ left: "100%" }}
              transition={{
                duration: 3.6,
                ease: "easeInOut",
                repeat: Infinity,
                repeatDelay: 2.4,
              }}
            />
          )}
        </div>

        {/* ================= TOP HEADER ================= */}

        <Container>
          <div
            className={cn(
              "relative grid grid-cols-[1fr_auto] items-center",
              "gap-4 lg:grid-cols-[1fr_auto_1fr]",
              "transition-[height] duration-500",
              scrolled
                ? "h-[68px] lg:h-[78px]"
                : "h-[80px] lg:h-[108px]"
            )}
          >
            {/* Left Branding */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: easing }}
              className="group/brand hidden items-center gap-3
                         lg:flex"
            >
              <div
                className="relative flex size-12 shrink-0
                           items-center justify-center rounded-full
                           border border-gold/30 text-gold
                           transition-colors duration-500
                           group-hover/brand:border-gold/70"
              >
                {/* Slowly rotating dashed ring */}
                {!reduceMotion && (
                  <motion.span
                    aria-hidden="true"
                    className="absolute -inset-1 rounded-full border
                               border-dashed border-gold/40"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 22,
                      ease: "linear",
                      repeat: Infinity,
                    }}
                  />
                )}

                <motion.span
                  whileHover={{ scale: 1.15, rotate: 12 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative flex"
                >
                  <Gem size={20} strokeWidth={1.2} />
                </motion.span>
              </div>

              <div>
                <p
                  className="text-[10px] font-medium uppercase
                             tracking-[0.24em] text-gold"
                >
                  Timeless Elegance
                </p>

                <p className="mt-1 text-xs text-ivory/60">
                  Fine Jewellery Collection
                </p>
              </div>
            </motion.div>

            {/* Center Logo */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.15, ease: easing }}
              className="relative flex items-center lg:justify-center"
            >
              <Logo
                src={data.logo}
                alt={data.logoAlt}
                priority
                className={cn(
                  "object-contain transition-all duration-500",
                  scrolled
                    ? "w-[145px] sm:w-[160px] lg:w-[200px]"
                    : "w-[165px] sm:w-[180px] lg:w-[245px]"
                )}
              />
            </motion.div>

            {/* Right Actions */}

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7, delay: 0.25, ease: easing }}
              className="flex items-center justify-end gap-3 lg:gap-4"
            >
              <div
                className="flex size-10 items-center justify-center
                           rounded-full border border-line/70
                           transition-all duration-300
                           hover:scale-105 hover:border-gold/60"
              >
                <ThemeToggle labels={themeLabels} />
              </div>

              <span
                aria-hidden="true"
                className="hidden h-8 w-px bg-line lg:block"
              />

              {/* Enquiry Button */}

              <Link
                href={data.enquireButton.url}
                onClick={closeMenus}
                className="group relative hidden items-center
                           justify-center gap-3 overflow-hidden
                           border border-gold/60 px-5 py-3
                           text-[11px] font-medium uppercase
                           tracking-[0.13em] text-gold
                           transition-colors duration-500
                           hover:text-ink sm:inline-flex"
              >
                <span
                  aria-hidden="true"
                  className="absolute inset-0 origin-left
                             scale-x-0 bg-gold transition-transform
                             duration-500 group-hover:scale-x-100"
                />

                {/* Shine sweep */}
                <span
                  aria-hidden="true"
                  className="absolute inset-y-0 -left-1/3 w-1/3
                             -skew-x-12 bg-white/40 opacity-0
                             transition-all duration-700
                             group-hover:left-full
                             group-hover:opacity-100"
                />

                <span className="relative z-10">
                  {data.enquireButton.text}
                </span>

                <ArrowUpRight
                  size={15}
                  strokeWidth={1.5}
                  className="relative z-10 transition-transform
                             duration-300 group-hover:-translate-y-0.5
                             group-hover:translate-x-0.5"
                />
              </Link>

              {/* Mobile Menu Button */}

              <motion.button
                type="button"
                whileTap={{ scale: 0.92 }}
                onClick={() => setMobileOpen(true)}
                aria-label={data.mobileMenuLabel}
                aria-expanded={mobileOpen}
                aria-controls="mobile-menu"
                className="flex size-11 items-center justify-center
                           rounded-full border border-gold/40
                           text-gold transition-colors
                           hover:bg-gold hover:text-ink lg:hidden"
              >
                <Menu size={23} strokeWidth={1.5} />
              </motion.button>
            </motion.div>
          </div>
        </Container>

        {/* ================= ORNAMENT DIVIDER ================= */}

        <div
          aria-hidden="true"
          className="relative hidden items-center lg:flex"
        >
          <motion.span
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: easing }}
            className="h-px flex-1 origin-right bg-gradient-to-r
                       from-transparent to-gold/50"
          />

          <span className="mx-3 flex items-center gap-2">
            <span className="size-1 rotate-45 bg-gold/60" />

            <motion.span
              animate={
                reduceMotion
                  ? undefined
                  : { scale: [1, 1.35, 1], rotate: 45 }
              }
              transition={{
                duration: 2.8,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="size-2 rotate-45 border border-gold bg-ink"
            />

            <span className="size-1 rotate-45 bg-gold/60" />
          </span>

          <motion.span
            initial={reduceMotion ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1, delay: 0.4, ease: easing }}
            className="h-px flex-1 origin-left bg-gradient-to-l
                       from-transparent to-gold/50"
          />
        </div>

        {/* ================= DESKTOP NAVIGATION ================= */}

        <div className="hidden lg:block">
          <Container>
            <nav
              aria-label="Main navigation"
              className={cn(
                "transition-[height] duration-500",
                scrolled ? "h-[48px]" : "h-[58px]"
              )}
            >
              <ul className="flex h-full items-center justify-center">
                {data.navLinks.map((item, index) => {
                  const active = isActive(item);
                  const open = openMenu === item.id;
                  const menuId = `menu-${item.id}`;

                  const entrance = {
                    initial: reduceMotion
                      ? false
                      : { opacity: 0, y: -10 },
                    animate: { opacity: 1, y: 0 },
                    transition: {
                      duration: 0.5,
                      delay: 0.45 + index * 0.06,
                      ease: easing,
                    },
                  } as const;

                  /* Normal Navigation Link */

                  if (item.type === "link" && item.url) {
                    return (
                      <motion.li
                        key={item.id}
                        {...entrance}
                        className="h-full"
                        onMouseEnter={closeMenus}
                      >
                        <Link
                          href={item.url}
                          aria-current={active ? "page" : undefined}
                          onClick={closeMenus}
                          className={cn(
                            navClass,
                            active
                              ? "text-gold"
                              : "text-ivory/85 hover:text-gold"
                          )}
                        >
                          <span
                            className="transition-transform duration-300
                                       group-hover:-translate-y-px"
                          >
                            {item.label}
                          </span>

                          {active && <ActiveMarker />}

                          {!active && (
                            <span
                              className="absolute inset-x-3 bottom-0
                                         h-px origin-center scale-x-0
                                         bg-gold/70 transition-transform
                                         duration-300
                                         group-hover:scale-x-100"
                            />
                          )}
                        </Link>
                      </motion.li>
                    );
                  }

                  /* Dropdown and Mega Menu */

                  return (
                    <motion.li
                      key={item.id}
                      {...entrance}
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
                        onClick={() => {
                          clearCloseTimer();
                          setOpenMenu(open ? null : item.id);
                        }}
                        onKeyDown={(event) =>
                          onTriggerKey(event, item.id)
                        }
                        className={cn(
                          navClass,
                          active || open
                            ? "text-gold"
                            : "text-ivory/85 hover:text-gold"
                        )}
                      >
                        <span
                          className="transition-transform duration-300
                                     group-hover:-translate-y-px"
                        >
                          {item.label}
                        </span>

                        <ChevronDown
                          size={13}
                          strokeWidth={1.5}
                          className={cn(
                            "transition-transform duration-300",
                            open && "rotate-180"
                          )}
                          aria-hidden="true"
                        />

                        {active && <ActiveMarker />}

                        {!active && (
                          <span
                            className={cn(
                              "absolute inset-x-3 bottom-0 h-px",
                              "origin-center bg-gold/70",
                              "transition-transform duration-300",
                              open
                                ? "scale-x-100"
                                : "scale-x-0 group-hover:scale-x-100"
                            )}
                          />
                        )}
                      </button>

                      <AnimatePresence>
                        {/* Mega Menu */}

                        {open && item.type === "mega" && (
                          <MegaMenu
                            item={item}
                            id={menuId}
                            pathname={pathname}
                            onNavigate={closeMenus}
                          />
                        )}

                        {/* Standard Dropdown */}

                        {open && item.type === "dropdown" && (
                          <motion.ul
                            id={menuId}
                            onMouseEnter={clearCloseTimer}
                            initial={{
                              opacity: 0,
                              y: reduceMotion ? 0 : 12,
                            }}
                            animate={{
                              opacity: 1,
                              y: 0,
                            }}
                            exit={{
                              opacity: 0,
                              y: reduceMotion ? 0 : 8,
                            }}
                            transition={{
                              duration: reduceMotion ? 0 : 0.3,
                              ease: easing,
                            }}
                            className="absolute left-1/2 top-full
                                       w-[260px] -translate-x-1/2
                                       border border-line/70
                                       border-t-gold/80 bg-ink
                                       p-3 shadow-2xl"
                          >
                            {item.subLinks?.map((sub, subIndex) => {
                              const subActive =
                                normalizePath(sub.url) === current;

                              return (
                                <motion.li
                                  key={sub.id}
                                  initial={{
                                    opacity: 0,
                                    x: reduceMotion ? 0 : -8,
                                  }}
                                  animate={{
                                    opacity: 1,
                                    x: 0,
                                  }}
                                  transition={{
                                    duration: reduceMotion ? 0 : 0.3,
                                    delay: reduceMotion
                                      ? 0
                                      : subIndex * 0.04,
                                  }}
                                >
                                  <Link
                                    href={sub.url}
                                    onClick={closeMenus}
                                    aria-current={
                                      subActive ? "page" : undefined
                                    }
                                    className={cn(
                                      "group/sub flex items-center",
                                      "justify-between gap-3",
                                      "border-b border-line/30",
                                      "px-4 py-3 last:border-b-0",
                                      "font-display text-lg",
                                      "transition-all duration-300",
                                      subActive
                                        ? "bg-gold/10 text-gold"
                                        : "text-ivory/85 hover:bg-gold/5 hover:pl-5 hover:text-gold"
                                    )}
                                  >
                                    <span className="flex items-center gap-3">
                                      <span
                                        className={cn(
                                          "size-1.5 rotate-45",
                                          "border border-gold",
                                          "transition-transform duration-300",
                                          "group-hover/sub:rotate-[225deg]",
                                          subActive && "bg-gold"
                                        )}
                                      />

                                      {sub.label}
                                    </span>

                                    <ArrowUpRight
                                      size={14}
                                      strokeWidth={1.3}
                                      className="opacity-0
                                                 transition-all duration-300
                                                 group-hover/sub:opacity-100"
                                    />
                                  </Link>
                                </motion.li>
                              );
                            })}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </motion.li>
                  );
                })}
              </ul>
            </nav>
          </Container>
        </div>

        {/* Scroll progress line */}
        <motion.div
          aria-hidden="true"
          style={{ scaleX: progress }}
          className="absolute inset-x-0 bottom-0 h-[2px] origin-left
                     bg-gradient-to-r from-gold/40 via-gold to-gold/40"
        />
      </motion.header>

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