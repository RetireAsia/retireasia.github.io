# Thailand V2.0 — TH48–TH54 status report

Date: 1 December 2026

## Engineering completed
- TH48–TH51 UI and CSV changes are committed to beta repository at `8085bd8b1076da7f4680a78f4e82fcefffd3fa69` and its GitHub Pages build passed (run 46596076099).
- Same application changes are synced to development branch.
- TH44 user-reported physical iPhone core acceptance remains 9/9 PASS from the earlier beta candidate. New UI changes still need a fresh iPhone visual check.
- Automated integrated regression passed at development commit `fcce2c72c5da2578ec6a809c8e6fcb15544881de`: run 46603976918.
- Passed checks include MY/SG/ID/TH routing, offline manifest (28 assets), Thailand projection (32 assertions), iframe security (20 assertions), bilingual static checks (125 unique IDs, 55 bilingual statutory elements), browser smoke for country switching, statutory module scenarios, CSV/XLSX, mobile overflow and offline reload.
- Independent XLSX parser passed: 20 forecast rows, 6 columns, frozen header and filter.
- Android Pixel 7 Chrome-style emulation was added to the browser acceptance suite and the integrated browser step passed. This is emulation, not physical Android device acceptance.

## Statutory source review
- Ministry of Labour announcement dated 14 July 2026 says Cabinet approved a draft CARE ministerial regulation and it would take effect 180 days after Royal Gazette publication.
- SSO's recent procurement TOR still refers to a draft CARE ministerial regulation and implementation of supporting IT systems. Do not present CARE as current operative formula until final Gazette publication/effective date and official SSO parameters are confirmed.
- Current legacy Section 33/39 pension framework: age 55, 180 months, cessation of insured status; legacy rate formula 20% plus 1.5 percentage points per completed additional 12 months. The 2026 Section 33 wage ceiling is THB 17,500 from 1 Jan 2026, with later scheduled increases.
- Ministry of Labour update 18 Jan 2026 confirms Section 40 options 1/2/3 at THB 70/100/300; Option 1 no old-age benefit, Option 2 lump sum, Option 3 described as pension plus child allowance. Detailed Option 3 amount/mechanics remain insufficiently reconciled in official public summaries; calculator intentionally does not invent an amount.
- NSF official material confirms Thai nationality, age 15–60, self-employed/no regular employer, specified exclusions, deposits THB 50–30,000/year and government match up to 100%, capped at THB 1,800/year. Keep screening preliminary.

## Still requires external human/device confirmation
1. Fresh iPhone visual acceptance of TH48–TH51 UI changes and CSV decimal formatting.
2. Physical Android handset acceptance; CI Pixel 7 emulation is not equivalent.
3. Qualified native Thai pension reviewer sign-off on wording and statutory terminology.
4. Written SSO clarification of CARE Gazette publication/effective date and final transition/data rules.
5. Written SSO confirmation of Section 40 Option 3 old-age benefit formula and eligibility.

Production repository/main remains unchanged. Public Thailand release is not approved by this report.
