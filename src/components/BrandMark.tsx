import React from 'react';

interface BrandMarkProps {
  className?: string;
}

export function BrandMark({className = 'w-11 h-11'}: BrandMarkProps) {
  return (
    <svg
      viewBox="0 0 64 64"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      role="img"
      aria-label="HOPE tree of life held in caring hands"
    >
      {/* Canopy leaves */}
      <circle cx="32" cy="18" r="11" fill="#dce8dd" />
      <circle cx="24" cy="22" r="7" fill="#c7dac9" />
      <circle cx="40" cy="22" r="7" fill="#c7dac9" />
      <circle cx="32" cy="14" r="6.5" fill="#b77c32" fillOpacity="0.22" />
      {/* Tree trunk & gentle branches */}
      <path
        d="M32 42V22M32 28L25 22M32 26L39 20M32 32L27 28"
        stroke="#275c4d"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* Small buds */}
      <circle cx="25" cy="19" r="2" fill="#275c4d" />
      <circle cx="39" cy="17.5" r="2" fill="#275c4d" />
      <circle cx="32" cy="12" r="2.2" fill="#b77c32" />
      {/* Caring hands cupping the roots */}
      <path
        d="M14 38C14 46 21 51 32 51C43 51 50 46 50 38"
        stroke="#275c4d"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M14 38C17.5 38 21 41 25 44.5M50 38C46.5 38 43 41 39 44.5"
        stroke="#52675d"
        strokeWidth="2"
        strokeLinecap="round"
      />
    </svg>
  );
}
