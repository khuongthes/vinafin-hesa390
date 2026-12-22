/**
 * Pure financial calculation engines for VinaFin (shared by browser & Node tests).
 * Verified against Vietnam regulations as of Dec 2026:
 * - Luật Thuế TNCN 2025 (effective from 2026 tax year):
 *   Personal deduction: 15,500,000 VND/month; Dependent: 6,200,000 VND/month
 *   5-bracket progressive tax: 5% (<=10M), 10% (10-30M), 20% (30-60M), 30% (60-100M), 35% (>100M)
 * - Nghị định 161/2026/NĐ-CP (from 01/07/2026): Base salary 2,530,000 VND -> BHXH/BHYT cap 50,600,000 VND
 * - Nghị định 293/2025/NĐ-CP (2026): Regional minimum wages 5.31M / 4.73M / 4.14M / 3.70M
 * - Nghị định 399/2026/NĐ-CP (from 01/01/2027): Regional minimum wages 5.70M / 5.08M / 4.45M / 4.04M
 */

export const SALARY_REGIMES = {
  '2027': {
    id: '2027',
    label: 'Quy định từ 01/01/2027 (NĐ 399/2026 & Luật Thuế TNCN 2025)',
    shortLabel: 'Từ 01/01/2027',
    baseSalary: 2_530_000,
    personalDeduction: 15_500_000,
    dependentDeduction: 6_200_000,
    regionMinWages: {
      1: 5_700_000,
      2: 5_080_000,
      3: 4_450_000,
      4: 4_040_000,
    },
    taxBrackets: [
      { max: 10_000_000, rate: 0.05, label: 'Đến 10 triệu' },
      { max: 30_000_000, rate: 0.10, label: 'Trên 10 đến 30 triệu' },
      { max: 60_000_000, rate: 0.20, label: 'Trên 30 đến 60 triệu' },
      { max: 100_000_000, rate: 0.30, label: 'Trên 60 đến 100 triệu' },
      { max: Infinity, rate: 0.35, label: 'Trên 100 triệu' },
    ],
  },
  '2026': {
    id: '2026',
    label: 'Quy định năm 2026 (NĐ 293/2025 & Luật Thuế TNCN 2025)',
    shortLabel: 'Năm 2026 (từ 01/07)',
    baseSalary: 2_530_000,
    personalDeduction: 15_500_000,
    dependentDeduction: 6_200_000,
    regionMinWages: {
      1: 5_310_000,
      2: 4_730_000,
      3: 4_140_000,
      4: 3_700_000,
    },
    taxBrackets: [
      { max: 10_000_000, rate: 0.05, label: 'Đến 10 triệu' },
      { max: 30_000_000, rate: 0.10, label: 'Trên 10 đến 30 triệu' },
      { max: 60_000_000, rate: 0.20, label: 'Trên 30 đến 60 triệu' },
      { max: 100_000_000, rate: 0.30, label: 'Trên 60 đến 100 triệu' },
      { max: Infinity, rate: 0.35, label: 'Trên 100 triệu' },
    ],
  },
  'legacy2025': {
    id: 'legacy2025',
    label: 'Quy định cũ trước 2026 (Biểu 7 bậc — để so sánh)',
    shortLabel: 'Quy định cũ (trước 2026)',
    baseSalary: 2_340_000,
    personalDeduction: 11_000_000,
    dependentDeduction: 4_400_000,
    regionMinWages: {
      1: 4_960_000,
      2: 4_410_000,
      3: 3_860_000,
      4: 3_450_000,
    },
    taxBrackets: [
      { max: 5_000_000, rate: 0.05, label: 'Đến 5 triệu' },
      { max: 10_000_000, rate: 0.10, label: 'Trên 5 đến 10 triệu' },
      { max: 18_000_000, rate: 0.15, label: 'Trên 10 đến 18 triệu' },
      { max: 32_000_000, rate: 0.20, label: 'Trên 18 đến 32 triệu' },
      { max: 52_000_000, rate: 0.25, label: 'Trên 32 đến 52 triệu' },
      { max: 80_000_000, rate: 0.30, label: 'Trên 52 đến 80 triệu' },
      { max: Infinity, rate: 0.35, label: 'Trên 80 triệu' },
    ],
  },
};

