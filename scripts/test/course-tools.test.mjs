import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { test } from "node:test";
import "../lib/ts-resolve.mjs";

const repoRoot = fileURLToPath(new URL("../../", import.meta.url));

const {
  calculateCampaignFunnel,
  calculateEngagementRate,
  calculateExposureValue,
  parseShutterSpeed,
  estimateVideoExportSize,
  calculateIpv4Subnet,
  calculateSupportPriority,
  buildTeachingRunSheet,
} = await import("../../src/lib/course-tools/calculators.ts");
const { auditCsv, parseCsv, MAX_CSV_CHARACTERS } =
  await import("../../src/lib/course-tools/csv-quality.ts");
const { COURSE_TOOLKITS } = await import("../../src/data/course-toolkits.ts");
const { allCourses } = await import("../../src/data/academy/catalog.ts");
const { buildCoursePracticeArtifact, missingRequiredToolkitFields, areToolkitSafetyGatesComplete } =
  await import("../../src/lib/course-tools/workbook.ts");

test("every current short course has a tailored, private course workbench", () => {
  assert.equal(COURSE_TOOLKITS.length, allCourses.length);
  assert.deepEqual(
    new Set(COURSE_TOOLKITS.map((toolkit) => toolkit.courseSlug)),
    new Set(allCourses.map((course) => course.slug)),
  );
  for (const toolkit of COURSE_TOOLKITS) {
    assert.equal(
      toolkit.courseTitle,
      allCourses.find((course) => course.slug === toolkit.courseSlug)?.title,
    );
    assert.ok(toolkit.fields.length >= 4, `${toolkit.courseSlug} needs a structured activity`);
    assert.ok(toolkit.qualityChecks.length >= 3, `${toolkit.courseSlug} needs a quality loop`);
    assert.ok(toolkit.relatedTools.length >= 1, `${toolkit.courseSlug} needs a related tool`);
    assert.ok(toolkit.privacyNote.length > 20);
    assert.ok(toolkit.relatedTools.every((tool) => tool.href.startsWith("/tools/")));
    assert.equal(new Set(toolkit.fields.map((field) => field.id)).size, toolkit.fields.length);
  }
});

test("manual and workbench routes are generated, guarded, styled, and de-indexed", () => {
  const routeManifest = readFileSync(join(repoRoot, "src/lib/next-compat/routes.gen.ts"), "utf8");
  const routeEntries = routeManifest.split(String.fromCharCode(10));
  const manualsRoute = routeEntries.find((line) =>
    line.includes('file: "manuals.$courseSlug.tsx"'),
  );
  const workbenchRoute = routeEntries.find((line) =>
    line.includes('file: "tools.courses.$courseSlug.tsx"'),
  );
  assert.ok(manualsRoute?.includes('path: "/manuals/$courseSlug"'));
  assert.ok(manualsRoute?.includes("noIndex: true"));
  assert.ok(workbenchRoute?.includes('path: "/tools/courses/$courseSlug"'));
  // Workbenches restate /classes/* courses as worksheet forms. Since
  // 2026-12-21 they are noindex and out of the sitemap (the course URL is
  // the indexed one) — see docs/adsense-cea-vs-grandtokyu-2026-12-21.md.
  assert.ok(workbenchRoute?.includes("noIndex: true"));

  for (const generatedRoute of [
    "src/app/(generated)/manuals/[courseSlug]/page.tsx",
    "src/app/(generated)/tools/courses/[courseSlug]/page.tsx",
  ]) {
    const page = readFileSync(join(repoRoot, generatedRoute), "utf8");
    assert.match(page, /generateStaticParams/);
    assert.match(page, /checkServerRoute/);
  }

  const sitemap = readFileSync(join(repoRoot, "public/sitemap.xml"), "utf8");
  for (const toolkit of COURSE_TOOLKITS) {
    assert.ok(
      !sitemap.includes(`https://www.cea.ng/tools/courses/${toolkit.courseSlug}<`),
      `${toolkit.courseSlug} workbench must stay out of the sitemap (duplicate of /classes/${toolkit.courseSlug})`,
    );
    assert.ok(
      sitemap.includes(`https://www.cea.ng/classes/${toolkit.courseSlug}<`),
      `${toolkit.courseSlug} course page is missing from the sitemap`,
    );
  }

  const globalStyles = readFileSync(join(repoRoot, "src/styles.css"), "utf8");
  const printStyles = readFileSync(
    join(repoRoot, "src/components/academy/course-manual.css"),
    "utf8",
  );
  assert.ok(globalStyles.includes("./components/academy/course-manual.css"));
  assert.match(printStyles, /@media print/);
});

