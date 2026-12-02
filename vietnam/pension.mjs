// Standard retirement estimate only; whole contribution years.
export function pensionRate(sex, years) {
 if (!["male","female"].includes(sex) || !Number.isInteger(years) || years<0) throw new RangeError("Invalid pension inputs");
 if(years<15) return null;
 return Math.min(75,sex==="female"?45+2*(years-15):years<20?40+years-15:45+2*(years-20));
}
export function normalRetirementAgeMonths(sex,year){
 if(!["male","female"].includes(sex)||!Number.isInteger(year)||year<2021) throw new RangeError("Invalid retirement year");
 return sex==="male"?Math.min(744,720+3*(year-2020)):Math.min(720,660+4*(year-2020));
}
export function estimatePension({sex,years,averageInsuredEarnings,retirementYear,ageMonths}){
 if(!Number.isFinite(averageInsuredEarnings)||averageInsuredEarnings<0||!Number.isInteger(ageMonths)||ageMonths<0) throw new RangeError("Invalid earnings or age");
 const rate=pensionRate(sex,years), requiredAgeMonths=normalRetirementAgeMonths(sex,retirementYear);
 const eligible=rate!==null&&ageMonths>=requiredAgeMonths;
 return {eligible,requiredAgeMonths,rate,monthlyPension:eligible?averageInsuredEarnings*rate/100:null};
}
