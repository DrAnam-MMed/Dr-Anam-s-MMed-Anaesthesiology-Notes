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
    { id: 'bp-sec-1', title: '1. Non-Invasive Continuous BP' },
    { id: 'bp-sec-2', title: '2. Non-Invasive Discontinuous BP' },
    { id: 'bp-sec-3', title: '3. Invasive BP' },
    { id: 'bp-sec-pyq', title: 'Past Years Questions' },
  ],
  'equip-cardiac-output': [
    { id: 'co-sec-1', title: '1. Non-Invasive' },
    { id: 'co-sec-2', title: '2. Invasive' },
    { id: 'co-sec-3', title: '3. Fick’s Principle' },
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
    { id: 'doa-sec-1', title: '1. Clinical Monitors' },
    { id: 'doa-sec-2', title: '2. EEG-Based Monitors' },
    { id: 'doa-sec-3', title: '3. Pharmacologic Indicator' },
  ],
  'equip-temperature': [
    { id: 'temp-sec-1', title: '1. Electrical Thermometers' },
    { id: 'temp-sec-2', title: '2. Non-Electrical Thermometers' },
    { id: 'temp-sec-pyq', title: 'Past Years Questions' },
  ],
};
