import test from 'node:test';
import assert from 'node:assert/strict';
import {
  SALARY_REGIMES,
  calculateGrossToNet,
  calculateNetToGross,
  calculateProgressiveTax,
  calculateLoan,
  calculateSavings,
  convertCurrency,
  FALLBACK_VND_PER_UNIT,
  calculateBhxhLumpSum,
  calculateUnemploymentBenefit,
  CURRENCY_PAIR_PAGES,
} from '../src/assets/calculators.js';

test('2026/2027 5-bracket progressive tax matches exact statutory formula', () => {
  const brackets = SALARY_REGIMES['2027'].taxBrackets;

  // Bậc 1: 10M * 5% = 500k
  assert.equal(calculateProgressiveTax(10_000_000, brackets).totalTax, 500_000);
  // Bậc 2: 30M -> 0.5M + 20M * 10% = 2.5M
  assert.equal(calculateProgressiveTax(30_000_000, brackets).totalTax, 2_500_000);
  // Bậc 3: 60M -> 2.5M + 30M * 20% = 8.5M
  assert.equal(calculateProgressiveTax(60_000_000, brackets).totalTax, 8_500_000);
  // Bậc 4: 100M -> 8.5M + 40M * 30% = 20.5M
  assert.equal(calculateProgressiveTax(100_000_000, brackets).totalTax, 20_500_000);
  // Bậc 5: 120M -> 20.5M + 20M * 35% = 27.5M (= 35% * 120M - 14.5M)
  assert.equal(calculateProgressiveTax(120_000_000, brackets).totalTax, 27_500_000);
});

test('Gross-to-Net 2027 applies 50.6M BHXH cap, 114M Region I BHTN cap, and 15.5M/6.2M deductions', () => {
  const res = calculateGrossToNet({
    gross: 60_000_000,
    dependents: 1,
    region: 1,
    regimeId: '2027',
  });

  assert.equal(res.insurance.bhxh, 4_048_000);
  assert.equal(res.insurance.bhyt, 759_000);
  assert.equal(res.insurance.bhtn, 600_000);
  assert.equal(res.insurance.total, 5_407_000);
  assert.equal(res.taxableIncome, 32_893_000);
  assert.equal(res.pit, 3_078_600);
  assert.equal(res.net, 51_514_400);
});

test('Net-to-Gross roundtrips back to target Net accurately', () => {
  for (const targetNet of [12_000_000, 28_500_000, 55_000_000, 120_000_000]) {
    const res = calculateNetToGross({
      net: targetNet,
      dependents: 1,
      region: 1,
      regimeId: '2027',
    });
    assert.ok(
      Math.abs(res.net - targetNet) <= 2,
      `Expected Net ~${targetNet}, got ${res.net}`
    );
  }
});

test('Loan calculator reducing balance pays exact principal and handles promo -> floating transition', () => {
  const res = calculateLoan({
    principal: 1_200_000_000,
    months: 24,
    annualRate: 6.0,
    method: 'reducing',
    promoMonths: 12,
    floatingRate: 12.0,
  });

  assert.equal(res.schedule.length, 24);
  assert.equal(res.schedule[0].rateAnnual, 6);
  assert.equal(res.schedule[12].rateAnnual, 12);
  assert.equal(res.schedule[23].remainingBalance, 0);

  const sumPrincipal = res.schedule.reduce((acc, row) => acc + row.principal, 0);
  assert.equal(sumPrincipal, 1_200_000_000);
  assert.equal(res.firstMonthPayment, 56_000_000);
});

test('Savings calculator matches simple interest at maturity and compound monthly growth', () => {
  const simple = calculateSavings({
    initialDeposit: 100_000_000,
    monthlyContribution: 0,
    annualRate: 6,
    months: 12,
    compoundFrequency: 'end',
  });
  assert.equal(simple.totalInterest, 6_000_000);
  assert.equal(simple.finalBalance, 106_000_000);

  const compound = calculateSavings({
    initialDeposit: 100_000_000,
    monthlyContribution: 0,
    annualRate: 6,
    months: 12,
    compoundFrequency: 'monthly',
  });
  assert.ok(compound.finalBalance > simple.finalBalance);
});

