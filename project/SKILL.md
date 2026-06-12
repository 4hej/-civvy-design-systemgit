---
name: civvy-design
description: Use this skill to generate well-branded interfaces and assets for Civvy, the civic social media platform — either for production or throwaway prototypes/mocks/etc. Contains essential design guidelines, colors, type, fonts, assets, and UI kit components for prototyping.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files.

Civvy is Instagram-in-format, restricted to impact-driven content. The brand is built on one move: a warm terracotta red (`#A53A32`) flowing into a cool slate blue (`#6D8792`). Voice is a savvy, grounded neighbor — sentence case, imperative verbs, specific numbers, no emoji. Allies (not followers), resonated (not liked), and every post can be *acted on*, not just liked.

Key files:
- `styles.css` — link this one file to inherit every token + font.
- `readme.md` — full brand guide (content fundamentals, visual foundations, iconography).
- `tokens/` — color, type, spacing, effects custom properties.
- `components/` — React primitives (Button, IconButton, Input, Switch, Avatar, Badge, Card, Tabs). Read each `*.prompt.md` for usage.
- `ui_kits/civvy-app/` — interactive iOS app recreation; `Icons.jsx` holds the icon set.
- `assets/civvy-logo.png` — the wordmark.

If creating visual artifacts (slides, mocks, throwaway prototypes, etc.), copy assets out and create static HTML files for the user to view. If working on production code, copy assets and read the rules here to become an expert in designing with this brand.

If the user invokes this skill without any other guidance, ask them what they want to build or design, ask some questions, and act as an expert designer who outputs HTML artifacts _or_ production code, depending on the need.
