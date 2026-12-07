/**
 * Design-token audit — the guardrails for the UI review sweep.
 *
 * Each check here encodes a defect that was measured, fixed and could quietly
 * come back. A comment in a component ("remember the assistant sits above
 * WhatsApp") is not a guard; a failing build is.
 *
 *   ERRORS (fail CI under --strict)
 *     · a text-[Npx] under 12px — below the legible floor for this UI
 *     · a raw brand hex in a className instead of its token utility
 *     · `focus:outline-none` (or `outline-none` with no focus ring) — kills the
 *       keyboard indicator
 *     · a bare `focus:ring-*` — draws on mouse click and not reliably on focus
 *
 *   WARNINGS
 *     · a `focus-visible:ring-1` — a 1px indicator is below the 2px the rest of
 *       the system uses
 *
 * Runs statically: no server, no network, no build.
 *
 * Usage: node scripts/audit-design-tokens.mjs [--strict] [--verbose]
 */

import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const strict = process.argv.includes("--strict");
const verbose = process.argv.includes("--verbose");
const SRC = join(root, "src");

/**
 * The one brand colour that must never be a literal: it is a token, it has an
 * accessible-on-paper sibling, and it appears in 80+ places. Anything else that
 * is genuinely one-off (the WhatsApp green, print styles) is intentionally not
 * listed — a blunt "no hex ever" rule would be ignored within a week.
 */
const BANNED_HEX = [
  {
    hex: "#d6fe52",
    replacement: "frontier-lime",
    why: "the brand lime has an oklch token; as text it is 1.03:1 on warm paper",
  },
];

const errors = [];
const warnings = [];
let scanned = 0;

function walk(dir) {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const full = join(dir, entry.name);
    if (entry.isDirectory()) walk(full);
    else if (/\.(tsx|ts)$/.test(entry.name)) check(full);
  }
}

function check(file) {
  const rel = relative(root, file);
  const lines = readFileSync(file, "utf8").split("\n");
  scanned += 1;

  lines.forEach((line, i) => {
    const at = `${rel}:${i + 1}`;
    // Doc comments legitimately describe the defects; only flag real code.
    const isComment = /^\s*(\*|\/\/|\/\*)/.test(line);

    for (const m of line.matchAll(/text-\[(\d+(?:\.\d+)?)px\]/g)) {
      if (Number(m[1]) < 12) {
        errors.push(`${at}  text-[${m[1]}px] is under the 12px floor — use a token utility`);
      }
    }

    if (!isComment) {
      for (const { hex, replacement, why } of BANNED_HEX) {
        if (line.includes(hex)) {
          errors.push(`${at}  raw ${hex} in source — use \`${replacement}\` (${why})`);
        }
      }
    }

    if (line.includes("focus:outline-none")) {
      errors.push(`${at}  \`focus:outline-none\` — use \`focus-visible:outline-none\``);
    }

    // A bare `focus:ring-*` fires on click and misses programmatic focus.
    for (const m of line.matchAll(/(?<!-)\bfocus:ring-\S+/g)) {
      errors.push(`${at}  bare \`${m[0]}\` — use \`focus-visible:\``);
    }

    if (/outline-none/.test(line) && !/ring-/.test(line)) {
      errors.push(`${at}  \`outline-none\` with no focus ring on the same line`);
    }

    if (/focus-visible:ring-1\b/.test(line)) {
      warnings.push(`${at}  1px focus ring — the system uses 2px for visibility`);
    }
  });
}

walk(SRC);

const label = (s) => (s.length === 1 ? "" : "s");
console.log(`Design-token audit — ${scanned} files under src/`);
console.log(`  sub-12px type, raw brand hex, broken focus indicators`);

if (warnings.length) {
  console.log(`\n  ${warnings.length} warning${label(warnings)}`);
  if (verbose || !strict)
    warnings.slice(0, verbose ? warnings.length : 10).forEach((w) => console.log(`    ${w}`));
}

if (errors.length) {
  console.log(`\n  ${errors.length} error${label(errors)}`);
  errors.slice(0, verbose ? errors.length : 25).forEach((e) => console.log(`    ${e}`));
  if (!verbose && errors.length > 25)
    console.log(`    …and ${errors.length - 25} more (--verbose)`);
  console.log("");
  if (strict) process.exit(1);
} else {
  console.log("\n  No violations found.\n");
}

if (strict && warnings.length) process.exit(0);
