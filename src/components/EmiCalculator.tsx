import React, { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, Download } from 'lucide-react';
import {
  APK_DOWNLOAD_URL,
  calculateReducingEmi,
  formatInr,
  formatLakhsCompact,
  generateAmortizationSchedule,
  MAX_LOAN_AMOUNT,
  MAX_TENURE_MONTHS,
  MIN_LOAN_AMOUNT,
  MIN_TENURE_MONTHS,
} from '../utils/emi';

interface EmiCalculatorProps {
  amount: number;
  tenureMonths: number;
  onAmountChange: (amount: number) => void;
  onTenureChange: (tenure: number) => void;
}

const AMOUNT_PRESETS = [100000, 300000, 500000, 1000000, 2500000, 4000000];
const TENURE_PRESETS = [6, 12, 24, 36, 48, 60];

export function EmiCalculator({
  amount,
  tenureMonths,
  onAmountChange,
  onTenureChange,
}: EmiCalculatorProps) {
  const [showSchedule, setShowSchedule] = useState(false);

  const breakdown = useMemo(
    () => calculateReducingEmi(amount, tenureMonths),
    [amount, tenureMonths]
  );

  const schedule = useMemo(
    () => (showSchedule ? generateAmortizationSchedule(amount, tenureMonths) : []),
    [showSchedule, amount, tenureMonths]
  );

  const amountPercent =
    ((amount - MIN_LOAN_AMOUNT) / (MAX_LOAN_AMOUNT - MIN_LOAN_AMOUNT)) * 100;
  const tenurePercent =
    ((tenureMonths - MIN_TENURE_MONTHS) / (MAX_TENURE_MONTHS - MIN_TENURE_MONTHS)) * 100;

  return (
    <section id="calculator" className="bg-[#f4f7fb] py-8 sm:py-12">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
          {/* Header */}
          <div className="text-center">
            <p className="text-xs font-bold uppercase tracking-widest text-[#0d7370]">
              Instant Estimator
            </p>
            <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#052849] sm:text-3xl">
              Quick Loan EMI Calculator
            </h2>
            <p className="mx-auto mt-2 max-w-xl text-sm text-slate-600">
              Select your desired loan amount and tenure (1% monthly / 11.9% yearly reducing balance)
            </p>
          </div>

          {/* Interactive Grid */}
          <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            {/* Left Controls */}
            <div className="space-y-7 lg:col-span-7">
              {/* Loan Amount Control */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="loan-amount-slider" className="text-sm font-bold text-[#052849]">
                    Loan Amount
                  </label>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium text-slate-500">
                      {formatLakhsCompact(amount)}
                    </span>
                    <span className="tabular-nums rounded-lg bg-slate-100 px-3 py-1.5 text-base font-extrabold text-[#052849]">
                      {formatInr(amount)}
                    </span>
                  </div>
                </div>

                <input
                  id="loan-amount-slider"
                  type="range"
                  min={MIN_LOAN_AMOUNT}
                  max={MAX_LOAN_AMOUNT}
                  step={25000}
                  value={amount}
                  onChange={(e) => onAmountChange(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0d7370 ${amountPercent}%, #e2e8f0 ${amountPercent}%)`,
                  }}
                  className="bf-slider mt-3 w-full"
                />

                <div className="mt-1.5 flex justify-between text-xs font-medium text-slate-500">
                  <span className="tabular-nums">₹50,000</span>
                  <span className="tabular-nums">₹40,00,000</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {AMOUNT_PRESETS.map((preset) => {
                    const active = amount === preset;
                    return (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => onAmountChange(preset)}
                        className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#052849] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {formatLakhsCompact(preset)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Tenure Control */}
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label htmlFor="loan-tenure-slider" className="text-sm font-bold text-[#052849]">
                    Repayment Tenure
                  </label>
                  <span className="tabular-nums rounded-lg bg-slate-100 px-3 py-1.5 text-base font-extrabold text-[#052849]">
                    {tenureMonths} Months
                  </span>
                </div>

                <input
                  id="loan-tenure-slider"
                  type="range"
                  min={MIN_TENURE_MONTHS}
                  max={MAX_TENURE_MONTHS}
                  step={1}
                  value={tenureMonths}
                  onChange={(e) => onTenureChange(Number(e.target.value))}
                  style={{
                    background: `linear-gradient(to right, #0d7370 ${tenurePercent}%, #e2e8f0 ${tenurePercent}%)`,
                  }}
                  className="bf-slider mt-3 w-full"
                />

                <div className="mt-1.5 flex justify-between text-xs font-medium text-slate-500">
                  <span className="tabular-nums">6 Months</span>
                  <span className="tabular-nums">60 Months</span>
                </div>

                <div className="mt-3 flex flex-wrap gap-2">
                  {TENURE_PRESETS.map((months) => {
                    const active = tenureMonths === months;
                    return (
                      <button
                        key={months}
                        type="button"
                        onClick={() => onTenureChange(months)}
                        className={`shrink-0 whitespace-nowrap rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                          active
                            ? 'bg-[#052849] text-white'
                            : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                        }`}
                      >
                        {months} mo
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right Results Panel */}
            <div className="rounded-2xl bg-[#052849] p-6 text-white lg:col-span-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                Estimated Monthly EMI
              </p>
              <p
                data-testid="emi-monthly-output"
                className="tabular-nums mt-1.5 text-4xl font-extrabold tracking-tight text-white"
              >
                {formatInr(breakdown.monthlyEmi)}
              </p>
              <p className="mt-1 text-xs text-slate-300">
                Fixed 1% monthly (11.9% p.a.) reducing balance
              </p>

              {/* Proportion Bar */}
              <div className="mt-5">
                <div className="h-2.5 w-full overflow-hidden rounded-full bg-white/15">
                  <div
                    className="h-full bg-[#38b2ac] transition-all duration-200"
                    style={{ width: `${breakdown.principalRatio}%` }}
                  />
                </div>
                <div className="mt-2 flex justify-between text-[11px] font-medium text-slate-200">
                  <span>Principal ({breakdown.principalRatio}%)</span>
                  <span>Interest ({breakdown.interestRatio}%)</span>
                </div>
              </div>

              <dl className="mt-5 space-y-2.5 border-t border-white/15 pt-4 text-sm">
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Principal Amount</dt>
                  <dd className="tabular-nums font-bold text-white">
                    {formatInr(breakdown.principal)}
                  </dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt className="text-slate-300">Total Interest Payable</dt>
                  <dd
                    data-testid="emi-interest-output"
                    className="tabular-nums font-bold text-teal-200"
                  >
                    {formatInr(breakdown.totalInterest)}
                  </dd>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-2.5 text-base">
                  <dt className="font-semibold text-white">Total Payable</dt>
                  <dd
                    data-testid="emi-total-output"
                    className="tabular-nums font-extrabold text-white"
                  >
                    {formatInr(breakdown.totalPayable)}
                  </dd>
                </div>
              </dl>

              <a
                href={APK_DOWNLOAD_URL}
                download="Bread.finance.apk"
                className="mt-6 inline-flex min-h-[48px] w-full items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#0d7370] px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-[#0f8884] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300"
              >
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Download Official App</span>
              </a>
            </div>
          </div>

          {/* Expandable Amortization Schedule */}
          <div className="mt-8 border-t border-slate-200 pt-5">
            <button
              type="button"
              onClick={() => setShowSchedule((prev) => !prev)}
              aria-expanded={showSchedule}
              className="inline-flex items-center gap-2 text-sm font-bold text-[#052849] transition-colors hover:text-[#0d7370]"
            >
              <span>
                {showSchedule
                  ? 'Hide Monthly Amortization Schedule'
                  : 'View Monthly Amortization Schedule'}
              </span>
              {showSchedule ? (
                <ChevronUp className="h-4 w-4" aria-hidden="true" />
              ) : (
                <ChevronDown className="h-4 w-4" aria-hidden="true" />
              )}
            </button>

            {showSchedule && (
              <div className="mt-4 max-h-72 overflow-auto rounded-xl border border-slate-200">
                <table className="w-full border-collapse text-left text-xs sm:text-sm">
                  <thead className="sticky top-0 bg-slate-50 text-xs font-bold uppercase tracking-wider text-slate-600">
                    <tr>
                      <th className="px-4 py-3">Month</th>
                      <th className="px-4 py-3">EMI</th>
                      <th className="px-4 py-3">Principal</th>
                      <th className="px-4 py-3">Interest</th>
                      <th className="px-4 py-3">Closing Balance</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 bg-white">
                    {schedule.map((row) => (
                      <tr key={row.month} className="hover:bg-slate-50/70">
                        <td className="tabular-nums px-4 py-2.5 font-semibold text-[#052849]">
                          {row.month}
                        </td>
                        <td className="tabular-nums px-4 py-2.5 font-medium text-slate-800">
                          {formatInr(row.emi)}
                        </td>
                        <td className="tabular-nums px-4 py-2.5 text-slate-700">
                          {formatInr(row.principalPaid)}
                        </td>
                        <td className="tabular-nums px-4 py-2.5 text-slate-700">
                          {formatInr(row.interestPaid)}
                        </td>
                        <td className="tabular-nums px-4 py-2.5 font-semibold text-[#052849]">
                          {formatInr(row.remainingBalance)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
