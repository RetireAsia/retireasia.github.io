import test from 'node:test';import assert from 'node:assert/strict';import {pension} from './pension.mjs';
const base={qualifyingMonths:480,paidEquivalentMonths:480,employeeMonths:360,employeeAnnualEstimate:900000};
test('full basic',()=>assert.equal(pension(base).basic,847300));
test('eligibility',()=>assert.equal(pension({...base,qualifyingMonths:119,paidEquivalentMonths:119,employeeMonths:0}).monthly,0));
test('partial',()=>assert.equal(pension({...base,paidEquivalentMonths:240}).basic,423650));
test('early',()=>assert.equal(pension({...base,claimAge:60}).factor,.76));
test('late',()=>assert.ok(Math.abs(pension({...base,claimAge:75}).factor-1.84)<1e-10));
test('no employee coverage',()=>assert.equal(pension({...base,employeeMonths:0}).employee,0));
test('invalid',()=>assert.throws(()=>pension({...base,paidEquivalentMonths:481})));
