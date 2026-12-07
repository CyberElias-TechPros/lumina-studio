import { readFile, writeFile, mkdir, cp, rm } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";
import { loadBlogModule } from "../../../scripts/lib/load-blog-module.mjs";
const root = fileURLToPath(new URL("../../../", import.meta.url));
// Compile trusted repository data only. Never evaluate downloaded lesson code.
// The loader walks `blog.ts`'s own imports, so splitting the data into another
// module does not break this script (it used to evaluate a single file).
const { blogPosts: posts } = await loadBlogModule({ root, tmpName: "native-lessons" });
if (!Array.isArray(posts) || !posts.length) throw new Error("No public lessons");
const slugs = new Set();
const images = new Set();
for (const post of posts) {
  if (!/^[a-z0-9-]+$/.test(post.slug) || slugs.has(post.slug))
    throw new Error("Invalid lesson identity");
  slugs.add(post.slug);
  if (!post.title || !post.body?.length) throw new Error("Incomplete lesson");
  for (const block of post.body) {
    // `table` is here because the companion articles use it. Refusing the block
    // and dropping the article was the old behaviour; the native reader now
    // renders tables, so the content ships whole.
    if (!["p", "h2", "ul", "figure", "table"].includes(block.type))
      throw new Error("Unsupported block: " + block.type);
    if (block.type === "figure") {
      if (!/^\/images\/blog\/[a-z0-9-]+\.(jpg|png|webp)$/.test(block.src) || !block.alt)
        throw new Error("Invalid public figure");
      images.add(block.src);
    } else if (block.type === "ul") {
      if (!block.items?.length || block.items.some((item) => typeof item !== "string"))
        throw new Error("Invalid list");
    } else if (block.type === "table") {
      if (
        !Array.isArray(block.headers) ||
        !block.headers.length ||
        !Array.isArray(block.rows) ||
        block.rows.some((row) => !Array.isArray(row) || row.length !== block.headers.length)
      )
        throw new Error("Invalid table");
    } else if (typeof block.text !== "string" || !block.text) throw new Error("Missing text");
  }
}
const output = path.join(root, "apps/android-native/app/src/main/assets/public-lessons");
await rm(output, { recursive: true, force: true });
await mkdir(output, { recursive: true });
for (const src of images) {
  const target = path.join(output, src);
  await mkdir(path.dirname(target), { recursive: true });
  await cp(path.join(root, "public", src), target);
}
// Deterministic: content, not build time, controls changes.
await writeFile(path.join(output, "lessons.json"), JSON.stringify({ version: 1, posts }));
console.log(
  `Bundled ${posts.length} public lessons and ${images.size} figures from the website source.`,
);
