import type { Metadata } from "next";
import { blogPosts } from "@/data/blog";
import { findCourse, findSession, formatFee } from "@/data/academy";
import { getDigitalProduct } from "@/data/digital-products";
import { getCourseToolkit } from "@/data/course-toolkits";
import { SITE_URL } from "@/lib/site-url";
import { AI_LESSON_INDEX } from "@/data/ai-lessons-index.generated";
import { routeManifest, normalizeRoutePath, type RouteManifestEntry } from "./routes.gen";

const SITE_NAME = "Cyber Elias Academy";
const SITE_ORIGIN = SITE_URL;
const DEFAULT_DESCRIPTION =
  "A digital skills training centre in Port Harcourt. Short, practical computer and workplace-digital courses.";

type RouteSeo = {
  title: string;
  description: string;
  image?: string;
  type?: string;
  noIndex?: boolean;
};

function humanizeRoute(entry: RouteManifestEntry): string {
  const parts = normalizeRoutePath(entry.path)
    .split("/")
    .filter(Boolean)
    .map((part) => part.replace(/^\$/, "").replace(/[-_]/g, " "));
  const label = parts.length
    ? parts.map((part) => part.replace(/\b\w/g, (char) => char.toUpperCase())).join(" · ")
    : SITE_NAME;
  return `${label} — ${SITE_NAME}`;
}

function routeSeo(
  pathname: string,
  entry: RouteManifestEntry,
  params: Record<string, string>,
): RouteSeo {
  const seo: RouteSeo = {
    title: entry.title ?? humanizeRoute(entry),
    description: entry.description ?? DEFAULT_DESCRIPTION,
    type: entry.type ?? "website",
    image: entry.image ?? undefined,
    // Start from what the route itself declared. Every branch below may narrow
    // this further, but none may silently re-enable indexing: a route that says
    // noindex in its own head() is making a deliberate statement, and the site's
    // own diagnostics page is the case that proved it was being ignored.
    noIndex: entry.noIndex === true ? true : undefined,
  };

  if (pathname.startsWith("/blog/") && params.slug) {
    const post = blogPosts.find((candidate) => candidate.slug === params.slug);
    if (post) {
      seo.title = `${post.seoTitle ?? post.title} — ${SITE_NAME}`;
      seo.description = post.seoDescription ?? post.excerpt;
      seo.image = post.cover;
      seo.type = "article";
    }
  }

  if (pathname.startsWith("/classes/") && params.courseSlug) {
    const match = params.sessionSlug
      ? findSession(params.courseSlug, params.sessionSlug)
      : undefined;
    const course = match?.course ?? findCourse(params.courseSlug);
    if (course) {
      if (match) {
        const lecture = match.session.lecture;
        seo.title = `${course.title} — Session ${match.session.number}: ${match.session.title} — ${SITE_NAME}`;
        seo.description =
          lecture?.summary ??
          `Session outline for ${course.title} session ${match.session.number}: ${match.session.topics.slice(0, 6).join(", ")}.`;
        seo.type = lecture ? "article" : "website";
        seo.noIndex = !lecture;
      } else if (!params.sessionSlug) {
        seo.title = `${course.title} — ${course.weeks}-Week Practical Course at ${SITE_NAME}`;
        seo.description = `${course.hook} ${formatFee(course.fee)}, ${course.weeks} weeks, ${course.sessions.length} practical sessions. Course pages show the published notes, session outlines and requirements.`;
      } else {
        seo.noIndex = true;
      }
    }
  }

  if (pathname.startsWith("/manuals/") && params.courseSlug) {
    const course = findCourse(params.courseSlug);
    if (course) {
      seo.title = `${course.title} Course Manual and Practice Guide — ${SITE_NAME}`;
      seo.description = `${course.hook} Complete ${course.weeks}-week manual with ${course.sessions.length} class chapters, practice, teaching notes and assessment rubrics.`;
      seo.type = "article";
      seo.noIndex = true;
    }
  }

  if (pathname.startsWith("/tools/courses/") && params.courseSlug) {
    const toolkit = getCourseToolkit(params.courseSlug);
    if (toolkit) {
      seo.title = `${toolkit.courseTitle} Course Practice Workbench — ${SITE_NAME}`;
      seo.description = toolkit.description;
      seo.type = "website";
    }
    // One-way, like /manuals/* above: a workbench restates its /classes/*
    // course as a worksheet form. Indexing both URLs for one course reads
    // as programmatic duplication, so the workbench is noindex (the route
    // also declares noIndex: true); /classes/<slug> is the indexed URL.
    seo.noIndex = true;
  }

  // AdSense de-indexing, 2026-12-21 (docs/adsense-cea-vs-grandtokyu-2026-12-21.md).
  // These surfaces stay live for learners but must not be presented to
  // Google as authored CEA content: the AI mirror hubs advertise a full
  // unrewritten third-party course; /shop renders the supplier-feed gadget
  // catalogue; /products is off-mission profiles behind a ~50-word hub.
  // Their routes also declare noIndex: true — this branch keeps the adapter
  // honest even if a route head is later edited carelessly.
  if (
    pathname === "/ai-engineering" ||
    pathname === "/ai-engineering/lessons" ||
    pathname === "/shop" ||
    pathname === "/shop/gadgets" ||
    pathname === "/products" ||
    pathname.startsWith("/products/")
  ) {
    seo.noIndex = true;
  }

  if (pathname.startsWith("/ai-engineering/") && params.phase && params.lesson) {
    const lesson = AI_LESSON_INDEX.find(
      (candidate) => candidate.phase === params.phase && candidate.lesson === params.lesson,
    );
    if (lesson) {
      seo.title = `${lesson.title} — AI Engineering from Scratch`;
      seo.description = `Free, MIT-licensed lesson from AI Engineering from Scratch: ${lesson.title}.${
        lesson.minutes ? ` ~${lesson.minutes} minutes,` : ""
      } hands-on, hosted in full by CEA.`;
      seo.type = "article";
    }
    seo.noIndex = true;
  }

  if (pathname.startsWith("/shop/") && params.slug) {
    const product = getDigitalProduct(params.slug);
    if (product) {
      seo.title = `${product.title} — ${SITE_NAME} shop`;
      seo.description = product.shortDescription;
      seo.image = product.image;
      seo.type = "product";
      if (pathname.endsWith("/checkout") || pathname.endsWith("/return")) {
        seo.title = `${pathname.endsWith("/checkout") ? "Checkout" : "Order status"} — ${product.title} — ${SITE_NAME}`;
      }
    }
  }

  return seo;
}

