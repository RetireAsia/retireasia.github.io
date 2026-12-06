import {validateHealthcare,healthcareMonth} from '../shared/healthcare.mjs';
// Nominal monthly cash-flow projection; all monetary values in PHP.
export function projectRetirement({age=60,months=360,capital=0,expense=0,inflation=0,annualReturn=0,incomes=[],healthcare=null}={}) {
 const nonnegative=(v)=>Number.isFinite(v)&&v>=0;
 if(![age,capital,expense].every(nonnegative)||!Number.isInteger(months)||months<1||months>1200||![inflation,annualReturn].every(v=>Number.isFinite(v)&&v>-1&&v<=1)||!Array.isArray(incomes)) throw new RangeError('Invalid projection inputs');
 for(const i of incomes) if(!nonnegative(i.amount)||!Number.isInteger(i.start??0)||(i.start??0)<0||!Number.isInteger(i.end??months)||(i.end??months)<(i.start??0)||!['monthly','annual','once'].includes(i.frequency??'monthly')||!Number.isFinite(i.growth??0)||(i.growth??0)<=-1||(i.growth??0)>1) throw new RangeError('Invalid income');
 const care=healthcare?validateHealthcare(healthcare):null;
 let balance=capital, firstShortfall=null, firstDepletion=null, totalShortfall=0; const rows=[];
 const r=(1+annualReturn)**(1/12)-1;
 for(let m=0;m<months;m++){
  let income=0; for(const i of incomes){const start=i.start??0, t=m-start; if(t<0||m>=(i.end??months))continue;const f=i.frequency??'monthly';if(f==='once'&&t!==0||f==='annual'&&t%12!==0)continue;income+=i.amount*(1+(i.growth??0))**Math.floor(t/12);}
  const h=care?healthcareMonth(care,age,m):null;const spending=expense*(1+inflation)**Math.floor(m/12)+(h?h.medical+h.premiums+h.care-h.benefits:0), opening=balance, growth=balance*r;
  const available=opening+growth+income, paid=Math.min(spending,available), shortfall=Math.max(0,spending-paid);balance=Math.max(0,available-paid);
  if(balance===0&&firstDepletion===null)firstDepletion=age+m/12;
  if(shortfall>1e-8&&firstShortfall===null)firstShortfall=age+m/12;
  totalShortfall+=shortfall;rows.push({month:m,age:age+m/12,opening,growth,income,spending,paid,shortfall,balance});
 }
 return {balance,firstDepletion,firstShortfall,totalShortfall,rows};
}
