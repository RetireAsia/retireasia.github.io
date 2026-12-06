import {projectRetirement} from './ph-retirement.mjs';
export function longevity({capital,withdrawal,rate=0,inflation=0,pension=0,age=60,years=60,healthcare=null}){
 if(![capital,withdrawal,pension,age].every(x=>Number.isFinite(x)&&x>=0)||!Number.isInteger(years)||years<1||years>100)throw RangeError('Invalid inputs');
 const r=projectRetirement({capital,expense:withdrawal,annualReturn:rate/100,inflation:inflation/100,age,months:years*12,incomes:[{amount:pension}],healthcare});
 const first=r.rows.find(x=>x.shortfall>1e-8);return {...r,monthsFunded:first?first.month:null,horizon:years*12};
}
