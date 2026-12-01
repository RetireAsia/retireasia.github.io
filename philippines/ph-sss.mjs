export function contribution(salary) {
 if (!Number.isFinite(salary)||salary<0) throw new RangeError('salary');
 const msc=Math.min(35000,Math.max(5000,Math.floor((salary+250)/500)*500));
 return {msc,employee:msc*.05,employer:msc*.1,regular:Math.min(msc,20000)*.15,booster:Math.max(0,msc-20000)*.15,ec:msc>=15000?30:10};
}
// Base pension only; excludes reform adjustments and additional allowances.
export function basePension({amsc,service,months,age}){if(![amsc,service,months,age].every(Number.isFinite)||amsc<0||amsc>20000||service<0||!Number.isInteger(months)||months<0)throw Error('Invalid SSS assumptions');if(age<60||months<120)return {eligible:false,pension:0};return {eligible:true,pension:Math.max(300+.2*amsc+.02*amsc*(service-10),.4*amsc,service>=20?2400:1200)};}
