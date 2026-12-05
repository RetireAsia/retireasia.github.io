import {test} from 'node:test';import assert from 'node:assert/strict';import {projectDC,projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
const base={age:54,years:12,accessible:0,workplaceBalance:12000000,accessAge:55,claimAge:65,pension:1000000,monthlyExpense:1000000};
test('DC annual deposits',()=>assert.equal(projectDC({balance:0,annualWages:48000000,years:2}).balance,8000000));
test('DC growth and return',()=>assert.equal(projectDC({balance:100,annualWages:1200,growth:10,annualReturn:10,years:2}).balance,341));
test('cash savings',()=>assert.equal(projectAsset({balance:0,monthlySaving:100,annualReturn:0,years:1}).balance,1200));
test('access boundary',()=>{const q=sustainability(base);assert.equal(q.rows[1].accessible,12000000);assert.equal(q.rows[1].locked,0);assert.equal(q.preAccessGap,12000000);assert.equal(q.firstShortfall,0)});
test('pension starts at claim age',()=>assert.equal(sustainability(base).rows[12].pensionReceived,12000000));
test('returns comparison',()=>{const q=compareReturns({...base,age:65,accessible:100000000,annualReturn:4,monthlyExpense:0,pension:0});assert.ok(q.withReturn.rows[12].balance>q.withoutReturn.rows[12].balance)});
test('invalid access age',()=>assert.throws(()=>sustainability({...base,accessAge:54})));
