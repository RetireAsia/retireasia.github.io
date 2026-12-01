# RetireAsia Thailand V2.0 — beta readiness

Last updated: 1 December 2026  
Candidate branch: `thailand-v2-beta-integration`  
Production: `main` unchanged  
Pull request: [PR #1 — draft](https://github.com/RetireAsia/retireasia.github.io/pull/1)

## Current position

Thailand V2.0 has been integrated into the RetireAsia country shell on a dedicated development branch. The candidate includes the three-pillar retirement wealth planner, statutory scenario modules, English/Thai interface, CSV/XLSX exports, privacy bridge and offline-safe sandboxed iframe loader.

Automated engineering acceptance has passed in headless Chromium, including:
- Country switching across Malaysia, Singapore, Indonesia, Thailand, Philippines and Vietnam (PH/VN remain pending panels).
- Thai/English language switching and statutory output refresh.
- Section 40 Option 3 caution (no unverified pension amount is calculated).
- NSF, provident-fund and drawdown scenarios.
- CSV and XLSX browser downloads.
- 390px mobile-width layout.
- Service-worker-backed offline reload of the parent and embedded Thailand calculator.

The service worker precaches 28 unique assets. The iframe remains sandboxed without `allow-same-origin`.

## Current release status

**Not yet approved for public release.**

The engineering candidate is ready for specialist/device review, but the following gates remain:
1. Native Thai reviewer approval.
2. SSO confirmation of the current Section 40 Option 3 pension formula.
3. Legal verification of CARE Royal Gazette publication, effective date and transition.
4. Real iOS Safari and Android Chrome device acceptance.
5. Accessibility, keyboard navigation and privacy/consent review.
6. Approved preview URL and manual XLSX inspection.
7. Final PR review before merge.

PR #1 remains a draft. No production deployment or public beta announcement has been made.

## Reference documents
- `thailand/TH33-TH40-ACCEPTANCE-MATRIX.md`
- `thailand/TH33-TH40-ENGINEERING-REPORT.md`
- `thailand/TH37-TH39-OFFICIAL-SOURCE-REGISTER.md`

Do not mark external/specialist gates as passed based only on automated tests.
