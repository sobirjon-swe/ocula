---
name: OPTIKA Prismatic Liquid Glass
description: One bright optical family for employee work, customer care and public discovery.
colors:
  primary: "#215ff4"
  primary-hover: "#174bc5"
  cyan: "#70e2ed"
  peach: "#ffcaab"
  canvas: "#f4f7ff"
  ink: "#122343"
  muted: "#50647e"
  navy: "#142544"
  glass: "rgba(255,255,255,.76)"
  glass-strong: "rgba(255,255,255,.94)"
  edge: "rgba(255,255,255,.9)"
  solid-fallback: "#f8fbff"
typography:
  display:
    fontFamily: "Manrope, var(--ui-font)"
    fontSize: "clamp(50px,5.9vw,84px)"
    fontWeight: 650
    lineHeight: 1.04
    letterSpacing: "-.04em"
  headline:
    fontFamily: "OptikaManrope, sans-serif"
    fontSize: "clamp(28px,2.7vw,40px)"
    fontWeight: 650
    lineHeight: 1.15
    letterSpacing: "-.035em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI Variable', 'Segoe UI', ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    lineHeight: 1.6
  control:
    fontFamily: "var(--ui-font)"
    fontSize: "14px"
    fontWeight: 650
    lineHeight: 1.35
rounded:
  plane: "16px"
  control: "14px"
  public-image: "22px"
  public-masthead: "18px"
spacing:
  control-gap: "8px"
  control-block: "12px"
  control-inline: "20px"
  plane-gap: "24px"
components:
  button-primary:
    textColor: "#fff"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  button-primary-hover:
    backgroundColor: "{colors.primary-hover}"
    textColor: "#fff"
  button-secondary:
    backgroundColor: "rgba(255,255,255,.86)"
    textColor: "{colors.ink}"
    rounded: "{rounded.control}"
    padding: "12px 20px"
  glass-card:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.plane}"
---

# Design System: OPTIKA Prismatic Liquid Glass

## Overview

**Creative North Star: "Prismatic Liquid Glass"**

OPTIKA pairs open cool-white ground, Manrope editorial headings, opaque navy ink, white glass mastheads and cobalt actions. Cyan and peach remain restrained optical accents. Staff and customer surfaces extend the approved public editorial language with readable working planes and familiar controls. This extends Prismatic Liquid Glass without starting another identity.

**Key Characteristics:**
- Cool-white editorial canvas with navy ink and cobalt actions
- White glass planes with inset reflections and directional shadows
- Stable opaque text, tabular figures and familiar controls
- Responsive composition across employee, customer and public surfaces

Source authority: design/prism.css, the three application global stylesheets and their components. Run npm run design:sync after changing the canonical source. scripts/sync-design.mjs --check verifies the generated copies in admin, customer and landing; CI runs this drift check. Surface strategy belongs in .impeccable/surfaces, and product truth in PRODUCT.md.

## Colors

### Primary
Cobalt drives commit actions, current navigation and major introductory regions. Primary buttons use a directional blue gradient and darken on hover.

### Secondary
Cyan creates optical light and selected-locale contrast. Peach appears sparingly in optical artwork and supporting service symbols. Preserve separate semantic error and success feedback.

