# Aptivo SAT Mobile App — Design System (`DESIGN.md`)

Extracted from Stitch Project `2778119567146644876` (*Aptivo SAT Mobile App*).

> **Source Format Note:** The Stitch screens (`HomeDashboard.html`, `LearnHub.html`, etc.) provide **structured HTML + Tailwind CSS configuration tokens** (`tailwind.config.js` embedded in `<script id="tailwind-config">`), not image-only mockups. All colors, typography, spacing, radii, and transitions below are extracted verbatim from those tokens.

---

## 1. Color Palette

### Light Mode
| Token | Hex | Usage |
|---|---|---|
| `light-primary` | `#005139` | Primary buttons, active progress bars, active nav icon/label, checkmarks |
| `light-on-primary` | `#FFFFFF` | Text/icons on primary buttons & active streak circles |
| `light-primary-container` | `#0F6B4E` | Primary hover/pressed container |
| `light-on-primary-container` | `#97E8C4` | Text/icons on primary container |
| `light-secondary` | `#904D00` | Streak flame accent, amber mission/weak-domain progress bars |
| `light-on-secondary` | `#FFFFFF` | Text/icons on secondary |
| `light-secondary-container` | `#FE932C` | Secondary container |
| `light-error` | `#BA1A1A` | Error state |
| `light-error-container` | `#FFDAD6` | "Needs review · 54%" badge background |
| `light-on-error-container` | `#93000A` | "Needs review · 54%" badge text |
| `light-background` / `light-surface` | `#F7FAF6` | Main screen background |
| `light-surface-container-lowest` | `#FFFFFF` | Elevated cards, floating bottom navbar |
| `light-surface-container-low` | `#F1F5F0` | Completed mission card, XP pill, inactive difficulty pills |
| `light-surface-container` | `#EBEFEA` | Streak pill, progress bar track, segmented tab track |
| `light-surface-container-high` | `#E5E9E5` | Today's date circle, muted bar |
| `light-surface-variant` | `#DAE5DD` | Active bottom navbar pill, icon badge background |
| `light-on-surface` | `#181D1A` | Primary text |
| `light-on-surface-variant` | `#3F4943` | Secondary/subtitle text |
| `light-outline` | `#6F7A73` | Muted outline |
| `light-outline-variant` | `#BEC9C1` | 1px card, pill, and navbar borders |

### Dark Mode
| Token | Hex | Usage |
|---|---|---|
| `dark-primary` | `#86D7B3` | Primary buttons, active progress bars, active nav icon/label |
| `dark-on-primary` | `#003827` | Text/icons on primary |
| `dark-primary-container` | `#0F6B4E` | Primary container |
| `dark-secondary` | `#FFB77D` | Streak flame accent, amber progress bars |
| `dark-error` | `#FFB4AB` | Error state |
| `dark-error-container` | `#93000A` | "Needs review" badge background |
| `dark-on-error-container` | `#FFDAD6` | "Needs review" badge text |
| `dark-background` / `dark-surface` | `#101412` | Main screen background |
| `dark-surface-container-lowest` | `#0B0F0D` | Lowest surface |
| `dark-surface-container-low` | `#181D1A` | Cards, floating bottom navbar |
| `dark-surface-container` | `#1C211E` | Progress bar tracks, segmented tab track |
| `dark-surface-container-high` | `#272B28` | Today's date circle, muted bar |
| `dark-surface-variant` | `#3F4943` | Active bottom navbar pill, icon badge background |
| `dark-on-surface` | `#E0E3DF` | Primary text |
| `dark-on-surface-variant` | `#BEC9C1` | Secondary/subtitle text |
| `dark-outline-variant` | `#3F4943` | 1px card, pill, and navbar borders |

---

## 2. Typography

