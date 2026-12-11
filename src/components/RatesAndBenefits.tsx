import React from 'react';
import { Check } from 'lucide-react';

const RATE_TERMS_SUMMARY = [
  { label: 'Loan Sanctions', value: '₹50,000 – ₹40 Lakhs', detail: 'Unsecured personal & business credit' },
  { label: 'Interest Rate', value: '1% Monthly', detail: '11.9% p.a. fixed reducing balance' },
  { label: 'Flexible Tenure', value: '6 – 60 Months', detail: 'Predictable fixed monthly EMIs' },
  { label: 'Processing & Exit', value: '₹0 Fees', detail: 'No origination or prepayment penalty' },
];

const LOAN_BENEFITS = [
  'No application or origination fees',
  'No hidden prepayment penalties',
  'Fast paperless e-KYC decisions in 30 minutes',
  'Fixed rates as low as 1% monthly (11.9% p.a.)',
];

export function RatesAndBenefits() {
  return (
    <>
      {/* Deep Navy Rates and Terms Band (continues directly from screenshot bottom edge) */}
      <section id="rates-and-terms" className="bg-[#052849] py-16 text-white sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
              Rates and terms
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-[15px] leading-relaxed text-slate-200 sm:text-base">
              Straightforward, RBI-compliant financing terms with zero surprise charges from
              application to final EMI.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {RATE_TERMS_SUMMARY.map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-white/15 bg-white/[0.06] p-6"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-teal-200">
                  {item.label}
                </p>
                <p className="tabular-nums mt-2 text-2xl font-extrabold tracking-tight text-white">
                  {item.value}
                </p>
                <p className="mt-2 text-sm text-slate-200">{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits of a Bread Loan Section */}
      <section id="benefits" className="bg-[#f4f7fb] pb-8 pt-14 sm:pt-16">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-sm sm:p-10">
            <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <h2 className="text-2xl font-extrabold tracking-tight text-[#052849] sm:text-3xl">
                  Benefits of a Bread Loan
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-slate-600">
                  A Bread Loan is a transparent digital financing option to help pay for planned and
                  unplanned expenses. With sanctions up to ₹40 Lakhs and a fixed 1% monthly reducing
                  rate, you stay completely in control.
                </p>

                <ul className="mt-6 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {LOAN_BENEFITS.map((benefit) => (
                    <li
                      key={benefit}
                      className="flex items-start gap-2.5 text-sm font-semibold text-slate-800"
                    >
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-teal-50 text-[#0d7370]">
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                      <span>{benefit}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="lg:col-span-5">
                <div className="rounded-2xl bg-[#0f5c5c] p-6 text-white shadow-sm sm:p-7">
                  <p className="text-xs font-bold uppercase tracking-wider text-teal-100">
                    Fixed-Rate Protection
                  </p>
                  <p className="mt-2 text-base font-bold leading-relaxed sm:text-lg">
                    A fixed-rate loan could help free you from high-interest debt with predictable
                    monthly EMIs!
                  </p>
                  <p className="mt-3 text-xs leading-relaxed text-teal-100">
                    Your interest rate stays locked at 1% monthly (11.9% p.a.) across your entire
                    repayment schedule.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
