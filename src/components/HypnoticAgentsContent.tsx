import React from 'react';
import { MathTex } from './MathTex';
import { HypnoticAgentsPyqSection } from './HypnoticAgentsPyqSection';

export function HypnoticAgentsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 04
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Hypnotic Agents
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="hyp-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Neurobiological Foundations of Hypnosis
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Hypnotic agents</strong> (often grouped clinically as{' '}
            <strong>sedative-hypnotics</strong> or <strong>intravenous induction agents</strong>) are chemical compounds that induce a reversible state of central nervous system (CNS) depression, ranging from mild anxiolysis and sedation to the complete abolition of consciousness, awareness, and recall of noxious stimuli.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Sedation:</strong> A continuum characterized by reduced motor activity, calm, and blunted response to external sensory stimuli.
            </li>
            <li>
              <strong>Hypnosis:</strong> The pharmacologically induced, dose-dependent loss of consciousness (unresponsiveness to verbal commands and loss of the righting reflex).
            </li>
            <li>
              <strong>General Anaesthetic Induction:</strong> Classically defined as the drug-induced loss of consciousness occurring within{' '}
              <strong>one arm-to-brain circulation time</strong> (typically 30–45 seconds) following intravenous injection.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="hyp-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Properties of the Ideal Intravenous Hypnotic Agent
        </h4>
        <p>
          To structure an exam answer systematically, the properties of an ideal agent are divided across{' '}
          <strong>physicochemical, pharmacokinetic, and pharmacodynamic</strong> domains:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 390"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Properties of the Ideal Intravenous Induction Agent organized across Physicochemical, Pharmacokinetic, and Pharmacodynamic domains"
          >
            <defs>
              <marker id="hyp-ideal-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            <rect x="170" y="14" width="540" height="38" rx="8" fill="#1E3A8A" />
            <text x="440" y="38" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              PROPERTIES OF THE IDEAL INTRAVENOUS INDUCTION AGENT
            </text>

            <line x1="440" y1="52" x2="440" y2="72" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="72" x2="726" y2="72" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="72" x2="154" y2="94" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ideal-blue)" />
            <line x1="440" y1="72" x2="440" y2="94" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ideal-blue)" />
            <line x1="726" y1="72" x2="726" y2="94" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ideal-blue)" />

            {/* Column 1: Physicochemical */}
            <rect x="20" y="100" width="268" height="270" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="20" y="100" width="268" height="36" rx="8" fill="#1D4ED8" />
            <text x="154" y="123" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">PHYSICOCHEMICAL PROPERTIES</text>
            <text x="34" y="158" fontSize="11" fill="#1E293B">&bull; Water-soluble, stable aqueous solution</text>
            <text x="44" y="174" fontSize="10.5" fill="#475569">(no lipid emulsion required)</text>
            <text x="34" y="198" fontSize="11" fill="#1E293B">&bull; Neutral pH; long room-temp shelf-life</text>
            <text x="34" y="222" fontSize="11" fill="#1E293B">&bull; Compatible with glass, plastic &amp; IV fluids</text>
            <text x="34" y="246" fontSize="11" fill="#1E293B">&bull; Completely painless on injection; safe if</text>
            <text x="44" y="262" fontSize="10.5" fill="#475569">intra-arterial or extravasated</text>
            <text x="34" y="286" fontSize="11" fill="#1E293B">&bull; No antimicrobial growth risk or toxic</text>
            <text x="44" y="302" fontSize="10.5" fill="#475569">preservatives</text>

            {/* Column 2: Pharmacokinetic */}
            <rect x="306" y="100" width="268" height="270" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="306" y="100" width="268" height="36" rx="8" fill="#0284C7" />
            <text x="440" y="123" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">PHARMACOKINETIC PROFILE</text>
            <text x="320" y="158" fontSize="11" fill="#1E293B">&bull; Rapid onset in 1 arm-brain circulation</text>
            <text x="330" y="174" fontSize="10.5" fill="#475569">(high lipid solubility &amp; unionized fraction)</text>
            <text x="320" y="198" fontSize="11" fill="#1E293B">&bull; Rapid, predictable offset even after long</text>
            <text x="330" y="214" fontSize="10.5" fill="#475569">infusions (short context-sensitive t1/2)</text>
            <text x="320" y="238" fontSize="11" fill="#1E293B">&bull; Rapid, organ-independent metabolism to</text>
            <text x="330" y="254" fontSize="10.5" fill="#475569">inactive, non-toxic metabolites</text>
            <text x="320" y="278" fontSize="11" fill="#1E293B">&bull; Small Vd with minimal tissue accumulation</text>

            {/* Column 3: Pharmacodynamic */}
            <rect x="592" y="100" width="268" height="270" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="592" y="100" width="268" height="36" rx="8" fill="#059669" />
            <text x="726" y="123" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">PHARMACODYNAMIC PROFILE</text>
            <text x="606" y="158" fontSize="11" fill="#1E293B">&bull; High therapeutic ratio (wide margin)</text>
            <text x="606" y="182" fontSize="11" fill="#1E293B">&bull; Pure hypnosis &amp; intense analgesia at</text>
            <text x="616" y="198" fontSize="10.5" fill="#475569">sub-anaesthetic doses</text>
            <text x="606" y="222" fontSize="11" fill="#1E293B">&bull; Minimal cardiorespiratory depression</text>
            <text x="616" y="238" fontSize="10.5" fill="#475569">(preserves SVR, CO &amp; airway reflexes)</text>
            <text x="606" y="262" fontSize="11" fill="#1E293B">&bull; Antiemetic; non-epileptogenic; &darr; CMRO2/ICP</text>
            <text x="606" y="286" fontSize="11" fill="#1E293B">&bull; No emergence delirium or adrenal block</text>
            <text x="606" y="310" fontSize="11" fill="#1E293B">&bull; No histamine release / anaphylaxis risk</text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
          <p className="font-semibold text-[#D59F0F]">
            Ideal Induction Agent Checklist: &ldquo;P-H-A-R-M-A-C-O-N&rdquo;
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>P</strong> &ndash; <strong>P</strong>ainless on injection; water-soluble; non-irritant to veins or arteries.
            </li>
            <li>
              <strong>H</strong> &ndash; <strong>H</strong>igh therapeutic ratio (minimal cardiorespiratory depression).
            </li>
            <li>
              <strong>A</strong> &ndash; <strong>A</strong>nalgesic and <strong>A</strong>ntiemetic properties.
            </li>
            <li>
              <strong>R</strong> &ndash; <strong>R</strong>apid onset in one arm-brain circulation time.
            </li>
            <li>
              <strong>M</strong> &ndash; <strong>M</strong>etabolism rapid, organ-independent, to inactive metabolites.
            </li>
            <li>
              <strong>A</strong> &ndash; <strong>A</strong>bsence of accumulation (short context-sensitive half-time).
            </li>
            <li>
              <strong>C</strong> &ndash; <strong>C</strong>erebral metabolic depressant (<MathTex tex="\downarrow \text{CMRO}_2, \downarrow \text{ICP}" />).
            </li>
            <li>
              <strong>O</strong> &ndash; <strong>O</strong>ffset rapid with smooth emergence (no delirium or excitation).
            </li>
            <li>
              <strong>N</strong> &ndash; <strong>N</strong>o histamine release or anaphylactoid potential.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="hyp-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Systematic Classification of Hypnotic Agents
        </h4>
        <p>
          Hypnotic drugs used in anaesthetic and critical care practice are classified chemically into six distinct groups:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 350"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of Hypnotic Agents into 6 chemical classes: Alkylphenols, Barbiturates, Imidazole Esters, Phencyclidines, Benzodiazepines, and Selective Alpha-2 Agonists"
          >
            <defs>
              <marker id="hyp-cls-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            <rect x="240" y="14" width="400" height="36" rx="8" fill="#1E3A8A" />
            <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              CLASSIFICATION OF HYPNOTIC AGENTS
            </text>

            {/* Tree Connectors to 3 top + 3 bottom or 6 across (2 rows of 3 for crystal readability!) */}
            <line x1="440" y1="50" x2="440" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="152" y1="70" x2="728" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="152" y1="70" x2="152" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-cls-blue)" />
            <line x1="440" y1="70" x2="440" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-cls-blue)" />
            <line x1="728" y1="70" x2="728" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-cls-blue)" />

            {/* Row 1 */}
            <rect x="20" y="96" width="264" height="106" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="152" y="118" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">1. ALKYLPHENOLS</text>
            <text x="34" y="140" fontSize="11" fill="#1E293B">&bull; Propofol (2,6-diisopropylphenol)</text>
            <text x="34" y="162" fontSize="11" fill="#1E293B">&bull; Fospropofol (water-soluble prodrug)</text>

            <rect x="308" y="96" width="264" height="106" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <text x="440" y="118" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0369A1">2. BARBITURATES</text>
            <text x="322" y="140" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Thiobarbiturates:</text>
            <text x="334" y="156" fontSize="10.5" fill="#475569">- Thiopental sodium</text>
            <text x="322" y="176" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Methylbarbiturates:</text>
            <text x="334" y="192" fontSize="10.5" fill="#475569">- Methohexital (methohexitone)</text>

            <rect x="596" y="96" width="264" height="106" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="728" y="118" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">3. IMIDAZOLE ESTERS</text>
            <text x="610" y="140" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Etomidate</text>
            <text x="620" y="158" fontSize="10.5" fill="#475569">Ethyl-1-(1-phenylethyl)-1H-</text>
            <text x="620" y="174" fontSize="10.5" fill="#475569">imidazole-5-carboxylate</text>

            {/* Row 2 */}
            <rect x="20" y="224" width="264" height="106" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <text x="152" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#B45309">4. PHENCYCLIDINES</text>
            <text x="34" y="268" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Ketamine</text>
            <text x="44" y="286" fontSize="10.5" fill="#475569">Racemic &amp; S(+)-esketamine</text>
            <text x="44" y="302" fontSize="10.5" fill="#475569">(NMDA antagonist)</text>

            <rect x="308" y="224" width="264" height="106" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="440" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">5. BENZODIAZEPINES</text>
            <text x="322" y="268" fontSize="11" fill="#1E293B">&bull; Midazolam &bull; Diazepam &bull; Lorazepam</text>
            <text x="322" y="288" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Remimazolam</text>
            <text x="334" y="304" fontSize="10.5" fill="#475569">(soft drug; esterase-cleaved)</text>

            <rect x="596" y="224" width="264" height="106" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <text x="728" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#047857">6. SELECTIVE &alpha;2-AGONISTS</text>
            <text x="610" y="268" fontSize="11" fontWeight="600" fill="#1E293B">&bull; Dexmedetomidine</text>
            <text x="620" y="286" fontSize="10.5" fill="#475569">Central locus coeruleus &alpha;2A;</text>
            <text x="620" y="302" fontSize="10.5" fill="#475569">cooperative sedation</text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: DETAILED DRUG PROFILES */}
      <section id="hyp-sec-4" className="scroll-mt-6 space-y-10">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Detailed Class-by-Class Pharmacology of Key Hypnotic Drugs
        </h4>

        {/* DRUG 1: PROPOFOL */}
        <article className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 1: Propofol (Diprivan / 2,6-Diisopropylphenol)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 340"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Propofol formulation as 1% or 2% oil-in-water lipid emulsion and metabolic fate split between Phase II glucuronidation (~70% via UGT1A9) and Phase I ring hydroxylation (~30% via CYP2B6/CYP2C9)"
            >
              <defs>
                <marker id="hyp-prop-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="hyp-prop-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
                </marker>
              </defs>

              <rect x="195" y="14" width="450" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                PROPOFOL: FORMULATION &amp; METABOLIC FATE
              </text>

              <rect x="210" y="68" width="420" height="34" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="420" y="90" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
                2,6-diisopropylphenol (Weak acid, pKa 11.0)
              </text>

              <line x1="420" y1="102" x2="420" y2="118" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#hyp-prop-blue)" />

              <rect x="115" y="124" width="610" height="66" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <text x="420" y="144" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
                1% or 2% Oil-in-Water Lipid Emulsion
              </text>
              <text x="420" y="162" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                10% Soybean Oil &bull; 1.2% Purified Egg Phosphatide &bull; 2.25% Glycerol
              </text>
              <text x="420" y="179" textAnchor="middle" fontSize="10.5" fill="#475569">
                Preservative: Disodium Edetate (0.005%) OR Sodium Metabisulfite
              </text>

              <line x1="420" y1="190" x2="420" y2="208" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="208" x2="625" y2="208" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="208" x2="215" y2="226" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-prop-blue)" />
              <line x1="625" y1="208" x2="625" y2="226" stroke="#0284C7" strokeWidth="2" markerEnd="url(#hyp-prop-cyan)" />

              <rect x="28" y="232" width="374" height="92" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="215" y="255" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
                PHASE II GLUCURONIDATION (~70%)
              </text>
              <text x="215" y="278" textAnchor="middle" fontSize="11" fill="#1E293B">
                Direct conjugation via hepatic UGT1A9
              </text>
              <text x="215" y="299" textAnchor="middle" fontSize="11" fontWeight="700" fill="#047857">
                &rarr; Propofol-glucuronide (Inactive, water-soluble)
              </text>

              <rect x="438" y="232" width="374" height="92" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
              <text x="625" y="255" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">
                PHASE I RING HYDROXYLATION (~30%)
              </text>
              <text x="625" y="276" textAnchor="middle" fontSize="11" fill="#1E293B">
                Hepatic CYP2B6 &amp; CYP2C9 ring hydroxylation
              </text>
              <text x="625" y="294" textAnchor="middle" fontSize="11" fontWeight="600" fill="#B45309">
                &rarr; 4-hydroxypropofol (Retains 1/3 hypnotic activity)
              </text>
              <text x="625" y="312" textAnchor="middle" fontSize="10.5" fill="#475569">
                &rarr; Sulfated &amp; Glucuronidated &rarr; Excreted in Urine
              </text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> Alkylphenol derivative (specifically an isopropylphenol).
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>2,6-diisopropylphenol</strong>. It features a sterically hindered phenolic hydroxyl group (<MathTex tex="-\text{OH}" />) flanked by two bulky isopropyl groups at carbons 2 and 6 of the benzene ring. Molecular weight is <strong>178.27 g/mol</strong>. It is an exceptionally weak acid with a <strong><MathTex tex="\text{pKa}" /> of 11.0</strong>.
              </li>
              <li>
                <strong>Commercial Preparation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Because propofol is practically insoluble in water (octanol-water partition coefficient <strong>6761:1</strong>), it is formulated as a white, milky oil-in-water emulsion.
                  </li>
                  <li>
                    <em>Constituents per mL of 1% (10 mg/mL) formulation:</em> <strong>100 mg (10% w/v) Soybean oil</strong> (long-chain triglycerides; serves as the lipid carrier vehicle), <strong>12 mg (1.2% w/v) Purified egg phosphatide/lecithin</strong> (derived from egg yolk; acts as the emulsifying surfactant), <strong>22.5 mg (2.25% w/v) Glycerol</strong> (provides osmotic tonicity equivalent to plasma), and <strong>Sodium hydroxide</strong> to adjust the formulation to physiological <MathTex tex="\text{pH}" /> (7.0–8.5).
                  </li>
                  <li>
                    <em>Preservative Differences:</em> <em>Diprivan</em> contains <strong>0.005% (0.05 mg/mL) disodium edetate (EDTA)</strong> as a microbial growth retardant. Generic formulations often incorporate <strong>sodium metabisulfite (0.25 mg/mL)</strong> with a lower <MathTex tex="\text{pH}" /> (4.5–6.4).
                  </li>
                  <li>
                    <em>Caloric Value:</em> Delivers <strong>1.1 kcal/mL</strong> (0.1 g lipid/mL).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Acts as a positive allosteric modulator of the <strong><MathTex tex="\text{GABA}_A" /> receptor</strong>, binding preferentially to transmembrane pockets associated with the <strong><MathTex tex="\beta_3" /> subunit</strong>. It stabilizes the open conformation of the ligand-gated chloride channel, increasing <MathTex tex="\text{Cl}^-" /> influx and causing neuronal membrane hyperpolarization. At higher clinical concentrations, it directly gates and opens the chloride channel.
                  </li>
                  <li>
                    Potentiates inhibitory <strong>glycine receptors</strong> in the brainstem and spinal cord.
                  </li>
                  <li>
                    Weak inhibition of presynaptic voltage-gated sodium channels and central nicotinic acetylcholine receptors.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Induction of General Anaesthesia:</em> <strong>1.5 to 2.5 mg/kg IV bolus</strong> in healthy adults (titrated slowly over 30–60 seconds).
                  </li>
                  <li>
                    <em>Elderly / Hemodynamically Fragile Parturients:</em> Reduced to <strong>1.0 to 1.5 mg/kg IV</strong>.
                  </li>
                  <li>
                    <em>Pediatric Population:</em> Increased to <strong>2.5 to 3.5 mg/kg IV</strong> (reflecting a larger central compartment volume and accelerated metabolic clearance).
                  </li>
                  <li>
                    <em>Maintenance of Anaesthesia (TIVA):</em> Continuous infusion at <strong>4 to 12 mg/kg/hour</strong> (or targeted plasma/effect-site concentration of <strong>3.0 to 6.0 mcg/mL</strong>).
                  </li>
                  <li>
                    <em>Procedural Sedation / ICU Sedation:</em> <strong>0.5 to 1.5 mg/kg IV loading dose</strong> over 5 minutes followed by <strong>0.3 to 3.0 mg/kg/hour (1.0–3.0 mcg/mL target)</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> Administered strictly intravenously (100% systemic availability).
              </li>
              <li>
                <strong>Distribution:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Physicochemical Drive:</em> At physiological blood <MathTex tex="\text{pH}" /> (7.4), with a <MathTex tex="\text{pKa}" /> of 11.0, <strong>&gt;99.7% of propofol exists in the lipid-soluble, un-ionized form</strong>.
                  </li>
                  <li>
                    <em>Protein Binding:</em> Highly bound to serum proteins (<strong>98%</strong>, predominantly albumin and erythrocytes), leaving an unbound active fraction of 1–2%.
                  </li>
                  <li>
                    <em>Three-Compartment Model Profile:</em> Characterized by a very large volume of distribution at steady state (<MathTex tex="\text{V}_{\text{ss}} = 4.0\text{ to }4.5\text{ L/kg}" />), reflecting extensive partitioning into poorly perfused adipose tissues.
                  </li>
                  <li>
                    <em>Termination of Action:</em> Awakening following a single induction bolus is governed by <strong>rapid redistribution from the vessel-rich group (brain, heart) to intermediate muscle and deep fat compartments</strong>, occurring with a rapid distribution half-life (<MathTex tex="t_{1/2\alpha}" />) of <strong>1.0 to 3.0 minutes</strong>. Equilibrium between plasma and effect-site (<MathTex tex="C_e" />) occurs with a <MathTex tex="t_{1/2}k_{e0}" /> of <strong>1.7 to 2.7 minutes</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Clearance:</em> Rapid total systemic clearance of <strong>30 to 60 mL/kg/min (1.5–2.5 L/min)</strong>, which <strong>exceeds normal hepatic blood flow</strong> (~1.2–1.5 L/min). This confirms substantial <strong>extrahepatic metabolism</strong> (predominantly in the lungs and kidneys).
                  </li>
                  <li>
                    <em>Pathways:</em> Extensively biotransformed in the liver via two distinct enzyme systems:
                    <ol className="list-decimal pl-5 mt-1 space-y-1">
                      <li>
                        <em>Phase II Glucuronidation (70%):</em> Conjugated by <strong>UGT1A9</strong> directly into inactive, water-soluble <em>propofol-glucuronide</em>.
                      </li>
                      <li>
                        <em>Phase I Oxidation (30%):</em> Hydroxylated by <strong>CYP2B6 and CYP2C9</strong> to form <strong>4-hydroxypropofol</strong> (which retains <strong>one-third of the parent drug&apos;s hypnotic potency</strong>), which is subsequently conjugated to sulfate and glucuronide derivatives.
                      </li>
                    </ol>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Elimination:</strong> Terminal elimination half-life (<MathTex tex="t_{1/2\beta}" />) is <strong>4 to 12 hours</strong> (reflecting slow return from deep adipose compartments). <strong>&gt;88% of metabolites are eliminated renally</strong>; less than <strong>0.3% is excreted unchanged</strong>. Due to high systemic clearance exceeding back-redistribution rates, the <strong>Context-Sensitive Half-Time (CSHT)</strong> remains <strong>under 40 minutes for infusions lasting up to 8 hours</strong>.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Rapid, smooth induction of hypnosis in one arm-brain circulation time.</li>
                  <li>
                    Decreases <strong>cerebral metabolic rate for oxygen (<MathTex tex="\text{CMRO}_2" />, by ~36%)</strong>, cerebral blood flow (CBF), and intracranial pressure (ICP) while preserving cerebral autoregulation and <MathTex tex="\text{CO}_2" /> reactivity.
                  </li>
                  <li>
                    <strong>Profound suppression of laryngeal and pharyngeal reflexes</strong>, facilitating placement of supraglottic airway devices (LMA) without muscle relaxants.
                  </li>
                  <li>
                    Direct <strong>antiemetic action</strong> (mediated via dopamine <MathTex tex="\text{D}_2" /> and <MathTex tex="5\text{-HT}_3" /> antagonism in the area postrema).
                  </li>
                  <li>Potent anticonvulsant activity (terminates status epilepticus).</li>
                  <li>Antipruritic, bronchodilatory, and free-radical scavenging properties.</li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular Collapse:</em> Induces the most profound arterial hypotension among induction agents. Reduces mean arterial pressure (MAP) by 15–25% via: (1) <strong>direct peripheral arterial and venous vasodilation</strong> (endothelial nitric oxide release and calcium channel blockade), reducing SVR and preload; (2) <strong>direct myocardial depression</strong> (attenuation of intracellular <MathTex tex="\text{Ca}^{2+}" /> mobilization); and (3) <strong>blunting of the baroreceptor reflex</strong>, preventing compensatory tachycardia and often resulting in bradycardia or asystole.
                  </li>
                  <li>
                    <em>Respiratory:</em> Dose-dependent respiratory depression; produces central apnoea in up to 70% of bolus inductions and shifts the ventilatory response curve to <MathTex tex="\text{PaCO}_2" /> downwards and to the right.
                  </li>
                  <li>
                    <em>Local Vascular Irritation:</em> Severe pain on injection in 25–70% of patients receiving peripheral injections (alleviated by utilizing larger antecubital veins, co-administration of lidocaine, or formulations containing medium-chain triglycerides [Lipuro]).
                  </li>
                  <li>
                    <em>Neurological Excitatory Phenomena:</em> Involuntary myoclonic movements, muscle twitching, and opisthotonos in ~10% of patients during induction (subcortical origin; not associated with epileptic EEG activity).
                  </li>
                  <li>
                    <em>Renal Chromaturia:</em> Green discoloration of urine and hair secondary to phenolic quinol metabolites.
                  </li>
                  <li>
                    <em>Propofol Infusion Syndrome (PRIS):</em> A lethal complication associated with high-dose (&gt;4–5 mg/kg/hour), long-term (&gt;48 hours) infusions, typically in critically ill children or young adults. Characterized by{' '}
                    <strong>
                      refractory bradycardia, severe metabolic acidosis (base excess &lt; -10 mmol/L), rhabdomyolysis, hyperkalemia, acute kidney injury, hyperlipidemia, and hepatomegaly
                    </strong>
                    . Pathophysiology involves the inhibition of mitochondrial fatty acid transport (inhibition of carnitine palmitoyltransferase-I) and uncoupling of oxidative phosphorylation.
                  </li>
                </ul>
              </li>
            </ul>

            <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
              <p className="font-semibold text-[#D59F0F]">
                Propofol Infusion Syndrome (PRIS) Features: &ldquo;B-A-R-M-H&rdquo;
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>B</strong> &ndash; <strong>B</strong>radycardia (refractory, leading to asystole).
                </li>
                <li>
                  <strong>A</strong> &ndash; <strong>A</strong>cidosis (severe high-anion-gap metabolic acidosis; base excess <MathTex tex="< -10\text{ mmol/L}" />).
                </li>
                <li>
                  <strong>R</strong> &ndash; <strong>R</strong>habdomyolysis and myoglobinuria.
                </li>
                <li>
                  <strong>M</strong> &ndash; <strong>M</strong>ulti-organ failure (acute renal and hepatic failure).
                </li>
                <li>
                  <strong>H</strong> &ndash; <strong>H</strong>yperlipidemia / lipaemic plasma and enlarged fatty liver.
                </li>
              </ul>
            </div>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Synergistic Co-Induction with Opioids / Benzodiazepines:</em> Co-administration with fentanyl, alfentanil, or midazolam produces supramodal synergistic hypnosis, reducing propofol induction doses by <strong>30% to 50%</strong>, but worsening systemic hypotension and apnoea.
                  </li>
                  <li>
                    <em>Neuromuscular Blockers:</em> Physicochemically incompatible with <strong>atracurium</strong> (mixing causes precipitation).
                  </li>
                  <li>
                    <em>Volatile Anesthetics:</em> Mutual pharmacodynamic synergy in depressing cardiac contractility and SVR.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </article>

        {/* DRUG 2: THIOPENTAL */}
        <article className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 2: Thiopental Sodium (Thiopentone Sodium / Intraval)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 375"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Thiopental preparation as lyophilized powder under nitrogen with 6% sodium carbonate reconstituted to 2.5% alkaline solution, shifting from water-soluble enol form in vial (pH 10.8) to lipid-soluble keto form in blood (pH 7.4)"
            >
              <defs>
                <marker id="hyp-thio-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="hyp-thio-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#D97706" />
                </marker>
              </defs>

              <rect x="175" y="14" width="490" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                THIOPENTAL: PREPARATION &amp; TAUTOMERIC BALANCE
              </text>

              <rect x="130" y="64" width="580" height="34" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="420" y="85" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Sodium Thiobarbiturate: 5-ethyl-5-(1-methylbutyl)-2-thiobarbituric acid
              </text>
              <line x1="420" y1="98" x2="420" y2="112" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#hyp-thio-blue)" />

              <rect x="130" y="118" width="580" height="34" rx="7" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
              <text x="420" y="139" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#92400E">
                Lyophilized Pale Yellow Powder under Nitrogen + 6% Sodium Carbonate (Na2CO3)
              </text>
              <line x1="420" y1="152" x2="420" y2="166" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#hyp-thio-blue)" />

              <rect x="180" y="172" width="480" height="44" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="420" y="191" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Reconstituted in sterile water to 2.5% solution
              </text>
              <text x="420" y="208" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                Alkaline solution (pH 10.5&ndash;10.8; pKa 7.6)
              </text>

              <line x1="420" y1="216" x2="420" y2="232" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="232" x2="625" y2="232" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="232" x2="215" y2="248" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-thio-blue)" />
              <line x1="625" y1="232" x2="625" y2="248" stroke="#D97706" strokeWidth="2" markerEnd="url(#hyp-thio-gold)" />

              <rect x="28" y="254" width="374" height="104" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="215" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                IN VIAL (pH 10.8): WATER-SOLUBLE ENOL
              </text>
              <text x="215" y="297" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                Na2CO3 + H2O &rarr; NaHCO3 + NaOH (&uarr; OH&minus;)
              </text>
              <text x="44" y="319" fontSize="11" fill="#1E293B">&bull; Favors enol tautomer &rarr; High water solubility</text>
              <text x="44" y="339" fontSize="11" fill="#1E293B">&bull; Strongly alkaline &rarr; Bacteriostatic</text>

              <rect x="438" y="254" width="374" height="104" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <text x="625" y="276" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">
                IN BLOOD (pH 7.4): LIPID-SOLUBLE KETO
              </text>
              <text x="625" y="297" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400E">
                Tautomeric shift from Enol to Keto form
              </text>
              <text x="454" y="319" fontSize="11" fill="#1E293B">&bull; 60% of free fraction becomes unionized</text>
              <text x="454" y="339" fontSize="11" fill="#1E293B">&bull; High lipophilicity &rarr; Rapid 30-sec brain induction</text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> Ultra-short-acting <strong>thiobarbiturate</strong> derivative (the sulfur analogue of pentobarbital).
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>Sodium 5-ethyl-5-(1-methylbutyl)-2-thiobarbiturate</strong>. Formed by the condensation of urea and malonic acid. The exchange of an oxygen atom for a <strong>sulfur atom at the C2 position</strong> converts the oxybarbiturate nucleus into a thiobarbiturate, substantially increasing lipid solubility, membrane permeability, and onset speed. Molecular weight is <strong>264.3 g/mol</strong>; weak organic acid with a <strong><MathTex tex="\text{pKa}" /> of 7.6</strong>.
              </li>
              <li>
                <strong>Commercial Preparation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Supplied as a hygroscopic, <strong>pale yellow lyophilized powder containing 500 mg or 2.5 g of thiopental sodium mixed with 6% anhydrous sodium carbonate (<MathTex tex="\text{Na}_2\text{CO}_3" />) by weight, sealed under pure nitrogen atmosphere</strong>.
                  </li>
                  <li>
                    <em>The Chemical Role of Excipients:</em> (1) <strong>Sodium Carbonate</strong> reacts with water (<MathTex tex="\text{Na}_2\text{CO}_3 + \text{H}_2\text{O} \rightarrow \text{NaHCO}_3 + \text{NaOH}" />), liberating hydroxide ions to generate a <strong>strongly alkaline solution (<MathTex tex="\text{pH } 10.5\text{ to }10.8" />)</strong>, shifting the tautomeric equilibrium to the <strong>water-soluble enol form</strong> and rendering the solution <strong>bacteriostatic</strong>. (2) <strong>Nitrogen Gas</strong> excludes carbon dioxide (<MathTex tex="\text{CO}_2" />), which would react with water to generate carbonic acid, lowering the <MathTex tex="\text{pH}" /> and precipitating insoluble keto-form crystals in the ampoule.
                  </li>
                  <li>
                    <em>Reconstitution:</em> Dissolved in sterile water to yield a <strong>2.5% solution (25 mg/mL)</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Positive allosteric modulator of the <strong><MathTex tex="\text{GABA}_A" /> receptor</strong>. Binds to specific allosteric sites on the <MathTex tex="\alpha" /> and <MathTex tex="\beta" /> subunits, <strong>decreasing the dissociation rate of GABA and prolonging the duration of chloride channel opening</strong>.
                  </li>
                  <li>At high doses, directly gates chloride ion channels independently of endogenous GABA.</li>
                  <li>Depresses the <strong>polysynaptic ascending reticular activating system (RAS)</strong>.</li>
                  <li>
                    Inhibits excitatory neurotransmission by antagonizing central <strong>AMPA and kainate glutamate receptors</strong>, and depresses voltage-dependent <MathTex tex="\text{Na}^+" /> and <MathTex tex="\text{Ca}^{2+}" /> currents.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Induction of General Anaesthesia (Rapid Sequence Induction):</em> <strong>3 to 7 mg/kg IV bolus</strong> (administered over 15–20 seconds).
                  </li>
                  <li>
                    <em>Status Epilepticus &amp; Neuroprotection (Burst Suppression):</em> <strong>1.0 to 5.0 mg/kg IV bolus</strong> followed by <strong>2 to 5 mg/kg/hour infusion</strong> titrated to achieve burst suppression on raw EEG.
                  </li>
                  <li>
                    <em>Rectal Administration (Paediatric Premedication):</em> <strong>1 g per 22 kg body weight</strong> (approx. 45 mg/kg) as a 5–10% suspension.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> Intravenous administration bypasses absorption (100% bioavailability).
              </li>
              <li>
                <strong>Distribution:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Ionization &amp; Protein Binding:</em> At physiological <MathTex tex="\text{pH}" /> (7.4), <strong>60% of the free drug exists in the lipophilic, un-ionized form</strong>. Thiopental is <strong>65% to 86% bound to plasma proteins (predominantly albumin)</strong>.
                  </li>
                  <li>
                    <em>Active Circulating Fraction:</em> Calculating <MathTex tex="(1.0 - 0.80) \times 0.60 = 12\%" /> reveals that <strong>only ~12% of total circulating thiopental is un-ionized, unbound, and immediately diffusable across the blood-brain barrier</strong>.
                  </li>
                  <li>
                    <em>Redistribution Phenomenon:</em> Unconsciousness occurs within <strong>one arm-brain circulation time (20–30 seconds)</strong> due to intense vessel-rich organ perfusion (brain receiving 15% of CO) and high lipid solubility. Emergence occurs rapidly within <strong>5 to 10 minutes</strong> due strictly to <strong>redistribution away from the brain into poorly perfused lean muscle tissues, and subsequently into adipose stores</strong>.
                  </li>
                  <li>
                    <em>Volume of Distribution:</em> Intermediate steady-state volume (<MathTex tex="\text{V}_{\text{ss}} = 1.5\text{ to }2.5\text{ L/kg}" />).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Occurs almost exclusively in the liver via hepatic microsomal enzymes (<strong>CYP2C19, CYP2B6</strong>) through three pathways: (1) <em>side-chain oxidation</em> to hydroxythiopental and carboxylic acid derivatives (inactive); (2) <em>desulfuration</em> at the C2 position to form <strong>pentobarbital</strong> (an active barbiturate with a 24–48 hour elimination half-life); and (3) <em>hydrolytic cleavage</em> of the barbiturate ring yielding urea and malonic acid derivatives.
                  </li>
                  <li>
                    <em>Low Hepatic Extraction Ratio:</em> Extraction ratio is <strong>0.1 to 0.15</strong>; clearance is <strong>capacity-limited (enzyme-dependent, 2.5–4.1 mL/kg/min)</strong>. Hepatic clearance metabolizes roughly <strong>10% to 15% of the systemic drug load per hour</strong>.
                  </li>
                  <li>
                    <em>Zero-Order Saturation Kinetics:</em> Following large cumulative doses or prolonged infusions, hepatic cytochrome P450 enzymes become saturated, transitioning elimination from first-order to <strong>zero-order kinetics</strong> and dramatically prolonging recovery.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Elimination:</strong> Terminal elimination half-life (<MathTex tex="t_{1/2\beta}" />) is prolonged: <strong>6 to 15 hours (mean 11.5 hours; up to 24 hours in pregnancy and obesity)</strong>. <strong>&gt;99% eliminated renally as water-soluble metabolites</strong>; less than 0.5% excreted unchanged in urine. Context-sensitive half-time rises exponentially with infusion duration, making thiopental <strong>unsuitable for TIVA or prolonged sedation</strong>.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong> Smooth, rapid induction of surgical anaesthesia; potent anticonvulsant; neuroprotection via dose-dependent reductions in <MathTex tex="\text{CMRO}_2" /> (down to 50% at burst suppression), cerebral blood flow, and intracranial pressure, preserving <strong>cerebral perfusion pressure (CPP)</strong> in neurosurgical trauma.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular Depression:</em> Negative inotropy causing a <strong>10–20% decrease in cardiac output</strong>, alongside peripheral venodilation reducing preload and SVR. Compensatory baroreceptor-mediated sinus tachycardia typically ensues; profound hypotension can occur in hypovolemic patients.
                  </li>
                  <li>
                    <em>Respiratory:</em> Dose-dependent respiratory depression and apnoea. <strong>Laryngeal and bronchial reflexes are poorly suppressed</strong> compared to propofol; instrumentation of the airway under light thiopental anaesthesia triggers severe <strong>laryngospasm or bronchospasm</strong>.
                  </li>
                  <li>
                    <em>Paradoxical Antanalgesia:</em> In sub-anaesthetic concentrations, thiopental <strong>lowers the pain threshold</strong>, exaggerating somatic pain responses.
                  </li>
                  <li>
                    <em>Immunological:</em> Triggers classic <strong>Type I IgE-mediated anaphylaxis and direct histamine release</strong> (incidence approximately <strong>1 in 20,000</strong> administrations).
                  </li>
                  <li>
                    <em>Porphyric Crisis:</em> <strong>Strictly contraindicated in acute intermittent porphyria and variegate porphyria</strong>. Barbiturates induce the rate-limiting enzyme <strong><MathTex tex="\delta" />-aminolevulinic acid (ALA) synthetase</strong>, precipitating life-threatening neurovisceral crises (abdominal agony, peripheral neuropathies, psychiatric collapse).
                  </li>
                </ul>
              </li>
            </ul>

            <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
              <p className="font-semibold text-[#D59F0F]">
                Acute Porphyria Inducers (Contraindicated): &ldquo;E-T-H-E-R-S&rdquo;
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>E</strong> &ndash; <strong>E</strong>tomidate
                </li>
                <li>
                  <strong>T</strong> &ndash; <strong>T</strong>hiopental (and all barbiturates)
                </li>
                <li>
                  <strong>H</strong> &ndash; <strong>H</strong>alothane
                </li>
                <li>
                  <strong>E</strong> &ndash; <strong>E</strong>nflurane
                </li>
                <li>
                  <strong>R</strong> &ndash; <strong>R</strong>anitidine
                </li>
                <li>
                  <strong>S</strong> &ndash; <strong>S</strong>ulfonamides
                </li>
              </ul>
            </div>

            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Accidental Intra-Arterial Injection:</strong> Extremely hazardous. If alkaline 2.5% thiopental (<MathTex tex="\text{pH } 10.8" />) enters arterial blood (<MathTex tex="\text{pH } 7.4" />), the tautomeric balance swings towards the insoluble <strong>keto form</strong>, causing rapid precipitation of <strong>microscopic thiopental crystals that wedge into distal arterioles</strong>. This triggers severe vasospasm, arterial thrombosis, distal ischemia, and gangrene.
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <em>Emergency Management Protocol:</em> Leave the arterial cannula in situ; immediately inject <strong>heparin</strong> (anticoagulation), administer vasodilators (intra-arterial <strong>procaine, papaverine, or phenoxybenzamine</strong>), perform regional sympathetic blockade (e.g., stellate ganglion block), and initiate aggressive analgesia.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Hepatic Microsomal Enzyme Induction:</em> Chronic use induces <strong>CYP1A2, CYP2C9, and CYP3A4</strong>, accelerating the metabolism and reducing the clinical efficacy of oral anticoagulants (warfarin), phenytoin, oral contraceptives, and corticosteroids.
                  </li>
                  <li>
                    <em>Competition for Albumin Binding:</em> Acidic drugs (NSAIDs, sulfonamides, aspirin) displace thiopental from albumin binding sites, <strong>elevating the active free fraction and exaggerating clinical toxicity</strong>.
                  </li>
                  <li>
                    <em>Chemical Incompatibility:</em> Readily precipitates with acidic drugs; <strong>mixing thiopental with acidic solutions (rocuronium, vecuronium, atracurium, suxamethonium) in the same IV lumen causes insoluble white crystals</strong> that obstruct vascular catheters.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </article>

        {/* DRUG 3: ETOMIDATE */}
        <article className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 3: Etomidate (Hypnomidate)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 350"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Etomidate R(+) enantiomer carboxylated imidazole structure leading to cardiac hemodynamic stability and adrenal cortical suppression via 11-beta-hydroxylase blockade"
            >
              <defs>
                <marker id="hyp-etom-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
                </marker>
                <marker id="hyp-etom-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
                </marker>
              </defs>

              <rect x="180" y="14" width="480" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                ETOMIDATE: STRUCTURE &amp; ENZYMATIC BLOCKADE
              </text>

              <rect x="130" y="64" width="580" height="48" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="420" y="84" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Carboxylated Imidazole: Ethyl-1-(1-phenylethyl)-1H-imidazole-5-carboxylate
              </text>
              <text x="420" y="102" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                Administered as the active, single R(+) enantiomer
              </text>

              <line x1="420" y1="112" x2="420" y2="128" stroke="#1D4ED8" strokeWidth="1.8" />
              <rect x="160" y="128" width="520" height="32" rx="7" fill="#F8FAFC" stroke="#64748B" strokeWidth="1.3" />
              <text x="420" y="149" textAnchor="middle" fontSize="11" fontWeight="600" fill="#334155">
                Formulation: 2 mg/mL in 35% v/v Propylene Glycol (or lipid emulsion)
              </text>

              <line x1="420" y1="160" x2="420" y2="180" stroke="#475569" strokeWidth="2" />
              <line x1="215" y1="180" x2="625" y2="180" stroke="#475569" strokeWidth="2" />
              <line x1="215" y1="180" x2="215" y2="198" stroke="#059669" strokeWidth="2" markerEnd="url(#hyp-etom-green)" />
              <line x1="625" y1="180" x2="625" y2="198" stroke="#DC2626" strokeWidth="2" markerEnd="url(#hyp-etom-red)" />

              <rect x="28" y="204" width="374" height="126" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
              <text x="215" y="227" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
                CARDIAC HEMODYNAMIC STABILITY
              </text>
              <text x="44" y="252" fontSize="11" fill="#1E293B">&bull; Negligible effect on myocardial inotropy or SVR</text>
              <text x="44" y="274" fontSize="11" fill="#1E293B">&bull; Preserves autonomic &amp; baroreceptor reflexes</text>
              <text x="44" y="296" fontSize="11" fill="#1E293B">&bull; Induction agent of choice for severe heart failure,</text>
              <text x="54" y="313" fontSize="10.5" fill="#475569">valvular lesions &amp; hypovolemic shock</text>

              <rect x="438" y="204" width="374" height="126" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
              <text x="625" y="227" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">
                ADRENAL CORTICAL SUPPRESSION
              </text>
              <text x="454" y="252" fontSize="11" fill="#1E293B">&bull; Dose-dependent, reversible inhibition of:</text>
              <text x="466" y="271" fontSize="11" fontWeight="700" fill="#991B1B">- 11-&beta;-hydroxylase (Primary block)</text>
              <text x="466" y="289" fontSize="11" fontWeight="600" fill="#991B1B">- 17-&alpha;-hydroxylase (Secondary block)</text>
              <text x="454" y="311" fontSize="11" fill="#1E293B">&bull; Abolishes cortisol &amp; aldosterone for 24&ndash;48 h</text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> Carboxylated <strong>imidazole ester</strong> derivative.
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>Ethyl-1-(1-phenylethyl)-1H-imidazole-5-carboxylate</strong>. Possesses an asymmetric chiral carbon atom; exists as two optical enantiomers. The clinical preparation is administered as the <strong>single pure <MathTex tex="R(+)" /> enantiomer</strong>, which possesses <strong>5 to 10 times the hypnotic and <MathTex tex="\text{GABA}_A" />-potentiating potency of the <MathTex tex="S(-)" /> form</strong>. Weak base with a <strong><MathTex tex="\text{pKa}" /> of 4.2</strong>; molecular weight is <strong>244.3 g/mol</strong>.
              </li>
              <li>
                <strong>Commercial Preparation:</strong> Clear aqueous solution containing <strong>2 mg/mL (0.2%) etomidate in a solvent vehicle of 35% v/v propylene glycol and water</strong> (<MathTex tex="\text{pH } 8.1" />). <em>Etomidate-Lipuro</em> uses medium- and long-chain triglycerides to abolish the venous irritation and severe pain on injection associated with propylene glycol.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Selectively targets the <strong><MathTex tex="\text{GABA}_A" /> receptor complex</strong> without acting on other ligand-gated ion channels. Binds directly to allosteric sites on the <strong><MathTex tex="\beta_3" /> subunit</strong>, enhancing receptor affinity for endogenous GABA and increasing chloride conductance to hyperpolarize the postsynaptic membrane.
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Induction of General Anaesthesia:</em> <strong>0.2 to 0.4 mg/kg IV bolus</strong> (administered over 30–60 seconds).
                  </li>
                  <li>
                    <em>Preoperative Preparation in Cushing&apos;s Syndrome:</em> Inhibits steroidogenesis to control severe hypercortisolemia prior to surgical adrenalectomy.
                  </li>
                  <li>
                    <em>Continuous Infusion:</em> Strictly avoided due to prolonged adrenal suppression.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> Administered strictly intravenously for anaesthesia (transmucosal formulations undergo rapid oral mucosal uptake while bypassing first-pass hepatic extraction).
              </li>
              <li>
                <strong>Distribution:</strong> Due to its low <MathTex tex="\text{pKa}" /> (4.2), <strong>&gt;99% of etomidate is un-ionized and highly lipid-soluble at physiological <MathTex tex="\text{pH}" /> (7.4)</strong>. <strong>75% to 77% bound to plasma proteins (predominantly albumin)</strong>. Unconsciousness occurs within <strong>one arm-brain circulation time (15–45 seconds)</strong>; awakening occurs in <strong>6 to 10 minutes</strong> via rapid <strong>redistribution to skeletal muscle and fat stores</strong>. High steady-state volume (<MathTex tex="\text{V}_{\text{ss}} = 3.0\text{ to }4.5\text{ L/kg}" />).
              </li>
              <li>
                <strong>Metabolism:</strong> Rapid and extensive ester hydrolysis by <strong>hepatic microsomal carboxylesterases and circulating plasma esterases</strong>, yielding <strong>inactive carboxylic acid metabolites</strong> (predominantly <em>R-(+)-1-(1-phenylethyl)-1H-imidazole-5-carboxylic acid</em>) and ethanol. High clearance (<strong>870 to 1700 mL/min / 10–20 mL/kg/min</strong>).
              </li>
              <li>
                <strong>Elimination:</strong> Terminal elimination half-life (<MathTex tex="t_{1/2\beta}" />) is <strong>1.0 to 4.7 hours</strong>. <strong>75% to 87% is excreted renally as inactive carboxylic acid metabolites</strong>; only <strong>2% to 3% unchanged in urine</strong>; 10% to 13% via biliary/fecal routes.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong> <strong>Exceptional Cardiovascular Stability</strong>—heart rate, stroke volume, myocardial contractility, cardiac output, and mean arterial pressure remain largely unaltered; preserves autonomic and baroreceptor reflexes. Reduces <MathTex tex="\text{CMRO}_2" /> by ~45%, cerebral blood flow by 20–30%, ICP, and intraocular pressure while maintaining cerebral perfusion pressure.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Adrenocortical Suppression:</strong> A single clinical induction dose (0.3 mg/kg) produces <strong>potent, reversible, dose-dependent inhibition of the mitochondrial cytochrome P450 enzyme <MathTex tex="11\beta" />-hydroxylase</strong> (and to a lesser degree <MathTex tex="17\alpha" />-hydroxylase), blocking conversion of 11-deoxycortisol to <strong>cortisol</strong> and 11-deoxycorticosterone to <strong>aldosterone</strong> for <strong>24 to 48 hours</strong>. <em>Historical continuous infusions in ICU septic trauma patients increased mortality, leading to a ban on infusion regimens</em>.
                  </li>
                  <li>
                    <em>High Incidence of PONV:</em> Postoperative nausea and vomiting occurs in <strong>20% to 40%</strong> of patients (amplified by opioids).
                  </li>
                  <li>
                    <em>Severe Pain on Injection &amp; Thrombophlebitis:</em> Occurs in <strong>25% to 50%</strong> of patients receiving the propylene glycol preparation.
                  </li>
                  <li>
                    <em>Involuntary Myoclonic Muscle Movements:</em> Observed in <strong>30% to 60%</strong> of unpremedicated patients during induction (subcortical/thalamocortical motor disinhibition; attenuated by opioids or benzodiazepines).
                  </li>
                  <li>
                    <em>EEG Activations:</em> Triggers seizure-like spike-wave discharges and epileptiform activity in cortical foci in up to 20% of patients with pre-existing epilepsy.
                  </li>
                  <li>
                    <em>Antiplatelet Effect:</em> Prolongs bleeding time via inhibition of ADP- and collagen-induced platelet aggregation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong> Opioids (fentanyl/alfentanil) attenuate injection pain and myoclonic jerking, but potentiate PONV and respiratory depression. May weakly inhibit plasma cholinesterase, prolonging mivacurium or suxamethonium neuromuscular blockade.
              </li>
            </ul>
          </div>
        </article>

        {/* DRUG 4: KETAMINE */}
        <article className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 4: Ketamine (Ketalar)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 880 355"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Ketamine multi-receptor signaling cascade across NMDA receptor antagonism, central sympathomimetic outflow, and off-target actions"
            >
              <defs>
                <marker id="hyp-ket-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
              </defs>

              <rect x="190" y="14" width="500" height="36" rx="8" fill="#1E3A8A" />
              <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                KETAMINE: MULTI-RECEPTOR SIGNALING CASCADE
              </text>

              <rect x="145" y="64" width="590" height="46" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="440" y="83" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Phencyclidine Derivative: 2-(2-chlorophenyl)-2-(methylamino)cyclohexanone
              </text>
              <text x="440" y="101" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                Chiral center: S(+) esketamine &amp; R(&minus;) ketamine enantiomers
              </text>

              <line x1="440" y1="110" x2="440" y2="132" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="154" y1="132" x2="726" y2="132" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="154" y1="132" x2="154" y2="150" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ket-blue)" />
              <line x1="440" y1="132" x2="440" y2="150" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ket-blue)" />
              <line x1="726" y1="132" x2="726" y2="150" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-ket-blue)" />

              <rect x="20" y="156" width="268" height="180" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <rect x="20" y="156" width="268" height="34" rx="8" fill="#1D4ED8" />
              <text x="154" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">NMDA RECEPTOR ANTAGONISM</text>
              <text x="34" y="212" fontSize="11" fill="#1E293B">&bull; Non-competitive, use-dependent</text>
              <text x="44" y="228" fontSize="10.5" fill="#475569">blockade of PCP pore site</text>
              <text x="34" y="252" fontSize="11" fill="#1E293B">&bull; Arrests Ca2+ &amp; Na+ influx</text>
              <text x="34" y="276" fontSize="11" fill="#1E293B">&bull; Produces &ldquo;Dissociative Anaesthesia&rdquo;</text>
              <text x="44" y="292" fontSize="10.5" fill="#475569">(EEG thalamo-cortical / limbic</text>
              <text x="44" y="308" fontSize="10.5" fill="#475569">dissociation)</text>

              <rect x="306" y="156" width="268" height="180" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <rect x="306" y="156" width="268" height="34" rx="8" fill="#D97706" />
              <text x="440" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">CENTRAL SNS OUTFLOW</text>
              <text x="320" y="212" fontSize="11" fill="#1E293B">&bull; Inhibits neuronal uptake-1 of</text>
              <text x="330" y="228" fontSize="10.5" fill="#475569">catecholamines (cocaine-like)</text>
              <text x="320" y="252" fontSize="11" fill="#1E293B">&bull; Stimulates central SNS outflow</text>
              <text x="330" y="268" fontSize="10.5" fontWeight="600" fill="#B45309">&rarr; &uarr;HR, &uarr;BP, &uarr;CO, &uarr;SVR, &uarr;MVO2</text>
              <text x="320" y="294" fontSize="11" fontWeight="700" fill="#B91C1C">&bull; CAUTION: Direct myocardial</text>
              <text x="330" y="310" fontSize="10.5" fontWeight="600" fill="#991B1B">depressant in depleted shock</text>

              <rect x="592" y="156" width="268" height="180" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="592" y="156" width="268" height="34" rx="8" fill="#0284C7" />
              <text x="726" y="178" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">OFF-TARGET ACTIONS</text>
              <text x="606" y="212" fontSize="11" fill="#1E293B">&bull; Weak &mu;, &kappa;, &delta; opioid receptor agonism</text>
              <text x="606" y="240" fontSize="11" fill="#1E293B">&bull; Muscarinic anticholinergic blockade</text>
              <text x="616" y="256" fontSize="10.5" fill="#475569">(bronchodilation, delirium)</text>
              <text x="606" y="284" fontSize="11" fill="#1E293B">&bull; Sodium channel blockade</text>
              <text x="616" y="300" fontSize="10.5" fill="#475569">(local anaesthetic effect)</text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> <strong>Phencyclidine derivative</strong> (specifically an arylcyclohexylamine).
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>2-(2-chlorophenyl)-2-(methylamino)cyclohexan-1-one</strong>. Contains an asymmetric chiral carbon center yielding two optical enantiomers: <strong><MathTex tex="S(+)" />-ketamine (esketamine)</strong> and <strong><MathTex tex="R(-)" />-ketamine</strong>.
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em><MathTex tex="S(+)" />-Enantiomer:</em> <strong>Possesses 4 times greater affinity for the NMDA receptor and 2 to 3 times greater analgesic and anaesthetic potency than the <MathTex tex="R(-)" /> form</strong>. Cleared more rapidly, induces less cognitive impairment and psychomotor fatigue, and produces fewer emergence reactions.
                  </li>
                  <li>
                    <em>Racemic Formulation:</em> 50:50 mixture of <MathTex tex="S(+)" /> and <MathTex tex="R(-)" /> enantiomers.
                  </li>
                  <li>
                    <em>Physicochemical Properties:</em> Water-soluble white crystalline salt with a <strong><MathTex tex="\text{pKa}" /> of 7.5</strong>; molecular weight is <strong>238 g/mol</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Commercial Preparation:</strong> Clear, colorless aqueous solution in concentrations of <strong>10 mg/mL (1%), 50 mg/mL (5%), or 100 mg/mL (10%)</strong>, formulated with <strong>benzethonium chloride (0.1 mg/mL)</strong> as a preservative (<MathTex tex="\text{pH } 3.5\text{ to }5.5" />). <em>Preservative-free solutions</em> are mandatory for neuroaxial (intrathecal or epidural) administration to avoid neurotoxicity.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Primary Mechanism:</em> <strong>Non-competitive, open-channel, use-dependent antagonist at the NMDA receptor complex</strong>. Binds to the phencyclidine recognition site within the channel pore, preventing influx of <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Na}^+" /> even with bound glutamate.
                  </li>
                  <li>
                    <em>Multi-Receptor Targets:</em> (1) Weak agonist at <strong><MathTex tex="\mu" />- and <MathTex tex="\kappa" />-opioid receptors</strong>; (2) inhibits neuronal reuptake (Uptake-1) of <strong>norepinephrine, dopamine, and serotonin</strong> (cocaine-like effect), augmenting descending inhibitory pain pathways; (3) antagonist at central <strong>muscarinic and nicotinic receptors</strong> (bronchodilation, sympathomimetic outflow, emergence delirium); and (4) blocks neuronal voltage-gated <strong>sodium channels</strong> and L-type calcium channels.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Induction of General Anaesthesia:</em> <strong>1.0 to 2.0 mg/kg IV</strong> (acts in 30–60 seconds; lasts 5–15 minutes) or <strong>4.0 to 10.0 mg/kg IM</strong> (onset 2–8 minutes).
                  </li>
                  <li>
                    <em>Maintenance of Anaesthesia:</em> <strong>10 to 50 mcg/kg/min IV infusion</strong>.
                  </li>
                  <li>
                    <em>Sub-Anaesthetic Perioperative Analgesia:</em> <strong>0.15 to 0.5 mg/kg IV bolus</strong> followed by <strong>2 to 5 mcg/kg/min (0.1–0.3 mg/kg/hour)</strong>, providing profound opioid-sparing analgesia and preventing hyperalgesia.
                  </li>
                  <li>
                    <em>Procedural Sedation:</em> <strong>0.2 to 0.75 mg/kg IV</strong> or <strong>2 to 4 mg/kg IM</strong>.
                  </li>
                  <li>
                    <em>Status Asthmaticus:</em> Reverses refractory bronchospasm via direct relaxation of bronchial smooth muscle and catecholamine reuptake inhibition.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> Highly flexible route bioavailability: <strong>IV (100%), IM (93%), Intranasal (25–50%), Oral (20–25%)</strong> (extensive hepatic first-pass metabolism orally).
              </li>
              <li>
                <strong>Distribution:</strong> Highly lipophilic (10× that of thiopental). At <MathTex tex="\text{pH } 7.4" /> (<MathTex tex="\text{pKa } 7.5" />), <strong>44% to 50% exists in the un-ionized, active lipophilic form</strong>. Exceptionally low plasma protein binding (<strong>20% to 50%</strong>, predominantly <MathTex tex="\alpha_1" />-acid glycoprotein). High <MathTex tex="\text{V}_{\text{ss}} = 2.5\text{ to }3.5\text{ L/kg}" />; <MathTex tex="t_{1/2\alpha}" /> is <strong>10 to 15 minutes</strong>; emergence occurs via <strong>redistribution across lipid membranes from brain to muscle and fat</strong>.
              </li>
              <li>
                <strong>Metabolism:</strong> Extensively biotransformed in the liver via <strong>CYP3A4, CYP2B6, and CYP2C9</strong>: (1) <em>Phase I N-Demethylation</em> converts ketamine to <strong>norketamine</strong> (Metabolite I), retaining <strong>30% of the parent drug&apos;s analgesic and hypnotic potency</strong>; (2) <em>Hydroxylation</em> to <em>hydroxynorketamine</em>; (3) <em>Phase II Glucuronidation</em>. High hepatic extraction ratio (<strong>0.9</strong>); clearance <strong>1200 to 1500 mL/min (15–20 mL/kg/min)</strong>, dependent primarily on hepatic blood flow.
              </li>
              <li>
                <strong>Elimination:</strong> <MathTex tex="t_{1/2\beta}" /> is <strong>2.0 to 3.0 hours</strong>. <strong>&gt;90% excreted renally as inactive glucuronide conjugates</strong>; ~4% as unchanged ketamine and 2% as norketamine in urine.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Dissociative Anaesthesia:</strong> A cataleptic state wherein the patient appears awake with eyes open and slow nystagmic gaze, but is profoundly amnesic, unresponsive to surgical pain, and mentally detached. Electroencephalographically demonstrates <strong>functional dissociation between the limbic system (hippocampus) and frontoparietal thalamocortical sensory pathways</strong> (loss of alpha rhythms replaced by synchronized theta and delta wave bursts).
                  </li>
                  <li>
                    <em>Profound Somatic Analgesia:</em> Intense analgesia at low plasma concentrations (<strong>0.1–0.15 mcg/mL</strong>), attenuating spinal wind-up and central sensitization.
                  </li>
                  <li>
                    <em>Airway &amp; Respiration:</em> Preserves spontaneous ventilation and upper airway protective reflexes (though laryngospasm can still occur); produces <strong>potent bronchial smooth muscle relaxation and bronchodilation</strong>.
                  </li>
                  <li>
                    <em>Cardiovascular System:</em> Indirect central sympathomimetic stimulation increases <strong>heart rate, systolic and diastolic blood pressure, cardiac output, SVR, and pulmonary artery pressure</strong>, elevating <MathTex tex="\text{MVO}_2" />.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Emergence Delirium &amp; Psychotomimetic Reactions:</em> Occurs in <strong>10% to 30%</strong> of patients during recovery (vivid, terrifying dreams, floating sensations, hallucinations, delirium; attenuated by midazolam, propofol, or sensory isolation).
                  </li>
                  <li>
                    <em>Neurovascular Effects:</em> Direct cerebral vasodilation increases <strong>CBF (by up to 60%), ICP, and IOP</strong>.
                  </li>
                  <li>
                    <em>Hypersalivation (Sialorrhoea):</em> Markedly increases tracheobronchial and salivary secretions; co-administration of an antisialagogue (glycopyrrolate) is recommended to prevent laryngospasm.
                  </li>
                  <li>
                    <em>Direct Myocardial Depression:</em> In critically ill, septic, or trauma patients who have <strong>exhausted their endogenous catecholamine reserves</strong>, ketamine&apos;s unmasked direct negative inotropic actions can trigger <strong>acute circulatory collapse and cardiac arrest</strong>.
                  </li>
                  <li>
                    <em>Postoperative Nausea &amp; Vomiting:</em> High incidence of PONV.
                  </li>
                  <li>
                    <em>Chronic Abuse Toxicity:</em> Severe ulcerative <strong>interstitial cystitis</strong> and micro-bladder formation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong> Midazolam suppresses emergence delirium, lowers cardiovascular stimulation, and prolongs elimination half-life. Potentiates exogenous adrenaline, noradrenaline, and ephedrine (risk of malignant arrhythmias/hypertensive crisis). Co-administration with theophylline lowers seizure threshold.
              </li>
            </ul>
          </div>
        </article>

        {/* DRUG 5: MIDAZOLAM */}
        <article className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 5: Midazolam (Hypnovel)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 315"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Midazolam pH-dependent tautomerism: in acidic vial (pH < 4.0) the imidazole ring is open and polar/water-soluble; in blood (pH 7.4) the ring closes spontaneously into a lipophilic tertiary base (89% unionized)"
            >
              <defs>
                <marker id="hyp-mid-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="hyp-mid-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
                </marker>
              </defs>

              <rect x="200" y="14" width="440" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                MIDAZOLAM: pH-DEPENDENT TAUTOMERISM
              </text>

              <rect x="120" y="64" width="600" height="44" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="420" y="83" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Water-soluble Imidazole-Fused Benzodiazepine:
              </text>
              <text x="420" y="100" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                8-chloro-6-(2-fluorophenyl)-1-methyl-4H-imidazo[1,5-a]benzodiazepine
              </text>

              <line x1="420" y1="108" x2="420" y2="128" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="128" x2="625" y2="128" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="215" y1="128" x2="215" y2="146" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-mid-blue)" />
              <line x1="625" y1="128" x2="625" y2="146" stroke="#059669" strokeWidth="2" markerEnd="url(#hyp-mid-green)" />

              <rect x="28" y="152" width="374" height="145" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="215" y="175" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                IN VIAL (pH &lt; 4.0; Buffer pH 3.5)
              </text>
              <text x="215" y="195" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1D4ED8">
                Imidazole Ring is OPENED
              </text>
              <text x="44" y="220" fontSize="11" fill="#1E293B">&bull; Positively charged, polar quaternary nitrogen</text>
              <text x="44" y="241" fontSize="11" fill="#1E293B">&bull; Highly soluble in aqueous saline solution</text>
              <text x="44" y="262" fontSize="11" fill="#1E293B">&bull; Zero injection pain or venous thrombophlebitis</text>
              <text x="54" y="278" fontSize="10.5" fill="#475569">(requires no propylene glycol solvent)</text>

              <rect x="438" y="152" width="374" height="145" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
              <text x="625" y="175" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">
                IN BLOOD (pH 7.4)
              </text>
              <text x="625" y="195" textAnchor="middle" fontSize="11" fontWeight="700" fill="#059669">
                Imidazole Ring CLOSES Spontaneously
              </text>
              <text x="454" y="220" fontSize="11" fill="#1E293B">&bull; Highly lipophilic, uncharged tertiary base</text>
              <text x="454" y="241" fontSize="11" fill="#1E293B">&bull; 89% exists in the un-ionized form</text>
              <text x="454" y="262" fontSize="11" fill="#1E293B">&bull; Rapidly traverses the blood-brain barrier</text>
              <text x="454" y="283" fontSize="11" fontWeight="600" fill="#047857">&bull; Onset of sedation in 60&ndash;90 seconds</text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> Short-acting water-soluble <strong>benzodiazepine</strong>.
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>8-chloro-6-(2-fluorophenyl)-1-methyl-4H-imidazo[1,5-a]benzodiazepine</strong>. Molecular weight is <strong>325.8 g/mol</strong>; weak base with a <strong><MathTex tex="\text{pKa}" /> of 6.15 to 6.5</strong>.
              </li>
              <li>
                <strong>Commercial Preparation:</strong> Clear aqueous solution containing <strong>1 mg/mL, 2 mg/mL, or 5 mg/mL midazolam hydrochloride buffered with hydrochloric acid and sodium chloride to <MathTex tex="\text{pH } 3.0\text{ to }3.5" /></strong>.
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>pH-Dependent Tautomeric Ring-Opening Equilibrium:</em> At <MathTex tex="\text{pH} < 4.0" /> inside the ampoule, the imidazole ring remains <strong>open</strong> (polar, water-soluble, eliminating need for propylene glycol and preventing pain/thrombophlebitis). In blood (<MathTex tex="\text{pH } 7.4" />), the ring <strong>spontaneously closes</strong>, forming a highly lipophilic, un-ionized molecule that rapidly crosses the BBB.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Positive allosteric modulator at the <strong><MathTex tex="\text{GABA}_A" /> receptor</strong>, binding to the benzodiazepine site at the interface between <strong><MathTex tex="\alpha" /> and <MathTex tex="\gamma_2" /> subunits</strong>. <strong>Increases the frequency of chloride channel opening</strong> in response to endogenous GABA. <em>Physiological Ceiling Effect:</em> Cannot directly open chloride channels in the absence of GABA, conferring a wider safety margin than barbiturates.
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Premedication / Anxiolysis:</em> <strong>0.02 to 0.05 mg/kg IV</strong> or <strong>0.5 mg/kg oral</strong> (max 20 mg in children).
                  </li>
                  <li>
                    <em>Procedural Sedation:</em> <strong>0.5 to 2.0 mg IV titrated slowly</strong> over 2 minutes (up to 0.05–0.1 mg/kg).
                  </li>
                  <li>
                    <em>Induction of General Anaesthesia:</em> <strong>0.15 to 0.35 mg/kg IV</strong> (slower onset: 60–120 seconds).
                  </li>
                  <li>
                    <em>ICU Sedation / Status Epilepticus:</em> <strong>0.03 to 0.2 mg/kg/hour infusion</strong>.
                  </li>
                  <li>
                    <em>Pharmacological Antidote:</em> Competitively reversed by <strong>Flumazenil</strong> (dose <strong>0.1 to 0.2 mg IV</strong> titrated up to 1.0 mg).
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> Rapid across all routes; <strong>oral bioavailability is 30% to 50%</strong> (significant intestinal and hepatic CYP3A4 first-pass metabolism).
              </li>
              <li>
                <strong>Distribution:</strong> Highly lipophilic at physiological <MathTex tex="\text{pH}" />; <strong>95% to 98% bound to plasma proteins (predominantly albumin)</strong>. <MathTex tex="t_{1/2\alpha}" /> is <strong>6 to 15 minutes</strong>; <MathTex tex="\text{V}_{\text{ss}}" /> is <strong>0.8 to 1.5 L/kg</strong>.
              </li>
              <li>
                <strong>Metabolism:</strong> Extensively metabolized in liver and gut wall by <strong>CYP3A4 and CYP3A5</strong> via allylic hydroxylation to form <strong>1-hydroxymidazolam (alpha-hydroxymidazolam)</strong>, retaining <strong>50% of the parent drug&apos;s pharmacological activity</strong>. Rapidly conjugated to <em>1-hydroxymidazolam-glucuronide</em>; in renal failure, this active glucuronide accumulates, causing <strong>prolonged sedation and delayed awakening</strong>. High hepatic clearance (<strong>300 to 500 mL/min / 5.8–9.0 mL/kg/min</strong>).
              </li>
              <li>
                <strong>Elimination:</strong> <MathTex tex="t_{1/2\beta}" /> is <strong>1.5 to 3.5 hours</strong> (shortest among traditional benzodiazepines). <strong>60% to 80% excreted in urine</strong> as glucuronide conjugates; &lt;1% unchanged. Context-sensitive half-time increases significantly following infusions &gt;12–24 hours.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong> Potent <strong>anterograde amnesia</strong>; anxiolysis, sedation, and hypnosis; anticonvulsant activity; centrally mediated skeletal muscle relaxation; reduces <MathTex tex="\text{CMRO}_2" /> and CBF while preserving cerebrovascular <MathTex tex="\text{PaCO}_2" /> reactivity.
              </li>
              <li>
                <strong>Side Effects:</strong> Blunts ventilatory response to hypercapnia and hypoxia (central apnoea with opioids); mild decrease in MAP and SVR; paradoxical aggression/agitation in &lt;1% (children and elderly).
              </li>
              <li>
                <strong>Important Drug Interactions:</strong> <strong>CYP3A4 inhibitors</strong> (macrolides, azole antifungals, diltiazem, verapamil) increase midazolam AUC by <strong>2- to 5-fold</strong>, causing profound prolonged sedation. Marked synergistic respiratory depression and hypotension with opioids.
              </li>
            </ul>
          </div>
        </article>

        {/* DRUG 6: DEXMEDETOMIDINE */}
        <article className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Drug 6: Dexmedetomidine (Precedex)
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 860 350"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Dexmedetomidine locus coeruleus signaling showing central Gi-coupled alpha2A cooperative sedation without respiratory depression and peripheral biphasic vascular response via alpha2B vasoconstriction followed by central sympatholysis"
            >
              <defs>
                <marker id="hyp-dex-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="hyp-dex-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#D97706" />
                </marker>
              </defs>

              <rect x="195" y="14" width="470" height="36" rx="8" fill="#1E3A8A" />
              <text x="430" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                DEXMEDETOMIDINE: LOCUS COERULEUS SIGNALING
              </text>

              <rect x="155" y="64" width="550" height="44" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="430" y="83" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
                Highly selective &alpha;2-adrenoceptor agonist (&alpha;2:&alpha;1 ratio = 1620:1)
              </text>
              <text x="430" y="100" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
                D-enantiomer of medetomidine (Imidazole derivative)
              </text>

              <line x1="430" y1="108" x2="430" y2="128" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="220" y1="128" x2="640" y2="128" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="220" y1="128" x2="220" y2="146" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#hyp-dex-blue)" />
              <line x1="640" y1="128" x2="640" y2="146" stroke="#D97706" strokeWidth="2" markerEnd="url(#hyp-dex-amber)" />

              <rect x="24" y="152" width="392" height="178" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="220" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
                CENTRAL LOCUS COERULEUS (PONS)
              </text>
              <text x="40" y="200" fontSize="11" fill="#1E293B">&bull; Activates inhibitory Gi-coupled &alpha;2A receptors</text>
              <text x="40" y="222" fontSize="11" fill="#1E293B">&bull; Inhibits adenylyl cyclase &rarr; Opens inward-rectifying</text>
              <text x="50" y="238" fontSize="10.5" fill="#475569">K+ channels &amp; inhibits Ca2+ influx</text>
              <text x="40" y="260" fontSize="11" fill="#1E293B">&bull; Abolishes noradrenaline release</text>
              <text x="40" y="284" fontSize="11" fontWeight="700" fill="#047857">&bull; Produces &ldquo;Cooperative, Rousable Sedation&rdquo;</text>
              <text x="50" y="301" fontSize="10.5" fill="#334155">(resembles Stage N3 NREM sleep; minimal resp. depression)</text>

              <rect x="444" y="152" width="392" height="178" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <text x="640" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
                PERIPHERAL VASCULATURE (BIPHASIC)
              </text>
              <text x="460" y="200" fontSize="11" fontWeight="700" fill="#B91C1C">1. RAPID IV BOLUS:</text>
              <text x="470" y="218" fontSize="10.5" fill="#1E293B">Direct vascular smooth muscle &alpha;2B stimulation</text>
              <text x="470" y="235" fontSize="10.5" fontWeight="600" fill="#991B1B">&rarr; Intense vasoconstriction, transient HTN &amp; reflex bradycardia</text>
              <text x="460" y="266" fontSize="11" fontWeight="700" fill="#1E3A8A">2. SUSTAINED INFUSION:</text>
              <text x="470" y="284" fontSize="10.5" fill="#1E293B">Central sympatholysis dominates</text>
              <text x="470" y="301" fontSize="10.5" fontWeight="600" fill="#1E40AF">&rarr; Progressive hypotension &amp; sustained bradycardia</text>
            </svg>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Group &amp; Classification:</strong> Highly selective central <strong><MathTex tex="\alpha_2" />-adrenoceptor agonist</strong> (chemically an imidazole derivative).
              </li>
              <li>
                <strong>Chemical Structure:</strong> <strong>(+)-4-[(1S)-1-(2,3-dimethylphenyl)ethyl]-1H-imidazole</strong>. Active dextrorotatory <strong>S-enantiomer of medetomidine</strong> (L-enantiomer is inactive). Molecular weight <strong>200.28 g/mol</strong>; weak base with <strong><MathTex tex="\text{pKa}" /> 7.1</strong>.
              </li>
              <li>
                <strong>Selectivity Profile:</strong> Exhibits an <strong><MathTex tex="\alpha_2:\alpha_1" /> adrenoceptor selectivity ratio of 1620:1</strong> (compared to 220:1 for clonidine), making it approximately <strong>8 times more selective for the <MathTex tex="\alpha_2" />-receptor than clonidine</strong>.
              </li>
              <li>
                <strong>Commercial Preparation:</strong> Clear, colorless aqueous solution of <strong>100 mcg/mL</strong> dexmedetomidine hydrochloride in 0.9% sodium chloride (<MathTex tex="\text{pH } 4.5\text{ to }7.0" />), diluted to <strong>4 mcg/mL</strong> prior to infusion.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Binds to transmembrane <strong><MathTex tex="\text{G}_i/\text{G}_o" />-protein-coupled <MathTex tex="\alpha_{2A}" />-adrenoceptors</strong> within the <strong>locus coeruleus</strong> of the pons. Inhibits adenylyl cyclase (<MathTex tex="\downarrow \text{cAMP}" />), activates inwardly rectifying potassium channels (<MathTex tex="\text{GIRK}" />) to hyperpolarize neurons, and inhibits presynaptic voltage-gated calcium channels to <strong>block norepinephrine release</strong>. Produces <strong>cooperative &ldquo;conscious sedation&rdquo;</strong> closely replicating physiological <strong>Stage 3 NREM (slow-wave) sleep</strong>. Analgesic actions occur via <MathTex tex="\alpha_{2A}" /> and <MathTex tex="\alpha_{2C}" /> receptors in the <strong>substantia gelatinosa of the dorsal horn</strong>, reducing substance P and glutamate release.
              </li>
              <li>
                <strong>Usage &amp; Clinical Dosing:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Procedural Sedation / Awake Fibreoptic Intubation (AFOI):</em> <strong>Loading dose of 1.0 mcg/kg IV over 10 minutes</strong>, followed by <strong>0.2 to 0.7 mcg/kg/hour</strong>.
                  </li>
                  <li>
                    <em>ICU Sedation in Mechanically Ventilated Patients:</em> <strong>0.2 to 1.4 mcg/kg/hour</strong> (bolus omitted in critically ill patients).
                  </li>
                  <li>
                    <em>Adjunct in General Anaesthesia:</em> Blunts neuroendocrine stress response, decreasing volatile MAC and systemic opioid requirements by up to 50%.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Absorption:</strong> IV infusion is standard; intranasal bioavailability is <strong>65%</strong>.
              </li>
              <li>
                <strong>Distribution:</strong> High plasma protein binding (<strong>94%</strong>, albumin and <MathTex tex="\alpha_1" />-acid glycoprotein). Rapid redistribution (<MathTex tex="t_{1/2\alpha} = 6" /> minutes); <MathTex tex="\text{V}_{\text{ss}} = 1.33\text{ to }2.0\text{ L/kg}" />.
              </li>
              <li>
                <strong>Metabolism:</strong> Almost complete hepatic biotransformation via direct glucuronidation (<strong>UGT2B10 and UGT1A4</strong>, 34%) and Phase I oxidation (<strong>CYP2A6</strong>) to <strong>inactive metabolites</strong>. High systemic clearance of <strong>39 L/hour (approx. 9–10 mL/kg/min)</strong>.
              </li>
              <li>
                <strong>Elimination:</strong> <MathTex tex="t_{1/2\beta}" /> is <strong>2.0 to 2.5 hours</strong>; <strong>95% excreted in urine</strong> and 4% in feces as inactive metabolites.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Intended Effects:</strong> <strong>Sedation without Respiratory Depression</strong> (preserves spontaneous ventilation, hypercapnic drive, and airway patency); anxiolysis and profound <strong>opioid-sparing analgesia</strong>; <strong>significant reduction in ICU delirium</strong> and mechanical ventilation duration; antisialagogue effect (facilitating AFOI).
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Biphasic Cardiovascular Response:</strong> (1) <em>Initial Phase (Transient Hypertension):</em> Rapid loading infusions stimulate vascular smooth muscle <strong><MathTex tex="\alpha_{2B}" />-adrenoceptors</strong>, triggering vasoconstriction, elevated SVR, and reflex bradycardia. (2) <em>Secondary Phase (Sustained Hypotension &amp; Bradycardia):</em> Central locus coeruleus sympatholysis reduces sympathetic outflow; asystole and heart block reported in conduction disease.
                  </li>
                  <li>
                    <em>Xerostomia:</em> Dry mouth in ~10%.
                  </li>
                  <li>
                    <em>Rebound Hypertension:</em> Sudden cessation after prolonged infusions (&gt;24–48 hours) can trigger rebound hypertension, tachycardia, and agitation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong> Lowers volatile anaesthetic <strong>MAC by 30% to 50%</strong> and reduces propofol requirements. Synergistic bradycardia and high-degree heart block with <strong><MathTex tex="\beta" />-blockers, verapamil, diltiazem, or digoxin</strong>.
              </li>
            </ul>
          </div>
        </article>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: MASTER COMPARISON MATRIX */}
      <section id="hyp-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Master Comparative Pharmacological Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pharmacological Property</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Propofol (Alkylphenol)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Thiopental Sodium (Thiobarbiturate)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Etomidate (Imidazole Ester)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Ketamine (Phencyclidine)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Midazolam (Benzodiazepine)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Dexmedetomidine (Selective <MathTex tex="\alpha_2" />-Agonist)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Molecular Target</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{GABA}_A" /> Receptor (<MathTex tex="\beta_3" />) &amp; Glycine Receptor</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{GABA}_A" /> Receptor (<MathTex tex="\alpha/\beta" />); AMPA/kainate block; GABA-independent gate</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{GABA}_A" /> Receptor (<MathTex tex="\beta_3" />) (selective)</td>
                <td className="p-3.5 align-top">NMDA Receptor pore (PCP site); Opioid; Monoaminergic</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{GABA}_A" /> Receptor (<MathTex tex="\alpha/\gamma_2" /> interface)</td>
                <td className="p-3.5 align-top">Central <MathTex tex="\alpha_2" />-Adrenoceptors (Locus Coeruleus)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Formulation &amp; pH / pKa</td>
                <td className="p-3.5 align-top">1%–2% lipid emulsion (egg/soya); pH 7.0–8.5; pKa 11.0</td>
                <td className="p-3.5 align-top">2.5% aqueous solution; reconstituted; pH 10.8; pKa 7.6</td>
                <td className="p-3.5 align-top">0.2% in 35% propylene glycol; pH 8.1; pKa 4.2</td>
                <td className="p-3.5 align-top">1%, 5%, 10% acidic aqueous; pH 3.5–5.5; pKa 7.5</td>
                <td className="p-3.5 align-top">Clear aqueous solution; pH 3.5 (ring open); pKa 6.2</td>
                <td className="p-3.5 align-top">100 mcg/mL solution; pH 4.5–7.0; pKa 7.1</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clinical Adult Dosing</td>
                <td className="p-3.5 align-top">1.5–2.5 mg/kg IV bolus; 4–12 mg/kg/hr TIVA</td>
                <td className="p-3.5 align-top">3–7 mg/kg IV bolus</td>
                <td className="p-3.5 align-top">0.2–0.4 mg/kg IV bolus</td>
                <td className="p-3.5 align-top">1–2 mg/kg IV; 4–10 mg/kg IM</td>
                <td className="p-3.5 align-top">0.02–0.05 mg/kg sed.; 0.15–0.3 mg/kg ind.</td>
                <td className="p-3.5 align-top">1 mcg/kg load over 10m; 0.2–0.7 mcg/kg/hr</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Onset Time</td>
                <td className="p-3.5 align-top">30–45 seconds (1 arm-brain circ.)</td>
                <td className="p-3.5 align-top">20–30 seconds (1 arm-brain circ.)</td>
                <td className="p-3.5 align-top">15–30 seconds (1 arm-brain circ.)</td>
                <td className="p-3.5 align-top">30–60 s (IV); 2–8 min (IM)</td>
                <td className="p-3.5 align-top">60–120 seconds (slower onset)</td>
                <td className="p-3.5 align-top">5–10 minutes (delayed)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Offset Mechanism (Single Dose)</td>
                <td className="p-3.5 align-top">Redistribution to muscle/fat (<MathTex tex="t_{1/2\alpha}" /> 1–3m)</td>
                <td className="p-3.5 align-top">Redistribution to muscle/fat (<MathTex tex="t_{1/2\alpha}" /> 8m)</td>
                <td className="p-3.5 align-top">Redistribution to muscle/fat (<MathTex tex="t_{1/2\alpha}" /> 2–4m)</td>
                <td className="p-3.5 align-top">Redistribution across membranes (<MathTex tex="t_{1/2\alpha}" /> 11m)</td>
                <td className="p-3.5 align-top">Redistribution &amp; rapid hepatic clearance</td>
                <td className="p-3.5 align-top">Redistribution; rapid elimination</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Protein Binding &amp; <MathTex tex="V_d" /> (L/kg)</td>
                <td className="p-3.5 align-top">98% (Albumin / RBCs); <MathTex tex="V_d" />: 4.0 L/kg</td>
                <td className="p-3.5 align-top">65%–86% (Albumin); <MathTex tex="V_d" />: 1.5–2.5</td>
                <td className="p-3.5 align-top">75%–77% (Albumin); <MathTex tex="V_d" />: 3.0–4.5</td>
                <td className="p-3.5 align-top">20%–50% (<MathTex tex="\alpha_1" />-AGP); <MathTex tex="V_d" />: 3.0</td>
                <td className="p-3.5 align-top">95%–98% (Albumin); <MathTex tex="V_d" />: 0.8–1.5</td>
                <td className="p-3.5 align-top">94% (Albumin / <MathTex tex="\alpha_1" />-AGP); <MathTex tex="V_d" />: 1.3–2.0</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clearance &amp; Metabolism</td>
                <td className="p-3.5 align-top">Hepatic UGT1A9/CYP2B6 &amp; lung/kidney (30–60 mL/kg/min)</td>
                <td className="p-3.5 align-top">Hepatic CYP2C19/CYP2B6; capacity-limited (2.5–4 mL/kg/min)</td>
                <td className="p-3.5 align-top">Hepatic &amp; plasma esterases (rapid hydrolysis; 10–20 mL/kg/min)</td>
                <td className="p-3.5 align-top">Hepatic CYP3A4/CYP2B6 (N-demethylation; 15–20 mL/kg/min)</td>
                <td className="p-3.5 align-top">Hepatic CYP3A4; rapid clearance (6–9 mL/kg/min)</td>
                <td className="p-3.5 align-top">Hepatic UGT2B10 &amp; CYP2A6 (glucuronidation; 9–10 mL/kg/min)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Active Metabolites</td>
                <td className="p-3.5 align-top">4-hydroxypropofol (1/3 potency)</td>
                <td className="p-3.5 align-top">Pentobarbital (active, long <MathTex tex="t_{1/2}" />)</td>
                <td className="p-3.5 align-top">None (inactive carboxylic)</td>
                <td className="p-3.5 align-top">Norketamine (30% potency)</td>
                <td className="p-3.5 align-top">1-hydroxymidazolam (50% potency; renal retention)</td>
                <td className="p-3.5 align-top">None</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Context-Sensitive Half-Time</td>
                <td className="p-3.5 align-top">Minimal increase (&lt;40 min at 8h)</td>
                <td className="p-3.5 align-top">Marked increase (saturable kinetics; prolonged sedation)</td>
                <td className="p-3.5 align-top">Minimal/moderate increase (<MathTex tex="t_{1/2\beta}" /> 1–4.7h)</td>
                <td className="p-3.5 align-top">Marked increase (unsuitable for TIVA)</td>
                <td className="p-3.5 align-top">Moderate/marked increase (&gt;12–24h)</td>
                <td className="p-3.5 align-top">Moderate (<MathTex tex="t_{1/2\beta}" /> 2.0–2.5h)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Hemodynamic Profile</td>
                <td className="p-3.5 align-top">Marked ↓MAP, ↓SVR, ↓CO; blunts baroreflex (bradycardia)</td>
                <td className="p-3.5 align-top">Moderate/severe ↓BP, ↓CO, ↓SVR; compensatory tachycardia</td>
                <td className="p-3.5 align-top">
                  <strong>Exceptional stability</strong> (minimal change in BP, CO, or SVR)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Indirect SNS stim.:</strong> ↑HR, ↑BP, ↑CO, ↑SVR; myocardial depression if catecholamines depleted
                </td>
                <td className="p-3.5 align-top">Mild ↓BP, ↓SVR; minimal direct cardiac depression</td>
                <td className="p-3.5 align-top">
                  <strong>Biphasic:</strong> Initial transient ↑BP; then sustained ↓MAP, ↓HR
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Ventilatory Profile</td>
                <td className="p-3.5 align-top">Marked apnoea; blunts response to <MathTex tex="\text{CO}_2" />; strong airway reflex blunting</td>
                <td className="p-3.5 align-top">Dose-dependent apnoea; poor reflex suppression (laryngospasm/bronchospasm)</td>
                <td className="p-3.5 align-top">Mild/transient resp. depression; maintains HPV</td>
                <td className="p-3.5 align-top">Minimal depression; preserves airway &amp; reflexes; potent bronchodilator</td>
                <td className="p-3.5 align-top">Dose-dependent resp. depression; synergistic apnoea with opioids</td>
                <td className="p-3.5 align-top">
                  <strong>Preserved spontaneous ventilation &amp; hypercapnic drive; airway patency</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Cerebral Dynamics</td>
                <td className="p-3.5 align-top">Marked ↓<MathTex tex="\text{CMRO}_2" />, ↓CBF, ↓ICP; maintains autoreg. &amp; <MathTex tex="\text{CO}_2" /> reactiv.</td>
                <td className="p-3.5 align-top">Marked ↓<MathTex tex="\text{CMRO}_2" /> (burst suppr.), ↓CBF, ↓ICP</td>
                <td className="p-3.5 align-top">Marked ↓<MathTex tex="\text{CMRO}_2" />, ↓CBF, ↓ICP; preserves CPP</td>
                <td className="p-3.5 align-top">
                  <strong>↑<MathTex tex="\text{CMRO}_2" />, ↑CBF, ↑ICP</strong> (cerebral vasodilation)
                </td>
                <td className="p-3.5 align-top">Moderate ↓<MathTex tex="\text{CMRO}_2" />, ↓CBF, ↓ICP; preserves <MathTex tex="\text{CO}_2" /> reactiv.</td>
                <td className="p-3.5 align-top">Moderate ↓CBF, ↓ICP; resembles physiological N3 sleep</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Key Negative Toxicities</td>
                <td className="p-3.5 align-top">Injection pain; PRIS (acidosis, rhabdo, asystole); lipid excess</td>
                <td className="p-3.5 align-top">Intra-arterial necrosis; porphyria crisis; anaphylaxis (1:20,000)</td>
                <td className="p-3.5 align-top">
                  <strong>Adrenal <MathTex tex="11\beta" />-OH block</strong> (cortisol suppression); high PONV; myoclonus
                </td>
                <td className="p-3.5 align-top">Emergence delirium; hallucinations; sialorrhoea; abuse potential</td>
                <td className="p-3.5 align-top">Prolonged sedation in renal failure (active metabolite); paradoxical disinhibition</td>
                <td className="p-3.5 align-top">Severe bradycardia; sinus arrest; heart block; rebound hypertension</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: MASTER EXAM PITFALLS */}
      <section id="hyp-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Exam Preparation: Pitfalls, Common Mistakes &amp; Tips
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Differentiating Propofol as a Sedative vs. Induction Agent
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Listing general induction properties (e.g., loss of consciousness in 30 seconds, apnoea) when asked why propofol is an ideal <strong>sedative agent</strong>.
            </li>
            <li>
              <strong>The Model Fact:</strong> High-scoring answers must link specific physicochemical and pharmacokinetic properties to <strong>sedative clinical endpoints</strong>: high lipid solubility and high clearance yield a <strong>rapidly titratable sedative depth without sudden deep anaesthesia</strong>; short context-sensitive half-time permits <strong>rapid wake-up for prompt neurological assessment</strong>; intrinsic antiemetic action prevents nausea during procedural sedation; and reduced <MathTex tex="\text{CMRO}_2" /> provides safe sedation in ventilated neurotrauma patients.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. The &ldquo;Propofol Has No Active Metabolites&rdquo; Misconception
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates frequently assert that propofol produces zero active metabolites.
            </li>
            <li>
              <strong>The Model Fact:</strong> While the glucuronide and sulfate conjugates are pharmacologically inactive, hepatic ring hydroxylation via CYP2B6 generates <strong>4-hydroxypropofol, which possesses approximately one-third (33%) of the hypnotic potency of the parent compound</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Confusion over Thiopental&apos;s Termination of Action vs. Elimination
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that patients awaken from a thiopental induction bolus because the drug is rapidly cleared or metabolized by the liver.
            </li>
            <li>
              <strong>The Model Fact:</strong> Awakening occurs strictly due to <strong>redistribution from the brain to muscle and fat tissues</strong> (<MathTex tex="t_{1/2\alpha} \approx 8" /> minutes). Elimination from the body is slow (<MathTex tex="t_{1/2\beta} \approx 11.5" /> hours) and capacity-limited (extraction ratio 0.15). With prolonged infusions, deep tissue compartments saturate, clearance transitions to zero-order, and the <strong>context-sensitive half-time rises dramatically</strong>, causing delayed emergence.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Incomplete Ketamine Mechanism of Action
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Writing only that ketamine is an &ldquo;NMDA antagonist&rdquo; and stopping there.
            </li>
            <li>
              <strong>The Model Fact:</strong> To achieve full marks, candidates must describe it as a <strong>non-competitive, open-channel blocker of the phencyclidine site on the NMDA receptor</strong>, while explicitly discussing its <strong>inhibition of neuronal catecholamine reuptake (Uptake-1)</strong>, agonism at <strong><MathTex tex="\mu" />- and <MathTex tex="\kappa" />-opioid receptors</strong>, antagonism at <strong>central muscarinic receptors</strong> (explaining bronchodilation and emergence hallucinations), and local anaesthetic <strong>sodium channel blockade</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Ketamine in Shock: The &ldquo;Exhausted Catecholamine&rdquo; Pitfall
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Assuming ketamine will reliably support blood pressure in every shocked patient.
            </li>
            <li>
              <strong>The Model Fact:</strong> Ketamine&apos;s cardiovascular stability depends on an intact sympathetic nervous system and available catecholamine reserves. In patients with <strong>prolonged septic or hemorrhagic shock whose endogenous catecholamines are depleted</strong>, ketamine unmasks a <strong>direct negative inotropic effect</strong>, which can precipitate acute cardiovascular collapse.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Mechanistic Detail of Dexmedetomidine Hemodynamics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating simply that dexmedetomidine causes &ldquo;hypotension and bradycardia&rdquo;.
            </li>
            <li>
              <strong>The Model Fact:</strong> The response is <strong>biphasic</strong>: rapid intravenous boluses stimulate <strong>peripheral vascular smooth muscle <MathTex tex="\alpha_{2B}" />-adrenoceptors</strong>, triggering <strong>transient vasoconstriction and acute hypertension with reflex bradycardia</strong>. As the drug distributes centrally, <strong>central <MathTex tex="\alpha_{2A}" />-mediated sympatholysis in the locus coeruleus</strong> takes over, producing <strong>sustained hypotension and bradycardia</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            7. The Midazolam pH Tautomerism Trap
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Failing to explain why midazolam does not cause pain on injection unlike diazepam.
            </li>
            <li>
              <strong>The Model Fact:</strong> The <strong>imidazole ring is open at <MathTex tex="\text{pH} < 4.0" /></strong> inside the vial, rendering it water-soluble without requiring lipid or glycol solvents. Upon intravenous injection into blood at <strong><MathTex tex="\text{pH } 7.4" /></strong>, the ring closes spontaneously, transforming it into a lipophilic compound that rapidly crosses the blood-brain barrier.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <HypnoticAgentsPyqSection />
    </div>
  );
}
