'use strict';
const assert=require('node:assert/strict');
const S=require('./statutory.js');
const cases=[[30,1000,500],[31,1000,800],[50,1000,800],[51,1000,1000],[25,30000,1800],[35,30000,1800],[55,30000,1800]];
for(const [age,deposit,expected] of cases){const r=S.nsfProjection({currentAge:age,annualMemberDeposit:deposit,years:1,annualReturn:0});assert.equal(r.rows[0].governmentMatchTHB,expected,`age ${age}, deposit ${deposit}`);}
const capped=S.nsfProjection({currentAge:51,annualMemberDeposit:30000,years:1,annualReturn:0});assert.equal(capped.finalBalanceTHB,31800);
assert.throws(()=>S.nsfProjection({currentAge:35,annualMemberDeposit:49,years:1}),/at least THB 50/);
assert.equal(S.nsfProjection({currentAge:60,annualMemberDeposit:50,years:5,annualReturn:0}).yearsProjected,1);
console.log('Thailand NSF age-band, annual matching cap, minimum deposit and age-60 boundary tests passed: 10 assertions');
