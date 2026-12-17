# Product Requirements Document: Visit Vela

- Repository: `w0039-visit-vela`
- Sector: Destination tourism and trip planning
- Concept: Tourism destination site for the Vela coast with experience filters, stay guide, travel notes, and a day-by-day trip planner
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Premium destination editorial with deep sea, warm ivory, muted sand, Prata display serif, and Karla body text

## 1. Product Summary
Visit Vela is a design stock destination tourism site. It presents thirteen bookable-style experiences filterable by category, a trip planner that builds a day-by-day itinerary from trip length, season, pace, and interests and saves it locally, a stay guide, and three travel notes.

## 2. Goals
- Show the range of Vela experiences by category with district, duration, season, and starting price.
- Let visitors generate a personalised day-by-day itinerary from trip length, pace, season, and interests, then save it locally.
- Help visitors choose where to stay by area, style, and nightly price.
- Deliver a vivid, poster-like destination identity that feels editorial and place-specific.

## 3. Non-Goals
- No user accounts, payment processing, or backend service in v1.
- No third-party booking, CRM, or analytics integrations.

## 4. Target Audience
Independent travellers, couples, and small groups planning a first trip to the Vela coast who want a clear plan without a package tour.

## 5. Brand and Visual Direction
A cinematic travel-editorial system with a dark split hero, flat photography-first cards, quiet planner panels, hairline dividers, soft ambient shadows, and restrained 6px controls. Neutral image framing is ready for real destination photography and replaces the layered postcards, stamp, and bright poster treatment. This repository ships a bespoke `src/styles/site.css` with no shared template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with two-tone hero, quick facts, experience preview, planner teaser, stays preview, notes teaser, and CTA |
| `pages/experiences.html` | Thirteen experiences with category filters and result count |
| `pages/planner.html` | Trip planner with generated itinerary, ticket summary, and saved confirmation |
| `pages/stays.html` | Three stay profiles with area guide and booking notes |
| `pages/notes.html` | Travel notes index with three articles |
| `pages/notes/<slug>.html` | Three travel notes with prose, quote, and related card |

## 7. Key Interactions
- Experience library with category filter chips (Coast, Food, Culture, Outdoors), result count, and empty-safe reset.
- Trip planner with trip length, season, pace, interests, live ticket summary, and generated day-by-day itinerary.
- Itinerary save with traveller name and email, validation, reference, and localStorage persistence.
- Stay guide with three styled stays and a quick area chooser note.
- Three travel notes with pull quotes and related planner or experience links.
- Six Three.js coastal scene renders used across hero, experiences, stays, and notes.

## 8. Technical Constraints
- Static HTML, bespoke CSS, and classic deferred JavaScript.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.
- Local state is stored in localStorage with a site-specific key prefix.

## 9. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, keyboard-operable controls, live status regions, and zero automated axe violations.
- Bespoke Three.js scene renders are screenshotted through headless Chromium and optimized to 720px PNG assets.

## 10. Implementation Status
All routes, interaction models, Three.js visuals, automated tests, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-visit-vela/VERIFICATION.md`.