export const INSURANCE_RATES = {
  employee: { bhxh: 0.08, bhyt: 0.015, bhtn: 0.01 },
  employer: { bhxh: 0.175, bhyt: 0.03, bhtn: 0.01 },
};

export function calculateProgressiveTax(taxableIncome, brackets) {
  const income = Math.max(0, taxableIncome);
  let prevMax = 0;
  let totalTax = 0;
  const breakdown = [];

  for (const bracket of brackets) {
    const slice = income > prevMax ? Math.min(income, bracket.max) - prevMax : 0;
    const tax = slice * bracket.rate;
    totalTax += tax;
    breakdown.push({
      label: bracket.label,
      rate: bracket.rate,
      taxablePart: Math.round(slice),
      taxAmount: Math.round(tax),
    });
    prevMax = bracket.max;
  }

  return {
    totalTax: Math.round(totalTax),
    breakdown,
  };
}

export function calculateGrossToNet({
  gross,
  dependents = 0,
  region = 1,
  regimeId = '2027',
  insuranceMode = 'official',
  customInsuranceBase = 0,
}) {
  const regime = SALARY_REGIMES[regimeId] || SALARY_REGIMES['2027'];
  const safeGross = Math.max(0, Number(gross) || 0);
  const safeDependents = Math.max(0, Math.floor(Number(dependents) || 0));
  const regionWage = regime.regionMinWages[region] || regime.regionMinWages[1];

  const bhxhCap = regime.baseSalary * 20;
  const bhtnCap = regionWage * 20;

  const rawInsBase =
    insuranceMode === 'custom'
      ? Math.max(0, Number(customInsuranceBase) || 0)
      : safeGross;

  const bhxhBase = Math.min(rawInsBase, bhxhCap);
  const bhtnBase = Math.min(rawInsBase, bhtnCap);

  const empBhxh = Math.round(bhxhBase * INSURANCE_RATES.employee.bhxh);
  const empBhyt = Math.round(bhxhBase * INSURANCE_RATES.employee.bhyt);
  const empBhtn = Math.round(bhtnBase * INSURANCE_RATES.employee.bhtn);
  const empTotalInsurance = empBhxh + empBhyt + empBhtn;

  const preTaxIncome = Math.max(0, safeGross - empTotalInsurance);
  const personalDeduction = regime.personalDeduction;
  const dependentDeductionTotal = safeDependents * regime.dependentDeduction;
  const taxableIncome = Math.max(
    0,
    preTaxIncome - personalDeduction - dependentDeductionTotal
  );

  const { totalTax: pit, breakdown: taxBreakdown } = calculateProgressiveTax(
    taxableIncome,
    regime.taxBrackets
  );

  const net = Math.max(0, Math.round(safeGross - empTotalInsurance - pit));

  const erBhxh = Math.round(bhxhBase * INSURANCE_RATES.employer.bhxh);
  const erBhyt = Math.round(bhxhBase * INSURANCE_RATES.employer.bhyt);
  const erBhtn = Math.round(bhtnBase * INSURANCE_RATES.employer.bhtn);
  const erTotalInsurance = erBhxh + erBhyt + erBhtn;
  const employerTotalCost = Math.round(safeGross + erTotalInsurance);

  return {
    regime,
    gross: Math.round(safeGross),
    net,
    dependents: safeDependents,
    region,
    regionWage,
    bhxhCap,
    bhtnCap,
    insurance: {
      baseUsed: Math.round(rawInsBase),
      bhxh: empBhxh,
      bhyt: empBhyt,
      bhtn: empBhtn,
      total: empTotalInsurance,
    },
    preTaxIncome: Math.round(preTaxIncome),
    personalDeduction,
    dependentDeductionTotal,
    taxableIncome: Math.round(taxableIncome),
    pit,
    taxBreakdown,
    employer: {
      bhxh: erBhxh,
      bhyt: erBhyt,
      bhtn: erBhtn,
      totalInsurance: erTotalInsurance,
      totalCost: employerTotalCost,
    },
  };
}

