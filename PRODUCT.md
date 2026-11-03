# Product

<!-- impeccable:product-schema 1 -->

## Platform
web

## Users
Optical retail staff: director, branch managers, sellers, warehouse staff, doctors, workshop masters and driver. PROJECT.md defines their permissions and workflows. Sellers operate a keyboard/barcode POS; clinicians and workshop staff use tablets with phone fallback; directors review branch performance.

## Product Purpose
Manage five branches through one stock, cash, order, prescription, workshop and delivery system. Preserve the mandatory PROJECT.md business rules and existing Laravel/React/Next architecture, as explicitly requested by the user.

## Operating Context
Employee SPA at admin/, customer PWA at customer/, public site at landing/. Local evaluation uses optika_local with clearly named demo products; all UI values must come from the existing APIs. Money remains exact and branch permissions remain the server's responsibility.

## Capabilities and Constraints
Four locales: Uzbek Latin, derived Cyrillic, Russian and English. Maintain keyboard use, readable operational data, touch targets, reduced motion/transparency fallbacks, offline driver operations and existing transactional/idempotent APIs.

## Brand Commitments
OPTIKA product name. On 2026-11-02 the user requested Liquid Glass with automatic widget arrangement, then rejected the first rendition as too simple and dated. The confirmed scope is now employee app, customer cabinet and every public page in one brighter, contemporary family. Automatic arrangement means role-appropriate home surfaces and responsive widget placement; no unsupported drag-and-drop customization is implied.

On 2026-11-03 the user chose the new public optical editorial landing as the standard for employee and customer interfaces too: one shared professional family, adapted to the actual work on each surface.

## Evidence on Hand
docs/PROJECT.md, docs/IMPLEMENTATION-STATUS.md and docs/EMPLOYEE-WORKFLOWS.md. Real local APIs and sample data are available. Do not invent sales history, trends or business claims to decorate empty dashboards.

## Product Principles
- Show the next useful action for each role.
- Preserve clear amounts, state and authorization over effects.
- Adapt layout automatically to screen size and available data.
- Keep transactional workflows predictable and recoverable.
