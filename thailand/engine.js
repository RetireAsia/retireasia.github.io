/* RetireAsia Thailand V2.0 shared three-pillar projection engine.
 * Annual convention: each year's opening balance earns the assumed annual return;
 * that year's contribution is added at year end. Returns are assumptions, not guarantees.
 */
(function (root) {
  'use strict';
  function parseAmount(value, name) {
    const n = typeof value === 'number' ? value : Number(String(value ?? '').replace(/,/g, '').trim());
    if (!Number.isFinite(n) || n < 0) throw new RangeError(`${name} must be a finite non-negative number`);
    return n;
  }
  function parseRate(value, name, min = -100, max = 100) {
    const n = Number(value);
    if (!Number.isFinite(n) || n < min || n > max) throw new RangeError(`${name} must be between ${min}% and ${max}%`);
    return n;
  }
  function projectPillar({ openingBalance, annualContribution, annualReturn, contributionGrowth = 0, years, name = 'pillar' }) {
    const opening = parseAmount(openingBalance, `${name} opening balance`);
    const contribution = parseAmount(annualContribution, `${name} annual contribution`);
    const rate = parseRate(annualReturn, `${name} annual return`);
    const growth = parseRate(contributionGrowth, `${name} contribution growth`, -100, 1000);
    if (!Number.isInteger(years) || years < 0 || years > 60) throw new RangeError('years must be an integer from 0 to 60');
    let balance = opening;
    let nextContribution = contribution;
    const forecast = [];
    for (let year = 1; year <= years; year += 1) {
      const investmentGain = balance * rate / 100;
      const contributionAdded = nextContribution;
      balance = balance + investmentGain + contributionAdded;
      forecast.push({ year, openingBalance: balance - investmentGain - contributionAdded, investmentGain, contribution: contributionAdded, closingBalance: balance });
      nextContribution *= 1 + growth / 100;
    }
    return { name, openingBalance: opening, finalBalance: balance, totalContributions: forecast.reduce((s, r) => s + r.contribution, 0), totalGrowth: forecast.reduce((s, r) => s + r.investmentGain, 0), forecast };
  }
  function projectPlan(input) {
    const currentAge = Number(input.currentAge);
    const retirementAge = Number(input.retirementAge);
    if (!Number.isInteger(currentAge) || currentAge < 18 || currentAge > 99) throw new RangeError('Current age must be an integer from 18 to 99');
    if (!Number.isInteger(retirementAge) || retirementAge <= currentAge || retirementAge > 100) throw new RangeError('Retirement age must be greater than current age and no more than 100');
    const years = retirementAge - currentAge;
    const pillars = input.pillars.map(p => projectPillar({ ...p, years }));
    const total = pillars.reduce((s, p) => s + p.finalBalance, 0);
    const inflation = parseRate(input.inflation, 'annual inflation', 0, 30);
    const annual = Array.from({ length: years }, (_, i) => {
      const row = { age: currentAge + i + 1 };
      let combined = 0;
      pillars.forEach(p => { row[p.name] = p.forecast[i].closingBalance; combined += p.forecast[i].closingBalance; });
      row.combined = combined;
      row.todayValue = combined / Math.pow(1 + inflation / 100, i + 1);
      return row;
    });
    return { currentAge, retirementAge, years, pillars, total, inflation, todayValue: total / Math.pow(1 + inflation / 100, years), annual };
  }
  const api = { parseAmount, parseRate, projectPillar, projectPlan };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  root.RetireAsiaThailandEngine = api;
})(typeof globalThis !== 'undefined' ? globalThis : this);