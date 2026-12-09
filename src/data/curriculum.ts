export type ModuleId = 'pharmacology' | 'physiology' | 'equipments' | 'final' | 'past-years';

export interface DrugProfile {
  id: string;
  name: string;
  classLabel: string;
  mechanism: string;
  inductionDose: string;
  onset: string;
  clearance: string;
  contextSensitiveHalfTime: string;
  keyPearl: string;
  metrics: {
    label: string;
    value: string;
  }[];
}

export interface NoteTable {
  caption: string;
  headers: string[];
  rows: string[][];
}

export interface SampleNote {
  id: string;
  moduleId: Exclude<ModuleId, 'past-years'>;
  moduleTitle: string;
  chapterNumber: string;
  title: string;
  subtitle: string;
  readTime: string;
  examRelevance: string;
  leadParagraph: string;
  keyEquations?: {
    name: string;
    formula: string;
    interpretation: string;
  }[];
  sections: {
    heading: string;
    body: string[];
    bulletPoints?: string[];
  }[];
  table?: NoteTable;
  clinicalPearl: {
    title: string;
    content: string;
  };
}

export interface CurriculumModule {
  id: ModuleId;
  number: string;
  title: string;
  kicker: string;
  topicCount: string;
  description: string;
  subtopics: string[];
  featuredNoteId?: string;
}

export interface PastYearQuestion {
  id: string;
  year: number;
  part: 'Part I' | 'Part II (Final)';
  subject: 'Pharmacology' | 'Physiology' | 'Equipments' | 'Final';
  format: 'Essay' | 'Viva' | 'MCQ';
  marks: string;
  question: string;
  clinicalContext: string;
  modelAnswer: {
    summary: string;
    structuredPoints: {
      heading: string;
      details: string[];
    }[];
    table?: NoteTable;
  };
  examinerTip: string;
}

export const CURRICULUM_MODULES: CurriculumModule[] = [
  {
    id: 'pharmacology',
    number: '01',
    title: 'Pharmacology',
    kicker: 'Part I & II Core',
    topicCount: '42 High-Yield Topics',
    description:
      'Compartmental pharmacokinetics, target-controlled infusion models, volatile MAC determinants, neuromuscular blockade, and vasoactive receptor pharmacology.',
    subtopics: [
      'Pharmacokinetics & 3-Compartment TCI Models',
      'IV Induction Agents (Propofol, Etomidate, Ketamine)',
      'Inhalational Anaesthetics & Meyer-Overton',
      'Opioids, Remifentanil & Context-Sensitive Half-Time',
      'Neuromuscular Blockers & Sugammadex Reversal',
      'Local Anaesthetics, Toxicity & LAST Protocol',
    ],
    featuredNoteId: 'note-propofol-tci',
  },
  {
    id: 'physiology',
    number: '02',
    title: 'Physiology',
    kicker: 'Applied Organ Systems',
    topicCount: '38 High-Yield Topics',
    description:
      'Quantitative respiratory mechanics, West zones, myocardial oxygen supply-demand balance, cerebral autoregulation, Stewart acid-base, and maternal-foetal adaptations.',
    subtopics: [
      'Oxygen Cascade & Bohr / Haldane Shifts',
      'V/Q Matching, Shunt & Alveolar Gas Equation',
      'Cardiac Cycle, Pressure-Volume Loops & Preload',
      'Cerebral Blood Flow, ICP & Monro-Kellie Doctrine',
      'Renal Autoregulation & Hepatic Drug Clearance',
      'Maternal & Paediatric Physiological Transitions',
    ],
    featuredNoteId: 'note-respiratory-bohr',
  },
  {
    id: 'equipments',
    number: '03',
    title: 'Equipments',
    kicker: 'Physics & Safety',
    topicCount: '29 High-Yield Topics',
    description:
      'Gas supply pin-index & NIST safety, TEC vaporisers, Mapleson breathing systems, circle absorbers, airway optics, and clinical monitoring waveforms.',
    subtopics: [
      'Medical Gas Supply, Cylinders & Flowmeters',
      'Plenum Vaporisers & Temperature Compensation',
      'Mapleson A–F & Circle Soda Lime Chemistry',
      'Direct vs Video Laryngoscopy & Supraglottic Airways',
      'Capnography, Pulse Oximetry & Beer-Lambert Law',
      'Invasive Arterial Transducers, Damping & Resonance',
    ],
    featuredNoteId: 'note-capnography-physics',
  },
  {
    id: 'final',
    number: '04',
    title: 'Final',
    kicker: 'Exam Prep · Clinical Mastery',
    topicCount: '34 Case Frameworks',
    description:
      'Part II Master of Medicine clinical long cases, structured 10-minute Viva Voce frameworks, OSCE checklists, and high-stakes subspecialty perioperative pathways.',
    subtopics: [
      'Obstetric Emergencies & Failed Intubation Drill',
      'Neuroanaesthesia: Raised ICP & Sitting Craniotomy',
      'Cardiac & Thoracic One-Lung Ventilation Strategy',
      'Paediatric Airway, Fluid Resuscitation & Pyloric Stenosis',
      'ICU Sepsis, ARDS Lung-Protective Ventilation',
      'Major Trauma, Massive Transfusion & ROTEM',
    ],
    featuredNoteId: 'note-obstetric-cat1',
  },
  {
    id: 'past-years',
    number: '05',
    title: 'Past Years Questions',
    kicker: 'Exam Archive · 2019–2025',
    topicCount: '180+ Annotated Papers',
    description:
      'Searchable bank of Master of Medicine Anaesthesiology essays, structured Viva stems, and single-best-answer MCQs paired with model marking schemes and examiner commentary.',
    subtopics: [
      'Part I Pharmacology & Physiology Written Essays',
      'Part I Physics & Equipment Structured Vivas',
      'Part II Clinical Long Case Defences',
      'Subspecialty Emergency & ICU Viva Scenarios',
    ],
  },
];

export const DRUG_PROFILES: DrugProfile[] = [
  {
    id: 'propofol',
    name: 'Propofol',
    classLabel: '2,6-Diisopropylphenol · IV Induction',
    mechanism: 'Potentiates GABA-A receptor Cl⁻ conductance; inhibits NMDA glutamate receptors.',
    inductionDose: '1.5–2.5 mg/kg IV',
    onset: '30–40 s (one arm-brain)',
    clearance: '20–30 mL/kg/min (exceeds hepatic blood flow)',
    contextSensitiveHalfTime: '40 min after 8 h infusion',
    keyPearl:
      'Extrahepatic clearance in lungs and kidneys explains why clearance (2 L/min) surpasses liver blood flow (1.5 L/min).',
    metrics: [
      { label: 'pKa', value: '11.0' },
      { label: 'Protein Binding', value: '98%' },
      { label: 'V_d (Steady State)', value: '2–10 L/kg' },
      { label: 'Marsh / Schnider', value: 'Ce 3–6 µg/mL' },
    ],
  },
  {
    id: 'sevoflurane',
    name: 'Sevoflurane',
    classLabel: 'Fluorinated Methyl Isopropyl Ether',
    mechanism: 'Enhances GABA-A & glycine inhibitory tone; attenuates nicotinic ACh and 5-HT₃ currents.',
    inductionDose: 'MAC 2.0% (O₂) / 0.66% (with 70% N₂O)',
    onset: 'Rapid (Blood:Gas 0.69)',
    clearance: '2–5% hepatic CYP2E1; >95% pulmonary exhalation',
    contextSensitiveHalfTime: 'Minimal accumulation; rapid alveolar washout',
    keyPearl:
      'Non-pungent airway profile makes it the gold standard for paediatric and difficult-airway inhalational induction.',
    metrics: [
      { label: 'Blood:Gas Partition', value: '0.69' },
      { label: 'Oil:Gas Partition', value: '47' },
      { label: 'SVP at 20°C', value: '21.3 kPa' },
      { label: 'Boiling Point', value: '58.6 °C' },
    ],
  },
  {
    id: 'rocuronium',
    name: 'Rocuronium',
    classLabel: 'Aminosteroid Non-Depolarising NMBA',
    mechanism: 'Competitive antagonist at post-junctional α-subunits of nicotinic ACh receptors.',
    inductionDose: '0.6 mg/kg (intubating) · 1.2 mg/kg (RSI)',
    onset: '60 s at 1.2 mg/kg',
    clearance: 'Predominantly biliary excretion unchanged; ~30% renal',
    contextSensitiveHalfTime: 't₁/₂β 60–90 min (prolonged in hepatic cirrhosis)',
    keyPearl:
      'Direct encapsulation by Sugammadex (16 mg/kg for immediate RSI rescue) forms a 1:1 water-soluble chelate.',
    metrics: [
      { label: 'ED₉₅', value: '0.3 mg/kg' },
      { label: 'Duration (0.6 mg/kg)', value: '30–40 min' },
      { label: 'Sugammadex (TOF 2)', value: '2 mg/kg' },
      { label: 'Sugammadex (PTC 1–2)', value: '4 mg/kg' },
    ],
  },
  {
    id: 'remifentanil',
    name: 'Remifentanil',
    classLabel: 'Phenylpiperidine · Ultra-Short µ-Opioid',
    mechanism: 'Pure µ-opioid receptor agonist coupling via Gi protein to close Ca²⁺ and open K⁺ channels.',
    inductionDose: '0.5–1.0 µg/kg bolus; 0.05–0.5 µg/kg/min',
    onset: '60–90 s (t₁/₂ke0 ~1.1 min)',
    clearance: '40–60 mL/kg/min via non-specific plasma & tissue esterases',
    contextSensitiveHalfTime: '3–4 min (context-insensitive)',
    keyPearl:
      'Unaffected by pseudocholinesterase deficiency, renal failure, or hepatic failure—only pH and severe hypothermia alter esterase hydrolysis.',
    metrics: [
      { label: 'pKa', value: '7.07 (68% unionised)' },
      { label: 'Minto TCI Target', value: '2–8 ng/mL' },
      { label: 'V_d', value: '0.3–0.4 L/kg' },
      { label: 't₁/₂ke0', value: '1.1 min' },
    ],
  },
];

