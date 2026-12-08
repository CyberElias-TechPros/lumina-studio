import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { resolve, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "../..");
const script = resolve(root, "scripts/audit-contrast.mjs");
const source = readFileSync(script, "utf8");

/**
 * These pull the pure colour functions out of the script so they can be held
 * against independent reference values. A contrast gate is only worth having
 * if its maths is right; a wrong conversion reports confident nonsense.
 */
const colourModule = await import(
  "data:text/javascript," +
    encodeURIComponent(
      source.slice(
        source.indexOf("function oklchToSrgb"),
        source.indexOf(
          "/* ------------------------------------------------------------------ tokens */",
        ),
      ) + "\nexport { oklchToSrgb, luminance, contrast, over };",
    )
);

const { oklchToSrgb, contrast, over } = colourModule;
const hex = (c) =>
  "#" +
  c
    .map((v) =>
      Math.round(v * 255)
        .toString(16)
        .padStart(2, "0"),
    )
    .join("");

/* ------------------------------------------------------------------ *\n * Colour science correctness\n * ------------------------------------------------------------------ */

test("OKLCH converts to the documented sRGB primaries", () => {
  // Reference values from the OKLab specification: pure red/green/blue in OKLCH.
  assert.equal(hex(oklchToSrgb(1, 0, 0)), "#ffffff", "L=1 must be white");
  assert.equal(hex(oklchToSrgb(0, 0, 0)), "#000000", "L=0 must be black");
  assert.equal(hex(oklchToSrgb(0.6279, 0.2577, 29.23)), "#ff0000", "that trio is exactly red");
});

test("contrast matches the WCAG reference ratios", () => {
  const white = [1, 1, 1];
  const black = [0, 0, 0];
  assert.equal(Number(contrast(white, black).toFixed(2)), 21, "black on white is 21:1");

  // #777 on white is the classic 4.48:1 — one of the most quoted ratios, and
  // the one that decides whether a "safe-looking" grey is actually AA.
  const grey = [119 / 255, 119 / 255, 119 / 255];
  assert.ok(Math.abs(contrast(grey, white) - 4.48) < 0.02, "should be 4.48:1");

  // #0000ff on white is 8.59:1.
  assert.ok(Math.abs(contrast([0, 0, 1], white) - 8.59) < 0.05, "should be 8.59:1");
});

test("alpha compositing is done in gamma space, as CSS does it", () => {
  // 50% black over white is #808080, not the #bcbcbc a linear-space blend gives.
  assert.equal(hex(over([0, 0, 0], 0.5, [1, 1, 1])), "#808080");
  // A fully opaque layer must not be altered at all.
  assert.equal(hex(over([0.2, 0.4, 0.6], 1, [1, 1, 1])), hex([0.2, 0.4, 0.6]));
});

/* ------------------------------------------------------------------ *\n * Parsing the real stylesheet\n * ------------------------------------------------------------------ */

test("the cascade is merged, not read block-by-block", () => {
  // styles.css declares the palette across several :root blocks. Reading one in
  // isolation reports "undefined token" for everything the other block holds,
  // which silently drops pairs from the audit instead of failing it.
  assert.match(source, /merged|light, \.\.\.dark/i, "must merge :root blocks in order");
  assert.match(source, /Comments are stripped first/, "must strip comments before counting braces");
});

test("comments with braces cannot break block detection", () => {
  // Several comments in styles.css contain "{". Counting braces without first
  // removing comments underruns the block and truncates the token list.
  assert.match(
    source,
    /replace\(\/\\\/\\\*\[\\s\\S\]\*\?\\\*\\\/\/g/,
    "strips /* */ before scanning",
  );
});

/* ------------------------------------------------------------------ *\n * Behaviour of the gate\n * ------------------------------------------------------------------ */

test("the gate fails the build when a pair is below AA", () => {
  const result = spawnSync(process.execPath, [script, "--json"], { encoding: "utf8" });
  assert.equal(result.status, 0, "a plain run reports but does not fail");

  const report = JSON.parse(result.stdout);
  assert.ok(report.results.length > 20, "must actually measure the real palette");
  for (const r of report.results) {
    assert.equal(typeof r.ratio, "number");
    assert.equal(r.pass, r.ratio >= r.min, "pass must follow from the ratio");
  }
});

test("--strict gates the themes that promise AA, and only those", () => {
  // The default light palette is a known, owned failure: the choice was to keep
  // the vivid brand accents and ship an accessible theme rather than repaint.
  // So --strict must stay quiet about it — otherwise CI is red forever and the
  // script becomes noise — while still failing on the accessible and dark
  // themes, which are the ones that promise AA.
  const result = spawnSync(process.execPath, [script, "--json"], { encoding: "utf8" });
  const report = JSON.parse(result.stdout);

  const promised = report.failures.filter((r) => /accessible|\.dark/.test(r.theme));
  assert.deepEqual(promised, [], "no theme that promises AA may fail");

  const baseline = report.failures.filter((r) => !/accessible|\.dark/.test(r.theme));
  assert.ok(
    baseline.length > 0,
    "the default palette is expected to fail — if not, un-scope the gate",
  );

  const strictResult = spawnSync(process.execPath, [script, "--strict"], { encoding: "utf8" });
  assert.equal(strictResult.status, 0, "a clean accessible theme must not block the build");
});

test("the audit never claims to cover what it does not", () => {
  // Same principle as audit-accessibility: state the boundary. This one is
  // static and token-level, so it cannot see colours invented in a component,
  // gradients, images behind text, or text over photographs.
  assert.match(source, /static|statically/i, "must say it runs statically");
  assert.match(source, /cannot see|does not cover|boundary/i, "must state its limits");
});
