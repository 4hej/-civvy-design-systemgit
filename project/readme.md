# Civvy Design System

Civvy is a **civic social media platform** — Instagram in format, restricted
exclusively to impact-driven content. It is built for people who already
scroll; it channels that behavior toward civic and economic consciousness
instead of asking them to change their habits. The feed looks familiar on
purpose. The difference is what's *in* it, and that every post can be acted on,
not just liked.

This repository is the brand's design system: tokens, fonts, reusable React
components, foundation specimen cards, and a full mobile-app UI kit.

## Sources
- `uploads/Civvy logo.png` — the only provided asset. The brand's signature
  red→slate gradient was sampled directly from this wordmark
  (`#A53A32` terracotta → `#6D8792` slate). Copied to `assets/civvy-logo.png`.
- No codebase, Figma, or copy deck was provided. The system below is an
  original brand built outward from the logo and the product description.

---

## Brand idea
One visual move carries the whole brand: a **warm terracotta red flowing into a
cool slate blue**. Red is people, passion, the impulse to act. Slate is trust,
institution, the reasoning that makes action stick. Civvy lives in the gradient
between them — heart and mind, the citizen and the system. Use
`--grad-civic` deliberately and sparingly; it is the brand's signature.

---

## CONTENT FUNDAMENTALS

**Voice: a savvy, grounded neighbor — never a politician, never a brand mascot.**
Civic, but plain-spoken and warm. Optimistic without being naive. It assumes the
reader is smart, busy, and already paying attention.

- **Person & address.** Speak to the reader as **"you,"** speak as **"we"** for
  the community. Civvy-the-product stays mostly invisible — it narrates the
  movement, not itself.
- **Casing.** Sentence case everywhere — UI, buttons, headlines. The only
  ALL-CAPS is the small letter-spaced eyebrow/overline (`.civvy-eyebrow`).
  Never title-case buttons.
- **Verbs over nouns.** Civvy is about doing. Buttons are imperatives that say
  exactly what happens: *Pledge a meal · Match an hour · Cast your vote · Ally
  up · Take action.* Avoid limp generic labels ("Submit", "Learn more").
- **Specific over vague.** Lead with the real number and the real place.
  "612 of 1,000 hours matched", "$2.4M, eleven proposals, one ballot."
  Numbers are concrete and local; they make impact feel reachable.
- **Encouraging, not preachy.** Never scold or guilt. Channel momentum:
  "School's out, but hunger isn't." "Scroll with purpose." "Every tap is
  counted, matched, or cast."
- **Tagline / signature line:** *Scroll with purpose.*
- **Vocabulary.** Allies (not followers). Resonated (not liked). Actions, not
  posts, when impact is the point. Impact areas: Environment, Economy, Justice,
  Community, Democracy.
- **Emoji:** none in product UI or brand copy. The platform earns its
  seriousness; warmth comes from words and color, not emoji. (User-generated
  captions in the wild may contain them, but our sample copy and all chrome do
  not.)

**Examples**
- Empty-feed / end-of-feed: *"You're all caught up · scroll with purpose."*
- Compose placeholder: *"What changed? What can people do about it?"*
- Action confirmation: *"Counted — thank you."*
- Profile bio: *"Watershed volunteer · I plant things and pull people together."*

---

## VISUAL FOUNDATIONS

**Color.** Built on two brand hues and a warm-neutral paper-and-ink system.
- *Civic Red* (`--red-500 #A53A32`) — primary, warm. Actions, the wordmark, the
  hot end of the gradient. Earthy terracotta, never neon.
- *Slate* (`--slate-500 #6D8792`) — secondary, cool. Trust, info, the focus
  ring, the cool end of the gradient.
- *Warm neutrals* — paper `#FAF8F5` to ink `#1C1A18`, all slightly warm so the
  UI never reads clinical-blue. Surfaces are paper-white cards on a warm page.
- *Impact categories* — five hues tag content by theme (Environment green,
  Economy gold, Justice slate, Community red, Democracy deep-slate). These are
  the only places extra hues appear.
- *Semantic* — green/amber/danger used sparingly for state only.
- The **signature gradient** `--grad-civic` is reserved for hero/commitment
  moments: the wordmark, the primary "act" button, activity rings, progress
  fills. One gradient surface per view, maximum.

**Typography.** Two grotesques + a mono.
- *Display* — **Bricolage Grotesque** 700–800, tight tracking (−0.02 to −0.03em).
  Civic-editorial character for headlines and the wordmark.
- *UI / body* — **Hanken Grotesk** 400–700. Clean, friendly, highly legible at
  small sizes — the workhorse.
- *Mono* — **JetBrains Mono** 500–600 for civic data: counts, money, timers,
  percentages, hex. Tabular and trustworthy. (See *Fonts* note below.)

**Spacing & layout.** 4px base grid. Core feed column is ~470px
(`--width-feed`), Instagram-like. Mobile bottom nav and top bar are glass.
Generous breathing room; content-forward, chrome-light.

