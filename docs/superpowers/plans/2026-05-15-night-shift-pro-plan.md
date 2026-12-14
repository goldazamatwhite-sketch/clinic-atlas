# Night Shift Pro (Pocket Clinical Atlas) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Restyle the Pocket Clinical Atlas into the "Night Shift Pro" dark theme across all screens while preserving all existing behavior, data, and RU/KZ content.

**Architecture:** Keep the existing single-app structure (`src/App.tsx` state-based navigation, local data/i18n/context). Apply a tokenized dark palette via CSS variables in `src/index.css` and update Tailwind classNames/markup in `src/App.tsx` by screen section. No logic/formula/data changes; only presentation + one new i18n label.

**Tech Stack:** React 18, TypeScript, Vite 6, Tailwind CSS 4 (`@import "tailwindcss"`), lucide-react, Capacitor Android (unchanged).

**Spec:** `docs/superpowers/specs/2026-05-15-night-shift-pro-design.md`

## Global Constraints

- Preserve all existing functionality: navigation, calculators, algorithm content, training test logic, history (`localStorage` key `sos_nurse_history`), language (`sos_nurse_lang`), RU/KZ toggle.
- No clinical content/formula/regulation text changes; no data schema changes.
- No new heavy dependencies. No routing refactor. No large component extraction/refactor required.
- Palette (semantic, calm dark): bg `#0B1220`, surface `#131D31`, surface-2 `#18243A`, border `#24324A`, text `#EAF0F8/#A9B7CC/#7F8DA3`; accents emergency `#E25555`, warning `#E2A23A`, action/info `#4C8DFF`, success `#43B07A` (used sparingly).
- Mobile-first; minimum tap target 44px; keep safe-area bottom padding; body text contrast >= WCAG AA on dark surfaces.
- New UI labels must be bilingual (RU/KZ) via `t()` keys; no new hardcoded Russian-only labels.

## Review Focus

- RU/KZ toggle: new "Экстренно/Шұғыл" label switches with language and no missing-key fallback is shown.
- Quick-strip navigation: tapping quick item opens algorithm inside Emergency (`screen='emergency'`, selected algo set), bottom nav shows Emergency active; Back returns to Emergency list (not Home).
- Calculator flows still compute and render results/warnings/critical states after className/markup edits (no handler/prop breakage).
- Readability/regression: primary body text is not low-contrast (`slate-400/500`-style) on dark surfaces; tap targets remain >= 44px.
- Build integrity: `npm run typecheck` and `npm run build` pass with no TS/JSX errors after large `App.tsx` edits.

---

### Task 1: Theme Foundation & Bilingual Label

**Files:**
- Modify: `index.html`
- Modify: `src/index.css`
- Modify: `src/i18n/translations.ts`
- Test: manual/CLI verification (no test framework configured)

**Interfaces:**
- Consumes: existing i18n shape `translations[lang][key]` and `t()` from context.
- Produces: i18n key `quickEmergency` (`ru: "Экстренно"`, `kz: "Шұғыл"`); CSS variables/base styles used by all later tasks.

- [ ] **Step 1: Add bilingual key**

In `src/i18n/translations.ts`, add `quickEmergency: 'Экстренно',` in `ru` (near `emergency`/home labels) and `quickEmergency: 'Шұғыл',` in `kz`.

- [ ] **Step 2: Update HTML shell colors**

In `index.html`, set `<meta name="theme-color" content="#0B1220" />` and body inline style background to `#0B1220` (text `#EAF0F8`) to match the app theme and avoid white/dark flash mismatch.

- [ ] **Step 3: Add theme tokens and base component styles**

In `src/index.css`, define `:root` CSS variables for the palette above (`--bg`, `--surface`, `--surface-2`, `--border`, `--text`, `--text-muted`, `--danger`, `--warning`, `--info`, `--success`). Update `body` background/color to use vars. Keep scrollbar/range/number-input/reset rules; adjust scrollbar/thumb and input focus colors to fit the new palette. Add small reusable utility classes only if needed (e.g. `.app-surface`, `.app-card`) — avoid over-abstracting.

- [ ] **Step 4: Verify typecheck**

