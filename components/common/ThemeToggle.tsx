"use client";

import { Moon, Sun } from "lucide-react";
import { useSyncExternalStore } from "react";
import type { ThemeToggleLabels } from "@/types/template.type";
import { DEFAULT_THEME, THEME_COLORS, THEME_STORAGE_KEY, type Theme } from "@/lib/theme";
import { cn } from "@/lib/utils";

interface ThemeToggleProps {
  labels: ThemeToggleLabels;
  className?: string;
}

function readTheme(): Theme {
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function subscribe(onChange: () => void) {
  const observer = new MutationObserver(onChange);
  observer.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
  return () => observer.disconnect();
}

function applyTheme(theme: Theme) {
  document.documentElement.setAttribute("data-theme", theme);
  document.querySelector('meta[name="theme-color"]')?.setAttribute("content", THEME_COLORS[theme]);
  try {
    localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Storage can be unavailable (private mode); the theme still applies for this visit.
  }
}

/**
 * Light / dark switch. The icon is chosen in CSS from <html data-theme>, so it is
 * right before hydration; the label follows once React reads the attribute.
 */
export default function ThemeToggle({ labels, className }: ThemeToggleProps) {
  const theme = useSyncExternalStore(subscribe, readTheme, () => DEFAULT_THEME);
  const next: Theme = theme === "light" ? "dark" : "light";
  const label = next === "light" ? labels.toLight : labels.toDark;

  return (
    <button
      type="button"
      onClick={() => applyTheme(next)}
      aria-label={label}
      title={label}
      className={cn("grid h-11 w-11 place-items-center rounded-full text-ivory transition-colors hover:text-gold-light", className)}
    >
      <Moon className="theme-icon-moon h-5 w-5" aria-hidden="true" />
      <Sun className="theme-icon-sun h-5 w-5" aria-hidden="true" />
    </button>
  );
}
