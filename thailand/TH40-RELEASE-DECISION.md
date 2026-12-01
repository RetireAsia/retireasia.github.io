# TH40 — Thailand V2.0 release decision

Decision date: 1 December 2026 (Malaysia time)  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
Decision: **NO-GO for public release; retain as an internal beta candidate.**

## Why the technical candidate is ready for controlled review

The integrated development branch contains the Thailand three-pillar calculator, statutory scenario modules, bilingual interface, exports, parent-shell routing, opaque-origin iframe bridge and versioned offline asset manifest.

The latest verified push workflow, run **46562081984**, and pull-request workflow, run **46562089040**, both passed all 18 substantive steps on the current candidate, including:
- Malaysia, Singapore and Indonesia regression.
- Thailand calculation/statutory smoke tests and iframe security tests.
- Country-routing and offline-manifest tests.
- Integrated Chromium browser acceptance covering MY/SG/ID/TH navigation, Thailand calculation, Thai/English output, statutory scenarios, CSV/XLSX downloads, mobile-width layout and offline reload.

The hosted production site has not been changed. PR #1 remains a draft.

## Why public release is not approved

1. Real iOS Safari and Android Chrome acceptance has not been completed.
2. The CI browser test uses headless Chromium against a local preview, not the public GitHub Pages deployment.
3. Native Thai language and statutory terminology have not been signed off by a named reviewer.
4. SSO's official material surfaced for Section 40 Option 3 is inconsistent: the Ministry of Labour's 18 January 2026 update describes an old-age pension, while an SSO information page still describes a lump-sum benefit. The app deliberately does not calculate an Option 3 amount pending written confirmation.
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
- [ ] All evidence attached to PR #1 and acceptance matrix updated.
- [ ] Separate explicit release approval recorded before merging to `main`.

## Guardrails

- Do not merge this branch to `main` automatically.
- Do not publish or announce a public Thailand launch.
- Do not describe illustrative scenario outputs as official SSO/NSF entitlements or guaranteed benefits.
- Do not add financial-input persistence or analytics fields without a separate privacy decision.
- Do not infer or calculate the Section 40 Option 3 amount while official sources remain inconsistent.

**Current outcome:** technical integration and automated acceptance are green; human/device/regulatory acceptance remains open. Public release is blocked by design, not by a failing code pipeline.
