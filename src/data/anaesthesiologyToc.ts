export interface AnaesthesiologySectionTocItem {
  id: string;
  title: string;
}

export const ANAESTHESIOLOGY_SECTION_TOC: Record<string, AnaesthesiologySectionTocItem[]> = {
  'anaes-diabetes-mellitus': [
    { id: 'dm-sec-1', title: '1. Issues' },
    { id: 'dm-sec-2', title: '2. Preoperative Assessment' },
    { id: 'dm-sec-3', title: '3. Perioperative Management Strategy' },
    { id: 'dm-sec-pitfalls', title: '4. Master Exam Pitfalls & Tips' },
    { id: 'dm-sec-pyq', title: 'Past Years Questions' },
  ],
};
