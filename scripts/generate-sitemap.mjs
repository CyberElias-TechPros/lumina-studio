import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
// Must match src/lib/site-url.ts. The apex (cea.ng) only redirects to www.
const SITE_URL = "https://www.cea.ng";

// Current public school pages only. Historic cinematic URLs 301 elsewhere
// and should not be advertised as live destinations.
// AdSense de-indexing (2026-12-21, docs/adsense-cea-vs-grandtokyu-2026-12-21.md):
// the following stay LIVE for learners but are excluded from this sitemap and
// marked noindex on their routes, because a reviewer sampling them reads the
// site as diluted/scaled rather than as one academy:
//   · /ai-engineering + /ai-engineering/lessons — hubs for the 542-lesson
//     third-party MIT mirror (lessons already noindex). /open-curriculum
//     remains the indexed, CEA-authored curation page.
//   · /shop + /shop/gadgets — the hub renders the 90-item supplier-feed
//     gadget catalogue. The three original digital-product pages
//     (/shop/<slug>, from digital-products.json below) stay indexed.
//   · /products + /products/* — off-mission product profiles; the hub was
//     ~50 visible words. (/bizz stays: it is substantive and CEA-operated.)
//   · /tools/courses/* — workbench duplicates of /classes/* (see below).
const staticRoutes = [
  "/",
  "/open-curriculum",
  "/about",
  "/accessibility",
  "/admissions",
  "/blog",
  "/bizz",
  "/certificates/verify",
  "/contact",
  "/classes",
  "/editorial",
  "/editorial/changelog",
  "/editorial/corrections",
  "/faq",
  "/learning-trail",
  "/opportunities",
  "/opportunities/idice-skills-to-jobs",
  "/payment",
  "/privacy",
  "/practice/computer-basics",
  "/pay",
  "/refunds",
  "/schools",
  "/services",
  "/partners",
  "/request-project",
  "/shipping",
  "/team",
  "/terms",
  "/tools",
  "/tools/typing-test",
  "/tools/word-counter",
  "/tools/password-strength",
  "/tools/color-contrast",
  "/tools/code-studio",
  "/tools/css-layout-lab",
  "/tools/sql-datalab",
  "/tools/excel-formula-lab",
  "/tools/assess",
  "/tools/open-labs",
  "/tools/data-size-converter",
  "/tools/naira-keyboard",
  "/tools/cloud-explainer",
  "/tools/cv-builder",
  "/tools/project-quote-builder",
  "/tools/cvss-calculator",
  "/tools/security-assessment",
  "/tools/digital-signature",
  "/visit",
  "/visit/info",
  "/visit/brochure",
  "/status",
  // "/search" is deliberately absent: the route sets `noIndex` because results
  // are client-side and the lessons it surfaces are already indexed one by one.
  // Listing a noindex page in the sitemap is a contradictory signal and
  // `audit:structure` fails on it.
  // /search is a client-side utility with no indexable result pages; it stays
  // out of the sitemap and is noIndex on the route itself.
];

// Shop product pages and feed files. Generated from digital-products.json so
// the sitemap stays in sync with the Merchant Center feed.
const shopProductPaths = (() => {
  try {
    const raw = readFileSync(join(root, "src/data/digital-products.json"), "utf8");
    const data = JSON.parse(raw);
    const products = Array.isArray(data?.products) ? data.products : [];
    return products.map((p) => `/shop/${p.slug}`);
  } catch {
    return [];
  }
})();

function extractSlugs(file) {
  const src = readFileSync(join(root, file), "utf8");
  return [...src.matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);
}

/**
 * Article slugs, from every file that publishes one.
 *
 * This used to read `blog.ts` alone. When the companion articles moved into
 * `companion-posts.ts`, they silently vanished from the sitemap — 5 published
 * pages that nothing advertised. Any new file holding `slug: "..."` entries has to
 * be added here, and a test in scripts/test/ content coverage fails if the live
 * route count and the sitemap count drift apart.
 */
const ARTICLE_SOURCES = ["src/data/blog.ts", "src/data/companion-posts.ts"];
const blogSlugs = [...new Set(ARTICLE_SOURCES.flatMap((file) => extractSlugs(file)))];

function extractPublishedLectureKeys() {
  const academyRoot = join(root, "src/data/academy");
  const indexSource = readFileSync(join(academyRoot, "index.ts"), "utf8");
  const lessonImports = new Map(
    [...indexSource.matchAll(/import\s+\{\s*(\w+)\s*\}\s+from\s+"\.\/lessons\/([^"]+)";/g)].map(
      (match) => [match[1], match[2]],
    ),
  );
  const keysByVariable = new Map();

  for (const [variable, filename] of lessonImports) {
    const lessonSource = readFileSync(join(academyRoot, "lessons", `${filename}.ts`), "utf8");
    keysByVariable.set(
      variable,
      [...lessonSource.matchAll(/^  (?:"([a-z0-9-]+)"|([a-z][a-z0-9-]*)):/gm)].map(
        (m) => m[1] ?? m[2],
      ),
    );
  }

  const published = new Set();
  for (const match of indexSource.matchAll(
    /withCoursePrefix\("([a-z0-9-]+)",\s*\{([\s\S]*?)\}\s*\)/g,
  )) {
    const course = match[1];
    const variables = [...match[2].matchAll(/\.\.\.(\w+)/g)].map((m) => m[1]);
    for (const variable of variables) {
      const lessonSlugs = keysByVariable.get(variable);
      if (!lessonSlugs) throw new Error(`Could not resolve lesson data variable ${variable}`);
      for (const slug of lessonSlugs) published.add(`${course}/${slug}`);
    }
  }

  if (published.size === 0)
    throw new Error("No published class lectures were found for the sitemap");
  return published;
}

