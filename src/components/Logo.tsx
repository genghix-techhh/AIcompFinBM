import React from "react";

interface LogoProps {
  className?: string;
  showWordmark?: boolean;
}

export function Logo({ className = "", showWordmark = true }: LogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width="30"
        height="30"
        viewBox="0 0 32 32"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0"
      >
        {/* Outer silicon wafer die frame */}
        <rect
          x="3"
          y="3"
          width="26"
          height="26"
          rx="5"
          fill="#0D111A"
          stroke="rgba(56, 189, 248, 0.55)"
          strokeWidth="1.5"
        />
        {/* Wafer pin leads */}
        <path
          d="M10 1V3M16 1V3M22 1V3M10 29V31M16 29V31M22 29V31M1 10H3M1 16H3M1 22H3M29 10H31M29 16H31M29 22H31"
          stroke="rgba(56, 189, 248, 0.4)"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
        {/* Inner financial grid */}
        <path
          d="M8 11H24M8 21H24"
          stroke="rgba(255, 255, 255, 0.08)"
          strokeWidth="1"
        />
        {/* Ascending financial benchmark curve */}
        <path
          d="M7.5 21.5L12.5 16.5L16.5 18.5L24.5 9.5"
          stroke="#38BDF8"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Secondary forward curve */}
        <path
          d="M16.5 18.5L24.5 14"
          stroke="#F59E0B"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeDasharray="2 2"
        />
        <circle cx="24.5" cy="9.5" r="2" fill="#38BDF8" />
      </svg>
      {showWordmark && (
        <span className="flex flex-col leading-none">
          <span className="text-[15px] font-bold tracking-tight text-white">
            AIcomp<span className="text-sky-400">FinBM</span>
          </span>
          <span className="font-mono-tabular text-[9px] uppercase tracking-[0.18em] text-slate-400">
            Compute Benchmarks
          </span>
        </span>
      )}
    </span>
  );
}
