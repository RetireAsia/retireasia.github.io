# RetireAsia Thailand V2.0 — TH33 to TH40 engineering report

Date: 1 December 2026. Scope: isolated development candidate only; production `main` unchanged.

## TH33 — Secure country-shell embedding
- Thailand iframe sandbox excludes `allow-same-origin`, providing an opaque origin and reducing access to the parent shell.
- Only scripts, forms and downloads are permitted.
- Added a frame-height bridge and parent message handler. The parent must accept height messages only from the exact Thailand iframe WindowProxy, validate message type and numeric value, and clamp height to 1,400–10,000 px.

## TH34 — Offline asset completeness
- Added the iframe-height bridge to the proposed service-worker precache list.
- Confirmed all script files referenced by Thailand HTML exist and are included in the local Thailand asset cache list.
- Live browser cache installation and offline reload are not yet tested.

## TH35 — Regression
- Engine 12, eligibility 11, statutory 42, integration 5, NSF boundary 10 assertions passed (80 total).
- XLSX generation and invalid-table rejection passed.
- Static HTML/localisation checks passed: 113 unique IDs, 65 bilingual elements.
- Syntax checks passed for Thailand scripts, parent router and service worker.
- Shell routing, iframe message isolation, height clamping and asset precache checks are covered by the local `shell-integration.test.js`.

## TH36 — Beta handoff
- Candidate package includes source, shell router, service worker, iframe insertion, resize bridge and tests.
- Developer-review candidate only, not public launch.

## TH37 — Persistence and analytics
- Standalone calculator does not persist inputs to localStorage and emits no analytics network requests.
- Do not add persistence/tracking implicitly. Future persistence should be local-only by default; anonymous analytics must reuse the parent consent-controlled API and never send wages, balances, projections or holdings.

## TH38 — Cross-country regression
- Checklist covers MY → TH → SG → ID → TH and exclusive panel visibility.
- Live integrated browser interaction remains unverified.

## TH39 — Statutory/localisation gates
- CARE is a draft scenario, not confirmed law.
- Section 39/40, NSF and PVD outputs are illustrative, not official eligibility determinations.
- Native Thai and current statutory review remain required.

## TH40 — Release decision
**Internal candidate only. Not deployed or public-launch ready.** Remaining: commit all source assets and parent-shell patches to the development branch, verify GitHub Pages preview, test current iOS Safari and Android Chrome, verify downloads/offline reload, and complete native Thai/statutory review. Production remains unchanged.

## Critical deployment note
The branch's root `countries.js` and `sw.js` have intentionally been kept identical to production until all Thailand assets and the parent `index.html` insertion can be committed together. This avoids publishing a branch preview whose service worker pre-caches files that are not present.
