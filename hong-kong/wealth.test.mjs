import test from 'node:test';import assert from 'node:assert/strict';import {projectAsset} from './wealth.mjs';import {sustainability,compareReturns} from './longevity.mjs';
test('asset deposits',()=>assert.equal(projectAsset({balance:1000,monthlySaving:100,annualReturn:0,years:2}).balance,3400));
const base={age:60,years:10,accessible:60000,mpf:600000,monthlyExpense:1000};
test('bridge exactly funded',()=>assert.equal(sustainability(base).firstShortfall,null));
test('locked assets cannot fund early gap',()=>assert.equal(sustainability({...base,accessible:12000}).firstShortfall,12));
test('age 65 immediate access',()=>assert.equal(sustainability({...base,age:65,accessible:0}).rows[0].accessible,600000));
test('zero return comparison',()=>{const a=compareReturns({...base,annualReturn:4});assert.equal(a.withoutReturn.rows[10].balance,540000);assert.ok(a.withReturn.rows[10].balance>a.withoutReturn.rows[10].balance);});
test('invalid horizon',()=>assert.throws(()=>sustainability({...base,years:0})));