export function calculateNetToGross({
  net,
  dependents = 0,
  region = 1,
  regimeId = '2027',
  insuranceMode = 'official',
  customInsuranceBase = 0,
}) {
  const targetNet = Math.max(0, Math.round(Number(net) || 0));
  if (targetNet === 0) {
    return calculateGrossToNet({
      gross: 0,
      dependents,
      region,
      regimeId,
      insuranceMode,
      customInsuranceBase,
    });
  }

  let low = targetNet;
  let high = Math.max(targetNet * 2, targetNet + 50_000_000);

  while (
    calculateGrossToNet({
      gross: high,
      dependents,
      region,
      regimeId,
      insuranceMode,
      customInsuranceBase,
    }).net < targetNet
  ) {
    high *= 2;
    if (high > 100_000_000_000) break;
  }

  for (let i = 0; i < 60; i++) {
    const mid = (low + high) / 2;
    const res = calculateGrossToNet({
      gross: mid,
      dependents,
      region,
      regimeId,
      insuranceMode,
      customInsuranceBase,
    });
    if (res.net < targetNet) {
      low = mid;
    } else {
      high = mid;
    }
  }

  const bestGross = Math.round(high);
  return calculateGrossToNet({
    gross: bestGross,
    dependents,
    region,
    regimeId,
    insuranceMode,
    customInsuranceBase,
  });
}

/**
 * Loan & Installment Calculator
 * Supports:
 * - 'reducing': Dư nợ giảm dần (equal principal each month, interest on remaining balance)
 * - 'annuity': Trả đều hàng tháng (PMT, fixed monthly payment within rate phase)
 * - 'flat': Lãi tính trên dư nợ ban đầu (trả góp tiêu dùng phẳng)
 * Supports optional promotional rate period (`promoMonths`) followed by `floatingRate`.
 */
export function calculateLoan({
  principal,
  months,
  annualRate,
  method = 'reducing',
  promoMonths = 0,
  floatingRate = null,
}) {
  const P = Math.max(0, Number(principal) || 0);
  const n = Math.max(1, Math.min(600, Math.floor(Number(months) || 12)));
  const r1 = Math.max(0, Number(annualRate) || 0) / 100 / 12;
  const pMonths = Math.max(0, Math.min(n, Math.floor(Number(promoMonths) || 0)));
  const r2 =
    pMonths > 0 && floatingRate !== null && floatingRate !== ''
      ? Math.max(0, Number(floatingRate) || 0) / 100 / 12
      : r1;

  const schedule = [];
  let balance = P;
  let totalInterest = 0;
  let totalPayment = 0;
  let maxMonthlyPayment = 0;

  const getRate = (monthIndex) => (pMonths > 0 && monthIndex > pMonths ? r2 : r1);

  const calcPmt = (bal, monthlyRate, remainingMonths) => {
    if (remainingMonths <= 0) return 0;
    if (monthlyRate === 0) return bal / remainingMonths;
    const factor = Math.pow(1 + monthlyRate, remainingMonths);
    return (bal * (monthlyRate * factor)) / (factor - 1);
  };

  let currentAnnuityPmt = method === 'annuity' ? calcPmt(P, r1, n) : 0;

  for (let m = 1; m <= n; m++) {
    const rate = getRate(m);

    if (method === 'annuity' && pMonths > 0 && m === pMonths + 1) {
      currentAnnuityPmt = calcPmt(balance, rate, n - m + 1);
    }

    let interestPay = 0;
    let principalPay = 0;

    if (method === 'reducing') {
      principalPay = m === n ? balance : P / n;
      interestPay = balance * rate;
    } else if (method === 'annuity') {
      interestPay = balance * rate;
      principalPay = m === n ? balance : Math.min(balance, currentAnnuityPmt - interestPay);
    } else {
      // flat rate on initial principal
      principalPay = m === n ? balance : P / n;
      interestPay = P * rate;
    }

    const payment = principalPay + interestPay;
    balance = Math.max(0, balance - principalPay);

    const roundedPrincipal = Math.round(principalPay);
    const roundedInterest = Math.round(interestPay);
    const roundedPayment = roundedPrincipal + roundedInterest;

    totalInterest += roundedInterest;
    totalPayment += roundedPayment;
    if (roundedPayment > maxMonthlyPayment) {
      maxMonthlyPayment = roundedPayment;
    }

    schedule.push({
      month: m,
      rateAnnual: Number((rate * 12 * 100).toFixed(2)),
      principal: roundedPrincipal,
      interest: roundedInterest,
      payment: roundedPayment,
      remainingBalance: m === n ? 0 : Math.round(balance),
    });
  }

  return {
    principal: Math.round(P),
    months: n,
    method,
    firstMonthPayment: schedule[0]?.payment ?? 0,
    lastMonthPayment: schedule[schedule.length - 1]?.payment ?? 0,
    maxMonthlyPayment,
    totalInterest: Math.round(totalInterest),
    totalPayment: Math.round(P) + Math.round(totalInterest),
    schedule,
  };
}

