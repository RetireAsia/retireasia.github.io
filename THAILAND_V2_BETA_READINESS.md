# RetireAsia Thailand V2.0 — integrated beta readiness

Status: development branch created; local Thailand candidate reviewed; not yet integrated or deployed.

## Branch
- Repository: RetireAsia/retireasia.github.io
- Branch: thailand-v2-beta-integration
- Base: main
- The live/default branch has not been modified.

## Verified local candidate
- Three-pillar wealth engine: 12 assertions passed.
- Eligibility and overlap screening: 11 assertions passed.
- Statutory and CARE scenarios: 42 assertions passed.
- No-double-counting integration: 5 assertions passed.
- CSV/XLSX package generation test passed.
- Static bilingual/HTML check: 113 unique IDs, 65 bilingual interface elements.
- JavaScript syntax checks passed.

## TH21–TH22
- English/Thai statutory panel localisation added locally.
- Section 40 old-age model corrected to the SSO-described lump-sum gratuity structure for Options 2 and 3; annual SSO-declared returns excluded pending authoritative data.
- Native Thai review remains outstanding.

## Regulatory release gates
- CARE remains a draft in the SSO September 2026 progress report. The proposed 1 September 2027 commencement date is not confirmed law. Obtain final ministerial regulation, Royal Gazette publication, official historical Reference Earnings/System FAE/Max CARE inputs and official test vectors before production activation.
- Section 40 benefit formula and current return treatment require full rule-by-rule verification against current SSO notices.
- NSF annual member contribution cap is unresolved across official/public materials; do not hardcode a disputed ceiling. Verify current Ministerial Regulation and NSF guidance.
- PVD is a user-entered employer-plan scenario, not a universal statutory rate.

## TH23 — integration
- The actual Pages repository already has a Thailand country card and country selector option, but routes Thailand to Coming soon.
- Integrate the Thailand source under an isolated `thailand/` path and update only this branch.
- Preserve Malaysia, Singapore and Indonesia source files and local-storage keys.
- Add Thailand assets to a versioned service-worker cache and ensure cache upgrades are safe.
- Route `th` to the Thailand calculator, not the generic Coming soon panel.
- Use only the existing consent-controlled anonymous analytics event API; never send financial inputs.

## TH24 — acceptance
Not yet passed:
- Real browser interaction and responsive/mobile acceptance.
- Offline install, refresh and cache-upgrade acceptance.
- Actual CSV download/open in spreadsheet software.
- Actual XLSX download/open in Excel/LibreOffice.
- End-to-end analytics event receipt in the beta dashboard.
- MY/SG/ID regression on the integrated build.
- Native Thai review and final statutory verification.

## Important
A local ZIP and passing deterministic tests do not establish an integrated beta. Do not merge to main or deploy publicly until the release gates above are satisfied.
