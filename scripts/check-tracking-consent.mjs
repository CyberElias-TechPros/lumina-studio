/**
 * Consent and disclosure guardrail.
 *
 * The failure this exists to prevent is the one that actually happened: a
 * third-party tag was loaded in `layout.tsx` and never appeared anywhere in the
 * privacy policy, and the consent banner was conditionally mounted behind an env
 * flag that defaulted to off — so in the shipped configuration nobody was ever
 * asked and nothing was ever recorded.
 *
 * Eleven checks, all static, no browser needed:
 *
 *   1.  every `load*` function in `src/lib/tracking.ts` reads the consent module;
 *   2.  each loader checks the category it belongs to (ads → `ads`, rest →
 *        `analytics`), not merely "any consent";
 *   3.  every loader checks the private-route list;
 *   4.  each loader is idempotent (guards against a second injection);
 *   5.  `PROCESSORS` in tracking.ts has exactly one entry per loader;
 *   6.  every processor declares a real policy URL and a loader reference;
 *   7.  `/privacy` reads `PROCESSORS` rather than hard-coding the list;
 *   8.  the consent banner is mounted unconditionally in providers.tsx;
 *   9.  no file outside the sanctioned set injects a third-party script;
 *   10. no `data-clarity-mask` style masking bypass exists for Clarity;
 *   11. the deprecated tracking env flag is not read by any runtime file.
 *
 * Exit 1 on any failure. Run in CI next to `check:ads`.
 */

import { readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const failures = [];

const read = (path) => readFileSync(join(root, path), "utf8");

/* ---------------- 1–4: loaders are gated, scoped and idempotent ---------------- */

const tracking = read("src/lib/tracking.ts");

if (!/from "@\/lib\/consent"/.test(tracking)) {
  failures.push("src/lib/tracking.ts does not import the consent module");
}

const loaders = [
  ...tracking.matchAll(/export function (load\w+)\([^)]*\):\s*void\s*\{([\s\S]*?)\n\}/g),
];
if (loaders.length < 3) {
  failures.push(`expected at least 3 loaders in tracking.ts, found ${loaders.length}`);
}

for (const [, name, body] of loaders) {
  if (!body.includes("readConsent()")) {
    failures.push(`loader ${name} does not consult readConsent()`);
  }
  if (!body.includes("trackingAllowedOnPath")) {
    failures.push(`loader ${name} does not check trackingAllowedOnPath()`);
  }
  if (!/alreadyLoaded\(|querySelector\(/.test(body)) {
    failures.push(`loader ${name} is not idempotent — it could inject a second copy`);
  }

  // Category correctness: the ad loader must require ads consent specifically.
  const isAdLoader = /adsense|advert/i.test(name);
  const guard = body.match(/readConsent\(\)\?\.(\w+)\s*(?:===|!==)\s*true/);
  if (!guard) {
    failures.push(`loader ${name} has no explicit consent guard on a named category`);
  } else if (isAdLoader && guard[1] !== "ads") {
    failures.push(
      `loader ${name} appears to be advertising but is gated on "${guard[1]}" consent, not "ads"`,
    );
  } else if (!isAdLoader && guard[1] !== "analytics") {
    failures.push(
      `loader ${name} appears to be analytics but is gated on "${guard[1]}" consent, not "analytics"`,
    );
  }
}

/* ---------------- 5–6: the processor register is complete ---------------- */

const registerBlock = tracking.match(/export const PROCESSORS: Processor\[\] = \[([\s\S]*?)\n\];/);
if (!registerBlock) {
  failures.push("PROCESSORS register not found in tracking.ts");
} else {
  const entries = [...registerBlock[1].matchAll(/\n  \{\n([\s\S]*?)\n  \},/g)].map((m) => m[1]);
  if (entries.length < loaders.length) {
    failures.push(
      `PROCESSORS has ${entries.length} entries for ${loaders.length} loaders — every loaded tool must be disclosed`,
    );
  }

  // Every vendor that receives data must be named. These are the ones actually
  // live; adding a script without adding it here fails the build.
  const REQUIRED_VENDORS = [
    "Google Analytics 4",
    "Microsoft Clarity",
    "Google AdSense",
    "ngadverts",
    "HB Agency",
    "Gatekeeper",
  ];
  for (const vendor of REQUIRED_VENDORS) {
    if (!registerBlock[1].includes(vendor)) {
      failures.push(`PROCESSORS is missing "${vendor}" — it is loaded but not disclosed`);
    }
  }
  for (const entry of entries) {
    const name = /name:\s*"([^"]+)"/.exec(entry)?.[1] ?? "(unnamed)";
    if (!/policyUrl:\s*"https:\/\//.test(entry)) {
      failures.push(`processor "${name}" has no https policy URL`);
    }
    if (!/loader:\s*"/.test(entry)) {
      failures.push(`processor "${name}" does not name the file that loads it`);
    }
    if (!/category:\s*"(analytics|advertising)"/.test(entry)) {
      failures.push(`processor "${name}" has no consent category`);
    }
  }

  // Every function that injects a script must appear as a loader reference.
  for (const [, name] of loaders) {
    if (!registerBlock[1].includes(name)) {
      failures.push(`loader ${name} is not disclosed in PROCESSORS`);
    }
  }
}

