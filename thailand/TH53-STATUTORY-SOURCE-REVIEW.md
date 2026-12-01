# Thailand V2.0 — statutory source review (1 December 2026)

## Purpose and status
This is a developer source register, not a legal opinion or certification. It distinguishes currently described operative schemes from announced/draft reforms. Do not publish model outputs as official benefit quotations.

## Section 33/39 old-age pension
- The Social Security Act framework states old-age benefits include pension or gratuity; the statutory entitlement trigger for pension is at least 180 contribution months and age 55, with insured status termination conditions (Act, section 77 bis). Official Ministry of Labour Act PDF: https://www.mol.go.th/wp-content/uploads/sites/2/2019/03/SOCIAL_SECURITY_ACT_2533_SSO_1.pdf
- The Ministry of Labour English brochure describes the legacy pension formula as 20% of average wage over the last 60 months plus 1.5 percentage points for each qualifying additional year: https://www.mol.go.th/wp-content/uploads/sites/2/2021/02/2-%E0%B9%81%E0%B8%9C%E0%B9%88%E0%B8%99%E0%B8%9E%E0%B8%B1%E0%B8%9A%E0%B8%81%E0%B8%AD%E0%B8%87%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%AA%E0%B8%B1%E0%B8%87%E0%B8%84%E0%B8%A1-EN.pdf
- The Ministry of Labour reports that the new Section 33 wage ceiling is THB 17,500 from 1 January 2026, then THB 20,000 from 2029 and THB 23,000 from 2032: https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/30e306da0526862ae528230bc19aa5a6.pdf
- Important model limitation: the current legacy pension screen uses a user-entered average last-60-month wage. It does not yet enforce historical monthly ceilings or calculate transition comparisons.

## CARE reform — do not present as operative yet
- The Ministry of Labour announced Cabinet approval of a draft ministerial regulation on 14 July 2026. The announcement says it takes effect 180 days after publication in the Royal Gazette: https://minister.mol.go.th/news/%E0%B8%9C%E0%B8%B9%E0%B9%89%E0%B8%9B%E0%B8%A3%E0%B8%B0%E0%B8%81%E0%B8%B1%E0%B8%99%E0%B8%95%E0%B8%99%E0%B9%80%E0%B8%AE%E0%B8%A5%E0%B8%B1%E0%B9%88%E0%B8%99-%E0%B8%84%E0%B8%A3%E0%B8%A1-%E0%B9%80%E0%B8%84%E0%B8%B2%E0%B8%B0-%E0%B8%AA%E0%B8%B9%E0%B8%95%E0%B8%A3-care-%E0%B8%9B%E0%B8%A3%E0%B8%B1%E0%B8%9A%E0%B8%9A%E0%B8%B3%E0%B8%99%E0%B8%B2%E0%B8%8D%E0%B8%8A%E0%B8%A3%E0%B8%B2%E0%B8%A0%E0%B8%Bาพ%E0%B8%A1%E0%B8%B4%E0%B8%95%E0%B8%B4%E0%B9%83%E0%B8%AB%E0%B8%A1%E0%B9%88-%E0%B8%84%E0%B8%B4%E0%B8%94%E0%B8%90%E0%B8%B2%E0%B8%99%E0%B9%80%E0%B8%87%E0%B8%B4%E0%B8%99%E0%B9%80%E0%B8%94%E0%B8%B7%E0%B8%AD%E0%B8%99%E0%B8%97%E0%B8%B1%E0%B9%89%E0%B8%87%E0%B8%8A%E0%B8%B5%E0%B8%A7%E0%B8%B4%E0%B8%95-%E0%B8%AA%E0%B8%A3%E0%B9%89%E0%B8%B2%E0%B8%87%E0%B8%84%E0%B8%A7%E0%B8%B2%E0%B8%A1%E0%B9%80%E0%B8%9B%E0%B9%87%E0%B8%99%E0%B8%98%E0%B8%A3%E0%B8%A3%E0%B8%A1-%E0%B8%AA%E0%B8%AD%E0%B8%94%E0%B8%84%E0%B8%A5%E0%B9%89%E0%B8%AD%E0%B8%87%E0%B8%A1%E0%B8%B2%E0%B8%95%E0%B8%A3%E0%B8%ฐาน%E0%B8%AA%E0%B8%B2%E0%B8%81%E0%B8%A5
- SSO's later procurement TOR describes the new calculation system as being developed against a draft CARE ministerial regulation and refers to the need to update law and IT systems: https://www.sso.go.th/wpr/assets/upload/files_storage/sso_th/632a06fb95fff1b6cbd09d307c902938.pdf
- The TOR describes CARE as a revalued career-average earnings method with pension points and a cap; the exact operational parameters and transition implementation must be taken from the final promulgated rule and official SSO data.
- I did not establish from the sources reviewed that the final regulation had been published in the Royal Gazette and reached its effective date by this review date. Therefore CARE must remain labelled draft / illustrative, not the operative default formula.

## Section 40
- Ministry of Labour update dated 18 January 2026 states monthly contributions remain THB 70 / 100 / 300 for Options 1 / 2 / 3. It describes Option 1 as no old-age benefit, Option 2 as an old-age lump-sum gratuity, and Option 3 as including an old-age pension and child allowance: https://www.mol.go.th/en/news/over-500000-section-40-insured-persons-rejoice-following-labour-ministers-drive-to-enhance-social-security-benefits-aligned-with-current-economic-conditions-outpatient-medical-compensation-increased-from-50-to-200-baht-visit-maximum-income-compensation-for-disability-cases-raised-from-1000-to-3000-baht
- The Royal Gazette amendment to the Section 40 Royal Decree was published 31 December 2025: https://ratchakitcha.soc.go.th/documents/95473.pdf
- Because publicly surfaced official summaries differ on the detailed Option 3 old-age payment mechanics and amount, the application intentionally does not calculate an Option 3 amount. Keep this guard until SSO confirms the operative formula in writing.
- Option 2 model output is labelled principal-only and excludes SSO-declared returns. Do not describe it as a final payable benefit.

## National Savings Fund (NSF)
- NSF's own 2025/2026 public information says eligible members are Thai nationals aged 15–60, generally self-employed / without regular employment and outside specified social-security or public pension schemes; contributions are THB 50 minimum per deposit and up to THB 30,000/year, with government match up to 100% and THB 1,800/year: https://www.nsf.or.th/th/node/407324
- NSF annual report eligibility and age-band matching schedule: https://www.nsf.or.th/sites/default/files/NSFAnnualReport2567.pdf
- Existing eligibility screen is preliminary only; retain explicit confirmation caveat and recheck every exclusion with NSF before public launch.

## Release gates / owner required
1. Obtain written SSO confirmation of CARE Gazette publication/effective date, final formula parameters, transition rules and official monthly RE dataset.
2. Obtain written SSO confirmation of Section 40 Option 3 old-age benefit mechanics and eligibility.
3. Have a qualified Thai pension/statutory reviewer approve translations, scheme terminology and the model's Thai-language disclaimers.
4. Keep the app clearly labelled as a planning estimate, not an official eligibility or benefit decision.
5. Revalidate sources immediately before public release.

