import {ASSET_KEYS} from './assets.mjs';
export function drawdown({assets={},monthlyExpense,monthlyIncome=0,inflation=0,years,order=ASSET_KEYS,zeroReturns=false}){
 if(!Number.isInteger(years)||years<1||years>100||![monthlyExpense,monthlyIncome,inflation].every(Number.isFinite)||monthlyExpense<0||monthlyIncome<0||inflation<=-100||!Array.isArray(order)||order.length!==4||new Set(order).size!==4||order.some(k=>!ASSET_KEYS.includes(k))||Object.keys(assets).some(k=>!ASSET_KEYS.includes(k)))throw new RangeError('Invalid drawdown');
 const accounts=Object.fromEntries(ASSET_KEYS.map(k=>{const {balance=0,annualReturn=0}=assets[k]??{};if(![balance,annualReturn].every(Number.isFinite)||balance<0||annualReturn<=-100)throw new RangeError('Invalid asset');return [k,{balance,rate:zeroReturns?1:(1+annualReturn/100)**(1/12)}]}));
 let shortfall=0,firstShortfall=null,expense=monthlyExpense;const inf=(1+inflation/100)**(1/12);
 const snapshot=year=>{const balances=Object.fromEntries(ASSET_KEYS.map(k=>[k,accounts[k].balance])),total=Object.values(balances).reduce((a,b)=>a+b,0);if(![total,shortfall,expense].every(Number.isFinite))throw new RangeError('Overflow');return {year,balances,total,shortfall};};
 const rows=[snapshot(0)];for(let m=0;m<years*12;m++){for(const k of ASSET_KEYS)accounts[k].balance*=accounts[k].rate;let need=expense-monthlyIncome;if(need<0){accounts.bank.balance-=need;need=0;}for(const k of order){const take=Math.min(need,accounts[k].balance);accounts[k].balance-=take;need-=take;}if(need>1e-8&&firstShortfall===null)firstShortfall=m;shortfall+=need;expense*=inf;if((m+1)%12===0)rows.push(snapshot((m+1)/12));}
 return {rows,firstShortfall,monthsFunded:firstShortfall??years*12,shortfall};
}
export function compareDrawdown(input){return {withReturn:drawdown(input),withoutReturn:drawdown({...input,zeroReturns:true})};}
