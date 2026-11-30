const assert=require('node:assert/strict'),{project,retirementAge}=require('./bpjs');const p={age:40,birthMonth:6,years:1,wage:10000000,growth:0,jhtBalance:0,jhtReturn:0,jpBalance:0,jpReturn:0,months:0,historicalWage:0,ceiling:10547400,ceilingGrowth:0,indexation:0,benefitGrowth:0};let r=project(p)[0];assert.equal(r.jht,6840000);assert.equal(r.jp,3600000);assert.equal(r.months,12);r=project({...p,wage:20000000})[0];assert.equal(r.jp,12*10547400*.03);assert.equal(retirementAge(2028),60);assert.equal(project({...p,age:58,birthMonth:12,years:1})[0].months,11);assert.equal(project({...p,age:58,birthMonth:1,years:1})[0].months,0);assert.equal(retirementAge(2043),65);r=project({...p,age:58,birthMonth:1,months:168,historicalWage:8000000,jpBalance:2500000})[0];assert.equal(r.months,168);assert.equal(r.pension,0);assert.ok(r.lump>0);r=project({...p,age:58,birthMonth:12,months:169,historicalWage:8000000})[0];assert.equal(r.months,180);assert.ok(r.pension>0);assert.equal(r.lump,0);assert.throws(()=>project({...p,wage:-1}));for(let age=18;age<=64;age++)for(let years=1;years<=65-age;years++){const rows=project({...p,age,years,jhtReturn:5,jpReturn:4,growth:3});let prev={jht:0,je:0,jr:0,jp:0,pe:0,pr:0};for(const x of rows){assert.ok(Math.abs(x.jht-prev.jht-(x.je-prev.je)-(x.jr-prev.jr)-x.ji)<1e-4);assert.ok(Math.abs(x.jp-prev.jp-(x.pe-prev.pe)-(x.pr-prev.pr)-x.pi)<1e-4);prev=x;}}console.log('BPJS: 1128 projection scenarios and boundary assertions passed');

const {jhtPartialClaim}=require('./bpjs');
let claim=jhtPartialClaim({balance:100000000,membershipMonths:120,claimType:'retirement_preparation'});assert.equal(claim.eligible,true);assert.equal(claim.maximumAmount,10000000);assert.equal(claim.remainingBalance,90000000);
claim=jhtPartialClaim({balance:100000000,membershipMonths:240,claimType:'housing'});assert.equal(claim.maximumAmount,30000000);assert.equal(claim.remainingBalance,70000000);
assert.equal(jhtPartialClaim({balance:100000000,membershipMonths:119,claimType:'housing'}).eligible,false);
assert.equal(jhtPartialClaim({balance:100000000,membershipMonths:240,claimType:'housing',previouslyClaimed:true}).eligible,false);
assert.throws(()=>jhtPartialClaim({balance:-1,membershipMonths:120,claimType:'housing'}));
console.log('JHT partial-claim eligibility and amount assertions passed.');
const {retirementSustainability}=require('./bpjs');
// A 3-month annual contribution gap should reduce JHT/JP contributions by exactly 25% in a one-year, no-growth case.
r=project({...p,gapMonthsPerYear:3})[0];assert.equal(r.jht,5130000);assert.equal(r.jp,2700000);assert.equal(r.months,9);
const sustainable=retirementSustainability({savings:100000000,monthlyExpense:1000000,monthlyPension:500000,annualInflation:0,annualReturn:0,years:20});assert.equal(sustainable.depletedAtMonths,200);assert.equal(sustainable.endingBalance,0);
const growing=retirementSustainability({savings:100000000,monthlyExpense:500000,monthlyPension:500000,annualInflation:0,annualReturn:0,years:5});assert.equal(growing.depletedAtMonths,null);assert.equal(growing.endingBalance,100000000);
assert.throws(()=>retirementSustainability({savings:-1,monthlyExpense:1,years:10}));
console.log('Contribution-gap and retirement-sustainability assertions passed.');

// 2026 BPJS-published JP wage ceiling applies consistently across the modeled year.
r=project({...p,wage:20000000,ceiling:10547400,ceilingGrowth:0})[0];assert.equal(r.jp,12*10547400*.03);
console.log('2026 JP wage ceiling regression passed.');