| Role | Font Family | Size | Line Height | Letter Spacing | Weight |
|---|---|---|---|---|---|
| `display-lg-mobile` | `Bitter` | `28px` | `34px` | `-0.25px` | `700` |
| `headline-md` | `Bitter` | `20px` | `26px` | `-0.2px` | `700` |
| `title-lg` | `Plus Jakarta Sans` | `18px` | `24px` | `-0.1px` | `600` |
| `title-md` | `Plus Jakarta Sans` | `16px` | `22px` | `0px` | `600` |
| `body-lg` | `Plus Jakarta Sans` | `16px` | `24px` | `0px` | `400` |
| `body-md` | `Plus Jakarta Sans` | `14px` | `21px` | `0px` | `400` |
| `label-lg` | `Plus Jakarta Sans` | `14px` | `20px` | `0.1px` | `600` |
| `label-md` | `Plus Jakarta Sans` | `12px` | `16px` | `0.2px` | `600` |
| `mono-sm` | `Red Hat Mono` | `12px` | `16px` | `0.2px` | `500` |

All numeric counters (`14d`, `1,240 XP`, `160 XP to Level 7`, `18m /25`, `5/8`, `142 min total`, `68% ready`) use `tabular-nums`.

---

## 3. Spacing, Radii & Layout Rules

- **Container**: `max-w-[430px]`, `px-page-margin` (`16px`), `pt-gutter-lg` (`24px`), `pb-[104px]`, `gap-gutter-lg` (`24px`)
- **Spacing Tokens**:
  - `gutter-xs`: `4px`
  - `gutter-sm`: `8px`
  - `gutter-md`: `16px`
  - `card-pad`: `20px`
  - `gutter-lg`: `24px`
  - `gutter-xl`: `32px`
- **Border Radii**:
  - `sm`: `6px` (weekly activity bars, segmented tab inner items)
  - `md`: `12px` (buttons, icon badges, segmented tab container)
  - `lg`: `16px` (all cards)
  - `full`: `9999px` (pills, progress bars, floating bottom navbar, streak circles)
- **Borders & Shadows**:
  - Cards & navbar use `1px` solid `outline-variant` (`#BEC9C1` light / `#3F4943` dark).
  - Floating bottom navbar uses `shadow-sm`, `rounded-full`, `bottom-gutter-md` (`16px`), `max-w-[398px]`.

---

## 4. Screens, Copy & Icons

- **Bottom Navbar (4 tabs)**:
  1. `Home` (`home`)
  2. `Learn` (`menu_book`)
  3. `Vocabulary` (`style`)
  4. `Profile` (`person`)
- **Home Dashboard**:
  - Header: `"Tuesday, Dec 8 · Addis Ababa"` / `"Hello, Abebe"` + `14d` (`local_fire_department`) + `1,240 XP` (`bolt`)
  - Momentum Card: `"Level 6 · Scholar"`, `"160 XP to Level 7"`, `"Target 1,480"`, `78%` bar, 7-day `M T W T F S S` strip
  - Hero Card: `"Continue Learning"`, `"Quadratic Equations"`, `"Advanced Math · Question 3 of 10"`, `18m /25` ring, `"Resume 10-min Practice"` button (`play_arrow`)
  - Daily Missions (`"1 of 3 complete"`): `"Review 10 vocabulary words"` (`Completed · +30 XP`), `"Solve 8 Math questions"` (`5/8 · +40 XP`), `"Complete 1 Reading passage"` (`0/1 · +35 XP`)
  - Recommended Focus: `"Needs review · 54%"`, `"Standard English Conventions"`, `"Clauses & punctuation · 6-question drill"`
  - Weekly Activity: `"142 min total"`, 7-day bar chart
- **Learn Hub**:
  - Header: `"Learn"`, `"Official Digital SAT domains & timed drills"`, `"68% ready"`
  - Timed Module: `"Timed Module"`, `"Full SAT Mini-Mock"`, `"22 questions · 35 min"`, `"Start"` button
  - Difficulty filter: `All`, `Foundational`, `Hard`
  - Subject tabs: `Mathematics` | `Reading & Writing`
  - Domain cards with mastery percentage & progress bar

