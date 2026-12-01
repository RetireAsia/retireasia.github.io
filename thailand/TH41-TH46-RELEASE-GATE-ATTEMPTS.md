# Thailand V2.0 — TH41–TH46 release-gate attempts

Date: 1 December 2026 (Malaysia time)  
Repository: `RetireAsia/retireasia.github.io`  
Branch: `thailand-v2-beta-integration`  
PR: #1 (draft)  
Production `main`: unchanged

This record distinguishes work performed by the engineering team from confirmation that only an external reviewer, authority, device or spreadsheet application can provide. No specialist approval or official response is implied.

## TH41 — Native Thai language review

**Status: internal bilingual QA performed; native reviewer sign-off pending.**

### Engineering QA performed
- Reviewed the Thai/English UI source in `thailand/app.js`, `thailand/index.html` and `thailand/statutory-ui.js`.
- Found action buttons and a small number of eligibility labels/options that stayed in English after switching to Thai.
- Corrected the Section 33/39/40, NSF, PVD and drawdown action labels; translated the remaining Section 33/39 and NSF Section 40 option labels.
- Corrected the retirement-pillar breakdown so “Pillar 1/2/3” and “Total” refresh into Thai when language changes.
- Updated the Section 40 Option 3 warning to cite the 2018 Royal Decree Article 20 and the 2026 Ministry announcement, instead of referring only to an older SSO web page.
- Changed the primary button green from `#059669` to `#047857`; calculated white-text contrast improves from approximately 3.77:1 to 5.48:1, meeting WCAG AA's 4.5:1 normal-text threshold.
- Added Chromium checks for translated action labels, translated projection rows, accessible control labels and button contrast.

### Human review still required
A native Thai reviewer must inspect every screen and result, including:
- Legal terms: ผู้ประกันตน, เงินสมทบ, เงินบำเหน็จชราภาพ, เงินบำนาญ, ประโยชน์ทดแทน, สิทธิประโยชน์, คุณสมบัติ and เงื่อนไขการเกิดสิทธิ.
- All eligibility warnings and the Section 40 Option 3 discrepancy explanation.
- NSF exclusions, PVD employer vesting language and the CARE draft warning.
- Thai numeric/baht formatting, punctuation, reading flow and screen-reader pronunciation.
- Whether “RE data” is explained in plain Thai rather than left as unexplained technical shorthand.
- All form labels, buttons, output messages and exported spreadsheet headings.

**Do not describe this internal review as native-speaker approval.** Reviewer name, credentials/role, date and signed comments must be added before TH41 is closed.

## TH42 — SSO confirmation of Section 40 Option 3

**Status: primary-source discrepancy identified; formal SSO response pending.**

### Primary sources reviewed
1. SSO-hosted Royal Decree B.E. 2561 (2018), Articles 19 and 20: https://www.sso.go.th/wpr/download/download_by_pool_file/9995
2. Royal Gazette, Royal Decree (No. 5) B.E. 2568 (2025), published 31 December 2025 and effective the following day: https://ratchakitcha.soc.go.th/documents/95473.pdf
3. Ministry of Labour announcement, 18 January 2026: https://www.mol.go.th/en/news/over-500000-section-40-insured-persons-rejoice-following-labour-ministers-drive-to-enhance-social-security-benefits-aligned-with-current-economic-conditions-outpatient-medical-compensation-increased-from-50-to-200-baht-visit-maximum-income-compensation-for-disability-cases-raised-from-1000-to-3000-baht

### Conflict to resolve
- Article 20 of the 2018 decree describes Option 3 old-age benefit as a one-time gratuity: THB 150 per contribution month plus annual returns announced by SSO; additional voluntary savings up to THB 1,000/month; an additional THB 10,000 after at least 180 contribution months.
- The Ministry's 18 January 2026 announcement describes Option 3 as an old-age pension.
- The 2025 Royal Decree No. 5 amends Articles 12, 13, 15, 16, 18 and 21 of the 2018 decree in the text reviewed; it does not amend Article 20.

The calculator therefore does not calculate an Option 3 benefit until SSO confirms the operative legal treatment and formula. This is safer than silently choosing the news summary or an older formula.

### Official inquiry draft — not sent
**To:** info@sso1506.com  
**Cc:** saraban@sso.go.th  
**Subject:** ขอให้ยืนยันหลักเกณฑ์สิทธิประโยชน์กรณีชราภาพผู้ประกันตนมาตรา 40 ทางเลือก 3 ตามกฎหมายที่ใช้บังคับ

เรียน สำนักงานประกันสังคม

RetireAsia กำลังจัดทำเครื่องมือให้ข้อมูลเพื่อการวางแผนเกษียณสำหรับประชาชน และขอความอนุเคราะห์ยืนยันหลักเกณฑ์สิทธิประโยชน์กรณีชราภาพของผู้ประกันตนตามมาตรา 40 โดยเฉพาะทางเลือกที่ 3