test('Currency converter converts USD <-> VND and cross-rates accurately', () => {
  const vnd = convertCurrency(100, 'USD', 'VND', FALLBACK_VND_PER_UNIT);
  assert.equal(vnd, 2_545_000);

  const backToUsd = convertCurrency(vnd, 'VND', 'USD', FALLBACK_VND_PER_UNIT);
  assert.equal(Math.round(backToUsd), 100);
  assert.equal(CURRENCY_PAIR_PAGES.length, 12);
});

test('BHXH 1 lần applies 2026 slippage factors, pre-2014 odd-month transfer, and under-12-month cap', () => {
  // 2025 full year (factor 1.00) at 10M -> 12 months, MBQTL = 10M, 1 year >= 2014 -> 2 * 10M = 20M
  const oneYear = calculateBhxhLumpSum([
    { fromMonth: 1, fromYear: 2025, toMonth: 12, toYear: 2025, monthlySalary: 10_000_000 },
  ]);
  assert.equal(oneYear.totalMonths, 12);
  assert.equal(oneYear.mbqtl, 10_000_000);
  assert.equal(oneYear.lumpSum, 20_000_000);

  // Under 12 months: 6 months in 2025 at 10M -> 22% * 60M = 13.2M (< 2 * 10M)
  const underYear = calculateBhxhLumpSum([
    { fromMonth: 1, fromYear: 2025, toMonth: 6, toYear: 2025, monthlySalary: 10_000_000 },
  ]);
  assert.equal(underYear.underOneYear, true);
  assert.equal(underYear.lumpSum, 13_200_000);

  // Pre-2014 odd months transfer: 15 months before 2014 (1y + 3m) + 12 months in 2014 ->
  // 1y before 2014, 15 months from 2014 -> 1.5 years from 2014
  const mixed = calculateBhxhLumpSum([
    { fromMonth: 10, fromYear: 2012, toMonth: 12, toYear: 2014, monthlySalary: 10_000_000 },
  ]);
  assert.equal(mixed.yearsBefore2014, 1);
  assert.equal(mixed.yearsFrom2014, 1.5);
});

test('Unemployment benefit applies Luật Việc làm 2025 rules and 2026 vs 2027 regional caps', () => {
  // 62 months, avg 6M, Region I, 2026 -> 5 benefit months, 2 reserved months, 3.6M/month
  const basic = calculateUnemploymentBenefit({
    avgSalary6Months: 6_000_000,
    totalMonths: 62,
    region: 1,
    regimeId: '2026',
  });
  assert.equal(basic.eligible, true);
  assert.equal(basic.benefitMonths, 5);
  assert.equal(basic.reservedMonths, 2);
  assert.equal(basic.monthlyBenefit, 3_600_000);
  assert.equal(basic.totalBenefit, 18_000_000);

  // High salary 60M -> 60% = 36M, capped at 5 * 5.7M = 28.5M in 2027 Region I
  const capped2027 = calculateUnemploymentBenefit({
    avgSalary6Months: 60_000_000,
    totalMonths: 150,
    region: 1,
    regimeId: '2027',
  });
  assert.equal(capped2027.isCapped, true);
  assert.equal(capped2027.monthlyBenefit, 28_500_000);
  assert.equal(capped2027.benefitMonths, 12);
  assert.equal(capped2027.reservedMonths, 0);

  // Under 12 months -> not eligible
  const ineligible = calculateUnemploymentBenefit({
    avgSalary6Months: 15_000_000,
    totalMonths: 10,
    region: 1,
    regimeId: '2027',
  });
  assert.equal(ineligible.eligible, false);
  assert.equal(ineligible.monthlyBenefit, 0);
  assert.equal(ineligible.reservedMonths, 10);
});
