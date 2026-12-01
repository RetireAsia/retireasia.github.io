import test from 'node:test';import assert from 'node:assert/strict';import fs from 'node:fs';import {event} from './features.mjs';
test('all local module dependencies exist',()=>{for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.mjs'))){for(const m of fs.readFileSync(f,'utf8').matchAll(/from\s*['"]\.\/([^'"]+)['"]/g))assert.ok(fs.existsSync(m[1]),m[1]);}});
test('all cache assets exist',()=>{const s=fs.readFileSync('sw.js','utf8');for(const m of s.matchAll(/'\.\/([^']+)'/g))assert.ok(fs.existsSync(m[1]),m[1]);});
test('analytics payload excludes supplied financial data',()=>{assert.deepEqual(event('calculation_completed',{salary:100000}),{event:'calculation_completed',country:'PH'});assert.throws(()=>event('salary'));});
test('no remote transmission in runtime modules',()=>{for(const f of fs.readdirSync('.').filter(f=>f.endsWith('.mjs')&&!f.endsWith('.test.mjs')))assert.doesNotMatch(fs.readFileSync(f,'utf8'),/\b(fetch|sendBeacon|XMLHttpRequest|WebSocket)\s*\(/);});
