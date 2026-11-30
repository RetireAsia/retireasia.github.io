# Thailand V2.0 — TH24 candidate status

**Status: standalone local candidate validated; not integrated or deployed.**

## Candidate package

The local source archive `RetireAsia_Thailand_TH24_local_candidate.zip` contains the standalone Thailand prototype:
- `index.html`
- `engine.js`, `eligibility.js`, `statutory.js`
- `app.js`, `statutory-ui.js`
- `excel-export.js`
- Node and Python regression tests
- TH11–TH24 implementation notes and acceptance matrices

## Reproducible local checks

From the extracted `thailand-v2-preview/` directory:

```sh
node engine.test.js
node eligibility.test.js
node statutory.test.js
node integration.test.js
node exports.test.js
python th21-22.test.py
```

On 1 December 2026, these checks passed in the available local runtime. JavaScript syntax checks passed for all six production scripts. The HTML parser found 113 unique IDs and no duplicates; all six referenced script files exist.

## Scope and limitations

- This is a standalone Thailand calculator, not yet connected to the RetireAsia country selector.
- It does not alter Malaysia, Singapore or Indonesia.
- It does not yet have an offline service worker or production analytics integration.
- CSV/XLSX generation is locally tested; real browser download and Excel/Numbers acceptance remain open.
- CARE remains a draft technical-specification scenario; its proposed commencement date is not confirmed law.
- Section 39/40 and NSF screening are preliminary, not official eligibility decisions.
- Native Thai-language review and final statutory verification remain required.

## Integration gates

1. Add the candidate source files under an isolated `thailand/` directory in a review branch.
2. Route the Thailand country selector to the standalone calculator without changing existing country calculators.
3. Add Thailand assets to a versioned service-worker cache with safe install/upgrade behavior.
4. Verify analytics only through the existing consent-controlled parent API; never send financial inputs.
5. Run country-switching, storage-isolation, export, offline and MY/SG/ID regression tests.
6. Complete real-device browser acceptance and regulatory/native-language review.

**Do not merge into the production branch or label as public-launch ready until all gates pass.**


## TH25 additional validation — 1 December 2026

- Added and executed a targeted local NSF regression suite with 10 assertions: age-band boundaries (30/31 and 50/51), annual matching cap of THB 1,800, THB 50 minimum member deposit and age-60 final contribution boundary.
- All 10 assertions passed against the standalone candidate's `statutory.js`.
- Current NSF 2025 financial-statement disclosure records the post-2023 ministerial rule: annual government match capped at THB 1,800 across the age bands, with annual member deposits up to THB 30,000. Older annual reports showing THB 600/960/1,200 are historical limits and should not be used as current assumptions.
- References: https://www.nsf.or.th/sites/default/files/NSFAnnualReport2567.pdf and https://www.nsf.or.th/file/8901/download?token=o8gnRyjr
- This test remains in the local candidate package until the source modules are imported into this branch; it is not a runnable test from this documentation-only branch yet.
