/**
 * Fail the build if a responsive breakpoint shipped in a syntax older phones
 * throw away.
 *
 * Tailwind v4 writes `@media (width >= 40rem)`. Browsers before Safari 16.4 /
 * Chrome 104 / Samsung Internet 20 discard that whole block, so every `sm:`,
 * `md:` and `lg:` rule vanishes and the site renders as one column on that
 * device. `scripts/postcss-legacy-media-ranges.cjs` rewrites the syntax; this
 * script is the tripwire that proves the rewrite actually ran on the artefact
 * that gets deployed, rather than only in the source.
 *
 * It is deliberately quiet when there is nothing to inspect (for example a build
 * that wrote its output somewhere other than `.next`), so it can sit in
 * `postbuild` without breaking environments that only compile.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const CSS_DIR = path.join(process.cwd(), ".next", "static", "css");
const RANGE = /@media[^{]*\(\s*(?:width|height|inline-size|block-size)\s*(?:>=|<=|>|<)\s*[0-9]/g;

async function main() {
  let files;
  try {
    files = (await readdir(CSS_DIR)).filter((name) => name.endsWith(".css"));
  } catch {
    console.log("legacy-css audit: no built CSS to inspect, skipping");
    return;
  }
  if (files.length === 0) {
    console.log("legacy-css audit: no built CSS to inspect, skipping");
    return;
  }

  const offenders = [];
  for (const file of files) {
    const css = await readFile(path.join(CSS_DIR, file), "utf8");
    const matches = css.match(RANGE) ?? [];
    if (matches.length > 0) offenders.push({ file, count: matches.length });
  }

  if (offenders.length > 0) {
    console.error("legacy-css audit: responsive breakpoints use range syntax");
    for (const { file, count } of offenders) {
      console.error(`  ${file}: ${count} media quer${count === 1 ? "y" : "ies"}`);
    }
    console.error(
      "\nOlder phones discard these blocks entirely and lose every breakpoint.\n" +
        "Check that scripts/postcss-legacy-media-ranges.cjs is still wired into postcss.config.mjs.",
    );
    process.exitCode = 1;
    return;
  }

  console.log(`legacy-css audit: ${files.length} stylesheet(s), 0 range media queries`);
}

await main();
