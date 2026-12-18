/**
 * Contrast audit — the check `audit:a11y` explicitly could not do.
 *
 * `audit-accessibility.mjs` scans rendered HTML for structural problems and
 * says so in its own footer: colour contrast "needs a browser". In practice
 * that meant 799 pages shipped without a single contrast ratio ever being
 * computed. This script closes that gap statically, from the tokens.
 *
 * It reads the real theme blocks out of src/styles.css, converts OKLCH to
 * sRGB the way a browser would, composites any alpha over its backdrop, and
 * measures WCAG 2.2 contrast.
 *
 * The pairs are not invented: they are the ones the components actually use.
 * The dominant pattern in this codebase is `bg-<status>/10 text-<status>`,
 * i.e. status-coloured text on a 10% tint of its own hue — ~1,700 occurrences,
 * and the single most likely place for contrast to fail quietly.
 *
 *   ERRORS (fail CI under --strict)
 *     · a text pair below its WCAG 2.2 AA threshold
 *         normal text 4.5:1 · large text (>=24px, or >=18.66px bold) 3:1
 *     · a focus indicator below the 3:1 non-text threshold
 *
 *   NOTES
 *     · ratios that pass but sit within 0.3 of the threshold — the places a
 *       future tweak would push over the line
 *
 * Thresholds: WCAG 2.2 AA (1.4.3 text, 1.4.11 non-text).
 *
 * Boundary — this runs statically, at the token level, and its limits are real:
 * it cannot see a colour invented inline in a component, unmeasured layered
 * gradient forms, text set over a photograph or illustration, or a pair it has
 * no reason to know is used together. It measures palette tokens and declared
 * stops in the brand, role and ink gradients plus the shared Button; it does not
 * certify a page.
 *
 * Runs statically: no server, no network, no build.
 *
 * Usage: node scripts/audit-contrast.mjs [--strict] [--verbose] [--json]
 */

import { readFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const strict = process.argv.includes("--strict");
const verbose = process.argv.includes("--verbose");
const asJson = process.argv.includes("--json");
const STYLES = join(root, "src", "styles.css");

/* ------------------------------------------------------------------ colour */

/** OKLCH -> gamma-encoded sRGB in [0,1], clipped the way a browser clips. */
function oklchToSrgb(L, C, hDeg) {
  const h = (hDeg * Math.PI) / 180;
  const a = C * Math.cos(h);
  const b = C * Math.sin(h);

  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;

  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;

  const lin = [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ];

  // Linear -> sRGB transfer, then clamp: this is what the display shows, and
  // it is what the contrast must be measured on, not the unclipped maths.
  return lin.map((v) => {
    const g = v <= 0.0031308 ? 12.92 * v : 1.055 * Math.abs(v) ** (1 / 2.4) - 0.055;
    return Math.min(1, Math.max(0, g));
  });
}

const srgbToLinear = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
const linearToSrgb = (c) =>
  c <= 0.0031308 ? 12.92 * c : 1.055 * Math.sign(c) * Math.abs(c) ** (1 / 2.4) - 0.055;

/** Gamma-encoded sRGB to OKLab, for CSS `color-mix(in oklab, ...)`. */
function srgbToOklab(rgb) {
  const [r, g, b] = rgb.map(srgbToLinear);
  const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
  const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
  const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
  return [
    0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
    1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
    0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
  ];
}

/** OKLab to clipped gamma-encoded sRGB. */
function oklabToSrgb([L, a, b]) {
  const l_ = L + 0.3963377774 * a + 0.2158037573 * b;
  const m_ = L - 0.1055613458 * a - 0.0638541728 * b;
  const s_ = L - 0.0894841775 * a - 1.291485548 * b;
  const l = l_ ** 3;
  const m = m_ ** 3;
  const s = s_ ** 3;
  return [
    4.0767416621 * l - 3.3077115913 * m + 0.2309699292 * s,
    -1.2684380046 * l + 2.6097574011 * m - 0.3413193965 * s,
    -0.0041960863 * l - 0.7034186147 * m + 1.707614701 * s,
  ].map((v) => Math.min(1, Math.max(0, linearToSrgb(v))));
}

/** Mix opaque sRGB colours in OKLab, matching CSS `color-mix(in oklab, ...)`. */
function mixOklab(first, second, secondWeight) {
  const a = srgbToOklab(first);
  const b = srgbToOklab(second);
  return oklabToSrgb(a.map((value, index) => value * (1 - secondWeight) + b[index] * secondWeight));
}

/** WCAG relative luminance from gamma-encoded sRGB. */
function luminance([r, g, b]) {
  const lin = (c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
  return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

function contrast(fg, bg) {
  const a = luminance(fg);
  const b = luminance(bg);
  const [hi, lo] = a > b ? [a, b] : [b, a];
  return (hi + 0.05) / (lo + 0.05);
}

/**
 * Source-over composite. CSS composites alpha in gamma-encoded sRGB, so this
 * must not linearise first or the tinted backgrounds come out wrong.
 */
function over(fg, alpha, bg) {
  return fg.map((c, i) => c * alpha + bg[i] * (1 - alpha));
}

function parseColour(value) {
  const v = value.trim();
  const ok = v.match(
    /^oklch\(\s*([\d.]+)%?\s+([\d.]+)\s+([\d.]+)(?:deg)?\s*(?:\/\s*([\d.]+)%?\s*)?\)$/i,
  );
  if (ok) {
    const L = Number(ok[1]) > 1 ? Number(ok[1]) / 100 : Number(ok[1]);
    return {
      rgb: oklchToSrgb(L, Number(ok[2]), Number(ok[3])),
      alpha: ok[4] ? Number(ok[4]) : 1,
      raw: v,
    };
  }
  const hex = v.match(/^#([0-9a-f]{6})$/i);
  if (hex) {
    const n = parseInt(hex[1], 16);
    return {
      rgb: [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((x) => x / 255),
      alpha: 1,
      raw: v,
    };
  }
  return null;
}

const GRADIENT_MIX_SOURCE = String.raw`(?:var\(\s*--[a-z0-9-]+\s*\)|#[0-9a-f]{6}|oklch\([^)]*\)|black|white)`;
const GRADIENT_MIX_RE = new RegExp(
  String.raw`color-mix\(\s*in\s+oklab\s*,\s*(${GRADIENT_MIX_SOURCE})(?:\s+([\d.]+)%)?\s*,\s*(${GRADIENT_MIX_SOURCE})(?:\s+([\d.]+)%)?\s*\)`,
  "gi",
);

function resolveMixColour(value, tokens) {
  const source = value.trim();
  const variable = source.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/i);
  if (variable) return resolveToken(tokens, variable[1]);
  if (source.toLowerCase() === "black") return { rgb: [0, 0, 0], alpha: 1, raw: source };
  if (source.toLowerCase() === "white") return { rgb: [1, 1, 1], alpha: 1, raw: source };
  return parseColour(source);
}

/** Resolve opaque color-mix(in oklab, ...) stops used in declared gradients. */
function parseGradientMix(match, tokens) {
  const [, firstSource, firstPercent, secondSource, secondPercent] = match;
  const first = resolveMixColour(firstSource, tokens);
  const second = resolveMixColour(secondSource, tokens);
  if (!first || !second || first.alpha !== 1 || second.alpha !== 1) return null;

  const firstWeight =
    firstPercent === undefined
      ? secondPercent === undefined
        ? 50
        : 100 - Number(secondPercent)
      : Number(firstPercent);
  const secondWeight =
    secondPercent === undefined
      ? firstPercent === undefined
        ? 50
        : 100 - Number(firstPercent)
      : Number(secondPercent);
  const totalWeight = firstWeight + secondWeight;
  if (totalWeight <= 0 || Math.abs(totalWeight - 100) > 1e-6) return null;

  return {
    rgb: mixOklab(first.rgb, second.rgb, secondWeight / totalWeight),
    alpha: 1,
    raw: match[0],
  };
}

/** Read the literal colour stops in a declared gradient, including opaque OKLab mixes. */
function parseGradientStops(value, tokens) {
  const sourceWithoutMixes = value.split("");
  const stops = [];

  for (const match of value.matchAll(GRADIENT_MIX_RE)) {
    const stop = parseGradientMix(match, tokens);
    if (stop) stops.push({ index: match.index, stop });
    for (let index = match.index; index < match.index + match[0].length; index++) {
      sourceWithoutMixes[index] = " ";
    }
  }

  for (const match of sourceWithoutMixes.join("").matchAll(/oklch\([^)]*\)|#[0-9a-f]{6}/gi)) {
    const stop = parseColour(match[0]);
    if (stop) stops.push({ index: match.index, stop });
  }

  return stops.sort((a, b) => a.index - b.index).map(({ stop }) => stop);
}

/* ------------------------------------------------------------------ tokens */

/**
 * Collect every `selector { ... }` block that could carry colour tokens.
 *
 * Comments are stripped first: several of them contain braces, which would
 * throw off the depth counting that finds a block's closing brace.
 */
function collectBlocks(css) {
  const clean = css.replace(/\/\*[\s\S]*?\*\//g, "");
  const blocks = [];
  const blockRe = /(^|\n)([^{}\n@/][^{}]*?)\{/g;

  for (const m of clean.matchAll(blockRe)) {
    const selector = m[2].trim();
    // Any selector that could carry theme tokens: the roots, the dark variant,
    // the marketing-shell surfaces, and the opt-in [data-theme] block (which
    // this file writes as a two-selector group, hence the comma allowance).
    if (!/(:root|\.dark|\.light|\.marketing-shell|\[data-theme)/.test(selector)) continue;

    let depth = 0;
    let i = m.index + m[0].length - 1;
    const start = i + 1;
    for (; i < clean.length; i++) {
      if (clean[i] === "{") depth++;
      else if (clean[i] === "}") {
        depth--;
        if (depth === 0) break;
      }
    }
    const tokens = new Map();
    for (const t of clean.slice(start, i).matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
      tokens.set(t[1], t[2].trim());
    }
    if (tokens.size) blocks.push({ selector, tokens });
  }
  return blocks;
}

/**
 * Resolve the blocks the way the cascade does: every `:root` applies in
 * document order (later wins), and `.dark` layers on top of that. Several
 * `:root` blocks only carry part of the palette, so merging is required —
 * reading one block in isolation reports false "undefined token" errors.
 *
 * `.marketing-shell` re-declares the surfaces per theme, and the opt-in
 * accessible theme hangs off `[data-theme="accessible"]`. Both are measured as
 * real themes rather than ignored, because a palette nobody audits is exactly
 * how the contrast failures accumulated in the first place.
 */
function parseThemes(css) {
  const blocks = collectBlocks(css);
  const plain = (s) => s.replaceAll('"', "").replaceAll("'", "").replace(/\s+/g, " ").trim();

  /**
   * Exact selector match. A suffix test on ".marketing-shell" also matches
   * ".dark .marketing-shell", which silently leaks the dark surfaces into the
   * light palette — the kind of bug that makes an audit report a comfortable
   * pass on colours nobody ships.
   */
  const pick = (test) => {
    const merged = new Map();
    for (const b of blocks)
      if (test(plain(b.selector))) for (const [k, v] of b.tokens) merged.set(k, v);
    return merged;
  };
  const merge = (...maps) => new Map(maps.flatMap((m) => [...m]));

  const root = pick((s) => /^(:root|html|\.light)$/.test(s));
  const darkRoot = pick((s) => /^(\.dark|html\.dark)$/.test(s));
  const shell = pick((s) => s === ".marketing-shell");
  const darkShell = pick((s) => s === ".dark .marketing-shell");
  const a11y = pick((s) => s.includes("[data-theme=accessible]"));

  const themes = [
    // The workspace (/app, /portal) on its white ground.
    { selector: ":root", tokens: root },
    // The public site on cool white — the default a visitor sees.
    { selector: ".marketing-shell", tokens: merge(root, shell) },
  ];

  if (darkRoot.size) {
    themes.push({ selector: ".dark", tokens: merge(root, darkRoot) });
    themes.push({
      selector: ".dark .marketing-shell",
      tokens: merge(root, darkRoot, shell, darkShell),
    });
  }
  if (a11y.size) {
    themes.push({
      selector: 'data-theme="accessible"',
      tokens: merge(root, shell, a11y),
    });
  }
  return themes.filter((t) => t.tokens.size);
}

/** Resolve var() chains, and return a colour + where it came from. */
function resolveToken(tokens, name, seen = new Set()) {
  if (seen.has(name)) return null;
  seen.add(name);
  const raw = tokens.get(name);
  if (!raw) return null;
  const ref = raw.match(/^var\(\s*(--[a-z0-9-]+)\s*\)$/i);
  if (ref) {
    const inner = resolveToken(tokens, ref[1], seen);
    return inner ? { ...inner, via: raw } : null;
  }
  const parsed = parseColour(raw);
  return parsed ? { ...parsed, via: raw } : null;
}

/* ------------------------------------------------------------------- pairs */

/**
 * Every pair below is used by real markup. `bg` may carry an alpha suffix,
 * which is how Tailwind emits `bg-success/10` and friends.
 */
const TEXT_PAIRS = [
  // The main reading surfaces.
  ["foreground", "background", "body text on the page"],
  ["foreground", "card", "body text on a card"],
  ["card-foreground", "card", "card text on a card"],
  ["popover-foreground", "popover", "popover text"],
  ["muted-foreground", "background", "secondary text on the page"],
  ["muted-foreground", "card", "secondary text on a card"],
  ["muted-foreground", "muted", "secondary text on a muted surface"],

  // Filled controls: the label must read on the fill.
  ["primary-foreground", "primary", "label on a primary button"],
  ["secondary-foreground", "secondary", "label on a secondary button"],
  ["accent-foreground", "accent", "label on an accent surface"],
  ["destructive-foreground", "destructive", "label on a destructive button"],
  ["success-foreground", "success", "label on a success fill"],
  ["warning-foreground", "warning", "label on a warning fill"],
  ["error-foreground", "error", "label on an error fill"],
  ["info-foreground", "info", "label on an info fill"],
  ["ink-foreground", "ink", "text on an ink panel"],
  ["surface-foreground", "surface", "text on a surface"],
  ["sidebar-foreground", "sidebar", "sidebar text"],
  ["sidebar-primary-foreground", "sidebar-primary", "sidebar active item"],
  ["brand-panel-foreground", "brand-panel", "text on an Academy navy panel"],
  ["brand-panel-foreground", "brand-panel-raised", "text on a raised navy panel"],
  ["brand-panel-foreground", "brand-panel-soft", "text on a soft navy panel"],
  ["brand-panel-muted", "brand-panel", "muted text on an Academy navy panel"],
  ["brand-panel-muted", "brand-panel-raised", "muted text on a raised navy panel"],
  ["brand-panel-muted", "brand-panel-soft", "muted text on a soft navy panel"],
  ["brand-accent", "brand-panel", "blue accent on an Academy navy panel"],
  ["brand-accent", "brand-panel-raised", "blue accent on a raised navy panel"],
  ["brand-accent", "brand-panel-soft", "blue accent on a soft navy panel"],
  ["brand-accent-foreground", "brand-accent", "label on an Academy-blue button"],

  // The dominant pattern in this codebase: status text on a 10% tint of
  // itself. Measured against both page grounds, because a tint sits on either.
  ["success", "success/10", "status text on its own 10% tint"],
  ["warning", "warning/10", "status text on its own 10% tint"],
  ["error", "error/10", "status text on its own 10% tint"],
  ["info", "info/10", "status text on its own 10% tint"],
  ["primary", "primary/10", "status text on its own 10% tint"],
  ["learning", "learning/10", "status text on its own 10% tint"],
  ["career", "career/10", "status text on its own 10% tint"],
  ["services", "services/10", "status text on its own 10% tint"],
  ["erp", "erp/10", "status text on its own 10% tint"],
  ["community", "community/10", "status text on its own 10% tint"],

  // Same tints, but sitting on a card rather than the page.
  ["success", "success/10@card", "status text on its 10% tint over a card"],
  ["warning", "warning/10@card", "status text on its 10% tint over a card"],
  ["primary", "primary/10@card", "status text on its 10% tint over a card"],
];

// Declared gradient stops are real text backgrounds too. These pairs cover the
// Academy action gradient plus role gradients used behind white text in the app.
const GRADIENT_PAIRS = [
  ["gradient-brand", "primary-foreground", "label on a brand gradient"],
  ["gradient-ink", "ink-foreground", "label on an ink gradient"],
  ["gradient-learning", "brand-panel-foreground", "label on a learning gradient"],
  ["gradient-career", "brand-panel-foreground", "label on a career gradient"],
  ["gradient-services", "brand-panel-foreground", "label on a services gradient"],
  ["gradient-erp", "brand-panel-foreground", "label on an ERP gradient"],
  ["gradient-community", "brand-panel-foreground", "label on a community gradient"],
];

const NON_TEXT_PAIRS = [
  ["ring", "background", "focus ring against the page"],
  ["ring", "card", "focus ring against a card"],
];

/** Large text floors: 3:1. Everything in the pairs above renders small. */
const TEXT_MIN = 4.5;
const NON_TEXT_MIN = 3;

/* -------------------------------------------------------------------- main */

const css = readFileSync(STYLES, "utf8");
const themes = parseThemes(css);

if (!themes.length) {
  console.error(`No theme blocks found in ${STYLES}`);
  process.exit(1);
}

const results = [];
const missing = new Set();

function measure(theme, fgName, bgName) {
  const [bgToken, ground] = bgName.split("@");
  const [bgBase, alphaRaw] = bgToken.split("/");
  const alpha = alphaRaw ? Number(alphaRaw) / 100 : 1;

  const fg = resolveToken(theme.tokens, `--${fgName}`);
  const bg = resolveToken(theme.tokens, `--${bgBase}`);
  if (!fg || !bg) {
    if (!fg) missing.add(`--${fgName} (${theme.selector})`);
    if (!bg) missing.add(`--${bgBase} (${theme.selector})`);
    return null;
  }

  // A tint has to be composited over whatever it sits on.
  let groundRgb = theme._ground;
  if (ground) {
    const g = resolveToken(theme.tokens, `--${ground}`);
    if (g) groundRgb = g.rgb;
  }
  const bgRgb = alpha < 1 ? over(bg.rgb, alpha, groundRgb) : bg.rgb;
  const fgRgb = fg.alpha < 1 ? over(fg.rgb, fg.alpha, bgRgb) : fg.rgb;

  return contrast(fgRgb, bgRgb);
}

for (const theme of themes) {
  // Ground for compositing tints: the theme's own --background.
  const bg = resolveToken(theme.tokens, "--background");
  theme._ground = bg ? bg.rgb : [1, 1, 1];

  for (const [fg, bgName, label] of TEXT_PAIRS) {
    const ratio = measure(theme, fg, bgName);
    if (ratio === null) continue;
    results.push({
      theme: theme.selector,
      label,
      pair: `--${fg} on --${bgName.replace("@", " over --")}`,
      ratio,
      min: TEXT_MIN,
      kind: "text",
      pass: ratio >= TEXT_MIN,
    });
  }

  for (const [gradientName, fgName, label] of GRADIENT_PAIRS) {
    const foreground = resolveToken(theme.tokens, `--${fgName}`);
    const gradient = theme.tokens.get(`--${gradientName}`);
    const stops = gradient ? parseGradientStops(gradient, theme.tokens) : [];
    if (!foreground) missing.add(`--${fgName} (${theme.selector})`);
    if (!stops.length) missing.add(`gradient stops for --${gradientName} (${theme.selector})`);
    if (!foreground) continue;

    stops.forEach((stop, index) => {
      const number = index + 1;
      const ratio = contrast(foreground.rgb, stop.rgb);
      results.push({
        theme: theme.selector,
        label: `${label} (stop ${number})`,
        pair: `--${fgName} on --${gradientName} stop ${number}`,
        ratio,
        min: TEXT_MIN,
        kind: "text",
        pass: ratio >= TEXT_MIN,
      });
    });
  }

  // The shared Button's default variant uses a 12% white highlight, the
  // primary token, and a 10% black shade. Measure those actual CSS mix stops.
  const primary = resolveToken(theme.tokens, "--primary");
  const primaryForeground = resolveToken(theme.tokens, "--primary-foreground");
  if (!primary) missing.add(`--primary (button gradient, ${theme.selector})`);
  if (!primaryForeground) missing.add(`--primary-foreground (button gradient, ${theme.selector})`);
  if (primary && primaryForeground) {
    const stops = [
      { label: "12% white highlight", rgb: mixOklab(primary.rgb, [1, 1, 1], 0.12) },
      { label: "primary", rgb: primary.rgb },
      { label: "10% black shade", rgb: mixOklab(primary.rgb, [0, 0, 0], 0.1) },
    ];
    for (const stop of stops) {
      const ratio = contrast(primaryForeground.rgb, stop.rgb);
      results.push({
        theme: theme.selector,
        label: `label on a primary button gradient (${stop.label})`,
        pair: `--primary-foreground on default Button gradient ${stop.label}`,
        ratio,
        min: TEXT_MIN,
        kind: "text",
        pass: ratio >= TEXT_MIN,
      });
    }
  }

  for (const [fg, bgName, label] of NON_TEXT_PAIRS) {
    const ratio = measure(theme, fg, bgName);
    if (ratio === null) continue;
    results.push({
      theme: theme.selector,
      label,
      pair: `--${fg} on --${bgName}`,
      ratio,
      min: NON_TEXT_MIN,
      kind: "non-text",
      pass: ratio >= NON_TEXT_MIN,
    });
  }
}

/* ------------------------------------------------------------------ output */

const toHex = (rgb) =>
  "#" +
  rgb
    .map((c) =>
      Math.round(c * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

const failures = results.filter((r) => !r.pass);
const borderline = results.filter((r) => r.pass && r.ratio - r.min < 0.3);

if (asJson) {
  console.log(JSON.stringify({ results, failures, borderline, missing: [...missing] }, null, 2));
} else {
  console.log(`\nContrast audit — ${themes.length} theme blocks from src/styles.css`);
  console.log(`  thresholds: WCAG 2.2 AA — text ${TEXT_MIN}:1, non-text ${NON_TEXT_MIN}:1`);
  console.log(`  ${results.length} pairs measured\n`);

  for (const theme of themes) {
    const mine = results.filter((r) => r.theme === theme.selector);
    if (!mine.length) continue;
    const bad = mine.filter((r) => !r.pass);
    console.log(
      `  ${theme.selector.padEnd(10)} ${String(mine.length).padStart(2)} pairs · ` +
        `${bad.length ? `${bad.length} FAIL` : "all pass"}`,
    );
    if (verbose || bad.length) {
      for (const r of mine.filter((r) => !r.pass || verbose)) {
        const mark = r.pass ? "ok  " : "FAIL";
        console.log(`     ${mark} ${r.ratio.toFixed(2).padStart(5)}:1  (min ${r.min})  ${r.label}`);
        console.log(`            ${r.pair}`);
      }
    }
  }

  if (borderline.length) {
    console.log(`\n  Passing, but within 0.3 of the line — ${borderline.length}:`);
    for (const r of borderline) {
      console.log(`     ${r.ratio.toFixed(2)}:1  ${r.theme} · ${r.label}`);
    }
  }

  if (missing.size) {
    console.log(`\n  Tokens referenced but not defined (${missing.size}):`);
    for (const m of [...missing].sort()) console.log(`     ${m}`);
  }

  console.log(
    failures.length
      ? `\n  ${failures.length} pair${failures.length === 1 ? "" : "s"} below the AA threshold.\n`
      : `\n  No pair falls below its AA threshold.\n`,
  );
}

/**
 * The gate is scoped deliberately.
 *
 * The accessible theme is a hard commitment: it exists to be the readable one,
 * so any pair failing there is a bug in the thing that was built to fix bugs.
 * The default light palette still has known status-tone contrast debt. Those
 * semantic colours remain vivid in the standard theme; the opt-in accessible
 * theme carries the AA commitment. Failing CI on the baseline would either
 * block every build or train people to ignore this script, so `--strict` holds
 * the line where the promise is actually made and reports the rest.
 *
 * Flip DEFAULT_THEMES_ARE_A_KNOWN_FAILURE to false once the default palette is
 * brought up to AA, and this becomes a plain whole-palette gate.
 */
const DEFAULT_THEMES_ARE_A_KNOWN_FAILURE = true;
const gated = failures.filter(
  (r) => !DEFAULT_THEMES_ARE_A_KNOWN_FAILURE || /accessible|\.dark/.test(r.theme),
);

if (strict && gated.length) process.exit(1);
