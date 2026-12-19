import test from 'node:test';
import assert from 'node:assert/strict';
import {createRequire} from 'node:module';

import {
  contributionRate,
  normalPensionAge,
  pensionScenario,
  annualDC
} from '../korea/pension.mjs';

import {
  projectAsset
} from '../hong-kong/wealth.mjs';

import {
  sustainability as hk
} from '../hong-kong/longevity.mjs';

import {
  sustainability as tw
} from '../taiwan/longevity.mjs';

import {
  sustainability as kr
} from '../korea/longevity.mjs';

import {
  longevity as ph
} from '../philippines/longevity.mjs';

import {
  retirementLongevity as vn
} from '../vietnam/longevity.mjs';

const require=createRequire(import.meta.url);
const CPF=require('../cpf.js');
const BPJS=require('../bpjs.js');
const TH=require('../thailand/engine.js');

const near=(a,b)=>{
  assert.ok(Math.abs(a-b)<0.001,
    `Expected ${b}, received ${a}`);
};

test('SG-04 CPF age 40 contribution',()=>{
  const r=CPF.contribution(40,5000,2026);
  assert.ok(r && typeof r==='object');
  assert.throws(()=>CPF.contribution(40,-5000,2026));
});

test('ID-04 BPJS retirement age schedule',()=>{
  assert.equal(BPJS.retirementAge(2026),59);
  assert.equal(BPJS.retirementAge(2028),60);
  assert.equal(BPJS.retirementAge(2050),65);
});

test('TH-01 Zero-return pillar projection',()=>{
  const r=TH.projectPillar({
    openingBalance:100000,
    annualContribution:12000,
    annualReturn:0,
    years:5
  });
  near(r.finalBalance,160000);
});

test('TH-02 Compound pillar growth',()=>{
  const r=TH.projectPillar({
    openingBalance:100000,
    annualContribution:0,
    annualReturn:5,
    years:2
  });
  near(r.finalBalance,110250);
});

test('KR-01 NPS contribution rate schedule',()=>{
  near(contributionRate(2026),9.5);
  near(contributionRate(2033),13);
  near(contributionRate(2040),13);
});

test('KR-02 Normal pension age',()=>{
  assert.equal(normalPensionAge(1950),60);
  assert.equal(normalPensionAge(1969),65);
});

test('KR-03 Minimum pension coverage',()=>{
  assert.equal(pensionScenario({
    birthYear:1970,
    coverageMonths:119,
    monthlyEstimate:1000000
  }).monthly,0);

  assert.equal(pensionScenario({
    birthYear:1970,
    coverageMonths:120,
    monthlyEstimate:1000000
  }).monthly,1000000);
});

test('KR-04 Annual DC contribution',()=>{
  near(annualDC(60000000),5000000);
});

test('HK-01 Asset projection returns result',()=>{
  const r=projectAsset({
    balance:100000,
    monthlySaving:1000,
    annualReturn:0,
    years:5
  });
  assert.ok(r && typeof r==='object');
});

const cases=[
  ['HK',hk,{
    age:60,years:10,
    accessible:120000,mpf:0,
    monthlyExpense:1000
  }],
  ['TW',tw,{
    age:60,years:10,
    accessible:120000,laborBalance:0,
    claimAge:65,pension:0,
    monthlyExpense:1000
  }],
  ['KR',kr,{
    age:60,years:10,
    accessible:120000,workplaceBalance:0,
    accessAge:60,claimAge:65,pension:0,
    monthlyExpense:1000
  }],
  ['PH',ph,{
    capital:120000,withdrawal:1000,
    age:60,years:10
  }],
  ['VN',vn,{
    balance:120000,monthlyExpenses:1000,
    retirementAge:60,years:10
  }]
];

for(const [market,fn,input] of cases){
  test(`${market} Sustainability engine executes`,()=>{
    const r=fn(input);
    assert.ok(r && typeof r==='object');
    assert.ok(Array.isArray(r.rows));
    assert.ok(r.rows.length>0);

    near(r.rows.at(-1).balance,0);

    if(market==='PH'){
      near(r.rows[0].opening,120000);
      near(r.rows[0].balance,119000);
      assert.equal(r.rows.length,120);
    }else{
      near(r.rows[0].balance,120000);
    }

    if(market!=='VN'){
      assert.equal(r.firstShortfall,null);
      assert.equal(r.monthsFunded,market==='PH'?null:120);
    }


    console.log(
      'REGIONAL_RESULT',
      market,
      JSON.stringify({
        keys:Object.keys(r),
        opening:r.rows[0],
        closing:r.rows.at(-1)
      })
    );
  });
}
