# Thailand V2.0 — TH37–TH39 privacy, statutory and localisation source register

Checked: 1 December 2026 (Malaysia time)  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
Scope: engineering/source review, not legal advice or statutory certification.

## TH37 — persistence and analytics

### Product rules applied
- Thailand calculator inputs and results remain session-only; no Thailand `localStorage` persistence was added.
- The sandboxed Thailand iframe has an opaque origin because `allow-same-origin` is omitted.
- The child sends only one allowlisted event name in a `postMessage`; it never sends input values, wages, balances, holdings, projections, or free-form metadata. The parent fetches the Thailand HTML and allowlisted scripts, inlines them into `srcdoc`, and loads that document in the still-sandboxed opaque-origin iframe. This allows the parent service worker to provide the files offline without granting the iframe same-origin access.
- The parent bridge accepts messages only from the exact Thailand iframe `contentWindow`, then forwards only `(eventName, 'th')` to the existing `RetireAnalytics.track` API.
- The existing parent analytics API remains responsible for opt-in consent, Do Not Track, Global Privacy Control, online status and the existing event allowlist.
- No tracking is added to the standalone Thailand page when it is opened outside the parent shell.

### Test evidence
- Parent bridge rejects messages from other windows and unknown event names.
- Tests inject fake salary/balance fields and verify only the fixed event and country are forwarded.
- Existing `analytics.test.js` verifies event allowlisting and consent/DNT/GPC/offline gating.
- Cross-country storage namespaces remain separate: `retireasia-my-v1`, `retireasia-sg-v1`, `retireasia-id-v1`; Thailand does not persist financial inputs.
- Chromium acceptance verifies the Thai/English results refresh correctly when switching languages, and that the child iframe contains no external script references after parent-side inlining.

## TH38 — cross-country routing and storage isolation

### Implemented
- Automated routing regression exercises **MY → TH → SG → ID → TH → PH → VN** (21 assertions).
- Each selection must show exactly one panel: Malaysia, Thailand, Singapore, Indonesia, or the generic pending panel for countries not yet implemented.
- The selected country button state and the country-selector preference are checked.
- Malaysia, Singapore and Indonesia retain their own financial-input storage keys. Thailand does not create a financial-input storage key.

### Remaining external acceptance
- Headless Chromium acceptance exercises country cards, embedded calculator, Thai/English result switching, form calculations, CSV/XLSX downloads, mobile-width layout and offline reload.
- Manual visual/accessibility review, keyboard-only navigation, actual iOS Safari and Android Chrome device sessions, and service-worker update/recovery behavior remain outstanding.

## TH39 — official-source register and implementation decisions

### 1. CARE / Section 33 and Section 39 old-age calculation

**Official sources**
- Royal Thai Government, Cabinet approval in principle for the CARE draft, 14 July 2026: https://www.thaigov.go.th/th/news/166391
- Social Security Office, CARE calculation system Terms of Reference (TOR), current SSO-hosted PDF: https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/632a06fb95fff1b6cbd09d307c902938.pdf
- Social Security Office, CARE appendix / old-age formula details: https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/de5e520fbe56b575c68bdee94948802f.pdf

**Source-derived position**
- The Government announcement says Cabinet approved the *principle of a draft ministerial regulation* on 14 July 2026; the announced commencement is 180 days after Royal Gazette publication.
- The SSO TOR continues to describe system development against a *draft* CARE regulation. It specifies System FAE as the average of reference earnings over the 60 months before entitlement, includes both Section 33 and Section 39 periods, and requires comparison of old and CARE formulas and transition treatment.
- A further official-source search on 1 December 2026 did not locate a final CARE ministerial regulation in the Royal Gazette or a final operative CARE rule on the SSO law pages. The 14 July 2026 Government announcement remains evidence of Cabinet approval in principle for a draft, not evidence of final Gazette publication. This search result does not prove that no later instrument exists; obtain the Gazette citation or written SSO confirmation before implementation.
- The old FAE scenario is 20% after 180 contribution months plus 1.5 percentage points for each completed 12-month period above 180, based on the average insured wage over the final 60 months.

