import {validateHealthcare,healthcareMonth} from '../shared/healthcare.mjs';
export function sustainability({age,years,accessible,mpf,monthlyExpense,monthlyIncome=0,annualReturn=0,mpfReturn=annualReturn,inflation=0,earlyRetirementEligible=false,healthcare=null}){
 if(![age,years,accessible,mpf,monthlyExpense,monthlyIncome,annualReturn,mpfReturn,inflation].every(Number.isFinite)||!Number.isInteger(age)||age<18||age>100||!Number.isInteger(years)||years<1||years>100||[accessible,mpf,monthlyExpense,monthlyIncome].some(x=>x<0)||[annualReturn,mpfReturn,inflation].some(x=>x<=-100))throw new RangeError('Invalid retirement input');
 const care=healthcare?validateHealthcare(healthcare):null;
 const r=(1+annualReturn/100)**(1/12), mr=(1+mpfReturn/100)**(1/12), inf=(1+inflation/100)**(1/12);
 if(typeof earlyRetirementEligible!=='boolean')throw new RangeError('Invalid eligibility');
 const accessAge=earlyRetirementEligible?60:65;
 const unlock=Math.max(0,(accessAge-age)*12);
 if(!unlock){accessible+=mpf;mpf=0;}
 let firstShortfall=null,totalShortfall=0,bridgeShortfall=0,expense=monthlyExpense;
 const rows=[{year:0,accessible,locked:mpf,balance:accessible+mpf,shortfall:0}];
 for(let m=0;m<years*12;m++){
 if(m===unlock&&mpf){accessible+=mpf;mpf=0;}
 accessible*=r;mpf*=mr;
 const h=care?healthcareMonth(care,age,m):null;const net=expense-monthlyIncome+(h?h.medical+h.premiums+h.care-h.benefits:0);
 const shortfall=Math.max(0,net-accessible);
 if(shortfall>1e-8&&firstShortfall===null)firstShortfall=m;
 totalShortfall+=shortfall;if(m<unlock)bridgeShortfall+=shortfall;accessible=Math.max(0,accessible-net);expense*=inf;
 if(m+1===unlock){accessible+=mpf;mpf=0;}
 if(![accessible,mpf,totalShortfall,expense].every(Number.isFinite))throw new RangeError('Projection overflow');
 if((m+1)%12===0)rows.push({year:(m+1)/12,accessible,locked:mpf,balance:accessible+mpf,shortfall:totalShortfall});
 }
 return {firstShortfall,monthsFunded:firstShortfall??years*12,totalShortfall,bridgeShortfall,accessAge,rows};
}
export function compareReturns(input){return {withReturn:sustainability(input),withoutReturn:sustainability({...input,annualReturn:0,mpfReturn:0})};}