export const SAMPLE_NOTES: SampleNote[] = [
  {
    id: 'note-propofol-tci',
    moduleId: 'pharmacology',
    moduleTitle: 'Pharmacology',
    chapterNumber: 'Chapter 1.2',
    title: 'Propofol Pharmacokinetics & Target-Controlled Infusion',
    subtitle: 'Three-compartment mammillary kinetics, Marsh vs Schnider models, and clinical titration',
    readTime: '6 min study',
    examRelevance: 'MMed Part I & II High-Yield',
    leadParagraph:
      'Propofol remains the cornerstone of modern intravenous induction and total intravenous anaesthesia (TIVA). Understanding its rapid redistribution, extrahepatic clearance, and effect-site equilibration rate constant (ke0) is tested repeatedly in both Part I pharmacokinetics essays and Part II TIVA vivas.',
    keyEquations: [
      {
        name: 'Effect-Site Equilibration',
        formula: 't₁/₂ke0 = ln(2) / ke0  ≈ 0.693 / ke0',
        interpretation:
          'Determines hysteresis between plasma concentration (Cp) and brain effect-site concentration (Ce). Higher ke0 yields faster clinical onset.',
      },
      {
        name: 'Maintenance Infusion Rate',
        formula: 'Infusion Rate = Cp(target) × Clearance (Cl)',
        interpretation:
          'At steady state, elimination matches infusion rate; initial bolus fills V₁ and drives redistribution into V₂ and V₃.',
      },
    ],
    sections: [
      {
        heading: 'Three-Compartment Mammillary Distribution',
        body: [
          'Following an intravenous bolus, plasma concentration declines tri-exponentially: rapid distribution from the central compartment (V₁) into well-perfused vessel-rich tissues (V₂: brain, myocardium, viscera), followed by slower redistribution into poorly perfused fat and muscle (V₃), and terminal metabolic elimination.',
          'Because V₃ acts as a vast lipophilic reservoir during prolonged infusions, recovery depends on the context-sensitive half-time (CSHT)—the time required for plasma concentration to fall by 50% after discontinuing an infusion of defined duration.',
        ],
        bulletPoints: [
          'Central compartment (V₁) determines initial peak plasma concentration after a bolus.',
          'Rapid redistribution (t₁/₂α ~2–4 min) terminates single-bolus awakening long before hepatic metabolism occurs.',
          'Hepatic glucuronidation (UGT1A9) and CYP2B6 hydroxylation account for ~60% of clearance; renal and pulmonary uptake contribute ~40%.',
        ],
      },
      {
        heading: 'Marsh vs Schnider vs Eleveld TCI Models',
        body: [
          'Target-Controlled Infusion pumps solve differential equations in real time to maintain a chosen plasma (Cp) or effect-site (Ce) concentration. Choosing the right pharmacokinetic model prevents under-dosing or profound haemodynamic collapse in elderly or obese patients.',
        ],
      },
    ],
    table: {
      caption: 'Table 1. Comparison of Propofol TCI Pharmacokinetic Models',
      headers: ['Parameter', 'Marsh (Modified)', 'Schnider', 'Eleveld (All-Ages)'],
      rows: [
        ['Covariates', 'Total body weight only', 'Age, weight, height, sex (LBM)', 'Age, weight, height, sex, opioids'],
        ['V₁ Volume', '0.228 L/kg (weight-scaled)', 'Fixed 4.27 L', 'Allometric scaling (0.75 power)'],
        ['ke0 (min⁻¹)', '0.26 (orig) / 1.21 (mod)', '0.456', 'Age-adjusted (~0.146–0.3)'],
        ['TTPE (Peak Effect)', '1.6 min (modified)', '1.69 min', '1.5–2.2 min'],
        ['Primary Pitfall', 'Overdoses obese patients', 'Under-estimates V₁ in obese if LBM formula fails', 'Requires correct opioid co-administration flag'],
      ],
    },
    clinicalPearl: {
      title: "Dr. Anam's Clinical Pearl — Propofol Infusion Syndrome (PRIS)",
      content:
        'Suspect PRIS when infusions exceed 4 mg/kg/h for >48 hours, especially with concurrent catecholamines or steroids. Look for unexplained high-anion-gap lactic acidosis, rhabdomyolysis, lipaemic plasma, hepatomegaly, and Brugada-like coved ST elevations leading to refractory bradycardia.',
    },
  },
  {
    id: 'note-respiratory-bohr',
    moduleId: 'physiology',
    moduleTitle: 'Physiology',
    chapterNumber: 'Chapter 2.1',
    title: 'Oxygen-Haemoglobin Dissociation Curve & The Bohr Effect',
    subtitle: 'Allosteric cooperativity, P₅₀ modulation, and perioperative oxygen delivery',
    readTime: '5 min study',
    examRelevance: 'MMed Part I Physiology Core',
    leadParagraph:
      'The sigmoidal shape of the oxygen-haemoglobin dissociation curve (ODC) reflects positive allosteric cooperativity across four haem subunits: binding of the first O₂ molecule induces a conformational transition from the tense (T) deoxy state to the relaxed (R) oxy state, increasing affinity 300-fold.',
    keyEquations: [
      {
        name: 'Oxygen Delivery (DO₂)',
        formula: 'DO₂ = CO × [ (1.34 × Hb × SaO₂) + (0.003 × PaO₂) ]',
        interpretation:
          'Normal resting DO₂ is ~1000 mL/min (with VO₂ ~250 mL/min, giving an extraction ratio of 25%). Dissolved O₂ contributes negligibly at atmospheric pressure.',
      },
      {
        name: 'Alveolar Gas Equation',
        formula: 'PAO₂ = FiO₂(Patm − PH₂O) − (PaCO₂ / R)',
        interpretation:
          'At sea level (FiO₂ 0.21, Patm 101.3 kPa, PH₂O 6.3 kPa, PaCO₂ 5.3 kPa, R 0.8), PAO₂ ≈ 13.3 kPa (100 mmHg).',
      },
    ],
    sections: [
      {
        heading: 'Physiological Significance of the Steep vs Flat Segments',
        body: [
          'The upper plateau (PaO₂ 60–100 mmHg / 8–13.3 kPa) provides a safety margin in the lungs: moderate drops in alveolar PO₂ minimally reduce arterial saturation (SaO₂ remains >90%).',
          'Conversely, the steep segment (PaO₂ 20–50 mmHg) facilitates rapid unloading of oxygen across metabolically active peripheral capillaries where tissue PO₂ falls.',
        ],
        bulletPoints: [
          'Right shift (↑ P₅₀ > 26.6 mmHg): ↑ H⁺ (acidosis), ↑ PaCO₂ (Bohr effect), ↑ temperature, ↑ 2,3-DPG — favours tissue O₂ unloading.',
          'Left shift (↓ P₅₀ < 26.6 mmHg): Alkalosis, hypothermia, ↓ 2,3-DPG (stored blood), HbF, COHb, MetHb — impairs tissue unloading.',
          'Double Bohr Effect in the placenta: maternal CO₂ uptake shifts maternal ODC right while foetal CO₂ loss shifts foetal HbF curve left, amplifying transplacental O₂ transfer.',
        ],
      },
    ],
    table: {
      caption: 'Table 2. Determinants of Oxygen-Haemoglobin Affinity (P₅₀ = 26.6 mmHg / 3.5 kPa)',
      headers: ['Factor', 'Right Shift (↑ Unloading)', 'Left Shift (↑ Affinity)', 'Perioperative Relevance'],
      rows: [
        ['pH / [H⁺]', 'Acidaemia (↓ pH)', 'Alkalaemia (↑ pH)', 'Hyperventilation impairs cerebral O₂ unloading'],
        ['PaCO₂', 'Hypercapnia', 'Hypocapnia', 'Metabolically active muscle releases CO₂ & H⁺'],
        ['Temperature', 'Hyperthermia (>37°C)', 'Hypothermia (<37°C)', 'Malignant hyperthermia vs CPB cooling'],
        ['2,3-DPG', 'Anaemia, high altitude', 'Banked RBCs (>14 days)', 'Massive transfusion transiently shifts ODC left'],
      ],
    },
    clinicalPearl: {
      title: "Dr. Anam's Clinical Pearl — Bohr vs Haldane Effect",
      content:
        'Keep the directions crystal clear in Viva examinations: the Bohr effect describes how ↑CO₂ / ↓pH decreases Hb affinity for O₂ (facilitating O₂ release in tissues), whereas the Haldane effect describes how deoxygenation of Hb increases its capacity to carry CO₂ (via carbamino formation and enhanced buffering of H⁺ in venous blood).',
    },
  },
  {
    id: 'note-capnography-physics',
    moduleId: 'equipments',
    moduleTitle: 'Equipments',
    chapterNumber: 'Chapter 3.4',
    title: 'Capnography Physics & Waveform Diagnostic Interpretation',
    subtitle: 'Infrared absorption spectroscopy, Beer-Lambert principles, and phase analysis',
    readTime: '5 min study',
    examRelevance: 'MMed Part I Physics & Part II OSCE',
    leadParagraph:
      'Continuous waveform capnography is mandatory throughout every general anaesthetic and airway intervention. It operates on the principle that asymmetric polyatomic molecules—such as CO₂ and N₂O—absorb infrared radiation at characteristic wavelengths (4.26 µm for CO₂).',
    keyEquations: [
      {
        name: 'Beer-Lambert Law',
        formula: 'I = I₀ · e^(−ε · c · l)',
        interpretation:
          'Transmitted infrared intensity (I) declines exponentially with molar absorptivity (ε), gas concentration (c), and optical path length (l).',
      },
    ],
    sections: [
      {
        heading: 'Four Phases of the Normal Capnogram',
        body: [
          'Phase I represents inspiratory baseline (anatomical dead space, normally 0 mmHg). Phase II is the sharp expiratory upstroke mixing dead space with alveolar gas. Phase III forms the alveolar plateau, terminating at end-tidal CO₂ (EtCO₂, normally 2–5 mmHg below PaCO₂). Phase 0 marks rapid inspiratory downstroke.',
        ],
        bulletPoints: [
          'Slanted Phase II + loss of alveolar plateau ("shark-fin"): bronchospasm, COPD, or partial ETT kinking.',
          'Elevated baseline (>0 mmHg): exhausted soda lime, incompetent expiratory valve, or inadequate fresh gas flow in Mapleson circuit.',
          'Sudden drop to zero: oesophageal intubation, circuit disconnection, total airway obstruction, or cardiac arrest (loss of pulmonary perfusion).',
          'Curare cleft (dip in Phase III): returning diaphragmatic effort indicating fading neuromuscular blockade.',
        ],
      },
    ],
    table: {
      caption: 'Table 3. Sidestream vs Mainstream Capnography Comparison',
      headers: ['Characteristic', 'Sidestream Analyser', 'Mainstream Analyser'],
      rows: [
        ['Sensor Location', 'Remote optical bench inside monitor', 'Directly on airway catheter mount'],
        ['Sampling Rate', '50–200 mL/min aspirated via tubing', 'Zero gas aspiration (no circuit leak)'],
        ['Response Time', 'Delayed (transit + rise time ~1–3 s)', 'Instantaneous (<100 ms)'],
        ['Primary Limitation', 'Water condensation, tubing occlusion, dilution in neonates', 'Added weight & dead space; heated sensor risk'],
      ],
    },
    clinicalPearl: {
      title: "Dr. Anam's Clinical Pearl — Collision Broadening & N₂O Interference",
      content:
        'Nitrous oxide absorbs infrared light at 4.5 µm (close to CO₂ at 4.26 µm) and causes collision broadening—intermolecular collisions transfer energy and artificially elevate measured EtCO₂. Modern analysers use narrow-band optical filters and software compensation when N₂O is detected.',
    },
  },
  {
    id: 'note-obstetric-cat1',
    moduleId: 'final',
    moduleTitle: 'Final',
    chapterNumber: 'Chapter 4.1',
    title: 'Category 1 Caesarean Section & Obstetric Failed Intubation',
    subtitle: 'Rapid sequence induction, OAA/DAS difficult airway pathway, and uterotonic protocol',
    readTime: '7 min study',
    examRelevance: 'MMed Part II Final Clinical Viva',
    leadParagraph:
      'Emergency Category 1 Caesarean delivery poses an immediate threat to mother or foetus, demanding decisive airway planning, aortocaval decompression, aspiration prophylaxis, and seamless multidisciplinary communication within a 30-minute decision-to-delivery window.',
    sections: [
      {
        heading: 'Pre-Induction Preparation & Rapid Sequence Induction',
        body: [
          'Position the parturient with 15° left lateral uterine displacement to relieve inferior vena cava compression. Administer 30 mL 0.3 M sodium citrate orally if not already given, alongside IV H₂-antagonist or PPI and metoclopramide.',
          'Pre-oxygenate with 100% O₂ for 3 minutes (or 4–8 vital capacity breaths if seconds count) to achieve FetO₂ >0.90, respecting the 20% reduction in FRC and 30–40% rise in oxygen consumption at term.',
        ],
        bulletPoints: [
          'Induction: Propofol 2–2.5 mg/kg (or Thiopentone 4–5 mg/kg) + Succinylcholine 1.5 mg/kg or Rocuronium 1.2 mg/kg (with Sugammadex immediately drawn up).',
          'Gentle cricoid force (10 N awake increasing to 30 N after loss of consciousness); release immediately if it distorts laryngoscopic view.',
          'First-attempt video laryngoscopy is recommended by OAA/DAS obstetric airway guidelines.',
        ],
      },
      {
        heading: 'OAA / DAS Obstetric Failed Intubation Algorithm',
        body: [
          'Limit laryngoscopy to two optimal attempts (maximum three only by a senior colleague). Declare failed intubation early, call for senior help, maintain oxygenation via a second-generation supraglottic airway device (e.g., i-gel or ProSeal LMA), and make the critical binary decision: wake the mother or proceed with surgery.',
        ],
      },
    ],
    table: {
      caption: 'Table 4. Decision Matrix: Wake Mother vs Proceed with Surgery After Failed Intubation',
      headers: ['Clinical Factor', 'Favours Waking Mother', 'Favours Proceeding with SGA'],
      rows: [
        ['Maternal Condition', 'Stable, elective/non-urgent', 'Cardiac arrest, massive haemorrhage, hypoxaemia'],
        ['Foetal Condition', 'Reassuring CTG', 'Severe sustained foetal bradycardia (Cat 1)'],
        ['Airway Status', 'Difficult ventilation / progressive oedema', 'Secure 2nd-gen SGA with adequate seal & EtCO₂'],
        ['Anaesthetic Plan', 'Regional technique viable awake', 'Maintain spontaneous or gentle controlled ventilation'],
      ],
    },
    clinicalPearl: {
      title: "Dr. Anam's Clinical Pearl — Oxytocin Administration Rules",
      content:
        'Never administer a rapid 5–10 IU IV bolus of oxytocin in a hypotensive or hypovolaemic parturient—it triggers profound systemic vasodilation, tachycardia, and myocardial ischaemia. Give 5 IU slowly over 1–2 minutes (or 3 IU slow bolus followed by infusion), and avoid ergometrine in pre-eclampsia.',
    },
  },
];

