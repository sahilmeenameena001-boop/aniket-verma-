# Law Chambers of Ankit Verma & Associates

Multipage website for Ankit Verma, Advocate (New Delhi). Static site built with Vite, GSAP and Lenis.

## Run locally

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
npm run preview  # serve the build
```

## How it is organised

| Path | What it is |
|------|-----------|
| `src/content.mjs` | **All copy**: practice areas, FAQs, articles, contact details |
| `scripts/build-pages.mjs` | Templates that generate every HTML page from the content (runs automatically before `dev`/`build`) |
| `src/main.js` | Animations and interactions |
| `src/style.css` | Design system and layout |
| `src/marks.js` | The AV monogram and scales-of-justice SVG paths used for logo morphing |
| `public/images/` | Optimised photos |

Edit `src/content.mjs`, then run `npm run pages` (or just restart `npm run dev`). Don't edit the generated `index.html` files by hand. They are overwritten.

### Pages (15)

Home, About, Practice Areas (index + 6 detail pages), Insights (index + 3 articles), Contact, 404.

### Animations (GSAP 3 + Lenis)

- **Logo morphing** (MorphSVGPlugin): first-visit preloader draws the scales of justice (DrawSVG) and morphs them into the AV monogram; the header/footer logo morphs on hover; page transitions morph the mark inside a curtain wipe.
- **Text**: SplitText masked line reveals on every heading, character reveal in the hero, outlined name in the footer.
- **Scroll**: Lenis smooth scroll, image clip-path reveals with parallax, pinned horizontal "How a matter moves" section, velocity-reactive marquee, timeline line draw, counters, sticky TOC highlighting, progress bar.
- **Hover**: magnetic buttons, 3D tilt cards with a cursor-following glow, custom cursor, image swap on the services accordion, rolling nav labels.
- Respects `prefers-reduced-motion`.

## Before launch: fill in

In `src/content.mjs` → `site`:

- `phone`, `email`, `address`: empty values are hidden on the site.
- `formEndpoint`: a Formspree/Web3Forms URL so the enquiry form actually sends.

All content is subject to the advocate's approval. Facts about the advocate come only from the verified research file; explanatory legal content is general information.

## Deploy

Works on Vercel / Netlify as a static site (build command `npm run build`, output `dist`).
