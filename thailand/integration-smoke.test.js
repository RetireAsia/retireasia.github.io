'use strict';
const assert = require('node:assert/strict');
const E = require('./engine.js');
const G = require('./eligibility.js');
const S = require('./statutory.js');

const p = E.projectPillar({openingBalance:100,annualContribution:10,annualReturn:10,years:2});
assert.equal(p.finalBalance,142);
assert.equal(p.totalContributions,20);
assert.equal(E.parseAmount('1,234','amount'),1234);
assert.throws(()=>E.projectPillar({openingBalance:-1,annualContribution:0,annualReturn:0,years:1}),RangeError);
const plan=E.projectPlan({currentAge:40,retirementAge:41,inflation:2,pillars:[
 {name:'employment',openingBalance:100,annualContribution:10,annualReturn:0},
 {name:'cash',openingBalance:50,annualContribution:0,annualReturn:0},
 {name:'investments',openingBalance:25,annualContribution:0,annualReturn:0}
]});
assert.equal(plan.total,185);
assert.equal(plan.pillars.length,3);
assert.equal(G.screenNSF({thaiCitizen:true,age:30,ssoOldAgeInsured:false,section40Option:1,providentFundMember:false,gpfMember:false}).eligibleForFurtherReview,true);
assert.equal(G.screenNSF({thaiCitizen:false,age:30}).eligibleForFurtherReview,false);
assert.equal(G.screenNSF({thaiCitizen:true,age:30,otherSpecifiedPublicPension:true}).eligibleForFurtherReview,false);
assert.equal(G.screenNSF({thaiCitizen:true,age:30,governmentEmployee:true}).eligibleForFurtherReview,false);
assert.equal(G.screenNSF({thaiCitizen:true,age:30,privateSchoolWelfareFundMember:true}).eligibleForFurtherReview,false);
assert.equal(G.screenNSF({thaiCitizen:true,age:30,formalEmployment:true}).eligibleForFurtherReview,false);
assert.equal(G.section39Screen({previousSection33Months:12,monthsSinceLeavingSection33:6,receivingSSODisabilityBenefit:false}).eligibleForFurtherReview,true);
assert.equal(G.section39Screen({previousSection33Months:11,monthsSinceLeavingSection33:7,receivingSSODisabilityBenefit:false}).eligibleForFurtherReview,false);
assert.equal(S.section33Pension({contributionMonths:180,averageLast60MonthWage:15000,age:55,insuredStatusEnded:true}).monthlyPensionTHB,3000);
assert.equal(S.section33Pension({contributionMonths:179,averageLast60MonthWage:15000,age:55,insuredStatusEnded:true}).eligible,false);
assert.equal(S.section40ContributionRecord({option:1,months:12}).monthlyContributionTHB,70);
assert.equal(S.section40ContributionRecord({option:2,months:12}).monthlyContributionTHB,100);
assert.equal(S.section40ContributionRecord({option:2,months:12}).illustrativeOldAgePrincipalBeforeAnnualReturnsTHB,600);
const s40opt3=S.section40ContributionRecord({option:3,months:180});
assert.equal(s40opt3.oldAgeTreatment,'pension_unmodelled');
assert.equal(s40opt3.benefitAmountCalculated,false);
assert.equal(s40opt3.illustrativeOldAgePrincipalBeforeAnnualReturnsTHB,null);
assert.equal(S.section40Eligibility({thaiCitizen:true,age:40,section33Or39Insured:false,gpfMember:false,otherPublicPensionMember:true}).eligibleForFurtherReview,false);
assert.equal(S.section40Eligibility({thaiCitizen:true,age:40,section33Or39Insured:false,gpfMember:false,publicOfficer:true}).eligibleForFurtherReview,false);
assert.throws(()=>S.section40ContributionRecord({option:1,months:12,monthlyAdditionalSavingsTHB:1}),RangeError);
assert.equal(S.nsfProjection({currentAge:30,annualMemberDeposit:1000,years:1,annualReturn:0}).totalGovernmentMatchingTHB,500);
assert.equal(S.averageLast60Wages(Array(60).fill(10000)),10000);
assert.throws(()=>S.averageLast60Wages([10000]),RangeError);
assert.equal(S.providentFundProjection({monthlySalary:30000,employeeRatePercent:5,employerRatePercent:5,years:1,annualReturn:0}).totalEmployeeContributionsTHB,18000);
assert.equal(S.providentFundProjection({monthlySalary:30000,employeeRatePercent:1,employerRatePercent:0,years:1,annualReturn:0}).totalEmployeeContributionsTHB,3600);
assert.equal(S.retirementDrawdown({openingBalance:1000,monthlyExpense:100,monthlyPension:0,annualReturn:0,annualInflation:0,maxYears:1}).depletedAtMonth,10);
assert.throws(()=>S.section40ContributionRecord({option:4,months:12}),RangeError);
console.log('Thailand integration smoke tests passed: 32 assertions');
