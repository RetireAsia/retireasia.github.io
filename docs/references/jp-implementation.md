# japan — implementation evidence
V2.8 baseline 7b904ef; compiled 2026-12-26. Original external provenance, official URLs and effective dates pending. The following excerpts are repository test evidence, not independently verified statutory rules.

## japan/pension.test.mjs

Blob: 6e6f4af0ed9ca838f38bc9b0faeb4a502a02b347

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {pension} from './pension.mjs';
const base={qualifyingMonths:480,paidEquivalentMonths:480,employeeMonths:360,employeeAnnualEstimate:900000};
test('full basic',()=>assert.equal(pension(base).basic,847300));
test('eligibility',()=>assert.equal(pension({...base,qualifyingMonths:119,paidEquivalentMonths:119,employeeMonths:0}).monthly,0));
test('partial',()=>assert.equal(pension({...base,paidEquivalentMonths:240}).basic,423650));
test('early',()=>assert.equal(pension({...base,claimAge:60}).factor,.76));
test('late',()=>assert.ok(Math.abs(pension({...base,claimAge:75}).factor-1.84)<1e-10));
test('no employee coverage',()=>assert.equal(pension({...base,employeeMonths:0}).employee,0));
test('invalid',()=>assert.throws(()=>pension({...base,paidEquivalentMonths:481})));

```

## japan/retirement.test.mjs

Blob: 45d4d09272f977adbe3b6bc3eb816d28018f6602

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {retirement} from './retirement.mjs';
const base={age:60,retire:60,years:10,assets:{bank:{balance:600000}},pensionInput:{qualifyingMonths:480,paidEquivalentMonths:480,claimAge:65},monthlyExpense:100000};
test('bridge gap',()=>{const x=retirement(base);assert.equal(x.bridgeMonths,60);assert.equal(x.bridgeShortfall,5400000);assert.equal(x.withReturn.firstShortfall,6)});
test('four asset accumulation',()=>{const x=retirement({...base,age:59,assets:Object.fromEntries(['bank','unitTrust','shares','otherLiquid'].map(k=>[k,{balance:100,monthlySaving:10}]))});assert.equal(x.wealth.total,880)});
test('returns comparison',()=>{const x=retirement({...base,assets:{bank:{balance:10000000,annualReturn:5}}});assert.ok(x.withReturn.rows.at(-1).total>x.withoutReturn.rows.at(-1).total)});
test('pension already started',()=>assert.equal(retirement({...base,age:65,retire:65}).bridgeMonths,0));
test('invalid age',()=>assert.throws(()=>retirement({...base,age:70})));
test('no pension',()=>assert.equal(retirement({...base,pensionInput:{qualifyingMonths:0,paidEquivalentMonths:0}}).pension.monthly,0));

test('other income before pension',()=>{const x=retirement({...base,otherIncome:50000});assert.equal(x.bridgeShortfall,2400000);assert.equal(x.withReturn.firstShortfall,12)});
test('other income surplus',()=>{const x=retirement({...base,otherIncome:150000});assert.equal(x.bridgeShortfall,0);assert.equal(x.withReturn.rows[1].total,1200000)});
test('negative other income rejected',()=>assert.throws(()=>retirement({...base,otherIncome:-1})));

```
