import test from 'node:test';
import assert from 'node:assert/strict';

import {
  drawdown,
  compareDrawdown
} from '../shared/drawdown.mjs';

import {
  createProjectionLink,
  eligibleCapital,
  retirementCalendar,
  singaporeBenefits,
  indonesiaBenefits,
  readStatutoryProjection,
  combineRetirementCapital
} from '../shared/projection-link.mjs';

const near=(actual,expected)=>{
  assert.ok(
    Math.abs(actual-expected)<0.0001,
    `Expected ${expected}, received ${actual}`
  );
};

const base={
  assets:{bank:{balance:120000,annualReturn:0}},
  monthlyExpense:1000,
  years:10
};

test('FIN-01 Zero-return depletion',()=>{
  const r=drawdown(base);
  near(r.rows.at(-1).total,0);
  assert.equal(r.monthsFunded,120);
});

test('FIN-02 Compound annual growth',()=>{
  const r=drawdown({
    assets:{bank:{balance:100000,annualReturn:5}},
    monthlyExpense:0,years:2
  });
  near(r.rows.at(-1).total,110250);
});

test('FIN-03 Inflation increases withdrawals',()=>{
  const a=drawdown({...base,years:2});
  const b=drawdown({...base,years:2,inflation:3});
  assert.ok(b.rows.at(-1).total<a.rows.at(-1).total);
});

test('FIN-04 First funding shortfall',()=>{
  const r=drawdown({...base,years:11});
  assert.equal(r.firstShortfall,120);
  near(r.shortfall,12000);
});

test('FIN-05 Restricted capital unavailable',()=>{
  const r=drawdown({
    assets:{},
    monthlyExpense:1000,
    statutoryBalance:120000,
    accessMonths:60,
    years:10
  });
  assert.equal(r.firstShortfall,0);
  near(r.rows[0].accessible,0);
  near(r.rows[0].locked,120000);
  near(r.rows[5].locked,0);
});

test('FIN-06 Multiple statutory releases',()=>{
  const r=drawdown({
    assets:{bank:{balance:60000}},
    monthlyExpense:1000,
    statutoryBalance:120000,
    statutoryTranches:[
      {balance:60000,month:60},
      {balance:60000,month:120}
    ],
    years:15
  });
  near(r.rows[0].locked,120000);
  near(r.rows[5].locked,60000);
  near(r.rows[10].locked,0);
  near(r.rows[15].total,0);
  assert.equal(r.firstShortfall,null);
});

test('FIN-07 Individual assets reconcile',()=>{
  const r=drawdown({
    assets:{
      bank:{balance:10000},
      unitTrust:{balance:20000},
      shares:{balance:30000},
      otherLiquid:{balance:40000}
    },
    monthlyExpense:1000,
    years:1
  });
  near(r.rows[0].total,100000);
  near(r.rows[1].total,88000);
  near(r.rows[1].balances.bank,0);
  near(r.rows[1].balances.unitTrust,18000);
});

test('FIN-08 With and without investment returns',()=>{
  const r=compareDrawdown({
    assets:{bank:{balance:100000,annualReturn:5}},
    monthlyExpense:0,years:1
  });
  near(r.withReturn.rows.at(-1).total,105000);
  near(r.withoutReturn.rows.at(-1).total,100000);
});

test('FIN-09 Deferred pension commencement',()=>{
  const r=drawdown({
    assets:{bank:{balance:24000}},
    monthlyExpense:1000,
    monthlyIncome:1000,
    incomeStartMonths:12,
    years:2
  });
  near(r.rows[1].total,12000);
  near(r.rows[2].total,12000);
});

test('FIN-10 Invalid financial inputs rejected',()=>{
  assert.throws(()=>drawdown({...base,years:0}));
  assert.throws(()=>drawdown({...base,monthlyExpense:-1}));
  assert.throws(()=>drawdown({...base,inflation:-100}));
  assert.throws(()=>drawdown({
    ...base,statutoryBalance:100,
    statutoryTranches:[{balance:200,month:12}]
  }));
});

