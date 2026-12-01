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
- CARE remains a draft scenario. The Royal Thai Government announcement dated 14 July 2026 records Cabinet approval in principle of a draft regulation and says commencement is 180 days after Royal Gazette publication. A final Gazette instrument was not located in the 1 December 2026 official-source search; this is not proof that none exists. Do not implement CARE as operative law until its final Gazette citation and transition text are confirmed.
- Section 39 eligibility screening remains preliminary; users must confirm contribution history and current status with SSO.
- Section 40 Option 2 remains an illustrative gratuity principal before annual SSO-declared returns.
- Section 40 Option 3 has a material primary-source conflict. Article 20 of the 2018 Royal Decree describes a THB 150/contribution-month gratuity plus annual returns and an additional THB 10,000 after 180 months. The Ministry of Labour announcement of 18 January 2026 describes Option 3 as a pension. Royal Decree No. 5 B.E. 2568 (2025) does not amend Article 20 in the text reviewed. The app does not calculate Option 3 pending written SSO clarification.
- NSF age bands, annual deposit ceiling and government matching are sourced to the NSF Annual Report 2567. Eligibility screening includes regular employer/formal employment, civil-service/public officer, GPF, provident fund, private-school welfare fund, SSO old-age insurance and other pension exclusions.
- PVD is an employer-plan scenario using user-entered assumptions, not a universal statutory contribution schedule.
- The bilingual UI has received internal QA and fixes for action labels, some form labels, translated projection rows and primary-button contrast. This is not native Thai reviewer sign-off.

### TH40 — Release decision

**Decision: NO-GO for public release.** Keep PR #1 as draft and production `main` unchanged.

Open external acceptance gates:
1. Native Thai reviewer sign-off.
2. Written SSO clarification of Section 40 Option 3 legal treatment and formula.
3. Final CARE regulation / Royal Gazette / effective-date and transition verification, plus legal review.
4. Actual iOS Safari and Android Chrome device acceptance.
5. Manual CSV/XLSX opening in Excel and Numbers; keyboard and assistive-technology review.
6. Approved non-production hosted preview URL that cannot overwrite production.
7. Evidence attached to PR #1 and a separate explicit release approval before merge.

## TH41–TH46 — release-gate attempts

See [TH41–TH46 Release Gate Attempts](TH41-TH46-RELEASE-GATE-ATTEMPTS.md) for the detailed attempt log, reviewer checklist, official inquiry drafts, device matrix and manual spreadsheet checklist.

- TH41: internal Thai UI QA and engineering fixes performed; native reviewer sign-off pending.
- TH42: primary-law conflict identified and formal SSO inquiry drafted; not sent.
- TH43: CARE draft status confirmed; final Gazette instrument not located in the official search; written confirmation pending.
- TH44: device test plan prepared; no physical iOS/Android session performed.
- TH45: browser CSV/XLSX download and XLSX ZIP/XML structural checks added; Excel/Numbers manual opening pending.
- TH46: isolated preview artifact workflow added; no public preview URL or Pages deployment verified.

The current candidate must not be represented as legally certified, natively reviewed, or device-certified. Automated tests do not close those external gates.
