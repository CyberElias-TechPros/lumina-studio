import ts from "typescript";
import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath, pathToFileURL } from "node:url";
import path from "node:path";
import { createRequire } from "node:module";
const root = fileURLToPath(new URL("../../../", import.meta.url));

/*
 * `blog.ts` is TypeScript with relative imports (`./companion-posts`,
 * `./blog-meta`), so it cannot simply be transpiled and handed to `new Function`:
 * `require` is not defined in that scope, and an `exports` object alone does not
 * resolve the sibling modules. It used to work by accident, when every post lived
 * inline in one file; splitting the companion articles out broke it and the
 * Android job went red without the offline build being re-run locally.
 *
 * So: transpile the whole chain to a temp CommonJS tree and `require` the entry
 * point. That is still compile-then-load of trusted repository source (no
 * network, no user input); it just loads it the way Node resolves modules.
 */
const tmp = path.join(root, "apps/android/.offline-build");
await mkdir(tmp, { recursive: true });
const emitted = new Set();
async function emit(relative) {
  if (emitted.has(relative)) return;
  emitted.add(relative);
  const abs = path.join(root, relative);
  const source = await readFile(abs, "utf8");
  const js = ts.transpileModule(source, {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
  }).outputText;
  // Follow relative imports so the emitted tree is complete.
  for (const match of source.matchAll(/from\s+["'](\.\/[^"']+)["']/g)) {
    const base = path.posix.join(path.posix.dirname(relative), match[1]);
    const candidate = base.endsWith(".ts") ? base : `${base}.ts`;
    try {
      await emit(candidate.replace(/^apps\/android\//, ""));
    } catch {
      // A `.ts` sibling that does not exist is not a hard error here: the
      // require below will fail loudly with the real message if it matters.
    }
  }
  await writeFile(path.join(tmp, path.basename(relative, ".ts") + ".js"), js);
}
for (const relative of [
  "src/data/blog.ts",
  "src/data/companion-posts.ts",
  "src/data/blog-meta.ts",
]) {
  try {
    await emit(relative);
  } catch (error) {
    if (relative === "src/data/blog.ts") throw error;
  }
}

const require = createRequire(pathToFileURL(path.join(tmp, "entry.cjs")));
const exports = require(path.join(tmp, "blog.js"));
const posts = exports.blogPosts;
if (!Array.isArray(posts) || !posts.length) throw new Error("No public lessons");
const seen = new Set();
for (const post of posts) {
  if (!/^[a-z0-9-]+$/.test(post.slug) || seen.has(post.slug))
    throw new Error("Invalid/duplicate slug");
  seen.add(post.slug);
  if (!Array.isArray(post.body)) throw new Error("Missing lesson body");
}
const output = path.join(root, "apps/android/android/app/src/main/assets/reader");
await mkdir(output, { recursive: true });
await cp(path.join(root, "apps/android/reader"), output, { recursive: true });
await writeFile(
  path.join(output, "lessons.json"),
  JSON.stringify({ version: 1, updated: new Date().toISOString().slice(0, 10), posts }),
);
// The transpiled tree is a build by-product, not an input: drop it so it can
// never be committed or mistaken for source.
await rm(tmp, { recursive: true, force: true });
console.log(
  `Bundled ${posts.length} PUBLIC lessons. No accounts, payment records or private course data included.`,
);
