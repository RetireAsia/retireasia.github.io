# TH56 — Thailand V2.0 public-release gate register
Date: 1 December 2026
Status: NO-GO for production/public release

## Verified engineering evidence
- Beta site: https://retireasia.github.io/beta/
- Beta Pages build for TH48–TH51: https://github.com/RetireAsia/beta/actions/runs/46596076099 — success.
- Integrated regression at commit `8c1725a979deeb08c7152e0ac7d7f69daa80ec01`: https://github.com/RetireAsia/retireasia.github.io/actions/runs/46605646703 — success.
- The paired run at the same commit also passed: https://github.com/RetireAsia/retireasia.github.io/actions/runs/46605638450.
- Automated browser suite exercises country routing, Thai/English controls, statutory modules, exports, responsive width and service-worker offline reload.
- Physical iPhone core acceptance was user-confirmed 9/9 on the prior beta candidate. TH48–TH51 updated UI has not yet received fresh physical iPhone visual acceptance.
- Android CI uses Pixel 7 device emulation. It is not a physical Android handset test.

## Release gates — evidence required to close
| Gate | Current state | Closure evidence |
|---|---|---|
| Beta deployment | PASS | Successful Pages build and live beta URL |
| Automated integrated regression | PASS | Green CI at current branch head |
| Physical iPhone refreshed UI | OPEN | User confirms contrast, chart labels and CSV decimals on deployed build |
| Physical Android Chrome | OPEN | Test on a real Android handset; record model/OS/browser and screenshots |
| Excel and Apple Numbers | PARTIAL | CSV/XLSX were previewed on iPhone; open workbook in Excel and Numbers and compare forecast rows/totals |
| Native Thai language review | OPEN | Named qualified Thai reviewer signs off all user-facing scheme terms, instructions and disclaimers |
| CARE legal status | OPEN | SSO/Royal Gazette evidence for final instrument, publication and commencement; until then CARE is future/draft scenario only |
| Section 40 Option 3 | OPEN | Written SSO clarification of benefit type, formula, eligibility and transition; do not estimate amount before confirmation |
| Statutory model approval | OPEN | Reviewer signs each Section 33/39/40, NSF and PVD assumption and source date |
| Production release approval | BLOCKED | All mandatory gates closed and separate explicit release approval recorded |

## Controlled operating decisions
1. Keep pull request #1 in draft; do not merge to `main`.
2. Keep beta and production repositories separate.
3. No public marketing or promise of official benefit/eligibility decisions.
4. CARE appears only as a clearly labelled future/draft scenario until final law is verified.
5. Section 40 Option 3 old-age amount remains unmodelled until SSO provides a reconciled written rule.
6. Any legal/source update must be dated, cited and reviewed before changing calculation code.

## Next actions
- User: perform refreshed iPhone visual check of disclaimer contrast, chart labels and CSV decimal precision.
- User/developer with Android device: run physical Android acceptance.
- Thai reviewer: native language and statutory terminology sign-off.
- SSO liaison: obtain written CARE and Section 40 Option 3 clarification.
- Developer: after evidence arrives, update scenario logic, tests and this gate register; rerun full CI before requesting production approval.