export const PAST_YEAR_QUESTIONS: PastYearQuestion[] = [
  {
    id: 'pyq-2025-pharm-1',
    year: 2025,
    part: 'Part I',
    subject: 'Pharmacology',
    format: 'Essay',
    marks: '20 Marks · 30 min',
    question:
      'Compare and contrast the pharmacology of Remifentanil and Fentanyl. Explain the concept of context-sensitive half-time and its clinical implications for TIVA.',
    clinicalContext:
      'Tested in MMed Anaesthesiology Part I Paper II. Examiners expect a structured receptor, pharmacokinetic, and clinical comparison.',
    modelAnswer: {
      summary:
        'Both are synthetic phenylpiperidine pure µ-opioid receptor agonists, yet their esterase vs hepatic elimination pathways produce fundamentally different infusion decay profiles.',
      structuredPoints: [
        {
          heading: '1. Structure & Physicochemical Profile',
          details: [
            'Remifentanil possesses a methyl-ester linkage susceptible to rapid hydrolysis by non-specific tissue and plasma esterases.',
            'Fentanyl has high lipid solubility (octanol:water ~813) and pKa 8.4 (~9% unionised at pH 7.4); Remifentanil has pKa 7.07 (~68% unionised), conferring faster blood-brain barrier equilibration (t₁/₂ke0 ~1.1 min vs ~4.7 min).',
          ],
        },
        {
          heading: '2. Context-Sensitive Half-Time (CSHT)',
          details: [
            'CSHT is the time required for central compartment drug concentration to decline by 50% after terminating a steady-state infusion of duration "t" (the context).',
            'Fentanyl CSHT rises steeply from ~20 min (1-hour infusion) to >250 min (4-hour infusion) as peripheral compartments saturate and hepatic clearance becomes rate-limiting.',
            'Remifentanil remains context-insensitive at 3–4 minutes regardless of infusion duration because esterase clearance vastly exceeds redistribution.',
          ],
        },
      ],
      table: {
        caption: 'Key Pharmacokinetic Contrast',
        headers: ['Property', 'Remifentanil', 'Fentanyl'],
        rows: [
          ['Metabolism', 'Plasma & tissue esterases (GI90291)', 'Hepatic CYP3A4 N-dealkylation'],
          ['Clearance', '40–60 mL/kg/min', '10–20 mL/kg/min'],
          ['V_d (Steady State)', '0.3–0.4 L/kg', '3–5 L/kg'],
          ['Post-op Analgesia', 'Absent (requires multimodal transition)', 'Substantial residual analgesia'],
        ],
      },
    },
    examinerTip:
      'Draw the CSHT graph cleanly with "Infusion Duration (hours)" on the X-axis and "50% Decrement Time (minutes)" on the Y-axis—always plot Remifentanil as a flat horizontal line at 3–4 minutes alongside Alfentanil, Sufentanil, and Fentanyl.',
  },
  {
    id: 'pyq-2024-phys-1',
    year: 2024,
    part: 'Part I',
    subject: 'Physiology',
    format: 'Viva',
    marks: '15 Marks · 10 min Viva',
    question:
      'Define functional residual capacity (FRC). Outline the factors that reduce FRC under general anaesthesia and explain how closing capacity influences oxygenation.',
    clinicalContext:
      'Classic Part I Physiology Viva opening stem often paired with a spirometry trace or supine obesity scenario.',
    modelAnswer: {
      summary:
        'FRC is the lung volume remaining at the end of normal quiet expiration (ERV + RV, ~2.2–2.5 L or ~30 mL/kg in a 70 kg adult), where inward elastic recoil of the lung balances outward spring of the chest wall.',
      structuredPoints: [
        {
          heading: '1. Determinants of Intraoperative FRC Reduction (~15–20%)',
          details: [
            'Supine posture shifts abdominal viscera cephalad against a relaxed diaphragm.',
            'Loss of inspiratory muscle tone and diaphragmatic tonic activity upon induction.',
            'Absorption atelectasis when breathing high FiO₂ (>0.8) without nitrogen splinting.',
            'Patient factors: obesity, pregnancy, ascites, pneumoperitoneum, and thoracic restriction.',
          ],
        },
        {
          heading: '2. Closing Capacity (CC) Relationship',
          details: [
            'Closing capacity = Closing Volume + Residual Volume; it is the lung volume at which dependent small airways begin to collapse during expiration.',
            'CC increases linearly with age (equals FRC in supine position by age ~44, and upright by age ~66).',
            'When FRC falls below CC, dependent lung zones remain perfused while unventilated—creating low V/Q regions and venous admixture (shunt), causing rapid desaturation.',
          ],
        },
      ],
    },
    examinerTip:
      'Mention four practical clinical countermeasures to close the viva strongly: 15–30° head-up ramp during pre-oxygenation, judicious PEEP (5–8 cmH₂O), alveolar recruitment manoeuvres, and limiting FiO₂ to 0.8 unless clinically indicated.',
  },
  {
    id: 'pyq-2024-equip-1',
    year: 2024,
    part: 'Part I',
    subject: 'Equipments',
    format: 'Essay',
    marks: '20 Marks · 30 min',
    question:
      'Describe the components, chemical reactions, and safety mechanisms of a Circle Breathing System with carbon dioxide absorption.',
    clinicalContext:
      'Part I Physics & Equipment essay testing understanding of low-flow anaesthesia, soda lime chemistry, and Compound A/CO risks.',
    modelAnswer: {
      summary:
        'A circle system permits low fresh gas flow (FGF) rebreathing by arranging unidirectional inspiratory and expiratory valves, a reservoir bag, an APL valve, and a CO₂ absorber canister in a closed loop.',
      structuredPoints: [
        {
          heading: '1. Core Components & Optimal Placement',
          details: [
            'Fresh gas inlet placed downstream of the CO₂ absorber and upstream of the inspiratory unidirectional valve.',
            'Two unidirectional valves (inspiratory & expiratory) prevent retrograde flow and minimise apparatus dead space to the Y-piece.',
            'APL valve positioned on the expiratory limb before the absorber to vent excess gas without wasting scrubbed inspiratory gas.',
          ],
        },
        {
          heading: '2. Soda Lime Chemistry (Calcium Hydroxide 80%, NaOH 3–4%, H₂O 14–19%)',
          details: [
            'Step 1: CO₂ + H₂O ⇌ H₂CO₃ (carbonic acid).',
            'Step 2: H₂CO₃ + 2NaOH → Na₂CO₃ + 2H₂O + Heat (rapid base catalysis).',
            'Step 3: Na₂CO₃ + Ca(OH)₂ → CaCO₃ + 2NaOH (regeneration of NaOH; overall exothermic reaction generating water and heat).',
          ],
        },
      ],
    },
    examinerTip:
      'Explicitly contrast traditional soda lime (contains NaOH/KOH → risk of Compound A with Sevoflurane and CO production with Desflurane when desiccated) against modern Amsorb Plus (calcium hydroxide + calcium chloride, zero strong alkali, zero CO/Compound A).',
  },
  {
    id: 'pyq-2023-final-1',
    year: 2023,
    part: 'Part II (Final)',
    subject: 'Final',
    format: 'Viva',
    marks: '25 Marks · Clinical Case Viva',
    question:
      'A 58-year-old man with severe aortic stenosis (AVA 0.7 cm², mean gradient 52 mmHg) requires urgent laparoscopic cholecystectomy. Outline your perioperative haemodynamic goals and anaesthetic plan.',
    clinicalContext:
      'Core Part II Final Anaesthesia Viva assessing high-risk non-cardiac surgery management.',
    modelAnswer: {
      summary:
        'Fixed left ventricular outflow tract obstruction renders stroke volume preload-dependent and pressure-dependent; myocardial oxygen supply relies heavily on maintaining diastolic aortic root pressure.',
      structuredPoints: [
        {
          heading: '1. Five Golden Haemodynamic Goals ("Slow, Sinus, Full, Tight, Contractile")',
          details: [
            'Rate: Normal-low heart rate (60–75 bpm); avoid tachycardia (reduces diastolic coronary perfusion) and severe bradycardia (fixed SV drops CO).',
            'Rhythm: Strictly preserve sinus rhythm—atrial kick contributes up to 30–40% of LV end-diastolic filling.',
            'Preload: Maintain normovolaemia; avoid sudden venodilation or steep reverse Trendelenburg.',
            'Afterload (SVR): Maintain high-normal SVR—hypotension drops coronary perfusion pressure precipitously without compensatory SV rise.',
            'Contractility: Avoid myocardial depression; titrate induction cautiously.',
          ],
        },
        {
          heading: '2. Conduct & Monitoring',
          details: [
            'Pre-induction invasive arterial line, 5-lead ECG (V₅ for ischaemia), and phenylephrine/noradrenaline infusion primed prior to induction.',
            'Cardio-stable induction (etomidate or carefully titrated fentanyl-propofol co-induction) with immediate vasopressor boluses (phenylephrine 50–100 µg).',
            'Communicate with surgeon regarding low insufflation pressures (10–12 mmHg) and gradual positioning.',
          ],
        },
      ],
    },
    examinerTip:
      'Never suggest central neuraxial blockade (spinal/epidural) as a casual option in severe symptomatic aortic stenosis in the Viva unless discussing ultra-slow titrated epidural with invasive monitoring—uncontrolled sympathetic blockade causes irreversible cardiac arrest.',
  },
  {
    id: 'pyq-2022-pharm-1',
    year: 2022,
    part: 'Part I',
    subject: 'Pharmacology',
    format: 'MCQ',
    marks: 'Single Best Answer · 2 Marks',
    question:
      'A 68-year-old patient with Myasthenia Gravis undergoes thymectomy and receives Rocuronium 0.4 mg/kg. At the end of surgery, train-of-four (TOF) shows 2 twitches. Which statement regarding reversal is MOST accurate?',
    clinicalContext:
      'Tests neuromuscular junction receptor pathology and quantitative reversal pharmacology.',
    modelAnswer: {
      summary:
        'Correct Option: Sugammadex 2 mg/kg IV reliably reverses moderate rocuronium blockade (TOF count ≥ 2) independently of post-junctional acetylcholine esterase inhibition.',
      structuredPoints: [
        {
          heading: 'Why Sugammadex is Preferred in Myasthenia Gravis',
          details: [
            'Neostigmine risks precipitating a cholinergic crisis in patients already taking pyridostigmine and produces unpredictable reversal due to reduced functional AChR density (~70–80% loss).',
            'Sugammadex encapsulates rocuronium in plasma (1:1 chelate), creating a concentration gradient away from the neuromuscular junction without altering cholinergic tone.',
            'Quantitative neuromuscular monitoring (TOF ratio ≥ 0.90) remains mandatory prior to extubation.',
          ],
        },
      ],
    },
    examinerTip:
      'Remember that patients with Myasthenia Gravis are markedly sensitive to non-depolarising NMBAs (reduce dose to 10–25% of standard) yet relatively resistant to Succinylcholine (may require 1.5–2.0 mg/kg due to fewer functional AChRs).',
  },
  {
    id: 'pyq-2021-final-2',
    year: 2021,
    part: 'Part II (Final)',
    subject: 'Final',
    format: 'Essay',
    marks: '20 Marks · 30 min',
    question:
      'Discuss the anaesthetic management of a patient with a traumatic brain injury (GCS 7, unequal pupils) presenting for emergency decompressive craniectomy.',
    clinicalContext:
      'MMed Part II Final neuroanaesthesia essay covering CPP optimisation, ICP reduction, and secondary brain injury prevention.',
    modelAnswer: {
      summary:
        'The overarching objective is preserving cerebral perfusion pressure (CPP = MAP − ICP, target 60–70 mmHg) while preventing secondary neuronal injury from hypoxia, hypercapnia, hypotension, hyperthermia, and hyperglycaemia.',
      structuredPoints: [
        {
          heading: '1. Airway & Cervical Spine Protection',
          details: [
            'Assume cervical spine injury until cleared: manual in-line stabilisation (MILS) with front of neck collar opened during modified RSI.',
            'Blunt laryngoscopic sympathetic surge using remifentanil/fentanyl and lignocaine without precipitating hypotension.',
          ],
        },
        {
          heading: '2. Neuroprotective Physiological Targets',
          details: [
            'Oxygenation: PaO₂ > 10 kPa (75–100 mmHg), SpO₂ ≥ 95%.',
            'Ventilation: Normocapnia PaCO₂ 4.5–5.0 kPa (35–38 mmHg); reserve transient mild hyperventilation (4.0–4.5 kPa) strictly for acute herniation rescue.',
            'Osmotherapy: 20% Mannitol (0.25–1 g/kg) or Hypertonic Saline 3% (2–5 mL/kg) while maintaining normovolaemia with isotonic 0.9% NaCl (avoid hypotonic/glucose fluids).',
          ],
        },
      ],
    },
    examinerTip:
      'Maintain volatile agents below 1.0 MAC (or choose Propofol-Remifentanil TIVA) to avoid cerebral vasodilation and uncoupling of flow-metabolism coupling, and avoid PEEP > 10 cmH₂O if it impedes cerebral venous drainage.',
  },
];

