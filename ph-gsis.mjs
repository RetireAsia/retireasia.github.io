// RA 8291 prototype; input AMC must already reflect applicable GSIS limits.
export function gsis({amc,months,age,disability=false,option=2}) {
 if(![amc,months,age].every(Number.isFinite)||amc<10000||!Number.isInteger(months)||months<0||age<0||![1,2].includes(option)||typeof disability!=='boolean') throw new RangeError('Invalid or unsupported input');
 if(age<60||months<180||disability) return {eligible:false};
 const pension=Math.round(Math.min(.9*amc,(.375+.025*(months/12-15))*(amc+700))*100)/100;
 return {eligible:true,pension,lumpSum:pension*(option===1?60:18),deferMonths:option===1?60:0};
}
export function monthlyPayment(result, month){if(!Number.isInteger(month)||month<0) throw new RangeError('Invalid month'); if(!result.eligible)return 0; return month===0?result.lumpSum:month>result.deferMonths?result.pension:0;}
