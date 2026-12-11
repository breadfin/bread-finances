import React, { useState } from 'react';

export const BREAD_LOGO_PATH = '/assets/aistudio/1796947474786_776221aa.jpg';

interface SplitCircleMarkProps {
  size?: number;
  className?: string;
}

export function SplitCircleMark({ size = 24, className = '' }: SplitCircleMarkProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <span
      style={{ width: size, height: size }}
      className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#4fb3c8] ${className}`}
      aria-hidden="true"
    >
      {!imgError ? (
        <img
          src={BREAD_LOGO_PATH}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full scale-[1.92] object-cover object-center"
        />
      ) : (
        <span className="text-xs font-extrabold text-white">b</span>
      )}
    </span>
  );
}

interface BfSplashLogoProps {
  size?: number;
}

export function BfSplashLogo({ size = 56 }: BfSplashLogoProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <span
      style={{ width: size, height: size }}
      className="inline-flex shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white"
      aria-hidden="true"
    >
      {!imgError ? (
        <img
          src={BREAD_LOGO_PATH}
          alt=""
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="h-full w-full scale-[1.55] object-cover object-center"
        />
      ) : (
        <span className="text-lg font-extrabold text-[#052849]">bf</span>
      )}
    </span>
  );
}
