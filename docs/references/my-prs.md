# Malaysia — PRS
Reviewed 2026-12-22; applicable version V2.8. Authority: Private Pension Administrator Malaysia. Newly verified supporting sources, not historical provenance. Effective dates of underlying rules not established from these pages.

| ID | Source | Application |
|---|---|---|
| MY-PRS-01 | [Retirement withdrawal](https://www.ppa.my/withdrawals/retirement) | Normal access to both subaccounts from age 55 |
| MY-PRS-02 | [PRS withdrawals](https://www.ppa.my/withdrawals) | Earlier access exceptions exist; excluded from conservative projection |
| MY-PRS-03 | [Contributions and fees](https://www.ppa.my/contributions) | Flexible contributions; provider fees vary; return assumption should be net of fees |
| MY-PRS-04 | [FAQs](https://www.ppa.my/faqs) | PPA describes relief up to RM3,000 through 2030; not a contribution ceiling |

Implementation: shared/my-prs.mjs, shared/my-assets.mjs, shared/drawdown.mjs. Annual year-end contribution timing, constant return, no early withdrawals and no tax savings reinvestment are model assumptions. Tax relief is not calculated; detailed tax eligibility and shared relief limits require separate LHDN verification.
