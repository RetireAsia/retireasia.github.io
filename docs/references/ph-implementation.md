# Philippines — implementation evidence
V2.8 baseline 7b904ef; compiled 2026-12-26. Original source URLs and effective dates unknown. GSIS and Pag-IBIG are candidate authorities.

- ph-gsis.test.mjs (under philippines/): age 60 and 180 months eligibility tested; AMC PHP40,000 and 360 months produces pension PHP30,525. Option 1 lump sum PHP1,831,500 and monthly pension resumes after 60 months; default lump sum PHP549,450.
- philippines/ph-pagibig.test.mjs: monthly salary PHP10,000 yields employee and employer PHP200 each; same at PHP50,000. MP2 minimum monthly input PHP500 in tested scenario, five-year horizon unless renewal selected; annual payout versus compounding supported.
- philippines/ph-retirement.test.mjs: monthly drawdown, deferred pension, one-time and annual income, inflation, investment returns and surplus reinvestment. Balances floored at zero and shortfalls tracked.

These are test expectations, not verified statutory rules. SSS and healthcare scope require further source inspection. External verification pending.
