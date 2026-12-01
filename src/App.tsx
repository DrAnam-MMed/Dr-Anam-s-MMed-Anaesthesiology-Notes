/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { Suspense, lazy, useCallback, useEffect, useState } from 'react';
import { FileCheck2, X } from 'lucide-react';
import { Footer } from './components/Footer';
import { HeroSpotlight } from './components/HeroSpotlight';
import { Navbar } from './components/Navbar';

const AnaesthesiologyModal = lazy(() =>
  import('./components/AnaesthesiologyModal').then((m) => ({ default: m.AnaesthesiologyModal }))
);
const EquipmentsModal = lazy(() =>
  import('./components/EquipmentsModal').then((m) => ({ default: m.EquipmentsModal }))
);
const ICUModal = lazy(() =>
  import('./components/ICUModal').then((m) => ({ default: m.ICUModal }))
);
const NoteReaderModal = lazy(() =>
  import('./components/NoteReaderModal').then((m) => ({ default: m.NoteReaderModal }))
);
const PastYearsArchive = lazy(() =>
  import('./components/PastYearsArchive').then((m) => ({ default: m.PastYearsArchive }))
);
const PharmacologyModal = lazy(() =>
  import('./components/PharmacologyModal').then((m) => ({ default: m.PharmacologyModal }))
);
const SearchCommandModal = lazy(() =>
  import('./components/SearchCommandModal').then((m) => ({ default: m.SearchCommandModal }))
);

const MODULE_NOTE_MAP: Record<string, string> = {
  'module-physiology': 'note-respiratory-bohr',
  'module-pain': 'note-pain',
};

