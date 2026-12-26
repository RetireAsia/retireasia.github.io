# hong-kong — implementation evidence
V2.8 baseline 7b904ef; compiled 2026-12-26. Original external provenance, official URLs and effective dates pending. The following excerpts are repository test evidence, not independently verified statutory rules.

## hong-kong/mpf.test.mjs

Blob: 84248c6a4fc5363873ae9cf1b8e2b4cfb4d44a34

```javascript
import test from 'node:test';
import assert from 'node:assert/strict';
import {contribution,projectMPF} from './mpf.mjs';
for(const [income,member,employer] of [[0,0,0],[7000,0,350],[7100,355,355],[30000,1500,1500],[40000,1500,1500]]) test('employee '+income,()=>{const c=contribution(income);assert.equal(c.member,member);assert.equal(c.employer,employer);});
test('self employed',()=>{assert.equal(contribution(7000,'self').total,0);assert.equal(contribution(40000,'self',500).total,2000);});
test('zero return',()=>assert.equal(projectMPF({balance:10000,income:30000,annualReturn:0,years:2}).balance,82000));
test('invalid inputs',()=>{assert.throws(()=>contribution(-1));assert.throws(()=>contribution(10000,'invalid'));});

test('contribution breakdown reconciles',()=>{const x=projectMPF({balance:0,income:30000,voluntary:100,annualReturn:0,years:2});assert.equal(x.member,36000);assert.equal(x.employer,36000);assert.equal(x.voluntary,2400);assert.equal(x.contributions,x.member+x.employer+x.voluntary);});

```

## hong-kong/wealth.test.mjs

Blob: 8db5a6bb4505cb167669296c8dec93f9cd7dd007

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
test('asset deposits',()=>assert.equal(projectAsset({balance:1000,monthlySaving:100,annualReturn:0,years:2}).balance,3400));
const base={age:60,years:10,accessible:60000,mpf:600000,monthlyExpense:1000};
test('bridge exactly funded',()=>assert.equal(sustainability(base).firstShortfall,null));
test('locked assets cannot fund early gap',()=>assert.equal(sustainability({...base,accessible:12000}).firstShortfall,12));
test('age 65 immediate access',()=>assert.equal(sustainability({...base,age:65,accessible:0}).rows[0].accessible,600000));
test('zero return comparison',()=>{const a=compareReturns({...base,annualReturn:4});assert.equal(a.withoutReturn.rows[10].balance,540000);assert.ok(a.withReturn.rows[10].balance>a.withoutReturn.rows[10].balance);});
test('invalid horizon',()=>assert.throws(()=>sustainability({...base,years:0})));

test('age 65 boundary shows accessible funds',()=>{const x=sustainability(base);assert.equal(x.rows[5].locked,0);assert.equal(x.rows[5].accessible,600000);});
test('bridge shortfall separated',()=>assert.equal(sustainability({...base,accessible:12000}).bridgeShortfall,48000));
test('conditional early access at 60',()=>{const x=sustainability({...base,accessible:0,earlyRetirementEligible:true});assert.equal(x.rows[0].accessible,600000);assert.equal(x.bridgeShortfall,0);});
test('early access cannot occur before 60',()=>{const x=sustainability({...base,age:59,accessible:0,earlyRetirementEligible:true});assert.equal(x.bridgeShortfall,12000);assert.equal(x.rows[1].locked,0);});

```
