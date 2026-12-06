(function(root){'use strict';
function retirementAge(year){return Math.min(65,56+Math.max(0,Math.floor((year-2016)/3)));}
function project(p){const {age,birthMonth=1,years,wage,growth,jhtBalance,jhtReturn,jpBalance,jpReturn,months,historicalWage,ceiling,ceilingGrowth,indexation,benefitGrowth,gapMonthsPerYear=0}=p;
if(!Object.values(p).every(Number.isFinite)||Object.values(p).some(x=>x<0)||!Number.isInteger(age)||age<18||age>65||!Number.isInteger(birthMonth)||birthMonth<1||birthMonth>12||!Number.isInteger(years)||years<1||age+years>66||!Number.isInteger(months)||months>(age-18)*12||!Number.isInteger(gapMonthsPerYear)||gapMonthsPerYear<0||gapMonthsPerYear>11||wage<=0||ceiling<=0||(months>0&&historicalWage<=0)||[growth,jhtReturn,jpReturn,ceilingGrowth,indexation,benefitGrowth].some(x=>x>30))throw Error('Check inputs: age 18–65, birth month 1–12, positive salary and ceiling, rates 0–30%, valid contribution history.');
let jht=jhtBalance,jp=jpBalance,n=months,weighted=months*historicalWage,je=0,jr=0,pe=0,pr=0;const rows=[];
for(let y=0;y<years;y++){const year=2026+y,salary=wage*(1+growth/100)**y;let ji=0,pi=0,eligible=false;for(let m=0;m<12;m++){const attainedAge=age+y+(m>=birthMonth-1?1:0);const cap=ceiling*(1+ceilingGrowth/100)**y;const base=Math.min(salary,cap);const jhtGain=jht*((1+jhtReturn/100)**(1/12)-1);jht+=jhtGain;ji+=jhtGain;
const jpRetirementAge=retirementAge(year);const contributionPaused=m<gapMonthsPerYear;if(!contributionPaused){jht+=salary*.057;je+=salary*.02;jr+=salary*.037;}
if(attainedAge<jpRetirementAge){const jpGain=jp*((1+jpReturn/100)**(1/12)-1);jp+=jpGain;pi+=jpGain;if(!contributionPaused){jp+=base*.03;pe+=base*.01;pr+=base*.02;weighted=weighted*(1+indexation/100)**(1/12)+base;n++;}}else{eligible=true;}}
const avg=n?weighted/n:0,raw=.01*n/12*avg,scale=(1+benefitGrowth/100)**(y+1);const pension=eligible&&n>=180?Math.max(411400*scale,Math.min(4932300*scale,raw)):0;rows.push({year,age:age+y+1,birthMonth,jht,je,jr,ji,jp,pe,pr,pi,months:n,average:avg,pension,lump:eligible&&n<180?jp:0,eligible});}return rows;}

function retirementSustainability({savings,monthlyExpense,monthlyPension=0,annualInflation=0,annualReturn=0,years=40,healthcare=null,retirementAge=60}){
 const vals=[savings,monthlyExpense,monthlyPension,annualInflation,annualReturn,years];
 if(!vals.every(Number.isFinite)||savings<0||monthlyExpense<0||monthlyPension<0||annualInflation<0||annualInflation>30||annualReturn<0||annualReturn>30||!Number.isInteger(years)||years<1||years>80)throw Error('Invalid retirement sustainability inputs.');
 const api=healthcare?(typeof module!=='undefined'?require('./shared/healthcare-classic.js'):root.RetireHealthcare):null,care=api?api.validateHealthcare(healthcare):null;if(care&&(!Number.isFinite(retirementAge)||retirementAge<18||retirementAge>100))throw Error('Invalid retirement age');
 let balance=savings,depletedAt=null;const rows=[];
 for(let m=1;m<=years*12;m++){const inflation=(1+annualInflation/100)**((m-1)/12);const h=care?api.healthcareMonth(care,retirementAge,m-1):null;const expense=monthlyExpense*inflation+(h?h.medical+h.premiums+h.care-h.benefits:0);const pension=monthlyPension*inflation;const investmentGain=balance*((1+annualReturn/100)**(1/12)-1);balance=Math.max(0,balance+investmentGain+pension-expense);if(balance===0&&depletedAt===null)depletedAt=m; if(m%12===0)rows.push({year:m/12,balance,annualExpense:expense*12,annualPension:pension*12,annualShortfall:Math.max(0,expense-pension)*12});}
 return {rows,depletedAtMonths:depletedAt,depletedAtYears:depletedAt===null?null:depletedAt/12,endingBalance:balance};
}
function jhtPartialClaim({balance,membershipMonths,claimType,previouslyClaimed=false}){
 if(!Number.isFinite(balance)||balance<0||!Number.isInteger(membershipMonths)||membershipMonths<0||!['retirement_preparation','housing'].includes(claimType)||typeof previouslyClaimed!=='boolean') throw Error('Invalid JHT partial-claim inputs.');
 if(membershipMonths<120) return {eligible:false,rate:claimType==='housing'?.30:.10,maximumAmount:0,remainingBalance:balance,reason:'At least 10 years (120 months) of JHT membership is required.'};
 if(previouslyClaimed) return {eligible:false,rate:claimType==='housing'?.30:.10,maximumAmount:0,remainingBalance:balance,reason:'The partial JHT benefit is limited to one claim during membership.'};
 const rate=claimType==='housing'?.30:.10,maximumAmount=balance*rate;
 return {eligible:true,rate,maximumAmount,remainingBalance:balance-maximumAmount,reason:'Illustrative statutory maximum; actual approval and amount depend on BPJS verification and supporting documents.'};
}
const api={project,retirementAge,jhtPartialClaim,retirementSustainability};if(typeof module!=='undefined')module.exports=api;else root.BPJS=api;})(globalThis);
