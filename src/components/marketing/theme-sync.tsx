"use client";

import { useEffect } from "react";

/**
 * Mirrors the inline THEME_SCRIPT in `src/app/layout.tsx` without hydration FOUC:
 * marketing pages default to Warm Paper light unless the visitor explicitly chose
 * `"dark"` in `cea-marketing-theme`, and workspace pages restore `cea-theme`
 * (falling back to `cea-marketing-theme` before defaulting to dark).
 */
export function ThemeSync() {
  useEffect(() => {
    const read = (key: string) => {
      try {
        return localStorage.getItem(key);
      } catch {
        return null;
      }
    };
    const root = document.documentElement;
    root.classList.toggle("dark", read("cea-marketing-theme") === "dark");
    return () => {
      const workspacePref = read("cea-theme") ?? read("cea-marketing-theme");
      root.classList.toggle("dark", workspacePref === "dark");
    };
  }, []);

  return null;
}
