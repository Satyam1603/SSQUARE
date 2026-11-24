/**
 * Latest Statutory Tax & Compliance Information Utility
 * Updated as per Budget 2024 / FY 2024-25, FY 2025-26 & FY 2026-27 (AY 2025-26, 2026-27, 2027-28)
 */

// Dynamically compute Financial Year and Assessment Year based on reference date
export function getTaxYears(currentDate = new Date()) {
  const month = currentDate.getMonth(); // 0 = Jan, 3 = April
  const year = currentDate.getFullYear();
  
  // In India, Financial Year starts April 1st and ends March 31st
  let fyStartYear = month >= 3 ? year : year - 1;
  let fyEndYear = fyStartYear + 1;
  let ayStartYear = fyEndYear;
  let ayEndYear = ayStartYear + 1;

  return {
    financialYear: `FY ${fyStartYear}-${String(fyEndYear).slice(-2)}`,
    assessmentYear: `AY ${ayStartYear}-${String(ayEndYear).slice(-2)}`,
    fyStartYear,
    fyEndYear,
    ayStartYear,
    ayEndYear
  };
}

// Compute New Tax Regime (Section 115BAC - Budget 2024 Revised Slabs)
export function computeNewRegimeTax({
  annualIncome = 0,
  isSalaried = true
}) {
  const income = Math.max(0, Number(annualIncome) || 0);
  const standardDeduction = isSalaried ? 75000 : 0; // Increased to 75,000 for salaried in Budget 2024
  const taxableIncome = Math.max(0, income - standardDeduction);

  if (taxableIncome === 0) {
    return {
      grossIncome: income,
      standardDeduction,
      taxableIncome: 0,
      baseTax: 0,
      rebate87A: 0,
      surcharge: 0,
      cess: 0,
      totalTax: 0,
      effectiveRate: 0
    };
  }

  // Revised Slabs:
  // 0 - 3,00,000: Nil
  // 3,00,001 - 7,00,000: 5% (max 20,000)
  // 7,00,001 - 10,00,000: 10% (max 30,000)
  // 10,00,001 - 12,00,000: 15% (max 30,000)
  // 12,00,001 - 15,00,000: 20% (max 60,000)
  // Above 15,00,000: 30%
  let rawTax = 0;
  if (taxableIncome > 1500000) {
    rawTax += (taxableIncome - 1500000) * 0.30;
    rawTax += 300000 * 0.20; // 12L-15L
    rawTax += 200000 * 0.15; // 10L-12L
    rawTax += 300000 * 0.10; // 7L-10L
    rawTax += 400000 * 0.05; // 3L-7L
  } else if (taxableIncome > 1200000) {
    rawTax += (taxableIncome - 1200000) * 0.20;
    rawTax += 200000 * 0.15;
    rawTax += 300000 * 0.10;
    rawTax += 400000 * 0.05;
  } else if (taxableIncome > 1000000) {
    rawTax += (taxableIncome - 1000000) * 0.15;
    rawTax += 300000 * 0.10;
    rawTax += 400000 * 0.05;
  } else if (taxableIncome > 700000) {
    rawTax += (taxableIncome - 700000) * 0.10;
    rawTax += 400000 * 0.05;
  } else if (taxableIncome > 300000) {
    rawTax += (taxableIncome - 300000) * 0.05;
  }

  // Section 87A Rebate:
  // Taxable income <= 7,00,000 pays 0 tax (rebate up to ₹25,000)
  let rebate87A = 0;
  if (taxableIncome <= 700000) {
    rebate87A = rawTax;
    rawTax = 0;
  } else {
    // Marginal relief under 87A: If taxable income slightly exceeds 7 Lakhs,
    // tax payable cannot exceed the excess amount of taxable income over 7 Lakhs.
    const excessIncome = taxableIncome - 700000;
    if (rawTax > excessIncome) {
      rebate87A = rawTax - excessIncome;
      rawTax = excessIncome;
    }
  }

  // Surcharge (Capped at 25% under New Regime)
  let surchargeRate = 0;
  if (taxableIncome > 20000000) surchargeRate = 0.25;
  else if (taxableIncome > 10000000) surchargeRate = 0.15;
  else if (taxableIncome > 5000000) surchargeRate = 0.10;

  const surcharge = rawTax * surchargeRate;
  const taxBeforeCess = rawTax + surcharge;
  const cess = taxBeforeCess * 0.04; // 4% Health & Education Cess
  const totalTax = Math.round(taxBeforeCess + cess);

  return {
    grossIncome: income,
    standardDeduction,
    taxableIncome,
    baseTax: Math.round(rawTax),
    rebate87A: Math.round(rebate87A),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: income > 0 ? ((totalTax / income) * 100).toFixed(2) : 0
  };
}

