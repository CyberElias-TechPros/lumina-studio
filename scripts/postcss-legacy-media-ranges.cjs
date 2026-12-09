/**
 * Downlevel Tailwind v4's media-query range syntax to the legacy form.
 *
 * Tailwind v4 emits every breakpoint using CSS Media Queries Level 4 range
 * syntax:
 *
 *   @media (width >= 40rem) { ... }
 *
 * That is correct and modern, and on a lot of the devices this site is built
 * for it is invisible. Range syntax landed in Safari 16.4 (March 2023), Chrome
 * 104 and Samsung Internet 20. A phone still on iOS 15, or an Android device
 * whose System WebView has not updated since 2022, does not ignore the awkward
 * part of the query — it discards the entire `@media` block. Every `sm:`,
 * `md:` and `lg:` rule disappears at once and the whole site renders as a
 * single narrow column on every page.
 *
 * The rewrite is mechanical and lossless:
 *
 *   (width >= 40rem)  ->  (min-width: 40rem)
 *   (width <= 40rem)  ->  (max-width: 40rem)
 *   (width >  40rem)  ->  (min-width: calc(40rem + 0.02px))
 *   (width <  40rem)  ->  (max-width: calc(40rem - 0.02px))
 *
 * The strict comparisons carry a 0.02px nudge so the boundary value stays
 * excluded, which is what `>` and `<` mean. Running as `OnceExit` puts it after
 * Tailwind has expanded the utilities, so it sees the final rule set rather
 * than the source `@import`.
 */

const RANGE =
  /\(\s*(width|height|inline-size|block-size)\s*(>=|<=|>|<)\s*([0-9]*\.?[0-9]+(?:px|rem|em))\s*\)/g;

function toLegacy(feature, operator, value) {
  switch (operator) {
    case ">=":
      return `(min-${feature}: ${value})`;
    case "<=":
      return `(max-${feature}: ${value})`;
    case ">":
      return `(min-${feature}: calc(${value} + 0.02px))`;
    default:
      return `(max-${feature}: calc(${value} - 0.02px))`;
  }
}

module.exports = {
  postcssPlugin: "cea-legacy-media-ranges",
  OnceExit(root) {
    root.walkAtRules("media", (atRule) => {
      if (!atRule.params.includes("(")) return;
      RANGE.lastIndex = 0;
      if (!RANGE.test(atRule.params)) return;
      RANGE.lastIndex = 0;
      atRule.params = atRule.params.replace(RANGE, (_match, feature, operator, value) =>
        toLegacy(feature, operator, value),
      );
    });
  },
};
