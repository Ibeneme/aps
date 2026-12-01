export const THEME_STORAGE_KEY = "ariad-theme";
export type ThemePreference = "light" | "dark" | "system";

/**
 * Inline, render-blocking script placed in <head>. It resolves the stored
 * preference (or the OS preference) and sets `.dark` + `color-scheme` on
 * <html> before first paint, so there is never a flash of the wrong theme.
 */
export const themeInitScript = `(function(){try{var k=${JSON.stringify(
  THEME_STORAGE_KEY,
)};var s=localStorage.getItem(k);var p=(s==="light"||s==="dark")?s:"system";var d=p==="dark"||(p==="system"&&window.matchMedia("(prefers-color-scheme: dark)").matches);var r=document.documentElement;r.classList.toggle("dark",d);r.style.colorScheme=d?"dark":"light";r.dataset.theme=p;}catch(e){}})();`;
