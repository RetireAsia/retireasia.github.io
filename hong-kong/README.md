# RetireHK V1.5.0 development
Rules verified 2026-12-03 against MPFA:
- https://www.mpfa.org.hk/en/mpf-system/mandatory-contributions/employees
- https://www.mpfa.org.hk/en/mpf-system/mandatory-contributions/self-employed-persons
- https://www.mpfa.org.hk/en/mpf-system/voluntary-contributions-or-tax-deductible-voluntary-contributions/voluntary-contributions
Regular monthly contributions only; assumes established eligible membership and unchanged statutory thresholds. No new employee contribution holiday, casual industry schemes, tax or special exemptions modelled. Voluntary amounts assumed vested and conservatively inaccessible until age 65 for planning; actual scheme rules vary. Future sustainability engine must distinguish locked MPF from accessible assets and avoid double counting. Projection uses effective annual net return converted to monthly, end-month deposits, annual income growth. User chooses contribution years within eligible age range. Independent statutory and language review pending.

## Enhancement candidate
Optional early retirement scenario assumes approved lump-sum access at age 60 or later, only where all employment and self-employment have ceased and the member has no intention to resume either, with statutory declaration. Default remains 65. Application processing delays and other early withdrawal grounds are not modelled. Source: https://www.mpfa.org.hk/en/mpf-system/withdrawal-of-mpf/early-withdrawal (reviewed 2026-12-03). Bridge shortfall is cumulative unmet nominal spending before access, not an exact required opening capital under nonzero returns.
