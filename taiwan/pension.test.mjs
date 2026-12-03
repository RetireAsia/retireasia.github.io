import test from 'node:test';import assert from 'node:assert/strict';import {laborContribution,insurancePension} from './pension.mjs';
test('6 percent employer and voluntary',()=>assert.deepEqual(laborContribution(40000,6,6),{employer:2400,employee:2400,total:4800}));
test('voluntary cap',()=>assert.throws(()=>laborContribution(40000,6,7)));
const base={insuredSalary:40000,coverageMonths:360,birthYear:1970,claimAgeMonths:780};
test('higher formula',()=>assert.equal(insurancePension(base).monthly,18600));
test('early and delayed',()=>{assert.equal(insurancePension({...base,claimAgeMonths:720}).monthly,14880);assert.equal(insurancePension({...base,claimAgeMonths:840}).monthly,22320)});
test('minimum coverage and age',()=>{assert.equal(insurancePension({...base,coverageMonths:179}).eligible,false);assert.equal(insurancePension({...base,claimAgeMonths:719}).eligible,false)});
test('birth cohort',()=>assert.equal(insurancePension({...base,birthYear:1958}).normalAge,61));
