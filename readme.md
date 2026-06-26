# Fraser Burrard Grouting — Design System

Brand and UI design system for **Fraser Burrard Grouting (FBG)**, a new injection-grouting and
water-ingress division of **Fraser Burrard Diving Ltd.** This system powers the new FBG marketing
website and any supporting collateral.

> **Namespace:** components are exposed at `window.FraserBurrardGroutingDesignSystem_bb8d02`.
> Consumers link one file — `styles.css` — for all tokens and fonts, and `_ds_bundle.js` for components.

---

## 1. Company & product context

**Fraser Burrard Diving Ltd.** has, since 1969, provided commercial diving and underwater
engineering across British Columbia (Maple Ridge HQ; Lower Mainland & Haida Gwaii). Services span
pipelines, underwater construction, salvage, inspection, and maintenance. Tagline: *"Experience
that counts."*

**Fraser Burrard Grouting** extends that engineering discipline above and below the waterline to
**injection grouting and water-ingress control**:
- Sewer & storm main infiltration sealing
- Foundation / below-grade crack & cold-joint waterproofing
- Sumps, elevator pits, reservoirs and mechanical rooms
- Manhole & chamber rehabilitation
- Pipe joint & lateral sealing (trenchless, CCTV-verified)
- Curtain / permeation grouting (soil stabilization & water cut-off)

**Target audience (who reads the site):** Municipal Public Works Directors, City Engineers,
Commercial Property Managers, Strata Councils, Civil General Contractors, and Site Superintendents.
These are technical, procurement-minded buyers — the brand must read as **credible and industrial**,
with **modern** polish that signals the company is current and capable.

### Sources used to build this system
- **Existing diving website:** https://www.fbdiving.com (Home, Services pages) — copy, tone, service
  descriptions, and contact details were drawn from here.
- **Uploaded assets** (in `uploads/`, copied into `assets/`):
  - `logo jpg.jpg` — current FBD *diving* logo (helmet + wave).
  - `Gemini_Generated_Image_*.png` — **new FBG grouting logo concept** (maple leaf + wave). This is
    the primary mark for this system → `assets/logo-grouting.png` (+ processed transparent / reversed
    variants).
  - Screenshots of the current FBD site (home, services, contact) → `assets/ref-fbd-home.png`.
