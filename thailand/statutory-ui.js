'use strict';
const byId = id => document.getElementById(id);
const baht = n => '฿' + Math.round(n).toLocaleString('en-US');
const say = (id, english, thai) => { byId(id).textContent = document.documentElement.lang === 'th' ? thai : english; };
const run = (id, fn) => byId(id).addEventListener('click', () => { try { fn(); } catch (error) { byId(id.replace('calc','out')).textContent = error.message; } });

run('s33calc', () => {
  const r = RetireAsiaThailandStatutory.section33Pension({
    contributionMonths: byId('s33months').value, averageLast60MonthWage: byId('s33wage').value,
    age: byId('s33age').value, insuredStatusEnded: byId('s33ended').checked
  });
  byId('s33out').textContent = r.eligible
    ? 'Estimated legacy-rule pension: ' + baht(r.monthlyPensionTHB) + ' / month (' + r.ratePercent + '% of average insured wage). ' + r.reason
    : r.reason;
});
run('s39calc', () => {
  const r = RetireAsiaThailandStatutory.section39ContributionRecord({months:byId('s39months').value});
  const e = RetireAsiaThailandEligibility.section39Screen({
    previousSection33Months:Number(byId('s39prior').value),
    monthsSinceLeavingSection33:Number(byId('s39since').value),
    receivingSSODisabilityBenefit:byId('s39disability').checked
  });
  byId('s39out').textContent = 'Illustrative contributions: ' + baht(r.totalContributionsTHB) + ' (' + baht(r.monthlyContributionTHB) + ' per month). Preliminary eligibility: ' + (e.eligibleForFurtherReview?'no screening exclusion entered':e.reasons.join(' ')) + '. Confirm directly with SSO.';
});
run('s40calc', () => {
  const option = Number(byId('s40option').value);
  const r = RetireAsiaThailandStatutory.section40ContributionRecord({option,months:byId('s40months').value,monthlyAdditionalSavingsTHB:byId('s40extra').value});
  const e = RetireAsiaThailandStatutory.section40Eligibility({
    thaiCitizen:byId('s40thai').checked, eligibleNonThaiIdentity:byId('s40nonthai').checked,
    age:Number(byId('s40age').value), section33Or39Insured:byId('s40other').checked, gpfMember:byId('s40gpf').checked, otherPublicPensionMember:byId('s40otherpublic').checked
  });
  const oldAgeText = option === 1
    ? 'Option 1 has no old-age benefit.'
    : option === 2
      ? 'Illustrative Option 2 old-age gratuity principal before SSO-declared annual returns: ' + baht(r.illustrativeOldAgePrincipalBeforeAnnualReturnsTHB) + '.'
      : 'Option 3 includes an old-age pension in the Ministry of Labour update, while an SSO information page still describes a lump-sum benefit. This preview does not calculate an Option 3 benefit until SSO confirms the operative formula.';
  byId('s40out').textContent = 'Preliminary eligibility: ' + (e.eligibleForFurtherReview?'no screening exclusion entered':e.reasons.join(' ')) + '. Member contributions entered: ' + baht(r.totalMemberContributionsTHB) + '. ' + oldAgeText + ' Additional savings entered: ' + baht(r.monthlyAdditionalSavingsTHB) + ' per month. Confirm current entitlement and returns with SSO.';
});
run('nsfcalc', () => {
  const r = RetireAsiaThailandStatutory.nsfProjection({
    currentAge:byId('nsfage').value, annualMemberDeposit:byId('nsfdeposit').value,
    years:byId('nsfyears').value, annualReturn:byId('nsfreturn').value
  });
  const e = RetireAsiaThailandEligibility.screenNSF({
    thaiCitizen:byId('nsfthai').checked, age:Number(byId('nsfage').value),
    ssoOldAgeInsured:byId('nsfsso').checked, section40Option:Number(byId('nsfs40').value),
    providentFundMember:byId('nsfpvd').checked, gpfMember:byId('nsfgpf').checked
  });
  byId('nsfout').textContent = 'Preliminary eligibility: ' + (e.eligibleForFurtherReview?'no screening exclusion entered':e.reasons.join(' ')) + '. Member deposits: ' + baht(r.totalMemberDepositsTHB) + '; government match scenario: ' + baht(r.totalGovernmentMatchingTHB) + '; projected account value: ' + baht(r.finalBalanceTHB) + '. Do not add this if the same NSF account is already included in another balance.';
});
run('pvdcalc', () => {
  const r = RetireAsiaThailandStatutory.providentFundProjection({
    openingBalance:byId('pvdbalance').value, monthlySalary:byId('pvdsalary').value,
    employeeRatePercent:byId('pvdemployee').value, employerRatePercent:byId('pvdemployer').value,
    years:byId('pvdyears').value, annualReturn:byId('pvdreturn').value,
    contributionGrowth:byId('pvdgrowth').value
  });
  byId('pvdout').textContent = 'Illustrative gross fund accumulation: ' + baht(r.finalGrossAccumulationTHB) + '. Employee contributions: ' + baht(r.totalEmployeeContributionsTHB) + '; employer contributions: ' + baht(r.totalEmployerContributionsTHB) + '. Actual employer vesting depends on fund rules. Enter this fund only once in Pillar 1.';
});
run('drawcalc', () => {
  const r = RetireAsiaThailandStatutory.retirementDrawdown({
    openingBalance:byId('drawbalance').value, monthlyExpense:byId('drawexpense').value,
    monthlyPension:byId('drawpension').value, annualReturn:byId('drawreturn').value,
    annualInflation:byId('drawinflation').value, annualPensionGrowth:byId('drawpensiongrowth').value,
    maxYears:byId('drawyears').value
  });
  byId('drawout').textContent = r.depletedAtMonth
    ? 'Funds are projected to deplete after ' + r.depletedAtMonth + ' months (' + (r.depletedAtMonth/12).toFixed(1) + ' years) under these assumptions.'
    : 'Funds remain after ' + r.yearsSimulated.toFixed(1) + ' years: ' + baht(r.finalBalanceTHB) + '.';
});
