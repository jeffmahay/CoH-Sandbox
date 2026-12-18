# Known issues and validation backlog
- Automatic revelation sets needsRevealFacing; owner can choose later, not mandatory immediate resolution.
- Hidden deployment allowances and hot-seat privacy not fully validated; hidden information may leak via logs, targeting, selection or handovers.
- Hidden group movement exists; dedicated live action tests needed. V07 individual attack exists; group and reroll behavior need verification.
- Smoke rendering code exists; real browser visibility, rotation, dissipation and tap behavior unverified.
- Recon by fire multi-target and sniper target choice need rules review; CAP and spent interactions need coverage.
- Existing suites overlap and use mocked environment; 175 assertions / 98 distinct names at baseline, not full gameplay certification.
- No verified CI/browser run. RNG uses injected sequences in tests; production seeded RNG not established.
- Preserve localStorage coh.maps.v1 and existing battle saves; inspect schemas and obtain sanitized fixtures before migration.
- Prior backlog: group route overlap/congestion, complex elevation LOS, artillery drift, mobile/offline verification, multi-board.
- Full repository tree and exact 0.10.4-to-0.10.5 changes not yet inventoried.

Phase B branch: privateScreen dialog guard fixed and isolated live-function tests pass. Full hot-seat browser privacy, immediate mid-action revelation, existing regression suites and secret deployment integration remain unverified. Existing mandatory facing and secretSetup functions are already called by turn/start respectively; prior backlog descriptions should not be interpreted as absence of implementation.

Batch 2: recon owner-facing handover implemented on feature branch; integration test and browser validation pending. Group V07, reroll interpretation, mid-movement revelation, smoke and scenario setup still open.
