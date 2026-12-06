---
name: "Mori — Gentle Character To-Do Design System"
description: "Calm neutral surfaces with a single muted sage accent, soft-outlined character moments, and minimal typography for a Chiikawa-inspired daily to-do PWA."
---

## Overview

Mori is a minimal, mobile-first Progressive Web App for daily task management, built around a small, pure, soft-outlined original character inspired by Chiikawa-style gentle storytelling. The interface feels like a quiet pocket notebook: generous whitespace, warm paper-neutral surfaces, and unhurried pacing.

- **Target audience:** People who want a calm, low-pressure daily checklist without productivity-app noise, gamified streaks, or visual clutter.
- **Design style:** Quiet Minimalism with Low-Contrast Outlines. Strictly simple and minimal—no heavy drop shadows, no complex gradients, no glassmorphism, no neon or violet AI-template aesthetics, and no emojis anywhere in the UI.

## Colors

The palette pairs airy mint-ivory neutral surfaces (`#F6FBF4`) with a fresh botanical green accent (`#006A42`) and soft mint containers (`#C4ECD1`) for primary actions, active states, and completed checkmarks. Secondary and neutral-variant tones handle subtle dividers and metadata without competing with the checklist.

- **Primary (Fresh Mint-Green):** Reserved for the primary add action, active navigation indicator, and completed task check states.
- **Neutral Surfaces:** Crisp airy ivory ground (`#F6FBF4`) stepped gently to `#F0F5EE` and `#EAEFE9` for task rows and input containers.
- **Negative Constraints:** Never use emojis, neon colors, purple/violet hues, or decorative gradients.

```yaml
colors:
  light:
    primary: "#006A42"
    on-primary: "#FFFFFF"
    primary-container: "#168556"
    on-primary-container: "#F6FFF6"
    secondary: "#436651"
    on-secondary: "#FFFFFF"
    secondary-container: "#C4ECD1"
    on-secondary-container: "#486C57"
    tertiary: "#983F44"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#B7575B"
    on-tertiary-container: "#FFFBFF"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#F6FBF4"
    on-background: "#181D19"
    surface: "#F6FBF4"
    surface-dim: "#D6DBD5"
    surface-bright: "#F6FBF4"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F0F5EE"
    surface-container: "#EAEFE9"
    surface-container-high: "#E4EAE3"
    surface-container-highest: "#DFE4DD"
    on-surface: "#181D19"
    surface-variant: "#D9E6DB"
    on-surface-variant: "#3E4941"
    outline: "#6E7A71"
    outline-variant: "#BDCABF"
    inverse-surface: "#2C322D"
    inverse-on-surface: "#EDF2EC"
    inverse-primary: "#77DAA4"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#77DAA4"
    on-primary: "#003921"
    primary-container: "#3EA271"
    on-primary-container: "#000E06"
    secondary: "#A9D0B6"
    on-secondary: "#133725"
    secondary-container: "#2B4E3A"
    on-secondary-container: "#98BEA5"
    tertiary: "#FFB3B3"
    on-tertiary: "#5F141C"
    tertiary-container: "#D97276"
    on-tertiary-container: "#230003"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#0F1511"
    on-background: "#DFE4DD"
    surface: "#0F1511"
    surface-dim: "#0F1511"
    surface-bright: "#353A36"
    surface-container-lowest: "#0A0F0C"
    surface-container-low: "#181D19"
    surface-container: "#1C211D"
    surface-container-high: "#262B27"
    surface-container-highest: "#313632"
    on-surface: "#DFE4DD"
    surface-variant: "#3E4941"
    on-surface-variant: "#BDCABF"
    outline: "#88948A"
    outline-variant: "#3E4941"
    inverse-surface: "#DFE4DD"
    inverse-on-surface: "#2C322D"
    inverse-primary: "#006D44"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

**Noto Sans** handles both headings and body copy for clean legibility across Korean and Latin scripts, paired with **Source Code Pro** for numeric counters and time stamps. Text stays concise and minimal; standard icon actions (back, close, settings, add, check, calendar, profile) omit redundant text labels when the icon alone is clear.

```yaml
typography:
  display-sm:
    fontFamily: "Noto Sans"
    fontSize: 28px
    fontWeight: 600
    lineHeight: 36px
    letterSpacing: -0.3px
  headline-lg:
    fontFamily: "Noto Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 30px
    letterSpacing: -0.2px
  headline-md:
    fontFamily: "Noto Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 26px
    letterSpacing: -0.1px
  title-md:
    fontFamily: "Noto Sans"
    fontSize: 16px
    fontWeight: 500
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Noto Sans"
    fontSize: 15px
    fontWeight: 400
    lineHeight: 22px
    letterSpacing: 0px
  body-sm:
    fontFamily: "Noto Sans"
    fontSize: 13px
    fontWeight: 400
    lineHeight: 18px
    letterSpacing: 0px
  label-lg:
    fontFamily: "Noto Sans"
    fontSize: 14px
    fontWeight: 500
    lineHeight: 20px
    letterSpacing: 0px
  label-sm:
    fontFamily: "Noto Sans"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.2px
  mono-sm:
    fontFamily: "Source Code Pro"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0px
```

## Layout & Spacing

Mobile-first (`390px`) single-column layout that adapts cleanly to tablet (`768px`, centered `max-w-xl`) and desktop (`1280px`, centered `max-w-2xl` with generous outer whitespace). Built on a strict `4px` / `8px` spacing scale so task rows, headers, and bottom actions align effortlessly.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 20px
```

## Elevation & Depth

Flat tonal layering with low-contrast `1px` ghost borders (`outline-variant` at subtle contrast). No heavy drop shadows, no floating blur sheets, and no glassmorphism. Surface hierarchy relies on stepping from `surface` (`#FAF9F6`) to `surface-container-low` (`#F4F3F1`) and `surface-container-lowest` (`#FFFFFF`).

## Shapes

Soft, approachable corners that echo the roundness of the character illustration without feeling cartoonish. Interactive rows and cards use `16px` (`lg`), buttons and inputs use `12px` (`md`), and circular checkboxes or icon buttons use `9999px` (`full`).

```yaml
rounded:
  sm: 8px
  DEFAULT: 12px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

Motion is gentle, quiet, and purposeful. Task completion transitions settle smoothly in `150ms`, and bottom sheets or inline composers enter in `220ms` with a soft ease-out curve. Nothing bounces excessively or loops continuously.

```yaml
motion:
  state-change:
    duration: 150ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 220ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 140ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tone of voice:** Gentle, concise, unhurried. Short phrases rather than instructional paragraphs. Example: `"오늘 할 일 3개 남았어요"` rather than `"You have 3 remaining tasks to conquer today!"`.
- **Action labels:** Use clear icons alone (`add`, `check`, `calendar_today`, `settings`, `close`) where standard icons are self-explanatory; pair short labels only when needed for clarity.
- **Empty & completed states:** Calm, encouraging one-line note paired with the small character illustration—never exclamation-heavy or emoji-filled.

## Components

Component implementations live as individual HTML sticker sheet files in
`stitch_chiikawa_inspired_minimal_to_do_pwa/components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Button** → `@stitch_chiikawa_inspired_minimal_to_do_pwa/components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@stitch_chiikawa_inspired_minimal_to_do_pwa/components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Checkbox** → `@stitch_chiikawa_inspired_minimal_to_do_pwa/components/checkbox.html` — `checkbox-standard`, `checkbox-group`
- **Input Field** → `@stitch_chiikawa_inspired_minimal_to_do_pwa/components/input-field.html` — `input-field-text`, `input-field-icon`
