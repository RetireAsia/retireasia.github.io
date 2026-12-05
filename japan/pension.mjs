export const BASIC_FY2026=847300;
export function pension({qualifyingMonths,paidEquivalentMonths,employeeMonths=0,employeeAnnualEstimate=0,claimAge=65}){
 if(![qualifyingMonths,employeeMonths,claimAge].every(Number.isInteger)||!Number.isFinite(paidEquivalentMonths)||!Number.isFinite(employeeAnnualEstimate)||qualifyingMonths<0||paidEquivalentMonths<0||paidEquivalentMonths>Math.min(480,qualifyingMonths)||employeeMonths<0||employeeMonths>qualifyingMonths||employeeAnnualEstimate<0||claimAge<60||claimAge>75)throw new RangeError('Invalid pension inputs');
 const eligible=qualifyingMonths>=120, factor=claimAge<65?1-(65-claimAge)*12*.004:1+(claimAge-65)*12*.007;
 const basic=eligible?BASIC_FY2026*paidEquivalentMonths/480*factor:0;
 const employee=eligible&&employeeMonths>0?employeeAnnualEstimate*factor:0;
 return {eligible,claimAge,factor,basic,employee,monthly:(basic+employee)/12};
}
