# Landing editorial redesign — 2026-11-03

User asked to use the supplied inspiration resources to make the landing professional. Earlier authorization delegates remaining design decisions; proceed code-led within the established cobalt/cyan/navy Liquid Glass family. Employee and customer applications are outside this change.

## Direction contract
THESIS: An optical editorial, where one decisive eyewear still life earns attention and the next action is booking or finding a branch.
OWN-WORLD: Preserve Manrope, cobalt, cyan and navy; bright open canvas, restrained glass navigation, generous editorial spacing. Replace the old all-purpose blue card and CSS discs with original concept photography, asymmetric typography and varied section rhythm.
STORY: Headline and existing service copy, visual eyewear feature, readable service index, a clear online booking invitation, generous typographic footer. No invented reviews, discounts, numbers, guarantees or named products.
FIRST VIEWPORT: Glass masthead, large left headline with opaque ink, booking and branches actions, right-hand blue photographic still life. At phone width the text and useful CTA precede the image. No hidden entrance content.
SIGNATURE: A single light sweep across the photographic stage once on load; focus/hover communicate links without moving transactional controls. Reduced motion disables it.
QUALITY BAR: Landdding's curated landing composition, Recent's graphic hierarchy, Footer's typographic footer category, and 60fps motion economy. Sources inspected 2026-11-03. No purchased designs/assets imported. Supplied builders are inspiration, not dependencies.
FORM: seed:81d6498a9bce1041 (surface roll, dealt6,3,2). Grounded structures considered: editorial split, fullscreen campaign, service-first index, booking-first, branch-first, optical product spread, typography-only. Optical product spread chosen under user's delegated decisions; no approved external comp exists.

## Work
- Replace homepage composition and add original conceptual image with provenance.
- Extend the same public masthead/footer/inner-page treatment; preserve locales/SSR/SEO/maps/booking/QR behavior.
- Verify production build, lint, SSR behavior, desktop/mobile and Russian wrapping; one detector run, fresh reviewer, documentation, commit/push dev.

## Verification and delivery
- All three production builds and lints passed; shared theme consistency check passed.
- Landing Node integration test passed: four-locale SSR, metadata, branch maps and booking failure/recovery.
- Actual browser captures: desktop1430px and mobile380px Uzbek/Russian home plus real-branch Russian booking form. No horizontal overflow; concept image loaded. Navigation to booking verified, no appointment submitted.
- Mechanical detector: zero findings. Asset prompt embedded; one raster scanned, zero missing provenance.
- Fresh finish reviewer matched typography, material, ground, composition, services/conversion, footer and honest concept labeling. Seed provenance correction scored resolved; final disposition ship at that fix scope. Gallery inspiration was assessed without separate quality-bar cards.
- Original image generated for this project; no paid templates, third-party brand marks, fake reviews or performance figures imported.
- Local PostgreSQL and Laravel API restarted with existing database; landing points at localhost8010 using ignored .env.local. No business data changed.
