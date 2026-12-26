# korea — implementation evidence
V2.8 baseline 7b904ef; compiled 2026-12-26. Original external provenance, official URLs and effective dates pending. The following excerpts are repository test evidence, not independently verified statutory rules.

## korea/pension.test.mjs

Blob: 2b9f44fe2cf61fe56030f1949b3f0945ad9da383

```javascript
import {test} from 'node:test';import assert from 'node:assert/strict';import {contributionRate,npsContribution,normalPensionAge,pensionScenario,annualDC} from './pension.mjs';
test('reform schedule',()=>{assert.equal(contributionRate(2026),9.5);assert.equal(contributionRate(2033),13);assert.equal(contributionRate(2040),13)});
test('employee split',()=>{assert.deepEqual(npsContribution({income:4000000}),{base:4000000,rate:9.5,total:380000,member:190000,employer:190000})});
test('income limits and rounding',()=>{assert.equal(npsContribution({income:100000}).base,410000);assert.equal(npsContribution({income:9000000}).base,6590000);assert.equal(npsContribution({income:4000999}).base,4000000)});
test('individual contribution',()=>assert.equal(npsContribution({income:4000000,type:'individual'}).member,380000));
test('birth cohorts',()=>assert.deepEqual([1952,1953,1957,1961,1965,1969,1986].map(normalPensionAge),[60,61,62,63,64,65,65]));
test('minimum coverage',()=>{assert.equal(pensionScenario({birthYear:1986,coverageMonths:119,monthlyEstimate:1000000}).monthly,0);assert.equal(pensionScenario({birthYear:1986,coverageMonths:120,monthlyEstimate:1000000}).monthly,1000000)});
test('DC annual minimum',()=>assert.equal(annualDC(48000000),4000000));
test('invalid input',()=>assert.throws(()=>npsContribution({income:-1})));

```

## korea/wealth.test.mjs

Blob: 73e400ff5999ac726ffd34f96315ef5cf7286d22

```javascript
import {test} from 'node:test';import assert from 'node:assert/strict';import {projectDC,projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
const base={age:54,years:12,accessible:0,workplaceBalance:12000000,accessAge:55,claimAge:65,pension:1000000,monthlyExpense:1000000};
test('DC annual deposits',()=>assert.equal(projectDC({balance:0,annualWages:48000000,years:2}).balance,8000000));
test('DC growth and return',()=>assert.equal(projectDC({balance:100,annualWages:1200,growth:10,annualReturn:10,years:2}).balance,341));
test('cash savings',()=>assert.equal(projectAsset({balance:0,monthlySaving:100,annualReturn:0,years:1}).balance,1200));
test('access boundary',()=>{const q=sustainability(base);assert.equal(q.rows[1].accessible,12000000);assert.equal(q.rows[1].locked,0);assert.equal(q.preAccessGap,12000000);assert.equal(q.firstShortfall,0)});
test('pension starts at claim age',()=>assert.equal(sustainability(base).rows[12].pensionReceived,12000000));
test('returns comparison',()=>{const q=compareReturns({...base,age:65,accessible:100000000,annualReturn:4,monthlyExpense:0,pension:0});assert.ok(q.withReturn.rows[12].balance>q.withoutReturn.rows[12].balance)});
test('invalid access age',()=>assert.throws(()=>sustainability({...base,accessAge:54})));

```