**Corners.** Friendly but not bubbly. Cards `--radius-lg` (16px), controls
`--radius-md` (12px), and **pills** (`--radius-pill`) for social affordances
(Follow/Ally, badges, the primary act button). Media is square-cornered and
full-bleed inside cards.

**Cards.** Paper-white (`--surface-card`) on a warm page. Default is a 1px
`--border-subtle` hairline with no shadow; `raised` swaps the border for a soft
`--shadow-md`. Feed posts are border-separated, edge-to-edge media, no inner
padding around the image. Radius 16px.

**Shadows / elevation.** Soft and **warm-tinted** — every shadow is built on
`rgba(28,26,24,…)` ink, never pure black. Five-step scale (`--shadow-xs`→`xl`)
plus brand/cool glows used only on the gradient act button and active states.

**Backgrounds.** No decorative gradients on surfaces, no busy patterns. The page
is flat warm paper; photography carries the color and energy. The gradient is a
brand accent, not a wallpaper. Real civic photography is the imagery model
(warm, human, on-the-ground — markets, gardens, cleanups, town halls).

**Borders.** Hairline 1px in warm neutrals (`--border-subtle`/`--default`).
Inputs use `--border-default`, focus to slate `--focus-ring` with a 3px ring.

**Transparency & blur.** Glass (`--glass-bg` + `--blur-md`) is reserved for the
sticky top bar and bottom tab bar only — chrome that floats over scrolling
content. Body surfaces stay opaque.

**Motion.** Quick and grounded — civic-calm, no playful bounce on navigation or
surfaces. `--ease-out` at 120–200ms for most transitions. The one exception:
toggles and like/save use a gentle `--ease-spring` for a single satisfying
tick. Press states **shrink** (scale 0.97 buttons, 0.9 icon buttons).

**Hover / press states.** Hover deepens fill one step (primary→`--brand-strong`,
ghost/secondary→neutral-100) or, for the gradient button, brightens +6% and
adds a brand glow. Press shrinks. Active toggles tint terracotta.

**Focus.** Always-visible slate focus ring (`--ring-focus`) for keyboard users;
red ring on invalid inputs.

---

## ICONOGRAPHY

Civvy uses **Lucide**-style line icons: a single consistent geometry at **1.75px
stroke**, round caps and joins, 24px grid. This is a *substitution* of a
well-matched open-source set (the brand had no icon assets of its own) —
flagged for your review; swap in a bespoke set later if desired.

- The kit ships its own hand-tuned subset as inline SVG in
  `ui_kits/civvy-app/Icons.jsx` (exposed on `window.CivvyIcons`), so no network
  icon dependency is required at runtime. Names: home, search, plusSquare,
  compass, user, heart, comment, share, bookmark, bell, send, image, megaphone,
  mapPin, target, handshake, flag, plus, check, close, more, chevrons, grid,
  sparkle.
- **Active/selected** tab and like/save icons switch to a **filled** variant
  (fill = current color); inactive are stroke-only at subtle weight.
- **No emoji** as iconography. **No unicode glyphs** as icons (the lone "+" on
  the story-rail "Your post" affordance is intentional and typographic).
- Civic-specific icons carry meaning: `megaphone` = the Action tab/affordance,
  `handshake` = match/volunteer, `target` = pledge, `flag` = vote.

---

## INDEX / MANIFEST

**Root**
- `styles.css` — global entry point (consumers link this only; `@import`s below).
- `readme.md` — this file.
- `SKILL.md` — Agent-Skills-compatible front matter for Claude Code.

**Tokens** (`tokens/`, all reachable from `styles.css`)
- `fonts.css` · `colors.css` · `typography.css` · `spacing.css` · `effects.css` · `base.css`

**Components** (`components/`, React primitives — `window.CivvyDesignSystem_c7a08a`)
- `actions/` — **Button**, **IconButton**
- `forms/` — **Input**, **Switch**
- `display/` — **Avatar**, **Badge**, **Card**
- `navigation/` — **Tabs**

**Foundation cards** (`guidelines/*.card.html`) — render in the Design System tab
under Brand / Colors / Type / Spacing.

**UI kit** (`ui_kits/civvy-app/`) — interactive iOS app: feed, explore, compose,
take-action hub, profile. See its `README.md`.

**Assets** (`assets/`)
- `civvy-logo.png` — the wordmark.

---

## Fonts — action needed
Bricolage Grotesque, Hanken Grotesk and JetBrains Mono are loaded from **Google
Fonts** via `@import` in `tokens/fonts.css`. These are *chosen* brand faces, not
files you provided. If you want them self-hosted/offline (or want to license a
bespoke wordmark face), drop `woff2` files into `assets/fonts/` and replace the
`@import` with local `@font-face` rules. **Tell me if you'd prefer a different
type pairing** — this is the easiest thing to change.
