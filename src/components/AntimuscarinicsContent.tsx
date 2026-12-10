import React from 'react';
import { MathTex } from './MathTex';
import { AntimuscarinicsPyqSection } from './AntimuscarinicsPyqSection';

export function AntimuscarinicsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 24
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antimuscarinics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="am-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Physiology
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Antimuscarinic agents</strong> (also termed <strong>parasympatholytics</strong> or <strong>muscarinic receptor antagonists</strong>) are drugs that act as <strong>competitive, reversible antagonists of acetylcholine (ACh) at muscarinic acetylcholine receptors (mAChRs)</strong>.
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Anatomical Sites of Muscarinic Receptors
          </h5>
          <p>
            Muscarinic receptors are seven-transmembrane G-protein-coupled receptors (GPCRs) located at:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Postganglionic Parasympathetic Target Tissues:</strong> Effector cells of the autonomic nervous system, including the sinoatrial and atrioventricular nodes of the heart, bronchial smooth muscle and glands, gastrointestinal smooth muscle and secretory glands, the urinary bladder detrusor and sphincter, and the ciliary body and iris sphincter of the eye.
            </li>
            <li>
              <strong>Sympathetic Postganglionic Target Tissues:</strong> Specifically, <strong>eccrine sweat glands</strong>, which are anatomically sympathetic but neurochemically cholinergic.
            </li>
            <li>
              <strong>Central Nervous System (CNS):</strong> Cortical, subcortical, vestibular, and brainstem neurons, where they modulate cognition, arousal, extrapyramidal motor control, and emesis.
            </li>
          </ol>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 295"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Postganglionic muscarinic receptor architecture comparing M1, M2, and M3 receptors"
            >
              <defs>
                <marker id="amc-arch-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                </marker>
              </defs>

              <rect x="170" y="6" width="500" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                POSTGANGLIONIC MUSCARINIC RECEPTOR ARCHITECTURE
              </text>

              <line x1="420" y1="42" x2="420" y2="56" stroke="#1E3A8A" strokeWidth="2" />
              <line x1="145" y1="56" x2="695" y2="56" stroke="#1E3A8A" strokeWidth="2" />
              <line x1="145" y1="56" x2="145" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-arch-arr)" />
              <line x1="420" y1="56" x2="420" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-arch-arr)" />
              <line x1="695" y1="56" x2="695" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-arch-arr)" />

              {/* M1 */}
              <rect x="14" y="76" width="262" height="206" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <rect x="14" y="76" width="262" height="52" rx="10" fill="#D97706" />
              <text x="145" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">M&#x2081; RECEPTOR</text>
              <text x="145" y="112" textAnchor="middle" fill="#FEF3C7" fontSize="10.5" fontWeight="600">G&#x71;-Protein-Coupled</text>
              <text x="145" y="124" textAnchor="middle" fill="#FEF3C7" fontSize="9.5">(PLC &rarr; &uarr;IP&#x2083; / &uarr;DAG / &uarr;Ca&sup2;&plus;)</text>
              <text x="26" y="154" fill="#92400E" fontSize="11" fontWeight="700">Location:</text>
              <text x="26" y="172" fill="#1E293B" fontSize="11">Gastric parietal cells, autonomic</text>
              <text x="26" y="188" fill="#1E293B" fontSize="11">ganglia, CNS.</text>
              <text x="26" y="218" fill="#92400E" fontSize="11" fontWeight="700">Functional Effect:</text>
              <text x="26" y="236" fill="#1E293B" fontSize="11">Gastric acid secretion,</text>
              <text x="26" y="252" fill="#1E293B" fontSize="11">ganglionic excitation.</text>

              {/* M2 */}
              <rect x="289" y="76" width="262" height="206" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <rect x="289" y="76" width="262" height="52" rx="10" fill="#1D4ED8" />
              <text x="420" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">M&#x2082; RECEPTOR</text>
              <text x="420" y="112" textAnchor="middle" fill="#DBEAFE" fontSize="10.5" fontWeight="600">G&#x1D62;-Protein-Coupled</text>
              <text x="420" y="124" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">(Inhibits AC &rarr; &darr;cAMP, opens K&plus;)</text>
              <text x="301" y="154" fill="#1E3A8A" fontSize="11" fontWeight="700">Location:</text>
              <text x="301" y="172" fill="#1E293B" fontSize="11">Myocardium (SA node, AV node,</text>
              <text x="301" y="188" fill="#1E293B" fontSize="11">atria).</text>
              <text x="301" y="218" fill="#1E3A8A" fontSize="11" fontWeight="700">Functional Effect:</text>
              <text x="301" y="236" fill="#1E293B" fontSize="11">Negative chronotropy,</text>
              <text x="301" y="252" fill="#1E293B" fontSize="11">dromotropy, and inotropy.</text>

              {/* M3 */}
              <rect x="564" y="76" width="262" height="206" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
              <rect x="564" y="76" width="262" height="52" rx="10" fill="#059669" />
              <text x="695" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">M&#x2083; RECEPTOR</text>
              <text x="695" y="112" textAnchor="middle" fill="#D1FAE5" fontSize="10.5" fontWeight="600">G&#x71;-Protein-Coupled</text>
              <text x="695" y="124" textAnchor="middle" fill="#D1FAE5" fontSize="9.5">(PLC &rarr; &uarr;IP&#x2083; / &uarr;DAG / &uarr;Ca&sup2;&plus;)</text>
              <text x="576" y="154" fill="#065F46" fontSize="11" fontWeight="700">Location:</text>
              <text x="576" y="172" fill="#1E293B" fontSize="11">Exocrine glands (salivary, bronchial,</text>
              <text x="576" y="188" fill="#1E293B" fontSize="11">sweat), smooth muscle (GI, bladder,</text>
              <text x="576" y="204" fill="#1E293B" fontSize="11">bronchial), eye (ciliary / iris).</text>
              <text x="576" y="232" fill="#065F46" fontSize="11" fontWeight="700">Functional Effect:</text>
              <text x="576" y="250" fill="#1E293B" fontSize="11">Secretions, contraction, miosis.</text>
            </svg>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="am-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification
        </h4>
        <p>
          Antimuscarinic drugs are classified according to their <strong>chemical structure (amine hierarchy)</strong> and <strong>origin</strong>, which dictates their physicochemical properties, lipid solubility, and ability to cross the blood–brain barrier (BBB) and placenta:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 285"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of antimuscarinic agents into tertiary amines and quaternary ammonium compounds"
          >
            <defs>
              <marker id="amc-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="200" y="6" width="420" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              CLASSIFICATION OF ANTIMUSCARINIC AGENTS
            </text>

            <line x1="410" y1="42" x2="410" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="58" x2="615" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="58" x2="205" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-cls-arr)" />
            <line x1="615" y1="58" x2="615" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-cls-arr)" />

            {/* Tertiary Amines */}
            <rect x="14" y="78" width="382" height="196" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
            <rect x="14" y="78" width="382" height="44" rx="10" fill="#D97706" />
            <text x="205" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">TERTIARY (3&deg;) AMINES</text>
            <text x="205" y="114" textAnchor="middle" fill="#FEF3C7" fontSize="10">(Lipophilic, uncharged; cross BBB &amp; placenta)</text>
            <text x="28" y="144" fill="#92400E" fontSize="11" fontWeight="700">&bull; Naturally Occurring Alkaloids:</text>
            <text x="42" y="164" fill="#1E293B" fontSize="11">&ndash; Atropine (dl-hyoscyamine)</text>
            <text x="42" y="182" fill="#1E293B" fontSize="11">&ndash; Hyoscine hydrobromide (Scopolamine)</text>
            <text x="28" y="210" fill="#92400E" fontSize="11" fontWeight="700">&bull; Synthetic Centrally-Acting Tertiary Amines:</text>
            <text x="42" y="230" fill="#1E293B" fontSize="11">&ndash; Benztropine, Procyclidine, Trihexyphenidyl (anti-PD)</text>
            <text x="42" y="248" fill="#1E293B" fontSize="11">&ndash; Tropicamide, Cyclopentolate (mydriatics)</text>

            {/* Quaternary Ammonium */}
            <rect x="424" y="78" width="382" height="196" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
            <rect x="424" y="78" width="382" height="44" rx="10" fill="#1D4ED8" />
            <text x="615" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">QUATERNARY (4&deg;) AMMONIUM COMPOUNDS</text>
            <text x="615" y="114" textAnchor="middle" fill="#DBEAFE" fontSize="10">(Hydrophilic, permanently charged; no BBB transit)</text>
            <text x="438" y="144" fill="#1E3A8A" fontSize="11" fontWeight="700">&bull; Synthetic / Semi-Synthetic Derivatives:</text>
            <text x="452" y="168" fill="#1E293B" fontSize="11.5">&ndash; Glycopyrronium bromide (Glycopyrrolate)</text>
            <text x="452" y="194" fill="#1E293B" fontSize="11.5">&ndash; Ipratropium bromide</text>
            <text x="452" y="220" fill="#1E293B" fontSize="11.5">&ndash; Tiotropium bromide</text>
            <text x="452" y="246" fill="#1E293B" fontSize="11.5">&ndash; Hyoscine butylbromide (Buscopan)</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
          <p className="font-semibold text-[#D59F0F]">
            Antimuscarinic Organ Effects: &ldquo;A-B-C-D-E&rdquo;
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>A</strong> – <strong>A</strong>ntisialagogue &amp; Anhydrosis (reduced saliva and sweat).
            </li>
            <li>
              <strong>B</strong> – <strong>B</strong>ronchodilation &amp; Bladder retention.
            </li>
            <li>
              <strong>C</strong> – <strong>C</strong>ardiac acceleration (tachycardia via <MathTex tex="\text{M}_2" /> block).
            </li>
            <li>
              <strong>D</strong> – <strong>D</strong>ilation of pupil (mydriasis &amp; cycloplegia).
            </li>
            <li>
              <strong>E</strong> – <strong>E</strong>sophageal &amp; Enteric slowing (ileus, reduced LOS tone).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="am-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Class-by-Class Pharmacology &amp; Drug Profiles
        </h4>

        {/* CLASS I */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 p-5 space-y-2">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class I: Tertiary (3°) Amines (Naturally Occurring Alkaloids &amp; Synthetic Derivatives)
            </h5>
            <p className="text-[#5C5852] dark:text-[#A39E93]">
              These agents are uncharged, lipid-soluble organic esters of tropic acid combined with a tertiary amine base (tropine or scopine). Because they are unionized at physiological pH, they cross lipid bilayers readily, including the <strong>blood–brain barrier and the placental barrier</strong>.
            </p>
          </div>

          {/* 1. Atropine */}
          <div className="space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Atropine (dl-Hyoscyamine)
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
              <svg
                viewBox="0 0 840 315"
                className="w-full max-w-3xl h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Atropine mechanism of competitive reversible antagonism across M1, M2, and M3 muscarinic receptors"
              >
                <defs>
                  <marker id="amc-atr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                  </marker>
                </defs>

                <rect x="190" y="6" width="460" height="36" rx="8" fill="#1E3A8A" />
                <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                  ATROPINE: MECHANISM OF RECEPTOR ANTAGONISM
                </text>

                <line x1="420" y1="42" x2="420" y2="54" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-atr-arr)" />
                <rect x="120" y="56" width="600" height="32" rx="8" fill="#F8FAFC" stroke="#94A3B8" strokeWidth="1.4" />
                <text x="420" y="77" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">
                  Racemic mixture of D- and L-hyoscyamine (L-enantiomer is biologically active)
                </text>

                <line x1="420" y1="88" x2="420" y2="104" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-atr-arr)" />
                <rect x="100" y="106" width="640" height="34" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
                <text x="420" y="128" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">
                  Competitive, reversible antagonism of Acetylcholine across M&#x2081;, M&#x2082;, and M&#x2083; receptors
                </text>

                <line x1="420" y1="140" x2="420" y2="156" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="145" y1="156" x2="695" y2="156" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="145" y1="156" x2="145" y2="172" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-atr-arr)" />
                <line x1="420" y1="156" x2="420" y2="172" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-atr-arr)" />
                <line x1="695" y1="156" x2="695" y2="172" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-atr-arr)" />

                {/* Cardiac M2 */}
                <rect x="14" y="176" width="262" height="128" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
                <rect x="14" y="176" width="262" height="34" rx="9" fill="#DC2626" />
                <text x="145" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">CARDIAC M&#x2082; BLOCKADE</text>
                <text x="26" y="232" fill="#1E293B" fontSize="11">Abolishes vagal brake on SA/AV nodes</text>
                <text x="26" y="252" fill="#991B1B" fontSize="11" fontWeight="700">&rarr; Tachycardia, &uarr; AV conduction</text>
                <text x="26" y="274" fill="#475569" fontSize="10.5">(Biphasic: low-dose bradycardia)</text>

                {/* Glandular M3 */}
                <rect x="289" y="176" width="262" height="128" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
                <rect x="289" y="176" width="262" height="34" rx="9" fill="#1D4ED8" />
                <text x="420" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">GLANDULAR M&#x2083; BLOCKADE</text>
                <text x="301" y="232" fill="#1E293B" fontSize="11">Inhibits salivary, bronchial, and</text>
                <text x="301" y="252" fill="#1E293B" fontSize="11">eccrine sweat secretions</text>
                <text x="301" y="274" fill="#1E3A8A" fontSize="11" fontWeight="700">&rarr; Antisialagogue, anhidrosis</text>

                {/* Smooth Muscle M3 */}
                <rect x="564" y="176" width="262" height="128" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
                <rect x="564" y="176" width="262" height="34" rx="9" fill="#059669" />
                <text x="695" y="198" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">SMOOTH MUSCLE M&#x2083; BLOCKADE</text>
                <text x="576" y="232" fill="#1E293B" fontSize="11">Relaxes bronchial, GI &amp; urinary muscle</text>
                <text x="576" y="252" fill="#065F46" fontSize="11" fontWeight="700">&rarr; Bronchodilation, mydriasis,</text>
                <text x="576" y="272" fill="#065F46" fontSize="11" fontWeight="700">cycloplegia, urinary retention</text>
              </svg>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Competitive, surmountable antagonist at all muscarinic receptor subtypes (<MathTex tex="\text{M}_1" /> to <MathTex tex="\text{M}_5" />).
                  </li>
                  <li>
                    Commercial atropine is a <strong>racemic mixture of D- and L-hyoscyamine</strong>, but its pharmacological activity resides almost exclusively in the <strong>L-isomer</strong>.
                  </li>
                  <li>
                    By occupying muscarinic receptors on effector cells, it blocks postganglionic parasympathetic cholinergic transmission without activating intracellular secondary messenger cascades (zero intrinsic efficacy).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentations:</em> Clear, colorless solution for injection containing <strong>0.5 mg/mL, 0.6 mg/mL</strong>, or <strong>3 mg in 10 mL (0.3 mg/mL)</strong> atropine sulfate; 0.6 mg oral tablets.
                  </li>
                  <li>
                    <em>Hemodynamically Significant Bradycardia (ACLS/Intraoperative):</em> <strong>0.5 to 1.0 mg IV bolus</strong> (repeated every 3–5 minutes up to a maximum vagolytic ceiling dose of <strong>3.0 mg in adults, equivalent to 0.04 mg/kg</strong>).
                  </li>
                  <li>
                    <em>Pediatric Vagolysis / Premedication:</em> <strong>10 to 20 mcg/kg IV/IM</strong> (minimum dose 100 mcg to prevent paradoxical bradycardia).
                  </li>
                  <li>
                    <em>Organophosphate &amp; Nerve Gas Poisoning:</em> <strong>2.0 to 4.0 mg IV initially</strong>, repeated every 5 to 10 minutes and titrated aggressively until full atropinization is achieved (clearing of bronchorrhea and bronchospasm).
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Bioavailability orally is 10% to 25%. Plasma protein binding is <strong>~50%</strong>; volume of distribution is <strong>2.0 to 4.0 L/kg</strong>. Extensively metabolized by hepatic and tissue esterases into <strong>tropine and tropic acid</strong>; <strong>94% of the dose is excreted in urine within 24 hours</strong> (partly unchanged). Systemic clearance is 70 L/hour; elimination half-life is <strong>2.5 hours</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Cardiovascular:</strong> Reversal of vagally mediated sinus bradycardia, nodal arrest, and AV block; attenuation of the oculocardiac and peritoneal traction reflexes.
                  </li>
                  <li>
                    <strong>Airway &amp; Secretions:</strong> Dilation of large and small airways with reduction of bronchial and upper airway secretions.
                  </li>
                  <li>
                    <strong>Ophthalmic:</strong> Mydriasis (pupillary dilation) and cycloplegia (ciliary muscle paralysis) for diagnostic fundoscopy.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>The Paradoxical Low-Dose Bradycardia (Bezold–Jarisch / Central Effect):</em> At low clinical doses (&lt;0.4 mg in adults or &lt;0.01 mg/kg), atropine frequently causes a <strong>transient reduction in heart rate</strong>. This occurs via{' '}
                    <strong>
                      blockade of presynaptic inhibitory <MathTex tex="\text{M}_1" /> autoreceptors on postganglionic parasympathetic nerve terminals
                    </strong>{' '}
                    (which normally inhibit acetylcholine release), thereby transiently increasing synaptic ACh outflow, or via central vagal nucleus stimulation.
                  </li>
                  <li>
                    <em>Tachycardia and Arrhythmias:</em> Excessive sinus tachycardia increases myocardial oxygen demand (<MathTex tex="\text{M}\text{V}\text{O}_2" />) and shortens diastolic coronary perfusion time, potentially unmasking myocardial ischemia in coronary artery disease.
                  </li>
                  <li>
                    <em>Central Anticholinergic Toxicity:</em> Restlessness, delirium, hallucinations, agitation, and cognitive dysfunction in elderly patients.
                  </li>
                  <li>
                    <em>Thermoregulatory Failure (Atropine Fever):</em> Complete inhibition of sweat gland function causes <strong>anhidrosis and dangerous hyperpyrexia</strong>, particularly in pediatric patients.
                  </li>
                  <li>
                    <em>Peripheral Anticholinergic Triad:</em> Severe xerostomia (dry mouth), blurred vision, and acute urinary retention via detrusor relaxation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Anticholinesterases (Neostigmine / Edrophonium):</em> Co-administered to neutralize peripheral muscarinic toxicity during reversal. However, <strong>atropine&apos;s rapid onset (30–60 seconds) is kinetically mismatched with neostigmine (peak 7–11 minutes)</strong>, causing early severe tachycardia followed by late bradycardia.
                  </li>
                  <li>
                    <em>Tricyclic Antidepressants (TCAs), Phenothiazines, Antihistamines:</em> Pharmacodynamic synergism potentiating systemic anticholinergic toxicity and postoperative delirium.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Hyoscine Hydrobromide */}
          <div className="space-y-4 pt-5 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Hyoscine Hydrobromide (Scopolamine)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Competitive antagonist at muscarinic receptors (<MathTex tex="\text{M}_1\text{–}\text{M}_5" />). Chemically, it is the <strong>ester of tropic acid and scopine</strong>.
                  </li>
                  <li>
                    Possesses an epoxide oxygen bridge across the scopine ring that confers <strong>greater lipid solubility and higher blood–brain barrier penetration than atropine</strong>, resulting in pronounced central nervous system actions.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentations:</em> Aqueous ampoules containing <strong>0.4 mg/mL</strong> (hyoscine hydrobromide); transdermal therapeutic system (patch) delivering <strong>1.0 mg over 72 hours</strong>.
                  </li>
                  <li>
                    <em>Prophylaxis of Motion Sickness &amp; PONV:</em> <strong>Transdermal patch (1 mg/72 hours)</strong> applied to the hairless post-auricular mastoid area at least 4 to 6 hours prior to stimulus.
                  </li>
                  <li>
                    <em>Premedication &amp; Sedation:</em> <strong>8 to 15 mcg/kg IV/IM (adult 0.2 to 0.4 mg)</strong>.
                  </li>
                  <li>
                    <em>Palliative Care (&ldquo;Death Rattle&rdquo;):</em> <strong>0.4 to 0.6 mg SC/IV</strong>, repeated 4- to 6-hourly to suppress refractory terminal respiratory secretions.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Oral bioavailability is poor (<strong>10% to 50%</strong>) due to first-pass metabolism. Plasma protein binding is <strong>11%</strong>; volume of distribution is <strong>2.0 L/kg</strong>. Extensively hydrolyzed by hepatic esterases into <strong>scopine and scopic acid</strong>; only 2% is excreted unchanged in urine and 5% in bile. Systemic clearance is 45 L/hour; elimination half-life is <strong>2.5 hours</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Profound Central Sedation &amp; Amnesia:</strong> Induces tranquilization, somnolence, and retrograde amnesia (&ldquo;twilight sleep&rdquo;).
                  </li>
                  <li>
                    <strong>Potent Antiemetic Effect:</strong> Blocks <MathTex tex="\text{M}_1" /> receptors in the vestibular apparatus, the solitary tract nucleus, and the vomiting center.
                  </li>
                  <li>
                    <strong>Antisialagogue:</strong> Suppresses salivary and pharyngeal secretions with <strong>3 times the potency of atropine</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Central Anticholinergic Syndrome (CAS):</strong> Highest incidence among all antimuscarinics. Characterized by confusion, delirium, visual hallucinations, ataxia, restlessness, somnolence, or coma.
                  </li>
                  <li>
                    <strong>Ocular Toxicity:</strong> Pronounced and prolonged mydriasis and cycloplegia; severe blurring of near vision and precipitous rises in intraocular pressure in patients with narrow-angle glaucoma.
                  </li>
                  <li>
                    <em>Metabolic Caution:</em> Can precipitate acute clinical porphyric crises in susceptible individuals.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Centrally Acting Depressants (Opioids, Benzodiazepines, Inhalational Anesthetics):</em> Marked synergistic CNS depression, prolonged sedation, and delayed emergence from anesthesia.
                  </li>
                  <li>
                    <em>Reversal with Physostigmine:</em> Central toxicity is reversed by <strong>physostigmine (1 to 2 mg slow IV)</strong>, a tertiary amine acetylcholinesterase inhibitor that crosses the blood–brain barrier.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS II */}
        <div className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 p-5 space-y-2">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class II: Quaternary (4°) Ammonium Compounds (Synthetic &amp; Semi-Synthetic)
            </h5>
            <p className="text-[#5C5852] dark:text-[#A39E93]">
              These agents possess a <strong>permanently charged, ionized quaternary nitrogen atom (<MathTex tex="-\text{N}^+(\text{CH}_3)_2-" /> or <MathTex tex="-\text{N}^+(\text{C}_2\text{H}_5)-" />)</strong>. Consequently, they are <strong>hydrophilic, have negligible lipid bilayer permeability, and cannot cross the intact blood–brain barrier or the placenta</strong>.
            </p>
          </div>

          {/* 1. Glycopyrronium Bromide */}
          <div className="space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Glycopyrronium Bromide (Glycopyrrolate)
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
              <svg
                viewBox="0 0 820 265"
                className="w-full max-w-3xl h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Glycopyrrolate quaternary ammonium advantage: cannot cross blood-brain barrier and restricted to peripheral tissues"
              >
                <defs>
                  <marker id="amc-gly-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                  </marker>
                </defs>

                <rect x="165" y="6" width="490" height="36" rx="8" fill="#1E3A8A" />
                <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                  GLYCOPYRROLATE: POLAR QUATERNARY AMMONIUM ADVANTAGE
                </text>

                <line x1="410" y1="42" x2="410" y2="54" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-gly-arr)" />
                <rect x="210" y="56" width="400" height="32" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
                <text x="410" y="77" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">
                  Permanently Ionized Cationic Structure [&ndash;N&plus;(CH&#x2083;)&#x2082;&ndash;]
                </text>

                <line x1="410" y1="88" x2="410" y2="104" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="205" y1="104" x2="615" y2="104" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="205" y1="104" x2="205" y2="118" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-gly-arr)" />
                <line x1="615" y1="104" x2="615" y2="118" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#amc-gly-arr)" />

                {/* Left Card */}
                <rect x="14" y="122" width="382" height="132" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
                <rect x="14" y="122" width="382" height="34" rx="10" fill="#059669" />
                <text x="205" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                  CANNOT CROSS BLOOD&ndash;BRAIN BARRIER
                </text>
                <text x="28" y="180" fill="#1E293B" fontSize="11.5">&bull; Zero central anticholinergic syndrome.</text>
                <text x="28" y="204" fill="#1E293B" fontSize="11.5">&bull; Zero central sedation or amnesia.</text>
                <text x="28" y="228" fill="#1E293B" fontSize="11.5">&bull; Maintains cooperation in Awake Fibreoptic Intubation.</text>

                {/* Right Card */}
                <rect x="424" y="122" width="382" height="132" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
                <rect x="424" y="122" width="382" height="34" rx="10" fill="#1D4ED8" />
                <text x="615" y="144" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">
                  RESTRICTED TO PERIPHERAL TISSUES
                </text>
                <text x="438" y="176" fill="#1E293B" fontSize="11">&bull; M&#x2083; Block: Potent antisialagogue (5&times; atropine; lasts 8 h);</text>
                <text x="448" y="194" fill="#1E293B" fontSize="11">reduces gastric acid volume by ~90%.</text>
                <text x="438" y="218" fill="#1E293B" fontSize="11">&bull; M&#x2082; Block: Vagolytic tachycardia (lasts 2&ndash;3 h;</text>
                <text x="448" y="236" fill="#1E293B" fontSize="11">fewer dysrhythmias than atropine).</text>
              </svg>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Synthetic quaternary ammonium competitive antagonist selective for peripheral muscarinic receptors (<MathTex tex="\text{M}_1, \text{M}_2, \text{M}_3" />).
                  </li>
                  <li>
                    Its quaternary nitrogen prevents penetration across the blood–brain barrier and the placenta, restricting its pharmacodynamic actions strictly to peripheral tissues.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentations:</em> Aqueous injection containing <strong>0.2 mg/mL (200 mcg/mL)</strong>; pre-mixed combination ampoules containing <strong>0.5 mg glycopyrronium bromide + 2.5 mg neostigmine metilsulfate per mL</strong>.
                  </li>
                  <li>
                    <em>Antagonism of Anticholinesterase-Induced Muscarinic Effects:</em> <strong>10 to 15 mcg/kg IV</strong> (or <strong>0.2 mg of glycopyrronium for every 1.0 mg of neostigmine administered</strong>; standard adult dose: <strong>0.5 mg glycopyrronium with 2.5 mg neostigmine</strong>).
                  </li>
                  <li>
                    <em>Antisialagogue Premedication (e.g., Awake Fibreoptic Intubation):</em> <strong>0.2 to 0.4 mg IV/IM (4 to 10 mcg/kg)</strong>.
                  </li>
                  <li>
                    <em>Intraoperative Vagolysis (Bradycardia):</em> <strong>0.1 to 0.2 mg IV</strong>, repeated as necessary.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Oral bioavailability is negligible (<strong>&lt;5%</strong>) due to permanent ionization. Volume of distribution is small (<strong>0.2 to 0.64 L/kg</strong>), approximating extracellular fluid. Plasma protein binding is low; <strong>redistribution is rapid (90% cleared from plasma in 5 minutes)</strong>. Unlike tertiary amines, it undergoes <strong>minimal hepatic metabolism in humans</strong>; <strong>80% to 85% is excreted unchanged in urine</strong> and 15% in bile. Clearance is 0.89 L/min; elimination half-life is <strong>0.6 to 1.1 hours</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Potent, Sustained Antisialagogue Action:</strong> <strong>Five times more potent than atropine as an antisialagogue</strong>, with an anti-secretory effect lasting up to <strong>8 hours</strong>.
                  </li>
                  <li>
                    <strong>Profound Gastric Volume Reduction:</strong> Reduces total gastric secretory volume by <strong>90% for 4 hours post-administration</strong>, decreasing pulmonary aspiration morbidity.
                  </li>
                  <li>
                    <strong>Cardiovascular Vagolysis:</strong> Reverses vagal bradycardia with <strong>significantly fewer tachyarrhythmias than atropine</strong>; vagolytic action persists for <strong>2 to 3 hours</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Severe xerostomia (dry mouth, lasting up to 8 hours).</li>
                  <li>Inhibition of eccrine sweating (mild temperature rise).</li>
                  <li>Reduction of lower esophageal sphincter (LOS) tone.</li>
                  <li>Urinary retention and detrusor hypomotility.</li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Neostigmine Pairing:</em> <strong>The optimal antimuscarinic for use with neostigmine</strong>. Its clinical onset of action (<strong>2 to 3 minutes, peak at 3–9 minutes</strong>) matches the onset and peak of neostigmine (<strong>onset 2–3 minutes, peak 7–11 minutes</strong>), preventing both initial tachycardia and late anticholinesterase-induced bradycardia.
                  </li>
                  <li>
                    <em>Chemical Incompatibility:</em> <strong>Precipitates as an insoluble salt if mixed directly in the same syringe with alkaline solutions such as thiopental sodium or diazepam</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Ipratropium & Tiotropium */}
          <div className="space-y-4 pt-5 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Ipratropium Bromide &amp; Tiotropium Bromide
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Quaternary ammonium isopropyl derivatives of atropine.</li>
                  <li>
                    Administered via the inhaled route; act as <strong>competitive antagonists at <MathTex tex="\text{M}_1, \text{M}_2, \text{M}_3" /> receptors on bronchial smooth muscle and submucosal glands</strong>.
                  </li>
                  <li>
                    Inhibition of <MathTex tex="\text{M}_3" />-receptor-coupled <MathTex tex="\text{G}_q" />-protein activation blocks phospholipase C, preventing inositol trisphosphate (<MathTex tex="\text{IP}_3" />) generation and intracellular calcium mobilization, resulting in <strong>bronchodilation and reduction of vagally mediated bronchoconstriction</strong>.
                  </li>
                  <li>
                    <em>Tiotropium Kinship:</em> Tiotropium dissociates very slowly from <MathTex tex="\text{M}_1" /> and <MathTex tex="\text{M}_3" /> receptors (conferring kinetic receptor selectivity and a <strong>24-hour duration of action</strong>), but dissociates rapidly from inhibitory <MathTex tex="\text{M}_2" /> autoreceptors.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentations:</em> Metered-dose inhalers (MDI; 20 mcg/puff) and nebulized solutions (250 mcg/mL and 500 mcg/2 mL).
                  </li>
                  <li>
                    <em>Acute Severe Asthma &amp; COPD Exacerbation:</em> <strong>500 mcg via oxygen-driven nebulizer</strong>, repeated every 4 to 6 hours (or 4–8 puffs via MDI with spacer).
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Negligible systemic absorption from bronchial mucosa or swallowed drug (&lt;1% to 2% bioavailability); systemic effects are absent at conventional clinical doses.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Relief of bronchospasm without increasing bronchial mucus viscosity or impairing mucociliary clearance.</li>
                  <li>
                    Synergistic bronchodilation when combined with <MathTex tex="\beta_2" />-adrenoceptor agonists (salbutamol).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Dry mouth, pharyngeal irritation, and bitter/metallic taste.</li>
                  <li>
                    <em>Ophthalmic Complication:</em> Acute mydriasis and precipitate angle-closure glaucoma if nebulized aerosol leaks directly into the patient&apos;s eyes via a poorly fitting face mask.
                  </li>
                  <li>Urinary hesitancy in elderly males with prostatic hypertrophy.</li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Inhaled <MathTex tex="\beta_2" />-Agonists (Salbutamol):</em> Marked pharmacodynamic synergy; simultaneous administration provides superior bronchodilation to either agent alone.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 3. Hyoscine Butylbromide */}
          <div className="space-y-4 pt-5 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Hyoscine Butylbromide (Buscopan)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action &amp; Properties:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Semi-synthetic quaternary ammonium derivative of hyoscine (containing a butyl group).</li>
                  <li>
                    <strong>Does not cross the blood–brain barrier</strong> (unlike hyoscine hydrobromide), eliminating all central sedative and amnesic properties.
                  </li>
                  <li>
                    Selectively targets <MathTex tex="\text{M}_3" /> receptors on visceral smooth muscle of the gastrointestinal, biliary, and genitourinary tracts.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>20 mg IV/IM or orally (10–20 mg 6-hourly)</strong>.
                  </li>
                  <li>
                    <em>Indications:</em> Acute abdominal and ureteric spasm; antispasmodic to facilitate endoscopic retrograde cholangiopancreatography (ERCP) and gastrointestinal endoscopy.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong> Transient tachycardia, visual accommodation disturbances, dry mouth, and urinary retention; entirely devoid of central anticholinergic syndrome.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER COMPARISON MATRIX */}
      <section id="am-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Comparison Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Metric / Property</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Atropine Sulfate</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Hyoscine Hydrobromide</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Glycopyrronium Bromide</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Ipratropium Bromide</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Chemical Class</td>
                <td className="p-3.5 align-top">Natural Tertiary (3°) Amine (tropic acid + tropine)</td>
                <td className="p-3.5 align-top">Natural Tertiary (3°) Amine (tropic acid + scopine)</td>
                <td className="p-3.5 align-top">Synthetic Quaternary (4°) Ammonium</td>
                <td className="p-3.5 align-top">Synthetic Quaternary (4°) Ammonium derivative</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Charge / Ionization</td>
                <td className="p-3.5 align-top">Unionized at body pH</td>
                <td className="p-3.5 align-top">Unionized at body pH</td>
                <td className="p-3.5 align-top">
                  <strong>Permanently Charged</strong> (cationic)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Permanently Charged</strong> (cationic)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">BBB Penetration</td>
                <td className="p-3.5 align-top">
                  <strong>Yes (Crosses readily)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes (High penetration)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>NO (Zero penetration)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>NO (Zero penetration)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Placental Transfer</td>
                <td className="p-3.5 align-top">
                  <strong>Yes (Fetal tachycardia)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes (Fetal CNS effects)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Negligible / None</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Negligible / None</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Adult Clinical Dose</td>
                <td className="p-3.5 align-top">
                  <strong>0.5 to 1.0 mg IV</strong> (Max: 3.0 mg / 0.04 mg/kg)
                </td>
                <td className="p-3.5 align-top">
                  <strong>0.2 to 0.4 mg IV/SC</strong> (Patch: 1 mg/72 hr)
                </td>
                <td className="p-3.5 align-top">
                  <strong>0.2 to 0.4 mg IV/IM</strong> (Reversal: 10–15 mcg/kg)
                </td>
                <td className="p-3.5 align-top">
                  <strong>250 to 500 mcg nebulized</strong> (MDI: 20–40 mcg)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Onset / Peak Effect</td>
                <td className="p-3.5 align-top">
                  Onset: <strong>30 to 60 seconds</strong>
                </td>
                <td className="p-3.5 align-top">
                  Onset: <strong>10 to 20 minutes</strong>
                </td>
                <td className="p-3.5 align-top">
                  Onset: <strong>2 to 3 minutes</strong><br />
                  Peak: <strong>3 to 9 minutes</strong>
                </td>
                <td className="p-3.5 align-top">
                  Onset: <strong>3 to 5 minutes</strong><br />
                  Peak: <strong>1 to 2 hours</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Duration of Action</td>
                <td className="p-3.5 align-top">1 to 2 hours (vagal block: 2–3 h)</td>
                <td className="p-3.5 align-top">2 to 4 hours (transdermal: 72 h)</td>
                <td className="p-3.5 align-top">
                  <strong>2 to 3 hours</strong> (vagolytic)<br />
                  <strong>8 hours</strong> (antisialagogue)
                </td>
                <td className="p-3.5 align-top">4 to 6 hours</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Oral Bioavailability</td>
                <td className="p-3.5 align-top">10% to 25%</td>
                <td className="p-3.5 align-top">10% to 50%</td>
                <td className="p-3.5 align-top">
                  <strong>&lt;5%</strong>
                </td>
                <td className="p-3.5 align-top">&lt;1% to 2%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Volume of Distrib.</td>
                <td className="p-3.5 align-top">
                  <strong>2.0 to 4.0 L/kg</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>2.0 L/kg</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>0.2 to 0.64 L/kg</strong>
                </td>
                <td className="p-3.5 align-top">Restricted to lung</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary Metabolism</td>
                <td className="p-3.5 align-top">Hepatic/tissue esterases to tropine/tropic acid</td>
                <td className="p-3.5 align-top">Hepatic esterases to scopine/scopic acid</td>
                <td className="p-3.5 align-top">
                  <strong>Minimal</strong> (biologically stable)
                </td>
                <td className="p-3.5 align-top">Ester hydrolysis to inactive metabolites</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Excretion</td>
                <td className="p-3.5 align-top">Urine (94% in 24 h, some unchanged)</td>
                <td className="p-3.5 align-top">Urine (2% unchanged, 5% bile)</td>
                <td className="p-3.5 align-top">
                  <strong>Renal (80–85% unchanged)</strong> &amp; bile
                </td>
                <td className="p-3.5 align-top">Urine and feces</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Antisialagogue</td>
                <td className="p-3.5 align-top">
                  <strong>+</strong> (Moderate)
                </td>
                <td className="p-3.5 align-top">
                  <strong>+++</strong> (Potent)
                </td>
                <td className="p-3.5 align-top">
                  <strong>++</strong> (5x more potent than atropine; lasts 8 h)
                </td>
                <td className="p-3.5 align-top">Localized drying</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Tachycardia Potency</td>
                <td className="p-3.5 align-top">
                  <strong>+++</strong> (Most potent)
                </td>
                <td className="p-3.5 align-top">
                  <strong>+</strong> (Mild; initial bradycardia common)
                </td>
                <td className="p-3.5 align-top">
                  <strong>++</strong> (Moderate; fewer arrhythmias)
                </td>
                <td className="p-3.5 align-top">Zero systemic effect</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Sedation / Amnesia</td>
                <td className="p-3.5 align-top">
                  <strong>+</strong> (Mild / variable)
                </td>
                <td className="p-3.5 align-top">
                  <strong>+++</strong> (Profound &ldquo;twilight sleep&rdquo;)
                </td>
                <td className="p-3.5 align-top">
                  <strong>0 (Zero)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>0 (Zero)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Central Antichol. Syndrome (CAS) Risk</td>
                <td className="p-3.5 align-top">
                  <strong>++</strong> (Common in elderly)
                </td>
                <td className="p-3.5 align-top">
                  <strong>+++</strong> (High risk; delirium)
                </td>
                <td className="p-3.5 align-top">
                  <strong>0 (Zero risk)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>0 (Zero risk)</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: CENTRAL ANTICHOLINERGIC SYNDROME */}
      <section id="am-sec-5" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Central Anticholinergic Syndrome (CAS): Crisis Recognition &amp; Management
        </h4>

        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Etiological Basis:</strong> Triggered exclusively by <strong>tertiary amine antimuscarinics (atropine, hyoscine)</strong> that cross the blood–brain barrier and block central <MathTex tex="\text{M}_1" /> and <MathTex tex="\text{M}_2" /> receptors in the cerebral cortex, reticular activating system, and hippocampus. It can also be precipitated by drugs with secondary anticholinergic properties (tricyclic antidepressants, phenothiazines, cyclizine, and first-generation antihistamines).
          </li>
          <li>
            <strong>Clinical Presentation:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <em>Central Features:</em> Acute delirium, agitation, visual and auditory hallucinations, restlessness, dysarthria, ataxia, emotional lability, progression to lethargy, coma, and respiratory depression.
              </li>
              <li>
                <em>Peripheral Features:</em> Marked sinus tachycardia, mydriasis, failure of accommodation (blurred vision), hot, flushed, dry skin (anhidrosis), severe xerostomia, urinary retention, and decreased bowel sounds.
              </li>
            </ul>
          </li>
        </ul>

        <div className="rounded-xl border border-[#D59F0F]/40 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D59F0F]">
            The Classic Diagnostic Mnemonic
          </p>
          <blockquote className="text-sm sm:text-base italic text-[#231F20] dark:text-[#E6E2DA] border-l-2 border-[#D59F0F] pl-4">
            &ldquo;Blind as a bat (mydriasis/cycloplegia), mad as a hatter (delirium/hallucinations), red as a beet (cutaneous vasodilation/flushing), hot as a hare (anhidrosis/hyperpyrexia), dry as a bone (xerostomia/anhidrosis), bowel and bladder lose their tone (ileus/urinary retention), and the heart runs alone (tachycardia).&rdquo;
          </blockquote>
        </div>

        <div className="space-y-3">
          <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Definitive Treatment Protocol:
          </p>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Airway and Safety:</strong> Maintain oxygenation, protect the airway, and administer IV fluid resuscitation.
            </li>
            <li>
              <strong>Specific Pharmacological Antidote — Physostigmine:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Administer <strong>Physostigmine 0.5 to 2.0 mg IV slowly over 5 minutes</strong> (pediatric: 0.02 mg/kg).
                </li>
                <li>
                  <em>Why Physostigmine?</em> Unlike neostigmine, pyridostigmine, or edrophonium (which are permanently charged quaternary amines that cannot cross the blood–brain barrier), <strong>physostigmine is a lipid-soluble tertiary amine carbamate that rapidly crosses the BBB</strong> to inhibit central acetylcholinesterase, restoring central acetylcholine concentrations and reversing neurotoxicity.
                </li>
                <li>
                  <em>Caution:</em> Rapid IV boluses of physostigmine can induce severe bradycardia, excessive salivation, bronchospasm, or seizures; have atropine immediately available.
                </li>
              </ul>
            </li>
            <li>
              <strong>Sedative Control:</strong> Intravenous <strong>benzodiazepines (midazolam 1–2 mg or diazepam)</strong> to control severe agitation and muscle twitches.
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: PITFALLS */}
      <section id="am-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Failing to Define Antimuscarinics as Competitive Antagonists at Specific Receptors
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often launch into long descriptions of <MathTex tex="\text{M}_1\text{–}\text{M}_5" /> molecular mechanisms while failing to state the core definition.
            </li>
            <li>
              <strong>The Model Fact:</strong> Candidates must explicitly state that antimuscarinics are <strong>competitive antagonists of acetylcholine at muscarinic acetylcholine receptors (mAChR)</strong>, which are located at <strong>postganglionic parasympathetic target tissues AND in sympathetic sweat glands</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Confusing the Causative Agents and Treatment of Central Anticholinergic Syndrome
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Listing glycopyrrolate as a cause of CAS, or suggesting neostigmine as the antidote.
            </li>
            <li>
              <strong>The Model Fact:</strong> Glycopyrrolate is a <strong>quaternary amine that cannot cross the blood–brain barrier and therefore CANNOT cause CAS</strong>. Furthermore, <strong>neostigmine is also a quaternary amine and cannot treat CAS</strong>; <strong>physostigmine</strong> is the <em>only</em> cholinesterase inhibitor that crosses the BBB and can effectively reverse the syndrome.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Kinetic Mismatch Between Neostigmine and Antimuscarinics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Claiming atropine is preferred over glycopyrrolate during reversal because it is &ldquo;stronger.&rdquo;
            </li>
            <li>
              <strong>The Model Fact:</strong> <strong>Glycopyrrolate is the antimuscarinic of choice with neostigmine</strong> because its clinical onset of action (<strong>2–3 minutes, peak 3–9 minutes</strong>) matches the slower onset and peak of neostigmine (<strong>onset 2–3 minutes, peak 7–11 minutes</strong>), preventing initial tachycardia and late bradycardia. Atropine acts within 30–60 seconds, precipitating transient tachycardia followed by late neostigmine-induced bradycardia.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misinterpreting Glycopyrrolate&apos;s Lack of Sedation as a &ldquo;Disadvantage&rdquo;
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates frequently label glycopyrrolate&apos;s inability to cross the BBB and cause sedation as a disadvantage.
            </li>
            <li>
              <strong>The Model Fact:</strong> In modern anesthesia—particularly during <strong>Awake Fibreoptic Intubation (AFOI)</strong>—the absence of central sedation is a <strong>major clinical advantage</strong>, as it allows dense drying of airway secretions while maintaining clear sensorium, patient cooperation, and intact protective airway reflexes.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Misquoting Antisialagogue Potency and Duration
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Believing atropine is the most potent antisialagogue.
            </li>
            <li>
              <strong>The Model Fact:</strong> <strong>Glycopyrrolate is 5 times more potent as an antisialagogue than atropine</strong>, and its anti-secretory effect persists for up to <strong>8 hours</strong> (compared to 1–2 hours for atropine).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Incomplete Pharmacokinetic Data (April 2018 Report)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Missing the basic pharmacokinetic differences between tertiary and quaternary amines.
            </li>
            <li>
              <strong>The Model Fact:</strong> Tertiary amines (atropine, hyoscine) have high lipid solubility, large <MathTex tex="V_d" /> (2–4 L/kg), moderate oral absorption, and extensive hepatic metabolism. Quaternary amines (glycopyrrolate) have negligible oral absorption (&lt;5%), small <MathTex tex="V_d" /> (0.2–0.6 L/kg), minimal metabolism, and <strong>80% to 85% unchanged renal excretion</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <AntimuscarinicsPyqSection />
    </div>
  );
}