// Compute Old Tax Regime (with 80C, 80D, NPS, Home Loan, HRA)
export function computeOldRegimeTax({
  annualIncome = 0,
  isSalaried = true,
  deduction80C = 150000,
  deduction80D = 25000,
  deductionNPS = 50000,
  homeLoanInterest = 0,
  hraExemption = 0
}) {
  const income = Math.max(0, Number(annualIncome) || 0);
  const standardDeduction = isSalaried ? 50000 : 0;
  const c = Math.min(150000, Math.max(0, Number(deduction80C) || 0));
  const d = Math.min(100000, Math.max(0, Number(deduction80D) || 0));
  const nps = Math.min(50000, Math.max(0, Number(deductionNPS) || 0)); // Sec 80CCD(1B)
  const homeLoan = Math.min(200000, Math.max(0, Number(homeLoanInterest) || 0)); // Sec 24(b)
  const hra = Math.max(0, Number(hraExemption) || 0);

  const totalDeductions = standardDeduction + c + d + nps + homeLoan + hra;
  const taxableIncome = Math.max(0, income - totalDeductions);

  if (taxableIncome === 0) {
    return {
      grossIncome: income,
      standardDeduction,
      totalDeductions,
      taxableIncome: 0,
      baseTax: 0,
      rebate87A: 0,
      surcharge: 0,
      cess: 0,
      totalTax: 0,
      effectiveRate: 0
    };
  }

  // Old Slabs:
  // 0 - 2,50,000: Nil
  // 2,50,001 - 5,00,000: 5% (max 12,500)
  // 5,00,001 - 10,00,000: 20% (max 1,00,000)
  // Above 10,00,000: 30%
  let rawTax = 0;
  if (taxableIncome > 1000000) {
    rawTax += (taxableIncome - 1000000) * 0.30;
    rawTax += 500000 * 0.20; // 5L-10L
    rawTax += 250000 * 0.05; // 2.5L-5L
  } else if (taxableIncome > 500000) {
    rawTax += (taxableIncome - 500000) * 0.20;
    rawTax += 250000 * 0.05;
  } else if (taxableIncome > 250000) {
    rawTax += (taxableIncome - 250000) * 0.05;
  }

  // Sec 87A rebate under Old Regime: Full rebate if taxable income <= ₹5,00,000
  let rebate87A = 0;
  if (taxableIncome <= 500000) {
    rebate87A = rawTax;
    rawTax = 0;
  }

  // Surcharge (Old regime reaches up to 37% for >5Cr)
  let surchargeRate = 0;
  if (taxableIncome > 50000000) surchargeRate = 0.37;
  else if (taxableIncome > 20000000) surchargeRate = 0.25;
  else if (taxableIncome > 10000000) surchargeRate = 0.15;
  else if (taxableIncome > 5000000) surchargeRate = 0.10;

  const surcharge = rawTax * surchargeRate;
  const taxBeforeCess = rawTax + surcharge;
  const cess = taxBeforeCess * 0.04;
  const totalTax = Math.round(taxBeforeCess + cess);

  return {
    grossIncome: income,
    standardDeduction,
    totalDeductions,
    taxableIncome,
    baseTax: Math.round(rawTax),
    rebate87A: Math.round(rebate87A),
    surcharge: Math.round(surcharge),
    cess: Math.round(cess),
    totalTax,
    effectiveRate: income > 0 ? ((totalTax / income) * 100).toFixed(2) : 0
  };
}