/**
 * Savings & Compound Interest Calculator
 * Supports one-time bank deposit and recurring monthly savings with compounding.
 */
export function calculateSavings({
  initialDeposit,
  monthlyContribution = 0,
  annualRate,
  months,
  compoundFrequency = 'monthly', // 'monthly' | 'quarterly' | 'yearly' | 'end'
}) {
  const initial = Math.max(0, Number(initialDeposit) || 0);
  const monthly = Math.max(0, Number(monthlyContribution) || 0);
  const rate = Math.max(0, Number(annualRate) || 0) / 100;
  const totalMonths = Math.max(1, Math.min(600, Math.floor(Number(months) || 12)));

  let balance = initial;
  let accruedInterest = 0;
  let totalContributed = initial;
  const yearlyPoints = [];

  for (let m = 1; m <= totalMonths; m++) {
    if (m > 1 || monthly > 0) {
      balance += monthly;
      totalContributed += monthly;
    }

    const monthlyInterest = balance * (rate / 12);

    if (compoundFrequency === 'monthly') {
      balance += monthlyInterest;
    } else if (compoundFrequency === 'quarterly') {
      accruedInterest += monthlyInterest;
      if (m % 3 === 0 || m === totalMonths) {
        balance += accruedInterest;
        accruedInterest = 0;
      }
    } else if (compoundFrequency === 'yearly') {
      accruedInterest += monthlyInterest;
      if (m % 12 === 0 || m === totalMonths) {
        balance += accruedInterest;
        accruedInterest = 0;
      }
    } else {
      // 'end': simple interest paid at maturity
      accruedInterest += monthlyInterest;
      if (m === totalMonths) {
        balance += accruedInterest;
        accruedInterest = 0;
      }
    }

    if (m % 12 === 0 || m === totalMonths) {
      const currentTotal = balance + accruedInterest;
      yearlyPoints.push({
        month: m,
        label: m % 12 === 0 ? `Năm ${m / 12}` : `${m} tháng`,
        principal: Math.round(totalContributed),
        interest: Math.round(Math.max(0, currentTotal - totalContributed)),
        balance: Math.round(currentTotal),
      });
    }
  }

  const finalBalance = Math.round(balance + accruedInterest);
  const totalPrincipal = Math.round(totalContributed);
  const totalInterest = Math.max(0, finalBalance - totalPrincipal);
  const effectiveYieldPct =
    totalPrincipal > 0 ? Number(((totalInterest / totalPrincipal) * 100).toFixed(2)) : 0;

  return {
    initialDeposit: Math.round(initial),
    monthlyContribution: Math.round(monthly),
    months: totalMonths,
    annualRate: Number(annualRate) || 0,
    compoundFrequency,
    totalPrincipal,
    totalInterest,
    finalBalance,
    effectiveYieldPct,
    yearlyPoints,
  };
}

/**
 * Currency conversion helper using VND-per-unit map (`vndPerUnit`).
 * Example: vndPerUnit = { VND: 1, USD: 25450, EUR: 27100, JPY: 168 }
 */
