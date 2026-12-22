# Malaysia EPF
Newly verified 2026-12-22; original provenance unknown; underlying effective dates not independently established.

- MY-EPF-01: KWSP [Age 55 & 60 Withdrawal](https://www.kwsp.gov.my/en/member/life-stages/age-55-60-withdrawal): pre-55 balances accessible at 55; post-55 contributions accessible at 60.
- MY-EPF-02: KWSP [Mandatory Contribution](https://www.kwsp.gov.my/en/member/savings/mandatory-contribution): monthly contributions and 75/15/10 account allocation.
- MY-EPF-03: KWSP [EPF Act 1991](https://www.kwsp.gov.my/en/others/resource-centre/references/epf-act-1991): sections 55A and 55B.
- MY-EPF-04: KWSP [Akaun Fleksibel](https://www.kwsp.gov.my/en/member/life-stages/akaun-fleksibel-withdrawal): conditional pre-55 access.

V2.8 implementation: model.js, app.js, shared/my-assets.mjs. User-entered combined contribution rate, constant annual effective return converted monthly, month-end contributions. Combined drawdown simplifies access to age 55 and does not separately lock post-55 contributions until 60; this can overstate accessible funds. EPF-only withdrawal comparisons assume full access. No statutory contribution schedule or tax calculation. Existing logic unchanged.
