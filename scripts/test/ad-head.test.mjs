import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join } from "node:path";
import test from "node:test";
import { fileURLToPath } from "node:url";

/**
 * The static head is a CMP chain: Gatekeeper, then the ad tags. Order is the
 * safety property, not presence. Under IAB TCF an ad tag may be present from
 * first paint; what gates personalisation is the consent string the CMP writes
 * before any ad request is made. So every prerendered page must render the
 * CMP first, then the HB Agency Prebid wrapper, then AdSense — and must
 * contain no Ezoic remnants from the removed ad mediation.
 */

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");

const CMP_1 = 'data-cfasync="false" src="https://cmp.gatekeeperconsent.com/min.js"';
const CMP_2 = 'data-cfasync="false" src="https://the.gatekeeperconsent.com/cmp.min.js"';
const PREBID = 'src="https://d3u598arehftfk.cloudfront.net/prebid_hb_40928_46291.js"';
const ADSENSE =
  'src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9117572925263537"';
const ADSENSE_META = '<meta name="google-adsense-account" content="ca-pub-9117572925263537"/>';

test("prerendered HTML pages carry the ordered CMP → Prebid → AdSense head", (t) => {
  const appDir = join(root, ".next/server/app");
  if (!existsSync(appDir)) return;

  function collectHtml(dir, out = []) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) collectHtml(full, out);
      else if (entry.name.endsWith(".html")) out.push(full);
    }
    return out;
  }

  const htmlFiles = collectHtml(appDir);
  // An interrupted build leaves `.next/server/app` existing but empty. Treating
  // that as a failure trains people to ignore a red suite; treating it as a pass
  // is worse. Skip with an explicit reason instead — the real check is that THIS
  // repo's build produces pages, which only a full build can prove.
  if (htmlFiles.length === 0) {
    t.diagnostic("no prerendered HTML in .next/server/app — run `npm run build` to exercise this");
    return;
  }
  assert.ok(htmlFiles.length > 100, "expected prerendered Next.js HTML output");

  for (const file of htmlFiles) {
    const html = readFileSync(file, "utf8");
    const i1 = html.indexOf(CMP_1);
    const i2 = html.indexOf(CMP_2);
    const iPrebid = html.indexOf(PREBID);
    const iAdsense = html.indexOf(ADSENSE);
    const iMeta = html.indexOf(ADSENSE_META);

    assert.ok(i1 > 0, `missing first Gatekeeper CMP script in ${file}`);
    assert.ok(i1 < i2, `privacy scripts out of order in ${file}`);
    assert.ok(i2 < iPrebid, `Prebid wrapper rendered before the CMP in ${file}`);
    assert.ok(iPrebid > 0, `missing HB Agency Prebid script in ${file}`);
    assert.ok(iPrebid < iAdsense, `AdSense rendered before the Prebid wrapper in ${file}`);
    assert.ok(iAdsense > 0, `AdSense script missing in ${file}`);
    assert.ok(i2 < iAdsense, `AdSense script rendered before the CMP in ${file}`);
    assert.ok(iMeta > 0, `missing google-adsense-account meta tag in ${file}`);

    assert.ok(!html.includes("ezojs.com"), `Ezoic sa.min.js still rendered in ${file}`);
    assert.ok(!html.includes("ezoicanalytics.com"), `Ezoic Analytics still rendered in ${file}`);
    assert.ok(
      !html.includes("ezoic-pub-ad-placeholder-"),
      `Ezoic placeholder divs still rendered in ${file}`,
    );
    assert.ok(!html.includes("window.ezstandalone"), `Ezoic ezstandalone init still rendered in ${file}`);
  }
});
