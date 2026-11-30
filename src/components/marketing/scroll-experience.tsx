"use client";

/**
 * Native browser scrolling is preserved across all devices.
 *
 * Wheel/trackpad momentum hijacking (Lenis) was retired so keyboard, find-in-page,
 * nested Radix scroll areas, touchpads, and budget Android browsers retain 100%
 * native platform responsiveness with zero extra JS bundle weight.
 */
export function ScrollExperience() {
  return null;
}
