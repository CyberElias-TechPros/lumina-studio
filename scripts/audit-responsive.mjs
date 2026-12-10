/**
 * Responsive audit — does any built page contain something that cannot fit a
 * 320px screen?
 *
 * Layout bugs are invisible to the type checker and to a desktop screenshot, so
 * they survive review until somebody opens the site on a cheap phone. This walks
 * every prerendered page in `.next/server/app`, rebuilds a minimal DOM with
 * ancestor context, and flags the handful of patterns that actually cause
 * sideways scroll or crushed content:
 *
 *   fixed-width     a `w-[Npx]` / `min-w-[Npx]` wider than the narrowest screen,
 *                   with no scrollable or clipping ancestor to hold it.
 *   table-no-scroll a <table> with no overflow container — the classic culprit,
 *                   because a table refuses to shrink below its content.
 *   pre-no-scroll   a <pre> with the same problem; code cannot wrap politely.
 *   grid-cramped    an unprefixed `grid-cols-3..9` holding real text, so the
 *                   cells are 60-90px wide on a phone.
 *   nowrap-overflow `whitespace-nowrap` on a label long enough to push its
 *                   container wider than the screen.
 *
 * Usage:
 *   npm run audit:responsive              # report, exit 0
 *   npm run audit:responsive -- --strict  # exit 1 on findings
 *   npm run audit:responsive -- --verbose # list every occurrence
 *
 * Run it after `npm run build`; before that there are no pages to read.
 */

import { readdir, readFile } from "node:fs/promises";
import path from "node:path";

const ROOT = path.join(process.cwd(), ".next", "server", "app");
const STRICT = process.argv.includes("--strict");
const VERBOSE = process.argv.includes("--verbose");

const VOID_TAGS = new Set([
  "area",
  "base",
  "br",
  "col",
  "embed",
  "hr",
  "img",
  "input",
  "link",
  "meta",
  "param",
  "source",
  "track",
  "wbr",
  "path",
  "circle",
  "rect",
  "line",
  "polyline",
  "polygon",
  "ellipse",
  "stop",
  "use",
]);
const RAW_TEXT_TAGS = new Set(["script", "style"]);

const SCROLL =
  /(^|\s)(overflow-x-auto|overflow-x-scroll|overflow-auto|overflow-scroll|overflow-hidden|overflow-x-hidden|overflow-x-clip)(\s|$)/;
const TAG = /<(\/?)([a-zA-Z][\w:-]*)((?:"[^"]*"|'[^']*'|[^>"'])*?)(\/?)>/g;

/** Minimal DOM: enough for ancestor checks and text length, no CSS engine. */
function parse(html) {
  const root = { tag: "#root", cls: "", children: [], parent: null };
  let current = root;
  let lastIndex = 0;

  const pushText = (text) => {
    // React writes `<!-- -->` between adjacent text nodes; it is markup, not copy.
    const cleaned = text.replace(/<!--[\s\S]*?-->/g, "");
    if (cleaned)
      current.children.push({
        tag: "#text",
        text: cleaned,
        children: [],
        parent: current,
        cls: "",
      });
  };

  TAG.lastIndex = 0;
  let match;
  while ((match = TAG.exec(html))) {
    pushText(html.slice(lastIndex, match.index));
    lastIndex = TAG.lastIndex;
    const [, closing, rawTag, attrs, selfClose] = match;
    const tag = rawTag.toLowerCase();

    if (closing) {
      let node = current;
      while (node && node.tag !== tag) node = node.parent;
      if (node && node.parent) current = node.parent;
      continue;
    }

    const classMatch = attrs.match(/\bclass="([^"]*)"/);
    const styleMatch = attrs.match(/\bstyle="([^"]*)"/);
    const node = {
      tag,
      cls: classMatch ? classMatch[1] : "",
      style: styleMatch ? styleMatch[1] : "",
      children: [],
      parent: current,
    };
    current.children.push(node);

    if (RAW_TEXT_TAGS.has(tag)) {
      const close = html.toLowerCase().indexOf(`</${tag}`, TAG.lastIndex);
      if (close !== -1) {
        const end = html.indexOf(">", close);
        TAG.lastIndex = end + 1;
        lastIndex = TAG.lastIndex;
      }
      continue;
    }
    if (!selfClose && !VOID_TAGS.has(tag)) current = node;
  }
  pushText(html.slice(lastIndex));
  return root;
}

function textOf(node) {
  if (node.tag === "#text") return node.text;
  let out = "";
  for (const child of node.children) out += textOf(child);
  return out;
}

function ancestorHas(node, predicate) {
  let parent = node.parent;
  while (parent) {
    if (predicate(parent)) return true;
    parent = parent.parent;
  }
  return false;
}

const hasScrollAncestor = (node) => ancestorHas(node, (n) => SCROLL.test(n.cls));

function widths(cls) {
  const out = [];
  const re = /\b(?:w|min-w)-\[(\d+(?:\.\d+)?)(px|rem)\]/g;
  let m;
  while ((m = re.exec(cls))) {
    const n = Number(m[1]);
    out.push({ token: m[0], px: m[2] === "rem" ? n * 16 : n });
  }
  return out;
}

