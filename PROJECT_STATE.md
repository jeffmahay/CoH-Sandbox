# Project state — 2026-12-04
## Verified baseline
Repository jeffmahay/CoH-Sandbox, main, application baseline commit 2c062a7aeb559d449cb0dc913d296fc51dfe2a61. version.json reports 0.10.5 preview; index and service worker match. index.html 143723 characters, 78 lines. Documentation-only commits do not change application version.
## Audit
All three inline scripts parsed with JavaScript Function constructor. Four suites executed against pinned index source using JS harness with fs read stub: gameplay 37/37, audit 40/40, mission 41/41, special 57/57. Total 175 assertions, 98 distinct assertion names (not a measure of distinct mechanics). All exit codes zero. Gameplay/special/mission extract actual B closure and replace rendering/dice display, inject fake DOM/storage/random and helper functions; mission additionally supplies fixture setup. Audit suite extracts 20 named live helpers and roads, uses synthetic context; contains copied helper text but replaces that block at execution. No full browser or native Node run performed. No push workflow runs returned for baseline; CI configuration not conclusively inventoried. No complete tree listing available through current connector.
## Roadmap
A: continuity docs and initial source/test audit (done); complete tree/CI inventory when tooling permits.
B: finish concealment: mandatory immediate owner facing, scenario-specific secret deployment, hot-seat privacy, group/reroll V07, smoke browser verification and dedicated tests.
C: CI syntax and regression gates, deterministic RNG, live characterization tests, early Playwright, versioned save schemas and real save/map fixtures.
D: required single-file bundle, extract LOS then movement incrementally, automated cache hash and tested Pages deployment.
E: fortifications, obstacles, multiboard/Mission 7, remaining missions, official solo AI, RSG and historical formations/points.
## Changelog
0.10.5 preview: current source contains hidden group movement, deferred revelation facing, intrinsic sniper Concealed Fire and smoke markers. Exact differences from 0.10.4 not yet audited; do not infer completion.
## Handoff
Read four docs, verify current HEAD and application baseline, resume Phase B unless audit blockers require attention. Use exact final commit SHA supplied in handoff message. No gameplay changes in this documentation batch.

## UI redesign batch 1 — independent feature/ui-redesign
Base main 49a920fc04f4eb9e7e11d623eeff1f4442396791; Phase B checkpoint ab76a1e4ae54e3f2fa2d520903140ace30a19875 remains uncertified and untouched. User prioritizes usability and minimal bloat over polish. Keep vanilla JS, SVG, single-file runtime and existing engine. No new runtime dependencies or broad refactor.
Prototype: prototypes/ui-layout.html, standalone fixture only; responsive map and stack panel, selection, illustrative move highlights, rotation, cancel/reset. No gameplay, persistence or hidden data. Script parsed with JavaScript Function constructor (1/1); no browser execution. Production index unchanged. Prototype commit 76002ffb63f9cd90bee3450e0095828957e6984d.
Source inspection: tap(c) delegates to B.tapHex(c); tapHex already handles friendly stacks, legal targets, group and mandatory prompts. render() calls actionUI(), cardUI(), fieldHUD(), draw(); reuse these rather than build a parallel engine. Minimal adapter boundary: UI calls existing B methods; engine supplies visible stack, legal actions/targets and resolved results; no raw hidden state in UI. Preserve existing storage and maps. Next: characterize live browser selection, movement, rotation, save/resume and privacy before changing production layout; then small CSS/layout changes and stack improvements. Playwright not yet installed or executed in this batch. Artwork deferred, not a dependency. No merge/deploy.

## UI redesign batch 2 — playable layout preview
Production index on feature branch only: appended 1060 characters of responsive CSS; map uses full available width, portrait action panel capped at 32dvh, landscape two-column layout begins at 600px, flexible action grid and 44px buttons. Existing three inline scripts byte-for-byte identical and all parsed via Function constructor. No browser run, no Playwright certification, no gameplay or save changes intended. Commit 5da38299200763405e09c87a5961c0dfb3f031ad. Version/cache unchanged; do not deploy or merge. Preview via branch checkout and local HTTP server (separate origin from stable). Next: browser characterization and actual device layout checks before further interaction changes. Main and Phase B untouched.
