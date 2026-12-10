import React from 'react';
import { MathTex } from './MathTex';
import { PharmacodynamicsPyqSection } from './PharmacodynamicsPyqSection';

export function PharmacodynamicsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 03
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Pharmacodynamics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="pd-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>

        <div className="space-y-4">
          <p>
            <strong>Pharmacodynamics (PD)</strong> is the quantitative and qualitative study of the biochemical, biophysical, and physiological effects of drugs on the body and their mechanisms of action at the molecular, cellular, tissue, and organ-system levels. In short:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Pharmacokinetics (PK):</strong> &ldquo;What the body does to the drug&rdquo; (governing absorption, disposition, and clearance).
            </li>
            <li>
              <strong>Pharmacodynamics (PD):</strong> <strong>&ldquo;What the drug does to the body&rdquo;</strong> (governing receptor engagement, post-receptor signal transduction, and clinical response).
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 306"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="The Complete PK PD Cascade: Dose undergoes Absorption and Disposition (PK) to Plasma Concentration (Cp), equilibrates (ke0) into the biophase for Receptor Binding (Kd) with Affinity and Fractional Occupancy, drives Intrinsic Efficacy (alpha), and produces Clinical Effect via Transduction and Amplification"
          >
            <defs>
              <marker
                id="pkpd-arrow-pk"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker
                id="pkpd-arrow-pd"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
            </defs>

            {/* Header Banner */}
            <rect x="160" y="14" width="500" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="410"
              y="39"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="0.5"
            >
              THE COMPLETE PK / PD CASCADE
            </text>

            {/* TOP ROW: PHARMACOKINETICS (Left to Right) */}
            {/* Dose */}
            <rect
              x="24"
              y="80"
              width="130"
              height="68"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="89" y="110" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
              DOSE
            </text>
            <text x="89" y="130" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              Administered
            </text>

            <line
              x1="154"
              y1="114"
              x2="195"
              y2="114"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pkpd-arrow-pk)"
            />

            {/* Absorption & Disposition (PK) */}
            <rect
              x="202"
              y="80"
              width="286"
              height="68"
              rx="8"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="345" y="109" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              ABSORPTION &amp; DISPOSITION
            </text>
            <text x="345" y="130" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1E40AF">
              Pharmacokinetics (PK)
            </text>

            <line
              x1="488"
              y1="114"
              x2="531"
              y2="114"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pkpd-arrow-pk)"
            />

            {/* Plasma Concentration (Cp) */}
            <rect
              x="538"
              y="80"
              width="258"
              height="68"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="667" y="109" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              PLASMA CONCENTRATION
            </text>
            <text x="667" y="130" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1D4ED8">
              (Cp)
            </text>

            {/* VERTICAL CONNECTOR: Equilibration (ke0) / Biophase */}
            <line x1="667" y1="148" x2="667" y2="167" stroke="#0284C7" strokeWidth="2" />
            <rect
              x="552"
              y="167"
              width="230"
              height="26"
              rx="6"
              fill="#F0F9FF"
              stroke="#0284C7"
              strokeWidth="1.3"
            />
            <text x="667" y="184" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">
              Equilibration (ke0) / Biophase
            </text>
            <line
              x1="667"
              y1="193"
              x2="667"
              y2="211"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pkpd-arrow-pd)"
            />

            {/* BOTTOM ROW: PHARMACODYNAMICS (Right to Left) */}
            {/* Receptor Binding (Kd) */}
            <rect
              x="538"
              y="218"
              width="258"
              height="70"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="667" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              RECEPTOR BINDING (Kd)
            </text>
            <text x="667" y="268" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Affinity &amp; Fractional Occupancy
            </text>

            <line
              x1="538"
              y1="253"
              x2="495"
              y2="253"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pkpd-arrow-pd)"
            />

            {/* Intrinsic Efficacy / alpha */}
            <rect
              x="274"
              y="218"
              width="214"
              height="70"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="381" y="246" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              INTRINSIC EFFICACY / &alpha;
            </text>
            <text x="381" y="268" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Pharmacodynamics (PD)
            </text>

            <line
              x1="274"
              y1="253"
              x2="235"
              y2="253"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pkpd-arrow-pd)"
            />

            {/* Clinical Effect */}
            <rect
              x="24"
              y="218"
              width="204"
              height="70"
              rx="8"
              fill="#1E3A8A"
              stroke="#1E3A8A"
              strokeWidth="1.8"
            />
            <text x="126" y="246" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">
              CLINICAL EFFECT
            </text>
            <text x="126" y="268" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#DBEAFE">
              Transduction &amp; Amplification
            </text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="pd-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Mechanisms of Drug Actions
        </h4>

        <p>
          Drugs induce physiological alterations through six distinct primary mechanisms, ranging from ultra-specific stereoselective macromolecular binding to non-specific chemical interactions:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 246"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Mechanisms of Drug Action branching into Specific Receptors (Opioids, beta-Agonists), Ion Channels Non-Receptor (Local Anaesthetics), Enzymatic Targets (Neostigmine, Aspirin), Physicochemical Properties (Mannitol, Sugammadex), and Transporters and Carriers (SSRIs, TCAs, Cocaine)"
          >
            <defs>
              <marker
                id="pd-mech-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {/* Root Banner */}
            <rect x="230" y="14" width="420" height="42" rx="8" fill="#1E3A8A" />
            <text
              x="440"
              y="40"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="0.5"
            >
              MECHANISMS OF DRUG ACTION
            </text>

            {/* Branching Connectors */}
            <line x1="440" y1="56" x2="440" y2="82" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="98" y1="82" x2="782" y2="82" stroke="#1D4ED8" strokeWidth="2" />
            <line
              x1="98"
              y1="82"
              x2="98"
              y2="111"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-mech-arrow)"
            />
            <line
              x1="269"
              y1="82"
              x2="269"
              y2="111"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-mech-arrow)"
            />
            <line
              x1="440"
              y1="82"
              x2="440"
              y2="111"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-mech-arrow)"
            />
            <line
              x1="611"
              y1="82"
              x2="611"
              y2="111"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-mech-arrow)"
            />
            <line
              x1="782"
              y1="82"
              x2="782"
              y2="111"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-mech-arrow)"
            />

            {/* Box 1: Specific Receptors */}
            <rect
              x="20"
              y="118"
              width="156"
              height="112"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="98" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              SPECIFIC
            </text>
            <text x="98" y="159" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              RECEPTORS
            </text>
            <line x1="42" y1="171" x2="154" y2="171" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="98" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              Opioids,
            </text>
            <text x="98" y="209" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              &beta;-Agonists
            </text>

            {/* Box 2: Ion Channels */}
            <rect
              x="191"
              y="118"
              width="156"
              height="112"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="269" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              ION CHANNELS
            </text>
            <text x="269" y="159" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">
              (Non-Receptor)
            </text>
            <line x1="213" y1="171" x2="325" y2="171" stroke="#BAE6FD" strokeWidth="1.2" />
            <text x="269" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Local
            </text>
            <text x="269" y="209" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Anaesthetics
            </text>

            {/* Box 3: Enzymatic Targets */}
            <rect
              x="362"
              y="118"
              width="156"
              height="112"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="440" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              ENZYMATIC
            </text>
            <text x="440" y="159" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              TARGETS
            </text>
            <line x1="384" y1="171" x2="496" y2="171" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="440" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              Neostigmine,
            </text>
            <text x="440" y="209" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              Aspirin
            </text>

            {/* Box 4: Physicochemical Properties */}
            <rect
              x="533"
              y="118"
              width="156"
              height="112"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="611" y="143" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
              PHYSICOCHEMICAL
            </text>
            <text x="611" y="159" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
              PROPERTIES
            </text>
            <line x1="555" y1="171" x2="667" y2="171" stroke="#BAE6FD" strokeWidth="1.2" />
            <text x="611" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Mannitol,
            </text>
            <text x="611" y="209" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              Sugammadex
            </text>

            {/* Box 5: Transporters & Carriers */}
            <rect
              x="704"
              y="118"
              width="156"
              height="112"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="782" y="143" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              TRANSPORTERS
            </text>
            <text x="782" y="159" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              &amp; CARRIERS
            </text>
            <line x1="726" y1="171" x2="838" y2="171" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="782" y="191" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              SSRIs, TCAs,
            </text>
            <text x="782" y="209" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              Cocaine
            </text>
          </svg>
        </div>

        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong>Specific Receptor Macromolecules:</strong> The predominant pharmacological mechanism. Drugs bind to specific protein targets (e.g., opioid receptors, <MathTex tex="\beta" />-adrenoceptors) to initiate or inhibit downstream signal transduction cascades.
          </li>
          <li>
            <strong>Ion Channels (Direct Non-Receptor Modulation):</strong> Physical occlusion or direct gating modulation of transmembrane ion pores without intermediary receptor binding (e.g., local anaesthetics physically occluding the intracellular pore of voltage-gated <MathTex tex="\text{Na}^+" /> channels; dihydropyridines blocking vascular L-type <MathTex tex="\text{Ca}^{2+}" /> channels).
          </li>
          <li>
            <strong>Enzymes:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li>
                <em>Competitive Reversible Inhibition:</em> Neostigmine forming a carbamylated enzyme intermediate with acetylcholinesterase.
              </li>
              <li>
                <em>Irreversible Inhibition:</em> Aspirin covalently acetylating serine-530 on cyclooxygenase-1/2 (COX-1/2).
              </li>
              <li>
                <em>False Substrates:</em> Methyldopa converted via dopa decarboxylase into methylnoradrenaline, displacing true noradrenaline in presynaptic vesicles.
              </li>
            </ul>
          </li>
          <li>
            <strong>Membrane Transporters / Carrier Molecules:</strong> Blockade of active transmembrane shuttles (e.g., tricyclic antidepressants or cocaine inhibiting presynaptic norepinephrine/serotonin reuptake via uptake-1).
          </li>
          <li>
            <strong>Pure Physicochemical Mechanisms (Non-Receptor Mediated):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li>
                <em>Osmotic Activity:</em> Mannitol and polyethylene glycol acting across semipermeable membranes solely through colligative osmotic pressure.
              </li>
              <li>
                <em>Chemical Neutralization &amp; Chelation:</em> Antacids buffering gastric <MathTex tex="\text{HCl}" />; protamine (a strongly basic polycationic base) forming a stable inactive ionic complex with heparin (an acidic polyanionic acid); sugammadex encapsulating aminosteroid neuromuscular blockers (rocuronium) in a 1:1 lipophilic cyclodextrin host-guest ratio.
              </li>
            </ul>
          </li>
          <li>
            <strong>Structural Incorporation:</strong> Antimetabolite incorporation into viral or neoplastic nucleic acid chains (e.g., 5-fluorouracil).
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="pd-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Classification of Receptors
        </h4>

        <p>
          Molecular receptors are categorized into four major superfamilies based on structural architecture, transmembrane topology, and signal transduction velocity:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[16%]">
                  Parameter
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[21%]">
                  Type 1: Ligand-Gated Ion Channels (Ionotropic)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[21%]">
                  Type 2: G-Protein-Coupled Receptors (Metabotropic)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[21%]">
                  Type 3: Kinase-Linked Receptors (Catalytic)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[21%]">
                  Type 4: Nuclear / Intracellular Receptors
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Cellular Location</td>
                <td className="p-3.5 align-top">Plasma Membrane</td>
                <td className="p-3.5 align-top">Plasma Membrane</td>
                <td className="p-3.5 align-top">Plasma Membrane</td>
                <td className="p-3.5 align-top">Cytosol or Nucleus</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Effector</td>
                <td className="p-3.5 align-top">Intrinsic Ion Channel</td>
                <td className="p-3.5 align-top">Enzymes (AC, PLC) or Ion Channels</td>
                <td className="p-3.5 align-top">Tyrosine Kinase or Guanylyl Cyclase</td>
                <td className="p-3.5 align-top">Gene Transcription (mRNA Synthesis)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Coupling Pathway</td>
                <td className="p-3.5 align-top">Direct gating (no second messenger)</td>
                <td className="p-3.5 align-top">Heterotrimeric G-proteins (<MathTex tex="\alpha, \beta, \gamma" />)</td>
                <td className="p-3.5 align-top">Direct enzymatic domain activation</td>
                <td className="p-3.5 align-top">Direct binding to DNA hormone response elements</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Transduction Speed</td>
                <td className="p-3.5 align-top">
                  <strong>Milliseconds</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Seconds</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Minutes</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Hours to Days</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Structural Motif</td>
                <td className="p-3.5 align-top">
                  Pentameric (<MathTex tex="2\alpha,\beta,\gamma,\delta" />) or Tetrameric subunits
                </td>
                <td className="p-3.5 align-top">
                  7 <MathTex tex="\alpha" />-helical transmembrane loops (serpentine)
                </td>
                <td className="p-3.5 align-top">
                  Single transmembrane helix + intracellular catalytic domain
                </td>
                <td className="p-3.5 align-top">
                  Monomeric protein with zinc-finger DNA-binding &amp; ligand domains
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Representative Receptors &amp; Clinical Examples</td>
                <td className="p-3.5 align-top">
                  <strong>nAChR</strong> (NMJ), <strong><MathTex tex="\text{GABA}_A" /></strong> (<MathTex tex="\text{Cl}^-" />), <strong><MathTex tex="\text{5-HT}_3" /></strong> (ondansetron), <strong>Glycine</strong>, <strong>NMDA / AMPA</strong> (ketamine)
                </td>
                <td className="p-3.5 align-top">
                  <MathTex tex="\alpha_1, \alpha_2, \beta_1, \beta_2" />-adrenoceptors, <strong>Opioid (<MathTex tex="\mu, \kappa, \delta" />)</strong>, <strong>Muscarinic (<MathTex tex="\text{M}_1\text{–}\text{M}_5" />)</strong>, Dopamine (<MathTex tex="\text{D}_1, \text{D}_2" />)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Insulin receptor</strong>, Epidermal Growth Factor (EGFR), ANP receptor (guanylyl cyclase)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Glucocorticoid</strong> (dexamethasone), Mineralocorticoid, <strong>Thyroid (<MathTex tex="\text{T}_3" />)</strong>, Estrogen / Androgen
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="pd-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Drug-Receptor Interactions &amp; Molecular Forces
        </h4>

        <p>
          Drug-receptor engagement relies on structural complementarity (the &ldquo;lock-and-key&rdquo; or &ldquo;induced-fit&rdquo; model) mediated by intermolecular forces differing widely in bond strength and reversibility:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 860 322"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Chemical Bonds Governing Drug-Receptor Affinity branching into Covalent Bonds (~400 kJ/mol, irreversible), Electrostatic Forces (Ionic and Ion-Dipole, ~40 kJ/mol), and Hydrogen and Van der Waals Hydrophobic Interactions (0.5 to 2 kJ/mol, strict 3D steric fit)"
          >
            <defs>
              <marker
                id="pd-bonds-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {/* Root Banner */}
            <rect x="160" y="14" width="540" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="430"
              y="39"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="0.5"
            >
              CHEMICAL BONDS GOVERNING DRUG-RECEPTOR AFFINITY
            </text>

            {/* Tree Connectors */}
            <line x1="430" y1="54" x2="430" y2="78" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="150" y1="78" x2="710" y2="78" stroke="#1D4ED8" strokeWidth="2" />
            <line
              x1="150"
              y1="78"
              x2="150"
              y2="107"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-bonds-arrow)"
            />
            <line
              x1="430"
              y1="78"
              x2="430"
              y2="107"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-bonds-arrow)"
            />
            <line
              x1="710"
              y1="78"
              x2="710"
              y2="107"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-bonds-arrow)"
            />

            {/* Column 1: Covalent Bonds */}
            <rect
              x="22"
              y="114"
              width="256"
              height="192"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="150" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              COVALENT BONDS
            </text>
            <text x="150" y="155" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1D4ED8">
              (~400 kJ/mol)
            </text>
            <line x1="38" y1="166" x2="262" y2="166" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="36" y="186" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Electron sharing
            </text>
            <text x="36" y="206" fontSize="11.5" fontWeight="700" fill="#1D4ED8">
              &bull; Effectively IRREVERSIBLE
            </text>
            <text x="36" y="226" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Overcome only by de novo
            </text>
            <text x="45" y="241" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              protein synthesis
            </text>
            <rect x="34" y="254" width="232" height="40" rx="6" fill="#DBEAFE" />
            <text x="150" y="271" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
              Ex: Phenoxybenzamine,
            </text>
            <text x="150" y="286" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
              Aspirin, Organophosphates
            </text>

            {/* Column 2: Electrostatic Forces */}
            <rect
              x="302"
              y="114"
              width="256"
              height="192"
              rx="8"
              fill="#F0F9FF"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="430" y="138" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              ELECTROSTATIC FORCES
            </text>
            <text x="430" y="155" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284C7">
              (Ionic / Ion-Dipole, ~40 kJ/mol)
            </text>
            <line x1="318" y1="166" x2="542" y2="166" stroke="#BAE6FD" strokeWidth="1.2" />
            <text x="316" y="186" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Attraction between oppositely
            </text>
            <text x="325" y="202" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              charged functional groups
            </text>
            <text x="316" y="222" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Rapidly reversible equilibrium
            </text>
            <rect x="314" y="242" width="232" height="52" rx="6" fill="#E0F2FE" />
            <text x="430" y="258" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
              Ex: Quaternary ammonium of
            </text>
            <text x="430" y="273" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">
              ACh / NMBs binding anionic
            </text>
            <text x="430" y="287" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">
              site on nAChR
            </text>

            {/* Column 3: Hydrogen & Van der Waals */}
            <rect
              x="582"
              y="114"
              width="256"
              height="192"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="710" y="138" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              HYDROGEN &amp; VAN DER WAALS
            </text>
            <text x="710" y="155" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1D4ED8">
              (Hydrophobic Interactions)
            </text>
            <line x1="598" y1="166" x2="822" y2="166" stroke="#BFDBFE" strokeWidth="1.2" />
            <text x="596" y="186" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Dipole-dipole &amp; London
            </text>
            <text x="605" y="202" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              dispersion forces (~1/r&#x2076;)
            </text>
            <text x="596" y="222" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Very weak (0.5&ndash;2 kJ/mol)
            </text>
            <text x="596" y="241" fontSize="11.5" fontWeight="500" fill="#1E3A8A">
              &bull; Requires strict 3D steric fit
            </text>
            <rect x="594" y="254" width="232" height="40" rx="6" fill="#DBEAFE" />
            <text x="710" y="271" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
              Multiple simultaneous weak
            </text>
            <text x="710" y="286" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
              bonds drive drug specificity
            </text>
          </svg>
        </div>

        <p>
          <strong>Reversible vs. Irreversible Equilibrium:</strong> Most clinical anaesthetic agents act via non-covalent, readily reversible electrostatic, hydrogen, and van der Waals bonds, permitting rapid titration and recovery:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
          <MathTex tex="[D] + [R] \underset{k_{\text{off}}}{\overset{k_{\text{on}}}{\rightleftharpoons}} [DR] \longrightarrow \text{Effect}" display />
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="pd-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Signal Transduction Cascades &amp; Second Messenger Systems
        </h4>

        <p>
          G-protein-coupled receptors (GPCRs) form the largest receptor superfamily in clinical anaesthesia. Upon agonist binding, a conformational shift activates the intracellular heterotrimeric G-protein (<MathTex tex="\alpha, \beta, \gamma" /> subunits), exchanging GDP for GTP on the <MathTex tex="\alpha" />-subunit and dissociating it into active <MathTex tex="\text{G}_\alpha\text{-GTP}" /> and <MathTex tex="\text{G}_{\beta\gamma}" /> effectors.
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 426"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Heterotrimeric G-Protein Signal Transduction Cascades showing Gs stimulating adenylyl cyclase to increase cAMP and activate PKA; Gi inhibiting adenylyl cyclase, opening GIRK potassium channels, and closing N-type calcium channels to decrease cAMP and hyperpolarize; and Gq activating phospholipase C-beta to hydrolyze PIP2 into IP3 for ER calcium release and DAG to activate Protein Kinase C"
          >
            <defs>
              <marker
                id="pd-gpcr-arrow-blue"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker
                id="pd-gpcr-arrow-cyan"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
            </defs>

            {/* Root Banner */}
            <rect x="130" y="14" width="620" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="440"
              y="39"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#FFFFFF"
              letterSpacing="0.5"
            >
              HETEROTRIMERIC G-PROTEIN SIGNAL TRANSDUCTION CASCADES
            </text>

            {/* Root Branching */}
            <line x1="440" y1="54" x2="440" y2="76" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="150" y1="76" x2="728" y2="76" stroke="#1D4ED8" strokeWidth="2" />
            <line
              x1="150"
              y1="76"
              x2="150"
              y2="101"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />
            <line
              x1="440"
              y1="76"
              x2="440"
              y2="101"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-cyan)"
            />
            <line
              x1="728"
              y1="76"
              x2="728"
              y2="101"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            {/* COLUMN 1: Gs (Stimulatory) */}
            <rect
              x="24"
              y="108"
              width="252"
              height="54"
              rx="8"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="150" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              Gs (Stimulatory)
            </text>
            <text x="150" y="150" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              &beta;1, &beta;2, H2, Glucagon
            </text>

            <line
              x1="150"
              y1="162"
              x2="150"
              y2="185"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect
              x="24"
              y="192"
              width="252"
              height="48"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.5"
            />
            <text x="150" y="221" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              (+) Adenylyl Cyclase
            </text>

            <line
              x1="150"
              y1="240"
              x2="150"
              y2="263"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect
              x="24"
              y="270"
              width="252"
              height="48"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.5"
            />
            <text x="150" y="299" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              &uarr; cAMP (from ATP)
            </text>

            <line
              x1="150"
              y1="318"
              x2="150"
              y2="341"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect x="24" y="348" width="252" height="62" rx="8" fill="#1E3A8A" />
            <text x="150" y="375" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
              (+) Protein Kinase A (PKA)
            </text>
            <text x="150" y="395" textAnchor="middle" fontSize="11" fontWeight="600" fill="#DBEAFE">
              Target protein phosphorylation
            </text>

            {/* COLUMN 2: Gi (Inhibitory) */}
            <rect
              x="314"
              y="108"
              width="252"
              height="54"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="440" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              Gi (Inhibitory)
            </text>
            <text x="440" y="150" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              &alpha;2, &mu;-Opioid, M2, D2
            </text>

            <line
              x1="440"
              y1="162"
              x2="440"
              y2="185"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-cyan)"
            />

            <rect
              x="314"
              y="192"
              width="252"
              height="84"
              rx="8"
              fill="#F0F9FF"
              stroke="#0284C7"
              strokeWidth="1.5"
            />
            <text x="440" y="216" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              (&minus;) Adenylyl Cyclase
            </text>
            <text x="440" y="238" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              + Opens GIRK K+ channels
            </text>
            <text x="440" y="259" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              + Closes N-type Ca2+ channels
            </text>

            <line
              x1="440"
              y1="276"
              x2="440"
              y2="341"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-cyan)"
            />

            <rect x="314" y="348" width="252" height="62" rx="8" fill="#0369A1" />
            <text x="440" y="375" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
              &darr; cAMP &amp; Hyperpolarization
            </text>
            <text x="440" y="395" textAnchor="middle" fontSize="11" fontWeight="600" fill="#E0F2FE">
              Inhibits neuronal firing / release
            </text>

            {/* COLUMN 3: Gq (Phospholipase) */}
            <rect
              x="598"
              y="108"
              width="260"
              height="54"
              rx="8"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="728" y="131" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              Gq (Phospholipase)
            </text>
            <text x="728" y="150" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              &alpha;1, M1, M3, H1, AT1
            </text>

            <line
              x1="728"
              y1="162"
              x2="728"
              y2="185"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect
              x="598"
              y="192"
              width="260"
              height="48"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.5"
            />
            <text x="728" y="221" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              (+) Phospholipase C-&beta;
            </text>

            <line
              x1="728"
              y1="240"
              x2="728"
              y2="263"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect
              x="598"
              y="270"
              width="260"
              height="48"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.5"
            />
            <text x="728" y="299" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Hydrolyzes PIP2 &rarr; IP3 + DAG
            </text>

            {/* Split from PIP2 hydrolysis to IP3 & DAG */}
            <line x1="728" y1="318" x2="728" y2="331" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="660" y1="331" x2="796" y2="331" stroke="#1D4ED8" strokeWidth="2" />
            <line
              x1="660"
              y1="331"
              x2="660"
              y2="342"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />
            <line
              x1="796"
              y1="331"
              x2="796"
              y2="342"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#pd-gpcr-arrow-blue)"
            />

            <rect x="598" y="348" width="124" height="62" rx="8" fill="#1E3A8A" />
            <text x="660" y="373" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">
              IP3
            </text>
            <text x="660" y="394" textAnchor="middle" fontSize="11" fontWeight="600" fill="#DBEAFE">
              ER Ca2+ Release
            </text>

            <rect x="734" y="348" width="124" height="62" rx="8" fill="#1D4ED8" />
            <text x="796" y="373" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#FFFFFF">
              DAG
            </text>
            <text x="796" y="394" textAnchor="middle" fontSize="11" fontWeight="600" fill="#DBEAFE">
              (+) Protein Kinase C
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. The Adenylyl Cyclase / cAMP / PKA Pathway (<MathTex tex="\text{G}_s" /> vs. <MathTex tex="\text{G}_i" />)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong><MathTex tex="\text{G}_s" /> Activation (e.g., <MathTex tex="\beta_1" />, <MathTex tex="\beta_2" />-adrenoceptors):</strong> Stimulates adenylyl cyclase (AC) to convert intracellular ATP to <strong>cAMP</strong>. cAMP binds regulatory subunits of <strong>Protein Kinase A (PKA)</strong>, liberating catalytic subunits to phosphorylate target proteins:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Cardiac Myocytes (<MathTex tex="\beta_1" />):</em> Phosphorylation of L-type <MathTex tex="\text{Ca}^{2+}" /> channels (positive inotropy), sarcoplasmic reticulum phospholamban (lusitropy via accelerated <MathTex tex="\text{Ca}^{2+}" /> reuptake), and SA node funny channels (chronotropy).
                </li>
                <li>
                  <em>Bronchial/Vascular Smooth Muscle (<MathTex tex="\beta_2" />):</em> PKA phosphorylates and inactivates myosin light-chain kinase (MLCK), driving smooth muscle relaxation.
                </li>
              </ul>
            </li>
            <li>
              <strong><MathTex tex="\text{G}_i" /> Activation (e.g., <MathTex tex="\alpha_2" />, <MathTex tex="\mu" />-opioid receptors):</strong> Suppresses AC, decreasing intracellular cAMP. Simultaneously, the liberated <strong><MathTex tex="\text{G}_{\beta\gamma}" /> dimer</strong> directly opens G-protein-coupled inwardly rectifying potassium channels (<strong>GIRK</strong>, promoting <MathTex tex="\text{K}^+" /> efflux and postsynaptic hyperpolarization) and inhibits presynaptic voltage-gated N-type <MathTex tex="\text{Ca}^{2+}" /> channels (blocking neurotransmitter release).
            </li>
            <li>
              <strong>Signal Inactivation:</strong> Intrinsic GTPase activity on <MathTex tex="\text{G}_\alpha" /> hydrolyzes GTP back to GDP (halting G-protein activity), while <strong>phosphodiesterases (PDEs)</strong> degrade cAMP to inactive 5&rsquo;-AMP. Drugs like milrinone (PDE-3 inhibitor) and aminophylline prolong cAMP elevation by blocking breakdown.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Phospholipase C / <MathTex tex="\text{IP}_3" /> / DAG / <MathTex tex="\text{Ca}^{2+}" /> Pathway (<MathTex tex="\text{G}_q" />)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Mechanism (e.g., <MathTex tex="\alpha_1" />, <MathTex tex="\text{M}_1" />, <MathTex tex="\text{M}_3" />):</strong> <MathTex tex="\text{G}_{\alpha q}" /> activates membrane-bound <strong>Phospholipase C-<MathTex tex="\beta" /> (PLC-<MathTex tex="\beta" />)</strong>, which hydrolyzes phosphatidylinositol 4,5-bisphosphate (<MathTex tex="\text{PIP}_2" />) into dual second messengers:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Inositol 1,4,5-trisphosphate (<MathTex tex="\text{IP}_3" />):</strong> Water-soluble messenger that diffuses to bind <MathTex tex="\text{IP}_3" /> receptors on the sarcoplasmic/endoplasmic reticulum, triggering explosive intracellular <strong><MathTex tex="\text{Ca}^{2+}" /> release</strong> (driving vasoconstriction via calmodulin-activated MLCK).
                </li>
                <li>
                  <strong>Diacylglycerol (DAG):</strong> Lipophilic membrane-bound messenger that activates membrane-anchored <strong>Protein Kinase C (PKC)</strong> to sustain smooth muscle contraction and cellular proliferation.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Catalytic Tyrosine Kinase Transduction
          </h5>
          <p>
            Binding of insulin or growth factors triggers receptor dimerization (or conformational activation in pre-dimerized insulin <MathTex tex="\alpha_2\beta_2" /> receptors), inducing trans-autophosphorylation of intracellular tyrosine residues on the <MathTex tex="\beta" />-subunits. These act as docking platforms for SH2-domain proteins (e.g., IRS-1), triggering PI3K/Akt (driving GLUT-4 vesicle translocation) and MAPK cascades.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Intracellular / Nuclear Receptor Transduction
          </h5>
          <p>
            Lipophilic hormones (hydrocortisone, dexamethasone, thyroid hormones) diffuse freely across plasma membranes to bind cytosolic/nuclear receptors, shedding chaperone proteins (e.g., Hsp90). The ligand-receptor complex dimerizes, translocates to the nucleus, and binds specific <strong>Hormone Response Elements (HREs)</strong> on DNA to upregulate or suppress mRNA transcription and <em>de novo</em> protein synthesis—explaining why clinical effects require <strong>hours to days</strong> (e.g., 4–6 hours for IV hydrocortisone in acute severe asthma).
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="pd-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Concentration-Response Relationships
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Graded vs. Quantal Dose-Response Curves
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Graded Concentration-Response Curve:</strong> Measures a continuous biological effect (e.g., percent rise in mean arterial pressure, twitch suppression) across increasing concentrations in a single biological system.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Linear Scale:</em> Generates a rectangular hyperbola, compressing low-dose dynamics.
                </li>
                <li>
                  <em>Semilogarithmic Scale (<MathTex tex="\log[C]" /> on x-axis):</em> Transforms the hyperbola into a symmetric <strong>sigmoidal curve</strong>, rendering the central portion (20%–80% of maximal effect) visually linear and allowing wide concentration spans to be plotted clearly.
                </li>
              </ul>
            </li>
            <li>
              <strong>Quantal Concentration-Response Curve:</strong> Plots the cumulative percentage of a population achieving a binary, <strong>all-or-none endpoint</strong> (e.g., movement vs. immobility to skin incision for MAC; survival vs. death for <MathTex tex="\text{LD}_{50}" />). It represents the mathematical integral of a normal (Gaussian) frequency distribution.
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 820 390"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Graded Semilog Concentration-Response Profiles comparing Full Agonist A (higher potency, Emax 1.0), Drug B (lower potency, Emax 1.0), and Partial Agonist (Emax 0.6)"
            >
              <defs>
                <marker id="pd-semilog-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
                </marker>
                <marker id="pd-semilog-shift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
                </marker>
              </defs>

              <rect x="160" y="12" width="500" height="36" rx="8" fill="#1E3A8A" />
              <text x="410" y="35" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                GRADED SEMILOG CONCENTRATION-RESPONSE PROFILES
              </text>

              {/* Plot Area: X 110..730 (width 620), Y 70..310 (height 240; 100% at y=82, 0% at y=310 -> 100% span = 228px) */}
              {/* Grid lines */}
              <line x1="110" y1="82" x2="710" y2="82" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="110" y1="127.6" x2="710" y2="127.6" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />
              <line x1="110" y1="173.2" x2="710" y2="173.2" stroke="#CBD5E1" strokeWidth="1.2" strokeDasharray="4 4" />
              <line x1="110" y1="196" x2="710" y2="196" stroke="#94A3B8" strokeWidth="1.3" strokeDasharray="5 4" />
              <line x1="110" y1="264.4" x2="710" y2="264.4" stroke="#E2E8F0" strokeWidth="1" strokeDasharray="4 4" />

              {/* Partial Agonist 60% ceiling reference (100% -> 82, 60% -> 310 - 0.6*228 = 173.2) */}
              {/* Full Agonist A: EC50 at x=280 -> y=196; smooth Hill curve across x=120..520 */}
              <path
                d="M 120 307 C 185 304, 215 288, 245 246 C 263 220, 271 208, 280 196 C 289 184, 297 172, 315 146 C 345 104, 375 86, 445 83 L 700 82"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="3.2"
                strokeLinecap="round"
              />

              {/* Drug B (Lower Potency): shifted right by +145px -> EC50 at x=425 */}
              <path
                d="M 245 307 C 315 304, 360 288, 390 246 C 408 220, 416 208, 425 196 C 434 184, 442 172, 460 146 C 490 104, 520 86, 590 83 L 700 82"
                fill="none"
                stroke="#0284C7"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Partial Agonist (Emax = 0.6 -> ceiling y=173.2), EC50_partial at y=241.6 */}
              <path
                d="M 180 308 C 250 306, 305 294, 355 262 C 390 239, 415 220, 455 196 C 495 178, 535 174, 595 173.2 L 700 173.2"
                fill="none"
                stroke="#D97706"
                strokeWidth="3"
                strokeDasharray="7 4"
                strokeLinecap="round"
              />

              {/* Axes */}
              <line x1="110" y1="310" x2="110" y2="66" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pd-semilog-ax)" />
              <line x1="110" y1="310" x2="730" y2="310" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pd-semilog-ax)" />

              {/* Y-axis labels */}
              <text x="100" y="86" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#334155">100</text>
              <text x="100" y="132" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#475569">80</text>
              <text x="100" y="177" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#D97706">60</text>
              <text x="100" y="200" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1E3A8A">50</text>
              <text x="100" y="269" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#475569">20</text>
              <text x="100" y="314" textAnchor="end" fontSize="11.5" fontWeight="600" fill="#475569">0</text>
              <text x="38" y="190" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A" transform="rotate(-90 38 190)">
                Effect (% Emax)
              </text>

              {/* X-axis label */}
              <text x="420" y="368" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
                Log [Drug Concentration]
              </text>

              {/* EC50 Drop-lines & Points */}
              <line x1="280" y1="196" x2="280" y2="310" stroke="#1D4ED8" strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx="280" cy="196" r="5.5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.8" />
              <text x="280" y="328" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1D4ED8">EC50 (A)</text>
              <text x="280" y="344" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E40AF">(Higher Potency)</text>

              <line x1="425" y1="196" x2="425" y2="310" stroke="#0284C7" strokeWidth="1.5" strokeDasharray="4 3" />
              <circle cx="425" cy="196" r="5.5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.8" />
              <text x="425" y="328" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0284C7">EC50 (B)</text>
              <text x="425" y="344" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0369A1">(Lower Potency)</text>

              {/* Shift indicator */}
              <line x1="292" y1="196" x2="412" y2="196" stroke="#0284C7" strokeWidth="1.6" markerEnd="url(#pd-semilog-shift)" />
              <text x="645" y="191" textAnchor="middle" fontSize="11" fontWeight="700" fill="#475569">
                Half-Maximal Effect (50%)
              </text>

              {/* Direct curve callout pills */}
              <rect x="442" y="54" width="166" height="22" rx="5" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
              <text x="525" y="69" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">
                Full Agonist A (Emax = 1.0)
              </text>

              <rect x="574" y="96" width="186" height="22" rx="5" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.2" />
              <text x="667" y="111" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">
                Drug B (Lower Potency, Emax = 1.0)
              </text>

              <rect x="556" y="144" width="194" height="22" rx="5" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
              <text x="653" y="159" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">
                Partial Agonist (Emax = 0.6)
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Mathematical Hill Equation (Sigmoid-<MathTex tex="E_{\max}" /> Model)
          </h5>
          <p>
            The mathematical relationship linking effect-site concentration (<MathTex tex="C" />) to pharmacological effect (<MathTex tex="E" />) is expressed by the <strong>Hill equation</strong>:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
            <MathTex tex="\mathbf{E = \frac{E_{\max} \cdot C^{\gamma}}{\text{EC}_{50}^{\gamma} + C^{\gamma}}}" display />
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong><MathTex tex="E" />:</strong> Observed clinical effect at concentration <MathTex tex="C" />.
            </li>
            <li>
              <strong><MathTex tex="E_{\max}" /> (Intrinsic Efficacy):</strong> Maximum asymptotic effect achievable regardless of further dose escalation.
            </li>
            <li>
              <strong><MathTex tex="\text{EC}_{50}" /> (or <MathTex tex="C_{50}" />; Potency):</strong> The concentration producing 50% of <MathTex tex="E_{\max}" />. <strong>Potency is inversely proportional to <MathTex tex="\text{EC}_{50}" /></strong> (a leftward shift indicates higher potency).
            </li>
            <li>
              <strong><MathTex tex="\gamma" /> (Hill Coefficient / Slope Factor):</strong> Quantifies the steepness of the sigmoidal curve and reflects cooperative binding:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  If <MathTex tex="\gamma = 1" />: Standard non-cooperative Langmuir binding (one drug molecule per binding site).
                </li>
                <li>
                  If <MathTex tex="\gamma > 1" />: Steep concentration-response curve indicative of positive cooperativity (e.g., volatile anaesthetics have extremely steep curves with <MathTex tex="\gamma \approx 5\text{–}10" />, meaning transition from wakefulness to surgical anaesthesia occurs across a narrow partial-pressure window).
                </li>
              </ul>
            </li>
          </ul>
          <p>
            <em>Practical Significance:</em> Clinical <strong>efficacy (<MathTex tex="E_{\max}" />)</strong> dictates maximum therapeutic ceiling (e.g., morphine vs. codeine for severe visceral pain), whereas <strong>potency (<MathTex tex="\text{EC}_{50}" />)</strong> merely dictates the milligram dose administered (e.g., fentanyl vs. morphine achieve identical maximal analgesia; fentanyl simply requires a 100-fold smaller dose).
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="pd-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Receptor Binding Characteristics &amp; Classic Receptor Theory
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Clark&rsquo;s Occupancy Theory &amp; The Dissociation Constant (<MathTex tex="K_d" />)
          </h5>
          <p>
            Applying the Law of Mass Action to reversible drug-receptor binding (<MathTex tex="[D] + [R] \rightleftharpoons [DR]" />), the <strong>equilibrium dissociation constant (<MathTex tex="K_d" />)</strong> is defined as:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-3 text-center">
            <MathTex tex="K_d = \frac{k_{\text{off}}}{k_{\text{on}}} = \frac{[D][R]}{[DR]}" display />
            <MathTex tex="f = \frac{[DR]}{[R_{\text{total}}]} = \frac{[D]}{K_d + [D]}" display />
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              When <MathTex tex="[D] = K_d" />, fractional occupancy (<MathTex tex="f" />) equals exactly <strong>0.5 (50% receptor occupancy)</strong>.
            </li>
            <li>
              <strong><MathTex tex="K_d" /> is strictly inversely proportional to receptor affinity</strong> (<MathTex tex="\text{Affinity} = 1/K_d" />). A lower <MathTex tex="K_d" /> signifies tighter receptor binding at lower ambient concentrations.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Stephenson&rsquo;s Efficacy &amp; Ari&euml;ns&rsquo; Intrinsic Activity
          </h5>
          <p>
            Clark originally assumed response was strictly linear with receptor occupancy (<MathTex tex="E/E_{\max} = [DR]/[R_{\text{total}}]" />). However, this failed to explain partial agonists and spare receptors.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Stephenson (1956):</strong> Distinguished <em>affinity</em> (governed by <MathTex tex="K_d" />) from <strong>efficacy (<MathTex tex="e" /> or <MathTex tex="\epsilon" />)</strong>—the innate ability of a bound drug-receptor complex to generate a biological stimulus (<MathTex tex="S = e \cdot [DR]/[R_{\text{total}}]" />).
            </li>
            <li>
              <strong>Ari&euml;ns (1954):</strong> Introduced <strong>intrinsic activity (<MathTex tex="\alpha" />)</strong>, a proportionality constant ranging from <MathTex tex="0" /> (pure antagonist) to <MathTex tex="1" /> (full agonist).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Spare Receptors (Receptor Reserve)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Definition:</strong> A biological system exhibits <strong>spare receptors</strong> when a full agonist elicits its maximal response (<MathTex tex="E_{\max}" />) while occupying significantly <strong>less than 100% of total available receptors</strong> (meaning <MathTex tex="\text{EC}_{50} < K_d" />).
            </li>
            <li>
              <strong>Mechanism:</strong> Spare receptors are not physically inactive or sequestered; rather, downstream signal transduction amplification (e.g., G-protein catalytic turnover) saturates before all receptors are occupied. For instance, maximal muscle contraction at the neuromuscular junction occurs at ~20–25% nAChR occupancy; <strong>~75–80% of nAChRs represent a massive physiological margin of safety (receptor reserve)</strong>.
            </li>
            <li>
              <strong>Experimental Proof:</strong> Administering small doses of an irreversible antagonist (e.g., phenoxybenzamine) initially shifts the full agonist curve rightward <em>without</em> depressing <MathTex tex="E_{\max}" /> until the spare receptor reserve is fully exhausted, after which <MathTex tex="E_{\max}" /> progressively collapses.
            </li>
            <li>
              <strong>Physiological Advantage:</strong> Enables rapid sensitivity to low circulating hormone/neurotransmitter concentrations without requiring high saturation kinetics.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8 */}
      <section id="pd-sec-8" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Functional Spectrum of Drug Responses: Agonism &amp; Antagonism
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/5">
                  Drug Class
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/5">
                  Intrinsic Activity (<MathTex tex="\alpha" /> or <MathTex tex="e" />)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[30%]">
                  Molecular Mechanism
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[30%]">
                  Characteristic Shift in Agonist Concentration-Response Curve
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Full Agonist<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(e.g., Morphine, Propofol)</span>
                </td>
                <td className="p-3.5 align-top">
                  <strong><MathTex tex="\alpha = 1.0" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  Preferentially binds and stabilizes the active receptor conformation (<MathTex tex="R^*" />).
                </td>
                <td className="p-3.5 align-top">
                  Achieves full tissue <MathTex tex="E_{\max}" />.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Partial Agonist<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(e.g., Buprenorphine, Pindolol)</span>
                </td>
                <td className="p-3.5 align-top">
                  <strong><MathTex tex="0 < \alpha < 1.0" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  Lower preference for <MathTex tex="R^*" />; occupies 100% of receptors at high dose yet generates submaximal response.
                </td>
                <td className="p-3.5 align-top">
                  Exhibits a submaximal plateau (<strong><MathTex tex="E_{\max} < 100\%" /></strong>). Acts as a competitive antagonist in the presence of a full agonist, shifting full agonist curve right/down.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Neutral Antagonist (Competitive)<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(e.g., Rocuronium, Flumazenil)</span>
                </td>
                <td className="p-3.5 align-top">
                  <strong><MathTex tex="\alpha = 0" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  Equal affinity for <MathTex tex="R" /> and <MathTex tex="R^*" />. Reversibly competes with agonist for the orthosteric binding pocket.
                </td>
                <td className="p-3.5 align-top">
                  <strong>Parallel rightward shift</strong> (apparent <MathTex tex="\text{EC}_{50}" /> increases; potency decreases). Surmountable: <strong><MathTex tex="E_{\max}" /> remains unchanged</strong>.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Non-Competitive / Irreversible Antagonist<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(e.g., Phenoxybenzamine, Ketamine at NMDA)</span>
                </td>
                <td className="p-3.5 align-top">
                  <strong><MathTex tex="\alpha = 0" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  Binds covalently to the orthosteric site OR binds an allosteric/channel pore site, permanently reducing functional receptor pool.
                </td>
                <td className="p-3.5 align-top">
                  <strong>Non-parallel downward depression</strong> of <strong><MathTex tex="E_{\max}" /></strong> (insurmountable by excess agonist). (<MathTex tex="\text{EC}_{50}" /> stays unchanged unless spare receptors exist).
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Inverse Agonist<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(e.g., <MathTex tex="\beta" />-carbolines at <MathTex tex="\text{GABA}_A" />, Naloxone in basal state)</span>
                </td>
                <td className="p-3.5 align-top">
                  <strong><MathTex tex="-1.0 \le \alpha < 0" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  Selectively binds and stabilizes the inactive conformation (<MathTex tex="R" />), abolishing basal constitutive receptor activity.
                </td>
                <td className="p-3.5 align-top">
                  Drives clinical effect <strong>below baseline resting level</strong> (negative efficacy; e.g., precipitates hyperalgesia or seizures).
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 430"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Agonists, Partial Agonists and Antagonism Dynamics comparing Full Agonist, Competitive Antagonist parallel rightward shift, Non-Competitive Antagonist depressed Emax, Partial Agonist submaximal plateau, and Inverse Agonist negative efficacy below baseline"
          >
            <defs>
              <marker id="pd-antag-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
              </marker>
              <marker id="pd-antag-shift" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
              <marker id="pd-antag-down" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
              </marker>
            </defs>

            <rect x="145" y="12" width="550" height="36" rx="8" fill="#1E3A8A" />
            <text x="420" y="35" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              AGONISTS, PARTIAL AGONISTS &amp; ANTAGONISM DYNAMICS
            </text>

            {/* Coordinates: X=100..660, Y=74..370. 100% = y 84, 50% = y 189, 0% = y 294, -25% = y 346.5 */}
            <line x1="100" y1="84" x2="640" y2="84" stroke="#E2E8F0" strokeWidth="1.1" strokeDasharray="4 4" />
            <line x1="100" y1="189" x2="640" y2="189" stroke="#94A3B8" strokeWidth="1.2" strokeDasharray="5 4" />
            <line x1="100" y1="346.5" x2="640" y2="346.5" stroke="#EDE9FE" strokeWidth="1.2" strokeDasharray="4 4" />

            {/* Curve 1: Full Agonist Alone (Blue, EC50 at x=220) */}
            <path
              d="M 105 292 C 155 290, 175 274, 195 236 C 207 212, 213 200, 220 189 C 227 178, 233 166, 245 142 C 265 104, 285 88, 345 85 L 620 84"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="3.2"
              strokeLinecap="round"
            />
            <circle cx="220" cy="189" r="5" fill="#1D4ED8" stroke="#FFFFFF" strokeWidth="1.6" />

            {/* Curve 2: Full Agonist + Competitive Antagonist (Cyan, parallel shift, EC50 at x=360) */}
            <path
              d="M 245 292 C 295 290, 315 274, 335 236 C 347 212, 353 200, 360 189 C 367 178, 373 166, 385 142 C 405 104, 425 88, 485 85 L 620 84"
              fill="none"
              stroke="#0284C7"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <circle cx="360" cy="189" r="5" fill="#0284C7" stroke="#FFFFFF" strokeWidth="1.6" />

            {/* Curve 3: Full Agonist + Non-Competitive Antagonist (Crimson, depressed Emax ~52% -> y=184.8) */}
            <path
              d="M 120 293 C 175 291, 225 278, 265 245 C 295 220, 325 196, 370 189 C 425 184, 500 184, 620 184"
              fill="none"
              stroke="#DC2626"
              strokeWidth="3"
              strokeDasharray="7 4"
              strokeLinecap="round"
            />

            {/* Curve 4: Partial Agonist (Amber, ceiling ~38% -> y=214) */}
            <path
              d="M 110 293 C 160 291, 195 280, 225 256 C 250 236, 275 220, 325 215 L 620 214"
              fill="none"
              stroke="#D97706"
              strokeWidth="2.8"
              strokeLinecap="round"
            />

            {/* Curve 5: Inverse Agonist (Purple, drops below 0% baseline to -25% -> y=346.5) */}
            <path
              d="M 105 294 C 165 295, 200 302, 230 320 C 260 338, 295 345, 360 346.5 L 620 346.5"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* Axes */}
            <line x1="100" y1="376" x2="100" y2="62" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pd-antag-ax)" />
            <line x1="100" y1="294" x2="656" y2="294" stroke="#334155" strokeWidth="2" markerEnd="url(#pd-antag-ax)" />

            {/* Y-axis Ticks */}
            <text x="90" y="88" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#334155">100%</text>
            <text x="90" y="193" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#1E3A8A">50%</text>
            <text x="90" y="298" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#334155">0%</text>
            <text x="90" y="350" textAnchor="end" fontSize="11.5" fontWeight="700" fill="#7C3AED">-25%</text>
            <text x="36" y="218" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A" transform="rotate(-90 36 218)">
              Response (% Emax)
            </text>

            {/* X-axis label */}
            <text x="646" y="314" textAnchor="end" fontSize="12" fontWeight="700" fill="#334155">
              Log [Agonist]
            </text>

            {/* Shift Arrows */}
            <line x1="230" y1="189" x2="348" y2="189" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#pd-antag-shift)" />
            <text x="290" y="177" textAnchor="middle" fontSize="10" fontWeight="700" fill="#0369A1">
              &uarr; EC50 (Emax kept)
            </text>
            <line x1="590" y1="88" x2="590" y2="177" stroke="#DC2626" strokeWidth="1.8" markerEnd="url(#pd-antag-down)" />

            {/* Right-hand Legend / Annotations */}
            <g transform="translate(650, 72)">
              <rect x="0" y="0" width="176" height="44" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.3" />
              <text x="10" y="18" fontSize="11" fontWeight="700" fill="#1E3A8A">1. Full Agonist Alone</text>
              <text x="10" y="34" fontSize="10" fontWeight="600" fill="#1E40AF">&alpha; = 1.0; achieves 100% Emax</text>

              <rect x="0" y="54" width="176" height="54" rx="6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.3" />
              <text x="10" y="71" fontSize="11" fontWeight="700" fill="#0369A1">2. + Competitive Antag.</text>
              <text x="10" y="86" fontSize="10" fontWeight="600" fill="#0369A1">Parallel rightward shift;</text>
              <text x="10" y="100" fontSize="10" fontWeight="600" fill="#0369A1">surmountable (Emax = 100%)</text>

              <rect x="0" y="118" width="176" height="54" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.3" />
              <text x="10" y="135" fontSize="11" fontWeight="700" fill="#B91C1C">3. + Non-Competitive</text>
              <text x="10" y="150" fontSize="10" fontWeight="600" fill="#991B1B">Emax depressed;</text>
              <text x="10" y="164" fontSize="10" fontWeight="600" fill="#991B1B">insurmountable plateau</text>

              <rect x="0" y="182" width="176" height="50" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.3" />
              <text x="10" y="199" fontSize="11" fontWeight="700" fill="#B45309">4. Partial Agonist</text>
              <text x="10" y="214" fontSize="10" fontWeight="600" fill="#92400E">Submaximal ceiling (&lt;100%)</text>

              <rect x="0" y="242" width="176" height="54" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.3" />
              <text x="10" y="259" fontSize="11" fontWeight="700" fill="#6D28D9">5. Inverse Agonist</text>
              <text x="10" y="274" fontSize="10" fontWeight="600" fill="#5B21B6">Suppresses constitutive</text>
              <text x="10" y="288" fontSize="10" fontWeight="600" fill="#5B21B6">basal tone below 0%</text>
            </g>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. The Two-State Model of Receptor Activation
          </h5>
          <p>
            Receptors naturally equilibrate spontaneously between resting inactive (<MathTex tex="R" />) and active (<MathTex tex="R^*" />) conformations even in the absence of ligands:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
            <MathTex tex="R \underset{L}{\rightleftharpoons} R^*" display />
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Full Agonists:</strong> Exhibit high selective affinity for <MathTex tex="R^*" />, pulling the equilibrium maximally toward <MathTex tex="R^*" />.
            </li>
            <li>
              <strong>Constitutive Activity:</strong> Receptors exhibiting high basal <MathTex tex="R^*" /> populations (e.g., <MathTex tex="\text{GABA}_A" />, <MathTex tex="\beta" />-adrenoceptors, opioid receptors) maintain resting baseline cellular tone without endogenous ligand.
            </li>
            <li>
              <strong>Inverse Agonists:</strong> Preferentially bind <MathTex tex="R" />, locking receptors inactive and lowering constitutive tone below basal baseline (e.g., <MathTex tex="\beta" />-carbolines at <MathTex tex="\text{GABA}_A" /> benzodiazepine sites inducing anxiety/seizures; naloxone acting as an inverse agonist at constitutively active <MathTex tex="\mu" />-opioid receptors in opioid-tolerant tissues, precipitating acute withdrawal).
            </li>
            <li>
              <strong>Neutral Antagonists:</strong> Bind <MathTex tex="R" /> and <MathTex tex="R^*" /> with equal affinity, preserving constitutive activity while sterically blocking both agonists and inverse agonists (e.g., flumazenil reverses both diazepam [agonist] and <MathTex tex="\beta" />-carbolines [inverse agonist]).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Quantification of Competitive Antagonism: The Schild Plot &amp; <MathTex tex="pA_2" />
          </h5>
          <p>
            To evaluate whether an antagonist (<MathTex tex="B" />) is truly purely competitive, increasing fixed concentrations of antagonist are tested against an agonist concentration-response curve to measure the <strong>Dose Ratio (<MathTex tex="r" />)</strong>:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-3 text-center">
            <MathTex tex="r = \frac{\text{EC}_{50\text{ (with antagonist)}}}{\text{EC}_{50\text{ (control)}}} = 1 + \frac{[B]}{K_B}" display />
            <MathTex tex="\mathbf{\log(r - 1) = \log[B] - \log(K_B)}" display />
          </div>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              Plotting <MathTex tex="\log(r - 1)" /> against <MathTex tex="\log[B]" /> produces the linear <strong>Schild Plot</strong>.
            </li>
            <li>
              <strong>Diagnostic Criterion:</strong> A straight line with a <strong>slope equal to 1.0</strong> confirms strictly reversible, competitive antagonism at a single uniform receptor population.
            </li>
            <li>
              <strong><MathTex tex="pA_2" /> Value:</strong> Defined as the negative logarithm (<MathTex tex="-\log_{10}" />) of the molar concentration of competitive antagonist required to double the agonist <MathTex tex="\text{EC}_{50}" /> (i.e., <MathTex tex="r = 2" />, making <MathTex tex="\log(r - 1) = \log(1) = 0" />). At this x-intercept, <MathTex tex="\mathbf{pA_2 = -\log(K_B)}" />, providing an absolute measure of antagonist receptor affinity independent of the agonist used.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 9 */}
      <section id="pd-sec-9" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Isomerism in Clinical Pharmacodynamics
        </h4>

        <p>
          Because biological receptors and enzyme active sites are built from chiral L-amino acids, they display profound <strong>stereoselectivity</strong>. Over 50% of anaesthetic agents exist as stereoisomers, where identical molecular formulas yield profoundly divergent pharmacodynamic affinities, potencies, and toxicities.
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 430"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Taxonomy of Isomerism dividing into Structural Constitutional Isomers (Chain/Positional, Dynamic Tautomerism, Functional) and Stereoisomers (Geometric cis/trans and Optical Chiral Centers yielding Enantiomers and Diastereoisomers)"
          >
            <defs>
              <marker id="pd-iso-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="pd-iso-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
            </defs>

            <rect x="240" y="14" width="400" height="38" rx="8" fill="#1E3A8A" />
            <text x="440" y="38" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              TAXONOMY OF ISOMERISM
            </text>

            {/* Root Split */}
            <line x1="440" y1="52" x2="440" y2="72" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="215" y1="72" x2="665" y2="72" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="215" y1="72" x2="215" y2="94" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#pd-iso-blue)" />
            <line x1="665" y1="72" x2="665" y2="94" stroke="#0284C7" strokeWidth="2" markerEnd="url(#pd-iso-cyan)" />

            {/* Left Major Branch: Structural */}
            <rect x="30" y="100" width="370" height="54" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
            <text x="215" y="123" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              STRUCTURAL (CONSTITUTIONAL)
            </text>
            <text x="215" y="143" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
              Different atomic connectivity
            </text>

            {/* Structural 3 Sub-branches */}
            <line x1="215" y1="154" x2="215" y2="176" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="80" y1="176" x2="350" y2="176" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="80" y1="176" x2="80" y2="200" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#pd-iso-blue)" />
            <line x1="215" y1="176" x2="215" y2="200" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#pd-iso-blue)" />
            <line x1="350" y1="176" x2="350" y2="200" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#pd-iso-blue)" />

            <rect x="18" y="206" width="124" height="106" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="80" y="227" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Chain / Positional</text>
            <text x="80" y="252" textAnchor="middle" fontSize="10.5" fill="#334155">Isoflurane</text>
            <text x="80" y="268" textAnchor="middle" fontSize="10.5" fill="#334155">vs.</text>
            <text x="80" y="284" textAnchor="middle" fontSize="10.5" fill="#334155">Enflurane</text>

            <rect x="152" y="206" width="126" height="106" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="215" y="227" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Tautomerism</text>
            <text x="215" y="248" textAnchor="middle" fontSize="10.5" fill="#334155">Dynamic shift:</text>
            <text x="215" y="266" textAnchor="middle" fontSize="10.5" fill="#334155">Thiopental keto-enol;</text>
            <text x="215" y="284" textAnchor="middle" fontSize="10.5" fill="#334155">Midazolam ring-open</text>

            <rect x="288" y="206" width="124" height="106" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="350" y="227" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Functional</text>
            <text x="350" y="254" textAnchor="middle" fontSize="10.5" fill="#334155">Distinct groups</text>
            <text x="350" y="272" textAnchor="middle" fontSize="10.5" fill="#334155">(e.g., Ether vs.</text>
            <text x="350" y="288" textAnchor="middle" fontSize="10.5" fill="#334155">Alcohol)</text>

            {/* Right Major Branch: Stereoisomers */}
            <rect x="460" y="100" width="400" height="54" rx="8" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.8" />
            <text x="660" y="123" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              STEREOISOMERS
            </text>
            <text x="660" y="143" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">
              Same connectivity, different 3D spatial orientation
            </text>

            {/* Stereoisomers Split */}
            <line x1="660" y1="154" x2="660" y2="176" stroke="#0284C7" strokeWidth="1.8" />
            <line x1="535" y1="176" x2="735" y2="176" stroke="#0284C7" strokeWidth="1.8" />
            <line x1="535" y1="176" x2="535" y2="200" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#pd-iso-cyan)" />
            <line x1="735" y1="176" x2="735" y2="200" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#pd-iso-cyan)" />

            {/* Geometric */}
            <rect x="454" y="206" width="162" height="106" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
            <text x="535" y="227" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">Geometric (cis/trans)</text>
            <text x="535" y="249" textAnchor="middle" fontSize="10.5" fill="#334155">Restricted rotation:</text>
            <text x="535" y="268" textAnchor="middle" fontSize="10.5" fill="#334155">Cisatracurium</text>
            <text x="535" y="284" textAnchor="middle" fontSize="10.5" fill="#334155">(1R-cis,1&prime;R-cis);</text>
            <text x="535" y="300" textAnchor="middle" fontSize="10.5" fill="#334155">Mivacurium</text>

            {/* Optical */}
            <rect x="634" y="206" width="202" height="62" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <text x="735" y="232" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">Optical Isomers</text>
            <text x="735" y="252" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">(Chiral Centers)</text>

            {/* Optical Sub-branches */}
            <line x1="735" y1="268" x2="735" y2="288" stroke="#0284C7" strokeWidth="1.8" />
            <line x1="635" y1="288" x2="805" y2="288" stroke="#0284C7" strokeWidth="1.8" />
            <line x1="635" y1="288" x2="635" y2="310" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#pd-iso-cyan)" />
            <line x1="805" y1="288" x2="805" y2="310" stroke="#0284C7" strokeWidth="1.8" markerEnd="url(#pd-iso-cyan)" />

            <rect x="556" y="316" width="154" height="98" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="633" y="336" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Enantiomers</text>
            <text x="633" y="355" textAnchor="middle" fontSize="10.5" fill="#334155">1 chiral center; mirror</text>
            <text x="633" y="371" textAnchor="middle" fontSize="10.5" fill="#334155">images (R/S, +/-)</text>
            <text x="633" y="389" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E40AF">Ketamine, Bupivacaine</text>

            <rect x="722" y="316" width="144" height="98" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="794" y="336" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Diastereoisomers</text>
            <text x="794" y="355" textAnchor="middle" fontSize="10.5" fill="#334155">Non-mirror; &gt;1 center</text>
            <text x="794" y="371" textAnchor="middle" fontSize="10.5" fill="#334155">(2^n rule)</text>
            <text x="794" y="389" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E40AF">Atracurium (10 isomers)</text>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Stereoisomeric Classifications &amp; Nomenclature
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Enantiomers (Optical Isomers):</strong> Molecules containing a single chiral center (a tetrahedral carbon atom bonded to four non-identical substituent groups), existing as non-superimposable mirror images. They possess identical physical properties (melting point, solubility, <MathTex tex="\text{pKa}" />) except for rotating plane-polarized light in opposite directions:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Optical Rotation (Experimental):</em> <strong>dextrorotatory (<MathTex tex="d\text{-}" /> / <MathTex tex="+" />)</strong> rotates light clockwise; <strong>levorotatory (<MathTex tex="l\text{-}" /> / <MathTex tex="-" />)</strong> rotates light counter-clockwise.
                </li>
                <li>
                  <em>Absolute Configuration (Structural, Cahn-Ingold-Prelog Rule):</em> Classifies spatial priority of atomic groups around the chiral carbon as <strong><MathTex tex="R" /> (rectus, clockwise)</strong> or <strong><MathTex tex="S" /> (sinister, counter-clockwise)</strong>. Critically, <em><MathTex tex="R/S" /> structure bears no fixed relationship to <MathTex tex="(+)/(-)" /> optical rotation</em>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Diastereoisomers:</strong> Stereoisomers containing <strong>more than one chiral center</strong> (maximum possible isomers = <MathTex tex="2^n" />, where <MathTex tex="n" /> = chiral centers) that are <em>not</em> mirror images. They display entirely distinct physical, pharmacokinetic, and pharmacodynamic properties (e.g., atracurium has 4 chiral centers, yielding <MathTex tex="2^4 = 16" /> theoretical isomers, reduced to <strong>10 distinct isomers</strong> due to molecular symmetry).
            </li>
            <li>
              <strong>Racemic Mixture:</strong> An equimolar (50:50) mixture of both <MathTex tex="R" /> and <MathTex tex="S" /> enantiomers, yielding zero net optical rotation.
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. High-Yield Clinical Examples in Anaesthesia
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Ketamine:</strong> Historically a racemic mixture; isolated <strong><MathTex tex="S(+)" />-ketamine</strong> exhibits 3–4-fold higher affinity for the PCP-binding site on NMDA receptors, delivering <strong>2–3 times greater analgesic/anaesthetic potency</strong> than <MathTex tex="R(-)" />-ketamine, with faster emergence recovery and significantly reduced psychotomimetic emergence delirium/hallucinations.
            </li>
            <li>
              <strong>Bupivacaine vs. Levobupivacaine &amp; Ropivacaine:</strong> Racemic bupivacaine carries pronounced lethal cardiotoxicity mediated selectively by the <strong><MathTex tex="R(+)" />-enantiomer</strong> binding avidly and dissociating slowly from cardiac voltage-gated <MathTex tex="\text{Na}^+" /> channels (&ldquo;fast-in, slow-out&rdquo;). Removing the toxic <MathTex tex="R(+)" />-isomer yields pure single-enantiomer <strong>levobupivacaine (<MathTex tex="S(-)" />-bupivacaine)</strong> and <strong>ropivacaine (<MathTex tex="S(-)" />-propyl homologue)</strong>, widening the cardiovascular safety margin substantially.
            </li>
            <li>
              <strong>Cisatracurium:</strong> Isolated single isomer (<strong>1R-cis, 1&rsquo;R-cis atracurium</strong>), accounting for ~15% of racemic atracurium, providing 3–4 times higher neuromuscular potency with virtually eliminated histamine release and mast-cell degranulation.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 10 */}
      <section id="pd-sec-10" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          10. Isobolographic Analysis &amp; Pharmacodynamic Drug Interactions
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Taxonomy of Quantitative Drug Interactions
          </h5>
          <p>
            Co-administering anaesthetic drugs produces pharmacodynamic interactions categorized into four precise outcomes:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Summation / Additivity (<MathTex tex="1 + 1 = 2" />):</strong> Combined effect equals the algebraic sum of individual drug fractional potencies (e.g., co-administering two volatile agents: 0.5 MAC sevoflurane + 0.5 MAC nitrous oxide = 1.0 MAC).
            </li>
            <li>
              <strong>Synergism / Supra-Additivity (<MathTex tex="1 + 1 > 2" />):</strong> Combined effect exceeds the predicted additive effect, requiring substantially smaller doses of each drug to hit a target clinical endpoint (e.g., <strong>propofol + remifentanil</strong> or <strong>midazolam + propofol</strong> for loss of consciousness).
            </li>
            <li>
              <strong>Antagonism / Infra-Additivity (<MathTex tex="1 + 1 < 2" />):</strong> Combined effect is strictly less than expected additivity (e.g., neostigmine reversing rocuronium).
            </li>
            <li>
              <strong>Potentiation (<MathTex tex="0 + 1 > 1" />):</strong> A drug possessing zero intrinsic therapeutic effect for a target endpoint amplifies the potency of a second active drug (e.g., probenecid inhibiting renal tubular secretion of penicillin).
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 800 400"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="The Classic Loewe Isobologram plotting Conc. of Drug B against Conc. of Drug A showing the straight Line of Additivity connecting EC50 B and EC50 A, concave bowing below the line for Supra-Additive Synergy, and convex bowing above the line for Infra-Additive Antagonism"
          >
            <defs>
              <marker id="pd-isob-ax" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#334155" />
              </marker>
            </defs>

            <rect x="175" y="12" width="450" height="36" rx="8" fill="#1E3A8A" />
            <text x="400" y="35" textAnchor="middle" fontSize="14" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              THE CLASSIC LOEWE ISOBOLOGRAM
            </text>

            {/* Shaded Synergy Region & Antagonism Region */}
            <path d="M 130 95 Q 190 285 450 330 L 130 95 Z" fill="#ECFDF5" opacity="0.7" />
            <path d="M 130 95 Q 400 135 450 330 L 130 95 Z" fill="#FEF2F2" opacity="0.6" />

            {/* Axes */}
            <line x1="130" y1="330" x2="130" y2="66" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pd-isob-ax)" />
            <line x1="130" y1="330" x2="540" y2="330" stroke="#334155" strokeWidth="2.2" markerEnd="url(#pd-isob-ax)" />

            {/* Line of Additivity */}
            <line x1="130" y1="95" x2="450" y2="330" stroke="#1D4ED8" strokeWidth="2.8" />

            {/* Supra-Additive Synergy (Concave Bowing) */}
            <path d="M 130 95 Q 190 285 450 330" fill="none" stroke="#059669" strokeWidth="3.2" strokeLinecap="round" />

            {/* Infra-Additive Antagonism (Convex Bowing) */}
            <path d="M 130 95 Q 400 135 450 330" fill="none" stroke="#DC2626" strokeWidth="3.2" strokeDasharray="7 4" strokeLinecap="round" />

            {/* Intercept Dots */}
            <circle cx="130" cy="95" r="6" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="2" />
            <circle cx="450" cy="330" r="6" fill="#1E3A8A" stroke="#FFFFFF" strokeWidth="2" />

            {/* Axis Labels */}
            <text x="116" y="92" textAnchor="end" fontSize="12" fontWeight="700" fill="#1E3A8A">EC50 B</text>
            <text x="116" y="108" textAnchor="end" fontSize="10.5" fontWeight="600" fill="#475569">(Drug B alone)</text>
            <text x="116" y="335" textAnchor="end" fontSize="12" fontWeight="700" fill="#475569">0</text>

            <text x="450" y="352" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">EC50 A</text>
            <text x="530" y="352" textAnchor="start" fontSize="12" fontWeight="700" fill="#334155">Conc. of Drug A</text>
            <text x="54" y="210" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155" transform="rotate(-90 54 210)">
              Conc. of Drug B
            </text>

            {/* Right-side Interpretive Callout Cards */}
            <rect x="490" y="76" width="286" height="72" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="504" y="98" fontSize="12" fontWeight="700" fill="#B91C1C">INFRA-ADDITIVE / ANTAGONISM</text>
            <text x="504" y="117" fontSize="11" fontWeight="600" fill="#991B1B">Convex upward bowing (Combination Index &gt; 1)</text>
            <text x="504" y="135" fontSize="10.5" fill="#7F1D1D">Requires MORE of Drug A + Drug B for same effect</text>

            <rect x="490" y="164" width="286" height="72" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="504" y="186" fontSize="12" fontWeight="700" fill="#1E3A8A">LINE OF ADDITIVITY (Slope = -1)</text>
            <text x="504" y="205" fontSize="11" fontWeight="600" fill="#1E40AF">[A]/EC50_A + [B]/EC50_B = 1.0</text>
            <text x="504" y="223" fontSize="10.5" fill="#334155">Pure algebraic summation (e.g., MAC values)</text>

            <rect x="490" y="252" width="286" height="72" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="504" y="274" fontSize="12" fontWeight="700" fill="#047857">SUPRA-ADDITIVE / SYNERGY</text>
            <text x="504" y="293" fontSize="11" fontWeight="600" fill="#065F46">Concave downward bowing (CI &lt; 1)</text>
            <text x="504" y="311" fontSize="10.5" fill="#064E3B">Requires LESS of A + B (e.g., Propofol + Remifentanil)</text>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Construction and Interpretation of the Loewe Isobologram
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Axes:</strong> Concentrations (or doses) of Drug A and Drug B required to achieve an identical fixed clinical endpoint (e.g., <MathTex tex="\text{EC}_{50}" /> for immobility) are plotted independently on the X-axis (<MathTex tex="A_{\max}" />) and Y-axis (<MathTex tex="B_{\max}" />).
            </li>
            <li>
              <strong>Line of Additivity (Isobole):</strong> A straight diagonal line connects the two single-drug intercepts (<MathTex tex="A_{\max}" /> and <MathTex tex="B_{\max}" />), defined by the Loewe Additivity Equation:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\frac{[A]}{A_{\max}} + \frac{[B]}{B_{\max}} = 1.0" display />
              </div>
            </li>
            <li>
              <strong>Curve Deviations:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <em>Concave curve bowing toward the origin (Sum <MathTex tex="< 1.0" />):</em> Signifies <strong>Synergism / Supra-additivity</strong>.
                </li>
                <li>
                  <em>Convex curve bowing away from the origin (Sum <MathTex tex="> 1.0" />):</em> Signifies <strong>Antagonism / Infra-additivity</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Response Surface Modeling (3D Evolution)
          </h5>
          <p>
            Classic isobolograms represent single two-dimensional &ldquo;slices&rdquo; fixed at one static effect intensity (e.g., 50% response). Modern pharmacokinetic-pharmacodynamic TCI and anaesthesia monitors utilize 3D <strong>Response Surface Models</strong> (e.g., Minto and Greco models), plotting Drug A concentration (X-axis), Drug B concentration (Y-axis), and continuous pharmacological response probability from 0% to 100% on the vertical Z-axis.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 11 */}
      <section id="pd-sec-11" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          11. Pharmacodynamic Changes in Special Populations
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/4">
                  Special Population
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                  Altered Receptor &amp; Neurobiological Dynamics
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                  Pharmacodynamic Consequence &amp; Clinical Adjustment
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Geriatrics (&gt;65 years)</td>
                <td className="p-3.5 align-top">
                  Decreased cerebral neuronal density, reduced cortical neurotransmitter synthesis, <MathTex tex="\beta" />-adrenoceptor downregulation/uncoupling, impaired baroreceptor reflex arc.
                </td>
                <td className="p-3.5 align-top">
                  <strong>True heightened CNS sensitivity (lower <MathTex tex="\text{EC}_{50}" />)</strong> independent of PK: MAC decreases ~6% per decade after age 40; propofol/opioid requirements drop by 30–50%; blunted chronotropic response to atropine or stress.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Neonates &amp; Infants</td>
                <td className="p-3.5 align-top">
                  Immature <MathTex tex="\text{GABA}_A" /> subunit composition (excitatory-to-inhibitory developmental switch), immature blood-brain barrier, fetal-type <MathTex tex="\gamma" />-subunit nAChRs at the NMJ.
                </td>
                <td className="p-3.5 align-top">
                  Higher MAC in infants (peaking at 1–6 months), yet lower MAC in preterm neonates; exaggerated respiratory depression to opioids; increased sensitivity to non-depolarizing NMBs.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Pregnancy (Term)</td>
                <td className="p-3.5 align-top">
                  Elevated circulating progesterone and central <MathTex tex="\beta" />-endorphins enhance <MathTex tex="\text{GABA}_A" /> inhibition and raise spinal nociceptive thresholds.
                </td>
                <td className="p-3.5 align-top">
                  <strong>MAC reduced by 25–40%</strong>; epidural/spinal local anaesthetic requirements reduced by ~30% (combined PD sensitization + engorged epidural venous plexus).
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Chronic Opioid / Substance Tolerance</td>
                <td className="p-3.5 align-top">
                  <MathTex tex="\mu" />-opioid receptor phosphorylation via GRK/<MathTex tex="\beta" />-arrestin uncoupling, receptor endocytosis (internalization), and compensatory upregulation of adenylyl cyclase/cAMP.
                </td>
                <td className="p-3.5 align-top">
                  Marked rightward shift in analgesic <MathTex tex="\text{EC}_{50}" />; requires multimodal opioid-sparing strategies (ketamine NMDA blockade, <MathTex tex="\alpha_2" />-agonists) to bypass tolerance.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Critical Illness &amp; Burns / Denervation</td>
                <td className="p-3.5 align-top">
                  Extrajunctional proliferation of immature fetal-isoform (<MathTex tex="\alpha_2\beta\gamma\delta" />) nAChRs across the entire skeletal muscle sarcolemma.
                </td>
                <td className="p-3.5 align-top">
                  <strong>Succinylcholine contraindicated (&gt;24–48 h):</strong> widespread ion channel opening causes massive, lethal <MathTex tex="\text{K}^+" /> efflux. Simultaneously produces marked <strong>resistance to non-depolarizing NMBs</strong>.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 12 */}
      <section id="pd-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          12. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Potency with Efficacy
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that fentanyl is &ldquo;a stronger, more efficacious analgesic than morphine because it is 100 times more potent.&rdquo;
            </li>
            <li>
              <strong>The Fact:</strong> Potency (<MathTex tex="\text{EC}_{50}" />) strictly describes the horizontal position on the X-axis (dose required to elicit 50% response). Both fentanyl and morphine are full <MathTex tex="\mu" />-opioid agonists with equal maximal <strong>efficacy (<MathTex tex="E_{\max}" />)</strong>—they reach the identical ceiling of analgesia; fentanyl simply requires a smaller milligram mass to get there.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Misidentifying Partial Agonists as Pure Antagonists
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Writing that buprenorphine cannot reverse respiratory depression or precipitate withdrawal, or claiming a partial agonist is merely a &ldquo;weak competitive antagonist.&rdquo;
            </li>
            <li>
              <strong>The Fact:</strong> A partial agonist (<MathTex tex="0 < \alpha < 1" />) exhibits positive intrinsic efficacy when given alone (producing analgesia/respiratory depression with a ceiling), yet because it often holds ultra-high affinity (<MathTex tex="\text{low } K_d" />) for the receptor, co-administration with a full agonist like fentanyl/morphine displaces the full agonist and pulls maximal net stimulation <em>down</em> to the partial agonist&rsquo;s lower ceiling—acting functionally as a competitive antagonist and precipitating acute withdrawal in opioid-dependent patients.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Drawing the Isobologram Incorrectly
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Confusing convex and concave isoboles, or plotting effect on one axis instead of Drug A and Drug B concentrations.
            </li>
            <li>
              <strong>The Fact:</strong> Both X and Y axes of a 2D Loewe isobologram plot <strong>drug doses/concentrations</strong> for an identical fixed clinical effect. Think logically: if two drugs are <em>synergistic</em>, you need <em>less</em> of each drug than predicted—meaning the coordinate point falls <strong>closer to zero (concave bowing inward toward the origin)</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Conflating Optical Rotation with <MathTex tex="R/S" /> Absolute Configuration
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Assuming all <MathTex tex="S" />-enantiomers are levorotatory (<MathTex tex="-" /> or <MathTex tex="l" />) and all <MathTex tex="R" />-enantiomers are dextrorotatory (<MathTex tex="+" /> or <MathTex tex="d" />).
            </li>
            <li>
              <strong>The Fact:</strong> <MathTex tex="R/S" /> denotes topological atomic geometry via Cahn-Ingold-Prelog atomic-number rules, whereas <MathTex tex="(+)/(-)" /> denotes measured physical light rotation. As proven clinically in anaesthesia: <strong>levobupivacaine is <MathTex tex="S(-)" /></strong>, whereas <strong><MathTex tex="S" />-ketamine is <MathTex tex="S(+)" /></strong>!
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Receptor Uncoupling vs. Downregulation in Tolerance
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Explaining acute tachyphylaxis (e.g., remifentanil infusion over a few hours or repeated ephedrine boluses) solely as &ldquo;receptor destruction.&rdquo;
            </li>
            <li>
              <strong>The Fact:</strong> Acute desensitization/tachyphylaxis occurs within minutes to hours via <strong>receptor phosphorylation (by GRKs) and <MathTex tex="\beta" />-arrestin-mediated uncoupling</strong> from G-proteins, or presynaptic neurotransmitter depletion (ephedrine), whereas true <strong>receptor downregulation</strong> (lysosomal degradation and suppressed transcription) requires sustained prolonged agonist exposure over days to weeks.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <PharmacodynamicsPyqSection />
    </div>
  );
}
