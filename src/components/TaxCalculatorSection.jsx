import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Calendar, 
  Percent, 
  Coins, 
  CheckCircle, 
  AlertCircle, 
  ArrowRight,
  TrendingUp,
  Sparkles,
  Clock,
  ShieldCheck,
  Building,
  HelpCircle
} from 'lucide-react';
import { 
  getTaxYears, 
  computeNewRegimeTax, 
  computeOldRegimeTax, 
  getLiveComplianceDeadlines 
} from '../utils/taxUtils';

export default function TaxCalculatorSection({ onOpenConsultation }) {
  const [activeTab, setActiveTab] = useState('tax'); // 'tax' | 'gst' | 'calendar'

  // Dynamic Years
  const taxYears = useMemo(() => getTaxYears(), []);
  const liveDeadlines = useMemo(() => getLiveComplianceDeadlines(), []);

  // Income Tax Estimator State (Budget 2024 / FY 2024-25 & FY 2025-26 rules)
  const [annualIncome, setAnnualIncome] = useState(1200000);
  const [isSalaried, setIsSalaried] = useState(true);
  const [deduction80C, setDeduction80C] = useState(150000);
  const [deduction80D, setDeduction80D] = useState(25000);
  const [deductionNPS, setDeductionNPS] = useState(50000);
  const [homeLoanInterest, setHomeLoanInterest] = useState(0);
  const [hraExemption, setHraExemption] = useState(0);

  // GST Calculator State
  const [gstAmount, setGstAmount] = useState(50000);
  const [gstRate, setGstRate] = useState(18);
  const [isInclusive, setIsInclusive] = useState(false);

  // Calendar Filter State
  const [calendarFilter, setCalendarFilter] = useState('All');

  // Compute New & Old Regime Taxes using updated statutory rules
  const newRegime = useMemo(() => {
    return computeNewRegimeTax({
      annualIncome,
      isSalaried
    });
  }, [annualIncome, isSalaried]);

  const oldRegime = useMemo(() => {
    return computeOldRegimeTax({
      annualIncome,
      isSalaried,
      deduction80C,
      deduction80D,
      deductionNPS,
      homeLoanInterest,
      hraExemption
    });
  }, [annualIncome, isSalaried, deduction80C, deduction80D, deductionNPS, homeLoanInterest, hraExemption]);

  const taxDifference = Math.abs(newRegime.totalTax - oldRegime.totalTax);
  const betterRegime = newRegime.totalTax <= oldRegime.totalTax ? 'New Tax Regime' : 'Old Tax Regime';
  const isZeroTax = newRegime.totalTax === 0 && oldRegime.totalTax === 0;

  // GST Calculation
  const parsedGstAmount = Math.max(0, Number(gstAmount) || 0);
  const parsedRate = Math.max(0, Number(gstRate) || 18);
  
  let netBaseAmount = 0;
  let totalGstTax = 0;
  let grossTotal = 0;

  if (isInclusive) {
    netBaseAmount = (parsedGstAmount * 100) / (100 + parsedRate);
    totalGstTax = parsedGstAmount - netBaseAmount;
    grossTotal = parsedGstAmount;
  } else {
    netBaseAmount = parsedGstAmount;
    totalGstTax = (parsedGstAmount * parsedRate) / 100;
    grossTotal = parsedGstAmount + totalGstTax;
  }

  const cgst = totalGstTax / 2;
  const sgst = totalGstTax / 2;

  // Calendar filtering
  const filteredCalendar = useMemo(() => {
    if (calendarFilter === 'All') return liveDeadlines;
    return liveDeadlines.filter(item => 
      item.tag.toLowerCase().includes(calendarFilter.toLowerCase()) ||
      item.authority.toLowerCase().includes(calendarFilter.toLowerCase())
    );
  }, [calendarFilter, liveDeadlines]);

  return (
    <section id="calculator" className="py-20 sm:py-28 bg-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-navy-950 text-gold-400 text-xs font-bold uppercase tracking-wider mb-3">
            <Calculator className="w-3.5 h-3.5" />
            <span>Latest Statutory Utility Suite</span>
          </div>
          <h2 className="font-heading text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            Tax Calculators & Compliance Hub
          </h2>
          <div className="w-20 h-1 bg-gradient-to-r from-gold-500 to-amber-600 mx-auto mt-4 mb-4 rounded-full" />
          <p className="text-slate-600 text-base sm:text-lg">
            Compare New vs Old Tax Regimes under latest Finance Act provisions, compute GST invoice breakdowns, and track live upcoming statutory deadlines.
          </p>

          <div className="mt-4 flex items-center justify-center gap-3">
            <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-3 py-1 rounded-full border border-emerald-300">
              ● Active {taxYears.financialYear} ({taxYears.assessmentYear})
            </span>
            <span className="text-xs bg-blue-100 text-blue-800 font-bold px-3 py-1 rounded-full border border-blue-200">
              Budget 2024 Revised Slabs & ₹75k Standard Deduction
            </span>
          </div>
        </div>

        {/* Tab Selection Switch */}
        <div className="flex justify-center mb-10">
          <div className="inline-flex p-1.5 rounded-2xl bg-white border border-slate-300 shadow-sm flex-wrap justify-center gap-1">
            <button
              onClick={() => setActiveTab('tax')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'tax'
                  ? 'bg-navy-950 text-gold-400 shadow-md'
                  : 'text-slate-600 hover:text-navy-950'
              }`}
            >
              <TrendingUp className="w-4 h-4" />
              <span>Income Tax Comparison</span>
            </button>

            <button
              onClick={() => setActiveTab('gst')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'gst'
                  ? 'bg-navy-950 text-gold-400 shadow-md'
                  : 'text-slate-600 hover:text-navy-950'
              }`}
            >
              <Percent className="w-4 h-4" />
              <span>GST Calculator</span>
            </button>

            <button
              id="due-dates"
              onClick={() => setActiveTab('calendar')}
              className={`flex items-center gap-2 px-4 sm:px-5 py-2.5 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                activeTab === 'calendar'
                  ? 'bg-navy-950 text-gold-400 shadow-md'
                  : 'text-slate-600 hover:text-navy-950'
              }`}
            >
              <Calendar className="w-4 h-4" />
              <span>Live Due Dates Calendar</span>
            </button>
          </div>
        </div>

        {/* TAB 1: Income Tax Regime Calculator */}
        {activeTab === 'tax' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-10">
              
              {/* Inputs (Left 7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-xl font-heading font-bold text-navy-950">
                      Income & Deduction Simulator
                    </h3>
                    <div className="flex items-center gap-2 bg-slate-100 p-1 rounded-lg">
                      <button
                        type="button"
                        onClick={() => setIsSalaried(true)}
                        className={`text-xs px-3 py-1 rounded-md font-semibold transition-all ${
                          isSalaried ? 'bg-navy-950 text-white shadow-xs' : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        Salaried
                      </button>
                      <button
                        type="button"
                        onClick={() => setIsSalaried(false)}
                        className={`text-xs px-3 py-1 rounded-md font-semibold transition-all ${
                          !isSalaried ? 'bg-navy-950 text-white shadow-xs' : 'text-slate-600 hover:text-navy-900'
                        }`}
                      >
                        Business / Professional
                      </button>
                    </div>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">
                    Incorporates Budget 2024 revisions: Standard Deduction ₹75,000 for salaried, ₹7 Lakh 87A rebate (zero tax up to ₹7.75 Lakhs), and revised 5-tier slabs.
                  </p>
                </div>

                {/* Gross Annual Income */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-slate-800">
                      Gross Annual Income (CTC / Turnover Profits)
                    </label>
                    <span className="text-sm font-mono font-bold text-navy-950">
                      ₹{Number(annualIncome || 0).toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="range"
                    min="300000"
                    max="5000000"
                    step="25000"
                    value={annualIncome}
                    onChange={(e) => setAnnualIncome(Number(e.target.value))}
                    className="w-full accent-navy-950 cursor-pointer h-2 bg-slate-200 rounded-lg"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[775000, 1000000, 1200000, 1500000, 2000000, 3000000].map((val) => (
                      <button
                        key={val}
                        onClick={() => setAnnualIncome(val)}
                        className={`text-[11px] px-2.5 py-1 rounded border transition-colors ${
                          annualIncome === val 
                            ? 'bg-navy-950 text-gold-300 border-navy-950' 
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ₹{(val / 100000).toFixed(val % 100000 === 0 ? 0 : 2)} Lakhs
                      </button>
                    ))}
                  </div>
                </div>

                {/* Old Regime Deductions Section */}
                <div className="p-4 rounded-2xl bg-slate-50 border border-slate-200 space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-slate-200">
                    <span className="text-xs font-bold text-navy-950 uppercase tracking-wide">
                      Old Regime Deductions
                    </span>
                    <span className="text-[11px] text-slate-500">
                      (Ignored in New Regime except ₹75k Standard Deduction)
                    </span>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-4">
                    {/* Section 80C */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Section 80C (PPF, ELSS, EPF, LIC)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="150000"
                        value={deduction80C}
                        onChange={(e) => setDeduction80C(Number(e.target.value))}
                        className="w-full text-xs font-mono p-2 rounded-lg border border-slate-300 focus:border-navy-900 outline-none"
                        placeholder="Max ₹1,50,000"
                      />
                    </div>

                    {/* Section 80D */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Section 80D (Health Insurance)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="100000"
                        value={deduction80D}
                        onChange={(e) => setDeduction80D(Number(e.target.value))}
                        className="w-full text-xs font-mono p-2 rounded-lg border border-slate-300 focus:border-navy-900 outline-none"
                        placeholder="Up to ₹50,000/₹1,00,000"
                      />
                    </div>

                    {/* Section 80CCD(1B) NPS */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        NPS Sec 80CCD(1B) (Additional)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="50000"
                        value={deductionNPS}
                        onChange={(e) => setDeductionNPS(Number(e.target.value))}
                        className="w-full text-xs font-mono p-2 rounded-lg border border-slate-300 focus:border-navy-900 outline-none"
                        placeholder="Max ₹50,000"
                      />
                    </div>

                    {/* Section 24b Home Loan Interest */}
                    <div>
                      <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                        Home Loan Interest Sec 24(b)
                      </label>
                      <input
                        type="number"
                        min="0"
                        max="200000"
                        value={homeLoanInterest}
                        onChange={(e) => setHomeLoanInterest(Number(e.target.value))}
                        className="w-full text-xs font-mono p-2 rounded-lg border border-slate-300 focus:border-navy-900 outline-none"
                        placeholder="Max ₹2,00,000"
                      />
                    </div>
                  </div>

                  {/* HRA Exemption */}
                  <div>
                    <label className="block text-[11px] font-semibold text-slate-700 mb-1">
                      HRA Exemption / House Rent Allowance Sec 10(13A)
                    </label>
                    <input
                      type="number"
                      min="0"
                      value={hraExemption}
                      onChange={(e) => setHraExemption(Number(e.target.value))}
                      className="w-full text-xs font-mono p-2 rounded-lg border border-slate-300 focus:border-navy-900 outline-none"
                      placeholder="e.g. ₹1,20,000"
                    />
                  </div>
                </div>

                {/* S SQUARE Professional Advisory Box */}
                <div className="p-3.5 rounded-xl bg-gold-50 border border-gold-300 text-gold-900 text-xs flex items-start gap-2.5">
                  <Sparkles className="w-4 h-4 text-gold-600 shrink-0 mt-0.5" />
                  <div>
                    <span className="font-bold">S SQUARE Tax Saving Recommendation: </span>
                    {annualIncome <= 775000 && isSalaried ? (
                      <span>Under the New Tax Regime, your total tax is <strong>₹0 (Zero)</strong> thanks to the ₹75,000 Standard Deduction and Section 87A rebate!</span>
                    ) : (
                      <span>
                        {betterRegime === 'New Tax Regime'
                          ? `The New Tax Regime is more beneficial by ₹${taxDifference.toLocaleString('en-IN')}. It offers streamlined compliance with lower slab rates.`
                          : `The Old Tax Regime saves you ₹${taxDifference.toLocaleString('en-IN')} due to your high deductions (80C, 80D, NPS, Home Loan & HRA).`}
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Live Comparison Card (Right 5 Cols) */}
              <div className="lg:col-span-5 bg-navy-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between border border-navy-800 shadow-xl">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                    <span className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                      Tax Liability Comparison
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded bg-navy-800 text-slate-300 font-mono">
                      {taxYears.assessmentYear}
                    </span>
                  </div>

                  {/* Recommendation Pill */}
                  <div className="mt-5 p-3.5 rounded-xl bg-navy-900 border border-gold-500/40 text-center">
                    <div className="text-[11px] text-slate-300 uppercase tracking-widest font-semibold">Recommended Choice</div>
                    <div className="text-lg font-heading font-black text-gold-400 mt-0.5">
                      {isZeroTax ? 'ZERO TAX PAYABLE (Both Regimes)' : betterRegime}
                    </div>
                    {!isZeroTax && taxDifference > 0 && (
                      <div className="text-xs text-emerald-400 font-bold mt-1">
                        Saves ₹{taxDifference.toLocaleString('en-IN')} annually
                      </div>
                    )}
                  </div>

                  {/* Side-by-Side Comparison */}
                  <div className="grid grid-cols-2 gap-3 mt-5 pt-4 border-t border-navy-800/80">
                    
                    {/* New Regime Card */}
                    <div className={`p-3.5 rounded-xl border transition-all ${
                      betterRegime === 'New Tax Regime' 
                        ? 'bg-navy-900 border-gold-500/50 shadow-md' 
                        : 'bg-navy-900/40 border-navy-800 opacity-80'
                    }`}>
                      <div className="text-[11px] font-bold text-gold-300 mb-1">New Regime (115BAC)</div>
                      <div className="text-xs text-slate-400 space-y-1">
                        <div>Std Ded: ₹{newRegime.standardDeduction.toLocaleString('en-IN')}</div>
                        <div>Taxable: ₹{newRegime.taxableIncome.toLocaleString('en-IN')}</div>
                        {newRegime.rebate87A > 0 && (
                          <div className="text-emerald-400">87A Rebate: -₹{newRegime.rebate87A.toLocaleString('en-IN')}</div>
                        )}
                        <div>Cess: ₹{newRegime.cess.toLocaleString('en-IN')}</div>
                      </div>
                      <div className="mt-3 pt-2 border-t border-navy-800">
                        <span className="text-[10px] text-slate-400 block">Total Tax:</span>
                        <span className="text-lg font-mono font-bold text-white">
                          ₹{newRegime.totalTax.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                    {/* Old Regime Card */}
                    <div className={`p-3.5 rounded-xl border transition-all ${
                      betterRegime === 'Old Tax Regime' 
                        ? 'bg-navy-900 border-gold-500/50 shadow-md' 
                        : 'bg-navy-900/40 border-navy-800 opacity-80'
                    }`}>
                      <div className="text-[11px] font-bold text-gold-300 mb-1">Old Tax Regime</div>
                      <div className="text-xs text-slate-400 space-y-1">
                        <div>Total Ded: ₹{oldRegime.totalDeductions.toLocaleString('en-IN')}</div>
                        <div>Taxable: ₹{oldRegime.taxableIncome.toLocaleString('en-IN')}</div>
                        {oldRegime.rebate87A > 0 && (
                          <div className="text-emerald-400">87A Rebate: -₹{oldRegime.rebate87A.toLocaleString('en-IN')}</div>
                        )}
                        <div>Cess: ₹{oldRegime.cess.toLocaleString('en-IN')}</div>
                      </div>
                      <div className="mt-3 pt-2 border-t border-navy-800">
                        <span className="text-[10px] text-slate-400 block">Total Tax:</span>
                        <span className="text-lg font-mono font-bold text-white">
                          ₹{oldRegime.totalTax.toLocaleString('en-IN')}
                        </span>
                      </div>
                    </div>

                  </div>
                </div>

                <div className="mt-6 pt-4 border-t border-navy-800 space-y-2">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-3 px-4 rounded-xl bg-gradient-to-r from-gold-500 to-amber-600 hover:from-gold-400 hover:to-amber-500 text-navy-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 shadow-lg shadow-gold-500/20 transition-all"
                  >
                    <span>File ITR with S SQUARE Tax Experts</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-slate-400 text-center">
                    Accurate ITR-1, ITR-2, ITR-3, ITR-4 filing with AIS & Form 26AS verification.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 2: GST Calculator */}
        {activeTab === 'gst' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl">
            <div className="grid lg:grid-cols-12 gap-10">
              
              {/* GST Inputs (Left 7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <div>
                  <h3 className="text-xl font-heading font-bold text-navy-950">
                    GST Goods & Service Tax Calculator
                  </h3>
                  <p className="text-xs text-slate-500 mt-1">
                    Calculate CGST, SGST, IGST liability, and generate accurate invoicing breakdowns for supply of goods and services.
                  </p>
                </div>

                {/* Base Amount */}
                <div>
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-xs font-bold text-slate-800">
                      Invoice Amount (in Rupees)
                    </label>
                    <span className="text-sm font-mono font-bold text-navy-950">
                      ₹{parsedGstAmount.toLocaleString('en-IN')}
                    </span>
                  </div>
                  <input
                    type="number"
                    min="1"
                    value={gstAmount}
                    onChange={(e) => setGstAmount(e.target.value)}
                    className="w-full text-base font-mono p-3 rounded-xl border border-slate-300 focus:border-navy-950 outline-none"
                    placeholder="Enter invoice amount"
                  />
                  <div className="flex flex-wrap gap-2 mt-2">
                    {[10000, 25000, 50000, 100000, 250000, 500000].map((val) => (
                      <button
                        key={val}
                        onClick={() => setGstAmount(val)}
                        className={`text-[11px] px-2.5 py-1 rounded border transition-colors ${
                          gstAmount === val 
                            ? 'bg-navy-950 text-gold-300 border-navy-950' 
                            : 'bg-slate-50 text-slate-600 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        ₹{(val / 1000).toFixed(0)}k
                      </button>
                    ))}
                  </div>
                </div>

                {/* GST Rate Selection */}
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-2">
                    Applicable GST Rate:
                  </label>
                  <div className="grid grid-cols-5 gap-2.5">
                    {[0, 5, 12, 18, 28].map((rate) => (
                      <button
                        key={rate}
                        onClick={() => setGstRate(rate)}
                        className={`py-2.5 px-3 rounded-xl font-bold text-sm transition-all border ${
                          gstRate === rate
                            ? 'bg-navy-950 text-gold-400 border-navy-950 shadow-md'
                            : 'bg-slate-50 text-slate-700 border-slate-200 hover:bg-slate-100'
                        }`}
                      >
                        {rate}%
                      </button>
                    ))}
                  </div>
                </div>

                {/* Inclusive vs Exclusive Toggle */}
                <div>
                  <label className="text-xs font-bold text-slate-800 block mb-2">
                    GST Treatment:
                  </label>
                  <div className="grid sm:grid-cols-2 gap-3">
                    <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      !isInclusive ? 'bg-gold-50/60 border-gold-400 text-navy-950 font-bold' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        checked={!isInclusive}
                        onChange={() => setIsInclusive(false)}
                        className="accent-navy-900"
                      />
                      <span className="text-xs">
                        GST Exclusive (Add GST to base price)
                      </span>
                    </label>

                    <label className={`flex items-center gap-2.5 p-3 rounded-xl border cursor-pointer transition-all ${
                      isInclusive ? 'bg-gold-50/60 border-gold-400 text-navy-950 font-bold' : 'border-slate-200 hover:bg-slate-50'
                    }`}>
                      <input
                        type="radio"
                        checked={isInclusive}
                        onChange={() => setIsInclusive(true)}
                        className="accent-navy-900"
                      />
                      <span className="text-xs">
                        GST Inclusive (Amount already has GST)
                      </span>
                    </label>
                  </div>
                </div>
              </div>

              {/* GST Results Card (Right 5 Cols) */}
              <div className="lg:col-span-5 bg-navy-950 rounded-2xl p-6 sm:p-8 text-white flex flex-col justify-between border border-navy-800 shadow-xl">
                <div>
                  <div className="flex items-center justify-between pb-4 border-b border-navy-800">
                    <span className="text-xs text-gold-400 font-semibold uppercase tracking-wider">
                      GST Breakdown Result
                    </span>
                    <span className="text-xs bg-navy-800 px-2 py-0.5 rounded text-slate-300 font-mono">
                      Rate: {gstRate}%
                    </span>
                  </div>

                  <div className="space-y-3 mt-6">
                    <div className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-navy-800/80">
                      <span className="text-slate-400">Net Taxable Value:</span>
                      <span className="font-mono font-bold text-white">₹{netBaseAmount.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-navy-800/80">
                      <span className="text-slate-400">CGST ({(gstRate / 2).toFixed(1)}%):</span>
                      <span className="font-mono font-semibold text-gold-400">₹{cgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-navy-800/80">
                      <span className="text-slate-400">SGST ({(gstRate / 2).toFixed(1)}%):</span>
                      <span className="font-mono font-semibold text-gold-400">₹{sgst.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                    </div>

                    <div className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-navy-800/80">
                      <span className="text-slate-400">Total GST Liability (IGST):</span>
                      <span className="font-mono font-bold text-gold-300">₹{totalGstTax.toLocaleString('en-IN', { maximumFractionDigits: 2 })}</span>
                    </div>

                    <div className="flex justify-between items-center text-base pt-3">
                      <span className="font-bold text-white">Gross Invoice Total:</span>
                      <span className="font-mono font-extrabold text-xl text-emerald-400">
                        ₹{grossTotal.toLocaleString('en-IN', { maximumFractionDigits: 2 })}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="mt-8 pt-4 border-t border-navy-800">
                  <button
                    onClick={onOpenConsultation}
                    className="w-full py-3 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs sm:text-sm flex items-center justify-center gap-2 transition-all shadow-md"
                  >
                    <span>Request GST Filing & ITC Reconciliation</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                  <p className="text-[10px] text-slate-400 text-center mt-2">
                    GSTR-1, GSTR-3B, GSTR-9 annual return & input credit (2B) reconciliation.
                  </p>
                </div>
              </div>

            </div>
          </div>
        )}

        {/* TAB 3: Compliance Due Dates Calendar */}
        {activeTab === 'calendar' && (
          <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-200/90 shadow-xl">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
              <div>
                <div className="flex items-center gap-2">
                  <h3 className="text-xl font-heading font-bold text-navy-950">
                    Live Statutory Compliance Calendar & Deadlines
                  </h3>
                  <span className="text-xs bg-emerald-100 text-emerald-800 font-bold px-2.5 py-0.5 rounded-full border border-emerald-300 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-emerald-700" />
                    <span>Real-Time Tracker</span>
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-1">
                  Upcoming due dates calculated dynamically from today. Never miss a statutory deadline and avoid interest under Sec 234 and late portal fees.
                </p>
              </div>

              {/* Tag Filters */}
              <div className="flex flex-wrap gap-1.5">
                {['All', 'GST', 'Income Tax', 'TDS / TCS', 'Audit', 'Corporate'].map((tag) => (
                  <button
                    key={tag}
                    onClick={() => setCalendarFilter(tag)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
                      calendarFilter === tag
                        ? 'bg-navy-950 text-gold-400'
                        : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                  >
                    {tag}
                  </button>
                ))}
              </div>
            </div>

            {/* Dynamic Calendar Cards */}
            <div className="grid md:grid-cols-2 gap-4">
              {filteredCalendar.map((item, index) => (
                <div 
                  key={index} 
                  className={`p-5 rounded-2xl border transition-all ${
                    item.urgent 
                      ? 'bg-amber-50/50 border-amber-300 hover:border-amber-500 shadow-xs' 
                      : 'bg-slate-50/70 border-slate-200/90 hover:border-slate-300'
                  }`}
                >
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-mono font-bold text-navy-900 bg-white border border-slate-200 px-2.5 py-1 rounded-md shadow-xs flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-gold-600" />
                        <span>{item.formattedDate}</span>
                      </span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                        item.daysRemaining <= 7 
                          ? 'bg-rose-100 text-rose-700 border border-rose-300 animate-pulse' 
                          : item.daysRemaining <= 20 
                            ? 'bg-amber-100 text-amber-800 border border-amber-300'
                            : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {item.daysRemaining === 0 ? 'Due Today' : `Due in ${item.daysRemaining} days`}
                      </span>
                    </div>

                    <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded bg-navy-100 text-navy-800">
                      {item.tag}
                    </span>
                  </div>

                  <h4 className="text-sm font-bold text-navy-950 mb-1">{item.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed mb-2">{item.desc}</p>
                  
                  <div className="pt-2 border-t border-slate-200/60 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="text-rose-700 font-medium">⚠️ {item.penalty}</span>
                    <span className="text-slate-400 font-mono text-[10px]">{item.authority}</span>
                  </div>
                </div>
              ))}
            </div>

            {/* Bottom Callout */}
            <div className="mt-8 p-5 rounded-2xl bg-navy-950 text-white flex flex-col sm:flex-row items-center justify-between gap-4 border border-navy-800">
              <div className="space-y-1 text-center sm:text-left">
                <div className="text-sm font-bold text-white flex items-center gap-2 justify-center sm:justify-start">
                  <ShieldCheck className="w-4 h-4 text-gold-400" />
                  <span>S SQUARE Statutory Compliance Retainer</span>
                </div>
                <p className="text-xs text-slate-300">
                  Let S SQUARE manage your monthly GSTR-1, 3B, TDS, PF, and advance tax payments so your business never incurs penalties.
                </p>
              </div>
              <button
                onClick={onOpenConsultation}
                className="bg-gold-500 hover:bg-gold-400 text-navy-950 font-bold text-xs px-5 py-3 rounded-xl transition-colors whitespace-nowrap shadow-md shrink-0"
              >
                Enroll in Firm Retainer
              </button>
            </div>
          </div>
        )}

      </div>
    </section>
  );
}