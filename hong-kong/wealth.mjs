export function projectAsset({balance,monthlySaving,annualReturn,years}){
 if(![balance,monthlySaving,annualReturn,years].every(Number.isFinite)||balance<0||monthlySaving<0||annualReturn<=-100||!Number.isInteger(years)||years<0||years>100)throw new RangeError('Invalid asset input');
 const rate=(1+annualReturn/100)**(1/12)-1;
 const rows=[{year:0,balance}];
 for(let y=1;y<=years;y++){for(let m=0;m<12;m++)balance=balance*(1+rate)+monthlySaving;rows.push({year:y,balance});}
 return {balance,rows};
}
