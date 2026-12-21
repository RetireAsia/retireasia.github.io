'use strict';
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const sw=fs.readFileSync(path.join(__dirname,'sw.js'),'utf8');
const match=sw.match(/const ASSETS=(\[[\s\S]*?\]);/);
assert.ok(match,'Service worker ASSETS list is present');
const assets=vm.runInNewContext(match[1]);
assert.equal(assets.length,new Set(assets).size,'No duplicate precache entries');
for(const asset of assets){
  const local=path.resolve(__dirname,asset.replace(/^\.\//,''));
  assert.ok(fs.existsSync(local),`Precached asset exists: ${asset}`);
}
for(const required of [
  './usage-session.js','./index.html','./retirement-lifestyle.png','./number-format.js','./return-graph.js','./thailand/return-graph.js','./manifest.webmanifest','./thailand/index.html',
  './thailand/engine.js','./thailand/eligibility.js','./thailand/statutory.js',
  './thailand/app.js','./thailand/statutory-ui.js','./thailand/excel-export.js',
  './thailand/frame-height.js','./thailand/parent-frame-bridge.js','./thailand/iframe-loader.js','./philippines/index.html','./philippines/ui.mjs','./philippines/longevity-ui.mjs','./philippines/ph-retirement.mjs','./philippines/xlsx.mjs','./vietnam/index.html','./vietnam/style.css','./vietnam/ui.mjs','./vietnam/pension.mjs','./vietnam/wealth.mjs','./vietnam/longevity.mjs','./hong-kong/index.html','./hong-kong/style.css','./hong-kong/ui.mjs','./hong-kong/mpf.mjs','./hong-kong/wealth.mjs','./hong-kong/longevity.mjs','./taiwan/index.html','./taiwan/style.css','./taiwan/ui.mjs','./taiwan/pension.mjs','./taiwan/wealth.mjs','./taiwan/longevity.mjs'
]) assert.ok(assets.includes(required),`Required offline asset: ${required}`);
assert.match(sw,/v2\.6-analytics1/,'Cache namespace must be versioned for the integrated candidate');
console.log(`TH34 offline manifest: ${assets.length} unique precache assets exist and are listed`);

async function lifecycle(){
 const scope='https://retireasia.github.io/beta/';
 const prefix='retireasia:'+scope+':';
 const current=prefix+sw.match(/const CACHE=PREFIX\+'([^']+)'/)[1];
 const old=prefix+'v1.3.7-production';
 const production='retireasia:https://retireasia.github.io/:v1.3.7-production';
 const keys=new Set([old,production,'unrelated-cache']);
 const handlers={};let installed=false,claimed=false,skip=false;
 const cache={addAll:async requests=>{assert.equal(requests.length,assets.length);assert.ok(requests.every(r=>r.url.startsWith(scope)));installed=true;},match:async()=>undefined};
 const self={registration:{scope},location:{origin:new URL(scope).origin},addEventListener:(n,f)=>handlers[n]=f,skipWaiting:async()=>{assert.ok(installed);skip=true;},clients:{claim:async()=>{claimed=true;}}};
 const caches={open:async name=>{keys.add(name);return cache;},keys:async()=>[...keys],delete:async name=>keys.delete(name)};
 vm.runInNewContext(sw,{self,caches,URL,Request,fetch:async()=>{throw Error('unexpected fetch')}});
 async function event(name){let p;handlers[name]({waitUntil:x=>p=x});assert.ok(p);await p;}
 await event('install');assert.ok(skip);assert.ok(keys.has(old),'old cache survives install until activation');
 await event('activate');assert.ok(claimed);assert.ok(keys.has(current));assert.ok(!keys.has(old));assert.ok(keys.has(production));assert.ok(keys.has('unrelated-cache'));
 console.log('TH57 cache migration lifecycle simulation passed; production and unrelated caches preserved');
}
lifecycle().catch(e=>{console.error(e);process.exitCode=1;});

for(const p of ["./korea/index.html","./korea/style.css","./korea/ui.mjs","./korea/pension.mjs","./korea/wealth.mjs","./korea/longevity.mjs"])assert.ok(sw.includes(p),p);
