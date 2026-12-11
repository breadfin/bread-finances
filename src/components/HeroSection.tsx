import React, { useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Download,
  IndianRupee,
  ShieldCheck,
  Smartphone,
  TrendingDown,
} from 'lucide-react';
import { SplitCircleMark } from './BrandMark';
import { APK_DOWNLOAD_URL } from '../utils/emi';

const HERO_LADY_IMAGE = '/src/assets/images/finance_lady_hero_1796946199362.jpg';

interface SlideItem {
  id: string;
  label: string;
}

const SLIDES: SlideItem[] = [
  { id: 'advisor-photo', label: 'Bread Finance Advisor Mobile Showcase' },
  { id: 'rate-advantage', label: 'Fixed 1% Monthly Rate' },
  { id: 'zero-fees', label: 'Zero Hidden Charges' },
  { id: 'mobile-apk', label: 'Android App Access' },
];

export function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const [imgError, setImgError] = useState(false);

  const handlePrev = () => {
    setActiveSlide((prev) => (prev === 0 ? SLIDES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveSlide((prev) => (prev === SLIDES.length - 1 ? 0 : prev + 1));
  };

  return (
    <section id="top" className="bg-white pb-16 pt-10 sm:pb-20 sm:pt-14 lg:pb-24 lg:pt-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Core Proposition & Official App Download CTA */}
          <div className="lg:col-span-6">
            <h1 className="max-w-xl text-balance text-[2.2rem] font-extrabold leading-[1.12] tracking-tight text-[#052849] sm:text-[2.75rem] lg:text-[3.15rem]">
              Discover our Personal Loan &amp; Credit options
            </h1>

            <div className="mt-4 flex items-center gap-2.5 text-lg text-[#052849]">
              <span className="font-normal text-slate-700">with</span>
              <SplitCircleMark size={22} />
              <span className="tracking-tight">
                <strong className="font-extrabold">bread</strong>{' '}
                <span className="font-medium">loans.</span>
              </span>
            </div>

            <p className="mt-5 max-w-xl text-[15px] leading-relaxed text-slate-700 sm:text-base">
              From consolidating high-interest debt to funding business growth or family milestones,
              Bread Finance provides transparent digital sanctions up to{' '}
              <strong className="font-bold text-[#052849]">₹40 Lakhs</strong> at a fixed{' '}
              <strong className="font-bold text-[#052849]">1% monthly (11.9% p.a.)</strong> rate.
            </p>

            {/* Primary CTA Row (Apply for Loan Now removed per request) */}
            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4">
              <a
                href={APK_DOWNLOAD_URL}
                download="Bread.finance.apk"
                data-testid="hero-app-download-btn"
                className="inline-flex min-h-[56px] shrink-0 items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#0d7370] px-8 py-4 text-base font-extrabold text-white shadow-md transition-colors duration-150 hover:bg-[#095b59] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0d7370]"
              >
                <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Bread Finance Official App Download</span>
              </a>

              <a
                href="#how-it-works"
                className="inline-flex min-h-[44px] shrink-0 items-center justify-center whitespace-nowrap px-1 text-[15px] font-semibold text-[#052849] underline decoration-[#052849]/60 underline-offset-4 transition-colors hover:text-[#0d7370] hover:decoration-[#0d7370] sm:justify-start"
              >
                How it works
              </a>
            </div>

            {/* Unboxed Metadata Trust Strip */}
            <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11.5px] font-medium text-slate-600 sm:mt-7 sm:gap-x-2.5 sm:text-[13px]">
              <span className="whitespace-nowrap">RBI Reg. NBFC N-14.0321</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">Zero Collateral</span>
              <span aria-hidden="true">·</span>
              <span className="whitespace-nowrap">No Hidden Fees</span>
            </div>
          </div>

          {/* Right Column: Finance Lady Showcase Card with Mint Offset Frame */}
          <div className="lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              {/* Soft mint offset shape matching screenshot */}
              <div
                aria-hidden="true"
                className="absolute -bottom-5 -right-3 left-8 top-6 rounded-3xl bg-[#c9ebe8] sm:-bottom-6 sm:-right-5 sm:left-12 sm:top-8"
              />

              {/* Main Card Container */}
              <div className="relative overflow-hidden rounded-3xl border border-slate-200/80 bg-[#e9f1f4] shadow-lg">
                {activeSlide === 0 ? (
                  <div className="relative aspect-[4/3] w-full overflow-hidden bg-gradient-to-br from-[#e7f0f4] to-[#cfe3eb]">
                    {!imgError ? (
                      <img
                        src={HERO_LADY_IMAGE}
                        alt="Bread Finance advisor smiling while showcasing the mobile finance app in a modern office"
                        referrerPolicy="no-referrer"
                        onError={() => setImgError(true)}
                        className="h-full w-full object-cover object-center"
                      />
                    ) : (
                      <div className="flex h-full w-full flex-col items-center justify-center p-8 text-center">
                        <Smartphone className="h-12 w-12 text-[#052849]" aria-hidden="true" />
                        <p className="mt-3 text-lg font-extrabold text-[#052849]">
                          Bread Finance Digital Sanctions
                        </p>
                        <p className="mt-1 text-sm text-slate-600">
                          Up to ₹40 Lakhs · 1% Monthly Fixed Rate
                        </p>
                      </div>
                    )}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-black/35 to-transparent" />
                  </div>
                ) : (
                  <div className="aspect-[4/3] w-full p-6 sm:p-8">
                    {activeSlide === 1 && (
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7370]">
                            <TrendingDown className="h-4 w-4" aria-hidden="true" />
                            <span>Rate Advantage</span>
                          </div>
                          <h2 className="mt-2 text-2xl font-extrabold text-[#052849]">
                            Fixed 1% Monthly Reducing Rate
                          </h2>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                            Replace high-interest revolving debt (often 30%–42% APR) with a steady,
                            predictable 11.9% p.a. reducing balance EMI.
                          </p>
                        </div>

                        <div className="space-y-4 rounded-2xl bg-white p-5 shadow-sm">
                          <div>
                            <div className="flex justify-between text-xs font-bold text-[#052849]">
                              <span>Bread Finance Personal Loan</span>
                              <span className="tabular-nums text-[#0d7370]">
                                11.9% p.a. (1% / mo)
                              </span>
                            </div>
                            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                              <div className="h-full w-[32%] rounded-full bg-[#0d7370]" />
                            </div>
                          </div>
                          <div>
                            <div className="flex justify-between text-xs font-semibold text-slate-600">
                              <span>Typical Credit Card Revolving APR</span>
                              <span className="tabular-nums">36.0% p.a.</span>
                            </div>
                            <div className="mt-2 h-3 w-full overflow-hidden rounded-full bg-slate-100">
                              <div className="h-full w-[92%] rounded-full bg-slate-400" />
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSlide === 2 && (
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7370]">
                            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                            <span>Zero Surprise Clauses</span>
                          </div>
                          <h2 className="mt-2 text-2xl font-extrabold text-[#052849]">
                            What You See Is What You Pay
                          </h2>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                            Every rupee of your sanction goes directly toward your goals with clear
                            upfront terms.
                          </p>
                        </div>

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                          <div className="rounded-xl bg-white p-4 shadow-sm">
                            <p className="tabular-nums text-2xl font-extrabold text-[#052849]">₹0</p>
                            <p className="mt-1 text-xs font-semibold text-slate-600">
                              Application &amp; Origination Fee
                            </p>
                          </div>
                          <div className="rounded-xl bg-white p-4 shadow-sm">
                            <p className="tabular-nums text-2xl font-extrabold text-[#052849]">₹0</p>
                            <p className="mt-1 text-xs font-semibold text-slate-600">
                              Prepayment Penalty
                            </p>
                          </div>
                          <div className="rounded-xl bg-white p-4 shadow-sm">
                            <p className="tabular-nums text-2xl font-extrabold text-[#0d7370]">
                              30m
                            </p>
                            <p className="mt-1 text-xs font-semibold text-slate-600">
                              Paperless e-KYC Decision
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {activeSlide === 3 && (
                      <div className="flex h-full flex-col justify-between">
                        <div>
                          <div className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#0d7370]">
                            <Smartphone className="h-4 w-4" aria-hidden="true" />
                            <span>Bread Finance Android App</span>
                          </div>
                          <h2 className="mt-2 text-2xl font-extrabold text-[#052849]">
                            Manage Loans &amp; Insurance on Mobile
                          </h2>
                          <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-600">
                            Download the official Bread Finance APK to apply in minutes, complete
                            instant e-KYC, and view every EMI statement.
                          </p>
                        </div>

                        <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl bg-[#052849] p-5 text-white">
                          <div>
                            <p className="text-xs font-semibold text-teal-200">
                              Version 1.0 · Android APK
                            </p>
                            <p className="mt-0.5 flex items-center gap-1 text-base font-bold">
                              <IndianRupee className="h-4 w-4" aria-hidden="true" />
                              <span>Instant Sanctions up to ₹40 Lakhs</span>
                            </p>
                          </div>
                          <a
                            href={APK_DOWNLOAD_URL}
                            download="Bread.finance.apk"
                            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0d7370] px-5 py-2.5 text-sm font-bold text-white transition-colors hover:bg-[#0f8884]"
                          >
                            <span>Download APK</span>
                            <ArrowRight className="h-4 w-4" aria-hidden="true" />
                          </a>
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {/* Carousel Controls matching screenshot capsule */}
                <div className="pointer-events-none absolute inset-x-0 bottom-3.5 flex items-center justify-between px-4">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous showcase slide"
                    className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#052849] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#052849]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>

                  <div
                    className="pointer-events-auto inline-flex items-center gap-2 rounded-full bg-slate-900/75 px-3.5 py-2 backdrop-blur-sm"
                    role="tablist"
                    aria-label="Showcase slides"
                  >
                    {SLIDES.map((slide, index) => {
                      const isActive = index === activeSlide;
                      return (
                        <button
                          key={slide.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          aria-label={slide.label}
                          onClick={() => setActiveSlide(index)}
                          className={`h-2 rounded-full transition-all duration-200 focus-visible:outline-2 focus-visible:outline-white ${
                            isActive ? 'w-6 bg-[#38b2ac]' : 'w-2 bg-white/60 hover:bg-white'
                          }`}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next showcase slide"
                    className="pointer-events-auto inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/85 text-[#052849] shadow-sm transition-colors hover:bg-white focus-visible:outline-2 focus-visible:outline-[#052849]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
