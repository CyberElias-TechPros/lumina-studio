import { writeFile, mkdir, cp } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { loadBlogModule } from "../../../scripts/lib/load-blog-module.mjs";
const root = fileURLToPath(new URL("../../../", import.meta.url));
// Trusted repository source only — no network, no user input. The loader follows
// `blog.ts`'s own imports, which a single-file `new Function` evaluation could not
// do once the companion articles moved out.
const { blogPosts: posts } = await loadBlogModule({ root, tmpName: "offline-reader" });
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
console.log(
  `Bundled ${posts.length} PUBLIC lessons. No accounts, payment records or private course data included.`,
);
