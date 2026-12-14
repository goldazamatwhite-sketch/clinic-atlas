# Night Shift Pro — Design Doc (Pocket Clinical Atlas)

**Date:** 2026-05-15  
**Project:** `pocket/pocket-clinical-atlas-v1-main` (Vite + React 18 + TypeScript + Tailwind v4 + Capacitor Android)  
**Product name (UI):** «Карманный клинический атлас» (RU/KZ)

## Intent and why
The app is a pocket clinical reference for nurses/doctors used on a phone, including stressful/emergency situations. The current UI is a utilitarian dark slate interface but feels visually noisy and inconsistent (mixed text sizes, loud gradients, generic dark palette). The goal of this redesign is to make it calmer, clearer, and faster to scan during a shift (including night shift) while preserving all existing clinical content and logic.

User chose direction: **Variant 2 — "Night Shift Pro"** (evolution of the current dark theme), applied to all screens.

## Goals
- Improve readability and visual hierarchy on mobile (one-hand, quick scanning).
- Make emergency content feel urgent but not chaotic; warnings readable without alarm fatigue.
- Unify visual language across all modules (Emergency, Pain, Falls, Waste, Training, Settings).
- Preserve all existing functionality, data, calculators, algorithms, RU/KZ translations, and localStorage behavior.
- Keep the app lightweight (no new heavy dependencies).

## Non-goals
- No changes to clinical content, formulas, algorithm steps, doses, regulations, or translations meaning.
- No backend/Supabase integration work.
- No routing refactor (react-router is installed but not used; keep current state-based navigation).
- No large component-architecture rewrite required (logic stays in `App.tsx` unless a small extraction is clearly helpful).

## Anti-goals (would be a failure even if "prettier")
- Reduced readability (low contrast, small text, tiny tap targets).
- Emergency/warning information becoming less noticeable.
- Breaking calculator logic, history, language switch, or module navigation.
- Adding visual clutter/animations that slow scanning.

## Constraints
- Stack: React 18, TS, Vite, Tailwind v4 (`@import "tailwindcss"` in `src/index.css`), Capacitor Android. No Tailwind config file present; prefer CSS variables / Tailwind utilities.
- Main UI lives in `src/App.tsx` (~2600 lines) with inline module components; data in `src/data/*`, i18n in `src/i18n/translations.ts`, state in `src/context/AppContext.tsx`.
- Mobile-first; bottom fixed nav exists. Must respect safe-area.
- Keep RU/KZ toggle and existing keys.
- User requested "suggest options" then confirmed Variant 2; no other explicit brand assets provided.

## Approaches considered
1. **Clinical Clean (light, medical)** — white surfaces, strong semantic color coding, optional dark mode. *Tradeoff:* best daytime readability/trust but bigger visual shift; can glare at night. Not chosen.
2. **Night Shift Pro (dark evolution) — CHOSEN** — keep dark base but refine palette, hierarchy, spacing, and component consistency; semantic accents only. *Tradeoff:* less daytime brightness than light theme, but matches current app and night-shift use; lowest risk.
3. **SOS Focus (action-first)** — emergency-first home with big quick actions. *Tradeoff:* fastest in emergencies but weaker for reference/training; makes home feel alarmist. Not chosen (can borrow the small "quick SOS" strip as a secondary element inside Variant 2).

## Design decisions (approved direction)

### Visual language
- **Palette (dark, calm):**
  - Background: `#0B1220` (app), elevated surface: `#131D31`, surface-2: `#18243A`, border: `#24324A`.
  - Text: primary `#EAF0F8`, secondary `#A9B7CC`, muted `#7F8DA3`.
  - Semantic accents (used sparingly): Emergency/critical `#E25555` (muted red, not neon), Warning `#E2A23A`, Action/info `#4C8DFF`/`#45B6A5` as needed, Success `#43B07A`.
