# Thailand V2.0 — TH33–TH36 remote integration status

Date: 1 December 2026
Repository: `RetireAsia/retireasia.github.io`
Branch: `thailand-v2-beta-integration`
Integrated branch head: `7feecc2cb72883058c22741f63f19d554df991fd`
Production `main`: unchanged

## Remote integration now committed

- Thailand three-pillar projection engine, preliminary eligibility screen and statutory scenario engine are present under `thailand/`.
- Thailand UI, export module and standalone HTML page are present.
- Parent application has a dedicated Thailand iframe panel and loads the parent frame-height bridge before the country router.
- Iframe sandbox is `allow-scripts allow-downloads allow-forms`; `allow-same-origin` is intentionally absent.
- Country router activates Thailand and hides the pending panel when `th` is selected.
- Service worker cache namespace is `v2.0-thailand-beta-th33` and includes all nine Thailand page/module/bridge assets.
- Parent quality test verifies the sandbox, script ordering and offline manifest.
- Statutory labels include English/Thai pairs; the current compact integrated interface has 32 bilingual statutory elements. This is not the earlier 65-element standalone UI, so the earlier local count must not be attributed to the current branch.

## CI evidence

The integrated workflow completed successfully in both trigger paths on the same branch head:

- Push: run **46557335121** — success.
- Pull request: run **46557343152** — success.

Passing jobs include:
- Malaysia regression
- Singapore CPF and sustainability regression
- Indonesia BPJS regression
- Analytics and number-format regression
- Four-country parent-shell quality checks
- Thailand projection/statutory smoke suite (20 assertions)
- Thailand parent iframe security suite (15 assertions)
- JavaScript syntax checks across the repository
- Thailand HTML, Section 40 and bilingual static checks

The first integrated workflow attempts exposed a wrong projection expectation and a missing BeautifulSoup dependency. Both were corrected; the successful runs above include the corrected tests and dependency installation.

## TH33–TH36 status

| Workstream | Current status |
|---|---|
| TH33 secure shell integration | Integrated; isolated bridge and shell checks pass |
| TH34 offline manifest | All listed assets exist in branch; browser offline install/reload still unverified |
| TH35 regression | CI green; actual browser and four-country interactive acceptance still pending |
| TH36 beta handoff | Remote branch candidate prepared; preview and device acceptance pending |

## Remaining release gates

1. Open the GitHub Pages preview and test MY → SG → ID → TH → MY.
2. Test the Thailand iframe resizing and all forms on desktop and mobile browsers.
3. Install the PWA, disconnect network, reload and verify offline assets in a real browser.
4. Test CSV and XLSX downloads in the browser and open the workbook in spreadsheet software.
5. Complete iOS Safari and Android Chrome acceptance.
6. Complete native Thai language review and dated official-source/legal review of SSO, NSF, CARE and provident-fund assumptions.

No deployment to `main`, production release or public beta announcement has been made. Keep PR #1 as a draft until these gates are passed.
