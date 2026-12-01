import React, { useState } from 'react';

interface BrandCrestProps {
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export function BrandCrest({ size = 'md', className = '' }: BrandCrestProps) {
  const [imgError, setImgError] = useState(false);

  const dimensions = {
    sm: 'w-9 h-9',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
  }[size];

  if (imgError) {
    return (
      <div
        className={`${dimensions} rounded-full border border-[#D59F0F]/60 bg-[#0D0804] flex items-center justify-center shrink-0 ${className}`}
        aria-hidden="true"
      >
        <span className="font-serif text-[#D59F0F] font-semibold text-sm">A</span>
      </div>
    );
  }

  return (
    <div
      className={`${dimensions} rounded-full overflow-hidden border border-[#D59F0F]/50 bg-[#FFFFFF] shadow-[0_0_20px_rgba(213,159,15,0.16)] shrink-0 relative ${className}`}
    >
      <img
        src={`${import.meta.env.BASE_URL}assets/hero/brand-crest.webp`}
        alt="Dr. Anam Anaesthesiology Notes Logo"
        width={80}
        height={80}
        decoding="async"
        referrerPolicy="no-referrer"
        onError={() => setImgError(true)}
        className="w-full h-full object-cover object-center"
      />
    </div>
  );
}

export function HeritageDivider({ className = '' }: { className?: string }) {
  return (
    <div
      className={`relative w-full py-10 flex items-center justify-center overflow-hidden select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      {/* Ultra-faint 3.5% geometric songket/hibiscus lattice echoing the crest */}
      <svg
        className="w-full max-w-5xl h-16 text-[#D59F0F] opacity-[0.045] dark:opacity-[0.055]"
        viewBox="0 0 800 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <pattern id="songket-lattice" x="0" y="0" width="64" height="64" patternUnits="userSpaceOnUse">
          <path d="M32 4L60 32L32 60L4 32Z" stroke="currentColor" strokeWidth="0.75" />
          <path d="M32 14L50 32L32 50L14 32Z" stroke="currentColor" strokeWidth="0.6" />
          <circle cx="32" cy="32" r="4" stroke="currentColor" strokeWidth="0.75" />
          <path d="M0 32H14M50 32H64M32 0V14M32 50V64" stroke="currentColor" strokeWidth="0.5" />
        </pattern>
        <rect width="800" height="64" fill="url(#songket-lattice)" />
      </svg>

      {/* Crisp hairline gold rule with central diamond ornament */}
      <div className="absolute inset-x-6 max-w-6xl mx-auto flex items-center gap-4">
        <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#D59F0F]/30 to-[#D59F0F]/45" />
        <svg className="w-4 h-4 text-[#D59F0F]/70 shrink-0" viewBox="0 0 16 16" fill="none">
          <path d="M8 1L15 8L8 15L1 8L8 1Z" stroke="currentColor" strokeWidth="1" />
          <circle cx="8" cy="8" r="2" fill="currentColor" />
        </svg>
        <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#D59F0F]/30 to-[#D59F0F]/45" />
      </div>
    </div>
  );
}
