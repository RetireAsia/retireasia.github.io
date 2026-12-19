import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

import {
  validateHealthcare,
  healthcareMonth
} from '../shared/healthcare.mjs';

import {drawdown} from '../shared/drawdown.mjs';
import {pension} from '../japan/pension.mjs';
import {retirement} from '../japan/retirement.mjs';
import {longevity} from '../philippines/longevity.mjs';

const require=createRequire(import.meta.url);
const CPF=require('../cpf.js');

const near=(a,b)=>{
  assert.ok(Math.abs(a-b)<0.001,
    `Expected ${b}, received ${a}`);
};

const care={
  medical:200,
  medicalPremium:100,
  ltcPremium:50,
  medicalPremiumEnd:65,
  ltcPremiumEnd:70,
  careStart:70,
  careEnd:75,
  careCost:2000,
  careBenefit:500,
  medicalInflation:0,
  careInflation:0
};

test('CARE-01 Initial monthly healthcare costs',()=>{
  assert.deepEqual(healthcareMonth(care,60,0),{
    medical:200,premiums:150,care:0,benefits:0
  });
});

test('CARE-02 Medical premium ends at age 65',()=>{
  near(healthcareMonth(care,60,60).premiums,50);
});

test('CARE-03 Long-term care begins at age 70',()=>{
  assert.deepEqual(healthcareMonth(care,60,120),{
    medical:200,premiums:0,care:2000,benefits:500
  });
});

test('CARE-04 Long-term care ends at age 75',()=>{
  near(healthcareMonth(care,60,180).care,0);
  near(healthcareMonth(care,60,180).benefits,0);
});

test('CARE-05 Benefits cannot exceed care costs',()=>{
  const r=healthcareMonth({
    ...care,careBenefit:3000
  },70,0);
  near(r.benefits,2000);
});

test('CARE-06 Medical inflation',()=>{
  near(healthcareMonth({
    ...care,medicalInflation:5
  },60,12).medical,210);
});

test('CARE-07 Invalid healthcare rejected',()=>{
  assert.throws(()=>validateHealthcare({
    ...care,medical:-1
  }));
  assert.throws(()=>validateHealthcare({
    ...care,careEnd:69
  }));
});

test('CARE-08 Healthcare reduces retirement capital',()=>{
  const r=drawdown({
    assets:{bank:{balance:100000}},
    monthlyExpense:1000,
    years:1,
    retirementAge:60,
    healthcare:care
  });
  near(r.rows.at(-1).total,83800);
});

const jp={
  qualifyingMonths:480,
  paidEquivalentMonths:480,
  claimAge:65
};

test('JP-01 Full basic pension scenario',()=>{
  const r=pension(jp);
  assert.equal(r.eligible,true);
  near(r.basic,847300);
  near(r.monthly,847300/12);
});

test('JP-02 Minimum qualifying period',()=>{
  const r=pension({
    qualifyingMonths:119,
    paidEquivalentMonths:119
  });
  assert.equal(r.eligible,false);
  near(r.monthly,0);
});

test('JP-03 Early pension adjustment',()=>{
  near(pension({...jp,claimAge:60}).factor,0.76);
});

test('JP-04 Deferred pension adjustment',()=>{
  near(pension({...jp,claimAge:70}).factor,1.42);
});

test('JP-05 Retirement capital depletion',()=>{
  const r=retirement({
    age:60,retire:60,years:10,
    assets:{bank:{balance:120000}},
    pensionInput:{
      qualifyingMonths:0,
      paidEquivalentMonths:0,
      claimAge:65
    },
    monthlyExpense:1000
  });
  near(r.withReturn.rows.at(-1).total,0);
  assert.equal(r.withReturn.monthsFunded,120);
  near(r.bridgeShortfall,0);
});

test('JP-06 Pre-pension funding gap',()=>{
  const r=retirement({
    age:60,retire:60,years:10,
    assets:{bank:{balance:12000}},
    pensionInput:jp,
    monthlyExpense:1000
  });
  assert.equal(r.bridgeMonths,60);
  near(r.bridgeShortfall,48000);
  assert.equal(r.withReturn.firstShortfall,12);
});

test('SG-05 Exact CPF contribution',()=>{
  const r=CPF.contribution(40,5000,2026);
  near(r.total,1850);
  near(r.rate,37);
  near(r.oa+r.sa+r.ma+r.ra,1850);
});

test('SG-06 Ordinary wage ceiling',()=>{
  near(CPF.contribution(40,10000,2026).total,2960);
});

test('SG-07 Senior contribution rate scenario',()=>{
  near(CPF.contribution(58,5000,2026).total,1700);
  near(CPF.contribution(58,5000,2027).total,1775);
});

test('SG-08 Retirement account transfer reconciles',()=>{
  const r=CPF.routeAccounts(
    {oa:100000,sa:100000,ma:30000,ra:0},
    55,150000,80000,{},true
  );
  near(r.ra,150000);
  near(r.sa,0);
  near(r.oa,50000);
  near(r.ma,30000);
});

for(const [capital,funded,closing,shortfall] of [
  [119000,119,0,1000],
  [120000,null,0,0],
  [121000,null,1000,0],
  [240000,null,120000,0]
]){
  test(`PH Boundary capital ${capital}`,()=>{
    const r=longevity({
      capital,withdrawal:1000,
      age:60,years:10
    });
    assert.equal(r.monthsFunded,funded);
    near(r.rows.at(-1).balance,closing);
    near(r.totalShortfall,shortfall);
  });
}
