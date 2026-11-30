# Thailand V2.0 — TH33–TH40 acceptance and handoff matrix

Date: 1 December 2026  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
Production `main`: unchanged

This matrix separates completed local evidence from remote integration and device acceptance. A documented task is not treated as passed unless its acceptance evidence exists.

## Latest verified CI evidence

- The parent-frame bridge was hardened to validate installation inputs, require a removable event listener, safely ignore absent events/data, reject non-finite heights, and enforce the 1,400–10,000 px bounds.
- The expanded test suite now reports **15 assertions passed**.
- Push-triggered run **46479452218** passed on commit `6b9fb50ca9c718ed9d7644b431acdff7b701730d`.
- Pull-request-triggered run **46479460124** passed on the same commit.
- Both runs passed checkout, Node.js setup, all 15 bridge assertions and JavaScript syntax validation.
- These CI runs validate only the isolated bridge helper; they do not validate Thailand calculator integration or device/offline behavior.

## TH33 — Secure country-shell embedding

**Status: helper and isolated CI passed; full shell integration pending.**

- [x] Standalone frame-height bridge exists at `thailand/frame-height.js`.
- [x] Parent bridge exists at `thailand/parent-frame-bridge.js`.
- [x] Installation validates iframe, styled target and add/remove event listener functions.
- [x] Unrelated windows, malformed messages, absent/non-numeric/non-finite heights are rejected.
- [x] Height rounding and 1,400–10,000 px clamping are covered by 15 passing assertions.
- [x] Push and PR GitHub Actions checks pass.
- [ ] Add the Thailand iframe to the parent `index.html` on this branch.
- [ ] Wire the parent bridge to the actual iframe and container.
- [ ] Do not use `allow-same-origin` in the Thailand iframe sandbox.
- [ ] Test the integrated parent page with the real Thailand frame.

**Pass evidence:** CI proves the isolated helper; integrated source diff and browser tests are still required.

## TH34 — Offline asset completeness

**Status: asset list prepared; deployable integration and browser cache test pending.**

- [x] Candidate report identifies the Thailand HTML/scripts and bridge asset.
- [ ] Commit every Thailand source asset before referencing it from the parent or service worker.
- [ ] Bump the cache namespace; do not overwrite an existing production cache name.
- [ ] Pre-cache only paths that exist in the branch.
- [ ] Verify install, activation, old-cache cleanup, online refresh and offline reload.
- [ ] Verify a missing asset fails visibly without silently claiming offline readiness.

**Pass evidence:** repository tree matches the precache manifest; automated manifest check; browser offline test.

## TH35 — Regression

**Status: deterministic candidate tests reported passed; integrated browser regression pending.**

- [x] Prior local candidate evidence: engine 12, eligibility 11, statutory 42, integration 5 and NSF 10 assertions (80 total).
- [x] Prior local candidate evidence: XLSX generation and invalid-table rejection.
- [x] Prior static checks: 113 unique IDs, 65 bilingual elements, JavaScript syntax checks.
- [x] Isolated parent-frame bridge CI: 15 assertions and syntax check passed in push and PR runs.
- [ ] Re-run full Thailand tests against source committed on this branch, not an unavailable local archive.
- [ ] Verify country switching and exclusive panel visibility.
- [ ] Verify storage-key isolation for MY, SG, ID and TH.
- [ ] Verify CSV and XLSX downloads in actual browsers and open the files in spreadsheet software.
- [ ] Verify keyboard/focus behavior and mobile layout.

**Pass evidence:** reproducible CI logs tied to the integrated branch commit and browser/device results.

## TH36 — Beta handoff

**Status: developer-review documentation only; integrated beta handoff blocked.**

- [x] Draft PR #1 exists and is explicitly marked draft.
- [x] Production `main` has not been changed.
- [x] Isolated bridge CI workflow committed; push and PR runs pass.
- [ ] Commit the complete Thailand source package and parent-shell patch as one coherent change.
- [ ] Attach reproducible test commands and output.
- [ ] Publish a preview URL and verify it does not affect production.
- [ ] Complete browser/device and statutory/language review gates before beta distribution.

## TH37 — Persistence and analytics

**Status: guardrails defined; no feature change authorised or required yet.**

- [x] Preserve session-only input behavior unless a separate persistence decision is made.
- [x] No analytics request from the standalone Thailand prototype is documented.
- [ ] Confirm that no financial input, salary, balance, holding or projection enters analytics payloads.
- [ ] If anonymous analytics is enabled, call only the existing parent consent-controlled API.
- [ ] Test that analytics is absent when consent is absent/withdrawn.
- [ ] Test country selection and non-sensitive event metadata without financial values.

**Pass evidence:** payload inspection and consent-on/off tests. Do not add localStorage persistence or tracking implicitly.

## TH38 — Cross-country regression

**Status: test sequence specified; live integrated interaction pending.**

Run this sequence on the integrated preview: **MY → TH → SG → ID → TH**.

- [ ] At every step, exactly one calculator panel is visible.
- [ ] Each country retains its own currency, labels, calculations and reset behavior.
- [ ] Returning to a country does not expose another country's inputs or results.
- [ ] No cross-country storage-key collision or stale service-worker asset.
- [ ] Existing MY/SG/ID calculation suites remain green.

**Pass evidence:** automated route/panel tests plus a recorded browser run on desktop and mobile.

## TH39 — Statutory and localisation gates

**Status: outstanding external review; not a software-only pass.**

- [ ] Native Thai reviewer signs off scheme names, labels, explanations, validation messages and eligibility caveats.
- [ ] Recheck current SSO/NSF/SEC rules and effective dates against official sources immediately before release.
- [ ] CARE remains labelled as a draft scenario until final regulation and Gazette publication are verified.
- [ ] Section 39/40, NSF and PVD remain illustrative scenarios, not official eligibility decisions or benefit quotations.
- [ ] NSF limits/matching assumptions must be reconciled with current official guidance; do not use disputed values.
- [ ] Record reviewer, source publication date, decision and unresolved questions.

**Pass evidence:** signed review record and dated official-source register. Do not imply legal or statutory certification.

## TH40 — Release decision

**Decision: internal developer candidate only; not public-launch ready.**

Release is blocked until all of the following are complete:
1. Full Thailand source package and parent-shell changes are committed to this branch.
2. GitHub Pages preview is verified.
3. Integrated CI and MY/SG/ID regression pass.
4. iOS Safari and Android Chrome acceptance pass.
5. CSV/XLSX browser downloads and offline reload pass.
6. Native Thai and current statutory review gates pass.

Never merge to `main`, publish a public Thailand launch, or describe the calculator as an official benefit estimator while these gates remain open.

## Immediate dependency

The remote branch contains the readiness reports and bridge helpers, but not the complete Thailand calculator source or parent-shell insertion. The validated candidate archive must be located and transferred intact before statutory calculator integration proceeds. Do not reconstruct or substitute the missing statutory source from assumptions.
