# taiwan — implementation evidence
V2.8 baseline 7b904ef; compiled 2026-12-26. Original external provenance, official URLs and effective dates pending. The following excerpts are repository test evidence, not independently verified statutory rules.

## taiwan/pension.test.mjs

Blob: 8041f9646d2834a3acb32eab7b7e993112da0f0d

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {laborContribution,insurancePension} from './pension.mjs';
test('6 percent employer and voluntary',()=>assert.deepEqual(laborContribution(40000,6,6),{employer:2400,employee:2400,total:4800}));
test('voluntary cap',()=>assert.throws(()=>laborContribution(40000,6,7)));
const base={insuredSalary:40000,coverageMonths:360,birthYear:1970,claimAgeMonths:780};
test('higher formula',()=>assert.equal(insurancePension(base).monthly,18600));
test('early and delayed',()=>{assert.equal(insurancePension({...base,claimAgeMonths:720}).monthly,14880);assert.equal(insurancePension({...base,claimAgeMonths:840}).monthly,22320)});
test('minimum coverage and age',()=>{assert.equal(insurancePension({...base,coverageMonths:179}).eligible,false);assert.equal(insurancePension({...base,claimAgeMonths:719}).eligible,false)});
test('birth cohort',()=>assert.equal(insurancePension({...base,birthYear:1958}).normalAge,61));

```

## taiwan/wealth.test.mjs

Blob: 28208a03dc0b8e21401aeeb5e0e698d4295ac234

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {projectLabor,projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
test('contribution accumulation',()=>{const x=projectLabor({balance:10000,wage:40000,voluntaryRate:6,years:2});assert.equal(x.balance,125200);assert.equal(x.employer,57600);assert.equal(x.employee,57600)});
test('cash accumulation',()=>assert.equal(projectAsset({balance:1000,monthlySaving:100,annualReturn:0,years:2}).balance,3400));
const base={age:58,years:10,accessible:24000,laborBalance:60000,claimAge:65,pension:1000,monthlyExpense:1000};
test('account unlock at 60',()=>{const x=sustainability(base);assert.equal(x.rows[2].locked,0);assert.equal(x.rows[2].accessible,60000);assert.equal(x.firstShortfall,null);assert.equal(x.rows[10].pensionReceived,36000)});
test('pre account gap',()=>{const x=sustainability({...base,accessible:12000});assert.equal(x.firstShortfall,12);assert.equal(x.preAccountGap,12000)});
test('pension delayed',()=>{const x=sustainability({...base,claimAge:70});assert.equal(x.rows[10].pensionReceived,0);assert.equal(x.prePensionGap,36000)});
test('return comparison',()=>{const x=compareReturns({...base,annualReturn:4});assert.ok(x.withReturn.rows[10].balance>x.withoutReturn.rows[10].balance)});
test('invalid input',()=>assert.throws(()=>sustainability({...base,years:0})));

```

## taiwan/healthcare.test.mjs

Blob: 59b4c4003f2bcdf0694ba9e4a0121220009fcdd4

```javascript
import test from 'node:test';import assert from 'node:assert/strict';import {sustainability,compareReturns,healthcareMonth,validateHealthcare} from './longevity.mjs';
const input={age:60,years:3,accessible:1000000,laborBalance:0,claimAge:65,pension:0,monthlyExpense:10000,annualReturn:0,inflation:0};
const h={medical:1000,medicalPremium:2000,ltcPremium:500,medicalPremiumEnd:61,ltcPremiumEnd:62,careStart:61,careEnd:62,careCost:20000,careBenefit:5000,medicalInflation:0,careInflation:0};
test('disabled care preserves original cash flows',()=>{assert.equal(sustainability(input).rows.at(-1).accessible,640000);assert.deepEqual(sustainability({...input,healthcare:null}),sustainability(input));});
test('age boundaries and premiums',()=>{assert.deepEqual(healthcareMonth(h,60,0),{medical:1000,premiums:2500,care:0,benefits:0});assert.deepEqual(healthcareMonth(h,60,12),{medical:1000,premiums:500,care:20000,benefits:5000});assert.deepEqual(healthcareMonth(h,60,24),{medical:1000,premiums:0,care:0,benefits:0});});
test('projected healthcare totals reconcile',()=>{const q=sustainability({...input,healthcare:h});const x=q.rows.at(-1);assert.equal(x.healthcarePaid,72000);assert.equal(x.carePaid,240000);assert.equal(x.careBenefits,60000);assert.equal(x.accessible,388000);assert.deepEqual(compareReturns({...input,healthcare:h}).withReturn,q);});
test('benefit capped, inflation and invalid age ranges',()=>{assert.equal(healthcareMonth({...h,careBenefit:99999},60,12).benefits,20000);assert.equal(healthcareMonth({...h,medicalInflation:10},60,12).medical,1100);assert.throws(()=>validateHealthcare({...h,careEnd:59}));assert.throws(()=>validateHealthcare({...h,medical:-1}));});

```
