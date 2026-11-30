# Thailand V2.0 — TH26 to TH28 readiness record

Date: 1 December 2026
Branch: `thailand-v2-beta-integration`
Base: production `main` (unchanged)

## TH26 — Thai localisation review

**Status: static bilingual checks passed; native-language acceptance pending.**

- The local candidate has English/Thai strings for the core wealth planner and seven statutory panels.
- Static regression reports 65 bilingual elements and 113 unique HTML IDs.
- Language toggle updates the document language attribute and statutory-panel text.
- Thai terminology has not been signed off by a native Thai pension/SSO subject-matter reviewer.
- Statutory explanations and eligibility wording must be reviewed for legal clarity before public release.

Acceptance required: native Thai reviewer checks labels, help text, error messages, scheme names, eligibility warnings and number/currency conventions on a phone-sized viewport.

## TH27 — Browser and mobile acceptance

**Status: blocked / not passed.**

- Local Node calculation suites and Python static HTML/localisation checks passed.
- XLSX archive integrity was checked; workbook contains the expected OOXML parts.
- Chromium headless DOM acceptance was attempted against the local HTML, but the process timed out before returning a DOM snapshot.
- No real iOS Safari or Android Chrome device acceptance has been performed.
- Browser-triggered CSV/XLSX download, local storage, responsive layout, keyboard accessibility and offline reload remain unverified.

Acceptance required: load the standalone page in current iOS Safari and Android Chrome; switch English/Thai and validate all seven panels; test valid, boundary and invalid input values; verify CSV/XLSX downloads in spreadsheet software; confirm the agreed persistence behavior (currently inputs remain in-page only; no local-storage persistence); and confirm offline behavior only after a service worker is implemented and tested.

## TH28 — Country-selector integration

**Status: not complete; production-safe integration not yet made.**

Repository inspection confirms:
- The existing country selector already has a Thailand option (value `th`) with a Coming soon card.
- Existing `countries.js` activates only Malaysia, Singapore and Indonesia calculators; Thailand still routes to the pending panel.
- Existing production service worker cache (`v1.3.7-production`) has no Thailand assets.
- The local Thailand prototype is a standalone six-script page and has no country-shell integration or offline service worker.
- Existing analytics implementation is consent-gated and country-aware. The standalone prototype has no network requests or analytics; its optional tracker helper is dormant unless the parent page exposes the tracker.

A safe integration requires adding the six local JS assets and Thailand HTML under an isolated folder, adding a Thailand container/route, updating the country router and service-worker asset list/cache namespace, then testing all countries. The full candidate source has not yet been committed to this branch, so no router or service-worker change is being made now. This avoids a broken country route or incomplete offline cache.

## Regression evidence from the local TH25 archive

- `node engine.test.js` — 12 passed
- `node eligibility.test.js` — 11 passed (8 primary + 3 safeguards)
- `node statutory.test.js` — 42 passed across four groups
- `node integration.test.js` — 5 passed
- `node nsf.test.js` — 10 passed
- `node exports.test.js` — workbook generated; invalid table rejected
- `python th21-22.test.py` — passed; 113 unique IDs, 65 bilingual elements
- `node --check` — all six production JavaScript files passed
- XLSX ZIP CRC test — passed

Total deterministic calculation/integration assertions: 80.

## Release decision

**Do not merge or deploy as a public Thailand release.** The local candidate is suitable for continued internal development and review only. The next required engineering action is to commit the full source files to this branch, then implement and test the country selector and offline cache integration. Native Thai review, current statutory verification and real-device acceptance remain release gates.

Existing Malaysia, Singapore and Indonesia production calculators remain untouched.
