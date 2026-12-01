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

**Official sources**
- SSO Tak Section 40 registration and contribution page (page footer version V.2026.09; page text dated 23 August 2024): https://www.sso.go.th/wpr/tak/service/%E0%B8%81%E0%B8%AD%E0%B8%87%E0%B8%97%E0%B8%B8%E0%B8%99%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A1_detail_detail_11_125_698/247_247
- SSO Section 40 old-age benefit conditions (page text dated 23 August 2024): https://www.sso.go.th/wpr/main/service/%E0%B8%81%E0%B8%AD%E0%B8%87%E0%B8%97%E0%B8%B8%E0%B8%99%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A1_detail_detail_1_125_698/249_249
- Ministry of Labour, Section 40 benefit update, posted 18 January 2026: https://www.mol.go.th/en/news/over-500000-section-40-insured-persons-rejoice-following-labour-ministers-drive-to-enhance-social-security-benefits-aligned-with-current-economic-conditions-outpatient-medical-compensation-increased-from-50-to-200-baht-visit-maximum-income-compensation-for-disability-cases-raised-from-1000-to-3000-baht

**Source-derived position**
- SSO describes monthly member contributions of THB 70 / 100 / 300 for Options 1 / 2 / 3, and additional savings for Options 2 and 3 up to THB 1,000 per month.
- SSO's published eligibility page describes qualifying Thai and specified non-Thai identity categories, ages 15–65, and exclusions including Section 33/39, GPF, other specified public/state-enterprise pension schemes and currently serving public officers covered by pension law. It explicitly notes that retired civil servants who are no longer members/covered may apply.
- The Ministry of Labour's 18 January 2026 update states that Royal Decree No. 5 B.E. 2568 (2025) took effect in October 2025 and describes Option 2 as adding an old-age lump-sum gratuity and Option 3 as adding an old-age pension.
- The SSO benefit page dated 23 August 2024 still displays the earlier Option 3 lump-sum treatment (THB 150 per contribution month and a THB 10,000 threshold bonus). It predates the 2025 decree. The current Ministry source establishes that Option 3 is now a pension, but the formula/amount needed for a reliable projection is not supplied in the reviewed source set.

**Implementation decision**
- Option 1: no old-age benefit is calculated.
- Option 2: show an illustrative THB 50 per eligible contribution month plus entered additional savings, excluding annual SSO-declared returns.
- Option 3: show contributions only. Do not calculate a pension amount until SSO publishes or confirms the operative post-2025 formula and entitlement conditions.
- Additional savings are accepted only for Options 2 and 3.
- The eligibility screen is preliminary; it is not an SSO determination. The current-public-officer exclusion is a separate input from GPF/other pension membership, so retired former officers are not automatically excluded by that field.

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
