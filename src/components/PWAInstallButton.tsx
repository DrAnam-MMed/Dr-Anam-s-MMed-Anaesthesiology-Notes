import React, { useState } from 'react';
import {
  Download,
  MoreVertical,
  PlusSquare,
  Share,
  Smartphone,
  X,
} from 'lucide-react';
import { usePWAInstall } from '../hooks/usePWAInstall';

interface PWAInstallButtonProps {
  variant?: 'default' | 'hero';
}

export function PWAInstallButton({ variant = 'default' }: PWAInstallButtonProps) {
  const { isInstallable, isInstalled, isIOS, isAndroid, install } = usePWAInstall();
  const [guidePlatform, setGuidePlatform] = useState<'ios' | 'android' | null>(null);

  if (isInstalled) {
    return null;
  }

  if (!isInstallable && !isIOS && !isAndroid) {
    return null;
  }

  const buttonClasses =
    variant === 'hero'
      ? 'inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#0D0804]/85 lg:bg-[#0D0804]/65 lg:backdrop-blur-sm text-xs font-semibold text-[#E5B83B] hover:border-[#D59F0F] hover:bg-[#0D0804]/85 transition-colors cursor-pointer whitespace-nowrap shrink-0'
      : 'inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/40 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] hover:text-[#D59F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0';

  const handleClick = async () => {
    if (isInstallable) {
      const accepted = await install();
      if (!accepted && isAndroid) {
        setGuidePlatform('android');
      }
      return;
    }
    if (isIOS) {
      setGuidePlatform('ios');
      return;
    }
    if (isAndroid) {
      setGuidePlatform('android');
    }
  };

  const buttonLabel = isInstallable
    ? isAndroid
      ? 'Add to Home Screen'
      : 'Install App'
    : isIOS
      ? 'Add to iPhone Home Screen'
      : 'Add to Android Home Screen';

  return (
    <>
      <button
        type="button"
        onClick={handleClick}
        className={buttonClasses}
      >
        {isInstallable ? (
          <Download className="w-3.5 h-3.5 text-[#D59F0F]" />
        ) : (
          <Smartphone className="w-3.5 h-3.5 text-[#D59F0F]" />
        )}
        <span>{buttonLabel}</span>
      </button>

      {guidePlatform && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#0D0804]/90"
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-install-title"
          onClick={() => setGuidePlatform(null)}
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
                    id="pwa-install-title"
                    className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]"
                  >
                    Add to Home Screen
                  </h3>
                  <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                    {guidePlatform === 'ios'
                      ? 'Install Anam Notes on your iPhone'
                      : 'Install Anam Notes on your Android device'}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setGuidePlatform(null)}
                aria-label="Close installation guide"
                className="w-8 h-8 rounded-lg border border-[#D59F0F]/25 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {guidePlatform === 'ios' ? (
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
            ) : (
              <ol className="space-y-2.5 text-sm text-[#231F20] dark:text-[#E6E2DA]">
                <li className="flex items-center gap-2.5">
                  <MoreVertical className="w-4 h-4 text-[#D59F0F] shrink-0" />
                  <span>
                    1. Tap the <strong>⋮</strong> menu button in your browser&apos;s top-right corner.
                  </span>
                </li>
                <li className="flex items-center gap-2.5">
                  <PlusSquare className="w-4 h-4 text-[#D59F0F] shrink-0" />
                  <span>
                    2. Tap <strong>Add to Home screen</strong> or <strong>Install app</strong>.
                  </span>
                </li>
              </ol>
            )}

            <button
              type="button"
              onClick={() => setGuidePlatform(null)}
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