จากเอกสารที่ตรวจสอบพบว่า มาตรา 20 แห่งพระราชกฤษฎีกา พ.ศ. 2561 ระบุการจ่ายเงินบำเหน็จชราภาพสำหรับทางเลือกที่ 3 โดยคำนวณจากเงินสมทบเดือนละ 150 บาทคูณจำนวนเดือนที่ส่งเงินสมทบ พร้อมผลประโยชน์ตอบแทนรายปีที่สำนักงานประกาศ และมีเงินเพิ่ม 10,000 บาทเมื่อส่งเงินสมทบครบ 180 เดือนขึ้นไป

อย่างไรก็ดี ข่าวประชาสัมพันธ์ของกระทรวงแรงงานลงวันที่ 18 มกราคม 2569 ระบุว่าทางเลือกที่ 3 มีสิทธิได้รับบำนาญชราภาพ จึงใคร่ขอความกรุณายืนยันประเด็นต่อไปนี้

1. ปัจจุบันทางเลือกที่ 3 เป็นเงินบำเหน็จชราภาพหรือบำนาญรายเดือน
2. หากมีการเปลี่ยนจากบำเหน็จเป็นบำนาญ ขอเลขที่กฎหมาย/ประกาศ ฉบับเต็ม วันที่ประกาศในราชกิจจานุเบกษา และวันที่มีผลใช้บังคับ
3. ขอสูตรคำนวณ อัตราเงินสมทบที่นำมาคำนวณ เงื่อนไขจำนวนเดือน อายุเริ่มรับสิทธิ และเงื่อนไขการสิ้นสุดสถานะผู้ประกันตน
4. เงินออมเพิ่มเติมไม่เกิน 1,000 บาทต่อเดือนและผลประโยชน์ตอบแทนรายปีถูกนำมาคำนวณอย่างไร
5. ผู้ที่ส่งเงินสมทบก่อนวันที่กฎเกณฑ์ใหม่มีผลใช้บังคับอยู่ภายใต้หลักเกณฑ์ใด และมีบทเฉพาะกาลหรือไม่
6. ทางเลือกที่ 2 ยังคงคำนวณเป็นบำเหน็จตามมาตรา 19 หรือมีการเปลี่ยนแปลงด้วยหรือไม่

RetireAsia จะใช้คำตอบจากสำนักงานประกันสังคมเป็นหลักในการปรับปรุงคำอธิบายและแบบจำลอง เพื่อหลีกเลี่ยงการให้ข้อมูลที่คลาดเคลื่อนแก่ประชาชน

ขอขอบพระคุณสำหรับความอนุเคราะห์

RetireAsia Product Team

**Send status:** Not sent. Gmail connection is not active in this workspace. The draft is prepared for review and dispatch through an authenticated mailbox.

## TH43 — CARE regulation / Royal Gazette verification

**Status: government draft status confirmed; final publication not located in the official-source searches performed.**

### Evidence
- Royal Thai Government announcement dated 14 July 2026 says Cabinet approved the *principle* of a draft ministerial regulation for the CARE old-age pension formula.
- The announcement says the regulation is to take effect 180 days after publication in the Royal Gazette.
- SSO-hosted CARE TOR and appendix remain draft technical materials in the source register.
- Searches of the Royal Gazette and SSO official sources for the final CARE ministerial regulation did not locate a final published instrument as at this check. This is a search result, not proof that no later instrument exists.

### Official inquiry draft — not sent
**To:** info@sso1506.com  
**Cc:** servicemol@mol.mail.go.th  
**Subject:** ขอทราบสถานะกฎกระทรวงสูตร CARE และวันที่มีผลบังคับใช้

เรียน สำนักงานประกันสังคม / กระทรวงแรงงาน

ตามข่าวรัฐบาลลงวันที่ 14 กรกฎาคม 2569 เรื่องการเห็นชอบในหลักการร่างกฎกระทรวงสูตร CARE สำหรับคำนวณบำนาญชราภาพ และระบุว่าจะมีผลใช้บังคับเมื่อพ้น 180 วันนับแต่วันประกาศในราชกิจจานุเบกษา

ขอความกรุณายืนยันว่า ณ ปัจจุบันร่างกฎกระทรวงดังกล่าวได้ประกาศในราชกิจจานุเบกษาแล้วหรือไม่ หากประกาศแล้ว ขอเลขเล่ม ตอน วันที่ประกาศ เลขหน้าหรือ URL ของเอกสารฉบับเต็ม และวันที่มีผลใช้บังคับ

นอกจากนี้ ขอความกรุณายืนยัน:
1. สูตร CARE ฉบับที่มีผลใช้บังคับและวิธีคำนวณค่าจ้างอ้างอิง/การปรับมูลค่าเงิน
2. หลักเกณฑ์การนับช่วงมาตรา 33 และมาตรา 39
3. บทเฉพาะกาลและมาตรการคุ้มครองผู้ที่จะเกิดสิทธิในช่วง 5 ปีแรก
4. วิธีเปรียบเทียบสูตรเดิมกับ CARE และกรณีที่ต้องจ่ายส่วนต่าง
5. วันที่สำนักงานประกันสังคมจะเริ่มใช้สูตรดังกล่าวกับการคำนวณสิทธิจริง