Run: `npm run typecheck` (workdir: `pocket/pocket-clinical-atlas-v1-main`)
Expected: PASS (exit 0).

- [ ] **Step 5: Commit**

```bash
git add index.html src/index.css src/i18n/translations.ts
git commit -m "style: add night shift theme tokens and quick emergency label"
```
(Note: repo is not a git repo; if no git repo, skip commit or initialize only if user asks.)

### Task 2: App Shell (Header, Menu, Bottom Nav, Layout)

**Files:**
- Modify: `src/App.tsx` (`AppContent`, `NavBtn`)

**Interfaces:**
- Consumes: existing state (`screen`, `menuOpen`, `lang`), `goHome/goModule/setLang`.
- Produces: consistent shell classes/pattern used by all screen sections; `NavBtn` supports per-item active accent (semantic color) and readable inactive state.

- [ ] **Step 1: Restyle layout container and header**

In `AppContent`, replace root/container classes to use new palette (bg `#0B1220`/`bg-[var(--bg)]`, text primary). Make header a calm surface (`var(--surface)`, subtle border). Keep back button, centered title, RU/KZ toggle, menu button; ensure tap targets >= 44px.

- [ ] **Step 2: Restyle dropdown menu**

Keep existing behavior (`setMenuOpen`, settings navigation). Update menu surface/border/hover to new tokens; readable text.

- [ ] **Step 3: Restyle bottom nav and NavBtn**

In `NavBtn`, add support for an active accent (prop or class) so active state shows a soft tinted pill + semantic icon/text color. Use neutral/info accent for Home, red/blue/orange/green for Emergency/Pain/Falls/Waste. Inactive: muted text/icon, no loud background. Keep fixed bottom, safe-area padding.

- [ ] **Step 4: Verify typecheck**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Manual smoke (shell)**

Run dev server (`npm run dev`) and confirm: header/menu/nav render, language toggles, nav switches screens, active tab visible on mobile width.

### Task 3: Home Screen + Quick Emergency Strip

**Files:**
- Modify: `src/App.tsx` (`HomeScreen`, and small `AppContent` wiring only if needed)
- Modify: `src/i18n/translations.ts` only if a missing key is discovered (avoid)

**Interfaces:**
- Consumes: `t('quickEmergency')`, existing `goModule`, existing algorithm IDs `cpr`,`anaphylaxis`,`acs`,`stroke` (from `emergencyAlgorithms` data/import already present).
- Produces: quick strip that opens Emergency algorithm detail via `goModule('emergency')` + selected algo setter (per spec builder call).

- [ ] **Step 1: Add quick emergency strip UI**

In `HomeScreen` (or a small local section inside it), add a compact "Экстренно/Шұғыл" block above module cards with 4 tappable chips/buttons for СЛР, Анафилаксия, ОКС, Инсульт. Use existing translation keys for names (`cpr`, `anaphylaxis`, `acs`, `stroke`). Style: calm red semantic accent, not neon.

- [ ] **Step 2: Wire quick-strip navigation**

Add props/callback so chip tap sets `screen='emergency'` and `selectedAlgo` to the chosen id. Implement by passing a handler from `AppContent` (e.g. `openEmergencyAlgo(id)`) or by extending `goModule` minimally. Do not break existing module-card navigation. Back behavior remains existing (`setSelectedAlgo(null)` => Emergency list).

- [ ] **Step 3: Restyle home module cards and disclaimer/regulatory blocks**

Replace loud gradients with calm surface cards, left color bar/icon block, count badge, chevron. Keep disclaimer but make it quiet amber-tinted info. Make "Нормативная база" a quiet info card (keep existing hardcoded Russian text as-is unless already keyed; do not invent new copy).

- [ ] **Step 4: Verify typecheck**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Manual smoke (home)**

Confirm: quick strip visible, all 4 chips open correct algorithm detail, bottom nav shows Emergency active, Back returns to Emergency algorithms list; module cards still open modules.

### Task 4: Emergency Module (List, Algorithm Detail, Calculators)

**Files:**
- Modify: `src/App.tsx` (`EmergencyModule`, `AlgorithmDetail`, `CalculatorScreen`, `CalculatorForm`)

