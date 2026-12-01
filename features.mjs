export function parseMoney(s){if(!/^(?:\d+|\d{1,3}(?:,\d{3})+)(?:\.\d+)?$/.test(String(s).trim()))throw Error('Invalid amount');const n=Number(String(s).replaceAll(',',''));if(!Number.isFinite(n))throw Error('Invalid amount');return n;}
export const formatMoney=n=>n.toLocaleString('en-PH',{maximumFractionDigits:2});
export function annual(rows){const out=[];for(let i=0;i<rows.length;i+=12){const a=rows.slice(i,i+12);out.push([a[0].age,a.reduce((s,r)=>s+r.income,0),a.reduce((s,r)=>s+r.spending,0),a.reduce((s,r)=>s+r.shortfall,0),a.at(-1).balance]);}return out;}
export function event(name){if(!['country_selected','calculation_completed','export_completed'].includes(name))throw Error('Unknown event');return {event:name,country:'PH'};}
