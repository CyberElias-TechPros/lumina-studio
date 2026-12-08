/**
 * Theme state shared by every theme control on the site.
 *
 * There are three choices, not two:
 *
 *   "light"       warm paper, the vivid brand accents — the default
 *   "dark"        obsidian, the same vivid accents (they already pass AA here)
 *   "accessible"  warm paper, accents darkened until every text role clears
 *                 WCAG 2.2 AA — see the `.is-accessible` block in styles.css
 *
 * "accessible" is a light theme, so it is modelled as one: `dark` stays a
 * boolean ("is the ground dark?") and accessibility rides alongside it as a
 * separate flag. Collapsing the three states into one string would have forced
 * every `classList.contains("dark")` check in the codebase to change, and would
 * have made "accessible + dark" an expressible — and meaningless — state.
 */

export type ThemeChoice = "light" | "dark" | "accessible";

const ACCESSIBLE_KEY = "cea-accessible";
const MARKETING_KEY = "cea-marketing-theme";
const WORKSPACE_KEY = "cea-theme";

/** Read the accessible preference, tolerating blocked storage. */
export function readAccessible(): boolean {
  if (typeof window === "undefined") return false;
  try {
    return window.localStorage.getItem(ACCESSIBLE_KEY) === "true";
  } catch {
    return false;
  }
}

/**
 * Apply a choice to <html>. The `dark` class and the `is-accessible` class are
 * independent: the dark palette is never combined with the accessible
 * overrides, because those overrides only make sense on paper.
 */
export function applyTheme(choice: ThemeChoice, scope: "marketing" | "workspace" = "marketing") {
  if (typeof document === "undefined") return;
  const root = document.documentElement;
  const accessible = choice === "accessible";
  const dark = choice === "dark";

  root.classList.toggle("dark", dark);
  root.classList.toggle("is-accessible", accessible);
  if (accessible) root.setAttribute("data-theme", "accessible");
  else root.removeAttribute("data-theme");

  try {
    window.localStorage.setItem(ACCESSIBLE_KEY, accessible ? "true" : "false");
    if (scope === "marketing") window.localStorage.setItem(MARKETING_KEY, dark ? "dark" : "light");
    else window.localStorage.setItem(WORKSPACE_KEY, dark ? "dark" : "light");
  } catch {
    /* private mode: the choice still applies for this session */
  }
}

/** Order the control cycles through. Light is the documented default. */
export const THEME_CYCLE: ThemeChoice[] = ["light", "dark", "accessible"];

export function nextTheme(current: ThemeChoice): ThemeChoice {
  const i = THEME_CYCLE.indexOf(current);
  return THEME_CYCLE[(i + 1) % THEME_CYCLE.length];
}

export function themeLabel(choice: ThemeChoice): string {
  switch (choice) {
    case "dark":
      return "Switch to the accessible high-contrast light theme";
    case "accessible":
      return "Switch to the standard light theme";
    default:
      return "Switch to the dark theme";
  }
}

export function themeName(choice: ThemeChoice): string {
  switch (choice) {
    case "dark":
      return "Dark";
    case "accessible":
      return "High contrast";
    default:
      return "Light";
  }
}