**Interfaces:**
- Consumes: `emergencyAlgorithms` data shape (`id,key,steps,equipment,doses,warnings,regulation`), existing calculator definitions/formula logic, history context.
- Produces: unified calm card/timeline/form styles; no behavior changes.

- [ ] **Step 1: Restyle Emergency list and tabs**

Update segmented tabs (Алгоритмы/Калькуляторы) to calm surface/active styles. Update list rows to uniform cards (icon container, title, meta, chevron) with red semantic accent.

- [ ] **Step 2: Restyle Algorithm detail**

Make detail header clear (title + regulation). Render steps as vertical timeline with numbered circles/line. Style Equipment/Doses/Warnings as consistent cards; warnings amber-tinted with left border/icon. Keep content rendering identical.

- [ ] **Step 3: Restyle Calculator list and CalculatorForm**

Unify calculator list cards. In `CalculatorForm`/`CalculatorScreen`, style labels/inputs/selects/buttons consistently (44px targets, clear focus), result block as contrast surface, warning/critical states using amber/red semantic cards. Do not touch formula logic or history add/clear logic.

- [ ] **Step 4: Verify typecheck**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 5: Manual smoke (emergency)**

Confirm: algorithm list opens detail; steps/equipment/doses/warnings readable; at least one calculator (e.g. adrenaline/parkland) accepts input and shows result; warning/critical styling visible when triggered.

### Task 5: Pain, Falls, Waste, Training, Settings

**Files:**
- Modify: `src/App.tsx` (`PainModule`, `PainCalculators`, `PainCalcDetail`, `FallsModule`, `WasteModule`, `WasteCalculators`, `WasteCalcDetail`, `TrainingModule`, `SettingsScreen`)

**Interfaces:**
- Consumes: existing state/logic inside each module (scores, forms, test flow, settings actions).
- Produces: same visual system as Tasks 2-4 across remaining screens.

- [ ] **Step 1: Restyle Pain screens**

Apply shared card/form/result/timeline patterns. Keep scale interactions and calculator logic intact. Ensure score/result severity uses restrained semantic colors.

- [ ] **Step 2: Restyle Falls screens**

Apply same patterns to Morse scale / prevention UI. Keep scoring logic and thresholds unchanged.

- [ ] **Step 3: Restyle Waste screens**

Apply same patterns to classification/reference/calculator UI. Keep calculations unchanged.

- [ ] **Step 4: Restyle Training and Settings**

Training: cards/question options/progress/results styled with calm surfaces; correct/incorrect states muted green/red. Settings: grouped calm list/card; language/theme-related controls (if present) remain functional.

- [ ] **Step 5: Verify typecheck**

Run: `npm run typecheck`
Expected: PASS.

### Task 6: Final Verification & Handover

**Files:**
- Modify: none (unless verification finds issues)
- Test: CLI + manual smoke

**Interfaces:**
- Consumes: completed UI changes from Tasks 1-5.
- Produces: verified working build.

- [ ] **Step 1: Run typecheck**

Run: `npm run typecheck`
Expected: PASS.

- [ ] **Step 2: Run production build**

Run: `npm run build`
Expected: PASS; Vite build completes.

- [ ] **Step 3: Manual smoke checklist (mobile width)**

Check in browser: home quick strip (4 items) + back behavior; emergency algorithm detail; one calculator result; pain; falls; waste; training; settings; RU/KZ toggle (including `Шұғыл/Экстренно`); bottom nav active states; no console errors.

- [ ] **Step 4: Record residual risks**

If any screen has unavoidable rough edge due to monolithic `App.tsx`, note it in handover (do not expand scope).

- [ ] **Step 5: Commit (only if repo exists / user requests)**

If git repo is present and user wants commits, make focused commits per task. Otherwise skip.

## Notes for Implementer

- `App.tsx` is large; edit by component function names (`HomeScreen`, `EmergencyModule`, etc.) to avoid accidental logic changes.
- Prefer replacing repeated class clusters consistently (e.g. card base, section title, primary button, input) but keep edits local/readable.
- Do not remove existing data imports or unused icon imports unless you are certain; avoid churn.
- Keep `index.html` meta/body colors in sync with theme.
