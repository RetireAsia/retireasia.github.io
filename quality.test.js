'use strict';
const fs=require('node:fs'),assert=require('node:assert/strict');
const html=fs.readFileSync(__dirname+'/index.html','utf8');
const idjs=fs.readFileSync(__dirname+'/id.js','utf8');
const sw=fs.readFileSync(__dirname+'/sw.js','utf8');
const css=fs.readFileSync(__dirname+'/style.css','utf8');
const required=['idLanguageToggle','idInputs','idForm','idReset','idExport','idSustainExport','idSustainTable','jhtClaimBalance','jhtMembershipMonths','jhtClaimType','jhtPreviouslyClaimed','idRetSavings','idRetExpense','idRetPension','idRetInflation','idRetReturn','idRetYears'];
for(const id of required) assert.match(html,new RegExp('id="'+id+'"'),`Missing HTML control: ${id}`);
for(const file of ['model.js','app.js','cpf.js','sg.js','bpjs.js','id.js','countries.js']) assert.ok(fs.existsSync(__dirname+'/'+file),`Missing script ${file}`);
assert.match(sw,/v1\.3\.7-production/,'Service worker cache version not bumped');
for(const file of ['index.html','style.css','model.js','app.js','cpf.js','sg.js','bpjs.js','id.js','countries.js','manifest.webmanifest','icon-192.png','icon-512.png','thailand/index.html','thailand/engine.js','thailand/eligibility.js','thailand/statutory.js','thailand/app.js','thailand/statutory-ui.js','thailand/excel-export.js','thailand/frame-height.js','thailand/parent-frame-bridge.js']) assert.ok(sw.includes(file),`Offline cache missing ${file}`);
assert.match(css,/@media\(max-width:480px\)/,'Mobile breakpoint missing');
assert.match(css,/\.scroll\{overflow-x:auto\}/,'Forecast table horizontal scrolling missing');
assert.match(idjs,/retireasia-id-v1/,'Indonesia storage namespace missing');
assert.match(idjs,/jhtPreviouslyClaimed/,'Partial claim state persistence missing');
assert.match(idjs,/idSustainExport/,'Sustainability export missing');
assert.match(idjs,/\\uFEFF/,'CSV UTF-8 BOM missing');
assert.match(idjs,/replace\(\/"\/g,'""'\)/,'CSV quote escaping missing');
assert.match(idjs,/toFixed\(2\)/,'Two-decimal CSV output missing');
assert.match(idjs,/function setLanguage\(id\)/,'Indonesia language toggle missing');
const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(x=>x[1]);
assert.equal(ids.length,new Set(ids).size,'Duplicate HTML IDs detected');
console.log(`Quality checks passed: ${required.length} required controls, ${ids.length} unique IDs, offline asset manifest, mobile overflow, local persistence, bilingual controls and CSV formatting.`);

for(const m of idjs.matchAll(/\$\('([A-Za-z0-9_]+)'\)/g)) assert.ok(ids.includes(m[1]), `Missing referenced HTML id: ${m[1]}`);
console.log("All literal Indonesia DOM IDs verified.");

assert.ok(html.indexOf('id="analyticsConsent"')<html.indexOf('Choose your country'));assert.match(html,/<details class="analytics-details"><summary>Details<\/summary>/);assert.equal([...html.matchAll(/id="analyticsConsent"/g)].length,1);assert.doesNotMatch(html,/<input[^>]*id="analyticsConsent"[^>]*checked/);console.log('Compact consent placement and default checks passed.');

assert.match(html,/class="subscribe-link" href="https:\/\/0fc0cb05\.sibforms\.com\/serve\/[^" ]+" target="_blank" rel="noopener noreferrer" referrerpolicy="no-referrer"/);assert.ok(html.indexOf("subscribe-strip")<html.indexOf("Choose your country"));assert.doesNotMatch(html,/<(?:iframe|script)[^>]+sibforms/i);console.log("Subscription link isolation and placement passed.");

const thSection=html.match(/<section id="thCalculator"[\\s\\S]*?<\\/section>/);
assert.ok(thSection,'Thailand iframe panel missing');
assert.match(thSection[0],/sandbox="allow-scripts allow-downloads allow-forms"/,'Thailand iframe must not allow same-origin');
assert.ok(html.includes('thailand/parent-frame-bridge.js'),'Parent frame bridge script missing');
assert.ok(html.indexOf('thailand/parent-frame-bridge.js')<html.indexOf('countries.js'),'Bridge must load before country routing');
console.log('Thailand shell, sandbox and bridge order checks passed.');
