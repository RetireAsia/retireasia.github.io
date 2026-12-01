import test from 'node:test';import assert from 'node:assert/strict';import {dashboard} from './dashboard.mjs';import {basePension} from './ph-sss.mjs';
const x={profile:'private',salary:35000,age:35,retire:60,expense:20000,capital:0,monthly:0,rate:0,inflation:0,pension:0,amc:40000,service:25,option:2,statutory:0,autoSSS:1,sssAMSC:20000,sssYears:30,sssMonths:360,autoSavings:1,pagOpening:0,pagRate:0,mpOpening:0,mpMonthly:500,mpRate:0,boostOpening:0,boostRate:0};
test('SSS pension integrated',()=>{const r=dashboard(x);assert.equal(r.sss.pension,12300);assert.equal(r.rows[0].income,12300);assert.equal(r.rows[11].income,24600)});
test('statutory balances integrated',()=>{const r=dashboard(x);assert.deepEqual(r.savings,{regular:120000,mp2:150000,booster:675000});assert.equal(r.rows[0].opening,945000)});
test('SSS ineligible',()=>assert.equal(basePension({amsc:20000,service:9,months:119,age:60}).eligible,false));
test('manual fallback',()=>assert.equal(dashboard({...x,autoSSS:0,pension:5000}).rows[0].income,5000));
test('GSIS deferred',()=>{const r=dashboard({...x,profile:'government',option:1});assert.equal(r.rows[1].income,0);assert.equal(r.rows[60].income,r.gsis.pension)});
