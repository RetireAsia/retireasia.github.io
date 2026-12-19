import {regularContribution,project} from './ph-pagibig.mjs';
import {contribution,basePension} from './ph-sss.mjs';
import {gsis} from './ph-gsis.mjs';
import {projectWealth} from './ph-wealth.mjs';
import {projectRetirement} from './ph-retirement.mjs';
export function dashboard(x){
 const {profile,salary,age,retire,expense,capital,monthly,rate,inflation,pension,amc,service,option,statutory}=x;
 if(!['private','government','self','ofw'].includes(profile)||![salary,age,retire,expense,capital,monthly,rate,inflation,pension,amc,service,statutory].every(Number.isFinite)||age<18||retire<age||retire>=95||[salary,expense,capital,monthly,pension,statutory].some(n=>n<0))throw Error('Invalid inputs');
 const wealthProjection=projectWealth([{id:'personal',type:'investment',balance:capital,monthly,annualReturn:rate},...['bank','unitTrust','shares'].map(id=>({id,type:'investment',balance:x[id+'Balance']??0,monthly:x[id+'Monthly']??0,annualReturn:x[id+'Rate']??0}))],retire-age);const wealth=wealthProjection.net;
 const g=profile==='government'?gsis({amc,months:service*12,age:retire,option}):null;
 const auto=profile==='private'&&x.autoSSS===1;
 const sss=auto?basePension({amsc:x.sssAMSC,service:x.sssYears,months:x.sssMonths,age:retire}):null;
 const months=(retire-age)*12;
 const c=profile==='private'?contribution(salary):null;
 const savings=x.autoSavings===1?{
 regular:project({opening:x.pagOpening,monthly:profile==='private'?Object.values(regularContribution(salary)).reduce((a,b)=>a+b,0):0,annualRate:x.pagRate,months}).balance,
 mp2:project({opening:x.mpOpening,monthly:x.mpMonthly,annualRate:x.mpRate,months,mp2:true,renew:true}).balance,
 booster:project({opening:x.boostOpening,monthly:c?.booster??0,annualRate:x.boostRate,months}).balance}:null;
 const incomes=g?(g.eligible?[{amount:g.lumpSum,frequency:'once'},{amount:g.pension,start:g.deferMonths}]:[]):(sss?(sss.eligible?[{amount:sss.pension},{amount:sss.pension,frequency:"annual",start:11}]:[]):[{amount:pension}]);
 const result=projectRetirement({age:retire,months:(95-retire)*12,capital:wealth+statutory+(savings?Object.values(savings).reduce((a,b)=>a+b,0):0),expense:expense*(1+inflation/100)**(retire-age),inflation:inflation/100,annualReturn:rate/100,incomes});
 return {wealth,wealthProjection,sss,savings,contributions:profile==='private'?contribution(salary):null,gsis:g,...result};
}
