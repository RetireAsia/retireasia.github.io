# Thailand V2.0 — TH33–TH40 acceptance matrix

Last updated: 1 December 2026  
Repository: `RetireAsia/retireasia.github.io`  
Candidate branch: `thailand-v2-beta-integration`  
Production branch: `main` (unchanged)  
Pull request: [PR #1 — draft Thailand V2.0 integration](https://github.com/RetireAsia/retireasia.github.io/pull/1)

## Status summary

| Step | Acceptance area | Engineering status | Evidence / outstanding gate |
|---|---|---|---|
| TH33 | Secure parent-shell integration | Complete | Opaque-origin iframe; no `allow-same-origin`; parent source validation; event allowlist; bridge tests |
| TH34 | Offline integration | Complete in Chromium | 28 unique precache assets exist; parent-side srcdoc loader serves iframe offline; Chromium offline reload passed |
| TH35 | Regression and browser acceptance | Complete in CI | Malaysia, Singapore, Indonesia, Thailand suites; 32 Thailand engine assertions; 20 bridge assertions; syntax/static checks; Chromium browser acceptance |
| TH36 | Beta handoff candidate | Candidate prepared; handoff not released | Branch and draft PR prepared; no live public preview or production deployment |
| TH37 | Privacy and analytics | Engineering controls complete | Session-only Thailand inputs; four event names only; no financial payload; parent consent/DNT/GPC/offline gates; bridge tests |
| TH38 | Cross-country routing | Automated acceptance complete | 21 routing assertions plus Chromium country-card flow MY/SG/ID/TH/PH/VN |
| TH39 | Statutory, source and localisation review | Source review complete; professional sign-off pending | Official-source register; 48 bilingual statutory elements; CARE remains draft; Section 40 Option 3 formula not modelled |
| TH40 | Release decision | Not cleared for public release | Native Thai, legal/SSO confirmation, real iOS/Android devices, accessibility and live preview gates remain |

## Detailed acceptance evidence

### TH33 — Secure integration

- Thailand is selected through the RetireAsia country selector.
- The parent page retains a dedicated Thailand panel and a sandboxed iframe with only `allow-scripts allow-downloads allow-forms`.
- `allow-same-origin` is intentionally omitted.
- Parent-side loader fetches the Thailand HTML and allowlisted same-origin scripts, inlines the scripts into `srcdoc`, then loads the resulting document inside the opaque-origin sandbox.
- Parent bridge accepts height and analytics messages only from the exact iframe `contentWindow`.
- Height messages are numeric and clamped.
- Analytics events are restricted to `calculator_started`, `calculation_completed`, `csv_download`, and `xlsx_download`; only event name and fixed country code `th` are forwarded.

### TH34 — Offline operation

- Service-worker cache namespace: `v2.0-thailand-beta-th40`.
- 28 unique precache assets are verified to exist.
- Thailand HTML and all seven executable modules are loaded by the parent loader from the service-worker cache.
- Headless Chromium test installs the service worker, switches to Thailand, goes offline, reloads the parent page and confirms the embedded calculator still loads.
- No same-origin permission is added to the iframe to achieve offline support.

### TH35 — Regression and browser acceptance

Latest integrated workflow contains 18 acceptance steps:
- Malaysia regression
- Singapore CPF and sustainability regression
- Indonesia BPJS regression
- Analytics and number-format regression
- Four-country shell quality regression
- Country routing regression
- Offline precache manifest regression
- Thailand projection/statutory smoke tests (32 assertions)
- Thailand parent bridge/privacy tests (20 assertions)
- JavaScript syntax checks
- HTML and bilingual static checks
- Chromium browser acceptance

Chromium acceptance covers:
- MY, SG, ID, TH, PH and VN country-card selection
- Thailand three-pillar projection and statutory scenarios
- English/Thai language switching, including already-rendered statutory results
- Section 40 Option 3 no-fabricated-benefit warning
- NSF, provident-fund and retirement-drawdown calculations
- CSV and XLSX browser downloads (non-empty files)
- 390px mobile viewport with no horizontal overflow
- Offline parent reload and embedded Thailand calculator load

This is automated Chromium acceptance, not real iOS Safari or Android Chrome device certification. XLSX file generation is verified; opening and visually inspecting the workbook in Excel/Numbers remains a manual check.

### TH36 — Beta handoff

- All candidate code is committed to `thailand-v2-beta-integration`.
- PR #1 remains a draft.
- No merge to `main`, public beta announcement, or production deployment has been performed.
- A live public preview URL has not been established; do not represent the development branch as a released site.

### TH37 — Privacy and analytics

- Thailand calculator inputs and outputs are not persisted to local storage.
- The child iframe sends event names only; no salary, account balance, asset, contribution, projection or other financial input is sent.
- Parent bridge validates the exact iframe source and event allowlist.
- Existing parent analytics implementation remains responsible for opt-in consent, Do Not Track, Global Privacy Control and online checks.
- If the Thailand page is opened standalone, it does not send parent analytics events.
- Bridge tests inject fake financial fields and verify those fields are discarded.

### TH38 — Cross-country routing

- Automated route sequence: MY → TH → SG → ID → TH → PH → VN.
- Each selection displays exactly one intended country panel.
- Country preference is persisted separately from country calculator inputs.
- Malaysia, Singapore and Indonesia retain their existing country-specific storage namespaces.
- Thailand financial inputs remain session-only.
- PH and VN remain pending country panels; they are not represented as implemented calculators.

### TH39 — Statutory and localisation

Official-source review is documented in [TH37–TH39 Official Source Register](TH37-TH39-OFFICIAL-SOURCE-REGISTER.md).

Key implementation decisions:
- Section 33 legacy formula remains an illustration using the old 60-month average-wage model.
- CARE remains a draft scenario. The Government announcement says the draft takes effect 180 days after Royal Gazette publication; the operative regulation and transition date must be verified before production use.
- Section 39 eligibility screening remains preliminary; users must confirm contribution history and current status with SSO.
- Section 40 Option 2 displays an illustrative old-age gratuity principal before SSO-declared annual returns.
- The Ministry of Labour's January 2026 update describes Option 3 as an old-age pension following the 2025 Royal Decree. The older SSO page still shows the prior lump-sum description. The current pension formula is not sufficiently specified in the reviewed source set; the app therefore does not calculate an Option 3 amount.
- NSF age bands, annual deposit ceiling and government matching are sourced to the NSF Annual Report 2567. Eligibility screening includes regular employer/formal employment, civil-service/public officer, GPF, provident fund, private-school welfare fund, SSO old-age insurance and other pension exclusions.
- PVD is an employer-plan scenario using user-entered assumptions, not a universal statutory contribution schedule.
- Current compact page has 48 bilingual statutory elements. Automated translation presence is not native-language approval.

### TH40 — Release decision

**Decision: do not release publicly yet.** The code and automated acceptance candidate are ready for controlled review, but the following release gates are still open:

1. Native Thai reviewer signs off on terminology, legal labels, warnings, validation and result messages.
2. SSO confirms the operative post-2025 Section 40 Option 3 pension formula and eligibility/claim conditions.
3. Thai legal/statutory reviewer verifies CARE publication, effective date and transition provisions in the Royal Gazette.
4. Real iOS Safari and Android Chrome device acceptance, including offline reload, downloads and layout.
5. Manual keyboard/accessibility review and privacy-policy/consent review.
6. Establish and test an approved beta preview URL; inspect the exported XLSX in a spreadsheet application.
7. Only after those gates pass, review PR #1 for merge and production release.

No user action is needed for the automated code tasks. The remaining gates require specialist or device validation and must not be silently marked passed.
