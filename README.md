# Abyssal Descent

Abyssal Descent is an original open-source cosmic-horror grid dungeon crawler for the browser.

## Current release

**v2.3.0 — C64 Edition**

This release replaces the stacked cinematic renderer chain with one lightweight 320×200 C64-style renderer scaled pixel-perfect to the game viewport. It keeps the existing campaign, classes, combat, saves, Codex, Daily Descent, achievements, bilingual UI and offline/PWA support.

### Why v2.3

The previous premium renderer stack loaded several presentation layers in sequence, making movement too expensive and causing stalls. v2.3 loads only one gameplay renderer: `v23-c64.js`.

### Validation

- 48/48 UI actions pass
- 4000/4000 generated floors connected and collision-free
- C64 renderer regression passes
- 400 consecutive turn inputs complete without deadlock
- internal framebuffer: 320×200
- nearest-neighbour pixel scaling to 800×500

The project remains original and does not use copyrighted assets from commercial games.

## Authored campaign (C64 architecture revision)

The four campaign maps now use hand-designed 17×13 plans: prison cell blocks and guardroom; buried city with a market, plaza, theatre and two shrines; fractured memory galleries; and a three-anchor ritual complex. The Salt Warden guards the only passage to the first boss. Objectives, landmarks, enemies and guaranteed equipment stay in deliberate locations. Seeds still vary optional event locations, additional loot and combat rolls. Existing v5 saves retain their stored maps; start a new expedition to see all four new plans. Smaller custom maps retain the legacy generator. Run `npm run validate` for topology and campaign regression tests.

### Architectural renderer

The C64 renderer now shows named bilingual locations, distinct masonry, prison grilles, mirror galleries, ritual geometry, paving, open chamber sides, framed transitions and visible altar, refuge, NPC and stair landmarks. These are decorative; no extra collision gates or puzzles are introduced. The renderer recognizes the four authored plans and falls back to generic geometry for older procedural saves. Still one 320×200 framebuffer, with bounded drawing operations rather than per-pixel dithering.
