import {healthcareMonth} from '../shared/healthcare.mjs';
import {pension} from './pension.mjs';
import {projectAssets,ASSET_KEYS} from '../shared/assets.mjs';
import {compareDrawdown} from '../shared/drawdown.mjs';
export function retirement({age,retire,years,assets={},pensionInput,monthlyExpense,otherIncome=0,inflation=0,healthcare=null}){
 if(![age,retire,years].every(Number.isInteger)||age<18||retire<age||retire>85||years<1||years>100||!Number.isFinite(otherIncome)||otherIncome<0)throw new RangeError('Invalid retirement scenario');
 const p=pension(pensionInput),wealth=projectAssets({assets,years:retire-age});
 const input={assets:Object.fromEntries(ASSET_KEYS.map(k=>[k,{balance:wealth.balances[k],annualReturn:assets[k]?.annualReturn??0}])),years,monthlyExpense,monthlyIncome:p.monthly,otherIncome,inflation,healthcare,retirementAge:retire,incomeStartMonths:Math.max(0,(p.claimAge-retire)*12)};
 const scenarios=compareDrawdown(input);
 const bridgeMonths=Math.min(years*12,input.incomeStartMonths);
 // Calculate exact bridge shortfall with a monthly ledger using identical return and expense conventions.
 let balances={...wealth.balances},expense=monthlyExpense,bridgeShortfall=0;
 for(let m=0;m<bridgeMonths;m++){const h=healthcare?healthcareMonth(healthcare,retire,m):null;let need=expense-otherIncome+(h?h.medical+h.premiums+h.care-h.benefits:0);for(const k of ASSET_KEYS)balances[k]*=(1+(assets[k]?.annualReturn??0)/100)**(1/12);if(need<0){balances.bank-=need;need=0;}for(const k of ASSET_KEYS){const take=Math.min(need,balances[k]);balances[k]-=take;need-=take;}bridgeShortfall+=need;expense*=(1+inflation/100)**(1/12);}
 return {pension:p,wealth,...scenarios,bridgeMonths,bridgeShortfall,realWealth:wealth.total/(1+inflation/100)**(retire-age)};
}
