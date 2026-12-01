/* Preliminary Thailand scheme screening. This is not an official eligibility determination. */
(function(root){
  'use strict';
  function screenNSF(profile){
    const reasons=[];
    if(profile.thaiCitizen!==true) reasons.push('NSF membership requires Thai nationality.');
    if(!Number.isInteger(profile.age)||profile.age<15||profile.age>60) reasons.push('NSF membership age range is 15–60.');
    if(profile.ssoOldAgeInsured===true) reasons.push('NSF eligibility excludes a person insured under Social Security who contributes for old-age benefits.');
    if(profile.formalEmployment===true) reasons.push('NSF membership is intended for eligible informal or self-employed people without a regular employer; formal employment requires confirmation with NSF.');
    if(profile.section40Option===2||profile.section40Option===3) reasons.push('NSF FAQ states Section 40 Options 2 and 3 are excluded because they include old-age benefits; Option 1 may remain eligible.');
    if(profile.providentFundMember===true) reasons.push('NSF eligibility excludes a provident-fund member.');
    if(profile.gpfMember===true) reasons.push('NSF eligibility excludes a Government Pension Fund member.');
    if(profile.governmentEmployee===true) reasons.push('NSF eligibility excludes a person currently serving in a government position covered by a public pension law.');
    if(profile.privateSchoolWelfareFundMember===true) reasons.push('NSF eligibility excludes a member of the private-school welfare fund.');
    if(profile.otherSpecifiedPublicPension===true) reasons.push('Other specified public-sector pension membership may exclude NSF eligibility.');
    return {eligibleForFurtherReview:reasons.length===0,reasons,disclaimer:'Preliminary screening only. Confirm all exclusions and current rules with the National Savings Fund.'};
  }
  function section39Screen(profile){
    const reasons=[];
    if(!Number.isInteger(profile.previousSection33Months)||profile.previousSection33Months<12) reasons.push('Section 39 requires at least 12 months previously insured under Section 33.');
    if(!Number.isInteger(profile.monthsSinceLeavingSection33)||profile.monthsSinceLeavingSection33<0||profile.monthsSinceLeavingSection33>6) reasons.push('Section 39 application must be made within six months after leaving employment.');
    if(profile.receivingSSODisabilityBenefit!==false) reasons.push('Confirm that the applicant is not receiving Social Security disability benefit.');
    return {eligibleForFurtherReview:reasons.length===0,reasons,monthlyContributionTHB:432,contributionWageBaseTHB:4800,disclaimer:'Preliminary screening only. Confirm the current application deadline and status directly with SSO.'};
  }
  const api={screenNSF,section39Screen};
  if(typeof module!=='undefined'&&module.exports) module.exports=api;
  root.RetireAsiaThailandEligibility=api;
})(typeof globalThis!=='undefined'?globalThis:this);