export interface PharmacologySubsection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  summary: string;
  equations?: {
    name: string;
    formula: string;
    interpretation: string;
  }[];
  keyPoints: {
    heading: string;
    items: string[];
  }[];
  table?: NoteTable;
  clinicalPearl: string;
}

export const PHARMACOLOGY_SUBSECTIONS: PharmacologySubsection[] = [
  {
    id: 'pharm-drug-passages',
    number: '01',
    title: 'Drug Passages Across Cell Membrane',
    subtitle: 'Passive diffusion, lipid solubility, ionisation (Henderson–Hasselbalch), carrier transport, and barrier penetration',
    summary:
      'Drug movement across biological membranes governs absorption, distribution across the blood–brain and placental barriers, and renal reabsorption via passive lipid diffusion, aqueous channels, carrier-mediated transport, and vesicular mechanisms.',
    keyPoints: [
      {
        heading: 'Core Transmembrane Transport Mechanisms',
        items: [
          'Passive lipid diffusion: Governed by Fick’s law, molecular weight, lipid solubility, and the unionised fraction determined by drug pKa and local pH.',
          'Carrier-mediated transport (facilitated diffusion and active transport) and ion-trapping phenomena across physiological compartments (placenta, CSF, gastric mucosa, renal tubule).',
        ],
      },
    ],
    clinicalPearl:
      'Weak acids and weak bases cross lipid bilayers predominantly in their unionised form; ion trapping occurs when a pH gradient across a membrane (such as maternal-to-foetal plasma during foetal acidosis) causes ionised drug to accumulate on one side.',
  },
  {
    id: 'pharm-pharmacokinetics',
    number: '02',
    title: 'Pharmacokinetics',
    subtitle: 'ADME, compartmental modelling, clearance, and context-sensitive half-time',
    summary:
      'Pharmacokinetics describes what the body does to a drug across absorption, distribution, metabolism, and excretion. In anaesthesia, three-compartment mammillary models and effect-site equilibration constants (ke0) govern intravenous titration and recovery.',
    equations: [
      {
        name: 'Elimination Half-Life & Time Constant',
        formula: 't₁/₂ = 0.693 × (Vd / Cl)   |   τ = Vd / Cl',
        interpretation:
          'One time constant (τ) achieves 63.2% of steady-state or clearance; 3τ reaches 95% and 5τ reaches >99%.',
      },
      {
        name: 'Effect-Site Equilibration',
        formula: 't₁/₂ke0 = ln(2) / ke0',
        interpretation:
          'Governs hysteresis between plasma concentration (Cp) and brain effect-site concentration (Ce).',
      },
    ],
    keyPoints: [
      {
        heading: 'Three-Compartment Mammillary Distribution',
        items: [
          'V₁ (Central compartment): Plasma and extracellular fluid of highly perfused organs; determines peak Cp after an IV bolus.',
          'V₂ (Rapidly equilibrating): Brain, heart, liver, kidneys — rapid redistribution (t₁/₂α ~2–5 min) terminates single-bolus sleep.',
          'V₃ (Slowly equilibrating): Adipose and resting skeletal muscle — acts as a deep lipophilic sink during prolonged TIVA.',
        ],
      },
      {
        heading: 'Hepatic Extraction & Context-Sensitive Half-Time (CSHT)',
        items: [
          'High extraction ratio drugs (ER > 0.7, e.g., Propofol, Fentanyl, Lignocaine) exhibit flow-dependent clearance.',
          'Low extraction ratio drugs (ER < 0.3, e.g., Thiopentone, Diazepam) depend on intrinsic enzyme capacity and unbound fraction.',
          'CSHT measures the 50% plasma decrement time after stopping a steady-state infusion of duration t.',
        ],
      },
    ],
    table: {
      caption: 'Compartmental & Clearance Reference Values',
      headers: ['Drug', 'Vd (L/kg)', 'Clearance (mL/kg/min)', 'CSHT (4 h infusion)'],
      rows: [
        ['Propofol', '2.0–10.0', '20–30 (extrahepatic)', '25–30 min'],
        ['Remifentanil', '0.3–0.4', '40–60 (esterases)', '3–4 min (invariant)'],
        ['Fentanyl', '3.0–5.0', '10–20 (hepatic)', '>250 min'],
        ['Alfentanil', '0.4–1.0', '4–8 (hepatic)', '55–60 min'],
      ],
    },
    clinicalPearl:
      'Loading dose depends solely on Volume of Distribution (Loading Dose = Target Cp × Vd), whereas Maintenance Infusion Rate depends solely on Clearance (Maintenance = Target Cp × Cl). Never reduce a loading dose in renal failure unless Vd itself has contracted.',
  },
  {
    id: 'pharm-pharmacodynamics',
    number: '03',
    title: 'Pharmacodynamics',
    subtitle: 'Receptor families, dose-response relationships, potency, efficacy, and antagonism',
    summary:
      'Pharmacodynamics defines what the drug does to the body—linking receptor occupancy, conformational transduction, and clinical effect across anaesthetic, analgesic, and vasoactive targets.',
    equations: [
      {
        name: 'Therapeutic Index (TI)',
        formula: 'TI = LD₅₀ / ED₅₀  (or TD₅₀ / ED₅₀)',
        interpretation:
          'Quantifies clinical safety margin. Narrow TI agents (e.g., digoxin, aminophylline, bupivacaine) require meticulous dosing.',
      },
      {
        name: 'Hill-Langmuir Occupancy',
        formula: 'E / Emax = [D]ⁿ / (EC₅₀ⁿ + [D]ⁿ)',
        interpretation:
          'Hill coefficient (n > 1) produces steep sigmoid curves characteristic of volatile MAC and neuromuscular blockers.',
      },
    ],
    keyPoints: [
      {
        heading: 'Four Principal Receptor Superfamilies in Anaesthesia',
        items: [
          'Ligand-gated ion channels: GABA-A (Cl⁻ influx: propofol, volatiles, midazolam), NMDA (Ca²⁺/Na⁺: ketamine), nAChR (NMBAs).',
          'G-protein coupled receptors (GPCRs): µ/κ/δ opioids (Gi → ↓cAMP, ↑K⁺ efflux, ↓Ca²⁺ influx), α₂ (dexmedetomidine), β₁/β₂ (adrenoceptors).',
          'Voltage-gated ion channels: Naᵥ1.x blockade by local anaesthetics; Caᵥ2.2 modulation by gabapentinoids.',
          'Intracellular / nuclear & enzyme targets: Steroids, phosphodiesterase inhibitors (milrinone), and COX inhibition (NSAIDs).',
        ],
      },
      {
        heading: 'Agonism, Antagonism & Drug Interactions',
        items: [
          'Potency (EC₅₀ position along X-axis) vs Efficacy (Emax plateau height along Y-axis).',
          'Competitive reversible antagonists (e.g., naloxone, rocuronium) shift the log-dose curve parallel right without lowering Emax.',
          'Non-competitive / irreversible antagonists (e.g., phenoxybenzamine) depress Emax and cannot be surmounted by higher agonist doses.',
          'Synergy (supra-additive) occurs between propofol and remifentanil via distinct GABA-A and µ-opioid mechanisms.',
        ],
      },
    ],
    table: {
      caption: 'Receptor Transduction & Clinical Correlates',
      headers: ['Receptor', 'Coupling / Ion', 'Prototype Agonist', 'Prototype Antagonist'],
      rows: [
        ['GABA-A', 'Pentameric Cl⁻ channel', 'Propofol, Midazolam', 'Flumazenil (benzodiazepine site)'],
        ['µ-Opioid (MOP)', 'Gi/o protein (↓ cAMP)', 'Remifentanil, Morphine', 'Naloxone'],
        ['Nicotinic AChR', 'Cation (Na⁺/Ca²⁺/K⁺)', 'Succinylcholine', 'Rocuronium, Vecuronium'],
        ['α₂-Adrenoceptor', 'Gi protein (locus coeruleus)', 'Dexmedetomidine, Clonidine', 'Atipamezole'],
      ],
    },
    clinicalPearl:
      'In Part I Viva examinations, distinguish "spare receptors" cleanly: when maximal tissue response occurs with only 5–10% receptor occupancy (e.g., acetylcholine at the NMJ, where >75% occupancy is needed before TOF fades), irreversible antagonism initially shifts the curve right before depressing Emax.',
  },
  {
    id: 'pharm-hypnotic-agents',
    number: '04',
    title: 'Hypnotic Agents',
    subtitle: 'Propofol, Etomidate, Ketamine, Thiopentone, and Midazolam comparative profiles',
    summary:
      'Intravenous induction agents achieve rapid loss of consciousness within one arm-brain circulation time (~30 s) by crossing the blood-brain barrier down a steep lipid-solubility gradient.',
    equations: [
      {
        name: 'Cerebral Perfusion Pressure (CPP)',
        formula: 'CPP = MAP − ICP  (or CVP if CVP > ICP)',
        interpretation:
          'All IV hypnotics except Ketamine reduce CMRO₂, CBF, and ICP proportionally—but hypotension from Propofol or Thiopentone can still compromise CPP.',
      },
    ],
    keyPoints: [
      {
        heading: 'Propofol (2,6-Diisopropylphenol)',
        items: [
          'Potentiates GABA-A Cl⁻ conductance and inhibits NMDA receptors; formulated in 10% soya bean oil, egg phosphatide, and glycerol.',
          'Blunts airway reflexes strongly—ideal for LMA insertion and TIVA; antiemetic at sub-hypnotic doses.',
          'Causes marked fall in SVR and preload (blunted baroreceptor reflex) plus pain on injection.',
        ],
      },
      {
        heading: 'Ketamine, Etomidate & Thiopentone',
        items: [
          'Ketamine: Non-competitive NMDA antagonist; produces dissociative anaesthesia, bronchodilation, and sympathetic stimulation (↑HR, ↑MAP). Avoid in severe CAD or raised ICP unless ventilated with controlled PaCO₂.',
          'Etomidate: Carboxylated imidazole; preserves haemodynamic stability in cardiac/shocked patients, yet inhibits 11β-hydroxylase causing adrenal suppression even after a single bolus.',
          'Thiopentone: Ultra-short thiobarbiturate; highly alkaline (pH 10.5—precipitates with acidic drugs like rocuronium); contraindicated in acute intermittent porphyria (induces ALA synthase).',
        ],
      },
    ],
    table: {
      caption: 'Intravenous Hypnotic Agents — Head-to-Head Comparison',
      headers: ['Agent', 'Induction Dose', 'MAP / SVR', 'CBF / ICP', 'Distinctive Hazard'],
      rows: [
        ['Propofol', '1.5–2.5 mg/kg', '↓↓ Marked drop', '↓ Reduces both', 'PRIS (>4 mg/kg/h >48 h)'],
        ['Etomidate', '0.2–0.3 mg/kg', '↔ Minimal change', '↓ Reduces both', '11β-hydroxylase inhibition; myoclonus'],
        ['Ketamine', '1.0–2.0 mg/kg IV', '↑ Sympathetic surge', '↑ Increases CBF', 'Emergence hallucinations; hypersalivation'],
        ['Thiopentone', '3.0–5.0 mg/kg', '↓ Venodilation', '↓↓ Reduces CMRO₂', 'Porphyria crisis; tissue necrosis'],
      ],
    },
    clinicalPearl:
      'Remember the physicochemical "S" rule for Ketamine: S(+)-ketamine is twice as potent as the racemic mixture, produces faster recovery, and carries fewer psychotomimetic emergence reactions while retaining potent opioid-sparing analgesia.',
  },
  {
    id: 'pharm-inhalational-agents',
    number: '05',
    title: 'Inhalational Agents',
    subtitle: 'MAC, partition coefficients, wash-in kinetics, and volatile organ toxicity',
    summary:
      'Volatile anaesthetics modulate GABA-A, glycine, and two-pore-domain potassium (K₂P) channels in the CNS and spinal cord. Speed of induction is governed inversely by blood:gas solubility, while potency correlates with oil:gas solubility (Meyer-Overton rule).',
    equations: [
      {
        name: 'Minimum Alveolar Concentration (MAC)',
        formula: 'MAC₅₀ = Alveolar concentration at 1 atm preventing movement in 50% of subjects to skin incision',
        interpretation:
          'Decreased by age (~6% per decade >40 yr), hypothermia, pregnancy, opioids, α₂-agonists, and acute alcohol; increased by hyperthermia, infants, and chronic alcohol.',
      },
    ],
    keyPoints: [
      {
        heading: 'Alveolar Wash-In (FA / FI) Determinants',
        items: [
          'Low Blood:Gas partition coefficient (Desflurane 0.45, N₂O 0.47, Sevoflurane 0.69) yields rapid rise in FA/FI and swift induction/emergence.',
          'High inspired concentration (Concentration Effect) and co-administration of N₂O (Second Gas Effect) accelerate alveolar partial pressure rise.',
          'Increased alveolar ventilation accelerates wash-in of soluble agents (Isoflurane); increased cardiac output slows wash-in by removing gas faster from alveoli.',
        ],
      },
      {
        heading: 'Desflurane, Sevoflurane, Isoflurane & N₂O Nuances',
        items: [
          'Desflurane: Boiling point 22.8°C (near room temperature) requires a heated, pressurised TEC-6 vaporiser (39°C, 2 atm). Airway irritant >6%—never use for inhalational induction.',
          'Sevoflurane: Non-pungent, minimal coronary steal; reacts with desiccated NaOH/KOH soda lime to form nephrotoxic Compound A (in rats; clinically safe with modern absorbents).',
          'Nitrous Oxide: Inhibits methionine synthase (oxidises cobalt in vitamin B₁₂) → megaloblastic marrow & subacute combined cord degeneration; expands closed gas spaces (pneumothorax, middle ear, bowel).',
        ],
      },
    ],
    table: {
      caption: 'Physical & Clinical Properties of Inhalational Anaesthetics',
      headers: ['Agent', 'MAC (in O₂)', 'Blood:Gas', 'Oil:Gas', 'SVP at 20°C'],
      rows: [
        ['Desflurane', '6.0%', '0.45', '18.7', '88.5 kPa'],
        ['Sevoflurane', '2.0%', '0.69', '47', '21.3 kPa'],
        ['Isoflurane', '1.15%', '1.46', '91', '32.0 kPa'],
        ['Nitrous Oxide', '104%', '0.47', '1.4', '5200 kPa (cylinder)'],
      ],
    },
    clinicalPearl:
      'MAC reflects spinal cord immobility, whereas MAC-awake (~0.3–0.4 MAC) reflects cortical amnesia and unconsciousness, and MAC-BAR (~1.5–2.0 MAC) suppresses autonomic adrenergic responses to incision.',
  },
  {
    id: 'pharm-muscle-relaxants',
    number: '06',
    title: 'Muscle Relaxants',
    subtitle: 'Depolarising and non-depolarising NMBAs, neuromuscular junction physiology, reversal agents, and monitoring',
    summary:
      'Neuromuscular blocking agents (NMBAs) interrupt transmission at the post-junctional nicotinic acetylcholine receptor of the neuromuscular junction via depolarising agonism (succinylcholine) or competitive non-depolarising antagonism (aminosteroids and benzylisoquinoliniums).',
    keyPoints: [
      {
        heading: 'Core Neuromuscular Blocking & Reversal Classes',
        items: [
          'Depolarising NMBAs (Succinylcholine / Suxamethonium): Sustained endplate depolarisation causing fasciculations followed by flaccid paralysis; metabolised by plasma pseudocholinesterase.',
          'Aminosteroids (Rocuronium, Vecuronium, Pancuronium) & Benzylisoquinoliniums (Atracurium, Cisatracurium, Mivacurium): Competitive nAChR antagonists cleared by biliary/renal excretion or Hofmann elimination.',
          'Reversal Agents (Neostigmine + Glycopyrrolate/Atropine, Sugammadex): Acetylcholinesterase inhibition vs selective cyclodextrin encapsulation of rocuronium and vecuronium.',
        ],
      },
    ],
    clinicalPearl:
      'Always verify quantitative train-of-four (TOF) ratio ≥ 0.90 at the adductor pollicis before extubation to prevent residual neuromuscular blockade and postoperative pulmonary complications.',
  },
  {
    id: 'pharm-nmb-reversal-agents',
    number: '07',
    title: 'NMB Reversal Agents',
    subtitle: 'Anticholinesterases (neostigmine, edrophonium), antimuscarinic co-agents, and sugammadex cyclodextrin encapsulation',
    summary:
      'Neuromuscular blockade reversal agents restore synaptic transmission at the neuromuscular junction either indirectly by inhibiting acetylcholinesterase (neostigmine, edrophonium) or directly by encapsulating steroidal NMBAs in plasma (sugammadex).',
    keyPoints: [
      {
        heading: 'Core Reversal Strategies',
        items: [
          'Anticholinesterases (Neostigmine, Edrophonium, Pyridostigmine): Reversible acetylcholinesterase inhibition raising synaptic ACh to competitively displace NDMRs; requires antimuscarinic co-administration (glycopyrrolate or atropine) and exhibits a ceiling effect.',
          'Selective Relaxant Binding Agents (Sugammadex): Modified γ-cyclodextrin forming 1:1 water-soluble inclusion complexes with rocuronium and vecuronium, enabling rapid reversal of moderate, deep, and immediate RSI blockade.',
        ],
      },
    ],
    clinicalPearl:
      'Always match neostigmine with glycopyrrolate (matching onset ~7–10 min) and never administer neostigmine before at least two twitches are present on TOF stimulation; use sugammadex 2 mg/kg at TOF 2, 4 mg/kg at PTC 1–2, or 16 mg/kg for immediate rescue reversal.',
  },
  {
    id: 'pharm-local-anaesthetics',
    number: '08',
    title: 'Local Anaesthetics',
    subtitle: 'Physicochemical determinants, amide vs ester metabolism, and LAST resuscitation',
    summary:
      'Local anaesthetics are weak bases consisting of a lipophilic aromatic ring, an intermediate ester or amide link, and a hydrophilic tertiary amine. They diffuse across the axonal membrane in their unionised form and block voltage-gated Na⁺ channels from the intracellular side in their ionised form.',
    equations: [
      {
        name: 'Henderson-Hasselbalch (Weak Base)',
        formula: 'pKa − pH = log₁₀( [BH⁺] / [B] )',
        interpretation:
          'Lower pKa (closer to physiological pH 7.4) yields a larger unionised lipid-soluble fraction [B] and faster clinical onset.',
      },
    ],
    keyPoints: [
      {
        heading: 'Structure-Activity & Physicochemical Rules',
        items: [
          'Onset speed → governed by pKa (Lignocaine pKa 7.9 → ~25% unionised → rapid onset; Bupivacaine pKa 8.1 → ~15% unionised → slower onset). Infected acidic tissue lowers unionised fraction, impairing block efficacy.',
          'Potency → governed by lipid solubility (Bupivacaine > Ropivacaine > Lignocaine).',
          'Duration → governed by α₁-acid glycoprotein / albumin binding (Bupivacaine 95% > Ropivacaine 94% > Lignocaine 64%).',
          'Esters (cocaine, procaine, chloroprocaine) contain one "i" and are hydrolysed by plasma pseudocholinesterase (producing PABA allergen); Amides (lignocaine, bupivacaine, ropivacaine) contain two "i"s and undergo hepatic CYP metabolism.',
        ],
      },
      {
        heading: 'LAST (Local Anaesthetic Systemic Toxicity) Protocol',
        items: [
          'Prodrome: circumoral numbness, metallic taste, tinnitus, agitation → tonic-clonic seizures → cardiovascular collapse (bupivacaine causes refractory ventricular arrhythmias via prolonged myocardial Na⁺ channel dwell time).',
          'Immediate management: stop injection, secure airway (prevent hypoxia/hypercapnia/acidosis), suppress seizures with benzodiazepines (avoid propofol in cardiovascular instability).',
          '20% Intralipid Rescue: 1.5 mL/kg IV bolus over 1 min + 15 mL/kg/h infusion (repeat bolus twice at 5-min intervals if arrest persists; max cumulative 12 mL/kg). Reduce adrenaline boluses to <1 µg/kg and avoid vasopressin/CCBs/lignocaine.',
        ],
      },
    ],
    table: {
      caption: 'Clinical Dosing & Toxicity Profile of Common Amides',
      headers: ['Agent', 'pKa', 'Max Dose (Plain)', 'Max Dose (+Adrenaline)', 'Cardiotoxicity Risk'],
      rows: [
        ['Lignocaine', '7.9', '3 mg/kg', '7 mg/kg', 'Low (fast Na⁺ channel dissociation)'],
        ['Bupivacaine', '8.1', '2 mg/kg', '2 mg/kg', 'Highest ("fast-in, slow-out" block)'],
        ['Levobupivacaine', '8.1', '2 mg/kg', '2 mg/kg', 'Lower CNS/cardiac risk (S-enantiomer)'],
        ['Ropivacaine', '8.1', '3 mg/kg', '3 mg/kg', 'Lower (less lipophilic; motor-sparing)'],
      ],
    },
    clinicalPearl:
      'Bupivacaine exhibits "differential sensory-motor blockade" at low concentrations (0.0625–0.125%) because smaller, unmyelinated C and thinly myelinated Aδ pain fibres are blocked more readily than large Aα motor fibres—explaining its value in labour epidurals.',
  },
  {
    id: 'pharm-opioids',
    number: '09',
    title: 'Opioids',
    subtitle: 'Opioid receptor pharmacology, phenylpiperidines, CSHT, and multimodal analgesia',
    summary:
      'Opioids act primarily via Gi/o-coupled µ (MOP), κ (KOP), and δ (DOP) receptors to inhibit adenylate cyclase, close presynaptic voltage-gated Ca²⁺ channels, and open postsynaptic K⁺ channels, hyperpolarising nociceptive pathways.',
    equations: [
      {
        name: 'Context-Sensitive Half-Time (CSHT)',
        formula: 'CSHT = Time for Cp to decline by 50% after stopping steady-state infusion of duration t',
        interpretation:
          'Remifentanil remains context-insensitive (~3–4 min) via esterase hydrolysis, whereas Fentanyl CSHT rises steeply (>250 min after 4 h) as peripheral compartments saturate.',
      },
    ],
    keyPoints: [
      {
        heading: 'Receptor Subtypes & Intracellular Transduction',
        items: [
          'µ-opioid (MOP): Supraspinal/spinal analgesia, respiratory depression, miosis, euphoria, bradycardia, nausea, and reduced GI motility.',
          'κ-opioid (KOP): Spinal analgesia, sedation, dysphoria, diuresis.',
          'δ-opioid (DOP): Analgesia and modulation of µ-receptor tolerance.',
        ],
      },
      {
        heading: 'Pharmacokinetic Contrast & Clinical Hazards',
        items: [
          'Morphine: Metabolised by hepatic UGT2B7 to M3G (neuroexcitatory) and active analgesic M6G (renally cleared—accumulates in renal failure).',
          'Remifentanil: Non-specific plasma and tissue esterase hydrolysis (40–60 mL/kg/min), unaffected by renal/hepatic failure or pseudocholinesterase deficiency.',
          'Naloxone: Competitive µ-antagonist (t₁/₂ ~30–60 min)—shorter than morphine/fentanyl, risking renarcotisation without monitoring.',
        ],
      },
    ],
    table: {
      caption: 'Comparative Pharmacology of Common Perioperative Opioids',
      headers: ['Agent', 'pKa', 'Unionised (pH 7.4)', 'Clearance Pathway', 'CSHT (4 h infusion)'],
      rows: [
        ['Morphine', '8.0', '~23%', 'Hepatic glucuronidation (M3G/M6G)', 'Prolonged (active M6G)'],
        ['Fentanyl', '8.4', '~9%', 'Hepatic CYP3A4', '>250 min'],
        ['Alfentanil', '6.5', '~89%', 'Hepatic CYP3A4', '55–60 min'],
        ['Remifentanil', '7.07', '~68%', 'Plasma & tissue esterases', '3–4 min (invariant)'],
      ],
    },
    clinicalPearl:
      'Alfentanil achieves faster brain equilibration than Fentanyl despite lower lipid solubility because its low pKa (6.5) renders ~89% unionised at physiological pH 7.4.',
  },
  {
    id: 'pharm-non-opioid-analgesics',
    number: '10',
    title: 'Non-Opioid Analgesics',
    subtitle: 'Paracetamol, NSAIDs, COX-2 selective inhibitors, nefopam, ketamine, and multimodal adjuncts',
    summary:
      'Non-opioid analgesics provide opioid-sparing multimodal analgesia by targeting peripheral and central cyclooxygenase (COX-1/COX-2) pathways, descending serotonergic/noradrenergic modulation, NMDA receptors, and voltage-gated calcium channel α₂δ subunits.',
    keyPoints: [
      {
        heading: 'Core Non-Opioid Analgesic Classes',
        items: [
          'Paracetamol (Acetaminophen): Centrally acting analgesic and antipyretic with hepatotoxic NAPQI metabolite risks above ceiling doses.',
          'Non-Selective NSAIDs & Coxibs (Ketorolac, Diclofenac, Ibuprofen, Parecoxib, Celecoxib): COX-1/COX-2 prostaglandin inhibition carrying gastric, renal, and cardiovascular considerations.',
          'Adjuvant Analgesics (Low-dose Ketamine, Gabapentinoids, α₂-Agonists, IV Lignocaine): Multimodal antihyperalgesic strategies for acute and chronic perioperative pain.',
        ],
      },
    ],
    clinicalPearl:
      'Avoid NSAIDs in patients with hypovolaemia, acute kidney injury, renal hypoperfusion, active peptic ulceration, or NSAID-exacerbated respiratory disease, and respect ceiling dosing for IV paracetamol in low body weight or glutathione-depleted patients.',
  },
  {
    id: 'pharm-sympathomimetics',
    number: '11',
    title: 'Sympathomimetics',
    subtitle: 'Adrenoceptor agonists, catecholamines, direct vs indirect vasopressors, and inotropes',
    summary:
      'Sympathomimetic agents activate α- and β-adrenoceptors directly or enhance endogenous noradrenaline release to regulate systemic vascular resistance, heart rate, myocardial contractility, and bronchodilation during anaesthesia and critical care.',
    keyPoints: [
      {
        heading: 'Core Sympathomimetic Classes',
        items: [
          'Endogenous Catecholamines (Adrenaline, Noradrenaline, Dopamine) & Synthetic Catecholamines (Dobutamine, Isoprenaline): Rapid onset and short plasma half-life via COMT/MAO metabolism.',
          'Non-Catecholamines (Ephedrine, Metaraminol, Phenylephrine): Resistant to COMT/MAO degradation with direct and/or indirect sympathomimetic actions.',
        ],
      },
    ],
    clinicalPearl:
      'Repeated boluses of indirect-acting sympathomimetics such as ephedrine lead to tachyphylaxis due to progressive depletion of presynaptic noradrenaline vesicles.',
  },
  {
    id: 'pharm-antihypertensives',
    number: '12',
    title: 'Antihypertensives',
    subtitle: 'ACE inhibitors, ARBs, calcium channel blockers, beta-blockers, alpha-2 agonists, and vasodilators',
    summary:
      'Antihypertensive pharmacology encompasses renin-angiotensin-aldosterone system inhibitors, calcium channel blockers, adrenoceptor antagonists, centrally acting sympatholytics, and direct arterial/venous vasodilators relevant to perioperative haemodynamic control.',
    keyPoints: [
      {
        heading: 'Core Antihypertensive Classes in Anaesthesia',
        items: [
          'RAAS Inhibitors (ACEi, ARBs): Reduce angiotensin II and aldosterone; carry risk of refractory post-induction hypotension.',
          'Calcium Channel Blockers (Dihydropyridines vs Non-dihydropyridines): Relax vascular smooth muscle or slow AV nodal conduction.',
          'Adrenoceptor & Vasodilator Agents (Labetalol, Esmolol, GTN, SNP, Hydralazine, Clonidine): Titrated for acute perioperative blood pressure management.',
        ],
      },
    ],
    clinicalPearl:
      'Patients maintained on ACE inhibitors or ARBs up to the morning of surgery frequently develop profound post-induction hypotension refractory to ephedrine—vasopressin or phenylephrine/noradrenaline may be required.',
  },
  {
    id: 'pharm-anticoagulants-antiplatelets',
    number: '13',
    title: 'Anticoagulants',
    subtitle: 'Heparins, warfarin, DOACs, antiplatelet agents, reversal protocols, and neuraxial timing guidelines',
    summary:
      'Anticoagulant and antiplatelet agents modulate coagulation cascade serine proteases and platelet activation pathways, requiring strict perioperative bridging and neuraxial anaesthesia safety intervals.',
    keyPoints: [
      {
        heading: 'Core Anticoagulant & Antiplatelet Classes',
        items: [
          'Parenteral & Oral Anticoagulants (UFH, LMWH, Fondaparinux, Warfarin, Dabigatran, Rivaroxaban, Apixaban): Target antithrombin III, vitamin K epoxide reductase, Factor Xa, or Factor IIa.',
          'Antiplatelet Agents (Aspirin, Clopidogrel, Prasugrel, Ticagrelor, GP IIb/IIIa inhibitors): Inhibit COX-1 TXA2 synthesis, P2Y12 ADP receptors, or fibrinogen cross-linking.',
        ],
      },
    ],
    clinicalPearl:
      'Observe strict ASRA/AAGBI regional anaesthesia intervals before neuraxial block insertion or epidural catheter removal (e.g., 12 h after prophylactic LMWH, 24 h after therapeutic LMWH, and ≥48–72 h after DOACs/P2Y12 inhibitors depending on renal function).',
  },
  {
    id: 'pharm-antiplatelets',
    number: '14',
    title: 'Antiplatelets',
    subtitle: 'COX-1 inhibitors, P2Y12 ADP receptor antagonists, GP IIb/IIIa inhibitors, and perioperative cessation windows',
    summary:
      'Antiplatelet agents inhibit primary haemostasis by targeting platelet thromboxane A2 synthesis, P2Y12 ADP receptor activation, phosphodiesterase signalling, or glycoprotein IIb/IIIa fibrinogen cross-linking.',
    keyPoints: [
      {
        heading: 'Core Antiplatelet Classes',
        items: [
          'COX-1 Inhibitors (Aspirin): Irreversibly acetylates platelet cyclooxygenase-1, blocking thromboxane A2 (TXA2) synthesis for the 7–10 day platelet lifespan.',
          'P2Y12 Receptor Antagonists (Clopidogrel, Prasugrel, Ticagrelor, Cangrelor): Inhibit ADP-mediated platelet activation and amplification.',
          'GP IIb/IIIa Inhibitors (Abciximab, Eptifibatide, Tirofiban) & PDE Inhibitors (Dipyridamole, Cilostazol): Block final common platelet aggregation or elevate intraplatelet cAMP.',
        ],
      },
    ],
    clinicalPearl:
      'Antiplatelet agents target primary haemostasis (platelet plug formation), whereas anticoagulants target secondary haemostasis (coagulation cascade serine proteases).',
  },
  {
    id: 'pharm-glucose-regulation',
    number: '15',
    title: 'Glucose-Regulating Drugs',
    subtitle: 'Insulin formulations, oral hypoglycaemics, SGLT2 inhibitors, GLP-1 agonists, and perioperative glycaemic control',
    summary:
      'Perioperative glycaemic agents span exogenous insulins, insulin secretagogues, sensitisers, incretin mimetics, and SGLT2 inhibitors, each carrying distinct hypoglycaemia, lactic acidosis, euglycaemic DKA, and gastric-emptying risks.',
    keyPoints: [
      {
        heading: 'Oral & Parenteral Hypoglycaemic Classes',
        items: [
          'Biguanides (Metformin): Activates AMPK to inhibit hepatic gluconeogenesis; withhold if eGFR <30 mL/min or high lactic acidosis risk.',
          'Sulfonylureas (Gliclazide, Glimepiride): Close pancreatic β-cell K_ATP channels; omit on morning of surgery due to prolonged hypoglycaemia risk.',
          'SGLT2 Inhibitors (Empagliflozin, Dapagliflozin): Block proximal tubular glucose reabsorption; omit 3–4 days pre-op to prevent euglycaemic diabetic ketoacidosis (euDKA).',
          'GLP-1 Receptor Agonists (Semaglutide, Liraglutide): Delay gastric emptying; assess perioperative aspiration risk.',
        ],
      },
    ],
    table: {
      caption: 'Perioperative Management Summary of Glucose-Lowering Agents',
      headers: ['Drug Class', 'Primary Mechanism', 'Key Perioperative Hazard'],
      rows: [
        ['Insulin (Basal/Bolus)', 'Activates tyrosine kinase receptor → GLUT4 translocation', 'Hypoglycaemia / hyperkalaemia shift'],
        ['Metformin', 'Inhibits hepatic gluconeogenesis', 'Metformin-associated lactic acidosis (MALA)'],
        ['SGLT2 Inhibitors', 'Inhibits renal SGLT2 reabsorption', 'Euglycaemic DKA during fasting/stress'],
        ['GLP-1 Agonists', 'Enhances glucose-dependent insulin & slows gastric emptying', 'Retained gastric contents / aspiration'],
      ],
    },
    clinicalPearl:
      'Always suspect euglycaemic DKA in fasted surgical patients taking SGLT2 inhibitors who develop unexplained high-anion-gap metabolic acidosis and ketonuria despite near-normal capillary glucose (<11–14 mmol/L).',
  },
  {
    id: 'pharm-antidepressants',
    number: '16',
    title: 'Antidepressants',
    subtitle: 'SSRIs, SNRIs, TCAs, MAOIs, serotonin syndrome, and perioperative anaesthetic interactions',
    summary:
      'Antidepressant classes—including SSRIs, SNRIs, tricyclic antidepressants (TCAs), and monoamine oxidase inhibitors (MAOIs)—carry crucial perioperative interactions with indirect sympathomimetics, opioids (pethidine, tramadol, fentanyl), methylene blue, and anticholinergic toxicity.',
    keyPoints: [
      {
        heading: 'Principal Antidepressant Classes',
        items: [
          'SSRIs & SNRIs (Fluoxetine, Sertraline, Venlafaxine, Duloxetine): Inhibit presynaptic serotonin (and noradrenaline) reuptake; risk of serotonin syndrome and perioperative platelet dysfunction.',
          'TCAs (Amitriptyline, Imipramine): Block monoamine reuptake alongside H₁, α₁, and muscarinic receptors; overdose causes QRS prolongation (>100 ms), arrhythmias, seizures, and anticholinergic delirium.',
          'MAOIs (Phenelzine, Tranylcypromine, Moclobemide): Risk of hypertensive crisis with indirect sympathomimetics (ephedrine, metaraminol) and excitatory serotonin toxicity with pethidine or tramadol.',
        ],
      },
    ],
    table: {
      caption: 'Perioperative Anaesthetic Considerations by Antidepressant Class',
      headers: ['Class', 'Primary Mechanism', 'Key Perioperative Hazard'],
      rows: [
        ['SSRIs / SNRIs', 'Inhibit SERT / NET reuptake', 'Serotonin syndrome (with tramadol/pethidine/methylene blue), bleeding'],
        ['TCAs', 'Inhibit SERT/NET + α₁/M₁/H₁/Naᵥ blockade', 'QRS widening, ventricular arrhythmias, exaggerated direct/indirect vasopressor response'],
        ['MAOIs', 'Inhibit MAO-A / MAO-B degradation', 'Hypertensive crisis (ephedrine) & serotonin toxicity (pethidine)'],
      ],
    },
    clinicalPearl:
      'In patients taking irreversible MAOIs, avoid pethidine, tramadol, and indirect-acting sympathomimetics (ephedrine); choose direct-acting vasopressors such as phenylephrine or noradrenaline carefully titrated at reduced doses.',
  },
  {
    id: 'pharm-antiemetics-prokinetics',
    number: '17',
    title: 'Antiemetics & Prokinetics',
    subtitle: 'CTZ & vomiting centre pathways, 5-HT3/D2/NK1/H1/M1 antagonists, and prokinetic agents',
    summary:
      'Perioperative antiemetics and prokinetics target the chemoreceptor trigger zone (area postrema), nucleus tractus solitarius, vestibular apparatus, and enteric cholinergic/dopaminergic receptors to prevent PONV and reduce gastric residual volume.',
    keyPoints: [
      {
        heading: 'Core Antiemetic & Prokinetic Classes',
        items: [
          '5-HT3 Antagonists (Ondansetron, Granisetron): Block peripheral vagal and central CTZ 5-HT3 receptors; risk of QTc prolongation.',
          'Dopamine D2 Antagonists (Metoclopramide, Droperidol, Domperidone): Metoclopramide adds 5-HT4 agonism for upper GI prokinesis; carries extrapyramidal and QTc risks.',
          'Corticosteroids (Dexamethasone) & NK1 Antagonists (Aprepitant): Multimodal PONV prophylaxis with distinct timing and CYP3A4 considerations.',
        ],
      },
    ],
    clinicalPearl:
      'Administer dexamethasone shortly after induction for optimal PONV prophylaxis and delayed nausea control, whereas 5-HT3 antagonists such as ondansetron are best given toward the end of surgery.',
  },
  {
    id: 'pharm-acid-secretion-modulators',
    number: '18',
    title: 'Acid & Secretion Modulators',
    subtitle: 'Non-particulate antacids, H2-receptor antagonists, proton pump inhibitors, and mucosal protectants',
    summary:
      'Gastric acid and secretion modulators modify intragastric pH and secretory volume to reduce the severity of pulmonary acid aspiration pneumonitis (Mendelson syndrome) and manage perioperative stress-related mucosal injury.',
    keyPoints: [
      {
        heading: 'Core Gastric Acid & Secretion Modulators',
        items: [
          'Non-Particulate Antacids (0.3 M Sodium Citrate): Immediately neutralises existing gastric acid without causing particulate aspiration pneumonitis.',
          'H2-Receptor Antagonists (Ranitidine, Famotidine): Competitive parietal cell H2 blockade reducing acid and volume secretion.',
          'Proton Pump Inhibitors (Omeprazole, Pantoprazole): Irreversible covalent inhibition of the H+/K+-ATPase proton pump.',
        ],
      },
    ],
    clinicalPearl:
      'Use non-particulate 0.3 M sodium citrate (30 mL) immediately prior to emergency induction when rapid intragastric pH elevation is required, avoiding particulate magnesium trisilicate.',
  },
  {
    id: 'pharm-asthma-treatment',
    number: '19',
    title: 'Asthma Treatment',
    subtitle: 'Bronchodilators, inhaled corticosteroids, leukotriene antagonists, methylxanthines, and acute bronchospasm therapy',
    summary:
      'Asthma pharmacotherapy targets bronchial smooth muscle tone and airway inflammation via β2-adrenoceptor agonists, antimuscarinics, inhaled and systemic corticosteroids, methylxanthines, leukotriene modifiers, and acute rescue adjuncts such as magnesium sulphate.',
    keyPoints: [
      {
        heading: 'Core Asthma Pharmacotherapy Classes',
        items: [
          'β2-Adrenoceptor Agonists (Salbutamol, Terbutaline, Salmeterol, Formoterol): Gs-coupled cAMP elevation causing bronchial smooth muscle relaxation; risk of hypokalaemia and tachycardia.',
          'Antimuscarinics (Ipratropium, Tiotropium) & Methylxanthines (Aminophylline, Theophylline): Block M3 bronchoconstriction or inhibit PDE/adenosine receptors.',
          'Anti-inflammatory Controllers & Acute Rescue (Budesonide, Hydrocortisone, Montelukast, MgSO4): Suppress airway eosinophilic inflammation and refractory bronchospasm.',
        ],
      },
    ],
    clinicalPearl:
      'In refractory intraoperative bronchospasm, deepen anaesthesia with sevoflurane (avoiding desflurane airway irritation), administer nebulised or IV salbutamol, and consider IV magnesium sulphate (2 g over 20 min) while excluding mechanical ETT obstruction.',
  },
  {
    id: 'pharm-diuretics',
    number: '20',
    title: 'Diuretics',
    subtitle: 'Loop diuretics, thiazides, potassium-sparing agents, carbonic anhydrase inhibitors, and osmotic diuretics',
    summary:
      'Diuretics modulate renal tubular ion transport across specific nephron segments to regulate extracellular fluid volume, osmolarity, intracranial pressure, and acid-base balance in perioperative and critical care practice.',
    keyPoints: [
      {
        heading: 'Core Nephron Segments & Diuretic Classes',
        items: [
          'Osmotic Diuretics (Mannitol) & Carbonic Anhydrase Inhibitors (Acetazolamide): Act predominantly at the proximal convoluted tubule and thin descending limb.',
          'Loop Diuretics (Furosemide, Bumetanide): Inhibit the NKCC2 cotransporter in the thick ascending limb of the loop of Henle.',
          'Thiazides (Hydrochlorothiazide, Bendroflumethiazide) & Potassium-Sparing Diuretics (Spironolactone, Amiloride): Act on the distal convoluted tubule and collecting duct.',
        ],
      },
    ],
    clinicalPearl:
      'In neuroanaesthesia, mannitol (0.25–1 g/kg) produces a transient early plasma-expanding and rheologic effect before osmotic diuresis reduces cerebral oedema; ensure normovolaemia and monitor serum osmolality and electrolytes closely.',
  },
  {
    id: 'pharm-antithyroids',
    number: '21',
    title: 'Antithyroids',
    subtitle: 'Thioamides, iodides, beta-blockers, radioactive iodine, and perioperative thyroid storm management',
    summary:
      'Antithyroid agents suppress thyroid hormone synthesis, peripheral T4-to-T3 conversion, glandular hormone release, and adrenergic hyperreactivity to achieve euthyroidism before surgery and manage life-threatening thyroid storm.',
    keyPoints: [
      {
        heading: 'Core Antithyroid Pharmacological Classes',
        items: [
          'Thioamides (Carbimazole, Methimazole, Propylthiouracil): Inhibit thyroid peroxidase (TPO)-mediated iodide organification and iodotyrosine coupling; PTU additionally inhibits peripheral 5′-deiodinase.',
          'Inorganic Iodides (Lugol’s iodine, Potassium iodide): Acutely inhibit thyroid hormone release and vascularity (Wolff–Chaikoff effect) for 10–14 days preoperatively.',
          'Adrenergic Antagonists (Propranolol, Esmolol) & Corticosteroids (Hydrocortisone): Control sympathetic hyperreactivity and block peripheral T4-to-T3 conversion in thyroid storm.',
        ],
      },
    ],
    clinicalPearl:
      'Never administer inorganic iodides before thioamides in active hyperthyroidism—iodide loading without prior TPO blockade fuels massive new thyroid hormone synthesis (Jod–Basedow effect).',
  },
  {
    id: 'pharm-antiarrhythmics',
    number: '22',
    title: 'Antiarrhythmics',
    subtitle: 'Vaughan Williams classification, sodium/potassium/calcium channel blockers, adenosine, amiodarone, and digoxin',
    summary:
      'Antiarrhythmic agents modify cardiac action potential depolarisation, refractory periods, and conduction velocity across nodal and ventricular tissues to suppress supraventricular and ventricular dysrhythmias.',
    keyPoints: [
      {
        heading: 'Vaughan Williams Classification Overview',
        items: [
          'Class I (Na+ channel blockers — Ia Quinidine/Procainamide, Ib Lidocaine, Ic Flecainide): Slow Phase 0 depolarisation and alter effective refractory period.',
          'Class II (Beta-blockers — Esmolol, Metoprolol, Propranolol) & Class IV (Non-DHP CCBs — Verapamil, Diltiazem): Slow SA/AV nodal conduction.',
          'Class III (K+ channel blockers — Amiodarone, Sotalol) & Miscellaneous (Adenosine, Digoxin, Magnesium): Prolong repolarisation or restore sinus rhythm.',
        ],
      },
    ],
    clinicalPearl:
      'Adenosine (6 mg rapid IV bolus followed by 12 mg if needed) transiently blocks AV nodal conduction via A1-receptor-mediated K+ efflux and is contraindicated in severe asthma or pre-excited atrial fibrillation (WPW).',
  },
  {
    id: 'pharm-intravenous-fluids',
    number: '23',
    title: 'Intravenous Fluids',
    subtitle: 'Crystalloids, balanced salt solutions, colloids, tonicity, and Starling glycocalyx physiology',
    summary:
      'Intravenous fluid therapy restores intravascular volume, preload, and electrolyte homeostasis using isotonic, hypotonic, and hypertonic crystalloids alongside synthetic and natural colloids governed by endothelial glycocalyx dynamics.',
    keyPoints: [
      {
        heading: 'Core Intravenous Fluid Classes',
        items: [
          'Balanced Crystalloids (Hartmann’s / Ringer’s Lactate, Plasma-Lyte 148): Physiological chloride and buffer profiles that avoid hyperchloraemic metabolic acidosis.',
          '0.9% Saline & Hypertonic Saline: High chloride load (154 mmol/L) in normal saline; hypertonic preparations (3%) for raised ICP and severe hyponatraemia.',
          'Colloids (Human Albumin 4–5% / 20%, Gelatins, Hydroxyethyl Starches): Higher oncotic pressure with distinct anaphylaxis, coagulopathy, and renal safety considerations.',
        ],
      },
    ],
    clinicalPearl:
      'Large-volume resuscitation with 0.9% normal saline causes hyperchloraemic metabolic acidosis (reduced strong ion difference), renal afferent arteriolar vasoconstriction, and acute kidney injury compared with balanced crystalloids.',
  },
  {
    id: 'pharm-antimuscarinics',
    number: '24',
    title: 'Antimuscarinics',
    subtitle: 'Atropine, glycopyrrolate, hyoscine, muscarinic receptor subtypes, and central anticholinergic syndrome',
    summary:
      'Antimuscarinic (anticholinergic) agents competitively antagonise acetylcholine at muscarinic receptors across cardiac nodal tissue, exocrine glands, bronchial/gastrointestinal smooth muscle, and (for tertiary amines) the central nervous system.',
    keyPoints: [
      {
        heading: 'Tertiary vs Quaternary Ammonium Antimuscarinics',
        items: [
          'Tertiary Amines (Atropine, Hyoscine/Scopolamine): Lipid-soluble, cross the blood-brain barrier and placenta; carry risk of central anticholinergic syndrome (reversed by physostigmine).',
          'Quaternary Ammonium Compounds (Glycopyrrolate, Ipratropium): Ionised, poor CNS penetration; glycopyrrolate provides superior antisialogogue action and matches neostigmine onset.',
        ],
      },
    ],
    clinicalPearl:
      'Tertiary amines (atropine, hyoscine) cross the blood-brain barrier and can trigger central anticholinergic syndrome, whereas quaternary ammonium antimuscarinics (glycopyrrolate) remain peripherally restricted.',
  },
  {
    id: 'pharm-uterotonics',
    number: '25',
    title: 'Uterotonics',
    subtitle: 'Oxytocin, carbetocin, ergometrine, carboprost, misoprostol, and postpartum haemorrhage pharmacology',
    summary:
      'Uterotonic agents stimulate uterine myometrial contraction to prevent and treat uterine atony and postpartum haemorrhage via oxytocin GPCR signalling, ergot alkaloid α-adrenergic/serotonergic stimulation, and prostaglandin-mediated calcium mobilisation.',
    keyPoints: [
      {
        heading: 'Core Uterotonic Drug Classes',
        items: [
          'Oxytocin & Carbetocin: Gq-coupled oxytocin receptor agonists increasing intracellular Ca²⁺; rapid IV boluses of oxytocin cause vasodilation, hypotension, and reflex tachycardia.',
          'Ergometrine & Syntometrine: Ergot alkaloids acting on α-adrenergic, 5-HT, and dopamine receptors; contraindicated in hypertension, pre-eclampsia, and ischaemic heart disease.',
          'Prostaglandins (Carboprost / PGF₂α, Misoprostol / PGE₁): Rescue uterotonics; carboprost can precipitate severe bronchospasm and pulmonary hypertension.',
        ],
      },
    ],
    clinicalPearl:
      'Never administer a rapid 5–10 IU IV bolus of oxytocin in a hypotensive or hypovolaemic parturient; give 3–5 IU slowly over 1–2 minutes followed by a maintenance infusion, and avoid ergometrine in pre-eclampsia.',
  },
  {
    id: 'pharm-antimicrobials',
    number: '26',
    title: 'Antimicrobials',
    subtitle: 'Beta-lactams, glycopeptides, aminoglycosides, fluoroquinolones, surgical prophylaxis, and ICU sepsis stewardship',
    summary:
      'Antimicrobial agents selectively target bacterial cell wall synthesis, ribosomal protein translation, nucleic acid replication, or folate metabolism to prevent surgical site infections and treat life-threatening perioperative sepsis.',
    keyPoints: [
      {
        heading: 'Core Antimicrobial Mechanisms & Pharmacokinetics',
        items: [
          'Cell Wall Synthesis Inhibitors (Penicillins, Cephalosporins, Carbapenems, Vancomycin): Time-dependent (T > MIC) or AUC/MIC bactericidal agents requiring perioperative timing and renal dose adjustment.',
          'Protein Synthesis Inhibitors (Aminoglycosides, Macrolides, Linezolid, Clindamycin): Target 30S or 50S ribosomal subunits; aminoglycosides exhibit concentration-dependent killing and potentiate neuromuscular blockade.',
          'Nucleic Acid & Antifolate Agents (Fluoroquinolones, Metronidazole, Co-trimoxazole): Inhibit DNA gyrase, generate nitro radicals in anaerobes, or block sequential folate synthesis.',
        ],
      },
    ],
    clinicalPearl:
      'Administer routine surgical prophylaxis (e.g., cefazolin 2 g IV) within 60 minutes prior to skin incision (120 minutes for vancomycin or fluoroquinolones), and re-dose intraoperatively after two half-lives or blood loss >1500 mL.',
  },
];

