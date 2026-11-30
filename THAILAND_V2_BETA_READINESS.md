# RetireAsia Thailand V2.0 — integrated beta readiness

Last checked: 1 December 2026 (Malaysia time).

Status: local candidate validated by deterministic tests; integration branch created; no Thailand calculator source committed to the branch yet. Not deployed and not approved for public release.

## GitHub
- Repository: RetireAsia/retireasia.github.io
- Branch: thailand-v2-beta-integration
- Base: main
- Branch creation succeeded. The live/default branch has not been modified.
- The separate RetireAsia/beta repository remains read-only to the connected integration; use the Pages repository above for the isolated integration.

## Verified local candidate
- Three-pillar wealth engine: 12 assertions passed.
- Eligibility and overlap screening: 11 assertions passed (8 base + 3 safeguards).
- Statutory and CARE scenarios: 42 assertions passed.
- No-double-counting integration: 5 assertions passed.
- CSV/XLSX package generation test passed.
- Static bilingual/HTML check: 113 unique IDs, 65 bilingual interface elements.
- JavaScript syntax checks passed.
- XLSX sample: ZIP CRC and all XML parts parsed; LibreOffice headless converted the sample workbook to PDF successfully.
- Browser acceptance: blocked by the execution environment's administrator policy for both file:// and localhost navigation; no interactive browser acceptance claimed.

## TH21–TH22
- English/Thai statutory panel localisation added locally.
- Section 40 old-age model corrected to the SSO-described lump-sum gratuity structure for Options 2 and 3; annual SSO-declared returns excluded pending authoritative data.
- Native Thai review remains outstanding.

## Regulatory release gates
- CARE: SSO FY2026 progress report says the draft reached step 6 of 7, Cabinet approval was on 14 July 2026, and Council of State review was ongoing. The proposed 1 September 2027 commencement date is a draft date, not confirmed enacted law. Do not activate CARE as the statutory production formula until final regulation and Gazette publication are verified.
- Section 40: SSO Tak's published benefit page says Option 2 and Option 3 old-age benefits are lump-sum gratuities (THB50/THB150 per contribution period/month respectively), with Option 3 additional THB10,000 after 180 contribution months; additional savings up to THB1,000/month. Confirm current implementation notices and individual contribution records before quoting benefits.
- NSF annual member contribution ceiling remains unresolved in the local research. Do not hardcode a disputed cap or calculate an official annuity until the applicable current Ministerial Regulation and NSF guidance are reconciled.
- PVD is a user-entered employer-plan scenario, not a universal statutory rate.

## TH23 — integration
- The current Pages main branch already has a Thailand country card and country selector option, but routes Thailand to Coming soon.
- Integrate the Thailand source under an isolated thailand/ path and update only this branch.
- Preserve Malaysia, Singapore and Indonesia source files and local-storage keys.
- Add all Thailand assets to a new versioned service-worker cache and ensure cache upgrades are safe.
- Route th to the Thailand calculator, not the generic Coming soon panel.
- Use only the existing consent-controlled anonymous analytics event API; never send financial inputs.

## TH24 — acceptance
Not yet passed:
- Real browser interaction and responsive/mobile acceptance (environment blocked).
- Offline install, refresh and cache-upgrade acceptance.
- Actual browser CSV download/open acceptance.
- Actual browser XLSX download/open acceptance (writer sample passed LibreOffice conversion, but the page's browser download flow is untested).
- End-to-end analytics event receipt in the beta dashboard.
- MY/SG/ID regression on the integrated build.
- Native Thai review and final statutory verification.

## Next concrete work
1. Add the complete Thailand source files from the local candidate to this branch.
2. Update country routing and service-worker asset list on this branch only.
3. Run integration tests and CI; request native Thai review.
4. Complete device/browser acceptance and statutory release review.
5. Open a draft PR for review; do not merge to main until all release gates pass.

A local ZIP and passing deterministic tests do not establish an integrated beta. Do not merge to main or deploy publicly until the release gates above are satisfied.