- Brand direction from the client: **blue + yellow** (FBD's colors), **industrial feel** for
  contractor credibility, **modern touches** to feel up to date.

---

## 2. Content fundamentals (voice & tone)

**Personality:** competent, direct, no-nonsense field expertise — the voice of a senior estimator who
has seen the job before and will tell you straight. Engineering-led, never salesy.

- **Person:** Second person to the client ("your site", "your timeline"); first-person plural for the
  company ("we diagnose", "we document"). Mirrors the existing site ("We can effectively analyze the
  problem… suggest and implement the best way to solve it").
- **Casing:** Display headlines are **UPPERCASE** (Barlow Condensed). Body and UI labels are sentence
  case. Mono eyebrows/labels are UPPERCASE with wide tracking, often prefixed `//` (schematic motif).
- **Sentence style:** Short, declarative. Lead with the outcome, then the method. Back claims with
  specifics (specs, certifications, durations) — e.g. "762mm min pipe ID", "WCB / CSA certified",
  "no excavation".
- **Tagline / signature line:** "Experience that counts." Division-level rallying line: **"Water
  stops here."** / "We stop the water. We document the fix."
- **Emoji:** none. **Exclamation marks:** sparingly (the legacy site overuses them — the new brand
  dials this back).
- **Numbers & units:** metric, with units attached (mm, m). Use real proof points, not vanity stats.
- **What to avoid:** hype words, vague promises, jargon without a plain-language anchor, walls of
  text. One idea per block.

**Example copy (on-brand):**
> *// Water ingress control · injection grouting*
> **WATER STOPS HERE.**
> Polyurethane and acrylic injection that seals active leaks in sewers, pipes, and foundations —
> under pressure, with minimal disruption to your site.

---

## 3. Visual foundations

**Overall vibe:** industrial-infrastructure meets modern technical. Think highway signage, blueprint
labels, and safety hi-vis — disciplined, structural, and confident, but clean and current (generous
whitespace, tight corners, restrained shadows). Not "construction-clip-art."

### Color
- **Primary:** deep navy `--blue-900 #11365A` (from the logo's wave/wordmark), with a near-black
  `--blue-950 #0C2237` for hero overlays and a brighter `--blue-600 #2E72B8` for interaction.
- **Accent:** golden safety yellow `--yellow-500 #F4C20D` (the maple leaf). Used for the single
  highest-emphasis CTA, accent bars/rules, eyebrows, and the hazard-stripe motif. **Never** for body
  text on white (fails contrast — use `--yellow-700` if yellow text is unavoidable).
- **Neutrals:** cool steel/concrete grays (`--steel-*`) for surfaces, text, and lines.
- **Semantic:** success/warning/danger/info each with a 600 + 100 pair.
- **Imagery color vibe:** cool, slightly desaturated, daylight industrial. Always laid under a navy
  scrim (`--scrim-hero`) so white display type stays legible. No warm/sepia, no heavy grain.

### Type
- **Display:** **Barlow Condensed** (700), UPPERCASE, tracking −0.01em — engineered, signage-like
  headlines.
- **Body:** **Barlow** (400/500/600) — humanist industrial sans; 15–18px, line-height 1.55.
- **Data / eyebrow:** **IBM Plex Mono** (400–600) for specs, measurements, project codes, and the
  `//` kicker labels.
- See the **Type** specimen cards for the full scale (11px → 84px).

### Spacing & layout
- **8px base grid** (`--space-*`), micro-steps at 4px. Containers cap at 1140–1320px with a fluid
  `--gutter`. Sections breathe: `clamp(56px, 7vw, 104px)` vertical rhythm.
- Layouts are structural and grid-based — multi-column service grids, alternating feature rows,
  fixed sticky header.

### Corners, borders, shadows
- **Radii:** tight and hard — default `--radius-md 6px`; nothing pill-shaped except tags if needed.
  Hard corners read as industrial/credible.
- **Borders:** 1px steel hairlines for cards; a **4px yellow accent bar** (`--border-bar`) is the
  signature device — top of feature cards, left of pull-quotes, under the sticky nav.
- **Shadows:** cool, tight, low-spread (`--shadow-*`, rgba navy). No soft glows, no colored shadows.
  Cards mostly rely on the hairline border + a subtle `--shadow-sm`.

### Backgrounds & motifs
- Page surface is light steel (`--surface-page`); content surfaces are white. Dark bands use
  `--blue-900` / `--blue-950` for contrast and rhythm (≤2 navy bands per page).
- **Gradient-wave** (`--gradient-wave`, navy→sky) echoes the logo's wave — used on hero/section fills.
- **Hazard stripe** (`--hazard-stripe`, yellow/navy 45°) — an industrial accent for the footer edge
  and emergency banners. Use sparingly (a thin band, never a large fill).
- Full-bleed project photography under navy scrims for heroes.

### Motion, hover & press
- **Easing:** `--ease-standard` for UI, `--ease-out` for entrances. Durations 120–360ms. Restrained —
  no bounce, no parallax, no decorative loops.
- **Hover:** solid buttons brighten ~8% (`filter: brightness`); outline/ghost fill with `--blue-50`;
  interactive cards lift 2px and deepen to `--shadow-lg`.
- **Press:** buttons translate down 1px (tactile, like pressing a physical control).
- **Focus:** 2px `--blue-600` outline, 2px offset (plus a soft blue ring on inputs).

### Transparency & blur
- Used only for legibility: navy scrims over photos, and a translucent navy stat bar
  (`rgba(12,34,55,0.72)`) over the hero image. No frosted-glass decoration elsewhere.

---

## 4. Iconography

- **System:** [**Lucide**](https://lucide.dev) — clean, modern, **2px stroke** line icons. This is a
  *substitution* (the legacy diving site used a few bespoke flat illustration glyphs — anchor, wrench,
  pipe — that were not available as assets). Lucide's even stroke weight and squared-off geometry suit
  the industrial-modern direction. **Flag:** if FBG has or commissions custom service glyphs, swap
  them in and update this section.
- **Loading:** via CDN — `https://unpkg.com/lucide@0.453.0/dist/umd/lucide.min.js`, then
  `lucide.createIcons()`. In JSX, render `<i data-lucide="name"></i>` and call `createIcons()` after
  mount. Components (`Button`, `Badge`, `Stat`, …) accept any icon node via an `icon` prop, so they're
  icon-library-agnostic.
- **Common icons in use:** `phone`, `mail`, `map-pin`, `file-text`, `shield-check`, `waves`,
  `building-2`, `syringe`, `search`, `clipboard-check`, `file-check`, `check-circle-2`, `arrow-right`.
- **Sizing:** 16px inline / in small controls, 18–22px default, 26–30px for feature/service tiles.
  Color is currentColor — tint with `--blue-700` on light, `--yellow-500` on navy.
- **Emoji / unicode:** not used as icons anywhere. The only non-icon glyph motif is the `//` mono
  prefix on eyebrows.

---

## 5. Logo & assets (`assets/`)

| File | Use |
|---|---|
| `logo-grouting.png` | Original FBG concept mark (white bg). |
| `logo-grouting-transparent.png` | **Primary** mark, transparent bg — use on light surfaces. |
| `logo-grouting-reversed.png` | White-wordmark variant — use on navy/dark surfaces. |
| `logo-diving.jpg` | Parent company (FBD) diving logo — reference / co-branding. |
| `ref-fbd-home.png` | Screenshot of the legacy diving site (reference only). |

**Project photography** (`assets/photos/`, compressed to web-ready WebP, ~45–128 KB each):
- `hero-crack-injection.webp` — wall crack injection (primary hero).
- `equipment-cart.webp` — Graco injection pump rig + containment (project hero / equipment).
- `wall-injection.webp` — scaffold wall injection (services feature).
- `floor-injection.webp` — parkade slab injection (about / projects).
- `marine-diver.webp` — diver suiting up for an underwater job (marine grouting band).
- `marine-welding.webp` — waterfront steel / seawall work over the river (marine grouting band).
- `foam-injection.webp` — PU foam curing through shoring (Projects card).
- `vault-injection.webp` — interior vault ceiling/wall injection (Projects card).

These are real FBG job-site photos supplied by the client. More to be added over time; wire-up lives
in `ui_kits/website/data.js` (`window.FBG.img`). **Injection resins used:** DE NEEF® CUT (rapid water
cut-off), DE NEEF® SLV, and DE NEEF® CFL — surfaced in the Services "injection resins" strip.

**Marine & underwater grouting:** the Services page includes a dedicated marine band that leans on
Fraser Burrard Diving's commercial dive teams (seawalls, intakes/outfalls, dam faces, submerged
joints) — the dive heritage is a genuine differentiator vs. land-only grouting competitors.

---

## 6. Index / manifest

**Foundations**
- `styles.css` — global entry point (imports only).
- `tokens/` — `fonts.css`, `colors.css`, `typography.css`, `spacing.css`, `effects.css`, `base.css`.
- `guidelines/*.card.html` — foundation specimen cards (Colors, Type, Spacing, Brand).

**Components** (`components/core/`) — exposed on the namespace; see each `*.prompt.md`.
- `Button` · `Badge` · `Card` · `Input` · `Stat` · `Eyebrow`
- `core.card.html` — Design System tab thumbnail.

**UI kit** (`ui_kits/website/`) — Fraser Burrard Grouting marketing site.
- `index.html` — interactive click-through (Home · Services · Projects · About · Contact).
- `SiteHeader.jsx`, `SiteFooter.jsx`, `HomeScreen.jsx`, `ServicesScreen.jsx`, `ProjectScreen.jsx`,
  `AboutScreen.jsx`, `ContactScreen.jsx`, `data.js`.
- `README.md` — kit notes.

**Other**
- `SKILL.md` — Agent-Skills-compatible entry point.
- `assets/` — logos & imagery.

> Generated files (`_ds_bundle.js`, `_ds_manifest.json`, `_adherence.oxlintrc.json`) are written by
> the compiler — do not edit by hand.

---

## 7. Known substitutions & open questions

- **Fonts** are loaded from **Google Fonts CDN** (Barlow Condensed, Barlow, IBM Plex Mono) rather
  than bundled binaries. They are all free/open-licensed and render identically. If you need a fully
  offline/self-hosted system, drop the `.woff2` files into `assets/fonts/` and add `@font-face` rules
  to `tokens/fonts.css`.
- **Icons** are Lucide (substitution — see §4).
- **Project photography** — 4 real FBG job-site photos are in place (`assets/photos/`); the client
  will add more later. Generic DE NEEF product/equipment shots were requested but could not be pulled
  (no outbound image download) — supply files or links and they'll be added.
- **Injection resins:** DE NEEF® CUT / SLV / CFL (client-specified).
