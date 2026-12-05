export function contribution(income, type='employee', voluntary=0) {
 if(!Number.isFinite(income)||income<0||!Number.isFinite(voluntary)||voluntary<0||!['employee','self'].includes(type)) throw new RangeError('Invalid MPF input');
 const capped=Math.min(income,30000)*0.05;
 const member=income<7100?0:capped;
 const employer=type==='employee'?capped:0;
 return {member,employer,voluntary,total:member+employer+voluntary};
}
export function projectMPF({balance,income,type='employee',voluntary=0,annualReturn,annualIncomeGrowth=0,years}) {
 if(![balance,income,voluntary,annualReturn,annualIncomeGrowth,years].every(Number.isFinite)||balance<0||income<0||voluntary<0||annualReturn<=-100||annualIncomeGrowth<=-100||!Number.isInteger(years)||years<0||years>47) throw new RangeError('Invalid projection input');
 contribution(income,type,voluntary);
 const monthly=Math.pow(1+annualReturn/100,1/12)-1;
 const rows=[{year:0,balance,contributions:0}];
 let cumulative=0,member=0,employer=0,extra=0;
 for(let y=1;y<=years;y++){
 const parts=contribution(income,type,voluntary),c=parts.total;
 member+=parts.member*12;employer+=parts.employer*12;extra+=parts.voluntary*12;
 for(let m=0;m<12;m++){balance=balance*(1+monthly)+c;cumulative+=c;}
 if(![balance,cumulative,member,employer,extra].every(Number.isFinite))throw new RangeError('Projection overflow');
 rows.push({year:y,balance,contributions:cumulative});
 income*=1+annualIncomeGrowth/100;
 }
 return {balance,contributions:cumulative,member,employer,voluntary:extra,rows};
}
