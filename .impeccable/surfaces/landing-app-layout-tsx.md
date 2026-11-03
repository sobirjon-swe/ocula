---
version: 1
slug: "landing-app-layout-tsx"
primary_target: "landing/app/layout.tsx"
related_targets: ["landing/app/globals.css", "landing/app/[locale]/page.tsx", "landing/components/Footer.tsx", "landing/lib/editorial.ts"]
---

# Public site

Mode: Persuade. Platform: web. Build path: code-first under the user's delegated design decisions. Employee and customer surfaces remain outside this extension.

THESIS: An optical editorial, where one decisive eyewear still life earns attention and the next action is booking or finding a branch.

OWN-WORLD: Preserve Prismatic Liquid Glass: Manrope, cobalt, cyan and navy. Public expression uses open cool-white canvas, white glass masthead with opaque navy ink, original optical concept photography, asymmetric type and editorial spacing. Manrope loads Latin/Cyrillic subsets through next/font; body copy retains the shared system stack.

STORY: Localized headline and factual service copy lead into the eyewear feature, linked service index, booking invitation, branch invitation and navy typographic footer. Preserve four locales, SSR/SEO, branch and price data, booking feedback, maps and QR behavior. No invented reviews, discounts, guarantees, named products or service-performance claims.

FIRST VIEWPORT: The 1320px shell holds a white glass masthead, then a two-column ink headline/blue photographic still life. Booking and branch actions precede imagery on phones. At 1100px gutters narrow; at 760px navigation wraps and hero, services, invitations and booking stack with 18px outer gutters. Image concept status remains visibly captioned in every locale.

SIGNATURE: One 1.8s light sweep crosses the photograph on load. Reduced motion disables it; no entrance effect hides content. Hover and focus communicate working links while transactional controls remain stationary.

FORM: seed:81d6498a9bce1041 (surface roll, dealt 6,3,2; checked against known seed provenance). Grounded structures considered: editorial split, fullscreen campaign, service-first index, booking-first, branch-first, optical product spread, typography-only. Optical product spread selected under the user's delegated decisions; no approved external comp exists. Direction contract: docs/superpowers/plans/2026-11-03-editorial-landing.md. Supplied inspiration informed composition and motion economy; no formal QUALITYBAR artifact or approved quality-bar card exists.

Implementation evidence: landing/app/[locale]/page.tsx, landing/app/globals.css, landing/components/Footer.tsx and landing/lib/editorial.ts. Original public/images/optical-editorial.png is an optical concept, not stock evidence; Next Image uses fill, responsive sizes and preload. Native booking fields remain 48px high with 16px text and visible server feedback. Captures in .impeccable/review/editorial cover desktop, mobile, Russian mobile and booking mobile. Fresh review matched all visual contract regions. Its seed provenance fix was scored resolved, with final disposition ship at that fix scope; separate quality-bar cards were unavailable.

Shared-token update (2026-11-03): canonical canvas is #f4f7ff and shared working-plane radius is 16px. Manrope local subsets and OFL license now synchronize to all three public/fonts directories; landing retains its existing Next Manrope loader and approved composition. Staff and customer inherit this public editorial language under docs/superpowers/plans/2026-11-03-editorial-app-family.md.
