import test from 'node:test';import assert from 'node:assert/strict';import {projectLabor,projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
test('contribution accumulation',()=>{const x=projectLabor({balance:10000,wage:40000,voluntaryRate:6,years:2});assert.equal(x.balance,125200);assert.equal(x.employer,57600);assert.equal(x.employee,57600)});
test('cash accumulation',()=>assert.equal(projectAsset({balance:1000,monthlySaving:100,annualReturn:0,years:2}).balance,3400));
const base={age:58,years:10,accessible:24000,laborBalance:60000,claimAge:65,pension:1000,monthlyExpense:1000};
test('account unlock at 60',()=>{const x=sustainability(base);assert.equal(x.rows[2].locked,0);assert.equal(x.rows[2].accessible,60000);assert.equal(x.firstShortfall,null);assert.equal(x.rows[10].pensionReceived,36000)});
test('pre account gap',()=>{const x=sustainability({...base,accessible:12000});assert.equal(x.firstShortfall,12);assert.equal(x.preAccountGap,12000)});
test('pension delayed',()=>{const x=sustainability({...base,claimAge:70});assert.equal(x.rows[10].pensionReceived,0);assert.equal(x.prePensionGap,36000)});
test('return comparison',()=>{const x=compareReturns({...base,annualReturn:4});assert.ok(x.withReturn.rows[10].balance>x.withoutReturn.rows[10].balance)});
test('invalid input',()=>assert.throws(()=>sustainability({...base,years:0})));