export default function App() {
  const [theme, setTheme] = useState<'dark' | 'light'>(() => {
    if (typeof window === 'undefined') return 'dark';
    try {
      return window.localStorage.getItem('anam-theme') === 'light' ? 'light' : 'dark';
    } catch {
      return 'dark';
    }
  });

  const [activeNoteId, setActiveNoteId] = useState<string | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [pastYearsOpen, setPastYearsOpen] = useState(false);
  const [pharmacologyOpen, setPharmacologyOpen] = useState(false);
  const [pharmacologySubsectionId, setPharmacologySubsectionId] = useState<string | null>(
    null
  );
  const [anaesthesiologyOpen, setAnaesthesiologyOpen] = useState(false);
  const [anaesthesiologySubsectionId, setAnaesthesiologySubsectionId] = useState<string | null>(
    null
  );
  const [equipmentsOpen, setEquipmentsOpen] = useState(false);
  const [equipmentsSubsectionId, setEquipmentsSubsectionId] = useState<string | null>(null);
  const [icuOpen, setIcuOpen] = useState(false);
  const [icuSubsectionId, setIcuSubsectionId] = useState<string | null>(null);
  const [highlightedQuestionId, setHighlightedQuestionId] = useState<string | null>(
    null
  );

  // Sync Tailwind .dark class and persist preference
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('anam-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Global Cmd+K / Ctrl+K shortcut for Quick Search
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === 'Escape') {
        setPastYearsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  // Lock background scroll while Past Years modal is open
  useEffect(() => {
    if (!pastYearsOpen) return;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = '';
    };
  }, [pastYearsOpen]);

  const scrollToSection = useCallback((sectionId: string) => {
    if (sectionId === 'module-pharmacology') {
      setPharmacologySubsectionId(null);
      setPharmacologyOpen(true);
      return;
    }
    if (sectionId === 'module-equipments') {
      setEquipmentsSubsectionId(null);
      setEquipmentsOpen(true);
      return;
    }
    if (sectionId === 'module-final') {
      setAnaesthesiologySubsectionId(null);
      setAnaesthesiologyOpen(true);
      return;
    }
    if (sectionId === 'module-icu') {
      setIcuSubsectionId(null);
      setIcuOpen(true);
      return;
    }
    if (MODULE_NOTE_MAP[sectionId]) {
      setActiveNoteId(MODULE_NOTE_MAP[sectionId]);
      return;
    }
    if (sectionId === 'past-years') {
      setPastYearsOpen(true);
      return;
    }
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const handleSelectQuestionFromSearch = useCallback((questionId: string) => {
    setHighlightedQuestionId(questionId);
    setPastYearsOpen(true);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] transition-colors duration-200">
      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
        onOpenSearch={() => setSearchOpen(true)}
        onNavigateSection={scrollToSection}
      />

      <main className="flex-1">
        {/* Hero remains dramatic and dark in both Light & Dark modes */}
        <HeroSpotlight
          theme={theme}
          isModalOpen={Boolean(
            activeNoteId ||
              pastYearsOpen ||
              pharmacologyOpen ||
              equipmentsOpen ||
              anaesthesiologyOpen ||
              icuOpen ||
              searchOpen
          )}
        />
      </main>

      <Footer />

      {/* Modals (lazy-loaded on demand) */}
      <Suspense fallback={null}>
        {activeNoteId && (
          <NoteReaderModal
            noteId={activeNoteId}
            onSelectNote={(id) => setActiveNoteId(id)}
            onOpenPharmacology={() => {
              setActiveNoteId(null);
              setPharmacologySubsectionId(null);
              setPharmacologyOpen(true);
            }}
            onOpenEquipments={() => {
              setActiveNoteId(null);
              setEquipmentsSubsectionId(null);
              setEquipmentsOpen(true);
            }}
            onOpenAnaesthesiology={() => {
              setActiveNoteId(null);
              setAnaesthesiologySubsectionId(null);
              setAnaesthesiologyOpen(true);
            }}
            onOpenIcu={() => {
              setActiveNoteId(null);
              setIcuSubsectionId(null);
              setIcuOpen(true);
            }}
            onClose={() => setActiveNoteId(null)}
          />
        )}

        {pastYearsOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0D0804]/90"
            role="dialog"
            aria-modal="true"
            aria-labelledby="past-years-modal-title"
            onClick={() => setPastYearsOpen(false)}
          >
            <div
              className="relative w-full max-w-5xl max-h-[92dvh] sm:max-h-[90vh] flex flex-col rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Top Modal Header */}
              <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] shrink-0">
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-9 h-9 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center shrink-0">
                    <FileCheck2 className="w-4 h-4 text-[#D59F0F]" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
                      Master of Medicine · Examination Archive
                    </p>
                    <h2
                      id="past-years-modal-title"
                      className="font-serif text-lg sm:text-xl font-semibold text-[#231F20] dark:text-[#FFFFFF] truncate"
                    >
                      Past Years Questions Archive
                    </h2>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setPastYearsOpen(false)}
                  aria-label="Close Past Years Questions Archive"
                  className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Scrollable Archive Content */}
              <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-10 py-8">
                <PastYearsArchive highlightedQuestionId={highlightedQuestionId} />
              </div>
            </div>
          </div>
        )}

        {pharmacologyOpen && (
          <PharmacologyModal
            isOpen={pharmacologyOpen}
            initialSubsectionId={pharmacologySubsectionId}
            onClose={() => setPharmacologyOpen(false)}
          />
        )}

        {equipmentsOpen && (
          <EquipmentsModal
            isOpen={equipmentsOpen}
            initialSubsectionId={equipmentsSubsectionId}
            onClose={() => setEquipmentsOpen(false)}
          />
        )}

        {anaesthesiologyOpen && (
          <AnaesthesiologyModal
            isOpen={anaesthesiologyOpen}
            initialSubsectionId={anaesthesiologySubsectionId}
            onClose={() => setAnaesthesiologyOpen(false)}
          />
        )}

        {icuOpen && (
          <ICUModal
            isOpen={icuOpen}
            initialSubsectionId={icuSubsectionId}
            onClose={() => setIcuOpen(false)}
          />
        )}

        {searchOpen && (
          <SearchCommandModal
            isOpen={searchOpen}
            onClose={() => setSearchOpen(false)}
            onSelectNote={(noteId) => setActiveNoteId(noteId)}
            onSelectQuestion={handleSelectQuestionFromSearch}
            onSelectPharmacology={(subsectionId) => {
              setPharmacologySubsectionId(subsectionId);
              setPharmacologyOpen(true);
            }}
            onSelectEquipments={(subsectionId) => {
              setEquipmentsSubsectionId(subsectionId);
              setEquipmentsOpen(true);
            }}
            onSelectAnaesthesiology={(subsectionId) => {
              setAnaesthesiologySubsectionId(subsectionId);
              setAnaesthesiologyOpen(true);
            }}
            onSelectIcu={(subsectionId) => {
              setIcuSubsectionId(subsectionId);
              setIcuOpen(true);
            }}
          />
        )}
      </Suspense>
    </div>
  );
}
