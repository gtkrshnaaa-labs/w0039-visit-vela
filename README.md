# Visit Vela

Built and maintained by [gtkrshnaaa](https://github.com/gtkrshnaaa).

Design stock tourism destination site with filterable experiences, a day-by-day trip planner saved locally, a stay guide, and travel notes.

The product requirements live in [docs/prd.md](docs/prd.md). The site renders directly from `file://` with no build step and ships with an unprivileged nginx container and Playwright coverage.

## Design Direction

Premium destination editorial with deep sea, warm ivory, muted sand, Prata display serif, and Karla body text. A cinematic travel-editorial system with a dark split hero, flat photography-first cards, quiet planner panels, hairline dividers, soft ambient shadows, and restrained 6px controls. Neutral image framing is ready for real destination photography and replaces the layered postcards, stamp, and bright poster treatment.

## Features

- Experience library with category filter chips (Coast, Food, Culture, Outdoors), result count, and empty-safe reset.
- Trip planner with trip length, season, pace, interests, live ticket summary, and generated day-by-day itinerary.
- Itinerary save with traveller name and email, validation, reference, and localStorage persistence.
- Stay guide with three styled stays and a quick area chooser note.
- Three travel notes with pull quotes and related planner or experience links.
- Six Three.js coastal scene renders used across hero, experiences, stays, and notes.

- Bespoke Three.js scene renders captured through headless Chromium and optimized to 720px PNGs.
- Accessibility: skip link, keyboard focus states, live status regions, and automated axe checks.

## Pages

| Route | Purpose |
| --- | --- |
| `index.html` | Home with two-tone hero, quick facts, experience preview, planner teaser, stays preview, notes teaser, and CTA |
| `pages/experiences.html` | Thirteen experiences with category filters and result count |
| `pages/planner.html` | Trip planner with generated itinerary, ticket summary, and saved confirmation |
| `pages/stays.html` | Three stay profiles with area guide and booking notes |
| `pages/notes.html` | Travel notes index with three articles |
| `pages/notes/<slug>.html` | Three travel notes with prose, quote, and related card |

## Local Preview

Open `index.html` directly in a browser, or serve over HTTP:

```bash
python3 -m http.server 4348 --bind 127.0.0.1
```

## Container Deployment

```bash
./scripts/sh/deploy.sh
```

Published on `http://127.0.0.1:4348` by default. Override with `HOST_PORT=4448 ./scripts/sh/deploy.sh`. Other commands: `./scripts/sh/redeploy.sh` and `./scripts/sh/teardown.sh`.

## Automated Tests

```bash
npm ci --ignore-scripts --no-audit --no-fund
npx playwright install chromium
npx playwright test --config tests/playwright.config.js
```

## Three.js Visual Renders

```bash
npm run render:visuals
```

The renderer is at `scripts/tools/render-visuals.js` with scene builders in `scripts/tools/renderer.js`. Visual metadata lives in `src/data/visuals.data.js`.

## Architecture

```text
w0039-visit-vela/
├── index.html
├── pages/
├── assets/images/visuals/
├── src/
│   ├── styles/site.css
│   ├── data/visuals.data.js
│   └── main.js
├── scripts/sh/, scripts/tools/
├── docker/
├── tests/
├── docs/prd.md
├── tasks/
├── package.json, package-lock.json
├── LICENSE
└── README.md
```