const RULES = {
  "fixed-width": (node, report) => {
    for (const { token, px } of widths(node.cls)) {
      if (px < 321) continue;
      if (hasScrollAncestor(node)) continue;
      report(token);
    }
  },
  "table-no-scroll": (node, report) => {
    if (node.tag === "table" && !hasScrollAncestor(node)) report("<table>");
  },
  "pre-no-scroll": (node, report) => {
    if (node.tag === "pre" && !hasScrollAncestor(node)) report("<pre>");
  },
  "grid-cramped": (node, report) => {
    const grid = node.cls.match(/(^|\s)(?![a-z]{2}:)grid-cols-([3-9])(\s|$)/);
    if (!grid) return;
    if (/(^|\s)(sm|md|lg|xl|2xl):grid-cols-/.test(node.cls)) return;
    // Icon swatches and dot meters read as empty; prose in three columns at
    // 320px does not. Only the second kind is a defect.
    const text = textOf(node).replace(/\s+/g, " ").trim();
    if (text.length < 40) return;
    report(`grid-cols-${grid[2]} holding ${text.length} chars`);
  },
  "long-word-heading": (node, report) => {
    if (!/^h[1-4]$/.test(node.tag)) return;
    const longest = textOf(node)
      .split(/\s+/)
      .reduce((max, word) => (word.length > max.length ? word : max), "");
    // Headings inherit `overflow-wrap: break-word`, so a single long token
    // wraps rather than overflows. Only a pathological one is worth reporting.
    if (longest.length <= 26) return;
    report(`"${longest.slice(0, 30)}" (${longest.length} chars)`);
  },
  "inline-width": (node, report) => {
    const style = node.style || "";
    const match = style.match(/(?:^|;)\s*(?:min-)?width:\s*(\d+)px/);
    if (!match) return;
    if (Number(match[1]) < 321) return;
    if (hasScrollAncestor(node)) return;
    report(`style width ${match[1]}px`);
  },
  "fixed-type": (node, report) => {
    const sizes = [...node.cls.matchAll(/(^|\s)(?![a-z]{2}:)text-\[(\d+(?:\.\d+)?)px\]/g)];
    for (const size of sizes) {
      if (Number(size[2]) < 30) continue;
      if (/(^|\s)(sm|md|lg|xl|2xl):text-\[/.test(node.cls)) continue;
      report(`${size[0].trim()} with no breakpoint variant`);
    }
  },
  "nowrap-overflow": (node, report) => {
    if (!/(^|\s)whitespace-nowrap(\s|$)/.test(node.cls)) return;
    const text = textOf(node).replace(/\s+/g, " ").trim();
    // Rough width: ~7.2px per character at the 13-14px these labels use, plus
    // the 32px of horizontal padding a pill or button carries. Only a label
    // that cannot fit the 288px of content a 320px screen leaves is a defect.
    if (text.length * 7.2 + 32 <= 288) return;
    report(`~${Math.round(text.length * 7.2 + 32)}px: "${text.slice(0, 48)}"`);
  },
};

async function pages(dir, out = []) {
  let entries;
  try {
    entries = await readdir(dir, { withFileTypes: true });
  } catch {
    return out;
  }
  for (const entry of entries) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) await pages(full, out);
    else if (entry.name.endsWith(".html")) out.push(full);
  }
  return out;
}

const files = await pages(ROOT);
if (files.length === 0) {
  console.log("responsive audit: no built pages found — run `npm run build` first");
  process.exit(0);
}

const findings = [];
for (const file of files) {
  const route =
    "/" +
    path
      .relative(ROOT, file)
      .replace(/\.html$/, "")
      .replace(/(^|\/)index$/, "");
  const root = parse(await readFile(file, "utf8"));

  const walk = (node) => {
    for (const [rule, check] of Object.entries(RULES)) {
      check(node, (detail) => findings.push({ rule, route, detail }));
    }
    for (const child of node.children) walk(child);
  };
  walk(root);
}

if (findings.length === 0) {
  console.log(`responsive audit: ${files.length} pages, no layout defects found`);
  process.exit(0);
}

const byRule = new Map();
for (const finding of findings) {
  if (!byRule.has(finding.rule)) byRule.set(finding.rule, []);
  byRule.get(finding.rule).push(finding);
}

for (const [rule, list] of [...byRule.entries()].sort((a, b) => b[1].length - a[1].length)) {
  const routes = new Set(list.map((f) => f.route));
  console.log(`${rule}: ${list.length} on ${routes.size} page(s)`);
  for (const item of VERBOSE ? list : list.slice(0, 5)) {
    console.log(`  ${item.route} — ${item.detail}`);
  }
  if (!VERBOSE && list.length > 5) console.log(`  …and ${list.length - 5} more (--verbose)`);
}

console.log(`\nresponsive audit: ${files.length} pages scanned, ${findings.length} finding(s)`);
if (STRICT) process.exit(1);
