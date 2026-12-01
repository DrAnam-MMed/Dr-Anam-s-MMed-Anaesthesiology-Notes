export interface EquipmentsSectionTocItem {
  id: string;
  title: string;
}

export const EQUIPMENTS_SECTION_TOC: Record<string, EquipmentsSectionTocItem[]> = {
  'equip-respiratory-gas-oxygenation': [
    { id: 'rgo-sec-1', title: '1. Pulse Oximetry' },
    { id: 'rgo-sec-2', title: '2. Capnography' },
    { id: 'rgo-sec-pyq', title: 'Past Years Questions' },
  ],
  'equip-blood-pressure': [
    { id: 'bp-sec-1', title: 'A. Non-Invasive Continuous BP' },
    { id: 'bp-sec-2', title: 'B. Non-Invasive Discontinuous BP' },
    { id: 'bp-sec-3', title: 'C. Invasive BP' },
    { id: 'bp-sec-pyq', title: 'Past Years Questions' },
  ],
  'equip-cardiac-output': [
    { id: 'co-sec-1', title: 'A. Non-Invasive' },
    { id: 'co-sec-2', title: 'B. Invasive' },
    { id: 'co-sec-3', title: 'C. Fick’s Principle' },
    { id: 'co-sec-pyq', title: 'Past Years Questions' },
  ],
  'equip-ecg': [
    { id: 'ecg-sec-1', title: '1. Principle & Components' },
    { id: 'ecg-sec-2', title: '2. Clinical Applications' },
    { id: 'ecg-sec-3', title: '3. Limitations & Filtering' },
  ],
  'equip-neuromuscular-monitoring': [
    { id: 'nmm-sec-1', title: '1. Principle & Components' },
    { id: 'nmm-sec-2', title: '2. Modality Subclassifications' },
    { id: 'nmm-sec-3', title: '3. Clinical Benefits & Limitations' },
  ],
  'equip-depth-of-anesthesia': [
    { id: 'doa-sec-1', title: 'A. Clinical Monitors' },
    { id: 'doa-sec-2', title: 'B. EEG-Based Monitors' },
    { id: 'doa-sec-3', title: 'C. Pharmacologic Indicator (MAC)' },
  ],
  'equip-temperature': [
    { id: 'temp-sec-1', title: 'A. Electrical Thermometers' },
    { id: 'temp-sec-2', title: 'B. Non-Electrical Thermometers' },
    { id: 'temp-sec-pyq', title: 'Past Years Questions' },
  ],
};
