import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App.tsx';
import './index.css';

declare global {
  interface Window {
    __ANAM_APP_MOUNTED__?: boolean;
  }
}

const RELOAD_STORAGE_KEY = 'anam-chunk-reload-ts';

function triggerSafeOneTimeReload() {
  try {
    const lastTs = Number(window.sessionStorage.getItem(RELOAD_STORAGE_KEY) || '0');
    const now = Date.now();
    if (now - lastTs > 15000) {
      window.sessionStorage.setItem(RELOAD_STORAGE_KEY, String(now));
      window.location.reload();
      return true;
    }
  } catch {
    // ignore storage errors
  }
  return false;
}

// Recover automatically once if a lazy chunk fails to load after a fresh deployment
window.addEventListener('vite:preloadError', (event) => {
  event.preventDefault();
  triggerSafeOneTimeReload();
});

class AppErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  override render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 text-center bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF]">
          <div className="max-w-md space-y-4 rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-6 shadow-xl">
            <h1 className="font-serif text-xl font-semibold">
              Unable to display page
            </h1>
            <p className="text-sm text-[#5C5852] dark:text-[#A39E93]">
              A resource failed to load cleanly. Reloading usually resolves this immediately.
            </p>
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="px-5 py-2.5 rounded-lg bg-[#D59F0F] text-[#0D0804] text-sm font-semibold hover:bg-[#E5B83B] transition-colors cursor-pointer"
            >
              Reload Page
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

window.__ANAM_APP_MOUNTED__ = true;

createRoot(document.getElementById('root')!).render(
  <AppErrorBoundary>
    <App />
  </AppErrorBoundary>
);
