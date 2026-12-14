# SDD ledger — plan: docs/superpowers/plans/2026-05-15-night-shift-pro-plan.md

Ruling: Not a git repo (no .git). Skipping git-worktree isolation, sdd-workspace script, and commit steps; using manual ledger in docs/superpowers/sdd/night-shift-pro/. Risk if wrong: no commit-per-task rollback history; mitigated by small task scope and typecheck/build gates.
Ruling: No automated UI test framework configured (package.json has only dev/build/typecheck). Per-step "TDD" adapted to: make focused edit -> run `npm run typecheck` -> fix until pass; final `npm run build` + manual smoke. Risk if wrong: visual regressions may slip; mitigated by manual smoke checklist and final review.
Pre-flight: no shared interfaces (tasks are sequential style edits in same files; Task 1 produces `quickEmergency` key consumed by Task 3).
Task 1: complete (no-git, tests: npm run typecheck → PASS). Added quickEmergency RU/KZ, updated index.html theme colors, replaced index.css with Night Shift tokens/base styles.
Task 2: complete (no-git, tests: npm run typecheck → PASS). Restyled AppContent shell/header/menu/bottom nav; NavBtn now uses per-accent active pill.
Task 3: complete (no-git, tests: npm run typecheck → PASS). Restyled HomeScreen with calm cards, added bilingual quickEmergency strip (cpr/anaphylaxis/acs/stroke) opening Emergency detail via openEmergencyAlgo; Back returns to Emergency list.
Task 4: complete (no-git, tests: npm run typecheck → PASS). Restyled EmergencyModule list/tabs, AlgorithmDetail timeline/cards, CalculatorForm inputs/result/history.
Task 5: complete (no-git, tests: npm run typecheck → PASS). Applied Night Shift styling across Pain/Falls/Waste/Training/Settings via targeted fixes + controlled bulk class normalization; removed remaining slate-* color classes.
Task 6: complete (no-git, tests: npm run typecheck → PASS; npm run build → PASS). Smoke checked in browser: home quick strip renders, RU/KZ toggle switches "Экстренно/Шұғыл", quick chip opens algorithm detail in Emergency, Back returns to Emergency list.
Final review: self-review (no git repo / no review-package diff). No blocking defects found; residual risks noted in handover.