### Neutral
All three canvases use cool white (#f4f7ff), without cyan page illumination. Ink and muted text stay opaque. Staff rail and masthead, customer masthead and public masthead use white glass with navy ink. Navy anchors the staff account footer, customer bottom tabs and prescription plane, and public footer. Local semantic colors retain their feedback roles.

**The Shared Ground Rule.** Keep cobalt, cyan, navy and white glass recognizable across all three applications; vary composition for each task rather than creating another palette.

## Typography

Headings and brand use Manrope across the family. Staff and customer use --ui-display-font: OptikaManrope, sans-serif. OptikaManrope is an intentional @font-face alias for Manrope, not a different face. Four local WOFF2 subsets cover Latin, Latin extended, Cyrillic and Cyrillic extended, weights 200–800 with font-display:swap. scripts/sync-design.mjs copies the fonts and OFL license to all three public/fonts directories. Public headings retain Next's Manrope loader and --font-display. Body, fields, tables and controls retain the shared readable system stack. Geist Mono is loaded by the public layout but is not the body or display face.

Public hero type uses the display token; at 1100px it becomes 62px, at 760px clamp(44px,11vw,64px), and at 370px 42px. The footer wordmark scales with clamp(80px,17.5vw,250px), becoming 18vw on phones. Public inner headings use clamp(36px,4vw,54px), reducing to 38px on narrow screens. Staff headings use the headline token and Manrope (30px on phones); customer headings use clamp(30px,5vw,40px). Body and supporting text range from 13px to 17px according to density. Money and customer definition-list amounts use tabular numerals. Long translated labels wrap.

## Layout

Use intrinsic-height planes, intentional colored regions and automatic responsive placement. Shared control spacing is recorded above; local dense layouts retain their own spacing.

Employee shell: 248px sticky white rail, 28px gap and 22px outer padding; content capped at 1640px. The 12-column widget grid uses an 8/4 split with a 20px gap. At 1180px the rail becomes a drawer, at 980px widgets stack, and at 640px outer padding becomes 12px. POS retains its dedicated checkout layout.

Customer shell: 760px maximum width, 24px page gutters, safe-area-aware bottom space and floating navigation capped at 620px. Below 380px page gutters become 16px. Public shell: maximum 1320px with 80px total outer allowance, reduced to 48px at 1100px and 36px at 760px. At 760px navigation wraps and the hero, service index, invitations, branches and booking stack. The footer changes from three columns to two, then one at 370px.

## Elevation & Depth

Glass combines translucent fill, blur, saturation, a bright inset highlight and directional shadow. Shared light planes use blur(24px) saturate(150%); dark planes use 145% saturation. The light shadow is 0 18px 48px -28px rgba(28,60,122,.38), inset 0 1px 0 rgba(255,255,255,.94). Navy uses linear-gradient(155deg,rgba(25,50,91,.96),rgba(14,28,55,.94)) and shadow 0 22px 52px -28px rgba(17,38,77,.5),inset 0 1px 0 rgba(255,255,255,.2). Operational depth is restrained; local staff panel shadows are documented below.

Use material behind content, never blur text. Unsupported backdrop filtering and reduced transparency/greater contrast use solid material fallbacks; application-specific rules refine these. Forced-colors uses system colors, visible borders and no shadows. Reduced motion removes animation, transitions and smooth scrolling. State changes generally take .18s; employee content arrival is an opacity-only .28s transition.

## Shapes

Broad softly curved planes define the family. Shared planes and controls use separate radius roles; public image stages use their dedicated radius and customer planes use 16px corners. Public booking artwork retains overlapping elliptical CSS lens forms with reflected rims. The homepage uses original optical concept photography within a curved image stage; its localized caption distinguishes the concept from available branch inventory. Dense tables and stock chips retain smaller corners.

## Components

### Buttons
Shared actions have a 46px minimum height. Primary is white text on a blue gradient with an inset reflection; secondary is ink on white glass with an inset boundary. Hover changes color. Disabled controls use half opacity, disabled cursor and no shadow. Employee action variants retain 44px minimum height; public hero actions are 56px (52px on phones) and booking actions 52px. Transactional controls remain stationary.

### Inputs / Fields
Inputs remain nearly opaque with cool visible borders. Staff fields use 44px minimum height and 12px corners (48px at login); customer fields use 48px minimum height, 10px corners and 16px text. Public booking fields use 48px minimum height and 14px corners. Public booking input text is 16px. Preserve native selects, labels, errors and disabled states.

### Cards / Containers
Shared cards use the light plane material. Customer cards use .94 white fill and 16px corners; public services use an open linked index with thin dividers. Staff metrics form one white 16px strip with dividers and compact tabular figures. Empty states contain honest text instead of invented charts, history or performance.

### Navigation
Staff grouped/searchable navigation uses a white glass rail, navy ink and cobalt current destination; the account footer is navy. Customer navigation is a fixed safe-area-aware navy plane with icon-and-label tabs and a cobalt current tab. Public navigation uses a white glass masthead with navy ink, cobalt hover and a white-on-cobalt selected locale. Keep current-page semantics and keyboard operation.

### Operational editorial patterns
Staff and customer headings sit openly on the canvas. The staff metric strip uses thin dividers and responsive two-column placement, becoming one column below 340px. Staff panels retain 20px blur/125% saturation with .88 white fill and shadow 0 12px 34px -26px rgba(31,57,100,.27),inset 0 1px 0 #fff. Staff login alone reuses the original optical-editorial photograph as decorative artwork. Customer authentication and delivery share the masthead and editorial type. Prescription OD/OS values remain plain adjacent columns on navy, separated by a fine rule.

### Public editorial patterns
The homepage pairs concept photography and large ink typography, followed by a linked service index, cobalt booking invitation and pale branch invitation. Next Image uses responsive sizes, preloading and cover cropping; a localized concept caption remains visible. A single 1.8s light sweep is disabled for reduced motion. The shared public footer uses navy, cyan accents, a large Manrope wordmark and working navigation/booking links. These public extensions do not prescribe operational layouts.

Detector evidence: The application editorial detector run (app-editorial-detector.log) records two intentional Manrope alias warnings and eight retained color advisories. The alias maps to the licensed local Manrope face; semantic and supporting colors remain defined by the source. No detector ignore hooks were added.

### Focus and feedback
Shared focus uses a 3px cobalt outline with 4px offset. Employee global focus retains its local blue outline and 3px offset; its white rail retains visible cobalt focus. Keep loading, success, error and empty states tied to actual behavior.

## Do's and Don'ts

### Do:
- Do keep the shared cobalt/cyan/navy material recognizable across all three applications.
- Do keep operational text opaque, amounts tabular and translated labels able to wrap.
- Do preserve keyboard focus, safe areas and reduced-motion/transparency fallbacks.
- Do show actual API data and honest empty states.

### Don't:
- Don't restore cyan page illumination, a navy staff rail or boxed cobalt overview banners to operational surfaces.
- Don't blur foreground text or animate the position of working controls.
- Don't invent business claims, sales history or drag-and-drop customization.
- Don't hand-edit generated theme copies.
