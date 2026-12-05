export interface PainSectionTocItem {
  id: string;
  title: string;
}

export const PAIN_SECTION_TOC: Record<string, PainSectionTocItem[]> = {
  'pain-cancer-pain': [
    { id: 'cp-sec-1', title: '1. Epidemiology, Principles & Approach' },
    { id: 'cp-sec-2', title: '2. Diagnosis & Assessment' },
    { id: 'cp-sec-3', title: '3. Pharmacological Treatment' },
    { id: 'cp-sec-4', title: '4. Opioid Prescribing & Switching' },
    { id: 'cp-sec-5', title: '5. Adverse Effects, Impairment & Adjuvants' },
    { id: 'cp-sec-6', title: '6. Non-Pharmacological & Interventional' },
    { id: 'cp-sec-7', title: '7. Education: Barriers & Strategies' },
  ],
  'pain-low-back-pain': [
    { id: 'lbp-sec-1', title: '1. Definitions & Classification' },
    { id: 'lbp-sec-2', title: '2. Pathological & Non-Vertebral Causes' },
    { id: 'lbp-sec-3', title: '3. Clinical Evaluation: History & Exam' },
    { id: 'lbp-sec-4', title: '4. Red Flags & Yellow Flags' },
    { id: 'lbp-sec-5', title: '5. Algorithm, Acute & Chronic Care' },
    { id: 'lbp-sec-6', title: '6. Pharmacotherapy, Rehab & Interventions' },
  ],
  'pain-chronic-post-surgical-pain': [
    { id: 'cpsp-sec-1', title: '1. Definition & Epidemiology' },
    { id: 'cpsp-sec-2', title: '2. Risk Factors & Evidence Overview' },
    { id: 'cpsp-sec-3', title: '3. Pathophysiological Processes' },
    { id: 'cpsp-sec-4', title: '4. Multimodal Preventive Approaches & TPS' },
  ],
  'pain-fibromyalgia': [
    { id: 'fm-sec-1', title: '1. Epidemiology & Pathophysiology' },
    { id: 'fm-sec-2', title: '2. Clinical Features' },
    { id: 'fm-sec-3', title: '3. 2010 ACR Criteria & Investigations' },
    { id: 'fm-sec-4', title: '4. Management' },
  ],
};