export interface EquipmentsSubsection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export const EQUIPMENTS_SUBSECTIONS: EquipmentsSubsection[] = [
  {
    id: 'equip-respiratory-gas-oxygenation',
    number: '01',
    title: 'Respiratory Gas and Oxygenation',
    subtitle:
      'Pulse oximetry, Beer–Lambert law, capnography, paramagnetic O₂ analysers, and anaesthetic gas monitoring',
  },
  {
    id: 'equip-blood-pressure',
    number: '02',
    title: 'Blood Pressure',
    subtitle:
      'NIBP oscillometry, invasive arterial transduction, damping, natural frequency, and arterial waveform analysis',
  },
  {
    id: 'equip-cardiac-output',
    number: '03',
    title: 'Cardiac Output',
    subtitle:
      'Pulmonary artery catheter thermodilution, PiCCO, LiDCO, oesophageal Doppler, and arterial pulse contour analysis',
  },
  {
    id: 'equip-ecg',
    number: '04',
    title: 'Electrocardiography (ECG)',
    subtitle:
      'Lead systems, CM5 configuration, signal filtering, ST-segment monitoring, and electrosurgical diathermy interference',
  },
  {
    id: 'equip-neuromuscular-monitoring',
    number: '05',
    title: 'Neuromuscular Monitoring',
    subtitle:
      'PNS patterns (TOF, DBS, PTC), mechanomyography, acceleromyography, electromyography, and residual block assessment',
  },
  {
    id: 'equip-depth-of-anesthesia',
    number: '06',
    title: 'Depth of Anesthesia',
    subtitle:
      'Processed EEG indices (BIS, Entropy, Narcotrend), burst suppression, raw EEG waveforms, and isolated forearm technique',
  },
  {
    id: 'equip-temperature',
    number: '07',
    title: 'Temperature',
    subtitle:
      'Thermistors, thermocouples, infrared tympanic and zero-heat-flux probes, core sites, and perioperative hypothermia',
  },
];

