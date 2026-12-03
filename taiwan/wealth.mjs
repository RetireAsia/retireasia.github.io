import {laborContribution} from './pension.mjs';
export function projectLabor({balance,wage,employerRate=6,voluntaryRate=0,growth=0,annualReturn=0,years}){
 if(![balance,wage,growth,annualReturn,years].every(Number.isFinite)||balance<0||growth<=-100||annualReturn<=-100||!Number.isInteger(years)||years<0||years>70)throw new RangeError('Invalid projection');
 laborContribution(wage,employerRate,voluntaryRate);
 const r=(1+annualReturn/100)**(1/12);let employer=0,employee=0;const rows=[{year:0,balance,employer,employee}];
 for(let y=1;y<=years;y++){const c=laborContribution(wage,employerRate,voluntaryRate);for(let m=0;m<12;m++){balance=balance*r+c.total;employer+=c.employer;employee+=c.employee;}if(![balance,employer,employee].every(Number.isFinite))throw new RangeError('Overflow');rows.push({year:y,balance,employer,employee});wage*=1+growth/100;}
 return {balance,employer,employee,rows};
}
export {projectAsset} from '../hong-kong/wealth.mjs';
