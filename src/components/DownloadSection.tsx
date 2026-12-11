import React from 'react';
import { Download, ShieldCheck, Smartphone } from 'lucide-react';
import { APK_DOWNLOAD_URL } from '../utils/emi';

export function DownloadSection() {
  return (
    <section id="download-app" className="bg-[#f4f7fb] pb-16 pt-6 sm:pb-20 sm:pt-8">
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <div className="overflow-hidden rounded-3xl bg-gradient-to-br from-[#062a4e] via-[#073766] to-[#0a4b84] p-7 text-white shadow-xl sm:p-10 lg:p-12">
          <div className="flex flex-col items-center text-center">
            <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-white/10 text-teal-200">
              <Smartphone className="h-7 w-7" aria-hidden="true" />
            </div>

            <h2 className="mt-4 text-balance text-2xl font-extrabold tracking-tight text-white sm:text-4xl">
              Get the Official Bread Finance Android App
            </h2>

            <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-200 sm:text-base">
              Apply for Personal Loans, Business Loans, and Insurance directly from your phone,
              complete 30-minute e-KYC, and track every EMI on the go.
            </p>

            {/* Extra-Large, Prominent App Download Button requested by user */}
            <div className="mt-7 w-full max-w-xl">
              <a
                href={APK_DOWNLOAD_URL}
                download="Bread.finance.apk"
                data-testid="big-app-download-btn"
                className="inline-flex min-h-[68px] w-full items-center justify-center gap-3.5 rounded-2xl bg-[#0d7370] px-8 py-5 text-lg font-extrabold tracking-tight text-white shadow-lg ring-2 ring-teal-300/40 transition-all duration-150 hover:bg-[#0f8884] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300 sm:text-xl"
              >
                <Download className="h-6 w-6 shrink-0" aria-hidden="true" />
                <span>Bread Finance Official App Download</span>
              </a>
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-xs font-medium text-teal-100 sm:text-sm">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-teal-300" aria-hidden="true" />
                <span>Official Release v1.0</span>
              </span>
              <span aria-hidden="true">·</span>
              <span>Bread.finance.apk</span>
              <span aria-hidden="true">·</span>
              <span>Direct Secure Download</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
