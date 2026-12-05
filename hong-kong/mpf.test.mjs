import test from 'node:test';
import assert from 'node:assert/strict';
import {contribution,projectMPF} from './mpf.mjs';
for(const [income,member,employer] of [[0,0,0],[7000,0,350],[7100,355,355],[30000,1500,1500],[40000,1500,1500]]) test('employee '+income,()=>{const c=contribution(income);assert.equal(c.member,member);assert.equal(c.employer,employer);});
test('self employed',()=>{assert.equal(contribution(7000,'self').total,0);assert.equal(contribution(40000,'self',500).total,2000);});
test('zero return',()=>assert.equal(projectMPF({balance:10000,income:30000,annualReturn:0,years:2}).balance,82000));
test('invalid inputs',()=>{assert.throws(()=>contribution(-1));assert.throws(()=>contribution(10000,'invalid'));});

test('contribution breakdown reconciles',()=>{const x=projectMPF({balance:0,income:30000,voluntary:100,annualReturn:0,years:2});assert.equal(x.member,36000);assert.equal(x.employer,36000);assert.equal(x.voluntary,2400);assert.equal(x.contributions,x.member+x.employer+x.voluntary);});
