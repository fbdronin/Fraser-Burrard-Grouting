# Fraser Burrard Grouting — Website UI Kit

Interactive, high-fidelity recreation of the **Fraser Burrard Grouting** marketing website, built on
the FBG design system (`styles.css` tokens + `_ds_bundle.js` components).

## Run it
Open `index.html`. It's a single-page click-through with five screens switched from the sticky header:

- **Home** — hero (navy scrim over project photo), stat bar, intro + "why us" panel, services grid,
  4-step process band, yellow CTA.
- **Services** — page header, materials strip, alternating service list, trenchless feature row.
- **Projects** — featured case study (spec strip, scope, sidebar, pull-quote) + recent-projects grid.
- **About** — company story, stat band, values.
- **Contact** — interactive quote-request form (validates, shows a success state) + emergency line.

## Architecture
- `data.js` → `window.FBG` (services, audiences, image URLs). Load first.
- Each screen is a `*.jsx` file assigning its component to `window` (Babel-in-browser, no bundler).
- `HomeScreen.jsx` also exports shared helpers `SectionWrap` and `Ic` used by other screens, so it
  loads before them.
- Components come from `window.FraserBurrardGroutingDesignSystem_bb8d02` (the compiled DS bundle).
- Icons: Lucide via CDN; `lucide.createIcons()` runs after each render.

## To adapt
- Swap placeholder photography in `data.js` (`window.FBG.img`) for real FBG project photos.
- Service content lives in `data.js` (`window.FBG.services`).
- This is a visual recreation/starting point — wire the form and nav to real endpoints/routes for
  production.
