import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { SEARCHABLE_INDEX, SearchableItem } from '../data/curriculum';

interface SearchCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNote: (noteId: string) => void;
  onSelectQuestion: (questionId: string) => void;
  onSelectPharmacology: (subsectionId: string) => void;
  onSelectEquipments: (subsectionId: string) => void;
  onSelectAnaesthesiology: (subsectionId: string) => void;
  onSelectIcu: (subsectionId: string) => void;
}

export function SearchCommandModal({
  isOpen,
  onClose,
  onSelectNote,
  onSelectQuestion,
  onSelectPharmacology,
  onSelectEquipments,
  onSelectAnaesthesiology,
  onSelectIcu,
}: SearchCommandModalProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement | null>(null);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    const timer = window.setTimeout(() => {
      inputRef.current?.focus();
    }, 40);
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKey);
    document.body.style.overflow = 'hidden';
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', handleKey);
      document.body.style.overflow = '';
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return SEARCHABLE_INDEX;
    return SEARCHABLE_INDEX.filter(
      (item) =>
        item.title.toLowerCase().includes(q) ||
        item.subtitle.toLowerCase().includes(q) ||
        item.category.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q)
    );
  }, [query]);

  if (!isOpen) return null;

  const handleSelect = (item: SearchableItem) => {
    onClose();
    if (item.targetPharmacologyId) {
      onSelectPharmacology(item.targetPharmacologyId);
    } else if (item.targetEquipmentsId) {
      onSelectEquipments(item.targetEquipmentsId);
    } else if (item.targetAnaesthesiologyId) {
      onSelectAnaesthesiology(item.targetAnaesthesiologyId);
    } else if (item.targetIcuId) {
      onSelectIcu(item.targetIcuId);
    } else if (item.targetQuestionId) {
      onSelectQuestion(item.targetQuestionId);
    } else if (item.targetNoteId) {
      onSelectNote(item.targetNoteId);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-24 px-2 sm:px-4 bg-[#0D0804]/90"
      role="dialog"
      aria-modal="true"
      aria-label="Search study notes, drugs, and past years questions"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Search Input Header */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310]">
          <Search className="w-4 h-4 text-[#D59F0F] shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search study notes, Propofol, Bohr effect, or past exam questions..."
            className="w-full bg-transparent text-base text-[#231F20] dark:text-[#FFFFFF] placeholder:text-[#5C5852] dark:placeholder:text-[#A39E93] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Results List */}
        <div className="max-h-[65dvh] sm:max-h-[60vh] overflow-y-auto overscroll-contain divide-y divide-[#D59F0F]/15">
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5C5852] dark:text-[#A39E93]">
              No matching notes, drugs, or past questions for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleSelect(item)}
                className="w-full text-left px-5 py-4 flex items-center justify-between gap-4 hover:bg-[#F8F7F4] dark:hover:bg-[#231F20]/70 transition-colors cursor-pointer group"
              >
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93] mb-1">
                    <span className="font-semibold text-[#D59F0F]">{item.type}</span>
                    <span aria-hidden="true">·</span>
                    <span className="truncate">{item.category}</span>
                  </div>
                  <p className="font-serif text-base font-medium text-[#231F20] dark:text-[#FFFFFF] truncate">
                    {item.title}
                  </p>
                  <p className="text-xs text-[#5C5852] dark:text-[#A39E93] truncate mt-0.5">
                    {item.subtitle}
                  </p>
                </div>

                <ArrowRight className="w-4 h-4 text-[#D59F0F] opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 transition-all shrink-0" />
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
