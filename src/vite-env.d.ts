/// <reference types="vite/client" />

declare module 'virtual:study-search-index' {
  export interface VirtualContentSectionDoc {
    id: string;
    module: 'Pharmacology' | 'Equipments' | 'Anaesthesiology' | 'ICU' | 'Pain';
    subsectionId: string;
    subsectionNumber: string;
    subsectionTitle: string;
    sectionId?: string;
    sectionTitle: string;
    headings: string;
    text: string;
  }

  export const FULL_CONTENT_SECTIONS: VirtualContentSectionDoc[];
}

declare module 'virtual:pyq-archive-registry' {
  import type { ReactNode } from 'react';

  export interface RawArchivePyqItem {
    id: string;
    title: string;
    marksAllocated?: ReactNode;
    questionNumber?: string;
    questionLabel?: string;
    questionContent: ReactNode;
    performance?: ReactNode;
    candidatePerformance?: ReactNode;
    passingRate?: ReactNode;
    reportContent?: ReactNode;
    feedbackContent?: ReactNode;
  }

  export interface PyqArchiveSource {
    section: 'Pharmacology' | 'Equipments' | 'Anaesthesiology' | 'ICU' | 'Pain';
    subsectionId: string;
    subsectionNumber: string;
    subsectionTitle: string;
    pyqSectionId: string | null;
    items: RawArchivePyqItem[];
    searchableTexts: Record<string, string>;
  }

  export const PYQ_ARCHIVE_SOURCES: PyqArchiveSource[];
}
