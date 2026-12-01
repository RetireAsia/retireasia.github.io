export function projectAsset({balance=0,monthly=0,annualReturn=0,annualIncrease=0,years=0}) {
 for(const n of [balance,monthly,annualReturn,annualIncrease,years]) if(!Number.isFinite(n)) throw new Error('Invalid number');
 if(balance<0||monthly<0||annualReturn<=-100||annualIncrease<=-100||years<0||years>100||!Number.isInteger(years*12)) throw new Error('Invalid assumptions');
 const r=Math.pow(1+annualReturn/100,1/12); let value=balance, contributed=balance; const forecast=[{month:0,value,contributed}];
 for(let m=1;m<=years*12;m++){const c=monthly*Math.pow(1+annualIncrease/100,Math.floor((m-1)/12)); value=value*r+c; contributed+=c; if(!Number.isFinite(value)||!Number.isFinite(contributed)) throw new Error('Projection overflow'); if(m%12===0||m===years*12)forecast.push({month:m,value,contributed});}
 return {value,contributed,growth:value-contributed,forecast};
}
export function projectWealth(assets,years,retirementDebt=0){if(!Number.isFinite(retirementDebt)||retirementDebt<0)throw new Error('Invalid debt');const ids=new Set();const results=assets.map(a=>{if(!a.id||ids.has(a.id)||!['cash','deposit','investment','pera','insurance','other'].includes(a.type))throw new Error('Invalid or duplicate asset');ids.add(a.id);return {id:a.id,...projectAsset({...a,years})};});const gross=results.reduce((s,a)=>s+a.value,0);return {gross,retirementDebt,net:gross-retirementDebt,assets:results};}
