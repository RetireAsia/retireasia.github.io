# Thailand V2.0 — TH29–TH32 integration candidate

Date: 1 December 2026
Branch: `thailand-v2-beta-integration`

## What is prepared

A local integration package isolates the Thailand calculator under `thailand/` and proposes embedding it in the existing country shell via a sandboxed iframe. This prevents the standalone Thailand prototype's CSS and JavaScript globals from colliding with the Malaysia, Singapore and Indonesia calculators.

Included in the local package:
- Full Thailand standalone prototype and six script assets.
- `countries.js` router patch to show/hide `#thCalculator` for `value="th"`.
- `sw.js` cache-version bump and pre-cache list for the Thailand page and six script assets.
- `TH29_INDEX_INSERT.html` iframe insertion snippet.
- Integration instructions and statutory/release caveats.

## Local verification

- 12 wealth-engine assertions passed.
- 11 eligibility assertions passed (8 primary + 3 additional safeguards).
- 42 statutory/CARE assertions passed across four groups.
- 5 integration assertions passed.
- 10 NSF boundary assertions passed.
- XLSX generation and invalid-input rejection tests passed.
- `node --check` passed for all six Thailand scripts and the router/service-worker patches.
- Static checks confirmed the Thailand route, sandboxed iframe, all six pre-cached scripts, all standalone HTML script references and ZIP integrity.

## Explicit limitations

This is an integration candidate, not a deployed integration. The remote parent `index.html` has not been patched with the iframe snippet, and the remote `countries.js` and `sw.js` have not been replaced. The full Thailand source files are packaged locally but have not yet been committed to this branch. Therefore TH30 is prepared locally but not remotely applied.

TH31 browser/device acceptance remains pending: no confirmed current iOS Safari or Android Chrome run, no verified real browser downloads, no offline reload acceptance, and no integrated four-country interaction test. The standalone prototype currently keeps inputs in the page session only; it has no local-storage persistence or analytics delivery. The fixed initial iframe height needs real-device review.

CARE remains a draft technical-specification scenario and is not confirmed law. Section 39/40, NSF and PVD screens are illustrative and do not constitute official eligibility decisions or benefit quotations. Native Thai and statutory review remain required.

## Release decision

Do not merge or deploy as public Thailand V2.0. The existing production branch and MY/SG/ID calculators remain unchanged. Next engineering step: commit the actual Thailand source files to this branch, apply the parent HTML/router/service-worker changes, then execute browser/device and four-country acceptance before considering a beta release.
