RetireAsia V1.1
Deploy all files to a separate public repository with GitHub Pages main / root. Malaysia uses the original illustrative EPF model. Other countries are placeholders, not calculators. Reset clears RetireAsia-prefixed local storage only. Test country switching, reset, offline, CSV and original calculator before release.

V1.1.1: six national themes; country selection updates CSS variables and browser theme color. Other country calculators remain pending.

V1.1.2: light national flag palettes, flag-colour bands and country-specific controls. Financial model unchanged. Device visual and offline testing pending.

V1.2 beta: Singapore CPF accumulation through age 65, illustrative only. Deploy to a separate test repository, not the production root. Run node test.js and node cpf.test.js. Browser, persistence, CSV and offline acceptance tests remain pending. For age 55+ set SA to zero; below 55 set RA to zero. Fixed FRS/BHS and annual age approximations; no CPF LIFE.

V1.2.1 beta: removed global reset; country-local resets retain country selection. Browser regression required.

V1.2.2 candidate: flag cards, country-specific reset placement, currency-labelled CSV. CPF remains illustrative with annual age approximation and fixed user-supplied FRS/BHS; future rates assumed. Browser and regulatory acceptance pending.

V1.2.4: January 2026 start, age at start of year, birthday month transitions, simplified interest routing, fixed editable FRS/BHS assumptions. Browser acceptance and independent statutory reconciliation pending.

V1.2.4 production candidate: retains accepted CPF and EPF engines; production branding and separate service-worker cache. CPF Board confirms new contribution bands apply from the month after the 55th/60th birthday. Independent contribution tests use calendar-year age cohorts. Sources: https://www.cpf.gov.sg/employer/employer-obligations/how-much-cpf-contributions-to-pay and https://www.cpf.gov.sg/service/article/how-are-my-cpf-contributions-allocated-to-my-cpf-accounts . This is an illustrative accumulation planner, not official CPF entitlement or CPF LIFE calculator. Fixed FRS/BHS, future rates and monthly interest simplifications remain. Upload all files to retireasia/retireasia.github.io main root, not beta. After Pages deployment verify V1.2.4, Malaysia, Singapore, CSV, input persistence and offline operation. Revert commit if tests fail.
