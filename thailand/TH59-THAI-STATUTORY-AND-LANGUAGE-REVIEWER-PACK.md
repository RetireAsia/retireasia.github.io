# TH59 — Thailand V2.0 statutory and native-language reviewer pack
Version: 1.0
Prepared: 1 December 2026
Candidate branch: `thailand-v2-beta-integration`
Candidate commit: `b056e6093aaf9cd5b3b556bf63498858cc996840`
Status: For independent review only — not approved for public release.

## 1. Purpose and review boundaries
This pack is for a qualified Thai social-security/pension reviewer and a native Thai-language reviewer. It is not a legal opinion, SSO determination, benefit quotation or release approval. Reviewers should cite the legal instrument, Gazette issue/date and relevant section/article for every correction.

The calculator is a planning illustration. It must not imply official eligibility or guaranteed benefits.

## 2. Product areas requiring review
1. Section 33 old-age pension legacy formula and qualifying contribution period.
2. Section 39 eligibility, contribution amount, wage base and old-age treatment.
3. CARE future scenario, draft status, proposed commencement and transition wording.
4. Section 40 Options 1/2/3 contributions and old-age treatment, especially Option 3 after Royal Decree No. 5 B.E. 2568.
5. National Savings Fund (NSF) eligibility exclusions, contribution limits and age-band matching.
6. Provident Fund (PVD) as user-entered employer-plan assumptions, not a statutory scheme.
7. Inflation assumptions, annual projections, rounding, exports and explanatory disclaimers.

## 3. Key questions for statutory reviewer

### Section 33 / Section 39
- Confirm the current operative old-age eligibility conditions, including age, minimum contribution months and cessation/status conditions.
- Confirm the legacy formula, final-60-month reference wage, accrual for each completed additional 12 months, applicable wage ceilings and how historical ceilings should be reflected.
- Confirm Section 39 eligibility and the contribution/wage-base values currently displayed.
- Confirm whether the model must handle any exceptions, survivor/death claims, disability overlap or transitional cases before public release.

### CARE
- Is there a final ministerial regulation published in the Royal Gazette? If yes, provide the exact Gazette citation, publication date, effective date and operative clauses.
- Is 1 September 2027 still only a proposed commencement date or now legally effective/confirmed?
- Confirm the final FAE reference period, revaluation/indexation, pension-point method, cap, Section 33/39 aggregation and transition safeguards.
- Until evidence is supplied, approve only wording that CARE is a proposed future/draft scenario and not the current operative calculation.

### Section 40
- Confirm the post-2025 legal treatment of Options 1, 2 and 3.
- For Option 3, is the old-age benefit a periodic pension, savings-plus-returns payment, gratuity, or another structure? Identify the exact legal instrument and provisions.
- Confirm contribution credit, voluntary additional savings, returns, qualifying age, insured-status cessation, minimum contribution record, death-before-claim and transition rules.
- Confirm the distinction between old-age benefits and disability compensation. The THB 1,500–3,000 range in the Ministry announcement must not be described as an old-age pension amount.
- The current application intentionally calculates no Option 3 old-age amount pending authoritative clarification.

### NSF
- Confirm Thai nationality and age eligibility, employment/pension exclusions, Section 40 Option 1 versus Options 2/3 treatment, member deposit limits and current government matching schedule.
- Confirm whether annualised modelling may be used for planning and what caveats are required.

### PVD
- Confirm that all contribution rates, vesting assumptions, fees and employer matching are clearly presented as user-entered plan-specific assumptions and not universal law.

## 4. Native Thai-language review checklist
Please review every Thai string in the application, including:
- Scheme names and acronyms: มาตรา 33, มาตรา 39, มาตรา 40, กอช., กองทุนสำรองเลี้ยงชีพ, CARE.
- Old-age pension, gratuity, savings balance, returns, contributions, eligibility, cessation of insured status and transition terminology.
- Input labels, validation errors, tooltips, buttons, chart labels, forecast tables, CSV/XLSX column headings and disclaimers.
- Warning text explaining that estimates are not official entitlement decisions.
- Correct use of Thai numerals/Arabic numerals, THB formatting, punctuation and readable mobile line wrapping.
- Consistency between English and Thai meaning; do not translate an uncertain legal term into a more definitive claim.

## 5. Evidence supplied to reviewer
- TH37–TH39 official-source register: `thailand/TH37-TH39-OFFICIAL-SOURCE-REGISTER.md`
- TH53 statutory source review: `thailand/TH53-STATUTORY-SOURCE-REVIEW.md`
- TH55 CARE and Section 40 source clarification: `thailand/TH55-OFFICIAL-SOURCE-CLARIFICATION.md`
- TH57 post-amendment Section 40 clarification: `thailand/TH57-SECTION40-POST-AMENDMENT-CLARIFICATION.md`
- TH58 June 2026 SSO public statement: `thailand/TH58-JUNE-2026-SSO-SECTION40-UPDATE.md`
- Public release gates: `thailand/TH56-PUBLIC-RELEASE-GATES.md`

Primary source links are embedded in those registers. Reviewers should independently open the actual Royal Gazette/SSO/Ministry/NSF source documents and verify the cited article text, not rely on this summary.

## 6. Reviewer response template
For each section, return:
- Status: Approved / Approved with changes / Not approved / Unable to determine.
- Exact source: legal instrument or official publication, Gazette number/date, section/article/page.
- Required correction: exact English and Thai wording or formula change.
- Impact: UI text only / eligibility logic / calculation engine / historical data / transition treatment.
- Evidence attachment or official URL.
- Reviewer name, professional role/qualification, organisation (if applicable), review date and permission to record the sign-off.

### Sign-off table
| Review area | Status | Reviewer / date | Evidence / required changes |
|---|---|---|---|
| Section 33 legacy pension | Pending | | |
| Section 39 | Pending | | |
| CARE draft/final status and transition | Pending | | |
| Section 40 Option 1 | Pending | | |
| Section 40 Option 2 | Pending | | |
| Section 40 Option 3 | Pending | | |
| NSF | Pending | | |
| PVD assumptions | Pending | | |
| Native Thai language and terminology | Pending | | |
| Thai disclaimers and warnings | Pending | | |

## 7. Release decision
No reviewer sign-off is implied by the preparation of this pack. Public release remains NO-GO until:
- All statutory areas have documented reviewer outcomes.
- SSO clarification is received for CARE legal commencement/transition and Section 40 Option 3.
- Native Thai review is signed.
- Physical iPhone updated-UI and physical Android acceptance are recorded.
- Excel and Apple Numbers file checks are completed.
- Final integrated CI is green on the exact release candidate.
- A separate explicit production release approval is recorded.

## 8. Reviewer contact request
The project owner should engage a qualified Thai social-security/pension specialist and a native Thai reviewer. The application team cannot certify statutory interpretation or substitute for SSO's written determination.
