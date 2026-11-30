"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * The page-level motion controller.
 *
 * Architectural guarantees:
 * - **SPA-safe scroll reveal** — subscribes to `usePathname()` so client-side
 *   `<Link>` navigations always observe newly mounted `[data-reveal]` elements
 *   instead of leaving them hidden behind `html[data-motion="ready"]`.
 * - **Accessible headings** — `[data-split]` marks headings as ready without
 *   destroying text nodes or injecting `<span aria-hidden="true">`, preserving
 *   screen readers, braille, find-in-page, browser translation, and React DOM
 *   reconciliation.
 * - **Zero-thrash magnetic affordances** — pointer listeners attach directly to
 *   `[data-magnetic]` nodes (never globally on `window`) and cache geometry on
 *   `pointerenter` instead of calling `getBoundingClientRect()` on every pixel.
 * - **Off-main-thread scroll progress** — delegates to CSS `animation-timeline:
 *   scroll()` where supported, falling back to `requestAnimationFrame` otherwise.
 */
export function MotionController() {
  const pathname = usePathname();

  useEffect(() => {
    const root = document.documentElement;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const finePointer = window.matchMedia("(pointer: fine)");

    let revealObserver: IntersectionObserver | null = null;
    let rafHandle = 0;
    let cleanups: Array<() => void> = [];

    const teardown = () => {
      if (rafHandle) {
        window.cancelAnimationFrame(rafHandle);
        rafHandle = 0;
      }
      revealObserver?.disconnect();
      revealObserver = null;
      for (const fn of cleanups) fn();
      cleanups = [];
      root.removeAttribute("data-motion");
      root.style.removeProperty("--progress");
    };

    const setupSplit = () => {
      // Keep native heading text nodes intact for screen readers, translation,
      // find-in-page, and React reconciliation.
      for (const heading of document.querySelectorAll<HTMLElement>("[data-split]")) {
        heading.dataset.in = "true";
      }
    };

    const setupReveal = () => {
      const targets = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
      if (targets.length === 0) return;

      revealObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            if (!entry.isIntersecting) continue;
            const el = entry.target as HTMLElement;
            el.dataset.revealed = "true";
            revealObserver?.unobserve(el);
          }
        },
        { rootMargin: "0px 0px -6% 0px", threshold: 0.01 },
      );

      for (const target of targets) {
        if (target.dataset.revealed === "true") continue;
        const rect = target.getBoundingClientRect();
        if (rect.top < window.innerHeight * 0.94) {
          target.dataset.revealed = "true";
        } else {
          revealObserver.observe(target);
        }
      }
    };

    const setupMagnetic = () => {
      if (!finePointer.matches) return;
      const nodes = Array.from(document.querySelectorAll<HTMLElement>("[data-magnetic]"));
      if (nodes.length === 0) return;

      for (const node of nodes) {
        let cachedRect: DOMRect | null = null;

        const onEnter = () => {
          cachedRect = node.getBoundingClientRect();
        };

        const onMove = (event: PointerEvent) => {
          const rect = cachedRect ?? (cachedRect = node.getBoundingClientRect());
          const cx = rect.left + rect.width / 2;
          const cy = rect.top + rect.height / 2;
          const dx = event.clientX - cx;
          const dy = event.clientY - cy;
          const radius = Math.max(rect.width, rect.height) / 2 + 48;
          const distance = Math.hypot(dx, dy);
          if (distance > radius) return;
          const strength = (1 - distance / radius) * 0.22;
          node.setAttribute("data-magnetic-active", "true");
          node.style.setProperty("--mx", `${(dx * strength).toFixed(1)}px`);
          node.style.setProperty("--my", `${(dy * strength).toFixed(1)}px`);
        };

        const onLeave = () => {
          cachedRect = null;
          node.removeAttribute("data-magnetic-active");
          node.style.setProperty("--mx", "0px");
          node.style.setProperty("--my", "0px");
        };

        node.addEventListener("pointerenter", onEnter, { passive: true });
        node.addEventListener("pointermove", onMove, { passive: true });
        node.addEventListener("pointerleave", onLeave, { passive: true });
        cleanups.push(() => {
          node.removeEventListener("pointerenter", onEnter);
          node.removeEventListener("pointermove", onMove);
          node.removeEventListener("pointerleave", onLeave);
          node.style.removeProperty("--mx");
          node.style.removeProperty("--my");
        });
      }
    };

    const setupProgress = () => {
      if (typeof CSS !== "undefined" && CSS.supports("animation-timeline", "scroll()")) {
        return;
      }
      let ticking = false;
      const update = () => {
        ticking = false;
        const doc = document.documentElement;
        const max = doc.scrollHeight - window.innerHeight;
        const value = max > 0 ? Math.min(1, window.scrollY / max) : 0;
        doc.style.setProperty("--progress", value.toFixed(4));
      };
      const onScroll = () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      });
    };

    const setup = () => {
      teardown();
      if (reduced.matches) return;

      setupSplit();
      setupReveal();
      setupMagnetic();
      setupProgress();

      // Only now is it safe for CSS to hide un-revealed elements: the observers
      // exist and will bring them back.
      root.setAttribute("data-motion", "ready");
    };

    setup();
    // Re-check after paint on client route transitions in case Suspense/streaming
    // mounts `[data-reveal]` children one frame after pathname updates.
    rafHandle = window.requestAnimationFrame(() => {
      rafHandle = 0;
      if (!reduced.matches) {
        setupSplit();
        setupReveal();
      }
    });

    reduced.addEventListener("change", setup);
    finePointer.addEventListener("change", setup);

    return () => {
      reduced.removeEventListener("change", setup);
      finePointer.removeEventListener("change", setup);
      teardown();
    };
  }, [pathname]);

  return <div className="cea-progress" aria-hidden="true" />;
}
