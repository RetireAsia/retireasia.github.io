# Thailand V2.0 — TH33–TH40 acceptance and release matrix

Last verified: 1 December 2026 (Malaysia time)  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
Current branch head: `97004f7efb5eb745e3223a34ff1987d6d854cbd0`  
Production `main`: unchanged

This matrix distinguishes source integration, automated CI, headless-browser acceptance, and human/device/regulatory approval. A successful automated test is not represented as a real-device or legal sign-off.

## Latest integrated CI

- Push workflow **46561507657** passed all 18 substantive steps on the current branch head.
- Pull-request workflow **46561513524** was still running when this matrix was updated; do not call it passed until its final conclusion is green.
- The successful push run covers Malaysia, Singapore and Indonesia regression, analytics/formatting, parent shell, MY/SG/ID/TH routing, offline asset manifest, Thailand calculation/statutory tests, iframe security, JavaScript syntax, bilingual HTML checks, and integrated Chromium browser acceptance.
- Earlier push and PR runs **46561304245** and **46561312943** passed the same full 18-step workflow on the preceding source commit `df75c7f67e8bdf69a91a46a329f53d37bb8e4289`.

## TH33 — Secure country-shell embedding

<badge>Automated acceptance passed</badge>

- [x] Parent shell has a Thailand panel and sandboxed iframe.
- [x] Sandbox allows scripts, forms and downloads but omits `allow-same-origin`.
- [x] Parent-side loader fetches only same-origin allowlisted Thailand scripts and inlines them into iframe `srcdoc`.
- [x] Exact iframe WindowProxy is required for height and analytics messages.
- [x] Height values are finite, rounded and clamped to 1,400–10,000 px.
- [x] Analytics messages accept only fixed event names and forward only the event and fixed country code.
- [x] Isolated bridge tests and integrated Chromium browser acceptance pass.

**Remaining:** real iOS Safari and Android Chrome device verification, including keyboard/focus and VoiceOver/TalkBack behavior.

## TH34 — Offline asset completeness

<badge>Automated acceptance passed</badge>

- [x] Versioned cache namespace: `v2.0-thailand-beta-th40`.
- [x] Offline manifest test checks uniqueness and confirms every listed local asset exists.
- [x] Thailand HTML, calculation modules, UI modules, frame bridge and iframe loader are precached.
- [x] Chromium acceptance installs the service-worker cache, goes offline, reloads the app and successfully reloads the Thailand calculator.

**Remaining:** validate installation/update behavior on real iOS Safari and Android Chrome; browser-specific PWA/offline support differs.

## TH35 — Regression and browser acceptance

<badge>Automated acceptance passed</badge>

- [x] Existing Malaysia, Singapore and Indonesia calculation regressions pass.
- [x] Thailand projection/statutory smoke tests pass.
- [x] Iframe security/height/analytics bridge tests pass.
- [x] JavaScript syntax checks pass across repository scripts.
- [x] Thailand HTML/static bilingual checks pass.
- [x] Integrated Chromium test checks country switching, Thailand calculation, Section 33 output, Thai/English switching, Section 40 Option 3 caveat, NSF, PVD, drawdown, CSV/XLSX downloads, mobile-width overflow and offline reload.

**Remaining:** real-device iOS Safari and Android Chrome tests, and manually opening exported files in target spreadsheet apps.

## TH36 — Beta handoff

<badge>Development candidate prepared</badge>

- [x] Complete Thailand source and parent-shell changes are committed on the isolated integration branch.
- [x] Draft PR #1 exists and remains a draft.
- [x] Current branch CI is green on push.
- [x] Production `main` has not been modified.
- [ ] A separate hosted GitHub Pages preview has not been claimed as verified.
- [ ] Do not distribute a public beta until TH39 and real-device acceptance are signed off.

## TH37 — Persistence and analytics

<badge>Automated privacy guardrails passed</badge>

- [x] Thailand financial inputs/results are session-only; no Thailand localStorage persistence.
- [x] Opaque-origin iframe prevents access to parent-origin storage.
- [x] Child sends only allowlisted event names; no financial values or free-form metadata.
- [x] Parent accepts messages only from the exact Thailand iframe.
- [x] Parent forwards only fixed event name and `th` to the existing consent-controlled analytics API.
- [x] Analytics allowlist, opt-in, DNT, GPC and online gates have regression coverage.
- [x] Browser acceptance confirms scripts are inlined and there are no iframe script-src network requests.

