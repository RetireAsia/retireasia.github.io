# RetireAsia V1.3.4 — Indonesia development candidate

This package is an internal beta candidate, not a public production release.

## Country models
- Malaysia: original illustrative EPF model retained.
- Singapore: CPF projection model retained; its own regulatory and browser acceptance gates remain separate.
- Indonesia: JHT accumulation and illustrative JP projection.

## Indonesia V1.3.4 changes
- Adds a birth-month input (1–12) for the 2026 projection start.
- Adds a separate JHT partial-claim estimator for 10% retirement preparation and 30% housing maximums, with the 120-month membership and one-claim restrictions.
- JP contributions now stop in the month the projected age reaches the statutory retirement age for that calendar year, instead of stopping for the whole calendar year based on year-start age.
- CSV includes the birth-month assumption.
- Country-specific Indonesia local-storage key and reset are retained.

## Important limitations
- The JP formula, historical wage indexation, minimum/maximum benefit growth, and JP lump-sum alternative remain planning estimates and require independent reconciliation with current BPJS regulations and a member's official contribution record.
- The 2026 JP wage ceiling uses Rp10,547,400 consistently across the modeled year, matching the current BPJS participant-information page. Future ceiling changes are user assumptions and are not presented as statutory forecasts.
- JHT return, JP accumulation return, wage growth, ceiling growth, historical wage indexation and benefit-limit growth are user assumptions, not guaranteed returns or statutory forecasts.
- The JHT partial-claim estimator models the statutory maximum and basic eligibility only; it does not verify supporting documents, housing-bank approval, tax outcomes or claim approval. It is separate from the core accumulation forecast. This does not calculate individual tax, employer-specific payroll adjustments or every special JP benefit case.
- Birth month improves timing but does not replace full date-of-birth and contribution-history verification. The projection uses a January 2026 start and monthly steps.

## Automated tests
Run from this folder:
```sh
node test.js
node bpjs.test.js
node cpf.test.js
```
All three scripts passed in the development environment on 30 November 2026, including JHT partial-claim boundary assertions. This does not constitute independent statutory certification or browser/mobile acceptance.

## Deployment
Do not overwrite a live site. Deploy this candidate to a separate beta branch/repository, then test country selection, mobile layout, local persistence, reset isolation, CSV reconciliation and offline launch before release.


V1.3.4 adds projected annual contribution-gap months and a separate retirement sustainability estimator. Contribution gaps are modelled as the first N months of each projected year without JHT/JP contributions; investment growth continues. Sustainability is illustrative and not a BPJS statutory benefit.


## V1.3.4 quality and usability work
- Adds an English / Bahasa Indonesia toggle for the Indonesia calculator labels, main section headings, action buttons and annual forecast headings.
- Improves Indonesia forecast CSV export with UTF-8 BOM, quoted cells, CRLF rows and two-decimal monetary values; adds a separate retirement-sustainability CSV export.
- Persists Indonesia core inputs, JHT partial-claim inputs and retirement-sustainability inputs under the isolated `retireasia-id-v1` key. Indonesia reset restores all these fields without touching Malaysia or Singapore keys.
- Updates the service-worker cache namespace to V1.3.4 so the revised shell and scripts can be refreshed together.
- Mobile layout continues to use responsive single-column form fields and horizontally scrollable forecast tables. A headless Chromium browser run was attempted in the development container but timed out before producing a DOM snapshot; live browser/mobile acceptance remains unverified.

## Regulatory review (30 November 2026)
- BPJS official participant information currently states JHT contributions of 2% employee + 3.7% employer and JP contributions of 1% employee + 2% employer for salaried workers.
- BPJS official JHT partial-claim guidance describes up to 10% for retirement preparation and up to 30% for housing, subject to at least 10 years of membership and a one-time partial claim. Housing claims have additional bank/document requirements.
- PP 45/2015, Articles 15 and 17–19, sets the JP retirement-age progression, 1% x contribution period / 12 x weighted average wage formula, inflation indexation, and 180-month minimum contribution condition for old-age monthly pension.
- BPJS official participant page currently displays 2026 JP minimum/maximum monthly benefit amounts of Rp411,400 / Rp4,932,300 and a JP contribution wage ceiling of Rp10,547,400. The package's March 2026 ceiling assumption of Rp11,086,300 remains unconfirmed by an official primary-source notice in this review and is explicitly provisional.
- No changes were made to the JP statutory formula or provisional ceiling pending a verified current ceiling notice and full wage-history reconciliation. Historical wage indexation still requires independent validation against actual BPS CPI series and BPJS records.

## Official references reviewed
- BPJS participant information: https://www.bpjsketenagakerjaan.go.id/penerima-upah.html
- BPJS JHT partial claim guidance: https://www.bpjsketenagakerjaan.go.id/artikel/18919/artikel-cara-klaim-dana-jht-sebagian-bpjs-ketenagakerjaan-dan-persyaratannya.bpjs
- BPJS claim procedures and documents: https://www.bpjsketenagakerjaan.go.id/cara-klaim.html
- Government Regulation PP 45/2015: https://peraturan.bpk.go.id/Download/28931/PP%20Nomor%2045%20Tahun%202015.pdf

These sources establish programme-level rules, not an individual's eligibility or benefit amount. The calculator remains illustrative and not an official BPJS quotation.