const publishedLectureKeys = extractPublishedLectureKeys();
const classUrls = [];
const catalogSessionKeys = new Set();
let totalSessionCount = 0;
const catalog = readFileSync(join(root, "src/data/academy/catalog.ts"), "utf8");
const courseRe = /slug:\s*"([a-z0-9-]+)",\s*\n\s*title:/g;
const courseSlugs = [...new Set([...catalog.matchAll(courseRe)].map((m) => m[1]))];
const sessionRe = /s\(\s*\d+,\s*\d+,\s*"[^"]*",\s*"([a-z0-9-]+)"/g;
const boundaries = [...catalog.matchAll(courseRe)].map((match) => ({
  slug: match[1],
  index: match.index,
}));

for (const course of courseSlugs) classUrls.push({ type: "course", course });
for (let i = 0; i < boundaries.length; i++) {
  const start = boundaries[i].index;
  const end = i + 1 < boundaries.length ? boundaries[i + 1].index : catalog.length;
  const block = catalog.slice(start, end);
  for (const match of block.matchAll(sessionRe)) {
    totalSessionCount++;
    const key = `${boundaries[i].slug}/${match[1]}`;
    catalogSessionKeys.add(key);
    if (publishedLectureKeys.has(key)) {
      classUrls.push({ type: "session", course: boundaries[i].slug, session: match[1] });
    }
  }
}

for (const key of publishedLectureKeys) {
  if (!catalogSessionKeys.has(key)) {
    throw new Error(`Published class lecture has no matching course session: ${key}`);
  }
}

const publishedSessionUrlCount = classUrls.filter((url) => url.type === "session").length;
if (publishedSessionUrlCount !== publishedLectureKeys.size) {
  throw new Error(
    `Sitemap lecture mismatch: expected ${publishedLectureKeys.size}, found ${publishedSessionUrlCount}`,
  );
}

// Individual /ai-engineering/<phase>/<lesson> pages mirror upstream MIT
// prose and are marked noIndex: true on their routes. Since 2026-12-21 the
// gateway hubs (/ai-engineering, /ai-engineering/lessons) are noindex and
// out of the sitemap too (see staticRoutes note): the whole mirror section
// stays available to learners but is no longer presented to Google as CEA
// content. /open-curriculum remains indexed as CEA's own curation page.
const aiLessonUrls = [];

const urls = [
  ...staticRoutes.map((path) => ({ loc: `${SITE_URL}${path}` })),
  ...aiLessonUrls,
  ...shopProductPaths.map((path) => ({ loc: `${SITE_URL}${path}` })),
  ...blogSlugs.map((slug) => ({ loc: `${SITE_URL}/blog/${slug}` })),
  ...classUrls
    .filter((url) => url.type === "course")
    .map((url) => ({ loc: `${SITE_URL}/classes/${url.course}` })),
  ...classUrls
    .filter((url) => url.type === "session")
    .map((url) => ({ loc: `${SITE_URL}/classes/${url.course}/${url.session}` })),
  // /tools/courses/<slug> workbenches are deliberately absent: each one
  // restates a /classes/<slug> course as a worksheet form, so indexing both
  // makes 22 duplicate programmatic pages. The workbenches stay live (they
  // are linked from the course pages) and are noindex on the route and in
  // metadata.ts; the course URL is the one Google should index.
];

const uniqueUrls = new Set(urls.map((url) => url.loc));
if (uniqueUrls.size !== urls.length)
  throw new Error("Duplicate URLs found while generating sitemap.xml");

// Do not manufacture lastmod dates or publish outline-only sessions as complete
// learning resources. A session enters the sitemap only when its lecture data
// exists in the academy lesson library.
const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((url) => `  <url>\n    <loc>${url.loc}</loc>\n  </url>`).join("\n")}
</urlset>
`;

writeFileSync(join(root, "public", "sitemap.xml"), xml);
console.log(
  `sitemap.xml written: ${urls.length} URLs (${aiLessonUrls.length} AI lessons, ${staticRoutes.length} static, ${blogSlugs.length} notes, ${classUrls.filter((url) => url.type === "course").length} courses, ${classUrls.filter((url) => url.type === "session").length} full class lectures; ${totalSessionCount - classUrls.filter((url) => url.type === "session").length} outline-only sessions excluded)`,
);
