---
name: OPTIKA Prismatic Liquid Glass
description: One bright optical family for employee work, customer care and public discovery.
colors:
  primary: "#215ff4"
  primary-hover: "#174bc5"
  cyan: "#70e2ed"
  peach: "#ffcaab"
  canvas: "#edf2ff"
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
    fontFamily: "var(--ui-font)"
    fontSize: "clamp(1.65rem,2.6vw,2.25rem)"
    fontWeight: 650
    letterSpacing: "-.04em"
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
  plane: "24px"
  control: "14px"
  public-image: "22px"
  public-masthead: "18px"
  customer-hero: "28px"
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

OPTIKA uses luminous cobalt and cyan regions, deep navy navigation and readable white glass planes. Reflected edges and optical lens forms give the family its contemporary character; warm peach is a small counterpoint. This replaces the first rendition rejected by the user as simple and dated. Employee work, customer care and public discovery share one material vocabulary, with expression scaled to the task.

**Key Characteristics:**
- Bright cobalt/cyan atmosphere against deep navy navigation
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
The cool canvas receives pale blue/cyan radial illumination. Ink and muted text stay opaque. Navy anchors the employee rail and customer bottom navigation with a directional translucent gradient, and the public typographic footer with a solid fill. The public masthead uses white glass and opaque navy ink. The public canvas is cool white (#f4f7ff).

**The Shared Ground Rule.** Keep cobalt, cyan, navy and white glass recognizable across all three applications; vary composition for each task rather than creating another palette.

## Typography

Operational interfaces and body copy use the shared system stack. Public headings and brand use Manrope, loaded through Next's font loader with Latin and Cyrillic subsets and --font-display. Public body copy retains the shared system stack. Geist Mono is loaded by the public layout but is not the body or display face.

Public hero type uses the display token; at 1100px it becomes 62px, at 760px clamp(44px,11vw,64px), and at 370px 42px. The footer wordmark scales with clamp(80px,17.5vw,250px), becoming 18vw on phones. Public inner headings use clamp(36px,4vw,54px), reducing to 38px on narrow screens. Employee headings use the headline token; customer hero headings use clamp(28px,5vw,38px). Body and supporting text range from 13px to 17px according to density. Money and customer definition-list amounts use tabular numerals. Long translated labels wrap.

## Layout

Use intrinsic-height planes, intentional colored regions and automatic responsive placement. Shared control spacing is recorded above; local dense layouts retain their own spacing.

Employee shell: 248px sticky rail, 24px gap and 18px outer padding; content capped at 1640px. The 12-column widget grid uses an 8/4 split with a 20px gap. At 1180px the rail becomes a drawer, at 980px widgets stack, and at 640px outer padding becomes 10px. POS retains its dedicated checkout layout.

Customer shell: 760px maximum width, 24px page gutters, safe-area-aware bottom space and floating navigation capped at 620px. Below 380px page gutters become 16px. Public shell: maximum 1320px with 80px total outer allowance, reduced to 48px at 1100px and 36px at 760px. At 760px navigation wraps and the hero, service index, invitations, branches and booking stack. The footer changes from three columns to two, then one at 370px.

## Elevation & Depth

Glass combines translucent fill, blur, saturation, a bright inset highlight and directional shadow. Shared light planes use blur(24px) saturate(150%); dark planes use 145% saturation. The light shadow is 0 18px 48px -28px rgba(28,60,122,.38), inset 0 1px 0 rgba(255,255,255,.94). Navy uses linear-gradient(155deg,rgba(25,50,91,.96),rgba(14,28,55,.94)) and shadow 0 22px 52px -28px rgba(17,38,77,.5),inset 0 1px 0 rgba(255,255,255,.2). Employee panel selectors retain 20px blur/125% saturation while consuming the new shared fill and shadow.

Use material behind content, never blur text. Unsupported backdrop filtering and reduced transparency/greater contrast use solid material fallbacks; application-specific rules refine these. Forced-colors uses system colors, visible borders and no shadows. Reduced motion removes animation, transitions and smooth scrolling. State changes generally take .18s; employee content arrival is an opacity-only .28s transition.

## Shapes

Broad softly curved planes define the family. Shared planes and controls use separate radius roles; public image stages and customer heroes use their dedicated radii. Public booking artwork retains overlapping elliptical CSS lens forms with reflected rims. The homepage uses original optical concept photography within a curved image stage; its localized caption distinguishes the concept from available branch inventory. Dense tables and stock chips retain smaller corners.

## Components

### Buttons
Shared actions have a 46px minimum height. Primary is white text on a blue gradient with an inset reflection; secondary is ink on white glass with an inset boundary. Hover changes color. Disabled controls use half opacity, disabled cursor and no shadow. Employee action variants retain 44px minimum height; public hero actions are 56px (52px on phones) and booking actions 52px. Transactional controls remain stationary.

### Inputs / Fields
Inputs remain nearly opaque with cool visible borders. Employee fields retain 42px minimum height and 10px corners; customer and public booking fields use 48px minimum height and 14px corners. Public booking input text is 16px. Preserve native selects, labels, errors and disabled states.

### Cards / Containers
Shared cards use the light plane material. Customer cards add a white edge, public services use an open linked index with thin dividers, and employee metric planes use compact tabular figures. Empty states contain honest text instead of invented charts, history or performance.

### Navigation
Employee grouped/searchable navigation uses a navy rail and cobalt current destination. Customer navigation is a fixed safe-area-aware navy plane with icon-and-label tabs and a cobalt current tab. Public navigation uses a white glass masthead with navy ink, cobalt hover and a white-on-cobalt selected locale. Keep current-page semantics and keyboard operation.

### Public editorial patterns
The homepage pairs concept photography and large ink typography, followed by a linked service index, cobalt booking invitation and pale branch invitation. Next Image uses responsive sizes, preloading and cover cropping; a localized concept caption remains visible. A single 1.8s light sweep is disabled for reduced motion. The shared public footer uses navy, cyan accents, a large Manrope wordmark and working navigation/booking links. These public extensions do not prescribe operational layouts.

### Focus and feedback
Shared focus uses a 3px cobalt outline with 4px offset. Employee global focus retains its local blue outline and 3px offset; its dark rail uses cyan focus. Keep loading, success, error and empty states tied to actual behavior.

## Do's and Don'ts

### Do:
- Do keep the shared cobalt/cyan/navy material recognizable across all three applications.
- Do keep operational text opaque, amounts tabular and translated labels able to wrap.
- Do preserve keyboard focus, safe areas and reduced-motion/transparency fallbacks.
- Do show actual API data and honest empty states.

### Don't:
- Don't restore the rejected pale visual world.
- Don't blur foreground text or animate the position of working controls.
- Don't invent business claims, sales history or drag-and-drop customization.
- Don't hand-edit generated theme copies.
