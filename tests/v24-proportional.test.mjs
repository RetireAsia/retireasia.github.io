import test from 'node:test';
import assert from 'node:assert/strict';
await import('../shared/financial-chart.js');

const allocate=globalThis.RetireProportionalAllocation;
const opening={
 bank:400,unitTrust:300,shares:200,otherLiquid:100
};

test('ALLOC-01 Opening allocation',()=>{
 const r=allocate([{year:0,balance:1000}],opening)[0];
 assert.deepEqual(r.balances,opening);
});

test('ALLOC-02 Proportional depletion',()=>{
 const r=allocate([{year:1,balance:500}],opening)[0];
 assert.equal(r.balances.bank,200);
 assert.equal(r.balances.unitTrust,150);
});

test('ALLOC-03 Restricted capital preserved',()=>{
 const r=allocate([
  {year:0,balance:1500,accessible:1000,locked:500}
 ],opening)[0];
 assert.equal(r.locked,500);
 assert.equal(r.pooled,0);
});

test('ALLOC-04 Additional pooled funds',()=>{
 const r=allocate([{year:1,balance:1500}],opening)[0];
 assert.equal(r.pooled,500);
});

test('ALLOC-05 Zero capital',()=>{
 const r=allocate([{year:2,balance:0}],opening)[0];
 assert.equal(Object.values(r.balances)
  .reduce((a,b)=>a+b,0),0);
});

test('ALLOC-06 No personal opening capital',()=>{
 assert.equal(allocate([
  {year:0,balance:500}
 ],{})[0].pooled,500);
});

test('ALLOC-07 Monthly reconciliation',()=>{
 const rows=Array.from({length:121},(_,month)=>({
  month,balance:Math.max(0,1500-month*15)
 }));
 for(const r of allocate(rows,opening)){
  const sum=Object.values(r.balances)
    .reduce((a,b)=>a+b,0)+r.locked+r.pooled;
  assert.ok(Math.abs(sum-r.total)<1e-6);
 }
});

test('ALLOC-08 Reject inconsistent balances',()=>{
 assert.throws(()=>allocate([
  {year:0,balance:100,accessible:100,locked:50}
 ],opening));
});

test('ALLOC-09 Reject negative capital',()=>{
 assert.throws(()=>allocate([
  {year:0,balance:-1}
 ],opening));
});

test('ALLOC-10 Preserve monthly timing',()=>{
 const r=allocate([
  {month:0,balance:1000},
  {month:12,balance:500}
 ],opening);
 assert.equal(r[0].year,0);
 assert.equal(r[1].year,1);
});
