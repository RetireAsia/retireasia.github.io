import {test} from 'node:test';
import assert from 'node:assert/strict';
import {pensionRate,normalRetirementAgeMonths,estimatePension} from './pension.mjs';
for(const [sex,years,expected] of [['male',14,null],['male',15,40],['male',19,44],['male',20,45],['male',35,75],['male',40,75],['female',14,null],['female',15,45],['female',20,55],['female',30,75],['female',40,75]]) test(sex+' '+years,()=>assert.equal(pensionRate(sex,years),expected));
test('2026 ages',()=>{assert.equal(normalRetirementAgeMonths('male',2026),738);assert.equal(normalRetirementAgeMonths('female',2026),684)});
test('age caps',()=>{assert.equal(normalRetirementAgeMonths('male',2040),744);assert.equal(normalRetirementAgeMonths('female',2040),720)});
test('eligible',()=>assert.equal(estimatePension({sex:'male',years:20,averageInsuredEarnings:10000000,retirementYear:2026,ageMonths:738}).monthlyPension,4500000));
test('underage',()=>assert.equal(estimatePension({sex:'male',years:20,averageInsuredEarnings:10000000,retirementYear:2026,ageMonths:737}).monthlyPension,null));
test('invalid inputs',()=>assert.throws(()=>pensionRate('male',15.5),RangeError));