export function convertCurrency(amount, fromCode, toCode, vndPerUnit) {
  const safeAmount = Math.max(0, Number(amount) || 0);
  const fromRate = vndPerUnit[fromCode];
  const toRate = vndPerUnit[toCode];
  if (!fromRate || !toRate) return 0;
  const amountInVnd = safeAmount * fromRate;
  return amountInVnd / toRate;
}

/**
 * Fallback exchange rates (VND per 1 unit of foreign currency)
 * Used only when live upstream APIs are unavailable.
 */
export const FALLBACK_VND_PER_UNIT = {
  VND: 1,
  USD: 25450,
  EUR: 27650,
  GBP: 32300,
  JPY: 168.5,
  KRW: 18.4,
  AUD: 16650,
  CAD: 18450,
  SGD: 19100,
  CNY: 3530,
  THB: 745,
  TWD: 790,
  HKD: 3270,
  MYR: 5760,
  CHF: 28900,
  NZD: 15100,
};

export const CURRENCY_META = [
  { code: 'VND', name: 'Đồng Việt Nam', symbol: '₫', flag: 'VN' },
  { code: 'USD', name: 'Đô la Mỹ', symbol: '$', flag: 'US' },
  { code: 'EUR', name: 'Euro (Châu Âu)', symbol: '€', flag: 'EU' },
  { code: 'JPY', name: 'Yên Nhật', symbol: '¥', flag: 'JP' },
  { code: 'KRW', name: 'Won Hàn Quốc', symbol: '₩', flag: 'KR' },
  { code: 'GBP', name: 'Bảng Anh', symbol: '£', flag: 'GB' },
  { code: 'AUD', name: 'Đô la Úc', symbol: 'A$', flag: 'AU' },
  { code: 'SGD', name: 'Đô la Singapore', symbol: 'S$', flag: 'SG' },
  { code: 'CNY', name: 'Nhân dân tệ', symbol: '¥', flag: 'CN' },
  { code: 'THB', name: 'Baht Thái Lan', symbol: '฿', flag: 'TH' },
  { code: 'CAD', name: 'Đô la Canada', symbol: 'C$', flag: 'CA' },
  { code: 'TWD', name: 'Đài tệ mới', symbol: 'NT$', flag: 'TW' },
  { code: 'HKD', name: 'Đô la Hồng Kông', symbol: 'HK$', flag: 'HK' },
  { code: 'MYR', name: 'Ringgit Malaysia', symbol: 'RM', flag: 'MY' },
  { code: 'CHF', name: 'Franc Thụy Sĩ', symbol: 'CHF', flag: 'CH' },
  { code: 'NZD', name: 'Đô la New Zealand', symbol: 'NZ$', flag: 'NZ' },
];

/**
 * Hệ số điều chỉnh tiền lương tháng đã đóng BHXH năm 2026
 * Căn cứ Công văn 340/BHXH-CSXH ngày 03/02/2026 của BHXH Việt Nam
 * (Nghị định 158/2025/NĐ-CP & Nghị định 159/2025/NĐ-CP).
 */
export const BHXH_SLIPPAGE_2026 = {
  pre1995: 5.81,
  1995: 4.91,
  1996: 4.65,
  1997: 4.50,
  1998: 4.18,
  1999: 4.01,
  2000: 4.07,
  2001: 4.09,
  2002: 3.94,
  2003: 3.81,
  2004: 3.54,
  2005: 3.27,
  2006: 3.05,
  2007: 2.81,
  2008: 2.29,
  2009: 2.14,
  2010: 1.96,
  2011: 1.65,
  2012: 1.51,
  2013: 1.42,
  2014: 1.36,
  2015: 1.36,
  2016: 1.32,
  2017: 1.28,
  2018: 1.23,
  2019: 1.20,
  2020: 1.16,
  2021: 1.14,
  2022: 1.11,
  2023: 1.07,
  2024: 1.03,
  2025: 1.00,
  2026: 1.00,
  2027: 1.00,
};

export function getBhxhSlippageFactor(year) {
  const y = Number(year);
  if (!Number.isFinite(y) || y < 1995) return BHXH_SLIPPAGE_2026.pre1995;
  if (y >= 2025) return 1.0;
  return BHXH_SLIPPAGE_2026[y] ?? 1.0;
}

