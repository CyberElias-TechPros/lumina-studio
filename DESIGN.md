# Cyber Elias Academy design baseline

The public site helps people discover training and practice tools; the academy
portal helps students and staff complete recurring tasks. Keep discovery
expressive, but prioritize clarity and predictable controls in tools and the portal.

- **Typography:** Keep the existing self-hosted family roles in `src/styles.css`.
  Use display type for hierarchy and tabular numerals for scores and metrics.
- **Color:** Use Academy navy (`#022A68`), white, and restrained blue accents through
  semantic theme tokens. Keep status colors meaningful; use shared navy panel and
  foreground tokens for dark editorial sections instead of page-specific hex values.
  The light, dark, and accessible theme choices must continue to respect persisted
  preferences. The typing tool uses its own dark surface and foreground; its score
  inherits that foreground. Reserve gradient text for decorative emphasis, not data.
- **Texture:** The editorial registration grid is decorative. Keep it behind
  content and remove it locally if it competes with text or actions.
- **Motion:** Motion should not be required to understand a state change. Keep
  labels, focus outlines, and results visible with reduced motion. Opt into
  decorative movement only when motion is allowed. Keep the existing global
  reduced-motion fallback until shared components are exercised in a browser.
- **Plain-language wayfinding:** Use the visitor's words for links (for example,
  “Free lessons” and “Courses & fees”), put one clear next step first, and keep
  long lists behind an explicit “Show all pages” control. Keep every tool and
  route reachable; simplify the path, not the product.
