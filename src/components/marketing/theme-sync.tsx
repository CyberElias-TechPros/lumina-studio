"use client";

import { useEffect } from "react";
import { readAccessible } from "@/lib/theme";

/**
 * Mirrors the inline THEME_SCRIPT in `src/app/layout.tsx` across client-side
 * navigation, without hydration FOUC: marketing pages default to Academy-blue
 * light unless the visitor explicitly chose `"dark"` in `cea-marketing-theme`,
 * and workspace pages restore `cea-theme` (falling back to
 * `cea-marketing-theme` before defaulting to dark).
 *
 * The high-contrast light theme takes precedence over both. It exists for
 * people who need higher contrast for semantic status accents. A route change
 * must never silently switch it off — that would be the failure that matters
 * most and looks like nothing.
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
    const accessible = readAccessible();

    root.classList.toggle("is-accessible", accessible);
    if (accessible) root.setAttribute("data-theme", "accessible");
    else root.removeAttribute("data-theme");

    if (!accessible) root.classList.toggle("dark", read("cea-marketing-theme") === "dark");

    return () => {
      const stillAccessible = readAccessible();
      root.classList.toggle("is-accessible", stillAccessible);
      if (stillAccessible) root.setAttribute("data-theme", "accessible");
      else root.removeAttribute("data-theme");

      if (!stillAccessible) {
        const workspacePref = read("cea-theme") ?? read("cea-marketing-theme");
        root.classList.toggle("dark", workspacePref === "dark");
      }
    };
  }, []);

  return null;
}
