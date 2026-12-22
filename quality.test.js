'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const idjs=fs.readFileSync(__dirname+'/id.js','utf8');
const sw=fs.readFileSync(__dirname+'/sw.js','utf8');
const css=fs.readFileSync(__dirname+'/style.css','utf8');
const required=['idLanguageToggle','idInputs','idForm','idReset','idExport','idSustainExport','idSustainTable','jhtClaimBalance','jhtMembershipMonths','jhtClaimType','jhtPreviouslyClaimed','idRetSavings','idRetExpense','idRetPension','idRetInflation','idRetReturn','idRetYears'];
for(const id of required) assert.match(html,new RegExp('id="'+id+'"'),`Missing HTML control: ${id}`);
for(const file of ['model.js','app.js','cpf.js','sg.js','bpjs.js','id.js','countries.js']) assert.ok(fs.existsSync(__dirname+'/'+file),`Missing script ${file}`);
assert.match(sw,/v2\.8-prs1/,'Thailand cache version not bumped');
for(const file of ['index.html','style.css','model.js','app.js','cpf.js','sg.js','bpjs.js','id.js','countries.js','manifest.webmanifest','icon-192.png','icon-512.png','thailand/index.html','thailand/engine.js','thailand/eligibility.js','thailand/statutory.js','thailand/app.js','thailand/statutory-ui.js','thailand/excel-export.js','thailand/frame-height.js','thailand/parent-frame-bridge.js']) assert.ok(sw.includes(file),`Offline cache missing ${file}`);
assert.match(css,/@media\(max-width:480px\)/,'Mobile breakpoint missing');
assert.match(css,/\.scroll\{overflow-x:auto\}/,'Forecast table horizontal scrolling missing');
assert.match(idjs,/retireasia-id-v1/,'Indonesia storage namespace missing');
assert.match(idjs,/jhtPreviouslyClaimed/,'Partial claim state persistence missing');
assert.match(idjs,/idSustainExport/,'Sustainability export missing');
const exportCSV=require('./excel-export.js').csv;
assert.match(idjs,/RetireExcel\.csv\(/);
const csv=exportCSV(['Year','Amount','Label'],[[2026,1234567.8,'A "quote"']]);
assert.equal(csv.charCodeAt(0),0xFEFF);
assert.equal(csv.slice(1),'"Year","Amount","Label"\r\n"2026","1,234,567.80","A ""quote"""');
assert.match(idjs,/function setLanguage\(id\)/,'Indonesia language toggle missing');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(ids.length,new Set(ids).size,'Duplicate HTML IDs detected');
console.log(`Quality checks passed: ${required.length} required controls, ${ids.length} unique IDs, offline asset manifest, mobile overflow, local persistence, bilingual controls and CSV formatting.`);
for(const m of idjs.matchAll(/\$\('([A-Za-z0-9_]+)'\)/g)) assert.ok(ids.includes(m[1])||(['id_age','id_years'].includes(m[1])&&idjs.includes("id:'id_'+k")&&idjs.includes('Object.keys(defs)'))||m[1]==='id_main_healthcareEnabled'&&idjs.includes("carePrefix='id_main_'")&&idjs.includes('RetireHealthcare.renderCare'), `Missing referenced HTML id: ${m[1]}`);
console.log("All literal Indonesia DOM IDs verified.");
assert.ok(html.indexOf('id="analyticsConsent"')>html.indexOf('id="welcomeDisclaimer"')&&html.indexOf('id="analyticsConsent"')<html.indexOf('</dialog>'));assert.match(html,/id="privacySettings"/);assert.match(html,/<details class="analytics-details"><summary>Details<\/summary>/);assert.equal([...html.matchAll(/id="analyticsConsent"/g)].length,1);assert.doesNotMatch(html,/<input[^>]*id="analyticsConsent"[^>]*checked/);console.log('Compact consent placement and default checks passed.');
assert.match(html,/class="subscribe-link" href="https:\/\/0fc0cb05\.sibforms\.com\/serve\/[^" ]+" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"/);assert.ok(html.indexOf("subscribe-strip")<html.indexOf("Choose your country"));assert.doesNotMatch(html,/<(?:iframe|script)[^>]+sibforms/i);
assert.match(html, /id="brevoSubscriptionDialog"/);
assert.match(html, /sandbox="allow-scripts allow-forms"/);
assert.match(html, /retireasia-subscription-success/);
assert.match(html, /subscription\.html/);
assert.match(html, /e\.source===frame\.contentWindow/);
assert.match(html, /e\.origin==='null'/);
console.log("Subscription popup isolation and placement passed.");

assert.ok(html.includes('<section id="thCalculator"'),'Thailand iframe panel missing');
assert.match(html,/<iframe id="thFrame"[^>]*sandbox="allow-scripts allow-downloads allow-forms"/,'Thailand iframe must not allow same-origin');
assert.ok(html.includes('thailand/parent-frame-bridge.js'),'Parent frame bridge script missing');
assert.ok(html.indexOf('thailand/parent-frame-bridge.js')<html.indexOf('countries.js'),'Bridge must load before country routing');
assert.ok(html.indexOf('thailand/iframe-loader.js')<html.indexOf('countries.js'),'Offline iframe loader must load before country routing');
console.log('Thailand shell, sandbox and bridge order checks passed.');
assert.doesNotMatch(html,/bannerAnalyticsConsent|class="banner-consent"/);
assert.match(css,/\.purpose-questions,\.purpose-questions span\{color:#101d32!important\}/);

// V2.7 regional synchronisation gate
require('node:child_process').execFileSync(
    'python3',
    ['scripts/generate-regional-pages.py','--check'],
    {cwd:__dirname,stdio:'inherit'}
);
