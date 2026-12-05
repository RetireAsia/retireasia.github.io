export const ASSET_KEYS=Object.freeze(['bank','unitTrust','shares','otherLiquid']);
export function projectAssets({assets={},years}){
 if(!Number.isInteger(years)||years<0||years>100||!assets||typeof assets!=='object'||Array.isArray(assets)||Object.keys(assets).some(k=>!ASSET_KEYS.includes(k)))throw new RangeError('Invalid asset projection');
 const entries=ASSET_KEYS.map(key=>{const {balance=0,monthlySaving=0,annualReturn=0}=assets[key]??{};if(![balance,monthlySaving,annualReturn].every(Number.isFinite)||balance<0||monthlySaving<0||annualReturn<=-100)throw new RangeError('Invalid '+key);return {key,balance,monthlySaving,rate:(1+annualReturn/100)**(1/12),contributions:0};});
 const snapshot=year=>{const balances=Object.fromEntries(entries.map(e=>[e.key,e.balance])),total=entries.reduce((s,e)=>s+e.balance,0),contributions=entries.reduce((s,e)=>s+e.contributions,0);if(![total,contributions].every(Number.isFinite))throw new RangeError('Asset overflow');return {year,balances,total,contributions};};
 const rows=[snapshot(0)];for(let y=1;y<=years;y++){for(let m=0;m<12;m++)for(const e of entries){e.balance=e.balance*e.rate+e.monthlySaving;e.contributions+=e.monthlySaving;}rows.push(snapshot(y));}return { ...rows.at(-1),rows};
}
