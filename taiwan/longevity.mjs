import {validateHealthcare,healthcareMonth} from '../shared/healthcare.mjs';
export {validateHealthcare,healthcareMonth} from '../shared/healthcare.mjs';
export function sustainability({age,years,accessible,laborBalance,claimAge,pension,monthlyExpense,otherIncome=0,annualReturn=0,laborReturn=annualReturn,inflation=0,healthcare=null}){
 if(![age,years,accessible,laborBalance,claimAge,pension,monthlyExpense,otherIncome,annualReturn,laborReturn,inflation].every(Number.isFinite)||!Number.isInteger(age)||age<18||age>100||!Number.isInteger(claimAge)||claimAge<55||claimAge>100||!Number.isInteger(years)||years<1||years>100||[accessible,laborBalance,pension,monthlyExpense,otherIncome].some(x=>x<0)||[annualReturn,laborReturn,inflation].some(x=>x<=-100))throw new RangeError('Invalid retirement input');
 const care=healthcare?validateHealthcare(healthcare):null;
 const unlock=Math.max(0,(60-age)*12),start=Math.max(0,(claimAge-age)*12),r=(1+annualReturn/100)**(1/12),lr=(1+laborReturn/100)**(1/12),inf=(1+inflation/100)**(1/12);
 if(!unlock){accessible+=laborBalance;laborBalance=0;}
 let firstShortfall=null,shortfall=0,preAccountGap=0,prePensionGap=0,expense=monthlyExpense;
 const rows=[{year:0,accessible,locked:laborBalance,balance:accessible+laborBalance,shortfall,pensionReceived:0}];let pensionReceived=0,healthcarePaid=0,carePaid=0,careBenefits=0;
 const extras=()=>care?{healthcarePaid,carePaid,careBenefits}:{};if(care)Object.assign(rows[0],extras());
 for(let m=0;m<years*12;m++){accessible*=r;laborBalance*=lr;const benefit=m>=start?pension:0;pensionReceived+=benefit;const h=care?healthcareMonth(care,age,m):{medical:0,premiums:0,care:0,benefits:0};healthcarePaid+=h.medical+h.premiums;carePaid+=h.care;careBenefits+=h.benefits;const net=expense+h.medical+h.premiums+h.care-h.benefits-otherIncome-benefit,gap=Math.max(0,net-accessible);if(gap>1e-8&&firstShortfall===null)firstShortfall=m;shortfall+=gap;if(m<unlock)preAccountGap+=gap;if(m<start)prePensionGap+=gap;accessible=Math.max(0,accessible-net);expense*=inf;if(m+1===unlock){accessible+=laborBalance;laborBalance=0;}if(![accessible,laborBalance,expense,shortfall,pensionReceived].every(Number.isFinite))throw new RangeError('Overflow');if((m+1)%12===0)rows.push({year:(m+1)/12,accessible,locked:laborBalance,balance:accessible+laborBalance,shortfall,pensionReceived,...extras()});}
 return {rows,firstShortfall,monthsFunded:firstShortfall??years*12,shortfall,preAccountGap,prePensionGap};
}
export function compareReturns(input){return {withReturn:sustainability(input),withoutReturn:sustainability({...input,annualReturn:0,laborReturn:0})};}

