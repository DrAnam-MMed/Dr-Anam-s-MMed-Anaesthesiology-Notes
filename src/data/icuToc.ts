export interface IcuSectionTocItem {
  id: string;
  title: string;
}

export const ICU_SECTION_TOC: Record<string, IcuSectionTocItem[]> = {
  'icu-ards': [
    { id: 'ards-sec-1', title: '1. Definitions' },
    { id: 'ards-sec-2', title: '2. Differential Diagnosis & Aetiology' },
    { id: 'ards-sec-3', title: '3. Assessment' },
    { id: 'ards-sec-4', title: '4. Severity & Prognosis' },
    { id: 'ards-sec-5', title: '5. Management' },
    { id: 'ards-sec-pitfalls', title: '6. Master Exam Pitfalls & Tips' },
    { id: 'ards-sec-pyq', title: 'Past Years Questions' },
  ],
};
