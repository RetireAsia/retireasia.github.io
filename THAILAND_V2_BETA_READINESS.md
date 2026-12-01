# RetireAsia Thailand V2.0 — integrated beta readiness

Last verified: 1 December 2026 (Malaysia time).  
Branch: `thailand-v2-beta-integration`  
Production `main`: unchanged  
Release decision: **NO-GO for public release; internal beta candidate only.**

## Verified technical integration

The complete Thailand source package is committed under `thailand/`. The parent application now routes Thailand to a sandboxed opaque-origin iframe. The parent fetches only same-origin allowlisted scripts and inlines them into `srcdoc`, allowing the parent service worker to supply cached assets offline without granting the iframe same-origin access.

Implemented:
- Three-pillar retirement wealth projection engine.
- Preliminary eligibility screens and separate Section 33/39, Section 40, NSF, provident-fund and drawdown scenarios.
- English/Thai interface with statutory labels and result translations.
- CSV and XLSX export.
- Country router, iframe height bridge, analytics event bridge and versioned service-worker cache.
- Session-only Thailand financial inputs; no Thailand financial-data persistence.

## Latest CI evidence

- Current branch push workflow **46561507657** passed all 18 substantive steps on commit `97004f7efb5eb745e3223a34ff1987d6d854cbd0`.
- It includes MY, SG and ID regressions; analytics and formatting; shell quality; MY/SG/ID/TH routing; offline manifest existence; Thailand calculation and statutory tests; iframe security; JavaScript syntax; bilingual HTML/static validation; and integrated Chromium browser acceptance.
- The Chromium acceptance exercised country switching, Thailand projection, Section 33 scenario output, Thai/English switching, Section 40 Option 3 caveat, NSF, PVD and drawdown scenarios, CSV/XLSX downloads, mobile-width layout and offline reload.
- Pull-request run **46561513524** was still running when checked; do not represent it as passed until its final conclusion is confirmed.
- Prior full push and PR workflows **46561304245** and **46561312943** passed on the preceding code commit.

## TH33–TH38

Automated integration, security, offline, regression, privacy and cross-country routing checks are passed. See `thailand/TH33-TH40-ACCEPTANCE-MATRIX.md` for evidence and remaining real-device gates.

Headless Chromium is not a substitute for real iOS Safari or Android Chrome. The browser test ran against a local static preview in CI; a separate hosted GitHub Pages preview has not been claimed as verified.

## TH39 — statutory and localisation status

- CARE remains a draft scenario until final ministerial regulation, Royal Gazette publication, effective date and transition provisions are confirmed. SSO's FY2026 implementation report still describes legal review of the draft.
- Legacy Section 33 and preliminary Section 39 outputs are illustrations, not official benefit determinations.
- Section 40 Option 2 is an illustrative gratuity scenario. Official Ministry of Labour and SSO materials surfaced for Option 3 are inconsistent: the Ministry's 18 January 2026 update describes a lifetime old-age pension, while an SSO page retains a lump-sum description. The app therefore does not calculate an Option 3 old-age amount pending written SSO confirmation.
- NSF annual member savings ceiling (THB 30,000) and government matching cap (THB 1,800/year), plus age-band match rates, are supported by NSF official publications. This remains an annualised accumulation illustration, not an official annuity quote.
- PVD remains a user-entered employer-plan scenario, not a universal statutory rate.
- Native Thai reviewer sign-off and final professional/legal review are outstanding.

See `thailand/TH37-TH39-OFFICIAL-SOURCE-REGISTER.md` for official source references and modelling decisions.

## TH40 — release decision

**NO-GO for public release.** Retain the isolated branch and draft PR. Do not merge to `main`, publish a public beta, or describe the tool as an official benefit estimator.

Outstanding:
1. iOS Safari and Android Chrome real-device acceptance.
2. Manual validation of downloaded CSV/XLSX in target spreadsheet applications.
3. Hosted preview review.
4. Native Thai terminology and caveat sign-off.
5. Written SSO confirmation of Section 40 Option 3 old-age treatment.
6. Final CARE regulation / Royal Gazette / effective-date review and legal sign-off.

No Apple Developer membership or production deployment is required for these current web/PWA checks. Reassess any platform account requirement only if the scope changes to native iOS distribution.

## Files for handoff

- `thailand/TH33-TH40-ACCEPTANCE-MATRIX.md`
- `thailand/TH37-TH39-OFFICIAL-SOURCE-REGISTER.md`
- `thailand/TH40-RELEASE-DECISION.md`
- `.github/workflows/thailand-bridge.yml`

