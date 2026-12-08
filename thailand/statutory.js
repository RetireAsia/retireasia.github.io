/* RetireAsia Thailand statutory scenario engines.
 * Calculations are deliberately limited to rules supported by cited official sources.
 * They are planning estimates, not benefit determinations or official quotations.
 */
(function(root){
 'use strict';
 const num=(v,n,min=0,max=1e12)=>{const x=Number(v);if(!Number.isFinite(x)||x<min||x>max)throw new RangeError(`${n} must be between ${min} and ${max}`);return x;};
 function section33Pension({contributionMonths,averageLast60MonthWage,age,insuredStatusEnded}){
  const months=num(contributionMonths,'Contribution months',0,1200);
  if(!Number.isInteger(months))throw new RangeError('Contribution months must be a whole number');
  const wage=num(averageLast60MonthWage,'Average insured wage',0,1e7);
  const a=num(age,'Age',0,120);
  if(a<55) return {eligible:false,reason:'Age 55 has not been reached.',monthlyPensionTHB:0,ratePercent:0};
  if(insuredStatusEnded!==true) return {eligible:false,reason:'Insured status must end before pension commencement under the current-rule model.',monthlyPensionTHB:0,ratePercent:0};
  if(months<180) return {eligible:false,reason:'Fewer than 180 contribution months: monthly pension eligibility is not met. A separate old-age gratuity may apply; this engine does not calculate it.',monthlyPensionTHB:0,ratePercent:0};
  const completedExtraYears=Math.floor((months-180)/12);
  const ratePercent=20+1.5*completedExtraYears;
  return {eligible:true,reason:'Meets the modeled age, contribution-month and ceased-insured-status conditions.',averageLast60MonthWageTHB:wage,completedExtraYears,ratePercent,monthlyPensionTHB:wage*ratePercent/100,formula:'20% + 1.5 percentage points for each completed 12 months above 180 months',disclaimer:'Legacy/current-rule scenario only. CARE reform transition and effective date are not encoded.'};
 }
 function section40ContributionRecord({option,months,monthlyAdditionalSavingsTHB=0}){
  const m=num(months,'Contribution months',0,1200);
  if(!Number.isInteger(m))throw new RangeError('Contribution months must be a whole number');
  const monthly={1:70,2:100,3:300}[option];
  if(!monthly)throw new RangeError('Section 40 option must be 1, 2 or 3');
  const extra=num(monthlyAdditionalSavingsTHB,'Monthly additional savings',0,1000);
  if(option===1&&extra>0)throw new RangeError('Additional old-age savings are available only under Section 40 Options 2 and 3');
  const oldAgeTreatment={1:'none',2:'gratuity',3:'pension_unmodelled'}[option];
  // Official summaries are not fully aligned: the Ministry of Labour's
  // 18 Jan 2026 update calls Option 3 an old-age pension, while an SSO
  // announcement reported 28 Jun 2026 describes Options 2 and 3 receiving
  // savings plus returns at age 60 after insured status ends. The exact
  // post-amendment Option 3 legal formula remains unconfirmed here. Do not
  // calculate an amount until SSO clarifies the operative rule in writing.
  const oldAgeRatePerContributionMonthTHB=option===2?50:0;
  const oldAgePrincipalTHB=option===2?m*(oldAgeRatePerContributionMonthTHB+extra):null;
  const oldAge=option===1
    ? 'Option 1 has no old-age benefit.'
    : option===2
      ? 'Option 2 illustrative old-age lump-sum principal: THB 50 per eligible contribution month plus entered additional savings. Announced annual returns are excluded.'
      : 'The Ministry of Labour update dated 18 January 2026 describes Option 3 as including an old-age pension. An SSO announcement reported 28 June 2026 describes Options 2 and 3 as receiving savings plus returns at age 60 after insured status ends. The post-amendment Option 3 legal formula is not sufficiently clear to calculate an amount; obtain written SSO confirmation.';
  return {
    option,monthlyContributionTHB:monthly,months:m,totalMemberContributionsTHB:monthly*m,
    monthlyAdditionalSavingsTHB:extra,oldAgeTreatment,oldAgeRatePerContributionMonthTHB,
    oldAgePrincipalTHB,illustrativeOldAgePrincipalBeforeAnnualReturnsTHB:oldAgePrincipalTHB,
    longContributionBonusTHB:null,oldAgeTreatmentNote:oldAge,
    benefitAmountCalculated:option===2,annualReturnIncluded:false,
    disclaimer:'Contribution and old-age scenario only. Option 2 principal excludes annual returns declared by SSO. Option 3 benefit amount remains unmodelled because official Ministry and SSO descriptions differ on pension versus savings-plus-returns treatment. Confirm the operative post-amendment formula, eligibility, claim timing and contribution records with SSO.'
  };
 }
 function nsfProjection({currentAge,annualMemberDeposit,years,annualReturn=0}){
  const age=num(currentAge,'Current age',15,60);
  const deposit=num(annualMemberDeposit,'Annual member deposit',0,30000);
  if(deposit>0&&deposit<50)throw new RangeError('Annual member deposit must be at least THB 50 when making a deposit');
  const n=num(years,'Projection years',0,45);
  if(!Number.isInteger(n))throw new RangeError('Projection years must be a whole number');
  const rate=num(annualReturn,'Annual return',-100,100);
  let balance=0;const rows=[];
  for(let i=0;i<n;i++){
   const memberAge=age+i;
   if(memberAge>60)break;
   let matchRate=0;
   if(memberAge>=15&&memberAge<=30)matchRate=.5;
   else if(memberAge>=31&&memberAge<=50)matchRate=.8;
   else if(memberAge>=51&&memberAge<=60)matchRate=1;
   const governmentMatch=Math.min(deposit*matchRate,1800);
   const opening=balance;const growth=opening*rate/100;
   balance=opening+growth+deposit+governmentMatch;
   rows.push({age:memberAge,openingBalanceTHB:opening,memberDepositTHB:deposit,matchingRate:matchRate,governmentMatchTHB:governmentMatch,investmentGrowthTHB:growth,closingBalanceTHB:balance});
  }
  return {openingAge:age,finalBalanceTHB:balance,totalMemberDepositsTHB:rows.reduce((s,r)=>s+r.memberDepositTHB,0),totalGovernmentMatchingTHB:rows.reduce((s,r)=>s+r.governmentMatchTHB,0),yearsProjected:rows.length,rows,disclaimer:'Illustrative accumulation only. Assumes annual deposit is eligible and made in each modeled year. Actual deposits, annual government matching caps, eligibility and investment returns are subject to current NSF rules.'};
 }
 function providentFundProjection({openingBalance=0,monthlySalary,employeeRatePercent,employerRatePercent,years,annualReturn=0,contributionGrowth=0}){
  const salary=num(monthlySalary,'Monthly salary',0,1e8);
  const er=num(employeeRatePercent,'Employee rate',0,100);
  const rr=num(employerRatePercent,'Employer rate',0,100);
  const n=num(years,'Projection years',0,60);if(!Number.isInteger(n))throw new RangeError('Years must be a whole number');
  const ret=num(annualReturn,'Annual return',-100,100);const growth=num(contributionGrowth,'Salary growth',-100,1000);
  let balance=num(openingBalance,'Opening provident fund balance',0,1e12),wage=salary;const rows=[];
  for(let y=1;y<=n;y++){
   const opening=balance,employee=wage*12*er/100,employer=wage*12*rr/100,gain=opening*ret/100;
   balance=opening+employee+employer+gain;
   rows.push({year:y,monthlySalaryTHB:wage,employeeContributionTHB:employee,employerContributionTHB:employer,investmentGrowthTHB:gain,closingBalanceTHB:balance});
   wage*=1+growth/100;
  }
  return {openingBalanceTHB:num(openingBalance,'Opening provident fund balance',0,1e12),finalGrossAccumulationTHB:balance,totalEmployeeContributionsTHB:rows.reduce((s,r)=>s+r.employeeContributionTHB,0),totalEmployerContributionsTHB:rows.reduce((s,r)=>s+r.employerContributionTHB,0),rows,disclaimer:'Gross employer-plan scenario only. Contribution rates are user-entered assumptions, not universal statutory rates. Actual fund rules, contribution ceilings, employer-contribution vesting, fees, taxes, salary definitions and investment returns are not modeled.'};
 }
 function averageLast60Wages(monthlyWages){
  if(!Array.isArray(monthlyWages)||monthlyWages.length!==60)throw new RangeError('Exactly 60 monthly insured-wage values are required');
  const wages=monthlyWages.map((v,i)=>num(v,`Wage month ${i+1}`,0,1e7));
  return wages.reduce((a,b)=>a+b,0)/60;
 }
 function prepareCareMonthlyRecords(records){
  if(!Array.isArray(records)||records.length===0)throw new RangeError('CARE monthly records are required');
  const byMonth=new Map();let excludedSection40Records=0;
  records.forEach((record,index)=>{
   const scheme=String(record.scheme);
   if(scheme==='40'){excludedSection40Records++;return;}
   if(scheme!=='33'&&scheme!=='39')throw new RangeError(`Record ${index+1}: only Section 33 or 39 may be included in CARE`);
   const month=String(record.month||'');if(!/^\d{4}-\d{2}$/.test(month))throw new RangeError(`Record ${index+1}: month must use YYYY-MM`);
   const wage=num(record.assessableWage,`Record ${index+1} assessable wage`,0,1e7);
   const re=num(record.referenceEarnings,`Record ${index+1} reference earnings`,0,1e7);
   const cap=num(record.monthlyWageCeiling,`Record ${index+1} monthly wage ceiling`,0,1e7);
   if(wage>0&&re<=0)throw new RangeError(`Record ${index+1}: positive wage requires positive monthly RE`);
   if(byMonth.has(month)){
    const prior=byMonth.get(month);
    if(prior.referenceEarnings!==re||prior.monthlyWageCeiling!==cap)throw new RangeError(`Conflicting RE or wage ceiling values for ${month}`);
    prior.combinedReportedWage+=wage;prior.schemes.push(scheme);
   }else byMonth.set(month,{month,combinedReportedWage:wage,referenceEarnings:re,monthlyWageCeiling:cap,schemes:[scheme]});
  });
  const monthly=[];
  [...byMonth.values()].sort((a,b)=>a.month.localeCompare(b.month)).forEach(row=>{
   if(row.combinedReportedWage<=0)return;
   const assessableWage=Math.min(row.combinedReportedWage,row.monthlyWageCeiling);
   monthly.push({...row,assessableWage,pensionPoint:assessableWage/row.referenceEarnings});
  });
  return {monthly,contributionMonths:monthly.length,excludedSection40Records,deduplicatedMonths:monthly.filter(x=>x.schemes.length>1).length};
 }
 function carePensionScenario({contributionMonths,age,insuredStatusEnded,monthlyInsuredWages,monthlyReferenceEarnings,systemReferenceEarningsLast60,maxCareTHB}){
  const months=num(contributionMonths,'CARE contribution months',0,1200);
  if(!Number.isInteger(months))throw new RangeError('CARE contribution months must be a whole number');
  const a=num(age,'CARE age',0,120);
  if(a<55||insuredStatusEnded!==true||months<180) return {eligible:false,reason:'The modeled CARE pension requires age 55, at least 180 contribution months and ceased insured status.',monthlyPensionTHB:0};
  if(!Array.isArray(monthlyInsuredWages)||!Array.isArray(monthlyReferenceEarnings)||monthlyInsuredWages.length!==months||monthlyReferenceEarnings.length!==months) throw new RangeError('Provide one insured wage and one official reference earning for every contribution month');
  if(!Array.isArray(systemReferenceEarningsLast60)||systemReferenceEarningsLast60.length!==60) throw new RangeError('Provide 60 official system reference-earning values for System FAE');
  const wages=monthlyInsuredWages.map((v,i)=>num(v,`Insured wage ${i+1}`,0,1e7));
  const refs=monthlyReferenceEarnings.map((v,i)=>num(v,`Reference earning ${i+1}`,0,1e7));
  const valid=[];
  wages.forEach((w,i)=>{if(w>0){if(refs[i]<=0)throw new RangeError(`Reference earning ${i+1} must be positive for a reported insured wage`);valid.push(w/refs[i]);}});
  if(valid.length===0)throw new RangeError('At least one positive reported insured wage is required');
  const systemRefs=systemReferenceEarningsLast60.map((v,i)=>num(v,`System reference earning ${i+1}`,0,1e7));
  const systemFAE=systemRefs.reduce((x,y)=>x+y,0)/60;
  const avgPensionPoint=valid.reduce((x,y)=>x+y,0)/valid.length;
  const maxCare=num(maxCareTHB,'Maximum CARE wage base',0,1e7);
  const careWageBaseTHB=Math.min(systemFAE*avgPensionPoint,maxCare);
  const ratePercent=20+0.125*(months-180);
  return {eligible:true,contributionMonths:months,reportedWageMonths:valid.length,systemFAETHB:systemFAE,averagePensionPoint:avgPensionPoint,maxCARETHB:maxCare,careWageBaseTHB,ratePercent,monthlyPensionTHB:careWageBaseTHB*ratePercent/100,disclaimer:'CARE technical-specification scenario only. Requires official SSO reference earnings, System FAE and Max CARE parameters. This is not an enacted-rule benefit quotation; verify the final Royal Gazette regulation and transition provisions.'};
 }
 function carePensionFromRecords({records,systemReferenceEarningsLast60,maxCareTHB,age,insuredStatusEnded}){
  const prepared=prepareCareMonthlyRecords(records);
  const result=carePensionScenario({contributionMonths:prepared.contributionMonths,age,insuredStatusEnded,monthlyInsuredWages:prepared.monthly.map(x=>x.assessableWage),monthlyReferenceEarnings:prepared.monthly.map(x=>x.referenceEarnings),systemReferenceEarningsLast60,maxCareTHB});
  return {...result,contributionMonths:prepared.contributionMonths,excludedSection40Records:prepared.excludedSection40Records,deduplicatedMonths:prepared.deduplicatedMonths,monthlyAudit:prepared.monthly};
 }
 function careTransitionScenario({oldMonthlyPension,careMonthlyPension,caseType,transitionYear}){
  const oldP=num(oldMonthlyPension,'Legacy monthly pension',0,1e9);
  const careP=num(careMonthlyPension,'CARE monthly pension',0,1e9);
  if(caseType==='existing_pensioner'){
   return {caseType,oldMonthlyPensionTHB:oldP,careMonthlyPensionTHB:careP,payableMonthlyPensionTHB:Math.max(oldP,careP),rule:'Existing pensioner: increase to CARE if higher; do not reduce existing pension.',disclaimer:'Draft SSO CARE transition specification; verify the final regulation.'};
  }
  if(caseType!=='first_entitlement')throw new RangeError('caseType must be existing_pensioner or first_entitlement');
  const year=num(transitionYear,'Transition year',1,6);if(!Number.isInteger(year))throw new RangeError('Transition year must be a whole number from 1 to 6');
  const oldShare=year<=5?(6-year)/5:0;
  const careShare=1-oldShare;
  const mixed=oldP*oldShare+careP*careShare;
  return {caseType,transitionYear:year,oldShare,careShare,mixedMonthlyPensionTHB:mixed,oldMonthlyPensionTHB:oldP,careMonthlyPensionTHB:careP,payableMonthlyPensionTHB:Math.max(mixed,careP),rule:year<=5?'First entitlement in transition period: compare CARE with the year-weighted mixed formula and use the higher amount.':'After five transition years: CARE formula only.',disclaimer:'Draft SSO CARE transition specification; verify the final regulation and actual entitlement date.'};
 }
 function section39ContributionRecord({months}){
  const m=num(months,'Section 39 contribution months',0,1200);
  if(!Number.isInteger(m))throw new RangeError('Section 39 contribution months must be a whole number');
  return {monthlyContributionTHB:432,months:m,totalContributionsTHB:432*m,disclaimer:'Contribution illustration only; confirm current SSO payment rate and eligibility.'};
 }
 function section40Eligibility({thaiCitizen,eligibleNonThaiIdentity=false,age,section33Or39Insured,gpfMember,otherPublicPensionMember=false,publicOfficer=false}){
  const reasons=[];
  if(thaiCitizen!==true&&eligibleNonThaiIdentity!==true)reasons.push('Applicant must be Thai or meet one of the SSO qualifying non-Thai identity categories.');
  if(!Number.isInteger(age)||age<15||age>65)reasons.push('Published SSO material gives an age range of 15–65; confirm current enrolment conditions.');
  if(section33Or39Insured===true)reasons.push('Cannot simultaneously be insured under Section 33 or 39.');
  if(publicOfficer===true)reasons.push('A serving public officer covered by the specified government pension laws is excluded from Section 40 enrolment.');
  if(gpfMember===true||otherPublicPensionMember===true)reasons.push('Membership in specified government or state-enterprise pension schemes is an exclusion in published SSO eligibility guidance.');
  return {eligibleForFurtherReview:reasons.length===0,reasons,disclaimer:'Preliminary screening only. Confirm current eligibility directly with SSO.'};
 }
 function retirementDrawdown({openingBalance,monthlyExpense,monthlyPension=0,annualReturn=0,annualInflation=0,annualPensionGrowth=0,maxYears=60,healthcare=null,retirementAge=60}){
  let balance=num(openingBalance,'Opening retirement balance',0,1e12);
  let expense=num(monthlyExpense,'Monthly expense',0,1e9);
  let pension=num(monthlyPension,'Monthly pension',0,1e9);
  const annualRate=num(annualReturn,'Annual return',-100,100);
  const inflation=num(annualInflation,'Annual inflation',0,30);
  const pensionGrowth=num(annualPensionGrowth,'Annual pension growth',-100,1000);
  const years=num(maxYears,'Maximum years',1,60);if(!Number.isInteger(years))throw new RangeError('Maximum years must be a whole number');
  const monthlyRate=Math.pow(1+annualRate/100,1/12)-1;
  const api=healthcare?(typeof module!=='undefined'?require('../shared/healthcare-classic.js'):root.RetireHealthcare):null,care=api?api.validateHealthcare(healthcare):null;
  const rows=[];let depletedAtMonth=null;
  for(let month=1;month<=years*12;month++){
   const opening=balance;const investmentGrowth=opening*monthlyRate;const h=care?api.healthcareMonth(care,Number(retirementAge),month-1):null;const totalExpense=expense+(h?h.medical+h.premiums+h.care-h.benefits:0);const gap=Math.max(0,totalExpense-pension);const closing=Math.max(0,opening+investmentGrowth-gap);
   balance=closing;rows.push({month,year:Math.ceil(month/12),openingBalanceTHB:opening,monthlyExpenseTHB:totalExpense,monthlyPensionTHB:pension,investmentGrowthTHB:investmentGrowth,withdrawalTHB:gap,closingBalanceTHB:closing});
   if(balance<=0&&gap>0){depletedAtMonth=month;break;}
   if(month%12===0){expense*=1+inflation/100;pension*=1+pensionGrowth/100;}
  }
  return {openingBalanceTHB:num(openingBalance,'Opening retirement balance',0,1e12),finalBalanceTHB:balance,depletedAtMonth,yearsSimulated:rows.length/12,rows,disclaimer:'Illustrative deterministic monthly drawdown. Pension and expenses are assumed to adjust annually at user-entered rates; no taxes, healthcare shocks, survivor benefits, sequence-risk simulation or pension eligibility verification.'};
 }
 const api={section33Pension,carePensionScenario,prepareCareMonthlyRecords,carePensionFromRecords,careTransitionScenario,section39ContributionRecord,section40ContributionRecord,nsfProjection,providentFundProjection,averageLast60Wages,section40Eligibility,retirementDrawdown};
 if(typeof module!=='undefined'&&module.exports)module.exports=api;
 root.RetireAsiaThailandStatutory=api;
})(typeof globalThis!=='undefined'?globalThis:this);