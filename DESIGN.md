---
name: OPTIKA employee interface
description: Liquid Glass for daily optical retail operations
colors:
  primary: "#2366db"
  primary-hover: "#1c50b2"
  canvas: "#edf3fa"
  ink: "#172b46"
  secondary-ink: "#52647b"
  glass: "rgba(255,255,255,.78)"
  elevated: "rgba(255,255,255,.9)"
  active-navigation: "rgba(214,231,255,.86)"
  solid-fallback: "#f8fbff"
typography:
  headline:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', ui-sans-serif, system-ui, sans-serif"
    fontSize: "clamp(1.5rem,2.2vw,2rem)"
    fontWeight: 650
    lineHeight: 1.2
    letterSpacing: "-.035em"
  body:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', ui-sans-serif, system-ui, sans-serif"
    fontSize: "14px"
    lineHeight: 1.6
  control:
    fontFamily: "-apple-system, BlinkMacSystemFont, 'Segoe UI', ui-sans-serif, system-ui, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.35
rounded:
  content: "16px"
  rail: "24px"
  header: "18px"
  control: "11px"
  field: "10px"
spacing:
  compact: "8px"
  shell: "16px"
  widget-gap: "20px"
  workarea: "24px"
components:
  button-primary:
    backgroundColor: "{colors.primary}"
    textColor: "#fff"
    rounded: "{rounded.control}"
    padding: "10px 16px"
    typography: "{typography.control}"
  button-secondary:
    backgroundColor: "rgba(255,255,255,.86)"
    textColor: "#344f70"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  glass-card:
    backgroundColor: "{colors.glass}"
    textColor: "{colors.ink}"
    rounded: "{rounded.content}"
    padding: "20px"
---

# Design System: OPTIKA employee interface

## Overview

**Creative North Star: "Liquid Glass"**

Liquid Glass supports bright retail work through a cool canvas, translucent navigation planes and stable, opaque text. Depth belongs to the shell and operational containers; amounts, forms and tables remain readable and predictable.

The user pinned this employee-app world on 2026-11-02. Its primary surface is operational and code-first; imagery is not required to communicate the material.

**Key Characteristics:**
- Cool light canvas with blue actions
- Soft reflections and directional shadows
- Compact multilingual text with tabular amounts
- Automatic responsive placement

## Colors

### Primary
Action Blue marks primary actions, progress and carets. Its deeper hover sibling signals interaction without moving controls.

### Neutral
Cool Canvas is illuminated with pale blue and green radial washes. Operational Ink and Secondary Ink stay opaque. Reflected Glass, Elevated Glass and Active Navigation distinguish planes and states. Solid Fallback replaces transparency when needed. Frontmatter owns their exact values.

## Typography

The incumbent system sans-serif stack supports compact multilingual operational text. It is not a distinctive display identity to extend to marketing surfaces. Headline tokens govern page titles; supporting copy is commonly 14px, controls 13px, section titles 18–20px and prominent figures 24px. Login brand text is 36px, reducing to 28px on phones. Amounts and counts use tabular numerals. Long Russian and Cyrillic labels wrap rather than shrinking.

## Layout

Desktop uses a sticky 250px rail, 16px outer padding and 20px gap; main content is bounded at 1640px. Widgets use intrinsic height and twelve tracks, with wide panels spanning eight and side panels four. At 980px and below both span twelve. Metrics have two columns, four at Tailwind xl, and one below 340px.

At 1180px and below the rail becomes a 290px modal drawer with focus containment, Escape dismissal and restored focus. At 640px the header simplifies and filters reflow. At 1700px shell spacing expands. POS uses a flexible work area and sticky 340–400px checkout, narrows at 1150px, stacks below 900px and wraps search/product controls below 480px. Login stacks below 640px.

Automatic placement follows permissions, content and viewport. Role homes require the corresponding permission: director, branch manager and accountant open reports; seller opens POS; doctor opens visits; master opens workshop orders; warehouse opens stock; driver opens delivery. When no role-and-permission pair matches, the permission fallback tries reports, POS, visits, workshop orders and delivery. Navigation hides unavailable items and groups the remainder; layout never grants access. No drag-and-drop preferences are implied.

Review sizes are 1440px desktop, 1024px tablet and 390px phone; these are evidence sizes rather than extra CSS breakpoints.

## Elevation & Depth

Shared planes use the glass-plane shadow recorded in the sidecar, a directional soft shadow plus inset highlight, with 20px backdrop blur and 125% saturation. The rail uses 24px blur and a longer diffuse shadow. Blur filters the backdrop, never text.

Content arrival changes opacity only over 280ms; hover changes colors and highlights without translating working controls. Reduced motion removes animation and transitions. Unsupported backdrop filtering, reduced transparency and higher contrast use solid panels; forced colors adds system-color borders. Print rules isolate the designated print target and remove shell chrome.

## Shapes

Content, rail, header, controls and fields use distinct radius tokens instead of one universal pill. Tables have 12px corners and POS stock chips 6px corners. Small counts/status capsules may be more rounded. Data row dividers and field borders remain visible; reflected highlights define larger glass planes.

## Components

### Buttons
Primary/secondary actions use compact labels, control radius and 42px minimum height. POS cart controls use at least 44px. Primary actions darken on hover; secondary actions gain pale blue fill. Disabled actions reduce opacity and lose shadow. Keyboard focus uses a 3px blue outline and 3px offset.

### Inputs / Fields
Operational fields have a nearly opaque white fill, field radius, cool border and 42px minimum height. Disabled fields use muted solid fill. Password/PIN login modes retain device pairing disclosure.

### Cards / Containers
Cards use the content radius and shared plane material. Dashboard padding is commonly 20px; POS begins at 24px and reduces at smaller breakpoints. Keep intrinsic heights and explicit empty states rather than fabricated charts.

### Navigation
Grouped disclosure navigation opens the current group; search opens matching groups. Active rows use reflected blue capsules. Small screens use a modal drawer. Language choices retain Uzbek Latin, Uzbek Cyrillic, Russian and English. Header date formatting maps internal locale identifiers to supported Intl locale tags before formatting.

### Tables and figures
Tables scroll within their own rounded container, with pale headers and restrained hover. Figures wrap rather than expanding the page. Progress bars appear only for finite API values; visual clamping does not change displayed source values.

### POS stock chips
Small bordered stock labels wrap with tabular quantities. Product, cart and payment controls remain operational; exact money behavior is preserved by the existing calculation layer.

## Do's and Don'ts

### Do:
- Do keep amounts tabular and wrap long translated labels.
- Do use actual API data and explicit empty states.
- Do preserve keyboard focus and solid material fallbacks.

### Don't:
- Don't animate the position of working controls.
- Don't blur foreground text or use translucent text.
- Don't imply drag-and-drop customization or grant permissions through layout.
