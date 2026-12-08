# RetireAsia V2.3.0 — Release closure

Date: 8 December 2026 (Malaysia time). Status: stable production baseline; C6–C11 closed.

## Release history
- V2.2.1: consent-preserving market analytics; prior production baseline.
- V2.3.0: optional healthcare, insurance and long-term care planning across Malaysia, Singapore, Indonesia, Thailand, Philippines, Vietnam, Hong Kong, Taiwan, South Korea and Japan; age-based costs and benefits, comparison graphs and exports; preserved base calculations when disabled. Beige market-card backgrounds and subtle flag outlines; offline cache refreshed.

## Evidence and traceability
- C6.1–C6.3: Thailand iframe healthcare allowlist correction, commit eb080523.
- C6.4–C6.5: Malaysia healthcare graph correction, commit 081f5cb0.
- C7: final candidate 414e26601bd5193e964a236b6c8405e53409bf02; ten-market [regression](https://github.com/RetireAsia/retireasia.github.io/actions/runs/48012894827) and Thailand [integrated regression](https://github.com/RetireAsia/retireasia.github.io/actions/runs/48012894807), both PASS.
- C8: owner confirmed all nine regional physical iPhone acceptance checks passed on 8 December; [record in PR #8](https://github.com/RetireAsia/retireasia.github.io/pull/8#issuecomment-7509885849). Isolated beta commit 89747aa9, final flag styling beta a1e74fd0; [beta deployment](https://github.com/RetireAsia/beta/actions/runs/48012896789) PASS.
- C9: owner approved production; [PR #8](https://github.com/RetireAsia/retireasia.github.io/pull/8) merged. Production commit 60f8e5f094675b674dac97cc4e2659518694e58e; source tree e7daeee87ccf18742818ec4740d45ed66ea423d4 identical to tested candidate. [Production deployment](https://github.com/RetireAsia/retireasia.github.io/actions/runs/48013285010) PASS.
- C10: owner explicitly confirmed all seven live production acceptance checks passed on 8 December: version displayed, ten market flags navigate, healthcare calculations and comparison graphs, analytics consent toggle, Excel/CSV exports, offline calculation, and layout/scrolling. This is owner-reported device evidence, not an independently executed browser test.
- C11: this record consolidates release history, evidence, baseline and rollback references.

Original numbering recovered as C6–C11; only C6.1–C6.5 were defined in recovered history. No invented C6.6–C6.10 requirements.

## Stable baseline and rollback
- Production: https://retireasia.github.io/
- Stable baseline: 60f8e5f094675b674dac97cc4e2659518694e58e.
- Verified rollback branch: rollback-pre-v230, commit ae71653d6ecfe6f98f15d5be25be561afe1dabc6.
- Beta remains isolated, analytics disabled and separate test storage.
- Production analytics configuration retained; no claim of independently verified analytics event delivery.
- Documentation-only branch preserves the live production tree without triggering deployment.
- No additional expenditure or Codex Local/Cloud session used for release closure.

Future changes should branch from the stable production baseline, preserve existing functionality and require explicit approval before production deployment.
