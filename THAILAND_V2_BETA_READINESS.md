# RetireAsia Thailand V2.0 — beta readiness

Last updated: 1 December 2026 (Malaysia time)  
Candidate branch: `thailand-v2-beta-integration`  
Production: `main` unchanged  
Pull request: [PR #1 — draft](https://github.com/RetireAsia/retireasia.github.io/pull/1)

## Current position

Thailand V2.0 is integrated into the RetireAsia country shell on an isolated development branch. The candidate includes the three-pillar retirement wealth planner, statutory scenarios, English/Thai interface, CSV/XLSX exports, privacy bridge and offline-safe sandboxed iframe loader.

## Verified engineering work

- Headless Chromium acceptance covers country switching across MY/SG/ID/TH/PH/VN (PH/VN remain pending panels), Thailand calculations and statutory scenarios, Thai/English switching, CSV/XLSX downloads, mobile-width layout and offline reload.
- The service worker precaches 28 unique Thailand assets; the iframe remains sandboxed without `allow-same-origin`.
- Thailand inputs remain session-only; analytics payloads exclude financial inputs.
- Internal Thai UI QA found and fixed untranslated statutory action buttons, remaining form labels and projection breakdown headings.
- Primary button text contrast was raised to approximately 5.48:1 against the emerald background.
- Browser acceptance now checks Thai action labels, projection headings, form-control labels, button contrast and XLSX ZIP/XML structure.
- CI now packages an isolated `thailand-v2-beta-preview` artifact after successful tests. It is an Actions download package, not a live preview deployment.

## Regulatory finding requiring SSO confirmation

Article 20 of the 2018 Royal Decree describes Section 40 Option 3 old-age benefit as a gratuity (THB 150 per contribution month plus annual SSO-declared returns, with THB 10,000 additional after at least 180 contribution months). The Ministry of Labour announcement of 18 January 2026 describes Option 3 as a pension. Royal Decree No. 5 B.E. 2568 (2025) does not amend Article 20 in the text reviewed. The calculator deliberately does not calculate an Option 3 amount until SSO confirms the operative treatment and formula in writing.

CARE remains a draft scenario. The Government announcement dated 14 July 2026 records Cabinet approval in principle and says the regulation will commence 180 days after Royal Gazette publication. A final Gazette instrument was not located in the 1 December 2026 official-source search; this is not proof that no later instrument exists.

## TH41–TH46 release-gate attempts

See `thailand/TH41-TH46-RELEASE-GATE-ATTEMPTS.md` for the full record.

| Gate | Current status |
|---|---|
| Native Thai review | Internal QA/fixes done; native sign-off pending |
| SSO Option 3 | Primary-law conflict documented; inquiry drafted, not sent |
| CARE legal status | Draft status confirmed; final Gazette/legal confirmation pending |
| iOS/Android devices | Device matrix prepared; physical tests not run |
| Excel/Numbers | XLSX archive structure tested; manual app opening pending |
| Hosted preview | Isolated artifact workflow added; public preview URL not verified |

## Release posture

**NO-GO for public release.** PR #1 remains draft. No merge, public announcement or production deployment has been performed.

Outstanding:
1. Native Thai reviewer approval.
2. Written SSO confirmation of Section 40 Option 3.
3. Final CARE regulation / Royal Gazette / effective-date verification and legal sign-off.
4. Real iOS Safari and Android Chrome acceptance.
5. Manual CSV/XLSX inspection in Excel and Numbers; keyboard and assistive-technology review.
6. Approved non-production preview URL that cannot overwrite production.

Do not treat internal QA, headless Chromium or a downloadable Actions artifact as specialist approval, device certification or a hosted preview.