/**
 * Tính BHXH một lần theo Luật BHXH 41/2024/QH15 (Điều 70) & Công văn 340/BHXH-CSXH 2026.
 * periods: [{ fromMonth, fromYear, toMonth, toYear, monthlySalary }]
 */
export function calculateBhxhLumpSum(periods = []) {
  let monthsBefore2014 = 0;
  let monthsFrom2014 = 0;
  let totalRawSalary = 0;
  let totalAdjustedSalary = 0;
  const yearBreakdownMap = new Map();
  let hasPreJuly2025 = false;

  for (const period of periods) {
    const startY = Math.max(1980, Math.min(2035, Math.floor(Number(period.fromYear) || 2020)));
    const startM = Math.max(1, Math.min(12, Math.floor(Number(period.fromMonth) || 1)));
    const endY = Math.max(1980, Math.min(2035, Math.floor(Number(period.toYear) || startY)));
    const endM = Math.max(1, Math.min(12, Math.floor(Number(period.toMonth) || 12)));
    const salary = Math.max(0, Number(period.monthlySalary) || 0);

    const startIdx = startY * 12 + (startM - 1);
    const endIdx = endY * 12 + (endM - 1);
    if (endIdx < startIdx || salary <= 0) continue;

    for (let idx = startIdx; idx <= endIdx; idx++) {
      const y = Math.floor(idx / 12);
      const m = (idx % 12) + 1;
      if (y < 2025 || (y === 2025 && m < 7)) {
        hasPreJuly2025 = true;
      }
      if (y < 2014) {
        monthsBefore2014 += 1;
      } else {
        monthsFrom2014 += 1;
      }

      const factor = getBhxhSlippageFactor(y);
      const adjusted = salary * factor;
      totalRawSalary += salary;
      totalAdjustedSalary += adjusted;

      const existing = yearBreakdownMap.get(y) || {
        year: y,
        factor,
        months: 0,
        rawTotal: 0,
        adjustedTotal: 0,
      };
      existing.months += 1;
      existing.rawTotal += salary;
      existing.adjustedTotal += adjusted;
      yearBreakdownMap.set(y, existing);
    }
  }

  const totalMonths = monthsBefore2014 + monthsFrom2014;
  if (totalMonths === 0) {
    return {
      totalMonths: 0,
      monthsBefore2014: 0,
      monthsFrom2014: 0,
      yearsBefore2014: 0,
      yearsFrom2014: 0,
      mbqtl: 0,
      amountBefore2014: 0,
      amountFrom2014: 0,
      lumpSum: 0,
      underOneYear: false,
      hasPreJuly2025: false,
      totalRawSalary: 0,
      totalAdjustedSalary: 0,
      yearBreakdown: [],
    };
  }

  const mbqtl = totalAdjustedSalary / totalMonths;
  let yearsBefore2014 = 0;
  let yearsFrom2014 = 0;
  let amountBefore2014 = 0;
  let amountFrom2014 = 0;
  let lumpSum = 0;
  const underOneYear = totalMonths < 12;

  if (underOneYear) {
    lumpSum = Math.round(Math.min(0.22 * totalAdjustedSalary, 2 * mbqtl));
    amountFrom2014 = lumpSum;
  } else {
    // Chuyển tháng lẻ trước 2014 sang giai đoạn từ 2014 trở đi để hưởng hệ số 2,0
    const fullBefore = Math.floor(monthsBefore2014 / 12);
    const oddBefore = monthsBefore2014 % 12;
    const combinedFrom2014 = monthsFrom2014 + oddBefore;
    const fullFrom2014 = Math.floor(combinedFrom2014 / 12);
    const oddAfter = combinedFrom2014 % 12;
    const oddRoundedYears = oddAfter === 0 ? 0 : oddAfter <= 6 ? 0.5 : 1.0;

    yearsBefore2014 = fullBefore;
    yearsFrom2014 = fullFrom2014 + oddRoundedYears;

    amountBefore2014 = Math.round(1.5 * mbqtl * yearsBefore2014);
    amountFrom2014 = Math.round(2.0 * mbqtl * yearsFrom2014);
    lumpSum = Math.round(1.5 * mbqtl * yearsBefore2014 + 2.0 * mbqtl * yearsFrom2014);
  }

  const yearBreakdown = Array.from(yearBreakdownMap.values())
    .sort((a, b) => a.year - b.year)
    .map((item) => ({
      ...item,
      rawTotal: Math.round(item.rawTotal),
      adjustedTotal: Math.round(item.adjustedTotal),
    }));

  return {
    totalMonths,
    monthsBefore2014,
    monthsFrom2014,
    yearsBefore2014,
    yearsFrom2014,
    mbqtl: Math.round(mbqtl),
    amountBefore2014,
    amountFrom2014,
    lumpSum,
    underOneYear,
    hasPreJuly2025,
    totalRawSalary: Math.round(totalRawSalary),
    totalAdjustedSalary: Math.round(totalAdjustedSalary),
    yearBreakdown,
  };
}

