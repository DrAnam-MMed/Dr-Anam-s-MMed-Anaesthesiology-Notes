import React, { useEffect } from 'react';
import { BookOpen, Construction, X } from 'lucide-react';
import { SAMPLE_NOTES, SampleNote } from '../data/curriculum';

interface NoteReaderModalProps {
  noteId: string | null;
  onSelectNote: (noteId: string) => void;
  onOpenPharmacology?: () => void;
  onOpenEquipments?: () => void;
  onOpenAnaesthesiology?: () => void;
  onOpenIcu?: () => void;
  onOpenPain?: () => void;
  onClose: () => void;
}

const MODULE_TABS: Array<{ id: string; label: string }> = [
  { id: 'note-propofol-tci', label: 'Pharmacology' },
  { id: 'note-respiratory-bohr', label: 'Physiology' },
  { id: 'note-capnography-physics', label: 'Equipments' },
  { id: 'note-obstetric-cat1', label: 'Anaesthesiology' },
  { id: 'note-icu', label: 'ICU' },
  { id: 'note-pain', label: 'Pain' },
];

export function NoteReaderModal({
  noteId,
  onSelectNote,
  onOpenPharmacology,
  onOpenEquipments,
  onOpenAnaesthesiology,
  onOpenIcu,
  onOpenPain,
  onClose,
}: NoteReaderModalProps) {
  useEffect(() => {
    if (!noteId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [noteId, onClose]);

  if (!noteId) return null;

  const activeTab =
    MODULE_TABS.find((tab) => tab.id === noteId) ??
    (() => {
      const sample: SampleNote =
        SAMPLE_NOTES.find((n) => n.id === noteId) ?? SAMPLE_NOTES[0];
      return { id: sample.id, label: sample.moduleTitle };
    })();

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0D0804]/90"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-reader-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-5xl max-h-[92dvh] sm:max-h-[90vh] flex flex-col rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center shrink-0">
              <BookOpen className="w-4 h-4 text-[#D59F0F]" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
                Master of Medicine · Module Notes
              </p>
              <h2
                id="note-reader-title"
                className="font-serif text-lg sm:text-xl font-semibold text-[#231F20] dark:text-[#FFFFFF] truncate"
              >
                {activeTab.label}
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close module note reader"
            className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Module Switcher Strip */}
        <div className="px-5 sm:px-8 py-2.5 border-b border-[#D59F0F]/15 bg-[#F8F7F4]/70 dark:bg-[#171310]/70 overflow-x-auto overscroll-contain shrink-0">
          <div className="flex items-center gap-1.5">
            {MODULE_TABS.map((item) => {
              const active = item.id === activeTab.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'note-propofol-tci' && onOpenPharmacology) {
                      onOpenPharmacology();
                    } else if (item.id === 'note-capnography-physics' && onOpenEquipments) {
                      onOpenEquipments();
                    } else if (item.id === 'note-obstetric-cat1' && onOpenAnaesthesiology) {
                      onOpenAnaesthesiology();
                    } else if (item.id === 'note-icu' && onOpenIcu) {
                      onOpenIcu();
                    } else if (item.id === 'note-pain' && onOpenPain) {
                      onOpenPain();
                    } else {
                      onSelectNote(item.id);
                    }
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    active
                      ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                      : 'text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:bg-[#FFFFFF] dark:hover:bg-[#231F20]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Under Construction Body */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-5 sm:px-10 py-8">
          <div className="max-w-4xl mx-auto space-y-8">
            <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
              <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
                  Module Overview
                </span>
                <span aria-hidden="true">·</span>
                <span>{activeTab.label} · Master of Medicine (Anaesthesiology)</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
                {activeTab.label}
              </h3>
            </header>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-12 px-6 flex flex-col items-center justify-center text-center">
              <div className="w-16 h-16 rounded-full border border-[#D59F0F]/45 bg-[#FFFFFF] dark:bg-[#231F20] shadow-[0_0_24px_rgba(213,159,15,0.14)] flex items-center justify-center mb-5">
                <Construction className="w-7 h-7 text-[#D59F0F]" strokeWidth={1.6} />
              </div>
              <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mb-2">
                Under construction
              </h4>
              <p className="text-sm text-[#5C5852] dark:text-[#A39E93] max-w-md leading-relaxed">
                Notes for {activeTab.label} are currently being prepared for Master of Medicine trainees.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