เครื่องมือ RetireAsia จะคง CARE เป็นแบบจำลองร่างจนกว่าจะตรวจสอบเอกสารกฎหมายฉบับสมบูรณ์และวันมีผลใช้บังคับได้

ขอขอบพระคุณสำหรับความอนุเคราะห์

RetireAsia Product Team

**Send status:** Not sent. Written government confirmation remains required.

## TH44 — Real-device acceptance

**Status: CI Chromium acceptance passed; physical-device acceptance not performed.**

The GitHub workflow runs headless Chromium on Linux. It cannot certify Safari on iOS or Chrome on Android. The iPhone available to the project still needs a real Safari session. No Android handset has been confirmed for this test.

### Device test checklist
For each device, record model, OS version, browser version, date, tester and screenshots.

- [ ] Open approved preview URL over HTTPS.
- [ ] Select Thailand from the country selector; confirm only one panel appears.
- [ ] Calculate a three-pillar projection; verify totals and real-value output.
- [ ] Switch English → Thai → English; verify existing results, buttons, labels and table headings refresh.
- [ ] Test Section 33, Section 39, Section 40 Options 1/2/3, NSF, PVD and drawdown outputs.
- [ ] Confirm Option 3 displays the legal discrepancy and does not invent an amount.
- [ ] Test empty, zero, negative, decimal and boundary inputs; confirm readable validation.
- [ ] Navigate using keyboard/external keyboard; confirm focus is visible and logical.
- [ ] Test VoiceOver (iOS) / TalkBack (Android) labels and output announcements.
- [ ] Download CSV and XLSX; confirm each file is present and opens.
- [ ] Install/add to home screen if supported; reload while offline; verify cached app and calculator load.
- [ ] Reconnect; test update/reload and confirm no stale cache or duplicate panel.
- [ ] Check 320px, 375px, 390px, 430px and tablet widths; no clipped controls or horizontal page overflow.
- [ ] Check privacy: Thailand financial inputs are not persisted after closing/reopening the session; analytics contains no financial values.

Do not mark this gate passed from screenshots of the desktop emulator or headless CI.

## TH45 — CSV/XLSX manual validation

**Status: browser download and source-level package checks added; Excel/Numbers manual opening pending.**

- The integrated browser test already downloads non-empty CSV and XLSX files.
- The XLSX writer creates an Open XML workbook with a Forecast sheet, worksheet XML, styles, frozen header row, column widths and auto-filter.
- A browser test now checks the XLSX ZIP local entries, central-directory count, required XML parts, Forecast sheet declaration and worksheet row/filter markup.
- The browser test copies the generated XLSX to a temporary CI path, then a separate Python validation step uses OpenPyXL to open it and verify the Forecast sheet, six headers, numeric cells, row count, frozen header and auto-filter.
- This is independent parser validation, not proof that Microsoft Excel or Apple Numbers opens and renders the file correctly.

### Manual spreadsheet checks
- [ ] Open CSV in Excel and Numbers; confirm UTF-8 text, column separation, numeric values and no formula/date coercion.
- [ ] Open XLSX in Excel and Numbers; confirm no repair warning.
- [ ] Confirm the Forecast sheet name, headers, row count, Thai/English labels and number formatting.
- [ ] Check that Age is integer-formatted and monetary values are numeric cells.
- [ ] Confirm frozen header row, auto-filter and column widths.
- [ ] Compare several exported rows and the final balance against the on-screen forecast.
- [ ] Save/reopen the workbook; confirm values remain intact.

No actual Excel or Numbers application session has been performed by this workflow.

## TH46 — Approved hosted preview

**Status: isolated preview artifact workflow prepared; live preview URL not verified.**

- Repository metadata reports GitHub Pages support, but the Pages configuration/deployment endpoint could not be inspected through the available GitHub connection.
- The current Thailand CI workflow has no GitHub Pages deployment job.
- The candidate branch must not be deployed to the production Pages target because that could replace the live site.
- A new workflow step packages the isolated candidate into a `thailand-v2-beta-preview` Actions artifact for 14 days after all tests pass. It does not publish a public URL and does not alter Pages.
- The public URLs `https://retireasia.github.io/` and `https://retireasia.github.io/retireasia.github.io/` could not be verified as serving this candidate. Do not distribute either as the Thailand preview URL.

### Required next step
An authorised repository administrator must confirm the GitHub Pages source, custom domain and deployment target, then provision a separate non-production preview site or path that cannot overwrite production. Once that URL exists, attach it to PR #1 and run TH44 on real devices.

## Current gate summary

| Gate | Outcome |
|---|---|
| TH41 Native Thai | Internal QA and fixes; native sign-off pending |
| TH42 Section 40 Option 3 | Primary-law conflict documented; SSO reply pending |
| TH43 CARE | Draft status confirmed; Gazette/legal confirmation pending |
| TH44 iOS/Android | Test plan prepared; physical device sessions pending |
| TH45 CSV/XLSX | ZIP/XML structure test added; Excel/Numbers opening pending |
| TH46 Preview URL | Isolated artifact prepared; hosted non-production URL pending |

**Release decision remains NO-GO for public launch.** Do not merge PR #1 or change production `main` until the external acceptance evidence is attached and reviewed.
