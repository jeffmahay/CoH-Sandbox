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

## 0.10.6 — consolidated UI release
Main now contains the UI branch index from 7c2b93b09a0ee4d4dd6de2ce88648f9838f5304c with version bump only. Chromium workflow run 50283609848 passed Mission 1 startup, viewport bounds, board visibility, rotation and page error checks at 390x844 and 844x390. Three inline scripts parsed after version bump. Version metadata and service worker cache updated to 0.10.6 (796b582c7041a0b9d85bdb74b6afdf31d68194d8). No storage schema or map changes intended; save/offline and stack interactions not independently browser-tested. Pages deployment not verified. Phase B ab76a1e4ae54e3f2fa2d520903140ace30a19875 remains separate and uncertified. User approved consolidation into existing application; no new repo or preview site. Next validate Phase B privacy and concealment before integrating into main. Keep gameplay first and changes small.
