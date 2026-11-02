# Liquid Glass employee redesign

**Goal:** Replace the rejected employee visual system with the user's Liquid Glass direction and automatically arranged role-aware/responsive widgets.
**Spec:** PRODUCT.md, DESIGN.md and PROJECT.md. Existing functions, exact money, permissions and four locales remain intact. Work on dev.

- [x] Parent: rebuild shared material tokens, shell/grouped navigation, role landing and login/form/table components.
- [x] Dashboard task: responsive director widgets, attention and branch ranking, report controls, without invented data.
- [x] POS task: search/products/checkout placement and matching glass surfaces; preserve state, shortcuts, payloads and exact money.
- [x] Run build/lint/unit/browser/PWA regressions; add meaningful role/layout tests and visually inspect desktop/tablet/phone.
- [x] Run mechanical design detector once on completed surfaces, review branch, fix material findings and commit/push dev after verification.

## Decisions
The user pinned Liquid Glass, so no competing visual styles are proposed. App screens are code-first. Widget placement is automatic from permissions/content/breakpoints; user data and layout preferences are not reset. No backend/API changes are planned.

## Verification ledger

- Build/lint and 15 unit cases pass. The existing10 mocked workflows plus role/responsive and print regressions pass (12total); production offline PWA passes. Latest role helper changes were rechecked with build/lint/unit and the affected route/browser cases.
- Detector ran once with zero findings. Fresh finish review scored print visibility and mobile density as material fixes; both were fixed with regressions and scored resolved.
- Actual local demo captures: .impeccable/review/desktop.png, mobile.png, tablet.png, pos-desktop.png and user-1280.png (ignored artifacts).
- The shipped documenter reconciled DESIGN.md and schema-v2 .impeccable/design.json with the implementation. A six-block surface contract binds the related employee routes.
- Original financial/stock actions and backend routes remain unchanged. No live sale was created during design verification.
