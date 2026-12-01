import assert from 'node:assert/strict';
import {gsis,monthlyPayment} from './ph-gsis.mjs';
const base={amc:40000,months:360,age:60}; const calc=(x={})=>gsis({...base,...x});
const checks=[()=>assert.equal(calc().pension,30525),()=>assert.equal(calc({months:180}).pension,15262.5),()=>assert.equal(calc({months:179}).eligible,false),()=>assert.equal(calc({age:59}).eligible,false),()=>assert.equal(calc({disability:true}).eligible,false),()=>assert.equal(calc({months:540}).pension,36000),()=>assert.equal(calc().lumpSum,549450),()=>assert.equal(calc({option:1}).lumpSum,1831500),()=>assert.equal(monthlyPayment(calc({option:1}),60),0),()=>assert.equal(monthlyPayment(calc({option:1}),61),30525),()=>assert.equal(monthlyPayment(calc(),1),30525),()=>assert.throws(()=>calc({amc:NaN})),()=>assert.throws(()=>calc({option:3})),()=>assert.equal(monthlyPayment(calc({option:1}),0),1831500)];
checks.forEach(f=>f()); console.log(`${checks.length}/${checks.length} passed`);
