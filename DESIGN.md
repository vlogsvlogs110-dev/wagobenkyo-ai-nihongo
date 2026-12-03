---
name: WagoBenkyo — AI Nihongo Master (Kyoto Indigo Study Ledger)
description: Warm washi ivory paper, deep Kyoto indigo ink, and vermilion hanko seal system for WagoBenkyo's Android APK landing and study surface.
colors:
  primary: "#c53828"
  primary-hover: "#a82c1e"
  indigo-ink: "#1a2948"
  indigo-deep: "#090d30"
  washi-ground: "#f5eee6"
  washi-paper: "#f6f2e9"
  charcoal-ink: "#1e2433"
  muted-ink: "#4f5666"
  rule-ink: "#c5c2bb"
typography:
  display:
    fontFamily: "\"Lora\", \"Rasa\", \"Noto Serif JP\", Georgia, serif"
    fontSize: "2.75rem"
    fontWeight: 700
    lineHeight: 1.12
    letterSpacing: "-0.02em"
  body:
    fontFamily: "\"Be Vietnam Pro\", \"Hiragino Kaku Gothic ProN\", system-ui, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.5
    letterSpacing: "0em"
  mono:
    fontFamily: "ui-monospace, \"Cascadia Mono\", \"Consolas\", monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.4
rounded:
  sm: "4px"
  md: "6px"
  lg: "8px"
  card: "12px"
  pill: "999px"
spacing:
  sm: "8px"
  md: "16px"
  lg: "28px"
  xl: "56px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#ffffff"
    rounded: "{rounded.lg}"
    padding: "13px 22px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
  ledger-spread:
    backgroundColor: "{colors.washi-paper}"
    rounded: "{rounded.lg}"
---

# Design System: WagoBenkyo (Kyoto Indigo Study Ledger)

## Overview

The **Kyoto Indigo Study Ledger (帳面)** visual system pairs warm washi ivory paper (`#f5eee6` / `#f6f2e9`) with deep Kyoto indigo ink (`#1a2948` / `#090d30`) and vermilion hanko seal red (`#c53828`). It is built for Vietnamese learners of Japanese evaluating and downloading `NguyenVanTrung-ST6.apk`.

## Colors

- **Washi Ground (`#f5eee6`) & Paper (`#f6f2e9`)**: Primary page and double-page workbook surfaces.
- **Indigo Ink (`#1a2948`) & Deep Indigo (`#090d30`)**: Book cover bindings, stitched spine, section rules, headings, and primary UI borders.
- **Vermilion Seal (`#c53828` / hover `#a82c1e`)**: Reserved strictly for the primary APK download CTA (`Tải APK`), active `N5`–`JLPT` thumb-index tab, live JLPT countdown badge, and Trung Sensei red-ink grammar corrections.
- **Charcoal Ink (`#1e2433`) & Muted Ink (`#4f5666`)**: Body copy and technical file metadata.

## Typography

- **Display (`Lora` / `Rasa` / `Noto Serif JP`, 700)**: Used for page headlines (`44px`), section titles (`32px`), brand title (`28px`), and Kanji specimen glyphs (`96px`).
- **Body (`Be Vietnam Pro`, 400/500/700)**: Self-hosted with full `vietnamese`, `latin-ext`, and `latin` subsets for crisp Vietnamese diacritics alongside Japanese Kana/Kanji.
- **Monospace**: Used for `NguyenVanTrung-ST6.apk` file metadata and the `24:59` JLPT timer (`font-variant-numeric: tabular-nums`).

## Layout

- **Max container width**: `1376px`, centered with `56px`–`68px` horizontal padding on desktop, collapsing to `28px` under `1120px` and `12px`–`16px` under `640px`.
- **First Viewport**: Two-column double-page ledger (`grid-template-columns: 1fr 1fr`) with a central stitched spine and right-edge `N5`–`JLPT` thumb-index tabs. Below `1120px`, collapses to a single column with horizontal level tabs.

## Elevation & Depth

- `.ledger-spread` uses `0 18px 40px -16px rgba(9, 13, 48, 0.25)` and thick indigo outer bindings (`14px` left, `10px` right).
- `.kanji-card-btn` uses a multi-layered stacked-card offset shadow (`-7px 6px 0 -1px #f3efe6, -7px 6px 0 0px #1a2948`) to represent physical flashcard stacks.

## Shapes

- Sharp, book-like radii: `3px`–`4px` for seals and badges, `6px`–`8px` for ledger panels and primary buttons, `12px` for the Kanji flashcard, and `999px` for version/reading pills.

## Components

- **Primary Download CTA (`.primary-download-btn`)**: Vermilion `#c53828` button with white text and a square `合格` hanko seal mark.
- **Kanji Flash Match Card (`.kanji-card-btn`)**: Interactive 4-quadrant genkōyōshi practice grid cycling through level-specific Kanji cards.
- **Thumb-Index Tabs (`.level-tab`)**: Vertical right-edge tabs on desktop, horizontal pill tabs on tablet/mobile.

## Do's and Don'ts

- **Do** self-host Vietnamese and Japanese webfont subsets locally under `landing/fonts/`.
- **Do** keep vermilion `#c53828` focused on primary download actions, active state, and Sensei red-ink notes.
- **Don't** add eyebrow/kicker pills above `<h1>` headings.
- **Don't** replace the double-page ledger with generic SaaS card grids or phone mockups.
