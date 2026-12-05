export const THEME_STORAGE_KEY = "theme";

export const themeColors = {
  light: "#f4f1f1",
  dark: "#1b1d1f",
} as const;

export type ThemeChoice = keyof typeof themeColors;

/** Apply a theme immediately. Safe to call only in the browser. */
export function applyTheme(theme: ThemeChoice) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColors[theme]);
  document.dispatchEvent(new Event("cougarjobs-theme"));
}

/** Runs before paint so the saved theme does not flash the light palette. */
export const themeInitScript = `(function(){try{var t=localStorage.getItem(${JSON.stringify(THEME_STORAGE_KEY)});var d=t==="dark"||(t!=="light"&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark");var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute("content",d?${JSON.stringify(themeColors.dark)}:${JSON.stringify(themeColors.light)});}catch(e){}})();`;