test("practice worksheet requires required fields and any configured safety gates", () => {
  const toolkit = COURSE_TOOLKITS.find((entry) => entry.courseSlug === "cybersecurity");
  assert.ok(toolkit);
  assert.ok(missingRequiredToolkitFields(toolkit, {}).length > 0);
  assert.equal(areToolkitSafetyGatesComplete(toolkit, []), false);
  const completedChecks = toolkit.safetyGates.map((_, index) => `gate:${index}`);
  assert.equal(areToolkitSafetyGatesComplete(toolkit, completedChecks), true);
  const values = Object.fromEntries(
    toolkit.fields.map((field) => [field.id, `Practice: ${field.label}`]),
  );
  assert.deepEqual(missingRequiredToolkitFields(toolkit, values), []);
  const artifact = buildCoursePracticeArtifact({ toolkit, values, completedChecks });
  assert.match(artifact, /AUTHORIZED DEFENSIVE REVIEW PLAN/i);
  assert.match(artifact, /\[x\] This exercise is fictional or explicitly assigned/);
  assert.match(artifact, /not an invoice, diagnosis, security assessment/);
});

test("campaign funnel rates handle zero denominators and flag inconsistent counts", () => {
  const normal = calculateCampaignFunnel({
    reach: 1000,
    clicks: 100,
    leads: 20,
    conversions: 5,
    spendNgn: 10_000,
    revenueNgn: 25_000,
  });
  assert.equal(normal.clickThroughRatePercent, 10);
  assert.equal(normal.leadRatePercent, 20);
  assert.equal(normal.leadToConversionPercent, 25);
  assert.equal(normal.costPerLeadNgn, 500);
  assert.equal(normal.costPerConversionNgn, 2000);
  assert.equal(normal.returnOnAdSpend, 2.5);
  const zero = calculateCampaignFunnel({
    reach: 0,
    clicks: 2,
    leads: 3,
    conversions: 4,
    spendNgn: 0,
    revenueNgn: 0,
  });
  assert.equal(zero.clickThroughRatePercent, null);
  assert.equal(zero.costPerLeadNgn, 0);
  assert.equal(zero.returnOnAdSpend, null);
  assert.equal(zero.warnings.length, 3);
});

test("social engagement rate uses the selected denominator", () => {
  assert.deepEqual(
    calculateEngagementRate({ likes: 30, comments: 5, shares: 3, saves: 2, denominator: 1000 }),
    { engagements: 40, denominator: 1000, ratePercent: 4 },
  );
  assert.equal(
    calculateEngagementRate({ likes: 0, comments: 0, shares: 0, saves: 0, denominator: 0 })
      .ratePercent,
    null,
  );
});

test("photo exposure helper validates fractional shutter speeds and ISO", () => {
  assert.equal(parseShutterSpeed("1/125"), 1 / 125);
  assert.equal(parseShutterSpeed("0.008"), 0.008);
  assert.equal(parseShutterSpeed("0/0"), null);
  assert.ok(
    Math.abs(
      calculateExposureValue({ aperture: 4, shutterSeconds: 1 / 125, iso: 100 }) - Math.log2(2000),
    ) < 1e-10,
  );
  assert.equal(calculateExposureValue({ aperture: -1, shutterSeconds: 1, iso: 100 }), null);
});

test("video export estimate includes both bitrates and declared overhead", () => {
  const estimate = estimateVideoExportSize({
    durationMinutes: 10,
    videoBitrateMbps: 8,
    audioBitrateKbps: 192,
    overheadPercent: 5,
  });
  assert.ok(estimate);
  assert.equal(estimate.baseMegabytes, 614.4);
  assert.equal(estimate.megabytes, 645.12);
  assert.equal(estimate.gigabytes, 0.64512);
  assert.equal(
    estimateVideoExportSize({
      durationMinutes: 0,
      videoBitrateMbps: 8,
      audioBitrateKbps: 192,
      overheadPercent: 5,
    }),
    null,
  );
});

