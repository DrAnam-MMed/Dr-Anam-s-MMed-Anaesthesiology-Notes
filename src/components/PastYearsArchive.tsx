import React from 'react';
import { Construction } from 'lucide-react';

interface PastYearsArchiveProps {
  highlightedQuestionId?: string | null;
}

export function PastYearsArchive(_props: PastYearsArchiveProps) {
  return (
    <section id="past-years" className="max-w-4xl mx-auto space-y-8">
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Examination Archive
          </span>
          <span aria-hidden="true">·</span>
          <span>Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Past Years Questions
        </h3>
        <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#A39E93]">
          Centralized Conjoint Part I &amp; II Past Years Questions Archive
        </p>
      </header>

      <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-12 px-6 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full border border-[#D59F0F]/45 bg-[#FFFFFF] dark:bg-[#231F20] shadow-[0_0_24px_rgba(213,159,15,0.14)] flex items-center justify-center mb-5">
          <Construction className="w-7 h-7 text-[#D59F0F]" strokeWidth={1.6} />
        </div>
        <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mb-2">
          Under construction
        </h4>
        <p className="text-sm text-[#5C5852] dark:text-[#A39E93] max-w-md leading-relaxed">
          Past Years Questions Archive is currently being prepared for Master of Medicine trainees.
        </p>
      </div>
    </section>
  );
}
