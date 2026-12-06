/**
 * Load `src/data/blog.ts` from a build script, as compiled CommonJS.
 *
 * ## Why this exists
 *
 * Two build scripts (the Capacitor reader bundle and the native-app lesson
 * bundle) need the published lesson data outside Next.js. Both originally did
 * this:
 *
 *     const js = ts.transpileModule(source, { module: CommonJS }).outputText;
 *     const exports = {};
 *     new Function("exports", js)(exports);
 *
 * That assumes every post lives inline in one file. When the companion articles
 * moved into `./companion-posts` and `blog.ts` began importing them, the
 * assumption broke silently in two ways: `require` is undefined inside a bare
 * `Function` body, and a single `exports` object cannot resolve a sibling module.
 * Both jobs went red without either script being re-run locally.
 *
 * It also produced a misleading error — `ERR_AMBIGUOUS_MODULE_SYNTAX`, which
 * points at top-level await and sends you looking in the wrong place entirely.
 *
 * ## What this does instead
 *
 * Transpile the relative-import chain into a temp CommonJS tree and `require` the
 * entry point. Still compile-then-load of trusted repository source; no network,
 * no user input, no `eval`. It resolves imports the way Node does, so the next
 * time data is split into another module this keeps working.
 *
 * The temp tree is removed before returning, so a caller cannot leave build
 * artefacts behind.
 *
 * @param {object} options
 * @param {string} options.root Repository root (absolute).
 * @param {string} [options.entry] Entry module, relative to root.
 * @param {string} [options.tmpName] Temp directory name under the root's tmp area.
 * @returns {Promise<Record<string, unknown>>} The entry module's exports.
 */

import ts from "typescript";
import { readFile, writeFile, mkdir, rm } from "node:fs/promises";
import { createRequire } from "node:module";
import { pathToFileURL } from "node:url";
import path from "node:path";

/**
 * Relative specifiers, in source form and in the CommonJS form TypeScript emits.
 *
 * Source is `import { x } from "./companion-posts"`; the transpiled output is
 * `require("./companion-posts")`. Both have to be rewritten to the flat name used
 * inside the temp tree, so both are matched here.
 */
const RELATIVE_IMPORT = /(?<=from\s+|require\()["'](\.{1,2}\/[^"']+)["']/g;

export async function loadBlogModule({
  root,
  entry = "src/data/blog.ts",
  tmpName = "blog-module",
}) {
  const tmp = path.join(root, "node_modules", ".cache", tmpName);
  await rm(tmp, { recursive: true, force: true });
  await mkdir(tmp, { recursive: true });

  const emitted = new Map(); // ts-relative path -> js file name in tmp

  async function emit(relative) {
    if (emitted.has(relative)) return;
    // Reserve the slot first so an import cycle cannot recurse forever.
    const jsName = relative.replace(/[/\\]/g, "__").replace(/\.ts$/, ".js");
    emitted.set(relative, jsName);

    const source = await readFile(path.join(root, relative), "utf8");
    const js = ts.transpileModule(source, {
      compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
    }).outputText;

    // Rewrite sibling specifiers to the flat names used inside the temp tree.
    const rewritten = js.replace(RELATIVE_IMPORT, (_match, spec) => {
      const base = path.posix.join(path.posix.dirname(relative), spec);
      const candidate = base.endsWith(".ts") ? base : `${base}.ts`;
      const flat = candidate.replace(/[/\\]/g, "__").replace(/\.ts$/, "");
      return `"./${flat}"`;
    });

    await writeFile(path.join(tmp, jsName), rewritten);

    // Emit dependencies after this module is on disk.
    for (const match of source.matchAll(RELATIVE_IMPORT)) {
      const base = path.posix.join(path.posix.dirname(relative), match[1]);
      const candidate = base.endsWith(".ts") ? base : `${base}.ts`;
      try {
        await emit(candidate);
      } catch {
        // A type-only sibling that does not exist on disk is fine: TypeScript
        // erased it during transpile, so the require never happens.
      }
    }
  }

  try {
    await emit(entry);
    const require = createRequire(pathToFileURL(path.join(tmp, "entry.cjs")));
    // eslint-disable-next-line @typescript-eslint/no-require-imports
    return require(path.join(tmp, emitted.get(entry)));
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
}
