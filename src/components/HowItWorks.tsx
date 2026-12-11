import React from 'react';

const STEPS = [
  {
    number: '01. Choose Your Sanction',
    description:
      'Pick any loan amount between ₹50,000 and ₹40 Lakhs and select a 6 to 60 month tenure with clear upfront EMI math.',
  },
  {
    number: '02. 30-Min Paperless e-KYC',
    description:
      'Verify your Aadhaar, PAN, and income digitally in minutes—no branch visits, physical paperwork, or collateral required.',
  },
  {
    number: '03. Direct Bank Disbursal',
    description:
      'Review your fixed 1% monthly schedule, accept digitally, and receive funds directly in your verified bank account.',
  },
];

export function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-white py-14 sm:py-16">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-xs font-bold uppercase tracking-widest text-[#0d7370]">
            Simple Digital Process
          </p>
          <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#052849] sm:text-3xl">
            How Bread Finance Works
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="rounded-2xl border border-slate-200 bg-[#f8fafc] p-6"
            >
              <h3 className="text-base font-extrabold text-[#052849]">{step.number}</h3>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
