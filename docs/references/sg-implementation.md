# Singapore — implementation evidence
Baseline V2.8, commit 7b904ef. Compiled 2026-12-26.
Original external source URLs and effective dates not recovered; CPF Board is a candidate authority, not confirmed provenance.

## Recovered methodology
Evidence: cpf.test.js.
- Contribution test: age 30, monthly wage SGD10,000, 2026: total SGD2,960, OA 1,840.23, SA 479.82, MA 639.95.
- Age 56, wage SGD5,000: 2026 total 1,700; 2027 total 1,775. Age 61 in 2027: 1,300.
- Account routing at 55 closes SA in tested scenarios; RA funding uses FRS parameter, MA routing uses BHS parameter.
- Birthday month affects annual contributions. Tests reconcile account balances, contributions and interest across 588 birthday/cohort projections.
- These are implemented test expectations, not independently verified statutory rules.
Candidate source topics: CPF contribution tables, allocation rates, interest, retirement sums, healthcare sum, CPF LIFE. Exact documents, URLs and dates pending.
