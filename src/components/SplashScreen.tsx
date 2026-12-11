import React, { useEffect, useState } from 'react';
import { BfSplashLogo } from './BrandMark';

const SPLASH_IMAGE_PATH = '/assets/aistudio/1796947180609_72588209.jpg';

export function SplashScreen() {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    const params = new URLSearchParams(window.location.search);
    return params.get('autostart') !== '1';
  });
  const [fading, setFading] = useState(false);
  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    if (!visible) return;
    const fadeTimer = window.setTimeout(() => setFading(true), 1600);
    const hideTimer = window.setTimeout(() => setVisible(false), 2050);
    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(hideTimer);
    };
  }, [visible]);

  if (!visible) return null;

  return (
    <div
      id="bf-splash"
      aria-label="Bread Financial Welcome Screen"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#c2ecf4] transition-opacity duration-450 ${
        fading ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      {!imgError ? (
        <img
          src={SPLASH_IMAGE_PATH}
          alt="Bread Financial - Empowered and thriving for 5 years at Bread Financial"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="max-h-[90vh] w-full max-w-xl object-contain"
        />
      ) : (
        <div className="flex flex-col items-center">
          <BfSplashLogo size={144} />
          <p className="mt-4 text-sm font-semibold tracking-wide text-[#062a4e]">bread financial.</p>
        </div>
      )}
    </div>
  );
}
