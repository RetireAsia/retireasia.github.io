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
