import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import {
  buildHighlightRegex,
  SearchResultItem,
  searchStudyContent,
} from '../utils/searchEngine';

interface SearchCommandModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectNote: (noteId: string) => void;
  onSelectQuestion: (questionId: string) => void;
  onSelectPharmacology: (subsectionId: string, sectionId?: string) => void;
  onSelectEquipments: (subsectionId: string, sectionId?: string) => void;
  onSelectAnaesthesiology: (subsectionId: string, sectionId?: string) => void;
  onSelectIcu: (subsectionId: string, sectionId?: string) => void;
  onSelectPain: (subsectionId: string, sectionId?: string) => void;
}

function HighlightedText({
  text,
  regex,
}: {
  text: string;
  regex: RegExp | null;
}) {
  if (!regex || !text) return <>{text}</>;
  const parts = text.split(regex);
  if (parts.length === 1) return <>{text}</>;

  return (
    <>
      {parts.map((part, idx) =>
        idx % 2 === 1 ? (
          <mark
            key={idx}
            className="bg-[#D59F0F]/25 text-[#231F20] dark:text-[#FFFFFF] font-semibold rounded px-0.5"
          >
            {part}
          </mark>
        ) : (
          <React.Fragment key={idx}>{part}</React.Fragment>
        )
      )}
    </>
  );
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
  onSelectPain,
}: SearchCommandModalProps) {
  const [query, setQuery] = useState('');
  const [selectedIndex, setSelectedIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  const { results, totalCount } = useMemo(() => searchStudyContent(query), [query]);
  const highlightRegex = useMemo(() => buildHighlightRegex(query), [query]);
  const hasQuery = query.trim().length > 0;

  useEffect(() => {
    setSelectedIndex(0);
  }, [query]);

  useEffect(() => {
    if (!isOpen) return;
    setQuery('');
    setSelectedIndex(0);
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

  if (!isOpen) return null;

  const handleSelect = (item: SearchResultItem) => {
    onClose();
    if (item.targetPharmacologyId) {
      onSelectPharmacology(item.targetPharmacologyId, item.targetSectionId);
    } else if (item.targetEquipmentsId) {
      onSelectEquipments(item.targetEquipmentsId, item.targetSectionId);
    } else if (item.targetAnaesthesiologyId) {
      onSelectAnaesthesiology(item.targetAnaesthesiologyId, item.targetSectionId);
    } else if (item.targetIcuId) {
      onSelectIcu(item.targetIcuId, item.targetSectionId);
    } else if (item.targetPainId) {
      onSelectPain(item.targetPainId, item.targetSectionId);
    } else if (item.targetQuestionId) {
      onSelectQuestion(item.targetQuestionId);
    } else if (item.targetNoteId) {
      onSelectNote(item.targetNoteId);
    }
  };

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (results.length === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      const next = (selectedIndex + 1) % results.length;
      setSelectedIndex(next);
      listRef.current?.children[next]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      const prev = (selectedIndex - 1 + results.length) % results.length;
      setSelectedIndex(prev);
      listRef.current?.children[prev]?.scrollIntoView({ block: 'nearest' });
    } else if (e.key === 'Enter') {
      e.preventDefault();
      const chosen = results[selectedIndex] ?? results[0];
      if (chosen) handleSelect(chosen);
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-10 sm:pt-20 px-2 sm:px-4 bg-[#0D0804]/90"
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
            onKeyDown={handleInputKeyDown}
            placeholder="Search any keyword, drug, formula, cancer pain, or exam topic..."
            className="w-full bg-transparent text-base text-[#231F20] dark:text-[#FFFFFF] placeholder:text-[#5C5852] dark:placeholder:text-[#A39E93] focus:outline-none"
          />
          {hasQuery && (
            <button
              type="button"
              onClick={() => {
                setQuery('');
                inputRef.current?.focus();
              }}
              className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93] hover:text-[#D59F0F] px-2 py-1 rounded border border-[#D59F0F]/25 transition-colors cursor-pointer shrink-0"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search modal"
            className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Status Bar */}
        <div className="px-5 py-2 border-b border-[#D59F0F]/15 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 flex items-center justify-between gap-3 text-[11px] text-[#5C5852] dark:text-[#A39E93]">
          <span>
            {hasQuery
              ? totalCount > results.length
                ? `Showing top ${results.length} of ${totalCount} matching sections`
                : `${totalCount} matching ${totalCount === 1 ? 'result' : 'results'} across all notes`
              : `Quick Jump · ${totalCount} topics, notes & exam questions`}
          </span>
          <span className="hidden sm:inline font-mono">↑↓ Navigate · ↵ Open</span>
        </div>

        {/* Results List */}
        <div
          ref={listRef}
          className="max-h-[65dvh] sm:max-h-[60vh] overflow-y-auto overscroll-contain divide-y divide-[#D59F0F]/15"
        >
          {results.length === 0 ? (
            <div className="p-8 text-center text-sm text-[#5C5852] dark:text-[#A39E93]">
              No matching notes, drugs, or past questions for &ldquo;{query}&rdquo;.
            </div>
          ) : (
            results.map((item, idx) => {
              const isSelected = idx === selectedIndex;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item)}
                  onMouseEnter={() => setSelectedIndex(idx)}
                  className={`w-full text-left px-5 py-3.5 flex items-center justify-between gap-4 transition-colors cursor-pointer group ${
                    isSelected
                      ? 'bg-[#F8F7F4] dark:bg-[#231F20]/80'
                      : 'hover:bg-[#F8F7F4] dark:hover:bg-[#231F20]/60'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93] mb-1">
                      <span className="font-semibold text-[#D59F0F] shrink-0">{item.type}</span>
                      <span aria-hidden="true">·</span>
                      <span className="truncate">{item.category}</span>
                    </div>
                    <p className="font-serif text-base font-medium text-[#231F20] dark:text-[#FFFFFF] truncate">
                      <HighlightedText text={item.title} regex={highlightRegex} />
                    </p>
                    <p className="text-xs text-[#5C5852] dark:text-[#A39E93] line-clamp-2 mt-0.5 leading-relaxed">
                      <HighlightedText
                        text={hasQuery && item.snippet ? item.snippet : item.subtitle}
                        regex={highlightRegex}
                      />
                    </p>
                  </div>

                  <ArrowRight
                    className={`w-4 h-4 text-[#D59F0F] transition-all shrink-0 ${
                      isSelected
                        ? 'opacity-100 translate-x-0.5'
                        : 'opacity-50 group-hover:opacity-100 group-hover:translate-x-0.5'
                    }`}
                  />
                </button>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}
