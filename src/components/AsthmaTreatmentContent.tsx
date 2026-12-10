import React from 'react';
import { MathTex } from './MathTex';
import { AsthmaTreatmentPyqSection } from './AsthmaTreatmentPyqSection';

export function AsthmaTreatmentContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 19
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Asthma Treatment
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="at-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Anti-asthma drugs
          </strong>{' '}
          are a diverse group of pharmacological agents administered to prevent, relieve, or reverse the pathophysiology of bronchial asthma—a chronic inflammatory disorder of the conducting airways characterized by{' '}
          <strong>
            paroxysmal airway hyperresponsiveness, reversible bronchoconstriction, chronic mucosal inflammation, and excessive mucous secretion
          </strong>
          .
        </p>
        <p>
          At a functional and exam-classification level, these drugs are divided into:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Bronchodilators (&ldquo;Relievers&rdquo; / Symptomatic Agents):</strong> Drugs that acutely reduce bronchomotor tone and reverse airflow obstruction by acting directly on airway smooth muscle or autonomic effector pathways.
          </li>
          <li>
            <strong>Anti-Inflammatory Agents (&ldquo;Controllers&rdquo; / &ldquo;Preventers&rdquo;):</strong> Drugs that suppress airway mucosal inflammation, decrease microvascular permeability and transudate oedema, prevent inflammatory mediator release, and modify airway remodeling without exerting any direct relaxant action on bronchial smooth muscle.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="at-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms of Action, Examples &amp; Side Effects
        </h4>

        {/* Anti-Asthma Pharmacotherapy Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 310"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of anti-asthma pharmacotherapy into bronchodilators (relievers) and anti-inflammatory agents (preventers)"
          >
            <defs>
              <marker id="at-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="230" y="6" width="380" height="36" rx="8" fill="#1E3A8A" />
            <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ANTI-ASTHMA PHARMACOTHERAPY
            </text>

            <line x1="420" y1="42" x2="420" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="255" y1="56" x2="665" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="255" y1="56" x2="255" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#at-cls-arr)" />
            <line x1="665" y1="56" x2="665" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#at-cls-arr)" />

            {/* Bronchodilators */}
            <rect x="14" y="74" width="482" height="44" rx="8" fill="#1D4ED8" />
            <text x="255" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">BRONCHODILATORS</text>
            <text x="255" y="109" textAnchor="middle" fill="#DBEAFE" fontSize="10">(&ldquo;Relievers&rdquo; / Direct Smooth Muscle Relaxation)</text>

            <line x1="255" y1="118" x2="255" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#at-cls-arr)" />
            <line x1="90" y1="134" x2="420" y2="134" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="90" y1="134" x2="90" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#at-cls-arr)" />
            <line x1="420" y1="134" x2="420" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#at-cls-arr)" />

            <rect x="14" y="152" width="152" height="146" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="90" y="176" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">&beta;&#x2082;-Agonists</text>
            <text x="90" y="196" textAnchor="middle" fill="#475569" fontSize="10">(SABA / LABA)</text>
            <text x="90" y="226" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Salbutamol,</text>
            <text x="90" y="242" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Salmeterol</text>

            <rect x="179" y="152" width="152" height="146" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="255" y="176" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Muscarinic</text>
            <text x="255" y="192" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Antagonists</text>
            <text x="255" y="210" textAnchor="middle" fill="#475569" fontSize="10">(SAMA / LAMA)</text>
            <text x="255" y="238" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Ipratropium,</text>
            <text x="255" y="254" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Tiotropium</text>

            <rect x="344" y="152" width="152" height="146" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="420" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">PDE Inhibitors /</text>
            <text x="420" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Xanthines</text>
            <text x="420" y="210" textAnchor="middle" fill="#475569" fontSize="9.5">(cAMP PDE &amp; Adenosine)</text>
            <text x="420" y="238" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Aminophylline,</text>
            <text x="420" y="254" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Theophylline</text>

            {/* Anti-Inflammatory */}
            <rect x="514" y="74" width="312" height="44" rx="8" fill="#059669" />
            <text x="670" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">ANTI-INFLAMMATORY</text>
            <text x="670" y="109" textAnchor="middle" fill="#D1FAE5" fontSize="10">(&ldquo;Preventers&rdquo; / Non-Bronchodilating)</text>

            <line x1="670" y1="118" x2="670" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="590" y1="134" x2="750" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="590" y1="134" x2="590" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#at-cls-arr)" />
            <line x1="750" y1="134" x2="750" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#at-cls-arr)" />

            <rect x="514" y="152" width="150" height="146" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="589" y="176" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">Corticosteroids</text>
            <text x="589" y="194" textAnchor="middle" fill="#475569" fontSize="9.5">(Glucocorticoids)</text>
            <text x="589" y="210" textAnchor="middle" fill="#475569" fontSize="9.5">(Gene expression)</text>
            <text x="589" y="238" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Budesonide,</text>
            <text x="589" y="254" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Hydrocortisone</text>

            <rect x="676" y="152" width="150" height="146" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="751" y="174" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Leukotriene</text>
            <text x="751" y="190" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Antagonists (LTRAs)</text>
            <text x="751" y="210" textAnchor="middle" fill="#475569" fontSize="9.5">(CysLT&#x2081; Blockers)</text>
            <text x="751" y="242" textAnchor="middle" fill="#1E293B" fontSize="10.5" fontWeight="600">Montelukast</text>
          </svg>
        </div>

        {/* Rapid Recall Mnemonic Box */}
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-5 sm:p-6 space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Rapid Recall Mnemonics for Viva Voce
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>AEBA Emergency Management: The &ldquo;O-S-I-M-A-S&rdquo; Stepladder:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>O</strong> – <strong>Oxygen</strong> (titrate to <MathTex tex="\text{SpO}_2 > 94\text{–}98\%" />).
                </li>
                <li>
                  <strong>S</strong> – <strong>Salbutamol</strong> (oxygen-driven nebulization, 2.5–5 mg).
                </li>
                <li>
                  <strong>I</strong> – <strong>Ipratropium bromide</strong> (nebulized, 500 <MathTex tex="\mu\text{g}" />).
                </li>
                <li>
                  <strong>M</strong> – <strong>Magnesium sulphate</strong> (1.2–2 g IV over 20 min).
                </li>
                <li>
                  <strong>A</strong> – <strong>Aminophylline</strong> (loading dose 5 mg/kg IV over 20 min, omitted if already taking oral theophylline).
                </li>
                <li>
                  <strong>S</strong> – <strong>Steroids</strong> (Hydrocortisone 100–200 mg IV or Prednisolone 40 mg PO).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2A */}
        <div id="at-sec-2a" className="scroll-mt-6 space-y-6 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Bronchodilators (&ldquo;Relievers&rdquo;)
          </h5>

          {/* 1. Beta-2 Agonists */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. <MathTex tex="\beta_2" />-Adrenoceptor Agonists
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Bind selectively to cell-surface{' '}
                    <strong>
                      <MathTex tex="\beta_2" />-adrenergic receptors
                    </strong>{' '}
                    (a class of{' '}
                    <strong>
                      <MathTex tex="G_s" />-protein coupled receptors
                    </strong>
                    ) on bronchial smooth muscle.
                  </li>
                  <li>
                    Activation of the <MathTex tex="\alpha_s" /> subunit stimulates{' '}
                    <strong>membrane-bound adenylyl cyclase</strong> (in the presence of magnesium ions), accelerating the intracellular conversion of ATP to{' '}
                    <strong>cyclic adenosine monophosphate (cAMP)</strong>.
                  </li>
                  <li>
                    Elevated intracellular cAMP activates <strong>protein kinase A (PKA)</strong>, which phosphorylates key regulatory proteins: it inhibits{' '}
                    <strong>myosin light-chain kinase (MLCK)</strong>, activates{' '}
                    <strong>myosin light-chain phosphatase</strong>, stimulates{' '}
                    <strong>
                      <MathTex tex="\text{Na}^+/\text{Ca}^{2+}" /> exchange
                    </strong>
                    , and promotes <MathTex tex="\text{Ca}^{2+}" /> extrusion and sequestration into the sarcoplasmic reticulum.
                  </li>
                  <li>
                    The resulting reduction in free intracellular ionized calcium initiates{' '}
                    <strong>bronchial smooth muscle relaxation</strong>.
                  </li>
                  <li>
                    <strong>Secondary Non-Bronchomotor Action:</strong> Agonism at presynaptic <MathTex tex="\beta_2" />-receptors on airway mast cells{' '}
                    <strong>
                      inhibits antigen-induced exocytosis of histamine, leukotrienes, and slow-reacting substance of anaphylaxis (SRS-A)
                    </strong>
                    .
                  </li>
                </ul>
              </li>
              <li>
                <strong>Classification &amp; Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>
                      Short-Acting <MathTex tex="\beta_2" />-Agonists (SABA):
                    </strong>{' '}
                    Rapid onset (5–15 min), duration 3–6 hours. Examples: <strong>Salbutamol (Albuterol)</strong>, <strong>Terbutaline</strong>.
                  </li>
                  <li>
                    <strong>
                      Long-Acting <MathTex tex="\beta_2" />-Agonists (LABA):
                    </strong>{' '}
                    High lipid solubility with an extended non-polar lipophilic side chain that anchors the drug near the receptor site; duration <MathTex tex="\ge 12\text{ hours}" />. Examples: <strong>Salmeterol</strong>, <strong>Formoterol</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse / Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Skeletal Muscle:</strong> <strong>Fine muscle tremor</strong> (due to stimulation of somatic <MathTex tex="\beta_2" />-adrenoceptors on skeletal muscle fibres; not accompanied by altered motor strength).
                  </li>
                  <li>
                    <strong>Cardiovascular:</strong> <strong>Tachycardia and palpitations</strong> (mediated by peripheral <MathTex tex="\beta_2" />-vasodilation triggering reflex tachycardia, combined with direct <MathTex tex="\beta_1" />-inotropic and chronotropic stimulation at high doses or with intravenous administration).
                  </li>
                  <li>
                    <strong>Metabolic:</strong> <strong>Hypokalaemia</strong> (stimulation of <MathTex tex="\beta_2" />-adrenoceptors activates the membrane-bound{' '}
                    <strong>
                      <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump
                    </strong>
                    , driving an acute influx of potassium into skeletal muscle cells);{' '}
                    <strong>hyperglycaemia</strong> and elevated free fatty acids via hepatic glycogenolysis and lipolysis, stimulating secondary insulin release.
                  </li>
                  <li>
                    <strong>V/Q Mismatch &amp; Hypoxaemia:</strong> Blunts hypoxic pulmonary vasoconstriction (HPV). In areas of poorly ventilated, atelectatic lung, drug-induced vasodilation restores perfusion without ventilation, acutely increasing physiological intrapulmonary shunt and precipitating a transient fall in <MathTex tex="\text{PaO}_2" />.{' '}
                    <em>(High-yield: Always administer nebulized salbutamol driven by high-flow oxygen).</em>
                  </li>
                  <li>
                    <strong>Acid-Base:</strong> <strong>Lactic acidosis</strong> (especially with intravenous infusions) and ketosis.
                  </li>
                  <li>
                    <strong>Uterine:</strong> Tocolysis (relaxation of the gravid myometrium); crosses the placenta, predisposing to fetal tachycardia.
                  </li>
                </ul>
              </li>
            </ul>

            {/* THAMPS Mnemonic Box */}
            <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
              <p className="font-semibold text-[#D59F0F]">
                Salbutamol Adverse Profile: The &ldquo;T-H-A-M-P-S&rdquo; Mnemonic:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>T</strong> – <strong>Tremor</strong> (somatic <MathTex tex="\beta_2" /> receptor stimulation).
                </li>
                <li>
                  <strong>H</strong> – <strong>Hypokalaemia</strong> (<MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase activation).
                </li>
                <li>
                  <strong>A</strong> – <strong>Arrhythmias / Tachycardia</strong> (reflex &amp; direct <MathTex tex="\beta_1" /> action).
                </li>
                <li>
                  <strong>M</strong> – <strong>Mismatch</strong> (V/Q shunt worsening via loss of HPV).
                </li>
                <li>
                  <strong>P</strong> – <strong>Peripheral vasodilation</strong> (diastolic hypotension).
                </li>
                <li>
                  <strong>S</strong> – <strong>Sugar elevation</strong> (glycogenolysis &amp; lipolysis).
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Muscarinic Receptor Antagonists */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Muscarinic Receptor Antagonists (Anticholinergics)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Competitive antagonism of acetylcholine at{' '}
                    <strong>
                      <MathTex tex="M_3" /> muscarinic receptors
                    </strong>{' '}
                    (which are <MathTex tex="G_q" />-protein coupled) on bronchial smooth muscle and submucosal mucous glands.
                  </li>
                  <li>
                    Blocks vagally mediated efferent parasympathetic bronchoconstrictor tone and prevents the <MathTex tex="\text{IP}_3/\text{DAG}" />-mediated surge in intracellular calcium.
                  </li>
                  <li>
                    <strong>Mast Cell Interaction:</strong> May concurrently inhibit acetylcholine-induced enhancement of inflammatory mediator release from mast cells.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Chemical Characteristics:</strong> Synthetic <strong>quaternary ammonium compounds</strong>. Because they carry a permanent positive charge, they possess extremely poor lipid solubility, exhibit minimal systemic bioavailability (5% inhaled), and <strong>do not cross the blood-brain barrier</strong>.
              </li>
              <li>
                <strong>Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Short-Acting Muscarinic Antagonist (SAMA):</strong> <strong>Ipratropium bromide</strong> (onset 15–30 min, peak 1.5–2 hours, duration 4–6 hours).
                  </li>
                  <li>
                    <strong>Long-Acting Muscarinic Antagonist (LAMA):</strong> <strong>Tiotropium bromide</strong> (dissociates very slowly from <MathTex tex="M_3" /> receptors; duration &gt;24 hours).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse / Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Local Airway &amp; Oral Effects:</strong> Dry mouth, bitter/metallic or unpleasant taste (in up to 20–30% of patients), and localized pharyngeal irritation.
                  </li>
                  <li>
                    <strong>Ophthalmic Complication:</strong> If nebulized aerosol escapes the face mask and deposits directly onto the cornea, it blocks pupillary and ciliary muscarinic receptors, causing{' '}
                    <strong>mydriasis, cycloplegia (loss of accommodation), and precipitation of acute angle-closure glaucoma</strong>.
                  </li>
                  <li>
                    <strong>Absence of Classical Anticholinergic Toxicity:</strong> Unlike tertiary amines (atropine, hyoscine), inhaled ipratropium{' '}
                    <strong>does not produce central anticholinergic syndrome, urinary retention, or systemic tachycardia</strong> at standard inhaled doses. Does not alter the viscosity or volume of bronchial secretions or impair mucociliary clearance.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 3. Methylxanthines */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Methylxanthines / Phosphodiesterase (PDE) Inhibitors
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong> Multi-target cellular mechanism:
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Non-Selective Inhibition of Cyclic Nucleotide Phosphodiesterases (PDE):</strong> Inhibits the magnesium-dependent phosphodiesterases (principally PDE3, PDE4, and PDE5) responsible for degrading cAMP and cGMP, leading to intracellular cAMP accumulation. This pathway acts{' '}
                    <strong>
                      synergistically with <MathTex tex="\beta_2" />-agonists
                    </strong>
                    , which stimulate cAMP production via adenylyl cyclase.
                  </li>
                  <li>
                    <strong>Adenosine Receptor Antagonism:</strong> Competitively blocks{' '}
                    <strong>
                      adenosine <MathTex tex="A_1" /> and <MathTex tex="A_{2B}" /> receptors
                    </strong>
                    , preventing adenosine-mediated bronchoconstriction and halting mast-cell degranulation.
                  </li>
                  <li>
                    <strong>Intracellular Calcium Interference:</strong> Directly inhibits the inward flux of <MathTex tex="\text{Ca}^{2+}" /> across smooth muscle sarcolemma.
                  </li>
                  <li>
                    <strong>Extrabronchial Actions:</strong> <strong>Improves diaphragmatic contractility</strong> and <strong>increases the central respiratory center sensitivity to hypoxia and hypercapnia</strong>.
                  </li>
                </ol>
              </li>
              <li>
                <strong>Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Theophylline:</strong> 1,3-dimethylxanthine.
                  </li>
                  <li>
                    <strong>Aminophylline:</strong> The stable ethylenediamine salt complex containing <strong>80% anhydrous theophylline and 20% ethylenediamine</strong> (ethylenediamine confers aqueous solubility for parenteral delivery; salt factor <MathTex tex="S = 0.8" />).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Pharmacokinetic Profile &amp; Therapeutic Drug Monitoring (TDM):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Therapeutic Range:</strong> <strong>10 to 20 mg/L (<MathTex tex="\mu\text{g/mL}" />)</strong>; modern targets favor <strong>5 to 15 mg/L</strong> to minimize life-threatening toxicity.
                  </li>
                  <li>
                    <strong>Non-Linear Elimination Kinetics:</strong> Exhibits first-order elimination at therapeutic concentrations, but converts to{' '}
                    <strong>capacity-limited, saturable (zero-order) elimination kinetics at toxic levels (&gt;35 mg/L)</strong>, where small dose increments lead to disproportionate surges in plasma concentration.
                  </li>
                  <li>
                    <strong>Hepatic Metabolism:</strong> Extensively metabolised (&gt;90%) by hepatic <strong>CYP1A2</strong>. Clearance is accelerated by enzyme inducers (tobacco smoking, phenytoin, carbamazepine, barbiturates, rifampicin) and retarded by enzyme inhibitors (cimetidine, erythromycin, ciprofloxacin, propranolol).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse / Toxic Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mild / Concentration-Related (&gt;20 mg/L):</strong> Nausea, vomiting (coffee-ground emesis), anorexia, headache, restlessness, insomnia, and fine tremors.
                  </li>
                  <li>
                    <strong>Severe / Life-Threatening (&gt;35 mg/L):</strong> Intractable tachyarrhythmias (supraventricular tachycardia, ventricular tachycardia, ventricular fibrillation), <strong>intractable generalized seizures</strong> (alkyl substitution at position 1 lowers the seizure threshold), severe hypotension, hyperthermia, and profound hypokalaemia.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 4. Adjunctive & Critical Care */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              4. Adjunctive &amp; Critical Care Bronchodilators (Acute Severe Asthma)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>
                  Magnesium Sulphate (<MathTex tex="\text{MgSO}_4" />):
                </strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Mechanism:</strong> Competitively antagonizes calcium entry through{' '}
                    <strong>
                      voltage-gated <MathTex tex="L" />-type calcium channels
                    </strong>{' '}
                    on bronchial smooth muscle; inhibits acetylcholine release at the motor endplate and presynaptic parasympathetic junctions; suppresses histamine release from mast cells.
                  </li>
                  <li>
                    <strong>Dose:</strong> 1.2–2 g IV infused over 20 minutes.
                  </li>
                  <li>
                    <strong>Side Effects:</strong> Flushing, systemic hypotension, muscular weakness, loss of deep tendon reflexes, and respiratory depression at toxic concentrations.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Volatile Inhalational Anaesthetics (Sevoflurane, Isoflurane):</strong>
                <ul className="list-disc pl-5 mt-1.5">
                  <li>
                    <strong>Mechanism:</strong> Directly relax bronchial smooth muscle by depleting intracellular calcium stores and attenuating vagal reflex bronchoconstriction; indicated for life-threatening, refractory status asthmaticus.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intravenous Ketamine:</strong>
                <ul className="list-disc pl-5 mt-1.5">
                  <li>
                    <strong>Mechanism:</strong> Non-competitive <strong>NMDA receptor antagonist</strong> that enhances central sympathetic catecholamine outflow and directly relaxes bronchial smooth muscle.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* 2B */}
        <div id="at-sec-2b" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Anti-Inflammatory Agents (&ldquo;Controllers / Preventers&rdquo;)
          </h5>

          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] text-[#231F20] dark:text-[#FFFFFF]">
            <p>
              <strong className="text-[#D59F0F]">High-Yield Exam Core:</strong> These agents have{' '}
              <strong>zero direct relaxant action on bronchial smooth muscle</strong>.
            </p>
          </div>

          {/* 1. Corticosteroids */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Corticosteroids (Glucocorticoids)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Lipophilic glucocorticoid molecules diffuse across the target cell plasma membrane and bind with high affinity to <strong>cytosolic glucocorticoid receptors (GR)</strong>.
                  </li>
                  <li>
                    The drug-receptor complex dissociates from heat-shock proteins and <strong>translocates into the nucleus</strong>, where it binds to specific palindromic DNA sequences known as <strong>Glucocorticoid Response Elements (GRE)</strong>.
                  </li>
                  <li>
                    <strong>Transactivation:</strong> Increases gene transcription of anti-inflammatory proteins, notably <strong>lipocortin-1 (annexin A1)</strong>. Lipocortin-1 directly inhibits{' '}
                    <strong>
                      phospholipase <MathTex tex="A_2" /> (<MathTex tex="\text{PLA}_2" />)
                    </strong>
                    , preventing the cleavage of membrane phospholipids into arachidonic acid and halting downstream synthesis of bronchoconstricting prostaglandins and leukotrienes.
                  </li>
                  <li>
                    <strong>Transrepression:</strong> Inactivates pro-inflammatory transcription factors (e.g., NF-<MathTex tex="\kappa" />B, AP-1), potently suppressing gene expression of pro-inflammatory cytokines (IL-1, IL-2, IL-3, IL-4, IL-5, TNF-<MathTex tex="\alpha" />), granulocyte-macrophage colony-stimulating factor (GM-CSF), and inducible nitric oxide synthase (iNOS).
                  </li>
                  <li>
                    <strong>Reversal of Tachyphylaxis:</strong> Upregulates and restores cell-surface <MathTex tex="\beta_2" />-adrenoceptor density and coupling efficiency, reversing <MathTex tex="\beta_2" />-agonist desensitisation.
                  </li>
                  <li>
                    <strong>Biological Latency:</strong> Because it relies on altered mRNA transcription and protein synthesis, the onset of clinical anti-inflammatory action requires <strong>6 to 8 hours</strong> following parenteral administration.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Classification &amp; Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Inhaled Corticosteroids (ICS):</strong> High topical potency with high first-pass hepatic clearance. Examples: <strong>Budesonide</strong>, <strong>Fluticasone propionate</strong>, <strong>Beclometasone dipropionate</strong>.
                  </li>
                  <li>
                    <strong>Systemic Corticosteroids (Oral / IV):</strong> Examples: <strong>Hydrocortisone</strong> (IV, short half-life, significant mineralocorticoid action), <strong>Prednisolone</strong> (oral, intermediate potency), <strong>Dexamethasone</strong> (potent, pure glucocorticoid lacking mineralocorticoid activity).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse / Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Local Complications (ICS):</strong> <strong>Oropharyngeal candidiasis (thrush)</strong> (due to local immunosuppression), <strong>dysphonia</strong> (myopathy of the laryngeal adductor muscles), cough, and paradoxical bronchospasm.{' '}
                    <em>(Reduced by using a spacer device and mouth rinsing after inhalation).</em>
                  </li>
                  <li>
                    <strong>Systemic Complications (High-dose ICS / Systemic Therapy):</strong> Suppression of the hypothalamic-pituitary-adrenal (HPA) axis, Cushingoid habitus,{' '}
                    <strong>impaired glucose tolerance / hyperglycaemia</strong> (stimulated gluconeogenesis and peripheral insulin resistance), fluid retention and hypertension, skin atrophy, accelerated osteoporosis and bone fractures (impaired calcium absorption), increased risk of peptic ulceration, posterior subcapsular cataracts, and growth retardation in children.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. LTRAs */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Leukotriene Receptor Antagonists (LTRAs)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Selective, competitive antagonists at the{' '}
                    <strong>
                      cysteinyl leukotriene 1 (<MathTex tex="\text{CysLT}_1" />) receptor
                    </strong>{' '}
                    located on respiratory smooth muscle and vascular endothelial cells.
                  </li>
                  <li>
                    Blocks the binding of inflammatory cysteinyl leukotrienes (<MathTex tex="\text{LTC}_4, \text{LTD}_4, \text{LTE}_4" />)—which are potent end-products of the 5-lipoxygenase pathway that are roughly 1000 times more potent than histamine in inducing bronchospasm, mucous hypersecretion, and microvascular transudation.
                  </li>
                  <li>
                    Effective in <strong>aspirin/NSAID-exacerbated respiratory disease (AERD)</strong>, where cyclooxygenase inhibition diverts arachidonic acid entirely down the 5-lipoxygenase pathway.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Montelukast</strong>, <strong>Zafirlukast</strong>.
              </li>
              <li>
                <strong>Adverse / Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Headache, abdominal pain, dyspepsia, hyperkinesia/neuropsychiatric changes (abnormal dreams, insomnia, agitation).
                  </li>
                  <li>
                    <strong>Eponymous Syndrome:</strong> Rare association with <strong>Churg-Strauss Syndrome (Eosinophilic Granulomatosis with Polyangiitis [EGPA])</strong>, characterized by eosinophilia, pulmonary infiltrates, and systemic vasculitis (often unmasked during systemic steroid taper).
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 3. Mast Cell Stabilizers */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Mast Cell Stabilizers (Chromones)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Alter transmembrane chloride channel conductance in mast cells, preventing membrane destabilization, calcium influx, and degranulation following antigen challenge. They are <strong>purely prophylactic</strong> (ineffective once bronchospasm has commenced).
              </li>
              <li>
                <strong>Examples:</strong> <strong>Sodium cromoglicate</strong>, <strong>Nedocromil sodium</strong>.
              </li>
              <li>
                <strong>Adverse Effects:</strong> Bitter taste, transient throat irritation, bronchospasm, and hypersensitivity rash.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="at-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix for Rapid Revision
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Drug</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Molecular Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Pharmacological Action</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Direct Bronchodilator?</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Key Adverse Effects</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">High-Yield Exam Distinctions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">SABA</td>
                <td className="p-3.5">Salbutamol</td>
                <td className="p-3.5">
                  <MathTex tex="\beta_2" />-Adrenoceptor (<MathTex tex="G_s" />)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> cAMP <MathTex tex="\rightarrow" /> PKA <MathTex tex="\rightarrow \downarrow \text{Ca}^{2+}" />
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Potent &amp; Rapid)</td>
                <td className="p-3.5">Tremor, tachycardia, hypokalaemia, lactic acidosis</td>
                <td className="p-3.5">
                  Blunts HPV (worsens shunt; <strong>give driven by <MathTex tex="\text{O}_2" /></strong>)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">LABA</td>
                <td className="p-3.5">Salmeterol</td>
                <td className="p-3.5">
                  <MathTex tex="\beta_2" />-Adrenoceptor (<MathTex tex="G_s" />)
                </td>
                <td className="p-3.5">
                  Prolonged <MathTex tex="\uparrow" /> cAMP (&gt;12 h)
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Sustained)</td>
                <td className="p-3.5">Tachycardia, tolerance / downregulation</td>
                <td className="p-3.5">Lipophilic tail anchors to exosite; not for acute attacks</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">SAMA</td>
                <td className="p-3.5">Ipratropium</td>
                <td className="p-3.5">
                  <MathTex tex="M_3" /> Receptor (<MathTex tex="G_q" />)
                </td>
                <td className="p-3.5">Blocks vagal reflex bronchospasm</td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">YES (Moderate)</td>
                <td className="p-3.5">
                  Dry mouth, <strong>mydriasis / glaucoma if in eye</strong>
                </td>
                <td className="p-3.5">
                  Quaternary ammonium; <strong>does not cross BBB</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Xanthine</td>
                <td className="p-3.5">Aminophylline</td>
                <td className="p-3.5">Non-selective PDE &amp; Adenosine</td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> cAMP; mast cell stabilization
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">
                  YES (Synergistic with <MathTex tex="\beta_2" />)
                </td>
                <td className="p-3.5">Arrhythmias, seizures, nausea, vomiting</td>
                <td className="p-3.5">Narrow therapeutic index (10–20 mg/L); zero-order kinetics</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">ICS</td>
                <td className="p-3.5">Budesonide</td>
                <td className="p-3.5">Cytosolic Glucocorticoid Receptor</td>
                <td className="p-3.5">
                  Modulates gene transcription (<MathTex tex="\uparrow" /> lipocortin)
                </td>
                <td className="p-3.5">NO (Anti-inflammatory only)</td>
                <td className="p-3.5">Oropharyngeal thrush, dysphonia, HPA suppression</td>
                <td className="p-3.5">
                  Restores <MathTex tex="\beta_2" />-adrenoceptors; <strong>6–8 h latency</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">LTRA</td>
                <td className="p-3.5">Montelukast</td>
                <td className="p-3.5">
                  <MathTex tex="\text{CysLT}_1" /> Receptor
                </td>
                <td className="p-3.5">
                  Blocks <MathTex tex="\text{LTC}_4/\text{D}_4/\text{E}_4" /> actions
                </td>
                <td className="p-3.5">NO (Prevents spasm/oedema)</td>
                <td className="p-3.5">Headache, GI upset, Churg-Strauss unmasking</td>
                <td className="p-3.5">Oral administration; excellent in aspirin-induced asthma</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER EXAM PITFALLS */}
      <section id="at-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls and Tips Summary
        </h4>
        <p>
          Examiner reports from Part I (Specialty Committee in Anaesthesiology and Master of Medicine) repeatedly reveal classic candidate failures in respiratory pharmacology:
        </p>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Failing to Categorize Anti-Asthma Drugs into Two Broad Conceptual Groups
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Mistake:</strong> &ldquo;Most candidates were able to list down the common drugs used to treat asthma but only few had categorised the drugs into two broad groups i.e. bronchodilators and anti-inflammatories. This was to ascertain whether the candidates knew the underlying concept of asthma pharmacotherapy.&rdquo;
            </li>
            <li>
              <strong>Full-Mark Structure:</strong> Always open your answer by segregating drugs into <strong>Bronchodilators (Relievers)</strong> and <strong>Anti-Inflammatories (Controllers)</strong> before detailing individual pharmacological classes.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Stating that Steroids or Leukotriene Antagonists &ldquo;Cause Bronchodilatation&rdquo;
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Error:</strong> candidates lost major marks by asserting that corticosteroids or montelukast directly dilate airways: &ldquo;Many candidates included steroids in their answer. Steroids do NOT cause bronchodilatation, it may reduce the inflammatory effect but do not have any direct action on the smooth muscle of the bronchial tree. Similarly, montelukast (leukotriene receptor antagonist) and other mast cell stabilizers do NOT have any direct action on bronchomotor tone.&rdquo;
            </li>
            <li>
              <strong>The Truth:</strong> Glucocorticoids reduce mucosal oedema, prevent inflammatory exudation, and upregulate <MathTex tex="\beta_2" />-receptors, but have <strong>zero direct action on smooth muscle resting tone</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Confusing G-Protein Coupling Mechanisms for Salbutamol
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fact:</strong> Salbutamol acts strictly via <strong><MathTex tex="G_s" /></strong> (stimulating adenylyl cyclase and cAMP), whereas <MathTex tex="G_i" /> inhibits adenylyl cyclase, and <MathTex tex="G_q" /> activates phospholipase C.
            </li>
            <li>
              <strong>Budesonide Specificity:</strong> For budesonide, examiners awarded marks for detailing the <strong>arachidonic acid pathway, intracellular cytoplasmic receptor binding, nuclear translocation, lipocortin induction, and <MathTex tex="\beta_2" />-receptor upregulation</strong>. For side effects, candidates scored poorly by omitting <strong>local unwanted effects (oral thrush, dysphonia, paradoxical bronchospasm)</strong> compared to systemic complications.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Overlooking Hypoxic Pulmonary Vasoconstriction (HPV) Inhibition by Salbutamol
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mechanism:</strong> Salbutamol relaxes vascular smooth muscle in pulmonary capillaries, abolishing physiological hypoxic pulmonary vasoconstriction.
            </li>
            <li>
              <strong>Clinical Consequence:</strong> Perfusion of unventilated alveoli increases the intrapulmonary shunt fraction, resulting in an <strong>acute, paradoxical drop in <MathTex tex="\text{PaO}_2" /></strong>. In examinations, always state that <strong>high-dose nebulized salbutamol must be driven by high-flow 100% oxygen</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Theophylline Kinetics, Toxicity, and Drug Interactions
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Kinetics:</strong> At therapeutic levels (10–20 mg/L), elimination is first-order; at high levels (&gt;35 mg/L), enzymes saturate, converting clearance to <strong>zero-order kinetics</strong>.
            </li>
            <li>
              <strong>Interactions:</strong> hepatic enzyme induction versus inhibition with theophylline.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Enzyme Inducers (e.g., tobacco smoke, carbamazepine, phenytoin, rifampicin)</strong> <MathTex tex="\rightarrow" /> accelerate clearance, reducing theophylline levels.
                </li>
                <li>
                  <strong>Enzyme Inhibitors (e.g., cimetidine, erythromycin, ciprofloxacin)</strong> <MathTex tex="\rightarrow" /> decrease clearance, causing toxic accumulation.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AsthmaTreatmentPyqSection />
    </div>
  );
}
