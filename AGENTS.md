# CoH Sandbox agent instructions
Read PROJECT_STATE.md, KNOWN_ISSUES.md and RULES_DECISIONS.md before changes. Verify main HEAD and use the handoff SHA as a baseline, not an instruction to reset. Repository is authoritative; chat history is supplementary.
- Keep main playable; use short-lived feature branches for risky changes, no standing develop branch. Never overwrite unrelated changes.
- Preserve mobile/offline operation, single-file distribution, approved maps 1,2,3,5,7, save compatibility, printed counter variants and edition-specific statistics. Never silently normalize or merge variants.
- Ground official mechanics in exact rulebook/mission/card sources; distinguish official, approved house, experimental and unresolved rules. Do not invent missing rules.
- Characterize actual source before extraction. Test live code, deterministic RNG, browser behavior and save fixtures; report duplicate coverage and mocked boundaries. Never call an untested feature verified.
- Work in batches but stop for unresolved rule decisions, destructive changes, permission blockers or failed release gates. No manual playtest required until requested; record outstanding manual checks.
- Update PROJECT_STATE and relevant issue/rule docs in every batch/PR. Record actual commands/results, limitations and next task. Pin the final commit SHA in the conversation handoff (a file cannot contain its own commit hash).
- Keep docs tool-neutral. Do not expose credentials or private saves.
