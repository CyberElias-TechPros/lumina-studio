"use client";

import { useCallback, useEffect, useState } from "react";
import { Contrast, Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  applyTheme,
  nextTheme,
  readAccessible,
  themeLabel,
  themeName,
  type ThemeChoice,
} from "@/lib/theme";

function getInitialTheme(): ThemeChoice {
  if (typeof window === "undefined") return "dark";
  if (readAccessible()) return "accessible";
  // Dark-first workspace: only an explicit "light" opts out.
  return window.localStorage.getItem("cea-theme") !== "light" ? "dark" : "light";
}

export function ThemeToggle() {
  const [choice, setChoice] = useState<ThemeChoice>(getInitialTheme);

  useEffect(() => {
    applyTheme(choice, "workspace");
  }, [choice]);

  const advance = useCallback(() => setChoice((c) => nextTheme(c)), []);

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={advance}
      aria-label={`${themeLabel(choice)} (currently ${themeName(choice)})`}
      title={`Theme: ${themeName(choice)} — click for ${themeName(nextTheme(choice))}`}
    >
      {choice === "dark" ? (
        <Sun className="size-5" />
      ) : choice === "accessible" ? (
        <Contrast className="size-5" />
      ) : (
        <Moon className="size-5" />
      )}
    </Button>
  );
}
