# Thailand V2.0 — TH33–TH40 engineering report

Date: 1 December 2026  
Branch: `thailand-v2-beta-integration`  
Scope: engineering candidate and automated verification; not a public release.

## Engineering delivered

### Application integration
- Three-pillar retirement wealth projection: employment/retirement savings, personal cash/bank savings and investment portfolio.
- Annual projection table, purchasing-power estimate and combined retirement wealth.
- English/Thai UI, CSV forecast export and XLSX forecast export.
- Thailand statutory scenario panels for Section 33, Section 39, Section 40, National Savings Fund, provident fund and retirement drawdown.
- Parent country selector integration for Thailand.
- Section 40 Option 3 is explicitly not estimated because the current post-2025 pension formula is not established by the reviewed sources.

### Security, privacy and offline architecture
- Sandboxed iframe has no `allow-same-origin`.
- Parent-side loader fetches only allowlisted same-origin Thailand HTML/JS assets and inlines them into iframe `srcdoc`.
- The iframe remains opaque-origin; parent message handling validates the exact frame WindowProxy.
- Height messages are clamped and analytics events are allowlisted.
- Analytics payload is limited to fixed event name plus fixed country code; no user financial fields are forwarded.
- Thailand financial inputs are session-only.
- Service-worker cache is versioned `v2.0-thailand-beta-th40` and includes 28 existing assets.

### Eligibility and statutory corrections
- Section 40 screen distinguishes current public officer status from GPF/other public pension membership.
- NSF screen includes formal employment/regular employer, government employee, private-school welfare fund, GPF, provident fund, SSO old-age insurance and other specified public-pension fields.
- NSF age bands, annual deposit limit and matching cap are grounded in the NSF Annual Report 2567.
- PVD employee/employer rates are treated as user assumptions rather than universal statutory rates.
- CARE remains clearly identified as draft pending Royal Gazette verification.

## Automated verification

The integrated GitHub Actions workflow has 18 steps. The latest successful workflow run is linked from the branch's Actions tab. Tests cover:
- Existing Malaysia, Singapore and Indonesia regressions
- Analytics and numeric formatting
- Parent shell quality
- Country routing (21 assertions)
- Offline manifest (28 unique assets)
- Thailand calculation/statutory smoke tests (32 assertions)
- Thailand parent bridge/privacy tests (20 assertions)
- All JavaScript syntax
- Thailand HTML/static bilingual checks
- Headless Chromium browser acceptance, including offline reload

Chromium browser acceptance has passed for:
- Country card routing across MY/SG/ID/TH/PH/VN
- Thailand calculations and statutory scenarios
- English/Thai result refresh
- CSV/XLSX downloads
- 390px mobile viewport
- Offline reload of the parent and embedded Thailand calculator

## Release posture

- Candidate branch: ready for controlled specialist/device review.
- PR #1: draft, not merged.
- Production `main`: unchanged.
- No public preview or public release is claimed.

Outstanding specialist gates:
1. Native Thai language review.
2. SSO confirmation of the operative Section 40 Option 3 pension formula.
3. Thai legal review of CARE Royal Gazette publication and transition rules.
4. Actual iOS Safari and Android Chrome testing.
5. Manual accessibility/keyboard and privacy review.
6. Manual inspection of XLSX output in Excel/Numbers and approved preview URL verification.

See `TH33-TH40-ACCEPTANCE-MATRIX.md` and `TH37-TH39-OFFICIAL-SOURCE-REGISTER.md` for the detailed release gates and sources.


## TH41–TH46 follow-up engineering attempts (1 December 2026)

- Internal Thai UI QA found untranslated action buttons, some labels/options and projection breakdown headings. These were localized and browser assertions were added. Native Thai review remains outstanding.
- Primary button green changed to `#047857`; computed white-text contrast is approximately 5.48:1. Browser acceptance now checks all button contrast ratios and accessible names for form controls/buttons.
- Section 40 Option 3 caveat now cites the 2018 Royal Decree Article 20 and Ministry of Labour's 18 January 2026 statement. It explicitly withholds an amount pending SSO written clarification.
- Browser acceptance now inspects the generated XLSX ZIP package, central-directory count and required Open XML parts. This is not a substitute for opening the workbook in Excel or Numbers.
- CI packages the isolated candidate as a 14-day Actions artifact named `thailand-v2-beta-preview` after successful browser acceptance. It does not deploy to GitHub Pages and does not create a public preview URL.
- Formal SSO and CARE inquiry drafts, real-device test matrix, spreadsheet manual QA checklist and release-gate statuses are in `TH41-TH46-RELEASE-GATE-ATTEMPTS.md`.

No native reviewer, SSO/Ministry response, physical device session, Excel/Numbers application session or hosted preview has been obtained. Public release remains NO-GO.
