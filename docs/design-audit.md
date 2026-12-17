# Design Audit and Credibility Refinement: w0039-visit-vela

## 1. Scope

This audit reviews the shipped visual system for the Destination tourism site against real-world sector expectations. The 3D renders are treated as placeholder illustrations that clients will replace with real photography, so every image slot must remain neutral, photo-ready, and independent of decorative frame styling.

## 2. Credibility Findings

- Layered rotated postcards, postage stamp, two-tone yellow poster hero, bright category chips, pill controls, and offset yellow shadows felt like a travel flyer.
- Postcard framing conflicted with real destination photography and made experience, stay, and planner content compete for attention.
- Planner ticket and day cards used decorative rotation and saturated history panels that reduced perceived tourism-board credibility.

## 3. Revised Art Direction

Premium destination editorial: deep sea, warm ivory, muted sand, Prata, Karla, cinematic split hero, flat photo cards, quiet planner panels and 6px controls.

## 4. Changes Applied

- Replaced Syne poster type and bright yellow fields with Prata, deep sea, ivory, and muted sand; removed postcards, stamp, rotations, and offset shadows.
- Rebuilt hero as a calm split sea panel with layered clean image cards and updated caption to Featured experience.
- Rebuilt experience, stay, note, filter, planner, itinerary, and confirmation components with hairline structure, soft depth, and neutral photo-ready panels.

## 5. Photo-Ready Image Contract

All hero, card, journal, and detail image containers use restrained neutral gradients, consistent border radii, and `object-fit: contain` presentation. Replacing a Three.js PNG with real photography only requires updating the image file and, where appropriate, switching the object-fit treatment to `cover`.

## 6. Verification

- Playwright functional, accessibility, and responsive suite passes 10/10.
- Evidence package recaptured at revision 2 with fresh screenshots across desktop and mobile states.
