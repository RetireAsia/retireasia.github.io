'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const http=require('node:http');
const path=require('node:path');
const {chromium,devices}=require('playwright');
const root=__dirname;
const mime={'.html':'text/html','.js':'text/javascript','.mjs':'text/javascript','.css':'text/css','.json':'application/json','.webmanifest':'application/manifest+json','.png':'image/png','.svg':'image/svg+xml'};
function inspectStoredXlsx(file){
 const b=fs.readFileSync(file),entries={};let off=0,count=0;
 while(off+30<=b.length&&b.readUInt32LE(off)===0x04034b50){
  const method=b.readUInt16LE(off+8),compressed=b.readUInt32LE(off+18),uncompressed=b.readUInt32LE(off+22),nameLen=b.readUInt16LE(off+26),extraLen=b.readUInt16LE(off+28);
  assert.equal(method,0,'XLSX XML parts use ZIP store method');
  assert.equal(compressed,uncompressed,'XLSX stored part sizes match');
  const name=b.subarray(off+30,off+30+nameLen).toString('utf8'),start=off+30+nameLen+extraLen,end=start+compressed;
  assert.ok(end<=b.length,'XLSX local entry remains inside archive');
  entries[name]=b.subarray(start,end).toString('utf8');off=end;count++;
 }
 assert.ok(count>=5,'XLSX has expected package entries');
 assert.equal(b.readUInt32LE(off),0x02014b50,'XLSX central directory follows local entries');
 const eocd=b.lastIndexOf(Buffer.from([0x50,0x4b,0x05,0x06]));
 assert.ok(eocd>=0,'XLSX has end-of-central-directory record');
 assert.equal(b.readUInt16LE(eocd+10),count,'XLSX central directory entry count matches');
 for(const name of ['[Content_Types].xml','xl/workbook.xml','xl/worksheets/sheet1.xml','xl/styles.xml'])assert.ok(entries[name],`XLSX includes ${name}`);
 assert.match(entries['xl/workbook.xml'],/<sheet name="Forecast"/,'XLSX workbook declares Forecast sheet');
 assert.match(entries['xl/worksheets/sheet1.xml'],/<sheetData>/,'XLSX worksheet contains rows');
 assert.match(entries['xl/worksheets/sheet1.xml'],/<autoFilter/,'XLSX worksheet includes filter range');
 return {entryCount:count,bytes:b.length};
}

