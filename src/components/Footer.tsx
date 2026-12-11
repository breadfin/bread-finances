import React from 'react';
import { SplitCircleMark } from './BrandMark';
import { APK_DOWNLOAD_URL } from '../utils/emi';

export function Footer() {
  return (
    <footer className="bg-[#052849] pb-48 pt-10 text-slate-300 sm:pb-40">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-center">
          <div>
            <div className="inline-flex items-center gap-2.5">
              <SplitCircleMark size={24} />
              <span className="text-lg tracking-tight text-white">
                <strong className="font-extrabold">bread</strong>{' '}
                <span className="font-normal text-slate-200">financial.</span>
              </span>
            </div>
            <p className="mt-2 max-w-md text-xs leading-relaxed text-slate-300">
              RBI Reg. NBFC N-14.0321 · Transparent Personal Loans, Business Loans &amp; Insurance
              across India.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
            <a href="#rates-and-terms" className="hover:text-white">
              Rates &amp; Terms
            </a>
            <a href="#benefits" className="hover:text-white">
              Benefits
            </a>
            <a href="#calculator" className="hover:text-white">
              EMI Calculator
            </a>
            <a href="#how-it-works" className="hover:text-white">
              How It Works
            </a>
            <a
              href={APK_DOWNLOAD_URL}
              download="Bread.finance.apk"
              className="font-bold text-teal-200 underline underline-offset-4 hover:text-white"
            >
              Download APK
            </a>
          </div>
        </div>

        <p className="mt-6 text-xs text-slate-400">
          © {new Date().getFullYear()} Bread Finance. All rights reserved. Fixed 1% monthly (11.9%
          p.a.) reducing balance terms apply subject to digital e-KYC eligibility.
        </p>
      </div>
    </footer>
  );
}
