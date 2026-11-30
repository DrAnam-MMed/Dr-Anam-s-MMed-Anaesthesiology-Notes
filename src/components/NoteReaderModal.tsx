import React, { useEffect } from 'react';
import { BookOpen, Construction, X } from 'lucide-react';
import { SAMPLE_NOTES, SampleNote } from '../data/curriculum';

interface NoteReaderModalProps {
  noteId: string | null;
  onSelectNote: (noteId: string) => void;
  onOpenPharmacology?: () => void;
  onOpenAnaesthesiology?: () => void;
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
  onOpenAnaesthesiology,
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0D0804]/80 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="note-reader-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-4xl max-h-[90vh] flex flex-col rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Sticky Reader Top Bar */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] shrink-0">
          <div className="flex items-center gap-2.5 text-xs text-[#5C5852] dark:text-[#A39E93] overflow-x-auto">
            <BookOpen className="w-4 h-4 text-[#D59F0F] shrink-0" />
            <span className="font-semibold text-[#231F20] dark:text-[#FFFFFF] whitespace-nowrap">
              Sample Note View
            </span>
            <span aria-hidden="true">·</span>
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
                      } else if (item.id === 'note-obstetric-cat1' && onOpenAnaesthesiology) {
                        onOpenAnaesthesiology();
                      } else {
                        onSelectNote(item.id);
                      }
                    }}
                    className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                        : 'text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF]'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close sample note reader"
            className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Under Construction Body */}
        <div className="overflow-y-auto px-6 sm:px-12 py-12 sm:py-16">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-14 px-6 flex flex-col items-center justify-center text-center">
            <div className="w-16 h-16 rounded-full border border-[#D59F0F]/45 bg-[#FFFFFF] dark:bg-[#231F20] shadow-[0_0_24px_rgba(213,159,15,0.14)] flex items-center justify-center mb-5">
              <Construction className="w-7 h-7 text-[#D59F0F]" strokeWidth={1.6} />
            </div>
            <h2
              id="note-reader-title"
              className="font-serif text-2xl sm:text-3xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mb-2"
            >
              Under construction
            </h2>
            <p className="text-sm text-[#5C5852] dark:text-[#A39E93] max-w-md leading-relaxed">
              Notes for {activeTab.label} are currently being prepared for Master of Medicine trainees.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
