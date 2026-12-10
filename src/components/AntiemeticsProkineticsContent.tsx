import React from 'react';
import { MathTex } from './MathTex';
import { AntiemeticsProkineticsPyqSection } from './AntiemeticsProkineticsPyqSection';

export function AntiemeticsProkineticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 17
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antiemetics &amp; Prokinetics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ap-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definitions
        </h4>
        <ul className="list-disc pl-5 space-y-3.5">
          <li>
            <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Antiemetic Agents:
            </strong>{' '}
            Pharmacological compounds administered to prevent or alleviate nausea and vomiting by competitively antagonizing specific neurohumoral receptors situated within the <strong>vomiting centre (VC)</strong> in the lateral reticular formation of the medulla oblongata, the <strong>chemoreceptor trigger zone (CTZ)</strong> in the area postrema, the <strong>vestibular apparatus</strong>, or <strong>visceral gastrointestinal afferents</strong>.
          </li>
          <li>
            <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Prokinetic Agents:
            </strong>{' '}
            Pharmacological compounds that selectively <strong>enhance, coordinate, and accelerate propulsive gastrointestinal motility</strong>—specifically by increasing <strong>lower oesophageal sphincter (LOS) tone</strong>, enhancing <strong>gastric antral contractions</strong>, relaxing the <strong>pyloric sphincter</strong>, and coordinating gastroduodenal transit.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ap-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms of Action, Examples &amp; Adverse Effects
        </h4>

        {/* Emesis & Prokinetic Pharmacology Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 295"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of antiemetic and prokinetic pharmacology"
          >
            <defs>
              <marker id="em-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="210" y="6" width="400" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              EMESIS &amp; PROKINETIC PHARMACOLOGY
            </text>

            <line x1="410" y1="42" x2="410" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="255" y1="56" x2="645" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="255" y1="56" x2="255" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#em-cls-arr)" />
            <line x1="645" y1="56" x2="645" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#em-cls-arr)" />

            {/* Antiemetics Branch */}
            <rect x="16" y="74" width="478" height="44" rx="8" fill="#1D4ED8" />
            <text x="255" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">ANTIEMETICS</text>
            <text x="255" y="109" textAnchor="middle" fill="#DBEAFE" fontSize="10.5">(Receptor-Targeted &ldquo;DAMNS&rdquo; Classes)</text>

            <line x1="255" y1="118" x2="255" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#em-cls-arr)" />
            <line x1="92" y1="134" x2="418" y2="134" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="92" y1="134" x2="92" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#em-cls-arr)" />
            <line x1="418" y1="134" x2="418" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#em-cls-arr)" />

            <rect x="16" y="152" width="152" height="130" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="92" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Dopamine (D&#x2082;)</text>
            <text x="92" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Antagonists</text>
            <text x="92" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Droperidol,</text>
            <text x="92" y="234" textAnchor="middle" fill="#334155" fontSize="10.5">Metoclopramide</text>

            <rect x="179" y="152" width="152" height="130" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="255" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">5-HT&#x2083; Receptor</text>
            <text x="255" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Antagonists</text>
            <text x="255" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Ondansetron,</text>
            <text x="255" y="234" textAnchor="middle" fill="#334155" fontSize="10.5">Granisetron</text>

            <rect x="342" y="152" width="152" height="130" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="418" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Antihistamines /</text>
            <text x="418" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Antimuscarinics</text>
            <text x="418" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Cyclizine,</text>
            <text x="418" y="234" textAnchor="middle" fill="#334155" fontSize="10.5">Hyoscine</text>

            {/* Prokinetics Branch */}
            <rect x="514" y="74" width="290" height="44" rx="8" fill="#059669" />
            <text x="659" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">PROKINETICS</text>

            <line x1="659" y1="118" x2="659" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="585" y1="134" x2="733" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="585" y1="134" x2="585" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#em-cls-arr)" />
            <line x1="733" y1="134" x2="733" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#em-cls-arr)" />

            <rect x="514" y="152" width="140" height="130" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="584" y="174" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">D&#x2082; Block /</text>
            <text x="584" y="190" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">5-HT&#x2084; Agonism</text>
            <text x="584" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Metoclopramide,</text>
            <text x="584" y="234" textAnchor="middle" fill="#334155" fontSize="10.5">Domperidone</text>

            <rect x="664" y="152" width="140" height="130" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="734" y="182" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Motilin Agonists</text>
            <text x="734" y="218" textAnchor="middle" fill="#334155" fontSize="10.5">Erythromycin</text>
          </svg>
        </div>

        {/* 2A */}
        <div id="ap-sec-2a" className="scroll-mt-6 space-y-6 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Antiemetic Agents
          </h5>

          {/* DAMNS Mnemonic Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
            <p className="font-semibold text-[#D59F0F]">
              Antiemetic Classes: The &ldquo;DAMNS&rdquo; Mnemonic:
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>D</strong> – <strong>Dopamine (<MathTex tex="D_2" />) Antagonists</strong> (Metoclopramide, Droperidol, Prochlorperazine).
              </li>
              <li>
                <strong>A</strong> – <strong>Antihistamines &amp; Anticholinergics</strong> (Cyclizine, Promethazine, Hyoscine).
              </li>
              <li>
                <strong>M</strong> – <strong>Miscellaneous Agents</strong> (Dexamethasone, Propofol, Cannabinoids).
              </li>
              <li>
                <strong>N</strong> – <strong>Neurokinin-1 (<MathTex tex="NK_1" />) Antagonists</strong> (Aprepitant, Fosaprepitant).
              </li>
              <li>
                <strong>S</strong> – <strong>Serotonin (<MathTex tex="5\text{-HT}_3" />) Antagonists</strong> (Ondansetron, Granisetron).
              </li>
            </ul>
          </div>

          <p>
            Antiemetics are classified by the receptor systems they target across the emetic reflex arc:
          </p>

          {/* 1. Dopamine */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Dopamine (<MathTex tex="D_2" />) Receptor Antagonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Competitive antagonism of central <strong>dopamine <MathTex tex="D_2" /> receptors in the CTZ</strong> (located in the area postrema on the floor of the fourth ventricle, functionally outside the blood-brain barrier), raising the threshold for vomiting and attenuating afferent visceral input to the solitary tract.
              </li>
              <li>
                <strong>Subclasses &amp; Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <strong>Substituted Benzamides:</strong> Metoclopramide.
                  </li>
                  <li>
                    <strong>Butyrophenones:</strong> Droperidol, Haloperidol.
                  </li>
                  <li>
                    <strong>Phenothiazines:</strong> Prochlorperazine (piperazine), Chlorpromazine (propylamine), Perphenazine.
                  </li>
                  <li>
                    <strong>Peripheral <MathTex tex="D_2" /> Antagonists:</strong> Domperidone (does not readily cross the blood-brain barrier).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Extrapyramidal Symptoms (EPS):</strong> Acute dystonia, akathisia, parkinsonism, and <strong>oculogyric crisis</strong> via striatal <MathTex tex="D_2" /> blockade. Occurs disproportionately in <strong>females under 21 years of age, the elderly, with high doses, and in renal impairment</strong>.
                  </li>
                  <li>
                    <strong>Endocrine:</strong> Pituitary <MathTex tex="D_2" /> antagonism disinhibits prolactin release, causing <strong>hyperprolactinaemia, galactorrhoea, gynaecomastia, and menstrual irregularities</strong>.
                  </li>
                  <li>
                    <strong>Cardiovascular:</strong> Dose-dependent <strong>QTc interval prolongation and Torsades de Pointes</strong> (butyrophenones); acute hypotension, conduction abnormalities, or severe bradycardia and cardiac arrest following <strong>rapid intravenous bolus injection</strong>.
                  </li>
                  <li>
                    <strong>Other:</strong> Neuroleptic malignant syndrome (NMS).
                  </li>
                </ul>
              </li>
            </ul>

            <div className="p-4 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-1.5">
              <p className="font-semibold text-[#D59F0F]">
                Extrapyramidal Spectrum of Metoclopramide: The &ldquo;ADAPT&rdquo; Mnemonic:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>A</strong> – <strong>Acute Dystonia</strong> (torticollis, facial grimacing).
                </li>
                <li>
                  <strong>A</strong> – <strong>Akathisia</strong> (motor restlessness).
                </li>
                <li>
                  <strong>P</strong> – <strong>Parkinsonism</strong> (tremor, rigidity, bradykinesia).
                </li>
                <li>
                  <strong>T</strong> – <strong>Tardive dyskinesia / Twisting oculogyric crisis</strong>.
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Serotonin */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Serotonin (<MathTex tex="5\text{-HT}_3" />) Receptor Antagonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Selective competitive antagonism of <strong>ligand-gated <MathTex tex="5\text{-HT}_3" /> cation channels</strong> located <strong>peripherally on vagal afferent terminals</strong> in the gastrointestinal mucosa and <strong>centrally in the CTZ and nucleus tractus solitarius</strong>. Highly effective for chemotherapy-induced nausea and vomiting (CINV) and postoperative nausea and vomiting (PONV), but <strong>ineffective for motion sickness</strong>.
              </li>
              <li>
                <strong>Examples:</strong> Ondansetron, Granisetron, Tropisetron.
              </li>
              <li>
                <strong>Adverse Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Neurological:</strong> <strong>Headache</strong> (most frequent, mediated by cranial vascular changes).
                  </li>
                  <li>
                    <strong>Gastrointestinal:</strong> <strong>Constipation</strong> due to increased large bowel transit time (has <strong>zero prokinetic action</strong> and does not alter gastric emptying).
                  </li>
                  <li>
                    <strong>Cardiovascular:</strong> Dose-dependent <strong>QTc prolongation</strong>, bradycardia, and dysrhythmias with rapid IV boluses.
                  </li>
                  <li>
                    <strong>Absence of EPS:</strong> Ondansetron <strong>does not cause sedation or extrapyramidal movement disorders</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 3. Histamine */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Histamine (<MathTex tex="H_1" />) Receptor Antagonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Competitive antagonism of <strong><MathTex tex="H_1" /> receptors</strong> and muscarinic (<MathTex tex="M_1\text{–}M_3" />) receptors within the vestibular nuclei, solitary tract, and CTZ, depressing labyrinthine excitability. Highly effective for <strong>motion sickness, vestibular vertigo, and opioid-induced nausea</strong>.
              </li>
              <li>
                <strong>Examples:</strong> Cyclizine, Promethazine, Diphenhydramine.
              </li>
              <li>
                <strong>Adverse Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Marked sedation and somnolence.</li>
                  <li>Anticholinergic symptoms: dry mouth, blurred vision, urinary retention.</li>
                  <li>
                    <strong>Cardiovascular:</strong> <strong>Tachycardia</strong> and mild hypotension following IV injection.
                  </li>
                  <li>
                    <strong>Local:</strong> Severe <strong>pain on IV injection</strong> due to formulation acidity (pH 3.2).
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 4. Muscarinic */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              4. Muscarinic (<MathTex tex="M_1" />) Receptor Antagonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Competitive antagonism of acetylcholine at <strong>central muscarinic (<MathTex tex="M_1" />) receptors</strong> in the vestibular apparatus and vomiting centre.
              </li>
              <li>
                <strong>Examples:</strong> Hyoscine hydrobromide (Scopolamine), Atropine.
              </li>
              <li>
                <strong>Adverse Effects:</strong> <strong>Central Anticholinergic Syndrome</strong> (confusion, agitation, hallucinations with tertiary amines that cross the BBB like hyoscine and atropine; absent with quaternary amines like glycopyrrolate), dry mouth, cycloplegia, urinary retention, and <strong>reduced lower oesophageal sphincter tone</strong>.
              </li>
            </ul>
          </div>

          {/* 5. Neurokinin-1 */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              5. Neurokinin-1 (<MathTex tex="NK_1" />) Receptor Antagonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Crosses the blood-brain barrier to competitively block <strong><MathTex tex="NK_1" /> receptors</strong> in the dorsal vagal complex and area postrema, inhibiting the binding of <strong>Substance P</strong>.
              </li>
              <li>
                <strong>Examples:</strong> Aprepitant (oral), Fosaprepitant (IV prodrug).
              </li>
              <li>
                <strong>Adverse Effects:</strong> Hiccups, fatigue, dizziness, and <strong>CYP3A4 enzyme induction/inhibition interactions</strong>.
              </li>
            </ul>
          </div>

          {/* 6. Miscellaneous */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              6. Miscellaneous Antiemetic Agents
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Corticosteroids (Dexamethasone):</strong> Central prostaglandin inhibition, anti-inflammatory activity, and reduction of blood-brain barrier permeability; highly synergistic when combined with ondansetron. Single IV bolus can cause transient perineal burning/dysaesthesia.
              </li>
              <li>
                <strong>Propofol:</strong> Sub-hypnotic doses (10–20 mg) directly suppress the CTZ and vagal firing.
              </li>
              <li>
                <strong>Cannabinoids (Nabilone):</strong> Acts at the vomiting centre and cannabinoid <MathTex tex="\text{CB}_1" /> receptors; causes sedation, dizziness, dry mouth, and dysphoria.
              </li>
              <li>
                <strong>Benzodiazepines (Lorazepam):</strong> Modulates central pathways, preventing anticipatory nausea.
              </li>
            </ul>
          </div>
        </div>

        {/* 2B */}
        <div id="ap-sec-2b" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Gastrointestinal Prokinetic Agents
          </h5>
          <p>
            Prokinetic drugs selectively coordinate and accelerate gastrointestinal propulsive transit.
          </p>

          {/* 1. Dopamine & Serotonergic */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Dopamine (<MathTex tex="D_2" />) Antagonists &amp; Serotonergic Modulators
            </h6>
            <ul className="list-disc pl-5 space-y-4">
              <li>
                <strong>Metoclopramide:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> Antagonizes <strong>peripheral <MathTex tex="D_2" /> receptors</strong>, stimulates postganglionic <strong>cholinergic transmission</strong> (sensitizes muscarinic receptors and augments acetylcholine release at the myenteric plexus), acts as an <strong>agonist at <MathTex tex="5\text{-HT}_4" /> receptors</strong>, and antagonizes <strong><MathTex tex="5\text{-HT}_3" /> receptors</strong>.
                  </li>
                  <li>
                    <strong>Motility Actions:</strong> Increases lower oesophageal sphincter tone by ~17 mmHg, relaxes the pyloric sphincter, enhances antral contractions, and accelerates gastroduodenal transit. It has <strong>zero effect on gastric acid secretion or gastric pH</strong>.
                  </li>
                  <li>
                    <strong>Adverse Effects:</strong> Extrapyramidal reactions (oculogyric crisis, dystonia), hyperprolactinaemia, hypotension and dysrhythmias on rapid IV injection, and <strong>inhibition of plasma pseudocholinesterase</strong> (prolonging suxamethonium apnea).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Domperidone:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> Peripheral <MathTex tex="D_2" /> receptor antagonist; increases LOS tone and accelerates gastric emptying. Does not cross the BBB, minimizing central EPS.
                  </li>
                  <li>
                    <strong>Adverse Effects:</strong> Hyperprolactinaemia. <strong>Intravenous formulations were withdrawn worldwide</strong> due to serious ventricular dysrhythmias, QTc prolongation, and cardiac arrest.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Cisapride:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> <MathTex tex="5\text{-HT}_4" /> receptor agonist stimulating acetylcholine release at the myenteric plexus.
                  </li>
                  <li>
                    <strong>Adverse Effects:</strong> <strong>Withdrawn from clinical practice</strong> due to cardiac <MathTex tex="I_{Kr}" /> channel blockade causing <strong>QTc prolongation, VT, VF, and fatal Torsades de Pointes</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Motilin */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Motilin Receptor Agonists (Macrolides)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Erythromycin:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> Direct structural agonist at <strong>motilin receptors</strong> on smooth muscle cells and enteric neurons of the gastric antrum and proximal duodenum. Induces propagating contractions mimicking Phase III of the physiological <strong>Migrating Motor Complex (MMC)</strong>, accelerating gastric emptying.
                  </li>
                  <li>
                    <strong>Adverse Effects:</strong> Abdominal cramping, diarrhoea, down-regulation of motilin receptors with prolonged use, <strong>dose-dependent QTc prolongation</strong>, and <strong>potent inhibition of CYP3A4 and P-glycoprotein</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 3. AChE Inhibitors */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Acetylcholinesterase (AChE) Inhibitors
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Neostigmine:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> Reversibly inhibits acetylcholinesterase, accumulating acetylcholine at the enteric myenteric plexus to stimulate colonic and small bowel motility (used clinically for <strong>Ogilvie&apos;s syndrome / acute colonic pseudo-obstruction</strong>).
                  </li>
                  <li>
                    <strong>Adverse Effects:</strong> Muscarinic toxicity: severe sinus bradycardia, hypotension, bronchospasm, hypersalivation, and violent colonic cramps.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ap-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix (Antiemetics vs. Prokinetics)
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Agent</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Receptor / Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prokinetic Activity?</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Lower Oesophageal Sphincter (LOS) Tone</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Gastric Emptying Rate</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Adverse Effects &amp; Exam Highlights</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Benzamide</td>
                <td className="p-3.5">Metoclopramide</td>
                <td className="p-3.5"><MathTex tex="D_2" /> block, <MathTex tex="5\text{-HT}_4" /> agonism, <MathTex tex="5\text{-HT}_3" /> block</td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Marked)</td>
                <td className="p-3.5">Increases (~17 mmHg)</td>
                <td className="p-3.5">Accelerates emptying</td>
                <td className="p-3.5">Extrapyramidal symptoms (oculogyric crisis), hyperprolactinaemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Peripheral <MathTex tex="D_2" /> Blocker</td>
                <td className="p-3.5">Domperidone</td>
                <td className="p-3.5">Peripheral <MathTex tex="D_2" /> receptor block</td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Moderate)</td>
                <td className="p-3.5">Increases tone</td>
                <td className="p-3.5">Accelerates emptying</td>
                <td className="p-3.5">Hyperprolactinaemia; <strong>IV banned</strong> due to lethal arrhythmias</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Serotonin Blocker</td>
                <td className="p-3.5">Ondansetron</td>
                <td className="p-3.5"><MathTex tex="5\text{-HT}_3" /> receptor antagonist</td>
                <td className="p-3.5">NO (None)</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect (causes constipation)</td>
                <td className="p-3.5">Headache, <strong>QTc prolongation</strong>; <strong>zero EPS</strong></td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Antihistamine</td>
                <td className="p-3.5">Cyclizine</td>
                <td className="p-3.5"><MathTex tex="H_1" /> and <MathTex tex="M_1\text{–}M_3" /> antagonist</td>
                <td className="p-3.5">NO</td>
                <td className="p-3.5">Increases tone</td>
                <td className="p-3.5">Minimal / delays transit</td>
                <td className="p-3.5">Sedation, anticholinergic effects, <strong>tachycardia</strong></td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Antimuscarinic</td>
                <td className="p-3.5">Hyoscine</td>
                <td className="p-3.5">Muscarinic (<MathTex tex="M_1\text{–}M_3" />) antagonist</td>
                <td className="p-3.5">NO (Inhibits)</td>
                <td className="p-3.5">Decreases tone</td>
                <td className="p-3.5">Profoundly delays emptying</td>
                <td className="p-3.5">Central anticholinergic syndrome, dry mouth</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]"><MathTex tex="NK_1" /> Blocker</td>
                <td className="p-3.5">Aprepitant</td>
                <td className="p-3.5"><MathTex tex="NK_1" /> receptor (Substance P)</td>
                <td className="p-3.5">NO</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">Fatigue, hiccups, CYP3A4 interactions</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Macrolide</td>
                <td className="p-3.5">Erythromycin</td>
                <td className="p-3.5">Motilin receptor agonist</td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Potent)</td>
                <td className="p-3.5">Minor / variable</td>
                <td className="p-3.5">Forcefully accelerates (MMC III)</td>
                <td className="p-3.5">Abdominal cramps, diarrhoea, QTc prolongation, <strong>CYP3A4 block</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER EXAM PITFALLS */}
      <section id="ap-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls and Tips Summary
        </h4>
        <p>
          Examiner reports from primary and conjoint Master of Medicine / Specialty Committee in Anaesthesiology examinations repeatedly reveal major candidate errors across emesis and motility pharmacology:
        </p>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Acid Aspiration Prophylaxis with Antiemesis
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates frequently write long essays on antiemetic agents (e.g., ondansetron, cyclizine, droperidol) when asked to classify <strong>drugs commonly used for acid aspiration prophylaxis</strong>.
            </li>
            <li>
              <strong>The Truth:</strong> Antiemetics do <strong>not</strong> decrease gastric volume or increase pH. Aspiration prophylaxis is strictly composed of:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Gastrointestinal stimulants/prokinetics:</strong> Metoclopramide.
                </li>
                <li>
                  <strong>Gastric acid secretion inhibitors:</strong> Ranitidine (<MathTex tex="H_2" /> blocker) and Omeprazole (PPI).
                </li>
                <li>
                  <strong>Non-particulate antacids:</strong> 0.3 M Sodium Citrate (30 mL).
                </li>
              </ol>
            </li>
            <li>
              <strong>Examiners&apos; Explicit Note:</strong> Erythromycin is a prokinetic, NOT an agent for acid aspiration prophylaxis.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Claiming Metoclopramide Alters Gastric Acidity or Volume
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates regularly state that metoclopramide &ldquo;neutralizes gastric acid,&rdquo; &ldquo;reduces gastric acid secretion,&rdquo; or &ldquo;acts as an antacid&rdquo;.
            </li>
            <li>
              <strong>The Absolute Truth:</strong> Metoclopramide has ZERO effect on gastric acid secretion, gastric volume secretion, or gastric pH. Its entire benefit in aspiration prophylaxis is mechanical: it <strong>increases lower oesophageal sphincter tone by ~17 mmHg</strong>, relaxes the pylorus, and accelerates the forward emptying of existing gastric contents into the duodenum.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Systematically Compare Metoclopramide vs. Ondansetron
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback (April 2026 Paper):</strong> Candidates struggled when asked to <strong>compare and contrast the side effects of metoclopramide and ondansetron</strong>. Most candidates merely listed individual points rather than structuring similarities and differences.
            </li>
            <li>
              <strong>Key Distinctions Required for Full Marks:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Contrasting Extrapyramidal Symptoms:</strong> Metoclopramide crosses the blood-brain barrier and precipitates <strong>dystonias, akathisia, parkinsonism, and oculogyric crises</strong> via central striatal <MathTex tex="D_2" /> blockade; ondansetron <strong>never causes extrapyramidal symptoms</strong>.
                </li>
                <li>
                  <strong>Contrasting Endocrine Actions:</strong> Metoclopramide blocks pituitary <MathTex tex="D_2" /> receptors, causing <strong>hyperprolactinaemia, galactorrhoea, gynaecomastia, and menstrual irregularities</strong>; ondansetron is completely endocrine-neutral.
                </li>
                <li>
                  <strong>Contrasting Motility Actions:</strong> Metoclopramide is a <strong>prokinetic accelerating gastric emptying</strong>; ondansetron <strong>delays colonic transit and causes constipation</strong>.
                </li>
                <li>
                  <strong>Contrasting Neurological Features:</strong> Ondansetron characteristically causes <strong>headaches</strong>; metoclopramide causes <strong>sedation, drowsiness, or motor agitation</strong>.
                </li>
                <li>
                  <strong>Shared Cardiovascular Toxicity:</strong> Both drugs can provoke cardiac arrhythmias—ondansetron causes <strong>dose-dependent QTc prolongation and Torsades de Pointes</strong>; rapid IV metoclopramide causes <strong>hypotension, acute heart block, severe bradycardia, or cardiac arrest</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misattributing Receptors and Anatomical Sites
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates frequently confuse <strong><MathTex tex="D_1" /> with <MathTex tex="D_2" /></strong>, <strong><MathTex tex="H_1" /> with <MathTex tex="H_2" /></strong>, or describe ondansetron as an &ldquo;antihistamine&rdquo; or &ldquo;dopamine blocker&rdquo;.
            </li>
            <li>
              <strong>Rules for the Viva:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>Emesis is mediated by <MathTex tex="D_2" />, NOT <MathTex tex="D_1" />.</li>
                <li>Antiemetic antihistamines act at <MathTex tex="H_1" />, NOT <MathTex tex="H_2" /> (<MathTex tex="H_2" /> receptors are on gastric parietal cells and cardiac myocytes).</li>
                <li>Ondansetron is strictly a <MathTex tex="5\text{-HT}_3" /> antagonist.</li>
                <li>
                  Always state that the <strong>CTZ lies in the area postrema on the floor of the fourth ventricle outside the blood-brain barrier</strong>, while the <strong>vomiting centre is located in the lateral reticular formation of the medulla</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Ineffective Settings for Ondansetron
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Recommending ondansetron for motion sickness or vestibular vertigo.
            </li>
            <li>
              <strong>The Truth:</strong> <MathTex tex="5\text{-HT}_3" /> receptors are <strong>not involved in vestibular-labyrinthine pathways</strong>. Ondansetron is <strong>completely ineffective for motion sickness</strong>. Motion sickness is driven by <MathTex tex="H_1" /> and <MathTex tex="M_1" /> receptors; therefore, <strong>cyclizine, promethazine, or hyoscine</strong> are the drugs of choice.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AntiemeticsProkineticsPyqSection />
    </div>
  );
}
