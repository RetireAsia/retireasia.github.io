# TH40 — Thailand V2.0 release decision

Decision date: 1 December 2026 (Malaysia time)  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
Decision: **NO-GO for public release; retain as an internal beta candidate.**

## Why the technical candidate is ready for controlled review

The integrated development branch contains the Thailand three-pillar calculator, statutory scenario modules, bilingual interface, exports, parent-shell routing, opaque-origin iframe bridge and versioned offline asset manifest.

The previously verified full push workflow **46562081984** and PR workflow **46562089040** both passed all 18 substantive steps. Further Thai UI, accessibility, Section 40 source-note, XLSX archive-validation and preview-artifact changes are now committed and are being revalidated by the current CI runs.

The hosted production site has not been changed. PR #1 remains a draft.

## Why public release is not approved

1. Real iOS Safari and Android Chrome acceptance has not been completed.
2. The CI browser test uses headless Chromium against a local preview, not the public GitHub Pages deployment.
3. Native Thai language and statutory terminology have not been signed off by a named reviewer.
4. Section 40 Option 3 has a primary-source conflict: Article 20 of the 2018 Royal Decree describes a THB 150/contribution-month gratuity plus annual SSO-declared returns and THB 10,000 after 180 months, while the Ministry of Labour's 18 January 2026 announcement describes a pension. Royal Decree No. 5 B.E. 2568 (2025) does not amend Article 20 in the text reviewed. The app does not calculate an Option 3 amount pending written SSO clarification.
5. CARE remains a draft pending final ministerial regulation, Royal Gazette publication, effective date and transition text.
6. CSV/XLSX browser downloads passed in Chromium, but manual opening and content validation in target spreadsheet applications remain outstanding.

## Conditions to change this decision

- [ ] Hosted preview opened and reviewed without changing production.
- [ ] iOS Safari test completed and recorded.
- [ ] Android Chrome test completed and recorded.
- [ ] Offline installation, update and reload tested on supported devices.
- [ ] CSV and XLSX opened and validated in target spreadsheet apps.
- [ ] Native Thai reviewer named, dated and signs off labels, explanations, validation and disclaimers.
- [ ] SSO written confirmation obtained for Section 40 Option 3 treatment.
- [ ] CARE legal status and operative effective date checked against final regulation and Royal Gazette.
- [ ] Native Thai reviewer sign-off recorded.
- [ ] Written SSO clarification for Section 40 Option 3 attached.
- [ ] CARE Gazette/legal status confirmed in writing.
- [ ] iOS Safari and Android Chrome device acceptance recorded.
- [ ] CSV/XLSX opened in Excel and Numbers and checked against the on-screen forecast.
- [ ] Approved non-production preview URL verified and tested.
- [ ] All evidence attached to PR #1 and acceptance matrix updated.
- [ ] Separate explicit release approval recorded before merging to `main`.

## Guardrails

- Do not merge this branch to `main` automatically.
- Do not publish or announce a public Thailand launch.
- Do not describe illustrative scenario outputs as official SSO/NSF entitlements or guaranteed benefits.
- Do not add financial-input persistence or analytics fields without a separate privacy decision.
- Do not infer or calculate the Section 40 Option 3 amount while official sources remain inconsistent.

**Current outcome:** technical integration and automated acceptance are green; human/device/regulatory acceptance remains open. Public release is blocked by design, not by a failing code pipeline.