test('LINK-01 Projected values update',()=>{
  const p=createProjectionLink();
  p.update({capital:100000});
  p.update({capital:200000});
  assert.equal(p.snapshot().capital.value,200000);
});

test('LINK-02 Manual override preserved',()=>{
  const p=createProjectionLink();
  p.update({capital:100000});
  p.override('capital',150000);
  p.update({capital:200000});
  assert.equal(p.snapshot().capital.value,150000);
  assert.equal(p.snapshot().capital.source,'manual');
});

test('LINK-03 Restore projected value',()=>{
  const p=createProjectionLink();
  p.update({capital:200000});
  p.override('capital',150000);
  p.restore('capital');
  assert.equal(p.snapshot().capital.value,200000);
});

test('LINK-04 Invalid projection cleared',()=>{
  const p=createProjectionLink();
  p.update({capital:100000});
  p.update({capital:null});
  assert.equal(p.snapshot().capital,undefined);
});

test('LINK-05 Prevent duplicate asset IDs',()=>{
  assert.throws(()=>eligibleCapital([
    {id:'epf',accessible:100,restricted:200},
    {id:'epf',accessible:100,restricted:200}
  ]));
});

test('LINK-06 Accessible and restricted reconcile',()=>{
  assert.deepEqual(eligibleCapital([
    {id:'cash',accessible:50000,restricted:0},
    {id:'epf',accessible:10000,restricted:90000}
  ]),{
    accessible:60000,
    restricted:90000,
    total:150000
  });
});

test('LINK-07 Retirement calendar',()=>{
  assert.equal(retirementCalendar(40,60,2026),2046);
  assert.throws(()=>retirementCalendar(60,40,2026));
});

const cpf={oa:50000,sa:40000,ma:30000,ra:80000};

test('SG-01 CPF not automatically accessible',()=>{
  const r=singaporeBenefits(cpf);
  assert.equal(r.accessible,0);
  assert.equal(r.restricted,200000);
});

test('SG-02 Confirmed CPF withdrawal',()=>{
  const r=singaporeBenefits(cpf,{
    withdrawalConfirmed:true,
    confirmedWithdrawable:50000
  });
  assert.equal(r.accessible,50000);
  assert.equal(r.medicalBalance,30000);
  assert.equal(r.restricted,150000);
});

test('SG-03 MediSave excluded from withdrawal ceiling',()=>{
  assert.throws(()=>singaporeBenefits(cpf,{
    withdrawalConfirmed:true,
    confirmedWithdrawable:200000
  }));
});

const bpjs={
  jht:100000000,
  jp:50000000,
  pension:2000000,
  lump:50000000,
  months:180,
  eligible:true
};

test('ID-01 JP pension excludes alternative lump sum',()=>{
  const r=indonesiaBenefits(bpjs,{
    jhtWithdrawalConfirmed:true,
    jpPaymentConfirmed:true
  });
  assert.equal(r.accessible,100000000);
  assert.equal(r.monthlyPension,2000000);
  assert.equal(r.jpLump,0);
});

test('ID-02 JP lump sum excludes monthly pension',()=>{
  const r=indonesiaBenefits({...bpjs,months:179},{
    jpPaymentConfirmed:true
  });
  assert.equal(r.accessible,50000000);
  assert.equal(r.monthlyPension,0);
});

test('ID-03 Ineligible JP benefit excluded',()=>{
  const r=indonesiaBenefits({...bpjs,eligible:false},{
    jpPaymentConfirmed:true
  });
  assert.equal(r.accessible,0);
  assert.equal(r.monthlyPension,0);
});

test('LINK-08 Missing statutory projection',()=>{
  assert.equal(readStatutoryProjection('sg',{},{}),null);
  assert.equal(readStatutoryProjection('id',{},{}),null);
});

test('LINK-09 Personal and statutory capital combined',()=>{
  assert.deepEqual(combineRetirementCapital({
    personalSavings:100000,
    statutoryCapital:50000,
    personalPension:500,
    statutoryPension:1000
  }),{savings:150000,pension:1500});
});

test('LINK-10 Negative capital rejected',()=>{
  assert.throws(()=>combineRetirementCapital({
    personalSavings:-1,statutoryCapital:100
  }));
});
