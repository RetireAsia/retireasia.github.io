import {validateHealthcare,healthcareMonth} from '../shared/healthcare.mjs';
// Inputs are nominal at retirement start. Annual rates are decimals.
export function retirementLongevity({balance,monthlyExpenses,monthlyPension=0,monthlyOtherIncome=0,annualReturn=0,inflation=0,pensionGrowth=0,retirementAge=60,years=40,healthcare=null}){
 if(![balance,monthlyExpenses,monthlyPension,monthlyOtherIncome,annualReturn,inflation,pensionGrowth,retirementAge].every(Number.isFinite)||[balance,monthlyExpenses,monthlyPension,monthlyOtherIncome,retirementAge].some(x=>x<0)||[annualReturn,inflation,pensionGrowth].some(x=>x<=-1)||!Number.isInteger(years)||years<1||years>100)throw new RangeError("Invalid retirement inputs");
 const care=healthcare?validateHealthcare(healthcare):null;
 const growth=(1+annualReturn)**(1/12), expenseGrowth=(1+inflation)**(1/12), incomeGrowth=(1+pensionGrowth)**(1/12);
 let assets=balance,expenses=monthlyExpenses,pension=monthlyPension,depletionMonth=null;
 const rows=[{month:0,age:retirementAge,balance:assets,expenses,pension,otherIncome:monthlyOtherIncome}];
 for(let month=1;month<=years*12;month++){
 const h=care?healthcareMonth(care,retirementAge,month-1):null;const gap=Math.max(0,expenses-pension-monthlyOtherIncome+(h?h.medical+h.premiums+h.care-h.benefits:0));
 assets*=growth;
 if(gap>assets&&depletionMonth===null)depletionMonth=month;
 assets=Math.max(0,assets-gap);
 if(![assets,expenses,pension].every(Number.isFinite))throw new RangeError("Projection overflow");
 if(month%12===0)rows.push({month,age:retirementAge+month/12,balance:assets,expenses,pension,otherIncome:monthlyOtherIncome});
 expenses*=expenseGrowth;pension*=incomeGrowth;
 }
 return {depletionMonth,depletionAge:depletionMonth===null?null:retirementAge+depletionMonth/12,sustainable:depletionMonth===null,endingBalance:assets,rows};
}
