import React, { useState } from 'react';
import { Download, PlusSquare, Share, Smartphone, X } from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

export function PWAInstallButton() {
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) {
    return null;
  }

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/40 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] hover:text-[#D59F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 text-[#D59F0F]" />
        <span>Install App</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/40 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] hover:text-[#D59F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          <Smartphone className="w-3.5 h-3.5 text-[#D59F0F]" />
          <span>Add to iPhone Home Screen</span>
        </button>

        {showIOSGuide && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0804]/80 backdrop-blur-sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="ios-install-title"
            onClick={() => setShowIOSGuide(false)}
          >
            <div
              className="w-full max-w-sm rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#171310] p-6 text-left shadow-2xl space-y-4"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={`${import.meta.env.BASE_URL}apple-touch-icon.png`}
                    alt="Anam Notes Home Screen Icon"
                    className="w-12 h-12 rounded-xl border border-[#D59F0F]/40 shrink-0"
                  />
                  <div>
                    <h3
                      id="ios-install-title"
                      className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]"
                    >
                      Add to Home Screen
                    </h3>
                    <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                      Install Anam Notes on your iPhone
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => setShowIOSGuide(false)}
                  aria-label="Close installation guide"
                  className="w-8 h-8 rounded-lg border border-[#D59F0F]/25 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <ol className="space-y-2.5 text-sm text-[#231F20] dark:text-[#E6E2DA]">
                <li className="flex items-center gap-2.5">
                  <Share className="w-4 h-4 text-[#D59F0F] shrink-0" />
                  <span>
                    1. Tap the <strong>Share</strong> button in Safari&apos;s toolbar.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PlusSquare className="w-4 h-4 text-[#D59F0F] shrink-0" />
                  <span>
                    2. Scroll down and tap <strong>Add to Home Screen</strong>.
                  </span>
                </li>
              </ol>

              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="w-full py-2.5 rounded-lg bg-[#D59F0F] text-[#0D0804] text-xs font-semibold hover:bg-[#E5B83B] transition-colors cursor-pointer"
              >
                Got it
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
}