function isOutlineOnlySessionPath(pathname: string): boolean {
  const match = pathname.match(/^\/classes\/([^/]+)\/([^/]+)\/?$/);
  if (!match) return false;
  const session = findSession(decodeURIComponent(match[1]), decodeURIComponent(match[2]));
  return Boolean(session && !session.session.lecture);
}

function isPrivatePath(pathname: string): boolean {
  return (
    pathname === "/app" ||
    pathname.startsWith("/app/") ||
    pathname === "/auth" ||
    pathname.startsWith("/auth/") ||
    pathname === "/portal" ||
    pathname.startsWith("/portal/") ||
    pathname === "/apply" ||
    pathname.startsWith("/apply/") ||
    pathname === "/visit/feedback" ||
    /^\/shop\/[^/]+\/(checkout|return)$/.test(pathname)
  );
}

export function getNextRouteMetadata(
  file: string,
  pathname: string,
  params: Record<string, string>,
): Metadata {
  const entry = routeManifest.find((route) => route.file === file);
  if (!entry) {
    return { title: `Page not found — ${SITE_NAME}`, robots: { index: false, follow: false } };
  }

  const seo = routeSeo(pathname, entry, params);
  const canonical = `${SITE_ORIGIN}${pathname}`;
  const image = seo.image
    ? seo.image.startsWith("http")
      ? seo.image
      : `${SITE_ORIGIN}${seo.image.startsWith("/") ? "" : "/"}${seo.image}`
    : `${SITE_ORIGIN}/og-default.png`;
  // One-way: any source may force noindex, none may cancel another.
  const noIndex =
    entry.noIndex === true ||
    isPrivatePath(pathname) ||
    Boolean(seo.noIndex) ||
    isOutlineOnlySessionPath(pathname);

  return {
    title: { absolute: seo.title },
    description: seo.description,
    alternates: { canonical },
    robots: noIndex
      ? { index: false, follow: false, googleBot: { index: false, follow: false } }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url: canonical,
      siteName: SITE_NAME,
      locale: "en_NG",
      type: seo.type === "article" ? "article" : "website",
      images: [{ url: image, alt: seo.title }],
    },
    twitter: {
      card: "summary_large_image",
      title: seo.title,
      description: seo.description,
      images: [image],
    },
  };
}