**Implementation decision**
- Keep CARE visibly labelled as a draft scenario and do not treat its output as an enacted statutory benefit.
- Do not switch the production/primary estimate from the legacy formula to CARE until the final regulation, Royal Gazette publication date, effective date and transition provisions are verified.
- The current Section 33 calculation is a legacy-rule illustration only. It is not an SSO entitlement decision.

### 2. Section 39

**Official sources**
- SSO Section 39 eligibility page, dated 29 April 2025: https://www.sso.go.th/wpr/main/privilege/%E0%B8%81%E0%B8%AD%E0%B8%87%E0%B8%97%E0%B8%B8%E0%B8%99%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A1_sub_category_list-text-photo_1_125_697
- SSO e-Self Service manual, Section 39 application and contribution details: https://eself.sso.go.th/assets/File/SSOeSelfUserManual.pdf

**Source-derived position**
- SSO states prior Section 33 contributions of at least 12 months, application within six months after leaving employment, and no receipt of SSO disability benefit.
- SSO's e-Self Service manual states a Section 39 contribution of THB 432 per month and a THB 4,800 wage base.

**Implementation decision**
- Keep the eligibility screen preliminary and require users to confirm their actual contribution record and status with SSO.
- The THB 432/month contribution is displayed as an illustration, not a guarantee that the user's record or future contribution rules match.

### 3. Section 40

**Official sources reviewed**
- SSO-hosted Royal Decree B.E. 2561 (2018), the current base decree for Section 40: https://www.sso.go.th/wpr/download/download_by_pool_file/9995
- Royal Gazette, Royal Decree (No. 5) B.E. 2568 (2025), published 31 December 2025, effective the following day: https://ratchakitcha.soc.go.th/documents/95473.pdf
- Ministry of Labour announcement dated 18 January 2026: https://www.mol.go.th/en/news/over-500000-section-40-insured-persons-rejoice-following-labour-ministers-drive-to-enhance-social-security-benefits-aligned-with-current-economic-conditions-outpatient-medical-compensation-increased-from-50-to-200-baht-visit-maximum-income-compensation-for-disability-cases-raised-from-1000-to-3000-baht
- SSO Section 40 enrolment/contribution page (for options, contributions and additional savings): https://www.sso.go.th/wpr/tak/service/กองทุนประกันสังคม_detail_detail_11_125_698/247_247

**Primary-law text reviewed**
- The 2018 base decree defines the Section 40 options: Article 6 (THB 70), Article 7 (THB 100, including old-age), and Article 8 (THB 300, including old-age and child allowance).
- Article 19 describes the Option 2 old-age benefit as a one-time gratuity calculated from THB 50 per contribution month plus annual returns announced by SSO; additional voluntary savings may be paid up to THB 1,000/month.
- Article 20 describes the Option 3 old-age benefit as a one-time gratuity calculated from THB 150 per contribution month plus annual returns announced by SSO; additional voluntary savings may be paid up to THB 1,000/month. It also specifies an additional THB 10,000 where at least 180 contribution months have been paid.
- The 2025 Royal Decree No. 5 changes Articles 12, 13, 15, 16, 18 and 21 of the 2018 decree in the text reviewed. It does not amend Articles 19 or 20. Its Article 21 amendment revises distribution of the old-age gratuity when an insured person dies before age 60 or before receiving old-age benefits.
- The Ministry of Labour's 18 January 2026 announcement nevertheless describes Option 3 as an old-age pension, while the 2018 Article 20 text (not amended by Decree No. 5) describes a gratuity. This is a material conflict between an official Ministry summary and the operative text surfaced from the Royal Gazette/SSO law library.

