import test from 'node:test';import assert from 'node:assert/strict';import {drawdown,compareDrawdown} from './drawdown.mjs';
test('cash first then shares',()=>{const x=drawdown({years:1,monthlyExpense:100,assets:{bank:{balance:600},shares:{balance:1000}}});assert.equal(x.rows[1].balances.bank,0);assert.equal(x.rows[1].balances.shares,400);});
test('first unfunded month',()=>{const x=drawdown({years:1,monthlyExpense:100,assets:{bank:{balance:300}}});assert.equal(x.monthsFunded,3);assert.equal(x.shortfall,900);});
test('surplus income saved',()=>assert.equal(drawdown({years:1,monthlyExpense:100,monthlyIncome:200}).rows[1].total,1200));
test('independent returns',()=>{const x=compareDrawdown({years:1,monthlyExpense:0,assets:{bank:{balance:100,annualReturn:2},shares:{balance:100,annualReturn:10}}});assert.ok(Math.abs(x.withReturn.rows[1].total-212)<1e-8);assert.equal(x.withoutReturn.rows[1].total,200);});
test('inflation increases spending',()=>assert.ok(drawdown({years:1,monthlyExpense:100,inflation:12}).shortfall>1200));
test('reject duplicate withdrawal order',()=>assert.throws(()=>drawdown({years:1,monthlyExpense:100,order:['bank','bank','shares','otherLiquid']})));

test('locked EPF cannot fund early spending',()=>{const x=drawdown({years:2,monthlyExpense:100,statutoryBalance:5000,accessMonths:12});assert.equal(x.monthsFunded,0);assert.equal(x.rows[1].shortfall,1200);assert.equal(x.rows[2].statutoryAvailable,3800);});
test('accessible EPF funds spending after liquid assets',()=>{const x=drawdown({years:1,monthlyExpense:100,statutoryBalance:2000,assets:{bank:{balance:600}}});assert.equal(x.rows[1].statutoryAvailable,1400);assert.equal(x.shortfall,0);});

test('pension begins after delay and increases annually',()=>{const x=drawdown({years:3,monthlyExpense:100,monthlyIncome:100,incomeStartMonths:12,incomeGrowth:10});assert.equal(x.rows[1].shortfall,1200);assert.equal(x.rows[2].shortfall,1200);assert.ok(Math.abs(x.rows[3].balances.bank-120)<1e-7);});

test('annual expense escalation matches annual pension escalation',()=>{const x=drawdown({years:2,monthlyExpense:100,monthlyIncome:100,inflation:10,incomeGrowth:10,annualExpenseSteps:true});assert.ok(x.shortfall<1e-7);});

test('four assets and statutory balance reconcile',()=>{const x=drawdown({years:1,monthlyExpense:100,assets:{bank:{balance:300},unitTrust:{balance:400},shares:{balance:500},otherLiquid:{balance:600}},statutoryBalance:1000,accessMonths:12});assert.equal(x.rows[0].total,2800);assert.equal(x.rows[0].accessible,1800);assert.equal(x.rows[1].total,1600);assert.equal(x.rows[1].accessible,1600);assert.equal(x.shortfall,0);});
test('other income before pension in both scenarios',()=>{const x=compareDrawdown({years:2,monthlyExpense:100,monthlyIncome:80,otherIncome:20,incomeStartMonths:12});for(const s of [x.withReturn,x.withoutReturn]){assert.equal(s.rows[1].shortfall,960);assert.equal(s.rows[2].shortfall,960);}});
