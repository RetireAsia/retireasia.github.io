# RetireAsia Thailand V2.0 — Integration workstream

Branch: thailand-v2-integration
Base: main (RetireAsia V1.3.7 production candidate)
Production branch is unchanged.

## TH17 — localization
Completed in local preview package:
- Thai translations for 61 static statutory labels, headings, buttons, options and disclosures.
- Dynamic statutory result and eligibility message translations.
- Fixed NSF eligibility wiring so the visible "other specified public pension scheme" checkbox is passed into the eligibility screen.
- Local checks: 12 wealth assertions, 11 eligibility assertions, 42 statutory/CARE assertions, 5 integration assertions, plus localization and JavaScript syntax checks passed.
- Native Thai legal review and browser/mobile acceptance remain outstanding.

## TH18 — country selector integration audit
Findings from the V1.3.7 main branch:
- The country selector already lists Thailand (THB).
- Analytics already allows country code "th".
- The country-selection controller currently treats only Malaysia, Singapore and Indonesia as available; Thailand is still routed to the generic "Coming soon" panel.
- The service worker currently caches only the MY/SG/ID app assets.
- Integration must add a Thailand panel/route and cache the Thailand assets without changing the MY/SG/ID calculation modules or local-storage keys.

## Next gates
1. Add the Thailand calculator panel to the selector on this branch only.
2. Add Thailand runtime assets and update the service-worker cache namespace.
3. Add selector/analytics/cache regression checks.
4. Run existing MY/SG/ID tests unchanged and verify their source files are byte-for-byte unchanged.
5. Do not merge to main or deploy until browser, mobile, offline and statutory acceptance are complete.

## Important limitations
CARE remains a draft technical-specification scenario and requires official monthly Reference Earnings, System FAE and Max CARE parameters, plus final Gazette/legal confirmation. TH17 Thai text requires native specialist review. No user data or personal financial values are transmitted by the Thailand preview.