**Remaining:** optional analytics receipt/dashboard verification is not a release blocker for the calculator; do not loosen consent or data-minimisation rules to obtain it.

## TH38 — Cross-country regression

<badge>Automated acceptance passed</badge>

- [x] Routing regression exercises MY → TH → SG → ID → TH → PH → VN.
- [x] Exactly one panel is visible for each selection.
- [x] Country button selected state and country preference are checked.
- [x] Existing MY/SG/ID financial-input namespaces are not overwritten by the country router.
- [x] Integrated Chromium acceptance verifies country-card navigation and Thailand mobile-width layout.

**Remaining:** visual and assistive-technology review on actual iOS/Android devices.

## TH39 — Statutory and localisation review

<badge color="warning">Source review completed; human sign-off pending</badge>

### CARE / Section 33 and 39
- [x] SSO-hosted CARE technical material and FY2026 implementation status reviewed.
- [x] CARE remains clearly identified as a draft/scenario; no claim of enacted law or guaranteed September 2027 start.
- [x] Legacy Section 33 estimate remains a legacy-rule illustration.
- [ ] Verify final ministerial regulation, Royal Gazette publication, effective date and transition text before changing statutory production logic.

### Section 39
- [x] Preliminary eligibility screen includes previous Section 33 contributions, six-month application window and disability-benefit caveat.
- [x] THB 432/month and THB 4,800 wage base are described as illustrative and must be reconfirmed against the individual's SSO record/current rules.
- [ ] SSO/legal sign-off remains pending.

### Section 40
- [x] SSO and Ministry of Labour sources reviewed.
- [x] Options 1/2/3 contributions and additional savings are shown as scenarios.
- [x] Option 2 old-age gratuity is illustrative and excludes SSO-declared annual returns.
- [x] Option 3 amount is not calculated because the Ministry of Labour's 18 Jan 2026 update describes an old-age pension while an SSO information page still describes a lump-sum benefit. The product exposes this discrepancy instead of inventing a formula.
- [ ] Obtain written SSO confirmation of Option 3 operative old-age formula and eligibility before estimating it.

### NSF
- [x] NSF annual member contribution ceiling of THB 30,000 and government matching cap of THB 1,800/year are supported by NSF official publications.
- [x] Age-band match rates and key eligibility exclusions are recorded in the source register.
- [x] NSF output remains an annualised accumulation illustration, not an official annuity quote.
- [ ] Native Thai and professional review of eligibility wording and all caveats remains pending.

### Provident Fund
- [x] PVD contribution rates remain user-entered employer-plan assumptions, not universal statutory rates.
- [ ] Native Thai review and fund-specific legal review remain pending.

**TH39 evidence required for full sign-off:** named native Thai reviewer, review date, signed terminology/UX checklist, current official-source register, SSO confirmation for unresolved Section 40 Option 3, and legal confirmation of CARE's operative regulation. Automated tests cannot supply these.

## TH40 — Release decision

<badge color="warning">NO-GO for public release</badge>

**Decision completed: retain as an internal beta candidate; do not merge to production or announce a public Thailand launch yet.**

Technical readiness evidence:
- Full Thailand source and parent-shell integration committed.
- Current branch push workflow passes all 18 substantive steps, including Chromium browser acceptance.
- MY/SG/ID regressions pass.
- Offline cache and export flows pass in headless Chromium.
- Draft PR #1 remains isolated from production.

Outstanding release gates:
1. iOS Safari and Android Chrome device acceptance.
2. Manual opening/validation of downloaded CSV/XLSX in target spreadsheet applications.
3. Native Thai reviewer sign-off.
4. SSO confirmation of Section 40 Option 3 old-age treatment.
5. Final CARE regulation and Royal Gazette/effective-date verification.
6. Final legal review of scheme wording and all public-facing statutory disclaimers.
7. Hosted preview review before any public beta invitation.

No production merge, public deployment, or public launch approval has been performed. Reassess the decision only after evidence for the outstanding gates is attached to this PR.
