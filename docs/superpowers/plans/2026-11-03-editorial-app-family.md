# Editorial application family — 2026-11-03

User explicitly asks employee and customer apps to match the professional level and same style of the approved editorial landing. This extends the established visual world; it does not start another identity decision.

THESIS: One optical brand, with clear readable working surfaces for staff and customers.
OWN-WORLD: Landing's Manrope display, cool-white ground, opaque navy ink, white glass mastheads, cobalt actions and navy supporting navigation. Retain familiar operational controls and semantic states.
STORY: Staff see role-relevant home, exact figures, actions and working tables. Customer sees active order, prescriptions, debt and history in the existing order. No fake stats or medical data.
FIRST VIEWPORT: Staff white glass navigation, open editorial heading and a compact readable metric strip; customer white glass brand masthead, open welcome heading and immediately useful own-order content. Mobile drawers and safe-area bottom tabs remain.
SIGNATURE: Consistent typography and spacing; keep working controls stationary, with restrained color/focus feedback. Use the original optical concept only as decorative login imagery, not behind operational data.
FORM: Existing-world extension, code-led under user delegation; approved public landing is the reference. No new seed or external comp is needed for this inheritance.

Work boundaries: parent shared tokens/font sync/admin; delegated customer source only. Preserve backend, APIs, auth, exact money, roles, four locales and existing offline behavior. Verify both builds/lints, behavior tests, mocked browser/PWA/customer14, real local staff pages, isolated customer screenshots, one detector, fresh review, documentation and dev push.

## Verification
All three production builds and lints passed. Shared theme/font drift check passed. Node behavior suite: 21 passed. Employee mocked browser suite: 12 passed, five live financial mutation scenarios intentionally skipped. Customer browser suite: 14 passed, including four profile locales, authentication guard, empty states and eight routes at phone/desktop widths. Production driver PWA test: one passed, including cold reload, exact operation-key replay and explicit offline Manrope font retrieval. An initial font assertion used the previous dist build; rebuilding the current v6 worker resolved that stale-artifact failure.

Real local director login, dashboard, POS, mobile navigation and menu were inspected without submitting a sale. Customer visual data is an isolated fixture and never bypasses the production Telegram guard. All named PNGs in ignored .impeccable/review/app-editorial were opened and checked; mobile menu uses viewport capture to avoid full-page fixed-position distortion. Login was recaptured at measured1440px with a1100px frame.

One detector run reported two intentional OptikaManrope-alias documentation warnings and eight existing tonal-color advisories. Documentation is being aligned with the new shared type source and actual colors. Raster scan: one reused login concept asset, zero missing prompt metadata. No new bitmap generation or business claims.

## Finish
Fresh independent reviewer: disposition ship. All ten required captures valid, TYPE/MATERIAL/GROUND match the approved landing; operational adaptations and responsive navigation accepted. No material fixes remain. DESIGN.md, schema2 sidecar and surface briefs record the exact implemented tokens, Manrope alias/license and actual layout. No new identity seed or separate QUALITYBAR card was required for the established-world extension.
