import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const styles = readFileSync(resolve(root, "src/styles.css"), "utf8");
const themeLib = readFileSync(resolve(root, "src/lib/theme.ts"), "utf8");
const layout = readFileSync(resolve(root, "src/app/layout.tsx"), "utf8");
const sync = readFileSync(resolve(root, "src/components/marketing/theme-sync.tsx"), "utf8");

/* ------------------------------------------------------------------ *
 * The theme exists and is reachable
 * ------------------------------------------------------------------ */

test("the accessible theme overrides status accents and inherits Academy-blue role tokens", () => {
  // If this block disappears the theme silently degrades to the default
  // status palette, which is the failure mode the high-contrast option avoids.
  assert.match(styles, /\.is-accessible/, "must be addressable as a class");
  assert.match(styles, /\[data-theme="accessible"\]/, "must be addressable as an attribute");
  const start = styles.indexOf('[data-theme="accessible"] .marketing-shell');
  const end = styles.indexOf("@layer base", start);
  const block = styles.slice(start, end);

  for (const token of ["success", "warning", "error", "info"]) {
    assert.match(
      block,
      new RegExp(`--${token}:\\s*#[0-9a-f]{6}`),
      `--${token} must be overridden with a concrete accessible value`,
    );
  }
  for (const token of ["learning", "career", "services", "erp", "community"]) {
    assert.doesNotMatch(
      block,
      new RegExp(`--${token}:`),
      `--${token} should inherit the shared Academy-blue role token`,
    );
  }
});

test("the accessible theme keeps the light ground, not a dark one", () => {
  // It is a light theme. If someone pasted dark surfaces in, the
  // label-on-fill pairs would pass while every tint pair quietly inverted.
  const block = styles.slice(styles.indexOf(".is-accessible"));
  assert.doesNotMatch(
    block.slice(0, 2000),
    /--background:\s*oklch\(0\.1[0-9]/,
    "must not carry a dark background",
  );
});

/* ------------------------------------------------------------------ *
 * It is applied before paint
 * ------------------------------------------------------------------ */

test("the head script applies the accessible theme before first paint", () => {
  // Applying it in a React effect means a visitor who needs the readable
  // theme sees a flash of the one they cannot read — the exact harm avoided.
  assert.match(layout, /cea-accessible/, "the inline script must read the preference");
  assert.match(layout, /is-accessible/, "the inline script must apply the class");
  assert.match(
    layout,
    /!accessible &&[\s\S]{0,120}classList\.add\("dark"\)/,
    "accessible must suppress dark rather than stack with it",
  );
});

test("route changes never switch the accessible theme off", () => {
  // ThemeSync re-derives the theme on navigation. A naive port of the old
  // logic would drop the class and leave the visitor on the default status palette.
  assert.match(sync, /readAccessible/, "must re-read the preference");
  assert.match(sync, /is-accessible/, "must restore the class");
});

/* ------------------------------------------------------------------ *
 * Three states, not two
 * ------------------------------------------------------------------ */

test("the theme model has three states and a defined cycle", () => {
  assert.match(themeLib, /"light" \| "dark" \| "accessible"/, "three choices");
  assert.match(themeLib, /THEME_CYCLE/, "an explicit cycle order");
  // The three states interact in one specific way: accessible is a LIGHT
  // theme, so it must never be combined with the dark palette.
  assert.match(themeLib, /make sense on paper/, "documents that accessible is light-only");
});

test("every toggle announces the current state, not just the next", () => {
  // With two states "switch to X" is unambiguous. With three it is not: the
  // label has to say which theme is on now, or a screen-reader user cycling
  // through cannot tell where they are.
  for (const file of [
    "src/components/marketing/site-header.tsx",
    "src/components/app/theme-toggle.tsx",
  ]) {
    const src = readFileSync(resolve(root, file), "utf8");
    assert.match(
      src,
      /currently \$\{themeName\(choice\)\}/,
      `${file} must announce the current theme`,
    );
    assert.match(src, /aria-label=/, `${file} must label the control`);
  }
});

/* ------------------------------------------------------------------ *
 * The gate stays honest
 * ------------------------------------------------------------------ */

test("the contrast gate is scoped to the theme that promises AA", () => {
  const audit = readFileSync(resolve(root, "scripts/audit-contrast.mjs"), "utf8");
  assert.match(audit, /DEFAULT_THEMES_ARE_A_KNOWN_FAILURE/, "the debt must be named in code");
  // Anchor on the gate definition, not the first "r.theme" in the file (there
  // is an unrelated one in the reporting loop).
  const gate = audit.slice(audit.indexOf("const gated ="));
  const gateExpr = gate.slice(0, gate.indexOf(");") + 2);
  assert.ok(gateExpr.includes("accessible"), "the gate must cover the accessible theme");
  assert.ok(gateExpr.includes("dark"), "the gate must cover the dark theme");
});
