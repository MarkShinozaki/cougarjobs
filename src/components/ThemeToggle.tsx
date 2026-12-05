"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { applyTheme, THEME_STORAGE_KEY, type ThemeChoice } from "@/lib/theme";

function currentTheme(): ThemeChoice {
  return document.documentElement.classList.contains("dark") ? "dark" : "light";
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
      applyTheme(event.matches ? "dark" : "light");
      syncPressed();
    };
    media.addEventListener("change", onChange);
    document.addEventListener("cougarjobs-theme", syncPressed);
    return () => {
      media.removeEventListener("change", onChange);
      document.removeEventListener("cougarjobs-theme", syncPressed);
    };
  }, []);

  function toggle() {
    const next: ThemeChoice = currentTheme() === "dark" ? "light" : "dark";
    applyTheme(next);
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