export interface AnaesthesiologySubsection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export const ANAESTHESIOLOGY_SUBSECTIONS: AnaesthesiologySubsection[] = [
  {
    id: 'anaes-diabetes-mellitus',
    number: '01',
    title: 'Diabetes Mellitus',
    subtitle:
      'Perioperative glycaemic management, variable rate intravenous insulin infusion, oral hypoglycaemic withholding, autonomic neuropathy, and DKA/HHS',
  },
];

export interface IcuSubsection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export const ICU_SUBSECTIONS: IcuSubsection[] = [
  {
    id: 'icu-ards',
    number: '01',
    title: 'ARDS',
    subtitle:
      'Berlin definition, lung-protective ventilation, PEEP titration, prone positioning, neuromuscular blockade, and ECMO rescue',
  },
];

export interface PainSubsection {
  id: string;
  number: string;
  title: string;
  subtitle: string;
}

export const PAIN_SUBSECTIONS: PainSubsection[] = [
  {
    id: 'pain-cancer-pain',
    number: '01',
    title: 'Cancer Pain',
    subtitle:
      'Epidemiology, total pain assessment, WHO analgesic ladder, opioid titration & switching, adjuvants, and interventional techniques',
  },
  {
    id: 'pain-low-back-pain',
    number: '02',
    title: 'Low Back Pain',
    subtitle:
      'Definitions, vertebral vs non-vertebral classification, red & yellow flags, clinical algorithm, pharmacotherapy, rehabilitation, surgery, and interventions',
  },
  {
    id: 'pain-chronic-post-surgical-pain',
    number: '03',
    title: 'Chronic Post-Surgical Pain',
    subtitle:
      'ICD-11 definition, surgical incidence epidemiology, patient/surgical/psychosocial risk factors, sensitization processes, and transitional pain service',
  },
  {
    id: 'pain-fibromyalgia',
    number: '04',
    title: 'Fibromyalgia',
    subtitle:
      'Pathophysiology, widespread pain features, 2010 ACR diagnostic criteria (WPI & SS scales), diagnosis of exclusion, and multimodal management',
  },
];

