// Standard new-system employee scenario; contribution wage supplied by user.
export function laborContribution(wage,employerRate=6,voluntaryRate=0){
 if(![wage,employerRate,voluntaryRate].every(Number.isFinite)||wage<0||employerRate<6||employerRate>100||voluntaryRate<0||voluntaryRate>6)throw new RangeError('Invalid contribution input');
 const employer=wage*employerRate/100,employee=wage*voluntaryRate/100;
 return {employer,employee,total:employer+employee};
}
export function insurancePension({insuredSalary,coverageMonths,birthYear,claimAgeMonths}){
 if(![insuredSalary,coverageMonths,birthYear,claimAgeMonths].every(Number.isFinite)||insuredSalary<0||!Number.isInteger(coverageMonths)||coverageMonths<0||!Number.isInteger(birthYear)||birthYear<1900||!Number.isInteger(claimAgeMonths)||claimAgeMonths<0)throw new RangeError('Invalid pension input');
 const normalAge=Math.min(65,Math.max(60,birthYear-1897)),delta=claimAgeMonths-normalAge*12;
 if(coverageMonths<180||delta< -60)return {eligible:false,normalAge,monthly:0};
 const years=coverageMonths/12,a=insuredSalary*years*.00775+3000,b=insuredSalary*years*.0155,adjustment=Math.min(60,delta)/12*.04;
 return {eligible:true,normalAge,formulaA:a,formulaB:b,adjustment,monthly:Math.max(a,b)*(1+adjustment)};
}