/**
 * Tính trợ cấp thất nghiệp theo Luật Việc làm 74/2025/QH15 (Điều 39)
 * và mức lương tối thiểu vùng 2026 (NĐ 293/2025) / 2027 (NĐ 399/2026).
 */
export function calculateUnemploymentBenefit({
  avgSalary6Months,
  totalMonths = 36,
  region = 1,
  regimeId = '2027',
}) {
  const regime = SALARY_REGIMES[regimeId === '2026' ? '2026' : '2027'];
  const safeAvg = Math.max(0, Number(avgSalary6Months) || 0);
  const safeMonths = Math.max(0, Math.floor(Number(totalMonths) || 0));
  const regionWage = regime.regionMinWages[region] || regime.regionMinWages[1];
  const maxMonthlyCap = regionWage * 5;

  const eligible = safeMonths >= 12 && safeAvg > 0;
  let benefitMonths = 0;
  let reservedMonths = 0;

  if (safeMonths < 12) {
    benefitMonths = 0;
    reservedMonths = safeMonths;
  } else if (safeMonths <= 36) {
    benefitMonths = 3;
    reservedMonths = 0;
  } else {
    const extraMonths = Math.floor((safeMonths - 36) / 12);
    benefitMonths = Math.min(12, 3 + extraMonths);
    reservedMonths = benefitMonths < 12 ? (safeMonths - 36) % 12 : 0;
  }

  const rawMonthlyBenefit = Math.round(safeAvg * 0.6);
  const monthlyBenefit = eligible ? Math.min(rawMonthlyBenefit, maxMonthlyCap) : 0;
  const isCapped = eligible && rawMonthlyBenefit > maxMonthlyCap;
  const totalBenefit = monthlyBenefit * benefitMonths;

  return {
    regime,
    region,
    regionWage,
    avgSalary6Months: Math.round(safeAvg),
    totalMonths: safeMonths,
    eligible,
    benefitMonths,
    reservedMonths,
    rawMonthlyBenefit,
    maxMonthlyCap,
    monthlyBenefit,
    isCapped,
    totalBenefit,
  };
}

/**
 * Danh mục 12 cặp tiền tệ phổ biến cho các trang Programmatic SEO (/ty-gia/<slug>/)
 */
