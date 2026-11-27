import React from 'react';
import { Construction } from 'lucide-react';

interface PastYearsArchiveProps {
  highlightedQuestionId?: string | null;
}

export function PastYearsArchive(_props: PastYearsArchiveProps) {
  return (
    <section
      id="past-years"
      className="py-16 sm:py-20 px-6 sm:px-12 max-w-4xl mx-auto"
    >
      <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-14 px-6 flex flex-col items-center justify-center text-center">
        <div className="w-16 h-16 rounded-full border border-[#D59F0F]/45 bg-[#FFFFFF] dark:bg-[#231F20] shadow-[0_0_24px_rgba(213,159,15,0.14)] flex items-center justify-center mb-5">
          <Construction className="w-7 h-7 text-[#D59F0F]" strokeWidth={1.6} />
        </div>
        <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mb-2">
          Under construction
        </h2>
        <p className="text-sm text-[#5C5852] dark:text-[#A39E93] max-w-md leading-relaxed">
          Past Years Questions Archive is currently being prepared for Master of Medicine trainees.
        </p>
      </div>
    </section>
  );
}