test("IPv4 subnet calculator handles /24, /31 and /32 and rejects invalid input", () => {
  const standard = calculateIpv4Subnet("192.168.10.34", 24);
  assert.ok(standard);
  assert.equal(standard.networkAddress, "192.168.10.0");
  assert.equal(standard.broadcastAddress, "192.168.10.255");
  assert.equal(standard.subnetMask, "255.255.255.0");
  assert.equal(standard.usableHosts, 254);
  assert.equal(standard.firstUsable, "192.168.10.1");
  assert.equal(standard.lastUsable, "192.168.10.254");
  const pointToPoint = calculateIpv4Subnet("192.0.2.1", 31);
  assert.equal(pointToPoint?.usableHosts, 2);
  assert.equal(pointToPoint?.firstUsable, "192.0.2.0");
  const one = calculateIpv4Subnet("203.0.113.7", 32);
  assert.equal(one?.usableHosts, 1);
  assert.equal(one?.firstUsable, "203.0.113.7");
  assert.equal(calculateIpv4Subnet("192.168.01.1", 24), null);
  assert.equal(calculateIpv4Subnet("256.1.1.1", 24), null);
  assert.equal(calculateIpv4Subnet("192.168.1.1", 33), null);
});

test("support triage and lesson run-sheet are bounded and deterministic", () => {
  assert.equal(calculateSupportPriority(3, 3), "P1");
  assert.equal(calculateSupportPriority(1, 1), "P4");
  assert.equal(calculateSupportPriority(0, 1), null);
  const plan = buildTeachingRunSheet(105);
  assert.ok(plan);
  assert.equal(
    plan.reduce((sum, block) => sum + block.minutes, 0),
    105,
  );
  assert.equal(plan.find((block) => block.id === "guided")?.minutes, 31);
  assert.equal(buildTeachingRunSheet(0), null);
  assert.equal(buildTeachingRunSheet(500), null);
});

test("CSV parser supports quoted values and rejects malformed or oversized input", () => {
  const parsed = parseCsv('name,note\r\n"Ayo","likes, commas"\r\n"Ada","said ""yes"""');
  assert.equal(parsed.ok, true);
  if (!parsed.ok) return;
  assert.deepEqual(parsed.rows, [
    ["name", "note"],
    ["Ayo", "likes, commas"],
    ["Ada", 'said "yes"'],
  ]);
  assert.equal(parseCsv('name,note\n"unfinished,value').ok, false);
  assert.equal(parseCsv("x".repeat(MAX_CSV_CHARACTERS + 1)).ok, false);
});

test("CSV audit trims, removes selected rows, reports missing values and neutralizes formulas", () => {
  const result = auditCsv("id,name,amount\n1, Ada ,10\n2,,=2+2\n2,,=2+2\n,,\n", {
    trimCells: true,
    removeBlankRows: true,
    removeExactDuplicates: true,
    neutralizeFormulas: true,
    requiredHeaders: ["id", "name"],
  });
  assert.ok("cleanedCsv" in result);
  if (!("cleanedCsv" in result)) return;
  assert.deepEqual(result.headers, ["id", "name", "amount"]);
  assert.equal(result.rowCount, 3);
  assert.equal(result.cleanedRowCount, 2);
  assert.equal(result.blankRowCount, 1);
  assert.equal(result.duplicateExactRows, 1);
  assert.equal(result.missingRequiredValues, 1);
  assert.equal(result.formulaRiskCells, 1);
  assert.match(result.cleanedCsv, /'\=2\+2/);
  assert.match(result.cleanedCsv, /Ada/);
  assert.deepEqual(result.rows[0], ["1", " Ada ", "10"]);
});

test("CSV audit makes blank and repeated headers distinct for review", () => {
  const result = auditCsv("name,name,\nAyo,Okafor,", {
    trimCells: true,
    removeBlankRows: true,
    removeExactDuplicates: false,
    neutralizeFormulas: true,
    requiredHeaders: [],
  });
  assert.ok("headers" in result);
  if (!("headers" in result)) return;
  assert.deepEqual(result.headers, ["name", "name (2)", "Column 3"]);
  assert.equal(result.raggedRows, 0);
});
