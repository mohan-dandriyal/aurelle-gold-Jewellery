/** Shared by the inline <head> script (layout.tsx) and ThemeToggle. */
export type Theme = "dark" | "light";

export const THEME_STORAGE_KEY = "aurelle-theme";
export const THEME_COLORS: Record<Theme, string> = { dark: "#0b1411", light: "#ffffff" };

export const DEFAULT_THEME: Theme = "light";

/**
 * Runs before first paint: applies the saved theme to <html> so there is no flash.
 * Light is the default; dark is used only when the visitor picked it.
 */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});if(t!=="light"&&t!=="dark")t="light";var d=document.documentElement;d.setAttribute("data-theme",t);var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",t==="light"?${JSON.stringify(THEME_COLORS.light)}:${JSON.stringify(THEME_COLORS.dark)});}catch(e){}})();`;
