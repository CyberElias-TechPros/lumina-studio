import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const read = (rel) => fs.readFileSync(path.join(ROOT, rel), "utf8");

test("MotionController re-runs on SPA pathname transitions and preserves native heading text", () => {
  const controller = read("src/components/marketing/motion-controller.tsx");
  assert.match(controller, /usePathname\(\)/, "MotionController must subscribe to Next pathname");
  assert.match(controller, /\[pathname\]/, "MotionController effect must depend on pathname");
  assert.doesNotMatch(
    controller,
    /heading\.textContent\s*=\s*""/,
    "MotionController must never wipe heading textContent",
  );
  assert.doesNotMatch(
    controller,
    /window\.addEventListener\("pointermove"/,
    "Magnetic buttons must scope pointermove to element nodes instead of window",
  );
  assert.match(controller, /node\.addEventListener\("pointerenter"/);
});

test("ScrollExperience preserves native browser scroll momentum without Lenis wheel hijacking", () => {
  const scrollExp = read("src/components/marketing/scroll-experience.tsx");
  assert.doesNotMatch(scrollExp, /from\s+["']lenis["']/, "ScrollExperience must not import Lenis");
});

test("ThemeSync mirrors root layout THEME_SCRIPT to prevent marketing hydration FOUC", () => {
  const layout = read("src/app/layout.tsx");
  const themeSync = read("src/components/marketing/theme-sync.tsx");
  assert.match(layout, /localStorage\.getItem\("cea-marketing-theme"\)\s*===\s*"dark"/);
  assert.match(
    themeSync,
    /read\("cea-marketing-theme"\)\s*===\s*"dark"/,
    "ThemeSync must match layout.tsx light-first marketing default",
  );
});

test("apiFetch never silently falls back to mock data in live mode and supports Idempotency-Key", () => {
  const client = read("src/lib/api/client.ts");
  // After the `if (isMockMode)` guard returns, live mode must never call `getMock(`.
  const afterMockGuard = client.split("if (isMockMode)")[1].split("if (!env.apiUrl)")[1];
  const liveFetchBody = afterMockGuard.split("/* Mock registry")[0];
  assert.doesNotMatch(
    liveFetchBody,
    /getMock\(/,
    "Live API path must never silently serve mock fixtures on network errors",
  );
  assert.match(client, /"Idempotency-Key":\s*resolvedIdempotencyKey/);
});

test("marketing-shell uses pure oklch() color tokens and working marquee pause selectors", () => {
  const css = read("src/styles.css");
  const shellBlock = css.slice(
    css.indexOf(".marketing-shell {"),
    css.indexOf(":root {", css.indexOf(".dark .marketing-shell {")),
  );
  assert.doesNotMatch(
    shellBlock,
    /#[0-9a-fA-F]{3,8}/,
    ".marketing-shell and .dark .marketing-shell must use oklch() tokens instead of sRGB hex",
  );
  assert.match(shellBlock, /oklch\(/);
  assert.match(css, /\.cea-marquee:hover,\s*\n\.cea-marquee:focus-within/);
});

test("Solo-founder and beginner focus improvements stay wired into Admin, Student, and Home", () => {
  const adminHub = read("src/routes/app/admin/index.tsx");
  assert.match(adminHub, /<OwnerWorklist\s*\/>/, "Admin hub must render OwnerWorklist directly");
  assert.doesNotMatch(adminHub, /zero security alerts|All healthy/);

  const behavioralHub = read("src/routes/app/behavioral-design/index.tsx");
  assert.match(behavioralHub, /Learner Respect Charter/);
  assert.doesNotMatch(behavioralHub, /7 live experiments|3 wins this quarter/);

  const appShell = read("src/components/app/app-shell.tsx");
  assert.match(appShell, /mainNavItems\.slice\(0, 5\)/);
  assert.match(appShell, /Show all pages/);
  assert.match(appShell, /isInsideMoreRoute/);

  const home = read("src/routes/index.tsx");
  assert.match(home, /<FirstWinMiniLab\s*\/>/);
});
