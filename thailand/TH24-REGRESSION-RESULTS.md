# TH24 local regression record — 1 December 2026

Executed against the extracted standalone archive `RetireAsia_Thailand_TH24_local_candidate.zip` in Node.js v22.16.0 and Python 3.

## Test commands and results

| Command | Result |
|---|---|
| `node engine.test.js` | 12 assertions passed |
| `node eligibility.test.js` | 8 primary + 3 additional assertions passed |
| `node statutory.test.js` | 21 + 8 + 6 + 7 assertions passed |
| `node integration.test.js` | 5 assertions passed |
| `node exports.test.js` | XLSX workbook generated; invalid table rejected |
| `python th21-22.test.py` | Passed; 113 unique IDs, no duplicates; 65 bilingual elements |
| `node --check` on all six production JS files | Passed |
| HTML asset/ID inspection | 6 script references present; no missing files; no duplicate IDs |

The statutory suite reports 42 assertions across its four groups; eligibility reports 11; engine 12; integration 5. Totals: 70 calculation and integration assertions.

## Scope of this evidence

These checks establish local deterministic logic, basic document structure, static localisation metadata and XLSX package generation. They do **not** establish:
- actual browser interaction, accessibility or mobile layout;
- browser-triggered CSV/XLSX downloads or spreadsheet application rendering;
- country-selector integration or offline service-worker operation;
- analytics event delivery;
- independent statutory certification, native Thai review or individual benefit eligibility.

The Thailand candidate remains isolated from the live MY/SG/ID calculators and is not ready for public launch.
