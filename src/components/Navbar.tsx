import React from 'react';
import { Download } from 'lucide-react';
import { SplitCircleMark } from './BrandMark';
import { APK_DOWNLOAD_URL } from '../utils/emi';

const NAV_LINKS = [
  { label: 'Rates & Terms', href: '#rates-and-terms' },
  { label: 'Benefits', href: '#benefits' },
  { label: 'EMI Calculator', href: '#calculator' },
  { label: 'How It Works', href: '#how-it-works' },
];

export function Navbar() {
  return (
    <header className="sticky top-0 z-40 w-full bg-[#052849] text-white shadow-sm">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        {/* Zone 1: Brand wordmark (single line, clean) */}
        <a
          href="#top"
          className="inline-flex shrink-0 items-center gap-2.5 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
          aria-label="Bread Financial Home"
        >
          <SplitCircleMark size={26} />
          <span className="text-lg tracking-tight sm:text-xl">
            <strong className="font-extrabold text-white">bread</strong>{' '}
            <span className="font-normal text-slate-100">financial.</span>
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav className="hidden items-center gap-7 md:flex" aria-label="Primary Navigation">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="shrink-0 whitespace-nowrap text-sm font-medium text-slate-200 underline-offset-4 transition-colors duration-150 hover:text-white hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-teal-300"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action (No 3-line hamburger menu & no Client Sign In) */}
        <div className="flex shrink-0 items-center">
          <a
            href={APK_DOWNLOAD_URL}
            download="Bread.finance.apk"
            className="inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full bg-[#0d7370] px-4 py-2 text-xs font-bold text-white transition-colors duration-150 hover:bg-[#0f8884] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 sm:px-5 sm:text-sm"
          >
            <Download className="h-4 w-4" aria-hidden="true" />
            <span>Official App</span>
          </a>
        </div>
      </div>
    </header>
  );
}
