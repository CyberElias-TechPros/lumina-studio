# Cyber Elias Academy design baseline

The public site helps people discover training and practice tools; the academy
portal helps students and staff complete recurring tasks. Keep discovery
expressive, but prioritize clarity and predictable controls in tools and the portal.

- **Typography:** Keep the existing self-hosted family roles in `src/styles.css`.
  Use display type for hierarchy and tabular numerals for scores and metrics.
- **Color:** Use semantic theme tokens such as `--foreground` for portal data.
  The typing tool uses a dark surface with its own foreground color; its score
  inherits that foreground. Reserve gradient text for decorative emphasis, not data.
- **Texture:** The editorial registration grid is decorative. Keep it behind
  content and remove it locally if it competes with text or actions.
- **Motion:** Motion should not be required to understand a state change. Keep
  labels, focus outlines, and results visible with reduced motion. Opt into
  decorative movement only when motion is allowed. Keep the existing global
  reduced-motion fallback until shared components are exercised in a browser.