export interface SearchableItem {
  id: string;
  type: 'Note' | 'Drug' | 'Past Year' | 'Pharmacology' | 'Equipments' | 'Anaesthesiology' | 'ICU' | 'Pain';
  title: string;
  subtitle: string;
  category: string;
  targetNoteId?: string;
  targetQuestionId?: string;
  targetPharmacologyId?: string;
  targetEquipmentsId?: string;
  targetAnaesthesiologyId?: string;
  targetIcuId?: string;
  targetPainId?: string;
}

export const SEARCHABLE_INDEX: SearchableItem[] = [
  ...PHARMACOLOGY_SUBSECTIONS.map((sub) => ({
    id: sub.id,
    type: 'Pharmacology' as const,
    title: sub.title,
    subtitle: sub.subtitle,
    category: `Pharmacology · Subsection ${sub.number}`,
    targetPharmacologyId: sub.id,
  })),
  ...EQUIPMENTS_SUBSECTIONS.map((sub) => ({
    id: sub.id,
    type: 'Equipments' as const,
    title: sub.title,
    subtitle: sub.subtitle,
    category: `Equipments · Subsection ${sub.number}`,
    targetEquipmentsId: sub.id,
  })),
  ...ANAESTHESIOLOGY_SUBSECTIONS.map((sub) => ({
    id: sub.id,
    type: 'Anaesthesiology' as const,
    title: sub.title,
    subtitle: sub.subtitle,
    category: `Anaesthesiology · Subsection ${sub.number}`,
    targetAnaesthesiologyId: sub.id,
  })),
  ...ICU_SUBSECTIONS.map((sub) => ({
    id: sub.id,
    type: 'ICU' as const,
    title: sub.title,
    subtitle: sub.subtitle,
    category: `ICU · Subsection ${sub.number}`,
    targetIcuId: sub.id,
  })),
  ...PAIN_SUBSECTIONS.map((sub) => ({
    id: sub.id,
    type: 'Pain' as const,
    title: sub.title,
    subtitle: sub.subtitle,
    category: `Pain · Subsection ${sub.number}`,
    targetPainId: sub.id,
  })),
  ...SAMPLE_NOTES.map((n) => ({
    id: n.id,
    type: 'Note' as const,
    title: n.title,
    subtitle: n.subtitle,
    category: `${n.moduleTitle} · ${n.chapterNumber}`,
    targetNoteId: n.id,
  })),
  ...DRUG_PROFILES.map((d) => ({
    id: d.id,
    type: 'Drug' as const,
    title: d.name,
    subtitle: `${d.classLabel} — ${d.inductionDose}`,
    category: 'Pharmacology Quick Reference',
    targetPharmacologyId:
      d.id === 'sevoflurane'
        ? 'pharm-inhalational-agents'
        : d.id === 'rocuronium'
        ? 'pharm-muscle-relaxants'
        : d.id === 'remifentanil'
        ? 'pharm-opioids'
        : 'pharm-hypnotic-agents',
  })),
  ...PAST_YEAR_QUESTIONS.map((q) => ({
    id: q.id,
    type: 'Past Year' as const,
    title: `${q.year} ${q.part} · ${q.subject}`,
    subtitle: q.question,
    category: `${q.format} · ${q.marks}`,
    targetQuestionId: q.id,
  })),
];
