# Unified bright Liquid Glass family

**Goal:** Replace the user's rejected, dated-looking visual world across employee app, customer cabinet and every public page with one brighter contemporary family.
**Confirmed brief:** More vivid and modern; preserve all existing functionality, permissions, four locales and current architecture. User already delegated implementation decisions. Work on dev.
**Direction:** Prismatic Liquid Glass — bright cobalt/cyan atmosphere, deep navy glass navigation, clear typography, white readable content planes, warm peach used sparingly. Shared material/control tokens are generated from design/prism.css so apps cannot drift. Operate surfaces keep familiar controls; public pages use stronger editorial scale and optical imagery without invented claims.

- [x] Parent: canonical shared theme and drift check; modernize employee shell/dashboard/POS with stronger composition and visual contrast.
- [x] Customer: unify every route, auth/error/empty states, floating mobile navigation and legible medical/order information. Preserve Telegram guard and cache privacy.
- [x] Landing: unify all four locale/page types, navigation/hero/branches/prices/booking/footer; preserve SSR/SEO, booking and QR behavior. Read bundled Next docs before edits.
- [x] Inspect rendered desktop/mobile surfaces including local isolated customer fixtures; run build/lint/behavior/browser/offline checks.
- [x] Fresh design review, detector, canonical documentation, commit/push dev and leave real local pages open.

## Decisions
Treat prior visuals as anti-reference. Brightness comes from meaningful colored regions and hierarchy, not unreadable transparent text. No customer auth bypass enters production code. Shared generated files ship inside each app's existing Docker COPY boundary; the canonical source and drift check remain repository tooling.

## Verification
All three applications build and lint successfully. Shared theme check passes. Combined Node behavior suite: 21 passed. Employee mocked browser suite: 12 passed (5 live API scenarios intentionally skipped to avoid changing local financial data); production offline/PWA: 1 passed. Customer browser suite: 14 passed across routes, four locales, Telegram guard and empty states. Profile hydration regression reproduced with failed name assertions and fixed by waiting for the persisted customer store before rendering authenticated children. Landing public SSR/maps/booking recovery covered by Node suite. No backend change; prior backend CI result is not claimed as a fresh run.

## Finish evidence
Desktop/mobile local captures are in ignored .impeccable/review/family. Customer images use explicitly isolated browser fixtures, never a production auth bypass. One detector run identified old-palette advisories and a decorative grid; grid removed, palette intentionally replaced by canonical tokens. Fresh reviewer accepted material/ground/responsiveness and requested authored public display typography; Manrope Latin/Cyrillic is now loaded by Next/font and applied to headings/brand. User delegated decisions; no external approved comp exists.
