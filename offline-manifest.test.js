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
  './index.html','./manifest.webmanifest','./thailand/index.html',
  './thailand/engine.js','./thailand/eligibility.js','./thailand/statutory.js',
  './thailand/app.js','./thailand/statutory-ui.js','./thailand/excel-export.js',
  './thailand/frame-height.js','./thailand/parent-frame-bridge.js','./thailand/iframe-loader.js'
]) assert.ok(assets.includes(required),`Required offline asset: ${required}`);
assert.match(sw,/v2\.0-thailand-beta-th\d+/,'Cache namespace must be versioned for the integrated beta');
console.log(`TH34 offline manifest: ${assets.length} unique precache assets exist and are listed`);
