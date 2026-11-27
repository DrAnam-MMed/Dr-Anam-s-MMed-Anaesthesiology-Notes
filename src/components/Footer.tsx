import React from 'react';
import { PWAInstallButton } from './PWAInstallButton';

export function Footer() {
  return (
    <footer className="border-t border-[#D59F0F]/25 bg-[#F8F7F4] dark:bg-[#0D0804] py-10 px-4 sm:px-6 lg:px-8 transition-colors duration-200">
      <div className="max-w-5xl mx-auto flex flex-col items-center text-center gap-5">
        <PWAInstallButton />
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
            Disclaimer: All clinical notes, pharmacokinetic tables, and examination
            frameworks are curated strictly for postgraduate medical education and
            Master of Medicine examination preparation, and do not substitute for
            individualised patient clinical judgement or institutional protocols.
          </p>
          <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
            © 2026 Dr. Anam’s Anaesthesiology Notes. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
