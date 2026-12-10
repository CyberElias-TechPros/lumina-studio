/**
 * PostCSS pipeline.
 *
 * `@tailwindcss/postcss` expands Tailwind v4, including the `@utility` rules in
 * `src/styles.css`. The second entry is a local plugin that rewrites Tailwind's
 * modern media-query range syntax into the legacy `min-width`/`max-width` form
 * that older phones understand; see scripts/postcss-legacy-media-ranges.cjs.
 *
 * The plugin itself is CommonJS on purpose: Next resolves each plugin entry
 * with require() and hands the module straight to PostCSS.
 */
export default {
  plugins: {
    "@tailwindcss/postcss": {},
    "./scripts/postcss-legacy-media-ranges.cjs": {},
  },
};