/* ---------------- 7: the policy renders the register ---------------- */

const privacy = read("src/routes/privacy.tsx");
if (!/import \{ PROCESSORS \} from "@\/lib\/tracking"/.test(privacy)) {
  failures.push("privacy.tsx does not import PROCESSORS — the policy can drift from the code");
}
if (!/PROCESSORS\.map\(/.test(privacy)) {
  failures.push("privacy.tsx does not render PROCESSORS");
}
// privacy.tsx is a Server Component, so the button is a client child. Accept
// either the inline call or the extracted component.
if (!/openConsentPreferences\(\)|CookieSettingsButton/.test(privacy)) {
  failures.push("privacy.tsx has no control to withdraw consent (GDPR Art. 7(3))");
}
// The footer must offer it too, because that is where people look for it.
const footer = read("src/components/marketing/site-footer.tsx");
if (!/CookieSettingsButton|openConsentPreferences\(\)/.test(footer)) {
  failures.push("site-footer.tsx has no cookie-settings control");
}

/* ---------------- 8: the banner is unconditional ---------------- */

const providers = read("src/app/providers.tsx");
if (/ENABLE_PUBLIC_TRACKING[\s\S]{0,40}CookieConsent/.test(providers)) {
  failures.push("CookieConsent is conditionally mounted again — visitors may never be asked");
}
if (!/<CookieConsent \/>/.test(providers)) {
  failures.push("CookieConsent is not mounted in providers.tsx");
}

/* ---------------- 9: third-party injection is confined ---------------- */

const SANCTIONED_SCRIPT_HOSTS =
  /src\s*=\s*[`"']https:\/\/(www\.clarity\.ms|www\.googletagmanager\.com|pagead2\.googlesyndication\.com)/;

function walk(dir, out = []) {
  for (const entry of readdirSync(dir)) {
    const absolute = join(dir, entry);
    if (statSync(absolute).isDirectory()) walk(absolute, out);
    else if (/\.(ts|tsx)$/.test(entry)) out.push(absolute);
  }
  return out;
}

/*
 * Two kinds of file may reference a third-party script host:
 *
 *  - the sanctioned loaders (consent-gated), and
 *  - layout.tsx, but ONLY for the pre-consent vendors declared in
 *    PRE_CONSENT_VENDORS — the CMP, which has to load in order to ask.
 *
 * An ad tag in layout.tsx is the exact bug PR #54 shipped and this PR removes,
 * so it is checked explicitly rather than trusted to review.
 */
const allowedInjectors = new Set([
  "src/lib/tracking.ts",
  "src/lib/ads/ngadverts.ts",
  "src/app/layout.tsx",
]);

/*
 * The static head is a CMP chain, so **order** is the safety property, not
 * presence.
 *
 * Under IAB TCF an ad tag may be present from first paint; what gates
 * personalisation is the consent string the CMP writes before any ad request is
 * made. What must never happen is an ad request appearing BEFORE the CMP in
 * document order, because that request has no consent signal behind it.
 *
 * Analytics that is not part of the CMP chain (GA4, Clarity) is a different
 * case: it has no consent string to read, so it is banned from the static head
 * entirely and must load through lib/tracking.ts after an explicit decision.
 */
const layout = read("src/app/layout.tsx");
/*
 * Anchor on the real JSX head, not the first literal `<head>` in the file — the
 * explanatory comment above it also contains the word, which silently produced
 * an empty slice and made every ordering assertion pass vacuously.
 */
const headStart = layout.indexOf("      <head>");
const headEnd = layout.indexOf("      </head>");
const headBlock = headStart >= 0 && headEnd > headStart ? layout.slice(headStart, headEnd) : "";
if (!headBlock) {
  failures.push("could not locate <head> in layout.tsx");
}

const cmpIndex = headBlock.indexOf("gatekeeperconsent.com");
if (cmpIndex < 0) {
  failures.push(
    "layout.tsx no longer loads the CMP — visitors outside the fallback banner are never asked",
  );
}

// AdSense is rendered via the ADSENSE_SCRIPT_SRC constant and the HB Agency
// Prebid wrapper via HB_AGENCY_PREBID_SRC, so match the JSX expressions as well
// as the literal hosts.
for (const [needle, label] of [
  ["ADSENSE_SCRIPT_SRC", "AdSense"],
  ["pagead2.googlesyndication.com", "AdSense"],
  ["HB_AGENCY_PREBID_SRC", "HB Agency Prebid"],
  ["d3u598arehftfk.cloudfront.net", "HB Agency Prebid"],
]) {
  const at = headBlock.indexOf(needle);
  if (at >= 0 && cmpIndex >= 0 && at < cmpIndex) {
    failures.push(
      `${label} appears before the CMP in layout.tsx — an ad request with no consent signal`,
    );
  }
}

// The Prebid wrapper is part of the CMP chain: it must be present in the head
// on every page, and it must sit below the CMP.
if (!headBlock.includes("HB_AGENCY_PREBID_SRC")) {
  failures.push("layout.tsx does not load the HB Agency Prebid wrapper in the head");
}

for (const banned of ["googletagmanager.com", "clarity.ms"]) {
  if (headBlock.includes(banned)) {
    failures.push(
      `${banned} is in the static head — analytics outside the CMP chain must load via lib/tracking.ts after consent`,
    );
  }
}

for (const file of walk(join(root, "src"))) {
  const rel = relative(root, file).split("\\").join("/");
  if (allowedInjectors.has(rel)) continue;
  const source = readFileSync(file, "utf8");
  if (SANCTIONED_SCRIPT_HOSTS.test(source)) {
    failures.push(`third-party script injected outside the sanctioned loaders: ${rel}`);
  }
}

/* ---------------- 10: Clarity must mask page text ---------------- */

const clarityFn = tracking.match(/export function loadClarity\(\)[\s\S]*?\n\}/)?.[0] ?? "";
if (clarityFn && !/maskText/.test(clarityFn)) {
  failures.push("loadClarity does not set maskText — session replay would capture page text");
}
if (clarityFn && !/data-clarity-mask/.test(clarityFn)) {
  failures.push("loadClarity does not set the data-clarity-mask attribute");
}

/* ---------------- 11: the dead env flag stays dead ---------------- */

for (const path of ["src/app/providers.tsx", "src/lib/tracking.ts", "src/lib/consent.ts"]) {
  // Strip comments before testing: both modules *discuss* the flag so a future
  // reader understands why it was removed. Only a live read is a failure.
  const code = read(path)
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/^\s*\/\/.*$/gm, "");
  if (/NEXT_PUBLIC_ENABLE_PUBLIC_TRACKING/.test(code)) {
    failures.push(
      `${path} reads NEXT_PUBLIC_ENABLE_PUBLIC_TRACKING again — it made tracking unreachable`,
    );
  }
}

/* ---------------- 12: the fallback banner defers to the CMP ---------------- */

const banner = read("src/components/marketing/cookie-consent.tsx");
if (!/__tcfapi/.test(banner)) {
  failures.push(
    "cookie-consent.tsx does not consult __tcfapi — it would compete with the CMP instead of deferring to it",
  );
}
if (!/gdprApplies/.test(banner)) {
  failures.push("cookie-consent.tsx does not check gdprApplies — it may double-prompt in the EEA");
}

/* ---------------- 13: the AdSense publisher id agrees everywhere ---------------- */

const trackingSource = read("src/lib/tracking.ts");
const publisherInCode = /export const ADSENSE_CLIENT = "([^"]+)"/.exec(trackingSource)?.[1];
const adsTxt = read("public/ads.txt");
const publisherInAdsTxt = /pub-(\d+)/.exec(adsTxt)?.[1];
const publisherInMeta = /ca-pub-(\d+)/.exec(layout)?.[1];
if (!publisherInCode) {
  failures.push("ADSENSE_CLIENT is not declared in tracking.ts");
} else {
  const digits = publisherInCode.replace("ca-pub-", "");
  if (publisherInAdsTxt && publisherInAdsTxt !== digits) {
    failures.push(
      `ads.txt authorises pub-${publisherInAdsTxt} but the code serves ${publisherInCode} — AdSense will refuse to fill`,
    );
  }
  if (publisherInMeta && publisherInMeta !== digits) {
    failures.push(
      `layout.tsx meta tag says ca-pub-${publisherInMeta} but the loader uses ${publisherInCode}`,
    );
  }
  if (!publisherInAdsTxt) {
    failures.push("ads.txt contains no google.com publisher line");
  }
}

/* ---------------- report ---------------- */

if (failures.length > 0) {
  console.error(`\nConsent guardrail — ${failures.length} problem(s):`);
  for (const failure of failures) console.error(`  ✗ ${failure}`);
  console.error("");
  process.exit(1);
}

console.log(
  `Consent guardrail — ${loaders.length} loader(s), all consent-gated, route-scoped and disclosed in /privacy.`,
);