export const CURRENCY_PAIR_PAGES = [
  {
    code: 'USD',
    slug: 'usd-sang-vnd',
    name: 'Đô la Mỹ',
    shortName: 'USD',
    defaultAmount: 100,
    denominations: [1, 5, 10, 20, 50, 100, 500, 1000, 5000, 10000],
    seoHighlight: '1 USD, 100 USD, 1.000 USD bằng bao nhiêu tiền Việt Nam',
  },
  {
    code: 'EUR',
    slug: 'eur-sang-vnd',
    name: 'Euro (Châu Âu)',
    shortName: 'Euro',
    defaultAmount: 100,
    denominations: [1, 5, 10, 20, 50, 100, 500, 1000, 5000],
    seoHighlight: '1 Euro, 100 EUR, 1.000 EUR đổi ra tiền Việt hôm nay',
  },
  {
    code: 'JPY',
    slug: 'jpy-sang-vnd',
    name: 'Yên Nhật',
    shortName: 'Yên Nhật',
    defaultAmount: 10000,
    denominations: [1, 100, 1000, 5000, 10000, 50000, 100000, 500000, 1000000],
    seoHighlight: '1 Yên, 1 Man (10.000 Yên), 10 Man Nhật bằng bao nhiêu tiền Việt',
  },
  {
    code: 'KRW',
    slug: 'krw-sang-vnd',
    name: 'Won Hàn Quốc',
    shortName: 'Won Hàn Quốc',
    defaultAmount: 100000,
    denominations: [100, 1000, 5000, 10000, 50000, 100000, 500000, 1000000],
    seoHighlight: '1.000 Won, 100.000 Won, 1 triệu Won Hàn Quốc sang tiền Việt',
  },
  {
    code: 'GBP',
    slug: 'gbp-sang-vnd',
    name: 'Bảng Anh',
    shortName: 'Bảng Anh',
    defaultAmount: 100,
    denominations: [1, 5, 10, 20, 50, 100, 500, 1000],
    seoHighlight: '1 Bảng Anh, 100 GBP, 1.000 Bảng Anh đổi sang VND',
  },
  {
    code: 'AUD',
    slug: 'aud-sang-vnd',
    name: 'Đô la Úc',
    shortName: 'Đô Úc',
    defaultAmount: 100,
    denominations: [1, 10, 50, 100, 500, 1000, 5000],
    seoHighlight: '1 Đô Úc, 100 AUD, 1.000 AUD bằng bao nhiêu VND',
  },
  {
    code: 'SGD',
    slug: 'sgd-sang-vnd',
    name: 'Đô la Singapore',
    shortName: 'Đô Sing',
    defaultAmount: 100,
    denominations: [1, 10, 50, 100, 500, 1000, 5000],
    seoHighlight: '1 Đô Singapore, 100 SGD, 1.000 SGD đổi sang tiền Việt',
  },
  {
    code: 'CNY',
    slug: 'cny-sang-vnd',
    name: 'Nhân dân tệ (Trung Quốc)',
    shortName: 'Nhân dân tệ',
    defaultAmount: 100,
    denominations: [1, 10, 50, 100, 500, 1000, 5000, 10000],
    seoHighlight: '1 Tệ, 100 Nhân dân tệ, 1.000 Tệ Trung Quốc bằng bao nhiêu VND',
  },
  {
    code: 'THB',
    slug: 'thb-sang-vnd',
    name: 'Baht Thái Lan',
    shortName: 'Baht Thái',
    defaultAmount: 1000,
    denominations: [1, 20, 100, 500, 1000, 5000, 10000],
    seoHighlight: '1 Baht Thái, 1.000 Baht, 10.000 Baht đổi ra tiền Việt',
  },
  {
    code: 'TWD',
    slug: 'twd-sang-vnd',
    name: 'Đài tệ mới (Đài Loan)',
    shortName: 'Đài tệ',
    defaultAmount: 1000,
    denominations: [1, 100, 500, 1000, 5000, 10000, 50000],
    seoHighlight: '1 Đài tệ, 1.000 Đài tệ, 10.000 TWD bằng bao nhiêu tiền Việt',
  },
  {
    code: 'CAD',
    slug: 'cad-sang-vnd',
    name: 'Đô la Canada',
    shortName: 'Đô Canada',
    defaultAmount: 100,
    denominations: [1, 10, 50, 100, 500, 1000, 5000],
    seoHighlight: '1 Đô Canada, 100 CAD, 1.000 CAD đổi sang VND',
  },
  {
    code: 'MYR',
    slug: 'myr-sang-vnd',
    name: 'Ringgit Malaysia',
    shortName: 'Ringgit',
    defaultAmount: 100,
    denominations: [1, 10, 50, 100, 500, 1000, 5000],
    seoHighlight: '1 Ringgit Malaysia, 100 MYR, 1.000 MYR bằng bao nhiêu VND',
  },
];
