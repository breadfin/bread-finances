import React from 'react';
import { Download } from 'lucide-react';
import { BfSplashLogo } from './BrandMark';
import { APK_DOWNLOAD_URL } from '../utils/emi';

/**
 * Large, persistent floating popup for Bread Finance Official App Download.
 * Intentionally omits any close/dismiss control per user requirement.
 */
export function OfficialAppDownloadPopup() {
  return (
    <aside
      aria-label="Bread Finance Official App Download"
      data-testid="official-app-popup"
      className="fixed inset-x-0 bottom-3 z-40 mx-auto w-[calc(100%-24px)] max-w-2xl sm:bottom-5"
    >
      <div className="rounded-3xl border-2 border-teal-400/50 bg-[#052849] p-4 text-white shadow-[0_24px_60px_rgba(5,40,73,0.45)] sm:p-6">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3.5">
            <div className="shrink-0 overflow-hidden rounded-2xl bg-white p-1 shadow-sm">
              <BfSplashLogo size={48} />
            </div>
            <div>
              <h2 className="text-base font-extrabold leading-tight tracking-tight text-white sm:text-xl">
                Bread Finance Official App Download
              </h2>
            </div>
          </div>

          <a
            href={APK_DOWNLOAD_URL}
            download="Bread.finance.apk"
            data-testid="popup-download-link"
            className="inline-flex min-h-[56px] w-full shrink-0 items-center justify-center gap-2.5 rounded-2xl bg-[#0d7370] px-7 py-3.5 text-base font-extrabold text-white shadow-lg ring-1 ring-teal-300/40 transition-colors duration-150 hover:bg-[#0f8884] active:scale-[0.99] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-300 sm:w-auto sm:text-lg"
          >
            <Download className="h-5 w-5 shrink-0" aria-hidden="true" />
            <span>Download Official App</span>
          </a>
        </div>
      </div>
    </aside>
  );
}