async function main(){
 const server=http.createServer((req,res)=>{
  try{
   const url=new URL(req.url,'http://127.0.0.1:4173');
   const requested=decodeURIComponent(url.pathname);
   const relative=requested.startsWith('/beta/')?requested.slice('/beta'.length):requested;
   let file=path.resolve(root,'.'+relative);
   if(file!==root&&!file.startsWith(root+path.sep)) {res.writeHead(403);res.end();return;}
   if(fs.existsSync(file)&&fs.statSync(file).isDirectory())file=path.join(file,'index.html');
   if(!fs.existsSync(file)||!fs.statSync(file).isFile()){res.writeHead(404);res.end('Not found');return;}
   res.writeHead(200,{'content-type':mime[path.extname(file)]||'application/octet-stream','cache-control':'no-store'});
   fs.createReadStream(file).pipe(res);
  }catch(e){res.writeHead(500);res.end('Server error');}
 });
 await new Promise(resolve=>server.listen(4173,'127.0.0.1',resolve));
 let browser;
 try{
  browser=await chromium.launch({headless:true});
  const context=await browser.newContext({acceptDownloads:true,viewport:{width:1365,height:900}});
  const page=await context.newPage();
  const pageErrors=[];
  page.on('pageerror',e=>pageErrors.push(e.message));
  await page.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});assert.equal(await page.locator('#welcomeDisclaimer #analyticsConsent').isChecked(),false);await page.locator('#welcomeDisclaimer button').click();await page.locator('#privacySettings').click();await page.locator('#analyticsConsent').check();await page.locator('#welcomeDisclaimer button').click();await page.locator('#privacySettings').click();assert.equal(await page.locator('#analyticsConsent').isChecked(),true);await page.locator('#analyticsConsent').uncheck();await page.locator('#welcomeDisclaimer button').click();
  await page.waitForSelector('#country',{state:'attached'});

  async function assertSinglePanel(value,expected){
   await page.locator('button[data-choice="'+value+'"]').click();
   const visible=await page.locator('#calculator,#sgCalculator,#idCalculator,#thCalculator,#phCalculator,#vnCalculator,#hkCalculator,#twCalculator,#krCalculator,#jpCalculator,#pending').evaluateAll(nodes=>nodes.filter(n=>!n.hidden).map(n=>n.id));
   assert.deepEqual(visible,[expected],`one correct panel for ${value}`);
  }
  await assertSinglePanel('my','calculator');
  await page.locator('#myAssetTotal').waitFor();
  await page.locator('#myAssetGraph svg').waitFor();
  const baseline=await page.locator('#myAssetTotal').textContent();
  await page.locator('#myAsset_bank_balance').fill('100000');
  assert.notEqual(await page.locator('#myAssetTotal').textContent(),baseline);
  await page.locator('#myAsset_shares_annualReturn').fill('-5');
  await page.locator('#age').fill('40');await page.locator('#years').fill('10');assert.equal(await page.locator('#myAssetDelay').inputValue(),'5');
  assert.equal(await page.locator('#myAssetRetGraph polyline').count(),2);
  const mx=page.waitForEvent('download');await page.locator('#myAssetExcel').click();fs.copyFileSync(await (await mx).path(),'/tmp/retireasia-my-combined.xlsx');
  const mc=page.waitForEvent('download');await page.locator('#myAssetCSV').click();assert.ok(fs.statSync(await (await mc).path()).size>100);
  await page.waitForFunction(()=>navigator.serviceWorker?.controller);
  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  await page.locator('#myAssetGraph svg').waitFor();
  assert.equal(await page.locator('#myAsset_bank_balance').inputValue(),'100,000');
  assert.equal(await page.locator('#myAssetDelay').inputValue(),'5');
  await page.locator('#myAssetReset').click();
  assert.equal(await page.locator('#myAsset_bank_balance').inputValue(),'');
  assert.equal(await page.locator('#myAssetTotal').textContent(),baseline);
  await context.setOffline(false);
  await assertSinglePanel('sg','sgCalculator');
  await page.locator('#sgMultiAssets [data-asset=bank][data-prop=balance]').fill('10000');
  
  await page.locator('#sgMultiAssets [data-return-graph] svg polyline').first().waitFor();
  await page.locator('#sgRetResult + [data-return-graph] svg polyline').first().waitFor();
  await assertSinglePanel('id','idCalculator');await page.locator('#idMultiAssets [data-return-graph] svg').waitFor();assert.equal(await page.locator('#idMultiAssets [data-return-graph] svg polyline').count(),2);await page.locator('#idMultiAssets [data-asset=bank][data-prop=balance]').fill('100000000');assert.match(await page.locator('#idMultiAssets [data-total]').textContent(),/100[.,]000[.,]000/);await page.locator('#idSustainResult + [data-return-graph] svg polyline').first().waitFor();
  await page.locator('#idCalculator .language-choices button').filter({hasText:"Bahasa Indonesia"}).click();await page.locator('#contact h2').filter({hasText:'Hubungi Kami'}).waitFor();await page.locator('#idMultiAssets h3').filter({hasText:'Aset likuid tambahan'}).waitFor();await page.locator('#idCalculator .language-choices button').filter({hasText:"English"}).click();await page.locator('#idMultiAssets h3').filter({hasText:'Additional liquid assets'}).waitFor();
  await assertSinglePanel('th','thCalculator');

  const th=page.frameLocator('#thFrame');
  await th.locator('#title').waitFor();
  const accessibility=await th.locator('body').evaluate(()=>{
   const controls=[...document.querySelectorAll('input,select,button')];
   const unlabeled=controls.filter(el=>!(el.labels&&[...el.labels].some(l=>l.textContent.trim()))&&!el.getAttribute('aria-label')&&!(el.tagName==='BUTTON'&&el.textContent.trim())).map(el=>el.id||el.tagName);
   const linear=h=>{const m=h.match(/rgba?\(([^)]+)\)/i),srgb=h.match(/color\(srgb\s+([\d.]+)\s+([\d.]+)\s+([\d.]+)/i);let rgb;if(m){rgb=m[1].replace(/\//g,' ').split(/[\s,]+/).filter(Boolean).slice(0,3).map(Number);}else if(srgb){rgb=srgb.slice(1,4).map(Number).map(x=>x*255);}else if(h==='white'){rgb=[255,255,255];}else if(h==='black'){rgb=[0,0,0];}else{rgb=[255,255,255];}const v=rgb.map(x=>{x/=255;return x<=.04045?x/12.92:((x+.055)/1.055)**2.4;});return .2126*v[0]+.7152*v[1]+.0722*v[2];};
   const ratios=[...document.querySelectorAll('button')].map(el=>{const s=getComputedStyle(el),a=linear(s.color),b=linear(s.backgroundColor);return (Math.max(a,b)+.05)/(Math.min(a,b)+.05);});
   return {unlabeled,buttonContrast:ratios};
  });
  assert.deepEqual(accessibility.unlabeled,[],'All form controls and buttons have accessible labels');
  assert.ok(accessibility.buttonContrast.every(x=>x>=4.5),`All button text meets WCAG AA normal-text contrast: ${JSON.stringify(accessibility.buttonContrast)}`);
  const frameState=await page.locator('#thFrame').evaluate(el=>({srcdoc:el.srcdoc.length,sandbox:el.getAttribute('sandbox')}));
  assert.ok(frameState.srcdoc>1000,'Thailand iframe is assembled as cached srcdoc');
  assert.equal(frameState.sandbox,'allow-scripts allow-downloads allow-forms','opaque-origin sandbox remains enforced');
  assert.equal(await th.locator('script[src]').count(),0,'Thailand scripts are inlined, no iframe network script requests');
  
  const total=await th.locator('#total').textContent();
  assert.match(total,/฿[\d,]+/,'Thailand three-pillar calculator renders a total');

  await th.locator('#s33ended').check();
  
  const s33en=await th.locator('#s33out').textContent();
  assert.match(s33en,/Estimated legacy-rule pension|Age 55 has not been reached/,'Section 33 output is available');
  await th.locator('.language-choices button[aria-pressed="false"]').click();
  await page.locator('#contact h2').filter({hasText:'ติดต่อเรา'}).waitFor();
  const thaiTitle=await th.locator('#title').textContent();
  assert.match(thaiTitle,/ประเทศไทย/,'Thai language toggle updates the page title');
  assert.equal(await th.locator('#s33calc').textContent(),'ประมาณการบำนาญตามหลักเกณฑ์เดิม','Section 33 action is translated');
  assert.equal(await th.locator('#s39calc').textContent(),'ตรวจสอบแบบจำลองมาตรา 39','Section 39 action is translated');
  assert.equal(await th.locator('#s40calc').textContent(),'ตรวจสอบแบบจำลองมาตรา 40','Section 40 action is translated');
  assert.equal(await th.locator('#nsfcalc').textContent(),'ประมาณการแบบจำลอง กอช.','NSF action is translated');
  assert.equal(await th.locator('#pvdcalc').textContent(),'ประมาณการเงินสะสมในกองทุน','PVD action is translated');
  assert.equal(await th.locator('#drawcalc').textContent(),'ประมาณการถอนเงินหลังเกษียณ','Drawdown action is translated');
  assert.match(await th.locator('#s33ended').locator('..').textContent(),/สิ้นสุดสถานะผู้ประกันตนแล้ว/,'Section 33 checkbox label is translated');
  assert.equal(await th.locator('#nsfs40 option[value="2"]').textContent(),'ทางเลือก 2','NSF Section 40 option is translated');
  assert.equal(await th.locator('#breakdown tr:first-child td:first-child').textContent(),'เสาหลักที่ 1','Projection breakdown is translated');
  const s33th=await th.locator('#s33out').textContent();
  assert.match(s33th,/ประมาณการบำนาญ|ยังมีอายุไม่ถึง/,'Existing statutory results are refreshed into Thai');

  await th.locator('#s40option').selectOption('3');
  
  const s40=await th.locator('#s40out').textContent();
  assert.match(s40,/ยังไม่คำนวณจำนวนเงินทางเลือก 3|No Option 3 amount is calculated pending written SSO clarification/,'Option 3 does not invent an old-age benefit amount');

  
  assert.match(await th.locator('#nsfout').textContent(),/มูลค่าบัญชีที่คาดการณ์|projected account value/,'NSF scenario calculates');
  
  assert.match(await th.locator('#pvdout').textContent(),/ยอดสะสมกองทุน|gross fund accumulation/,'Provident fund scenario calculates');
  
  await th.locator('#drawout + [data-return-graph] svg polyline').first().waitFor();
  assert.ok((await th.locator('#drawout').textContent()).length>0,'drawdown scenario calculates');

  await th.locator('.language-choices button[aria-pressed="false"]').click();
  const s33back=await th.locator('#s33out').textContent();
  assert.match(s33back,/Estimated legacy-rule pension|Age 55 has not been reached/,'Statutory result switches back to English');

  const csvPromise=page.waitForEvent('download');
  await th.locator('#thCsv').click();
  const csv=await csvPromise;
  assert.equal(csv.suggestedFilename(),'RetireAsia-Thailand-forecast.csv');
  assert.ok(fs.statSync(await csv.path()).size>100,'CSV browser download is non-empty');

  const xlsxPromise=page.waitForEvent('download');
  await th.locator('#thExcel').click();
  const xlsx=await xlsxPromise;
  assert.equal(xlsx.suggestedFilename(),'RetireAsia-Thailand-forecast.xlsx');
  assert.ok(fs.statSync(await xlsx.path()).size>1000,'XLSX browser download is non-empty');
  const xlsxCheck=inspectStoredXlsx(await xlsx.path());
  assert.ok(xlsxCheck.entryCount>=5,'XLSX archive structure and workbook XML are readable');
  fs.copyFileSync(await xlsx.path(),'/tmp/retireasia-thailand-forecast.xlsx');

  await assertSinglePanel('sg','sgCalculator');
  await assertSinglePanel('id','idCalculator');
  await assertSinglePanel('th','thCalculator');
  await assertSinglePanel('ph','phCalculator');
  const ph=page.frameLocator('#phFrame');
  await ph.locator('[name=salary]').waitFor();
  
  assert.match(await ph.locator('#out').textContent(),/Personal wealth/);
  await ph.locator('.language-choices button').filter({hasText:"Filipino"}).click();await page.locator('#contact h2').filter({hasText:'Makipag-ugnayan sa amin'}).waitFor();
  
  assert.match(await ph.locator('#out').textContent(),/Personal na yaman/);
  assert.ok(await ph.locator('#fields').evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length>=2));await ph.locator('[name=years]').fill('25');
  assert.ok((await ph.locator('#longevity-out').textContent()).length>0);await ph.locator('#longevity-out + [data-return-graph] svg polyline').first().waitFor();
  const phDownload=page.waitForEvent('download');
  await ph.locator('#export').click();
  fs.copyFileSync(await (await phDownload).path(),'/tmp/retireasia-ph-forecast.xlsx');
  await ph.locator('.language-choices button').filter({hasText:"English"}).click();
  await ph.locator('[name=salary]').fill('45000');
  await ph.locator('[name=salary]').blur();
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  await ph.locator('[name=salary]').waitFor();
  assert.equal(await ph.locator('[name=salary]').inputValue(),'45,000');
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  
  assert.match(await ph.locator('#out').textContent(),/Personal wealth/);
  await context.setOffline(false);
  await assertSinglePanel('vn','vnCalculator');
  const vn=page.frameLocator('#vnFrame');
  await vn.locator('#earnings').waitFor();
  await vn.locator('.language-choices button[aria-pressed="false"]').click();
  if(await vn.locator('#calculate').textContent()!=='Calculate')await vn.locator('.language-choices button[aria-pressed="false"]').click();
  await page.locator('#contact h2').filter({hasText:'Contact Us'}).waitFor();await vn.locator('.language-choices button[aria-pressed="false"]').click();await page.locator('#contact h2').filter({hasText:'Liên hệ với chúng tôi'}).waitFor();await vn.locator('.language-choices button[aria-pressed="false"]').click();await vn.locator('#earnings').fill('20000000');
  
  assert.match(await vn.locator('#results').textContent(),/Monthly pension: 11,000,000/);
  await vn.locator('#results + [data-return-graph] svg polyline').first().waitFor();assert.ok(await vn.locator('[data-return-graph]').evaluate(e=>e.nextElementSibling?.matches('details[data-vn-forecast]')&&!e.nextElementSibling.open));
  const vd=page.waitForEvent('download');await vn.locator('#xlsx').click();fs.copyFileSync(await (await vd).path(),'/tmp/retireasia-vn.xlsx');
  const vc=page.waitForEvent('download');await vn.locator('#csv').click();assert.ok(fs.statSync(await (await vc).path()).size>100);
  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  assert.equal(await vn.locator('#earnings').inputValue(),'20,000,000');
  assert.match(await vn.locator('#results').textContent(),/Monthly pension: 11,000,000/);
  await context.setOffline(false);

  await assertSinglePanel('hk','hkCalculator');
  const hk=page.frameLocator('#hkFrame');
  await hk.locator('#age').waitFor();
  await hk.locator('#age').fill('60');await hk.locator('#retire').fill('60');
  
  assert.match(await hk.locator('#bridge').textContent(),/Assumed MPF access age: 65/);
  await hk.locator('[data-return-graph] svg polyline').first().waitFor();
  assert.equal(await hk.locator('[data-return-graph] svg polyline').count(),2);
  assert.ok(await hk.locator('fieldset').first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length>=2));
  assert.equal(await hk.locator('#accChart polyline').count(),2);
  await hk.locator('#early').selectOption('eligible');assert.match(await hk.locator('#bridge').textContent(),/access age: 60/);
  await hk.locator('#early').selectOption('standard');
  await hk.locator('.language-choices button[aria-pressed="false"]').click();await page.locator('#contact h2').filter({hasText:'聯絡我們'}).waitFor();assert.equal(await hk.locator('#calculate').textContent(),'計算');
  const hx=page.waitForEvent('download');await hk.locator('#excel').click();fs.copyFileSync(await (await hx).path(),'/tmp/retireasia-hk.xlsx');
  const hc=page.waitForEvent('download');await hk.locator('#csv').click();assert.ok(fs.statSync(await (await hc).path()).size>100);
  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  assert.equal(await hk.locator('#age').inputValue(),'60');assert.equal(await hk.locator('#calculate').textContent(),'計算');
  await hk.locator('#reset').click();assert.equal(await hk.locator('#age').inputValue(),'40');
  await context.setOffline(false);
  await assertSinglePanel('tw','twCalculator');
  const tw=page.frameLocator('#twFrame');
  await tw.locator('#age').waitFor();
  await tw.locator('#age').fill('40');await tw.locator('#retire').fill('60');
  await tw.locator('#salary').fill('40,000');await tw.locator('#coverage').fill('360');
  
  assert.match(await tw.locator('#contributions').textContent(),/NT\$18,600/);
  assert.equal(await tw.locator('#accChart polyline').count(),2);
  assert.equal(await tw.locator('[data-return-graph] svg polyline').count(),2);
  assert.ok(await tw.locator('fieldset').first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length>=2));
  await tw.locator('.language-choices button[aria-pressed="false"]').click();await page.locator('#contact h2').filter({hasText:'聯絡我們'}).waitFor();assert.match(await page.locator('.analytics-strip label').textContent(),/允許選用/);assert.equal(await page.locator('.subscribe-link').textContent(),'訂閱');assert.equal(await page.locator('#analyticsConsent').isChecked(),false);assert.equal(await tw.locator('#calculate').textContent(),'試算');
  const tx=page.waitForEvent('download');await tw.locator('#excel').click();fs.copyFileSync(await (await tx).path(),'/tmp/retireasia-tw.xlsx');
  const tc=page.waitForEvent('download');await tw.locator('#csv').click();assert.ok(fs.statSync(await (await tc).path()).size>100);
  assert.equal(await tw.locator('#healthcareEnabled').isChecked(),false);
  await tw.locator('#healthcareTitle').click();await tw.locator('#healthcareEnabled').check();
  await tw.locator('#medical').fill('2,000');await tw.locator('#medicalPremium').fill('3,000');
  await tw.locator('#careCost').fill('30,000');await tw.locator('#careBenefit').fill('10,000');
  
  assert.ok(await tw.locator('#careComparison').isVisible());
  assert.equal(await tw.locator('#careComparison [data-return-graph] svg polyline').count(),2);
  assert.match(await tw.locator('#careSummary').textContent(),/累計醫療及保費/);
  const careCsv=page.waitForEvent('download');await tw.locator('#csv').click();
  assert.match(fs.readFileSync(await (await careCsv).path(),'utf8'),/累計長照給付/);
  await tw.locator('#healthcareEnabled').uncheck();
  assert.equal(await tw.locator('#careComparison').isVisible(),false);

  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  assert.equal(await tw.locator('#salary').inputValue(),'40,000');assert.equal(await tw.locator('#calculate').textContent(),'試算');
  await tw.locator('#reset').click();assert.equal(await tw.locator('#age').inputValue(),'40');
  await context.setOffline(false);
  await assertSinglePanel('jp','jpCalculator');
  const jp=page.frameLocator('#jpFrame');
  await jp.locator('#age').waitFor();
  await jp.locator('#bankBalance').fill('10000000');
  
  assert.ok(await jp.locator('#results').isVisible());
  assert.equal(await jp.locator('[data-return-graph] svg polyline').count(),2);
  await jp.locator('.language-choices button[aria-pressed="false"]').click();await page.locator('#contact h2').filter({hasText:'お問い合わせ'}).waitFor();
  assert.equal(await jp.locator('#calculate').textContent(),'計算');
  const jx=page.waitForEvent('download');await jp.locator('#excel').click();assert.ok(fs.statSync(await (await jx).path()).size>100);
  const jc=page.waitForEvent('download');await jp.locator('#csv').click();assert.ok(fs.statSync(await (await jc).path()).size>100,'Japan CSV nonempty');
  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  
  assert.equal(await jp.locator('#calculate').textContent(),'計算');
  assert.equal(Number((await jp.locator('#bankBalance').inputValue()).replaceAll(',','')),10000000);
  assert.ok(await jp.locator('#results').isVisible(),'Japan calculates offline');
  await context.setOffline(false);
  await assertSinglePanel('kr','krCalculator');
  const kr=page.frameLocator('#krFrame');
  await kr.locator('#age').waitFor();
  await kr.locator('#age').fill('40');
  await kr.locator('#retire').fill('60');
  
  assert.match(await kr.locator('#contributions').textContent(),/₩190,000/);
  assert.equal(await kr.locator('#accChart polyline').count(),2);
  assert.equal(await kr.locator('[data-return-graph] svg polyline').count(),2);
  assert.equal(await kr.locator('header svg').count(),0);
  assert.ok(await kr.locator('fieldset').first().evaluate(e=>getComputedStyle(e).gridTemplateColumns.split(' ').length>=2));
  await kr.locator('.language-choices button[aria-pressed="false"]').click();await page.locator('#contact h2').filter({hasText:'문의하기'}).waitFor();assert.equal(await kr.locator('#calculate').textContent(),'계산');
  const kx=page.waitForEvent('download');await kr.locator('#excel').click();fs.copyFileSync(await (await kx).path(),'/tmp/retireasia-kr.xlsx');
  const kc=page.waitForEvent('download');await kr.locator('#csv').click();assert.ok(fs.statSync(await (await kc).path()).size>100);
  await context.setOffline(true);await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  assert.equal(await kr.locator('#calculate').textContent(),'계산');assert.equal(await kr.locator('#income').inputValue(),'4,000,000');
  await kr.locator('#reset').click();assert.equal(await kr.locator('#age').inputValue(),'40');
  await context.setOffline(false);
  await page.locator('button[data-choice="th"]').click();
  await page.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller);
  const cacheNames=await page.evaluate(()=>caches.keys());
  assert.ok(cacheNames.some(k=>/v2\.5\.3-development3$/.test(k)),'Versioned Thailand service-worker cache is installed');

  const mobile=await context.newPage();
  await mobile.setViewportSize({width:390,height:844});
  await mobile.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await mobile.locator('#welcomeDisclaimer button').click();
  await mobile.locator('button[data-choice="th"]').click();
  const mobileFrame=mobile.frameLocator('#thFrame');
  await mobileFrame.locator('#title').waitFor();
  const widths=await mobileFrame.locator('body').evaluate(el=>({scroll:el.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(widths.scroll<=widths.client+2,'Thailand page has no horizontal overflow at mobile width');
  
  await mobileFrame.locator('main.wrap').evaluate(el=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(resolve))));
  const checkThailandHeight=async()=>{
    const contentHeight=await mobileFrame.locator('main.wrap').evaluate(el=>Math.ceil(Math.max(el.getBoundingClientRect().height,el.scrollHeight)));
    await mobile.waitForFunction(h=>Math.abs(document.getElementById('thFrame').clientHeight-h)<=6,contentHeight);
    const child=await mobileFrame.locator('html').evaluate(el=>({overflow:getComputedStyle(el).overflowY,scroll:el.scrollHeight,client:el.clientHeight}));
    assert.equal(child.overflow,'hidden','Thailand vertical scrolling belongs to parent');
    assert.ok(child.scroll<=child.client+6,'Thailand content fits its iframe');
  };
  await checkThailandHeight();
  await mobileFrame.locator('.language-choices button[aria-pressed="false"]').click();
  await checkThailandHeight();
  await mobileFrame.locator('.language-choices button[aria-pressed="false"]').click();
  await checkThailandHeight();

  for(const [country,id,ready] of [['ph','phFrame','#longevity'],['vn','vnFrame','#results'],['hk','hkFrame','#age'],['tw','twFrame','#age'],['kr','krFrame','#age'],['jp','jpFrame','#age']]){await mobile.locator('button[data-choice="'+country+'"]').click();await mobile.frameLocator('#'+id).locator(ready).waitFor();await mobile.waitForFunction(id=>{const f=document.getElementById(id),b=f.contentDocument?.body;return b&&f.clientHeight>=b.getBoundingClientRect().height-2;},id);assert.ok(await mobile.locator('#'+id).evaluate(f=>f.clientHeight>0));}
  for(const [country,id] of [['my','calculator'],['sg','sgCalculator'],['id','idCalculator']]){
    await mobile.locator('button[data-choice="'+country+'"]').click();
    await mobile.locator('#'+id).waitFor({state:'visible'});
    const w=await mobile.evaluate(()=>({scroll:document.documentElement.scrollWidth,client:document.documentElement.clientWidth}));
    assert.ok(w.scroll<=w.client+2,country+' shell has no mobile horizontal overflow');
  }
  for(const [country,id] of [['ph','phFrame'],['vn','vnFrame'],['hk','hkFrame'],['tw','twFrame'],['kr','krFrame'],['jp','jpFrame']]){
    await mobile.locator('button[data-choice="'+country+'"]').click();
    const w=await mobile.frameLocator('#'+id).locator('body').evaluate(el=>({scroll:el.scrollWidth,client:document.documentElement.clientWidth}));
    assert.ok(w.scroll<=w.client+2,country+' calculator has no mobile horizontal overflow: '+JSON.stringify(w));
  }
  // Explicit opt-in scenarios in every newly integrated market; no public analytics in local CI.
  for(const [market,frameId,prefix,button] of [['hk','hkFrame','','#calculate'],['kr','krFrame','','#calculate'],['vn','vnFrame','','#calculate'],['jp','jpFrame','','#calculate'],['ph','phFrame','ph_longevity_','#longevity button'],['th','thFrame','th_main_','#drawcalc']]){
    await page.locator('button[data-choice="'+market+'"]').click();const f=page.frameLocator('#'+frameId);
    await f.locator('#'+prefix+'healthcareTitle').waitFor();await f.locator('#'+prefix+'healthcareTitle').click();
    await f.locator('#'+prefix+'healthcareEnabled').check();await f.locator('#'+prefix+'care_medical').fill('100');
    assert.equal(await f.locator('#'+prefix+'healthcareFields input').count(),11);
    
    const comparison=market==='ph'?'#phCareComparison':market==='th'?'#thCareComparison': '#careComparison';
    await f.locator(comparison).waitFor({state:'visible'});
    await f.locator('#'+prefix+'healthcareEnabled').uncheck();
  }
  for(const [market,prefix,button] of [['sg','sg_main_','#sgRetForm button[type="submit"]'],['id','id_main_','#idSustainCalculate'],['my','my_',null]]){
    await page.locator('button[data-choice="'+market+'"]').click();await page.locator('#'+prefix+'healthcareTitle').click();await page.locator('#'+prefix+'healthcareEnabled').check();
    await page.locator('#'+prefix+'care_medical').fill('100');
    assert.ok(await page.locator('#'+prefix+'healthcareFields input').count()>=11);
    await page.locator(market==='sg'?'#sgCareComparison':market==='id'?'#idCareComparison':'#myCareGraph').waitFor({state:'visible'});
    await page.locator('#'+prefix+'healthcareEnabled').uncheck();
  }
  // Android Chrome-style device emulation. This is a CI simulation, not a physical handset sign-off.
  const androidContext=await browser.newContext({...devices['Pixel 7'],acceptDownloads:true});
  const androidPage=await androidContext.newPage();
  const androidErrors=[];
  androidPage.on('pageerror',e=>androidErrors.push(e.message));
  await androidPage.goto('http://127.0.0.1:4173/',{waitUntil:'domcontentloaded'});await androidPage.locator('#welcomeDisclaimer button').click();
  await androidPage.locator('button[data-choice="th"]').click();
  const androidFrame=androidPage.frameLocator('#thFrame');
  await androidFrame.locator('#title').waitFor();
  
  assert.match(await androidFrame.locator('#total').textContent(),/฿[0-9,]+/,'Thailand calculator renders in Pixel 7 emulation');
  const androidWidths=await androidFrame.locator('body').evaluate(el=>({scroll:el.scrollWidth,client:document.documentElement.clientWidth}));
  assert.ok(androidWidths.scroll<=androidWidths.client+2,'Thailand page has no horizontal overflow in Android device emulation');
  assert.deepEqual(androidErrors,[],'No uncaught errors in Android device emulation');
  await androidContext.close();

  // Exercise the actual GitHub Pages project-site prefix, not only root hosting.
  const hosted=await browser.newContext({viewport:{width:390,height:844}});
  const hp=await hosted.newPage();
  const errors=[];hp.on('pageerror',e=>errors.push(e.message));
  await hp.goto('http://127.0.0.1:4173/beta/',{waitUntil:'domcontentloaded'});await hp.locator('#welcomeDisclaimer button').click();
  await hp.locator('button[data-choice="th"]').click();
  const hf=hp.frameLocator('#thFrame');
  await hf.locator('#title').waitFor();
  
  assert.match(await hf.locator('#total').textContent(),/฿[0-9,]+/,'Hosted subpath calculation');
  await hp.waitForFunction(()=>navigator.serviceWorker&&navigator.serviceWorker.controller);
  await hosted.setOffline(true);
  await hp.reload({waitUntil:'domcontentloaded'});await hp.locator('#welcomeDisclaimer button').click();
  await hf.locator('#title').waitFor();
  
  assert.match(await hf.locator('#total').textContent(),/฿[0-9,]+/,'Hosted subpath offline calculation');
  assert.deepEqual(errors,[],'Hosted subpath has no uncaught page errors');
  await hosted.close();
  await mobile.close();
  for(const width of [390,1280]){
   await page.setViewportSize({width,height:900});
   assert.equal(await page.locator('#bannerAnalyticsConsent').count(),0);
   assert.equal(await page.locator('.purpose-questions span').count(),3);
   for(const q of await page.locator('.purpose-questions span').all()){
    assert.ok(await q.isVisible());
    assert.equal(await q.evaluate(el=>getComputedStyle(el).color),'rgb(16, 29, 50)');
    assert.equal(await q.evaluate(el=>getComputedStyle(el).opacity),'1');
   }
  }
  // V2.5 shared footer and responsive input layout acceptance.
  for(const market of ['my','sg','id','th','ph','vn','hk','tw','kr','jp']){
   await page.locator('button[data-choice="'+market+'"]').click();
   await page.locator('#footerTagline').waitFor({state:'visible'});
   await page.locator('#privacySettings').waitFor({state:'visible'});
   assert.equal(await page.locator('#siteFooter a[href^="mailto:"]').count(),0,'No duplicate footer contact '+market);
   assert.equal(await page.locator('#siteFooter nav a').count(),10);
   const frame=['my','sg','id'].includes(market)?page:page.frameLocator('#'+market+'Frame');
   const grid=frame.locator(({my:'#inputs',sg:'#sgInputs',id:'#idInputs',th:'.grid',ph:'#fields'})[market]||'fieldset').first();
   await grid.waitFor({state:'visible'});
   const columns=await grid.evaluate(el=>getComputedStyle(el).gridTemplateColumns.split(' ').length);assert.equal(columns,3,'Exactly three desktop input columns '+market);
   const intro=frame.locator('.intro-reset').filter({visible:true}).first();
   await intro.waitFor({state:'visible'});
   assert.ok(await intro.evaluate(el=>{const b=el.querySelector('button').getBoundingClientRect(),p=el.firstElementChild.getBoundingClientRect();return b.left>=p.right-1&&Math.abs(b.top-p.top)<20;}),'Intro and RESET alignment '+market);
  }
  for(const market of ['vn','hk','tw','kr','jp','ph']){
   await page.locator('button[data-choice="'+market+'"]').click();
   const f=page.frameLocator('#'+market+'Frame');
   const guide=f.locator('.required-input-guide').first();
   await guide.waitFor({state:'visible'});
   const buttons=f.locator('.market-banner .language-choices button, .market-banner button[data-lang]');
   await buttons.first().click();
   await buttons.last().click();
   await guide.evaluate(el=>{if(el.textContent.startsWith('Red-bordered'))throw Error('Untranslated mandatory guidance');});
  }
  console.log('V2.5 desktop layout and shared footer: ten markets passed');
  await page.locator('button[data-choice="th"]').click();
  assert.equal(await page.evaluate(()=>localStorage.getItem('retireasia-country')),'th');
  await page.frameLocator('#thFrame').locator('#title').waitFor();
  await context.setOffline(true);
  await page.reload({waitUntil:'domcontentloaded'});await page.locator('#welcomeDisclaimer button').click();
  await page.waitForSelector('#country',{state:'attached'});
  await page.frameLocator('#thFrame').locator('#title').waitFor();
  assert.match(await page.frameLocator('#thFrame').locator('#title').textContent(),/Thailand|ประเทศไทย/,'Thailand calculator reloads offline from service-worker cache');
  assert.deepEqual(pageErrors,[],'No uncaught browser page errors');
  console.log('TH34/TH35/TH38 browser smoke: country routing, Thai/English outputs, Option 3 caveat, NSF/PVD/drawdown, CSV/XLSX, mobile layout and offline reload passed.');
  await context.close();
 }finally{
  if(browser)await browser.close();
  await new Promise(resolve=>server.close(resolve));
 }
}
main().catch(error=>{console.error(error);process.exitCode=1;});