- **Typography:** clear scale (page title ~22-24px, section 16-18px, body 15-16px, meta 12-13px), line-height 1.4-1.6 for body, tabular numerals where useful. Keep system/Inter stack already used.
- **Spacing/radius:** 8px spacing rhythm, cards radius 14-16px, buttons/inputs 12px, chips 999px. Minimum tap target 44px height.
- **Iconography:** keep `lucide-react`; icons in muted containers, not decorative.

### Layout & components
- **Header:** compact, dark surface, title + language toggle + menu; back button when not on home. No heavy blur needed; subtle border bottom.
- **Home:** remove loud gradients. Top = small disclaimer (calm amber-tinted info). Then "Экстренно" quick-access strip (4 top emergencies: СЛР, Анафилаксия, ОКС, Инсульт) as compact tappable chips/buttons. Then module cards list: left color bar/icon, title, short desc, count badge, chevron. Bottom "Нормативная база" as quiet info card.
- **New UI label (bilingual, confirmed):** quick-strip label uses i18n key (e.g. `quickEmergency`): RU `Экстренно`, KZ `Шұғыл`. No hardcoded Russian-only new labels.
- **Quick-strip navigation (builder call):** tapping a quick item opens the algorithm inside the Emergency module (`screen='emergency'`, `selectedAlgo=<id>`), bottom nav highlights Emergency; Back uses existing behavior and returns to the Emergency algorithms list (not Home). This keeps navigation consistent with current state model.
- **Bottom nav:** 5 items retained (Home/Emergency/Pain/Falls/Waste). Quieter inactive state; active = soft tinted pill + accent color per module; labels readable. Home active uses a neutral/info accent (blue-gray), not red. (Builder call.)
- **Emergency list:** segmented control (Алгоритмы/Калькуляторы) styled as calm tabs; list rows as uniform cards with icon, title, step/count meta.
- **Algorithm detail:** title block with regulation; steps as vertical timeline (numbered circles + line); Equipment/Doses/Warnings as consistent cards (warning card amber-tinted, left border).
- **Calculators:** consistent form layout (label, input/select, unit), primary calculate action, result card with clear emphasis; warning/critical states use amber/red semantic cards. History list readable.
- **Pain/Falls/Waste:** same card/form/result patterns; score/severity blocks use semantic color but restrained.
- **Training:** knowledge cards and test UI use same surfaces/typography; correct/incorrect states green/red but muted.
- **Settings:** simple grouped list/card.

### Motion/accessibility
- Minimal transitions (color/background/opacity 150-200ms). No distracting animation.
- Contrast: body text and key labels meet WCAG AA against dark surfaces; do not use low-contrast slate-on-slate for important content.
- Keep visible focus/active states for touch.

## Files expected to change
- `src/index.css` — theme tokens (CSS variables), base styles, input/range/scrollbar tweaks, utility classes for surfaces if needed.
- `src/App.tsx` — restyle screens/components (classNames/structure) while preserving state/logic/handlers/data flow.
- Possibly small tweaks in `src/main.tsx` only if needed (not expected).
- No data/translation key changes required; may add a few translation keys only if a new UI label is introduced (avoid unless necessary).

## What's left to the builder
- Exact spacing/pixel tweaks while implementing (within the scale above).
- Exact icon choices for quick-SOS chips (reuse existing lucide icons).
- Whether to extract a few small presentational helpers inside `App.tsx` for repeated card styles (optional, only if it reduces duplication without behavior change).
- Verifying the "Экстренно" quick strip maps to existing algorithm IDs (`cpr`, `anaphylaxis`, `acs`, `stroke`).

## Verification (for implementation phase)
- `npm run typecheck` passes.
- `npm run build` passes.
- Manual smoke check in browser at mobile width: home, emergency list/detail, one calculator result, pain, falls, waste, training, settings, RU/KZ toggle, bottom nav, back navigation.
- No console errors on navigation.
