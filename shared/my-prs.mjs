// Malaysia PRS accumulation; annual contributions at year end.
export function projectPRS({balance=0,annualContribution=0,annualReturn=0,years,currentAge}){
 if(![balance,annualContribution,annualReturn,currentAge].every(Number.isFinite)||balance<0||annualContribution<0||annualReturn<=-100||!Number.isInteger(currentAge)||currentAge<18||currentAge>100||!Number.isInteger(years)||years<0||years>40)throw new RangeError('Invalid PRS projection');
 let value=balance;
 const rows=[{year:0,balance:value}];
 for(let year=1;year<=years;year++){
  value=value*(1+annualReturn/100)+annualContribution;
  if(!Number.isFinite(value))throw new RangeError('PRS projection overflow');
  rows.push({year,balance:value});
 }
 return {balance:value,annualReturn,accessMonths:Math.max(0,55-currentAge-years)*12,rows};
}
