# Abyssal Descent — Definitive Gothic Edition

Original MIT-licensed cosmic-horror grid dungeon crawler for the browser.

**Current verified playable release: v2.3.0-r18 — Definitive Gothic Edition.** [Play online](https://ivan7800.github.io/Abyssal-Descent/) · [Release QA](https://github.com/ivan7800/Abyssal-Descent/actions/runs/46171312063) · [Pages deployment](https://github.com/ivan7800/Abyssal-Descent/actions/runs/46171311841)

## Premium Art Edition — inventory and Codex pass

This incremental art pass introduces 26 individually authored 12×12 indexed inventory icons, ten distinct weapon silhouettes and discovery-gated Codex plates for 14 creatures, 26 items and four acts. Creature plates reuse the current combat silhouettes; this is not a replacement of the full combat sprite atlas. No campaign, combat, save or controller logic is changed. The r18 module graph is retained and the offline cache has a new art revision. Full browser and visual quality verification is pending CI and human review.

Art revision 2 adds three redrawn class portraits, individually authored material/anatomical clusters for all 14 creatures (including the four guardians), matching Codex and guardian plates, and a seventh recovery frame per creature. Existing body silhouettes are refined rather than wholly replaced; poses remain programmatically rasterized from authored layers. No combat, map or save logic changes.

Art revision 3 replaces the ten first-person weapon plates with individually composed indexed silhouettes and material palettes, adds ten visual attack profiles, refines all 25 decorative atlas entries at 3× pixel scale (13 authored replacement patterns), and adds material-specific erosion and relief details. Existing 128×128 texture dimensions and placement logic are retained. No gameplay timing or statistics change. Visual quality in a real browser remains subject to review.

Art revision 4 adds five distinct, discovery-gated epilogue illustrations to the stage, ending panel, daily result and Codex; a defeat illustration; six additional guardian phase palettes with authored deterioration clusters (42 lazily cached pose variants); and restrained depth-clipped local light/mist before creature drawing. Existing turn rules and save schema are unchanged. The browser smoke now captures an isolated epilogue art contact sheet; this is not a full campaign playthrough or an aesthetic certification.

Art revision 5 (audit) fixes the Playwright implicit-context failure by creating two explicit isolated contexts, adds representative real Chromium screenshots of four acts, guardian introductions and phases, the full inventory, discovered/locked Codex and five ending panels, and logs browser draw timing. These are isolated visual fixtures, not a second complete campaign playthrough. The desktop view is height-bounded and the mobile toolbar spacing is reduced. The r18-art4 run passed engine tests and npm audit (0 reported vulnerabilities), but failed at the supplementary screenshot context; r18-art5 requires CI verification.

Art revision 6 adds responsive Expedition mode with collapsible tools, near-scene combat controls, quick map/inventory/journal access, safe-area padding and an iOS home-screen icon. The CI matrix exercises iPhone portrait/landscape and iPad portrait/landscape in WebKit, Android and small phones in Chromium, plus a 1280×800 Steam Deck layout. These are emulated device/browser checks, not physical hardware certification. The previous visual smoke failure counted both intended game canvases; it now selects the primary renderer.

Art revision 7 adds 24 cached floor/vault/ritual surface variants (four acts, three types, two lighting states), perspective-mapped surface detailing, 12 individually authored guardian wind-up/attack/recovery overlays, act-specific ambient cue envelopes, and a shorter landscape viewport. QA fixes explicitly enable touch in every device fixture and capture the transient guardian stage without waiting for element stability. These are layered animation poses, not fully hand-drawn frame-by-frame creature replacements. New CI and visual review remain pending.

## Complete game scope

- Four authored 17×13 campaign maps with distinct architecture, quest gates, four optional environmental mechanisms and eight authored anomalies. Seeds vary optional loot, events and combat rolls rather than replacing the authored maps.
- Three playable archetypes, 14 creature definitions including four major guardians, 26 item definitions (10 weapons, 7 charms, 5 consumables and 4 quest items), experience, equipment, abilities, turn-based combat and sanity.
- Five reachable endings, including the secret ending; journal, discovered-only parchment map, Codex, 12 achievements and a daily seed challenge with local best scores.
- Golden Gothic interface, original programmatically authored pixel art, 320×200 internal renderer, act-specific soundscape, reduced-motion mode, separate sound controls, keyboard remapping, text scaling, fullscreen, on-screen controls, Spanish and English.
- Local v5 saves, JSON export/import, offline PWA and recovery of existing checkpoints.

## Player quick start

Choose New Expedition, select an archetype and optionally enter a seed. Explore the cells, follow your objective and inspect the journal. Use the parchment map to find known locations without exposing unvisited rooms. In combat, watch the opponent's intent and use Guard or a class ability as needed. Equip stronger items outside combat; consumables can cost a combat turn. Keep a portable JSON backup, especially before clearing browser data.

| Action | Default key |
| --- | --- |
| Move forward / backward | W / S or Up / Down |
| Turn left / right | A / D or Left / Right |
| Interact | E |
| Attack / guard | F / G |
| Focus / ability | R / Q |
| Retreat | X (not against major guardians) |
| Toggle sound | M |

On-screen buttons provide the equivalent primary game actions. Advanced options allow rebinding gameplay keys. Standard Gamepad API controllers support exploration, combat, menu navigation and map access (Start/Options toggles button navigation). Physical controller testing remains pending. Daily scores and achievements are stored locally; there is no online multiplayer or global leaderboard. New expeditions offer Story (incoming attack damage ×0.65, rounded down), Normal (original balance), and Nightmare (×1.10, rounded to nearest). Daily runs and legacy saves without a difficulty field default to Normal.

## Release validation

The r17 runtime at commit `141700e86618076abbdfe7af76bef3bf22328693` passed the Release QA and Pages workflows: 73/73 automated expeditions with five distinct endings, 3,196 simulated camera views, zero invalid render arguments, save-recovery and audio lifecycle checks, and Chromium smoke including desktop/mobile viewports, map isolation and offline resume. The mandatory high-severity npm audit gate passed. These are automated results, not a guarantee of defect-free software or a full human playthrough.

```sh
npm ci
npm run check
npm run dev
```

The static browser release lives in `docs/`; `dist/` mirrors it. `src/` is a separate legacy/source development path. Run `npm run release-check` for the maintained automated static and engine suite. For Chromium smoke, install the locked Playwright browser with `npx playwright install chromium`, run the static dev server and then `npm run browser-smoke` in another terminal.

The campaign content is complete; r18 adds a bilingual manual, credits and an illustrated epilogue. The r18 automated engine matrix passed 73/73 Normal runs, 15/15 Story runs and 12/15 Nightmare runs (at least one win for every class); three Nightmare losses are retained as meaningful difficulty outcomes. Release QA and Pages deployment for r18 (commit `1efb63f2b0acfb5642e9280654c71a6b249e8f37`) both completed successfully. Chromium smoke covered synthetic standard controller movement, manual and credits access, modal input isolation, difficulty persistence and offline resume. Downloaded desktop and mobile screenshots were inspected; the mobile layout requires vertical scrolling. The downloaded npm audit report contains zero vulnerabilities in all severity categories. Physical controller compatibility and subjective human campaign quality remain unverified. GitHub Actions reports non-blocking legacy Node runtime deprecation warnings. Feature development is frozen. Further changes should target reproducible defects. Human difficulty, subjective art/audio quality and compatibility with devices beyond the tested Chromium configurations remain unverified. See the release history below for the evolution of the game.

## Authored campaign (C64 architecture revision)

The four campaign maps now use hand-designed 17×13 plans: prison cell blocks and guardroom; buried city with a market, plaza, theatre and two shrines; fractured memory galleries; and a three-anchor ritual complex. The Salt Warden guards the only passage to the first boss. Objectives, landmarks, enemies and guaranteed equipment stay in deliberate locations. Seeds still vary optional event locations, additional loot and combat rolls. Existing v5 saves retain their stored maps; start a new expedition to see all four new plans. Smaller custom maps retain the legacy generator. Run `npm run validate` for topology and campaign regression tests.

### Architectural renderer

The C64 renderer now shows named bilingual locations, distinct masonry, prison grilles, mirror galleries, ritual geometry, paving, open chamber sides, framed transitions and visible altar, refuge, NPC and stair landmarks. These are decorative; no extra collision gates or puzzles are introduced. The renderer recognizes the four authored plans and falls back to generic geometry for older procedural saves. Still one 320×200 framebuffer, with bounded drawing operations rather than per-pixel dithering.

### Environmental mechanisms

Each authored floor contains a clue and an optional interactable mechanism. Read the clue, then operate the corresponding switch. Floor IV also requires its existing three anchors. The mechanisms open real walkable routes or a concealed memory cache, with one-time loot. The first shortcut cannot bypass the Salt Warden. These puzzles are optional and do not replace the existing mandatory quest gates. State is stored in the existing v5 save's map, quest flags and loot. Older procedural saves do not acquire mismatched mechanisms.

Regression coverage includes the real scene's clue/switch/save/load/reward methods using simulated storage, and every view of the four closed and opened maps (3,196 camera positions/orientations). A real browser visual playthrough remains necessary.

### Indexed pixel art (r7)

Four muted horror palettes, 14 original 17×20 indexed creature silhouettes, nine wall materials with three light levels (108 cached variants), perspective paving, and depth-tested creature sprites replace the flat prototype art. No extra renderer layers or map changes. The aesthetic is 16-bit inspired within the existing 320×200 viewport, not hardware-authentic C64 graphics. Automated render coverage uses simulated Canvas; visual review and hardware performance remain pending.

### Gothic Pixel Art — r8

Four expanded original boss silhouettes (50×60 indexed pixels), refined regular enemies (34×40), 28 combat animation frames, 17 prop types, 44 deliberately placed room furnishings, distinct boss-wall reliefs, localized light levels and illustrated inventory entries. Combat-only idle animation is capped at 5 Hz, paused when hidden and disabled by reduced motion. Four act-specific three-voice synthesized ambient chords use the existing audio controls. The map, collision grid and save schema are unchanged. These are programmatically authored pixel assets, not hand-painted production-grade artwork. Simulated rendering checks cover 3,196 camera views and all 14 enemies; real-browser visual/audio quality and balance still require playtesting.

### Gothic Edition — r9

Original programmatic 16-bit-inspired art within the established 320×200 framebuffer: 128×128 wall textures, perspective ceiling masonry, room-specific paving, 14 refined creatures with six generated poses each (84 total), 10 first-person weapon assets, animated torch light, 25 prop types and 74 authored placements, sparse act-specific particles, a new title illustration, brass UI framing and illustrated stage panels. Existing three-voice act ambience remains. All effects respect reduced motion and stop rendering when the tab is hidden; the movement grid and v5 save schema are unchanged. Automated checks cover all 3,196 closed/open map camera views and 14 combat sprite types, 10 equipment selections, and a full campaign route using combat fixtures. Programmatically refined poses are not hand-drawn bespoke animations. Real browser visual/audio playtesting and performance measurements remain necessary.

### Gothic Bestiary — r10

Fourteen individually authored native-resolution raster illustrations (76×104 regulars, 100×120 bosses), 231 explicitly authored polygon layers, and six generated combat poses per creature replace the enlarged glyphs. Adds three class portraits and four act-specific illustrated transition panels. All assets are original programmatic pixel art, not commissioned hand-painted production assets. Maps, collisions, balance and save format remain unchanged. Real-browser visual playtesting remains pending.

### Architectural dressing — r11

64 deliberately placed permanent-wall anchors (15/17/15/17 per act). Wall fixtures use the exact ray-hit face, not a billboard; side furniture respects its wall-side footprint and is suppressed when an enemy or loot occupies its tile. Interactable positions remain unchanged. Removes camera-relative boss furnishings; objects and creatures share a depth-sorted pass with wall occlusion. Checks include open and closed secret doors, all 3,196 camera views, anchor footprints, reserved cells and occupied-cell suppression. Visual composition still requires real-browser review.

### Golden Gothic — r12

Antique-gold/oxblood interface, ivory text, differentiated vitality/sanity/experience meters, class portrait in the character panel, themed codex/options/daily/achievements dialogs and more legible responsive controls. The dungeon artwork, geometry, mechanics and save data remain unchanged. Corrects the viewport sanity denominator to use the engine's maxSanity() including equipment, and localizes the act heading. Main palette pairs are checked for text contrast; real browser visual and responsive testing is still required.

### Definitive Gothic development — r13

Adds a discovered-only parchment map with known objectives, a low-sanity warning (the existing minimap can still lie), actual weapon/charm equipment slots and stat comparisons, cached wall-aware light propagation, shallow pilaster reliefs on solid faces, guardian illustrations and low-health visual cues, and rare stereo ambient tones after movement. No new collisions, combat rules, save schema or RNG changes. Tests cover the 3,196 simulated camera views, 64 decorative anchors, four map states and a campaign route with combat fixtures. The label describes an art direction, not a certified final release; visual, audio, balance and real-browser QA remain pending.

### Definitive Gothic development — r14

Adds projected corridor vault ribs (decorative upper geometry), 14 creature-specific generated motion profiles, low-sanity peripheral apparitions, and modal input isolation. No combat stats or map collisions changed. The automated strategic player uses normal movement, combat, equipment, consumables, rest, save/load and ending actions; it knows the map and uses a deterministic policy, but never modifies health, damage, RNG or enemy stats. 60/60 runs reached and persisted a selected ending; 69,320 input actions; three distinct endings observed. This does not measure first-time player difficulty. Actual browser, device and audio QA still pending.

### Release assurance — r15

Preserves the original local checkpoint if parsing, validation or presentation fails; applies semantic checks to local and imported saves; checkpoints the final decision before choosing an ending. A deterministic strategic player reached all five endings across 73 successful expeditions (85,605 actions), with 5 selected high-sanity seeds and 8 secret-ending routes. This is not a human difficulty assessment. Added save-recovery and Chromium smoke scripts; browser QA is not yet verified.

Run `npm run release-check` for the focused static/engine suite.

### Release polish — r16

Feature freeze: no campaign, art or balance changes. Immediately mute and release transient audio nodes, close audio context on shutdown, avoid unchanged text-layer redraws, refresh localized HUD even with reduced motion. Added audio lifecycle checks and stronger Chromium assertions. The previous r15 Release QA and Pages deployment both succeeded. The r16 browser workflow must pass before declaring the new revision verified. Prior npm installation reported one high-severity advisory; collect audit details separately, rather than applying an unreviewed force upgrade.

### Release assurance — r16 maintenance

The r16 runtime passed Release QA and Pages deployment (runs 46166140480 and 46166140264). No runtime assets or game content changed in this maintenance commit. Vite updated from 7.1.5 to 7.3.8 within major 7; Playwright pinned to 1.65.1. CI now generates a lockfile before running a mandatory high-severity npm audit, and uploads that lockfile with the report for reproducibility. The repository does not yet contain a committed lockfile. The standard `npm test` and `npm run check` commands use the proven release suite; legacy checks remain available through `npm run test:legacy` and named scripts. Removed script aliases targeting nonexistent files. Chromium smoke now uses a fixed seed and verifies offline resume as well as online play. These changes require a new successful workflow run; subjective visual/audio quality and complete human playthrough are not established by automation.

### Definitive Gothic release closure — r17

The r16 maintenance run [Release QA](https://github.com/ivan7800/Abyssal-Descent/actions/runs/46166583481) and [Pages](https://github.com/ivan7800/Abyssal-Descent/actions/runs/46166583397) both passed. Its downloaded npm report records 0 vulnerabilities in all severity categories. The exact audited package-lock.json is committed (SHA-256 ee63e076066a5a8a76b798aef25d62e784d5f417c1257c8028d549112a5e58e3); CI uses npm ci and retains the audit gate. Actual screenshot review identified a stale legacy version badge and screenshots captured during act transitions. r17 fixes the badge in all presentation layers and waits for the transition to close before captures. No dungeon art, mechanics or save data changes. Release checks remain automated, not a substitute for human audiovisual playtesting. The r17 run must pass independently.
