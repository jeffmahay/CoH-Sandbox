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

## Phase B batch 1 (feature branch phase-b-concealment)
Removed unrelated dialog API guard from privateScreen; mandatory facing and secret setup callbacks now run without showModal. Added tests/phase-b-privacy.cjs. Baseline reproduced pending facing without dialog support. Three inline scripts parsed with Function; new test executed via JS harness with fs/path/assert stubs: 8 equality assertions passed plus extraction guard. Native Node, existing suites and browser not run. Main and release version unchanged; do not deploy yet. Next: immediate revelation timing, recon handover and rules source verification.

Phase B batch 2: all three rulebooks now available in project. SoS3 v70 §§11.2/11.7 verified; recon now invokes mandatory private owner facing and hands device back to attacker before attack. Three inline scripts parsed; no browser or full action regression run. UI direction approved for next work: hex-first selection, contextual actions, structured combat reports, responsive panels; independent artwork import, preserve existing maps and rules. Do not merge or deploy before regression gates.

Phase B batch 3: SoS v70 p21 §§11.1–11.2 checked. movementReveal invoked at normal/group route waypoints, single move before bonus, bonus and Rapid Deployment. Four isolated cases passed in JS harness; persisted tests/phase-b-revelation.cjs (native Node not run). Syntax parsed. Full action integration, cargo/facing ordering, hidden group timing and browser privacy still require validation. No UI changes yet.

Batch 4 partial: group attack preserves intrinsic sniper V07 until a finalized battle die is 1; hidden enemy targets excluded from group click/commit/stack expansion. 144 isolated helper cases passed in JS harness; saved test, native Node not run. SoS Mission 1 setup has no hidden allowance. Group V07 applicability and reroll timing provisional, full group action tests and scenario deployment pending.

Batch 5 partial: extracted drawSmoke and dissipateSmoke, moved smoke label away from terrain text. Four rotation cases (20 conditions) passed with simulated SVG nodes; saved tests/phase-b-smoke.cjs. Syntax parsed. Browser visual check, full action integration, deployment and privacy audit remain open. Main unchanged. UI work may be planned independently but Phase B not release-certified.
