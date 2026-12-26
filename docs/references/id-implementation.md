# Indonesia — implementation evidence
Baseline V2.8, commit 7b904ef. Compiled 2026-12-26.
Original external source URLs not recovered. BPJS Ketenagakerjaan is a candidate authority.

Evidence: bpjs.test.js.
- JHT and JP annual contributions tested at IDR10m monthly wage: 6.84m and 3.6m respectively.
- JP ceiling parameter IDR10,547,400 identified in test comment as 2026 BPJS-published ceiling; original publication not recovered.
- JP retirement age tests: 60 in 2028, 65 in 2043. Pension threshold tested at 180 contribution months.
- JHT partial claim tests: 10% retirement preparation, 30% housing, minimum 120 months, previous claim excludes eligibility.
- Contribution gaps reduce projected contributions; sustainability offsets expenses with pension.
- 1,128 projection scenarios and boundary tests documented.
Candidate source topics: JHT/JP rates, ceiling, retirement age, partial claims, pension eligibility. Exact documents and effective dates pending. Tests establish implementation, not legal accuracy.
