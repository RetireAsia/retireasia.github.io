import {test} from 'node:test';import assert from 'node:assert/strict';import {contributionRate,npsContribution,normalPensionAge,pensionScenario,annualDC} from './pension.mjs';
test('reform schedule',()=>{assert.equal(contributionRate(2026),9.5);assert.equal(contributionRate(2033),13);assert.equal(contributionRate(2040),13)});
test('employee split',()=>{assert.deepEqual(npsContribution({income:4000000}),{base:4000000,rate:9.5,total:380000,member:190000,employer:190000})});
test('income limits and rounding',()=>{assert.equal(npsContribution({income:100000}).base,410000);assert.equal(npsContribution({income:9000000}).base,6590000);assert.equal(npsContribution({income:4000999}).base,4000000)});
test('individual contribution',()=>assert.equal(npsContribution({income:4000000,type:'individual'}).member,380000));
test('birth cohorts',()=>assert.deepEqual([1952,1953,1957,1961,1965,1969,1986].map(normalPensionAge),[60,61,62,63,64,65,65]));
test('minimum coverage',()=>{assert.equal(pensionScenario({birthYear:1986,coverageMonths:119,monthlyEstimate:1000000}).monthly,0);assert.equal(pensionScenario({birthYear:1986,coverageMonths:120,monthlyEstimate:1000000}).monthly,1000000)});
test('DC annual minimum',()=>assert.equal(annualDC(48000000),4000000));
test('invalid input',()=>assert.throws(()=>npsContribution({income:-1})));