## V1.3.4 five-batch work
1. **Bahasa Indonesia UI:** adds a per-Indonesia-calculator language toggle. Calculator input labels, main headings, action buttons and annual forecast column headings are translated. Some explanatory notes and secondary claim/sustainability field captions remain English and need a native-language review.
2. **CSV:** forecast export now uses UTF-8 BOM, quoted cells, CRLF line endings and two-decimal numeric fields; a separate sustainability CSV export is available.
3. **Mobile:** responsive single-column inputs and horizontally scrollable tables are present. A Chromium headless browser attempt timed out in this container, so visual/browser acceptance has not passed.
4. **Persistence/offline:** Indonesia inputs, JHT claim inputs and sustainability inputs use the isolated `retireasia-id-v1` local-storage key; Reset restores the full Indonesia form. Service-worker cache namespace bumped to V1.3.4 and `countries.js` is now included in its offline asset list. Runtime offline acceptance still requires a real browser.
5. **Regulatory review:** BPJS official participant information confirms 2026 minimum/maximum JP monthly benefit values Rp411,400 / Rp4,932,300 and displays JP contribution wage ceiling Rp10,547,400. The model's March 2026 assumption Rp11,086,300 remains provisional and must not be represented as verified. PP 45/2015 Articles 15 and 17–19 confirm retirement age progression, formula, inflation indexation and 180-month old-age pension contribution requirement. BPJS guidance confirms JHT partial claims up to 10% for retirement preparation or 30% for housing after 10 years' membership, limited to one partial claim, with additional housing documentation.

### V1.3.4 checks
Run:
```sh
node test.js
node bpjs.test.js
node cpf.test.js
node quality.test.js
```
The quality test checks required Indonesia controls, unique HTML IDs, offline asset list, mobile CSS overflow, local-storage namespace, language toggle and CSV formatting. It is a static quality check, not browser automation.

### Regulatory references reviewed 30 November 2026
- BPJS participant information (contribution rates, 2026 JP benefit min/max and displayed wage ceiling): https://www.bpjsketenagakerjaan.go.id/penerima-upah.html
- BPJS JHT partial claim rules: https://www.bpjsketenagakerjaan.go.id/artikel/18919/artikel-cara-klaim-dana-jht-sebagian-bpjs-ketenagakerjaan-dan-persyaratannya.bpjs
- BPJS claim procedures, supporting documents and tax notes: https://www.bpjsketenagakerjaan.go.id/cara-klaim.html
- PP 45/2015 official regulation PDF: https://peraturan.bpk.go.id/Download/28931/PP%20Nomor%2045%20Tahun%202015.pdf

The wage ceiling discrepancy is deliberately left unresolved in code pending an official current-year adjustment notice. Historical wage indexation and user contribution records require individual verification. This is an illustrative planner, not an official BPJS benefit quotation.

## V1.3.4 statutory ceiling correction (30 November 2026)
- Removed the unverified Rp11,086,300 March 2026 ceiling assumption.
- Applied the currently published BPJS 2026 JP wage ceiling Rp10,547,400 consistently through the modeled 2026 months.
- Future annual ceiling growth remains an editable scenario assumption, not an announced statutory value.
- Added a regression assertion that high wages are capped at Rp10,547,400 for all 12 months of the 2026 model year.

V1.3.5 work in progress: corrected missing language toggle DOM reference; expanded Indonesian labels and explanatory notes. Dynamic estimator messages and real browser acceptance remain pending. Not deployable.

V1.3.5 WIP: shared comma formatting on monetary fields in MY/SG/ID, numeric parsing and formatting unit tests, ID forecast display grouping; browser acceptance pending.

### V1.3.5 steps 135.10–11 (development only)
Local dependency-free OOXML export writer, with numeric cells, 2-decimal monetary format, integer time fields, styled headers, frozen first row and calculated widths. Wired MY EPF, SG CPF, ID BPJS and ID sustainability Excel buttons directly to model result rows. Original CSV retained. XLSX sample ZIP CRC, XML parsing, value/style checks and existing financial regression scripts passed. Actual browser downloads and Excel application opening still need acceptance. No live deployment. Financial engines match V1.3.4 corrected archive byte-for-byte.

## V1.3.5 offline and analytics development
Scope-specific versioned cache, fresh install requests and explicit shell fallback. Umami cloud API adapter is disabled until a public website UUID is entered in analytics-config.js. No account credentials in this repository. Explicit opt-in, DNT/GPC checks, no queued offline events, allowlisted event/country/device/referral categories; no financial values or custom visitor identifiers. Provider processes network IP and user agent; counts are estimates. Configure a separate beta website, review provider retention/privacy terms, and verify actual event delivery in its private dashboard before release. Browser acceptance remains outstanding. Malaysia's automatic recalculation counts a valid committed edit as an interaction; SG/ID count user submissions, and exports count requests rather than confirmed file saves.

## V1.3.5 local regression checkpoint
All six JavaScript test scripts and syntax checks passed. The three financial engines match the corrected V1.3.4 ZIP byte-for-byte. Cleared stale sustainability export data on reset and failed recalculation. Local Chromium file navigation was blocked by administrator policy; runtime acceptance remains pending. Analytics websiteId is intentionally blank; no live tracking or dashboard is verified. This archive is a configuration candidate, not an approved public release.

## Configured beta candidate
Public Umami website ID configured. Analytics remains opt-in and beta-only. Live delivery has not been verified. No administrator credentials included.

## V1.3.5.1 production deployment candidate
Deploy to RetireAsia/retireasia.github.io main root. Analytics uses the same public website ID as beta, but reports / and permits only root and /index.html. Consent remains opt-in. Production service worker cache is scope-specific. Confirm live root analytics, calculators, expandable privacy details and offline operation after upload. Financial projections are illustrative.

## V1.3.6 production
Optional release updates via hosted Brevo double-opt-in form. No form loads until the link is clicked. No API keys or financial data shared with Brevo by the calculator. Production analytics and financial engines unchanged. User confirmed beta signup, test delivery and campaign unsubscribe. Production smoke test pending.
