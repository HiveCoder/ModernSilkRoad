import React from "react";

type BrandLogoProps = {
  compact?: boolean;
  className?: string;
};

export function BrandLogo({ compact = false, className }: BrandLogoProps) {
  return (
    <div className={`inline-flex items-center gap-2.5 ${className ?? ""}`.trim()}>
      <svg
        width="32"
        height="32"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="30" height="30" rx="9" fill="url(#msr-bg)" />
        <path d="M7 10.5H12.2L16 17.1L19.8 10.5H25V22H21.2V16.2L18 21.7H14L10.8 16.2V22H7V10.5Z" fill="white" />
        <circle cx="24.5" cy="7.5" r="2.5" fill="#F2C66D" />
        <defs>
          <linearGradient id="msr-bg" x1="2" y1="2" x2="30" y2="30" gradientUnits="userSpaceOnUse">
            <stop stopColor="#6F3B1A" />
            <stop offset="1" stopColor="#A05A27" />
          </linearGradient>
        </defs>
      </svg>

      {compact ? null : (
        <span className="leading-none">
          <span className="block text-[0.95rem] font-extrabold tracking-tight text-[#4f2d14]">ModernSilkRoad</span>
          <span className="block text-[0.62rem] font-semibold uppercase tracking-[0.16em] text-[#8a5a2e]">Trade Marketplace</span>
        </span>
      )}
    </div>
  );
}
