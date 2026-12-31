import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "@/styles.css";
import AppProviders from "./providers";
import { PublicAnalytics } from "@/components/public-analytics";
import { ADSENSE_CLIENT, ADSENSE_SCRIPT_SRC } from "@/lib/tracking";
import { LOCAL_BUSINESS_LD, ORGANIZATION_LD, WEBSITE_LD } from "@/lib/seo";
import { SITE_URL } from "@/lib/site-url";

/**
 * HB Agency header-bidding wrapper (Prebid.js), served from the vendor's
 * CloudFront distribution. The bundle is pre-configured by the vendor with its
 * bidder adapters, timeout and waterfall; the site only loads it.
 *
 * Loaded from `<head>` on every page, after the Gatekeeper CMP, so the wrapper
 * can read the TCF consent string the CMP writes (HB Agency is IAB TCF vendor
 * 1431). It is an opaque, vendor-controlled bundle: the URL is pinned to the
 * file HB Agency issued for this domain, and the vendor can change its contents
 * at any time without a site deploy.
 */
const HB_AGENCY_PREBID_SRC =
  "https://d3u598arehftfk.cloudfront.net/prebid_hb_40928_46291.js";

const THEME_SCRIPT = `(function(){try{
  var workspace = /^\\/(app|portal|auth)(\\/|$)/.test(location.pathname);
  var root = document.documentElement;
  // The high-contrast light theme is opt-in and only meaningful on paper, so it
  // is applied first and suppresses the dark class. Doing this before paint is
  // the whole point: applying it in an effect means a visitor who needs the
  // readable theme gets a flash of the one they cannot read.
  var accessible = localStorage.getItem("cea-accessible") === "true";
  if (accessible) root.classList.add("is-accessible");
  if (workspace) {
    if (!accessible && localStorage.getItem("cea-theme") !== "light") root.classList.add("dark");
  } else {
    if (!accessible && localStorage.getItem("cea-marketing-theme") === "dark") root.classList.add("dark");
  }
  if (root.classList.contains("is-accessible")) root.setAttribute("data-theme", "accessible");
} catch (e) { /* keep light default on marketing pages */ }})();`;

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Cyber Elias Academy — Practical digital skills training in Port Harcourt",
    template: "%s | Cyber Elias Academy",
  },
  description:
    "A digital skills training centre in Port Harcourt. Short, practical computer courses: Office, computer basics, design, web, data entry and repairs.",
  applicationName: "Cyber Elias Academy",
  authors: [{ name: "Cyber Elias Academy" }],
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }, { url: "/favicon.ico" }],
    apple: "/apple-touch-icon.png",
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    title: "Cyber Elias Academy",
    description: "Practical computer and digital-skills training in Port Harcourt.",
    type: "website",
    siteName: "Cyber Elias Academy",
    locale: "en_NG",
    images: [{ url: "/og-default.png", alt: "Cyber Elias Academy" }],
  },
  twitter: { card: "summary_large_image" },
  other: {
    author: "Cyber Elias Academy",
    "google-adsense-account": ADSENSE_CLIENT,
    "mobile-web-app-capable": "yes",
    "apple-mobile-web-app-capable": "yes",
    "apple-mobile-web-app-status-bar-style": "default",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#022A68",
};

function StructuredData({ data }: { data: Record<string, unknown>[] }) {
  return (
    <>
      {data.map((item, index) => (
        <script
          key={`global-structured-data-${index}`}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(item).replace(/</g, "\\u003c") }}
        />
      ))}
    </>
  );
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        {/*
          This block is deliberately NOT consent-gated, and that is correct
          rather than an oversight. Order is the safety property, not presence:

          · Gatekeeper (first two) IS the consent platform. A CMP has to load
            before consent is known, otherwise it can never ask — and a site with
            no CMP cannot lawfully serve personalised ads in the EEA at all. It
            withholds vendor consent until the visitor answers.
          · HB Agency's Prebid wrapper and Google AdSense are ad tags that read
            the TCF string Gatekeeper writes. Under the IAB TCF pattern an ad tag
            may be present from first paint; what gates personalisation is the
            consent string the CMP has written before any ad request is made.
            Both therefore sit BELOW the CMP in document order, and
            `scripts/check-tracking-consent.mjs` fails the build if one is
            hoisted above it. `scripts/test/ad-head.test.mjs` asserts the order
            across every prerendered page.

          Ezoic's ad mediation was removed on 2026-12-30 (owner decision: the
          site monetises through HB Agency header bidding + AdSense instead).
          Gatekeeper stays because it is the consent platform, not an ad network.

          Anything that is NOT part of this CMP chain — Microsoft Clarity, GA4,
          ngadverts — stays out of <head> and goes through `src/lib/tracking.ts`
          or `src/lib/ads/`, which refuse to load without an explicit consent
          record.
        */}
        <script data-cfasync="false" src="https://cmp.gatekeeperconsent.com/min.js" />
        <script data-cfasync="false" src="https://the.gatekeeperconsent.com/cmp.min.js" />
        <script async src={HB_AGENCY_PREBID_SRC} itemProp="" />
        <script async src={ADSENSE_SCRIPT_SRC} crossOrigin="anonymous" itemProp="" />
        <link
          rel="preload"
          href="/fonts/bricolage-grotesque-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          itemProp=""
        />
        <link
          rel="preload"
          href="/fonts/geist-var.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
          itemProp=""
        />
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
        <noscript>
          <style>{`[data-arrival]{display:none !important}
main,main *{opacity:1 !important;filter:none !important}
main [style*="translateY"],main [style*="translateX"]{transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <StructuredData data={[ORGANIZATION_LD, LOCAL_BUSINESS_LD, WEBSITE_LD]} />
        <AppProviders>{children}</AppProviders>
        <PublicAnalytics />
      </body>
    </html>
  );
}
