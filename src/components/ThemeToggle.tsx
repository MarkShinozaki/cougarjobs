"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY, themeColors } from "@/lib/theme";

type Theme = "light" | "dark";

function currentTheme(): Theme {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
}

function paint(theme: Theme) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  document
    .querySelector('meta[name="theme-color"]')
    ?.setAttribute("content", themeColors[theme]);
}

/**
 * Sun/moon button. Defaults to the system preference until the user picks a
 * theme; the choice is then saved to localStorage. Icons swap with the `dark:`
 * variant, so server and client markup always match.
 */
export function ThemeToggle() {
  const buttonRef = useRef<HTMLButtonElement>(null);

  function syncPressed() {
    buttonRef.current?.setAttribute("aria-pressed", String(currentTheme() === "dark"));
  }

  useEffect(() => {
    syncPressed();

    // Follow the OS setting live while the user hasn't chosen a theme.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = (event: MediaQueryListEvent) => {
      if (localStorage.getItem(THEME_STORAGE_KEY)) return;
      paint(event.matches ? "dark" : "light");
      syncPressed();
    };
    media.addEventListener("change", onChange);
    return () => media.removeEventListener("change", onChange);
  }, []);

  function toggle() {
    const next: Theme = currentTheme() === "dark" ? "light" : "dark";
    paint(next);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable: the choice just won't persist */
    }
    syncPressed();
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      onClick={toggle}
      aria-label="Dark mode"
      title="Toggle light / dark"
      className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-border bg-surface-muted/90 text-ink-muted shadow-xs transition-colors hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-focus/50 focus-visible:ring-offset-2 focus-visible:ring-offset-page"
    >
      <Moon className="h-4 w-4 dark:hidden" aria-hidden />
      <Sun className="hidden h-4 w-4 dark:block" aria-hidden />
    </button>
  );
}