**Implementation decision**
- Option 1: no old-age benefit is calculated.
- Option 2: keep the existing illustrative THB 50 per contribution month plus user-entered additional savings, before SSO-declared annual returns. The actual claim amount remains subject to SSO records and annual return announcements.
- Option 3: do not calculate an amount yet. Although Article 20 of the 2018 decree provides a gratuity formula and THB 10,000 additional amount after 180 months, the Ministry's 2026 announcement calls this a pension. Do not silently choose one treatment. Obtain written SSO confirmation of the current operative benefit, formula, contribution-credit treatment, eligibility and transition before implementing the estimate.
- Eligibility remains preliminary and is not an SSO determination. Additional savings are accepted only for Options 2 and 3, subject to the published limit and confirmation of current rules.

**Open official clarification**
- Ask SSO to confirm whether Article 20 of the 2018 decree remains operative as written after the 2025 amendment, or whether a later regulation/notification creates a pension for Option 3; request the exact legal instrument, Gazette citation, formula, age/claim conditions, return treatment and treatment of additional savings.
- SSO contact channels shown on its official contact page: 1506; info@sso1506.com; saraban@sso.go.th. Contact page: https://www.sso.go.th/wpr/main/general/%E0%B8%82%E0%B9%89%E0%B8%AD%E0%B8%A1%E0%B8%B9%E0%B8%A5%E0%B8%81%E0%B8%B2%E0%B8%A3%E0%B8%95%E0%B8%B4%E0%B8%94%E0%B8%95%E0%B9%88%E0%B8%AD_singleview_contacts-view_1_69_0

### 4. National Savings Fund (NSF)

**Official sources**
- NSF Annual Report 2567, eligibility and contribution pages 20–22: https://www.nsf.or.th/sites/default/files/NSFAnnualReport2567.pdf
- NSF official information page (published material describing the current THB 30,000/year ceiling and THB 1,800/year matching cap): https://www.nsf.or.th/th/node/7012
- NSF official statement confirming Section 40 Option 1 may join while Options 2 and 3 are excluded: https://www.nsf.or.th/th/node/5688

**Source-derived position**
- The NSF Annual Report 2567 states Thai nationality, ages 15–60, eligible informal/self-employed status, and exclusions including Social Security old-age insurance, civil-service membership, GPF, provident-fund membership, private-school welfare-fund membership and other prescribed pension schemes.
- It describes member savings from THB 50 per contribution up to THB 30,000 per year.
- Government matching is 50% for ages 15–30, 80% for ages over 30–50 and 100% for ages over 50–60, capped at THB 1,800 per year.

**Implementation decision**
- The prior “unresolved NSF cap/matching” note is superseded by this official-source review. The model's annual member deposit ceiling, age-band matching and THB 1,800 annual matching cap are now supported by the NSF Annual Report.
- The model is still an annualised accumulation illustration, not an official NSF annuity quote. It does not model transaction timing, the official investment unit price, annuity conversion or all special eligibility categories.
- Eligibility screening now exposes fields for formal employment/regular employer, currently serving government employees, private-school welfare-fund members, GPF members, provident-fund members, SSO old-age insurance and other specified public-pension membership. Section 40 Options 2 and 3 are screened out; Option 1 is not automatically excluded. Confirm borderline categories directly with NSF.

### 5. Provident Fund (PVD)

- PVD is a user-entered employer-plan scenario, not a universal statutory contribution formula.
- Employee and employer contribution rates are treated as user assumptions within a broad input validation range. The user's specific fund rules, contribution caps, vesting, fees and tax treatment are not inferred.
- Do not treat the PVD scenario as an official statutory benefit quote.

## Native Thai and professional review

Not completed by automated tests or source research:
- Native Thai reviewer sign-off for all labels, warnings, validation text and statutory terminology.
- SSO written confirmation of the operative post-2025 Section 40 Option 3 pension formula.
- Legal review of the effective CARE regulation and transition.
- Confirmation that all official rules remain current immediately before public release.

These are explicit TH39 release gates; this document is a source register, not a signed review.
