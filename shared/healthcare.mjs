/* All cash amounts are monthly at retirement, except benefits which are fixed
   nominal amounts. Age ranges are inclusive start, exclusive end. */
export function validateHealthcare(h){
 const keys=['medical','medicalPremium','ltcPremium','medicalPremiumEnd','ltcPremiumEnd','careStart','careEnd','careCost','careBenefit','medicalInflation','careInflation'];
 if(!keys.every(k=>Number.isFinite(h[k]))||['medical','medicalPremium','ltcPremium','careCost','careBenefit'].some(k=>h[k]<0)||['medicalPremiumEnd','ltcPremiumEnd','careStart','careEnd'].some(k=>!Number.isInteger(h[k])||h[k]<18||h[k]>200)||h.careEnd<h.careStart||[h.medicalInflation,h.careInflation].some(x=>x<=-100||x>100))throw new RangeError('Invalid healthcare assumptions');
 return h;
}
export function healthcareMonth(h,age,m){
 const current=age+m/12,medical=h.medical*(1+h.medicalInflation/100)**(m/12),premiums=(current<h.medicalPremiumEnd?h.medicalPremium:0)+(current<h.ltcPremiumEnd?h.ltcPremium:0),active=current>=h.careStart&&current<h.careEnd,care=active?h.careCost*(1+h.careInflation/100)**(m/12):0,benefits=active?Math.min(care,h.careBenefit):0;
 if(![medical,premiums,care,benefits].every(Number.isFinite))throw new RangeError('Healthcare overflow');
 return {medical,premiums,care,benefits};
}
