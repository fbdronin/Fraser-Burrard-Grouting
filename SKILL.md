---
name: fraser-burrard-grouting-design
description: Use this skill to generate well-branded interfaces and assets for Fraser Burrard Grouting (FBG) — a Fraser Burrard Diving injection-grouting / water-ingress division — either for production or throwaway prototypes/mocks. Contains essential design guidelines, colors, type, fonts, logos, and UI kit components for prototyping an industrial, contractor-credible, modern brand in blue & safety yellow.
user-invocable: true
---

Read the `readme.md` file within this skill, and explore the other available files (tokens, guidelines
cards, components, and the website UI kit).

If creating visual artifacts (slides, mocks, throwaway prototypes, etc), copy assets out and create
static HTML files for the user to view. Link `styles.css` for tokens and fonts; load `_ds_bundle.js`
and read components from `window.FraserBurrardGroutingDesignSystem_bb8d02`. If working on production
code, copy assets and read the rules here to become an expert in designing with this brand.

Key brand notes (full detail in `readme.md`):
- **Colors:** deep navy `--blue-900 #11365A`, golden safety yellow `--yellow-500 #F4C20D`, steel
  neutrals. Yellow = the single top CTA + accent bars/rules only (never body text on white).
- **Type:** Barlow Condensed (UPPERCASE display), Barlow (body), IBM Plex Mono (specs/eyebrows, `//`).
- **Feel:** industrial-infrastructure + modern. Tight corners (6px), 4px yellow accent bars, cool
  tight shadows, navy scrims over cool industrial photography, restrained motion.
- **Voice:** direct, engineering-led, second-person to the client. "Experience that counts." /
  "Water stops here." No emoji.
- **Icons:** Lucide (2px stroke), via CDN.

If the user invokes this skill without other guidance, ask them what they want to build or design, ask
a few clarifying questions, and act as an expert designer who outputs HTML artifacts _or_ production
code, depending on the need.
