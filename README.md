# Wain — Personal Portfolio

**Live Site:** [https://wainwho.github.io/portfolio/](https://wainwho.github.io/portfolio/)

![Wain Portfolio Preview](assets/og-preview.jpg)

Personal bilingual (`EN` / `RU`) portfolio for **Wain** — Kotlin & JS developer, UI/UX designer building mobile apps, AI skills, bots, and developer tools.

## Highlights

- **Noir-Desk Aesthetic:** Starry night sky fading seamlessly into a dark espresso wooden desk with neon-rose script headings.
- **Interactive 3D Hurricane Lanterns:** Procedural Three.js WebGL vintage lanterns with top-down perspective, organic flickering flame light, and scroll-driven X-axis tilt.
- **Tactile Torn-Paper Stack:** Randomly angled overlapping paper sheets that stay shadowed on the desk and smoothly illuminate and rise to the foreground on hover.
- **Hardcover Project Notebook:** Tilted notebook with stacked page edges, fountain pen accent, and an interactive folded dog-ear corner to flip between projects.
- **Bilingual & Zero-Build:** Instant `EN / RU` switching via the slide-over sandwich menu (`localStorage` persisted), Cyrillic + Latin handwritten typography, and zero build dependencies.

## Structure

```text
├── index.html      # Semantic layout, header & sandwich drawer, OG/Twitter metadata
├── styles.css      # Noir-desk visual system, torn papers, notebook & responsive rules
├── data.js         # Single source of truth for EN/RU copy, stack, projects & contacts
├── app.js          # Bilingual i18n, accessible drawer, notebook tabs & starfield
├── lantern3d.js    # Procedural 3D vintage hurricane lanterns (Three.js ES module)
└── assets/         # Avatar, wood texture, fountain pen, project previews & OG banner
```

## Customization

Edit [`data.js`](data.js) to update the profile bio, stack cards, projects, or contact links, and replace preview images in `assets/`.
