import test from 'node:test';import assert from 'node:assert/strict';import {projectAssets} from './assets.mjs';
const near=(a,b)=>assert.ok(Math.abs(a-b)<1e-6*Math.max(1,Math.abs(b)));
test('empty assets',()=>assert.equal(projectAssets({years:10}).total,0));
test('independent returns',()=>{const x=projectAssets({years:2,assets:{bank:{balance:10000,annualReturn:2},unitTrust:{balance:20000,annualReturn:5},shares:{balance:30000,annualReturn:-10},otherLiquid:{balance:4000}}});near(x.total,10000*1.02**2+20000*1.05**2+30000*.9**2+4000);});
test('monthly additions',()=>{const x=projectAssets({years:2,assets:{bank:{monthlySaving:100},shares:{monthlySaving:200}}});near(x.total,7200);near(x.contributions,7200);});
test('zero horizon',()=>assert.equal(projectAssets({years:0,assets:{shares:{balance:42,monthlySaving:100}}}).total,42));
test('invalid values',()=>{for(const assets of [{shares:{balance:-1}},{bank:{annualReturn:-100}},{unitTrust:{monthlySaving:NaN}},{unknown:{balance:1}}])assert.throws(()=>projectAssets({years:1,assets}));});
test('overflow rejected',()=>assert.throws(()=>projectAssets({years:100,assets:{shares:{balance:1e300,annualReturn:100}}})));