// Compute live upcoming statutory compliance deadlines from current date
export function getLiveComplianceDeadlines(refDate = new Date()) {
  const now = new Date(refDate);
  const currentYear = now.getFullYear();
  const currentMonth = now.getMonth(); // 0 to 11
  const currentDate = now.getDate();

  const deadlines = [];

  // Helper to construct a future date in current or next month
  const getNextMonthlyDate = (targetDay) => {
    let d = new Date(currentYear, currentMonth, targetDay, 23, 59, 59);
    if (currentDate > targetDay) {
      d = new Date(currentYear, currentMonth + 1, targetDay, 23, 59, 59);
    }
    return d;
  };

  // Helper to format days remaining
  const calcDiffDays = (target) => {
    const diffTime = target.getTime() - now.getTime();
    return Math.ceil(diffTime / (1000 * 60 * 60 * 24));
  };

  // 1. Monthly TDS / TCS Deposit (7th of every month)
  const tdsDate = getNextMonthlyDate(7);
  deadlines.push({
    title: "TDS / TCS Monthly Deposit",
    authority: "Income Tax Dept",
    tag: "TDS / TCS",
    targetDate: tdsDate,
    formattedDate: tdsDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(tdsDate),
    desc: "Deposit of tax deducted/collected at source for previous month under Sec 194C, 194J, 194I, 194Q to Central Govt.",
    penalty: "Interest @ 1.5% per month under Sec 201(1A) for late payment.",
    urgent: calcDiffDays(tdsDate) <= 7
  });

  // 2. GSTR-1 Monthly Outward Supplies (11th of every month)
  const gstr1Date = getNextMonthlyDate(11);
  deadlines.push({
    title: "GSTR-1 Monthly Outward Supplies",
    authority: "GST Network (CBIC)",
    tag: "GST",
    targetDate: gstr1Date,
    formattedDate: gstr1Date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(gstr1Date),
    desc: "Reporting of all sales invoices, debit/credit notes, and B2B/B2C outward supplies for regular taxpayers.",
    penalty: "Late fee of ₹50/day (₹20 for NIL return) + blocking of E-way bill generation.",
    urgent: calcDiffDays(gstr1Date) <= 7
  });

  // 3. PF & ESIC Monthly Deposit (15th of every month)
  const pfDate = getNextMonthlyDate(15);
  deadlines.push({
    title: "PF & ESIC Employee Contributions",
    authority: "EPFO & ESIC",
    tag: "Corporate",
    targetDate: pfDate,
    formattedDate: pfDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(pfDate),
    desc: "Monthly remittance of Employee Provident Fund (12%) and ESI contribution by registered business employers.",
    penalty: "Damages under Sec 14B + Disallowance of employer expense under Sec 36(1)(va).",
    urgent: calcDiffDays(pfDate) <= 7
  });

  // 4. GSTR-3B Summary Return & Tax Settlement (20th of every month)
  const gstr3bDate = getNextMonthlyDate(20);
  deadlines.push({
    title: "GSTR-3B Monthly Return & Tax Settlement",
    authority: "GST Network (CBIC)",
    tag: "GST",
    targetDate: gstr3bDate,
    formattedDate: gstr3bDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(gstr3bDate),
    desc: "Monthly summary return, ITC reconciliation with GSTR-2B, and cash payment of CGST/SGST/IGST liability.",
    penalty: "Late fee of ₹50/day + 18% p.a. interest under Section 50 on net cash tax liability.",
    urgent: calcDiffDays(gstr3bDate) <= 7
  });

  // 5. Advance Tax Installments (15th Jun, 15th Sep, 15th Dec, 15th Mar)
  const advInstallments = [
    { m: 5, d: 15, pct: "15% (1st Installment)" },
    { m: 8, d: 15, pct: "45% (2nd Installment)" },
    { m: 11, d: 15, pct: "75% (3rd Installment)" },
    { m: 2, d: 15, pct: "100% (4th Installment)" }
  ];

  let nextAdv = null;
  for (const inst of advInstallments) {
    let yearToUse = currentYear;
    // If month is March (m:2), and we are past March in current year, it's next year March
    if (inst.m < currentMonth || (inst.m === currentMonth && currentDate > 15)) {
      yearToUse = currentYear + 1;
    }
    const instDate = new Date(yearToUse, inst.m, inst.d, 23, 59, 59);
    if (!nextAdv || instDate < nextAdv.date) {
      nextAdv = { date: instDate, pct: inst.pct };
    }
  }

  if (nextAdv) {
    deadlines.push({
      title: `Advance Income Tax (${nextAdv.pct})`,
      authority: "Income Tax Dept",
      tag: "Income Tax",
      targetDate: nextAdv.date,
      formattedDate: nextAdv.date.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
      daysRemaining: calcDiffDays(nextAdv.date),
      desc: "Mandatory for all individual taxpayers, professionals, and corporates whose estimated tax liability exceeds ₹10,000.",
      penalty: "Interest under Sec 234C @ 1% per month for deferment of installments.",
      urgent: calcDiffDays(nextAdv.date) <= 15
    });
  }

  // 6. Annual Returns & Audits
  // Non-audit ITR (31st July)
  let itrNonAuditYear = currentMonth > 6 || (currentMonth === 6 && currentDate > 31) ? currentYear + 1 : currentYear;
  const itrNonAuditDate = new Date(itrNonAuditYear, 6, 31, 23, 59, 59);
  deadlines.push({
    title: "Non-Audit ITR Deadline (Individuals & Firms)",
    authority: "Income Tax Dept",
    tag: "Income Tax",
    targetDate: itrNonAuditDate,
    formattedDate: itrNonAuditDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(itrNonAuditDate),
    desc: "Statutory deadline for filing ITR-1, ITR-2, ITR-4 for non-audit salaried employees, freelancers, and small businesses.",
    penalty: "Late filing fee up to ₹5,000 under Sec 234F + loss of carrying forward business losses.",
    urgent: calcDiffDays(itrNonAuditDate) <= 30
  });

  // Tax Audit Report under Sec 44AB (30th September)
  let auditYear = currentMonth > 8 || (currentMonth === 8 && currentDate > 30) ? currentYear + 1 : currentYear;
  const auditDate = new Date(auditYear, 8, 30, 23, 59, 59);
  deadlines.push({
    title: "Tax Audit Report Filing (Sec 44AB)",
    authority: "Income Tax Dept",
    tag: "Audit",
    targetDate: auditDate,
    formattedDate: auditDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(auditDate),
    desc: "E-filing of Tax Audit Report (Form 3CA/3CB and Form 3CD) by Certified Chartered Accountants.",
    penalty: "Penalty under Sec 271B: 0.5% of total turnover, up to ₹1,50,000.",
    urgent: calcDiffDays(auditDate) <= 30
  });

  // Audited ITR Filing (31st October)
  let auditedItrYear = currentMonth > 9 || (currentMonth === 9 && currentDate > 31) ? currentYear + 1 : currentYear;
  const auditedItrDate = new Date(auditedItrYear, 9, 31, 23, 59, 59);
  deadlines.push({
    title: "Audited ITR Filing (Corporate & Audited Entities)",
    authority: "Income Tax Dept",
    tag: "Income Tax",
    targetDate: auditedItrDate,
    formattedDate: auditedItrDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(auditedItrDate),
    desc: "Income Tax Returns for companies, working partners of audited firms, and entities subject to statutory audit.",
    penalty: "Late fee under Sec 234F + Interest under Sec 234A @ 1% per month.",
    urgent: calcDiffDays(auditedItrDate) <= 30
  });

  // Annual GST Return (GSTR-9 & GSTR-9C) - 31st December
  let gstAnnualYear = currentMonth === 11 && currentDate > 31 ? currentYear + 1 : currentYear;
  const gstAnnualDate = new Date(gstAnnualYear, 11, 31, 23, 59, 59);
  deadlines.push({
    title: "Annual GST Return (GSTR-9 & GSTR-9C)",
    authority: "GST Network (CBIC)",
    tag: "GST",
    targetDate: gstAnnualDate,
    formattedDate: gstAnnualDate.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }),
    daysRemaining: calcDiffDays(gstAnnualDate),
    desc: "Annual consolidated return (GSTR-9) and Self-Certified Reconciliation Statement (GSTR-9C) for turnover > ₹5 Crores.",
    penalty: "Late fee of ₹200/day (0.50% of turnover cap) for failure to furnish annual GST return.",
    urgent: calcDiffDays(gstAnnualDate) <= 30
  });

  // Sort deadlines ascending by daysRemaining
  return deadlines.sort((a, b) => a.daysRemaining - b.daysRemaining);
}
