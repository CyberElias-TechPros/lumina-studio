"use client";

/**
 * Native browser scrolling is preserved across all devices.
 *
 * Wheel/trackpad momentum hijacking (Lenis) was retired so keyboard, find-in-page,
 * nested Radix scroll areas, touchpads, and budget Android browsers retain 100%
 * native platform responsiveness with zero extra JS bundle weight. The library's
 * stylesheet went with it; the `lenis` dependency is still declared because
 * removing a package is a lockfile change best made in its own commit.
 *
 * The e2e suite asserts `html` does NOT carry a `lenis` class, so a future
 * reintroduction of scroll hijacking fails a test rather than shipping quietly.
 */
export function ScrollExperience() {
  return null;
}
