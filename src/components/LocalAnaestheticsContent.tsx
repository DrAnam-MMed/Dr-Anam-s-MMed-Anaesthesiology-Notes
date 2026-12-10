import React from 'react';
import { MathTex } from './MathTex';
import { LocalAnaestheticsPyqSection } from './LocalAnaestheticsPyqSection';

export const LOCAL_ANAESTHETICS_SECTIONS = [
  { id: 'la-sec-1', label: '1. Definition' },
  { id: 'la-sec-2', label: '2. Classification & Differences' },
  { id: 'la-sec-3', label: '3. Structure-Activity Relationship' },
  { id: 'la-sec-4', label: '4. Mechanism of Action' },
  { id: 'la-sec-5', label: '5. Factors Affecting Activity' },
  { id: 'la-sec-6', label: '6. Systemic Toxicity (LAST)' },
  { id: 'la-sec-7', label: '7. Master Comparison Table' },
  { id: 'la-sec-pitfalls', label: '8. Master Exam Pitfalls & Tips' },
  { id: 'la-sec-pyq', label: 'Past Years Questions' },
];

export function LocalAnaestheticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 08
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Local Anaesthetics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="la-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>
        <p>
          A <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">local anaesthetic (LA)</strong> is a chemical agent that produces a <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">reversible loss of sensation and conduction blockade</strong> of nerve impulses along central or peripheral neural pathways in a circumscribed region of the body, <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">without loss of consciousness</strong> or permanent structural damage to the nerve fibres.
        </p>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">Examiner Tip:</strong> When defining local anaesthetics in an exam, the words <strong>&ldquo;reversible&rdquo;</strong> and <strong>&ldquo;without loss of consciousness&rdquo;</strong> are non-negotiable. Omitting &ldquo;reversible&rdquo; loses immediate definition marks across all major Royal College and Master of Medicine examination boards.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="la-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Classification and Important Differences Between Groups
        </h4>
        <p>
          Local anaesthetic molecules are classified based on the nature of their <strong>intermediate linkage chain</strong> into two distinct pharmacological classes: <strong>Amino-Esters</strong> and <strong>Amino-Amides</strong>.
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 760 225"
            className="w-full max-w-2xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of Local Anaesthetics into Esters (-COO- ester link) and Amides (-NHCO- amide link)"
          >
            <defs>
              <marker id="la-cls-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            <rect x="200" y="14" width="360" height="36" rx="8" fill="#1E3A8A" />
            <text x="380" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              LOCAL ANAESTHETICS
            </text>

            <line x1="380" y1="50" x2="380" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="190" y1="70" x2="570" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="190" y1="70" x2="190" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#la-cls-blue)" />
            <line x1="570" y1="70" x2="570" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#la-cls-blue)" />

            <rect x="40" y="96" width="300" height="110" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <text x="190" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B45309">AMINO-ESTERS</text>
            <text x="190" y="144" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#92400E">(&minus;COO&minus; Ester Link)</text>
            <text x="190" y="170" textAnchor="middle" fontSize="11" fill="#334155">Procaine, Tetracaine, Chloroprocaine,</text>
            <text x="190" y="188" textAnchor="middle" fontSize="11" fill="#334155">Benzocaine, Cocaine</text>

            <rect x="420" y="96" width="300" height="110" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="570" y="122" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">AMINO-AMIDES</text>
            <text x="570" y="144" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">(&minus;NHCO&minus; Amide Link)</text>
            <text x="570" y="170" textAnchor="middle" fontSize="11" fill="#334155">Lidocaine, Bupivacaine, Levobupivacaine,</text>
            <text x="570" y="188" textAnchor="middle" fontSize="11" fill="#334155">Ropivacaine, Prilocaine, Mepivacaine</text>
          </svg>
        </div>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          A. Fundamental Differences Between Amino-Esters and Amino-Amides
        </h5>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Feature</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Esters</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Amides</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Chemical Linkage</td>
                <td className="p-3.5">Ester bond (<MathTex tex="-\text{COO}-" />)</td>
                <td className="p-3.5">Amide bond (<MathTex tex="-\text{NHCO}-" />)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Stability in Solution</td>
                <td className="p-3.5">Unstable; short shelf-life; heat-sensitive (cannot be autoclaved)</td>
                <td className="p-3.5">Highly stable; shelf-life up to <strong>2 years</strong>; resistant to heat/autoclaving</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Metabolic Pathway</td>
                <td className="p-3.5">Rapid hydrolysis by <strong>plasma pseudocholinesterase (butyrylcholinesterase)</strong>; organ-independent</td>
                <td className="p-3.5">Slower <strong>hepatic microsomal CYP450</strong> degradation (N-dealkylation &amp; hydroxylation)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Elimination Half-life</td>
                <td className="p-3.5"><strong>Very short</strong> (e.g., chloroprocaine <MathTex tex="t_{1/2} \approx 7\text{ mins}" />)</td>
                <td className="p-3.5"><strong>Intermediate to long</strong> (e.g., lidocaine 90–120 mins; bupivacaine 160–210 mins)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Allergenic Potential</td>
                <td className="p-3.5">Significantly higher; metabolised to <strong>para-aminobenzoic acid (PABA)</strong></td>
                <td className="p-3.5"><strong>Extremely rare</strong> (&lt;1%); reactions are usually due to preservatives (methylparaben)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Systemic Toxicity Risk</td>
                <td className="p-3.5">Lower accumulation risk due to rapid plasma clearance</td>
                <td className="p-3.5">Higher risk of <strong>cumulative toxicity</strong> in hepatic failure or low cardiac output states</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
          <p className="font-semibold text-[#D59F0F]">Mnemonic for Identification:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li><strong>Amides</strong> have an <strong>&ldquo;i&rdquo;</strong> before the <strong>&ldquo;caine&rdquo;</strong> (e.g., Lidocaine, Bupivacaine, Ropivacaine, Prilocaine).</li>
            <li><strong>Esters</strong> have <strong>no &ldquo;i&rdquo;</strong> before the <strong>&ldquo;caine&rdquo;</strong> (e.g., Procaine, Tetracaine, Chloroprocaine, Benzocaine, Cocaine). <em>(Exception: Amethocaine is an alternative name for tetracaine).</em></li>
          </ul>
        </div>

        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08]">
          <p>
            <strong className="text-[#D59F0F]">High-Yield Caveat (Cocaine):</strong> Cocaine is an ester, but unlike other esters, it undergoes significant <strong>hepatic metabolism</strong> in addition to plasma esterase hydrolysis. Furthermore, it is the only local anaesthetic that is a <strong>pure vasoconstrictor</strong> due to its inhibition of neuronal uptake-1 of noradrenaline and dopamine.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="la-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Structure-Activity Relationship (SAR)
        </h4>
        <p>
          The typical local anaesthetic molecule possesses an <strong>amphiphilic tripartite architecture</strong>:
        </p>

        <div className="overflow-x-auto py-3 px-4 rounded-xl border border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] text-center">
          <MathTex
            display
            tex="\mathbf{\text{Lipophilic Aromatic Ring}} \quad \boldsymbol{-} \quad \mathbf{\text{Intermediate Hydrocarbon Chain}} \quad \boldsymbol{-} \quad \mathbf{\text{Hydrophilic Tertiary Amine}}"
          />
        </div>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 245"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Local Anaesthetic Amphiphilic Tripartite Structure: Lipophilic Aromatic Ring governing potency and penetration, Intermediate Chain (-COO- or -NHCO-) governing class and metabolism, and Hydrophilic Tertiary Amine governing ionisation, pKa and Na+ channel block"
          >
            <defs>
              <marker id="la-sar-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            {/* Top Tripartite Molecular Architecture */}
            <rect x="28" y="22" width="224" height="62" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
            <text x="140" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#B45309">Aromatic Ring</text>
            <text x="140" y="68" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400E">(Lipophilic Head)</text>

            <line x1="252" y1="53" x2="306" y2="53" stroke="#334155" strokeWidth="3" />

            <rect x="306" y="22" width="228" height="62" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
            <text x="420" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#0369A1">Intermediate Chain</text>
            <text x="420" y="68" textAnchor="middle" fontSize="11" fontWeight="600" fill="#0369A1">(&minus;COO&minus; or &minus;NHCO&minus; Link)</text>

            <line x1="534" y1="53" x2="588" y2="53" stroke="#334155" strokeWidth="3" />

            <rect x="588" y="22" width="224" height="62" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
            <text x="700" y="48" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">Tertiary Amine</text>
            <text x="700" y="68" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">(Hydrophilic Tail)</text>

            {/* Downward Functional Arrows */}
            <line x1="140" y1="84" x2="140" y2="122" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#la-sar-blue)" />
            <line x1="420" y1="84" x2="420" y2="122" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#la-sar-blue)" />
            <line x1="700" y1="84" x2="700" y2="122" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#la-sar-blue)" />

            <rect x="28" y="130" width="224" height="90" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <text x="140" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">Determines Potency &amp;</text>
            <text x="140" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#92400E">Membrane Penetration</text>
            <text x="140" y="202" textAnchor="middle" fontSize="10.5" fill="#475569">(Lipid solubility)</text>

            <rect x="306" y="130" width="228" height="90" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
            <text x="420" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">Determines Class &amp;</text>
            <text x="420" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">Metabolic Pathway</text>
            <text x="420" y="202" textAnchor="middle" fontSize="10.5" fill="#475569">(Esterase vs. Hepatic CYP)</text>

            <rect x="588" y="130" width="224" height="90" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="700" y="160" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Determines Ionisation,</text>
            <text x="700" y="180" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">pKa &amp; Na+ Channel Block</text>
            <text x="700" y="202" textAnchor="middle" fontSize="10.5" fill="#475569">(Onset speed &amp; pore binding)</text>
          </svg>
        </div>

        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>The Lipophilic Aromatic Ring:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li><strong>Function:</strong> Facilitates penetration through the lipid-rich perineurium and axonal phospholipid bilayer.</li>
              <li><strong>Activity Influence:</strong> Governs lipid solubility and intrinsic potency. Adding alkyl groups (e.g., methyl or butyl groups) to the benzene ring increases lipid solubility and dramatically <strong>enhances anaesthetic potency</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>The Intermediate Hydrocarbon Chain:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li><strong>Function:</strong> Connects the aromatic and amine domains.</li>
              <li><strong>Activity Influence:</strong> The bond type (ester vs. amide) determines the <strong>metabolic pathway, duration of action, and shelf stability</strong>. Lengthening the intermediate hydrocarbon chain increases lipid solubility, protein binding, and potency, but also <strong>increases intrinsic toxicity</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>The Hydrophilic Amine Group:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li><strong>Function:</strong> Usually a tertiary or secondary amine. It acts as a proton acceptor.</li>
              <li>
                <strong>Activity Influence:</strong> Determines whether the drug exists in a water-soluble (charged/cationic) or lipid-soluble (uncharged/base) form. It <strong>dictates the <MathTex tex="\text{p}K_a" /></strong> of the molecule, which fundamentally determines the <strong>speed of onset</strong>. Once inside the axon, this charged amine binds the inner receptor site of the <MathTex tex="\text{Na}^+" /> channel.
              </li>
            </ul>
          </li>
        </ol>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          Stereoisomerism and Chirality (The Pipecoloxylidide Family)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>Mepivacaine, bupivacaine, and ropivacaine contain an asymmetric (chiral) carbon atom in their piperidine ring.</li>
          <li>
            <strong>Enantiomers:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <strong>Bupivacaine</strong> is conventionally prepared as a <strong>50:50 racemic mixture</strong> of <MathTex tex="R(+)" />- and <MathTex tex="S(-)" />-enantiomers.
              </li>
              <li>
                <strong>Levobupivacaine</strong> (pure <MathTex tex="S(-)" />-bupivacaine) and <strong>Ropivacaine</strong> (pure <MathTex tex="S(-)" />-enantiomer with a propyl instead of a butyl tail on the piperidine nitrogen) were synthesized to exploit stereoselectivity.
              </li>
            </ul>
          </li>
          <li>
            <strong>Clinical Consequence:</strong> The <MathTex tex="S(-)" />-enantiomers possess <strong>significantly lower cardiotoxicity and neurotoxicity</strong> because they dissociate more rapidly from cardiac <MathTex tex="\text{Na}^+" /> channels and exhibit lower affinity for cardiac <MathTex tex="\text{K}^+" /> and <MathTex tex="\text{Ca}^{2+}" /> channels compared to their <MathTex tex="R(+)" />-counterparts.
          </li>
        </ul>

        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08]">
          <p>
            <strong className="text-[#D59F0F]">Common Mistake:</strong> Stating that the piperidine ring is on the aromatic group. The piperidine ring is an integral part of the <strong>hydrophilic amine terminal</strong>.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="la-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Mechanism of Action
        </h4>
        <p>
          Local anaesthetics prevent the generation and propagation of electrical impulses along excitable membranes by blocking <strong>voltage-gated sodium channels (<MathTex tex="\text{Na}_v" />)</strong>.
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 400"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Local anaesthetic mechanism of action: extracellular uncharged base (B) crosses the axonal lipid bilayer membrane, re-protonates intracellularly to charged cation (BH+), binds the inner Na+ channel pore, and blocks Phase 0 depolarisation"
          >
            <defs>
              <marker id="la-moa-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="la-moa-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
              </marker>
            </defs>

            {/* EXTRACELLULAR ZONE */}
            <rect x="24" y="16" width="772" height="72" rx="8" fill="#EFF6FF" stroke="#93C5FD" strokeWidth="1.4" />
            <text x="44" y="40" fontSize="11.5" fontWeight="700" fill="#1E3A8A">EXTRACELLULAR FLUID (pH 7.4)</text>
            <rect x="190" y="42" width="190" height="34" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="285" y="63" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">LA (Uncharged Base: B)</text>
            <text x="415" y="63" textAnchor="middle" fontSize="16" fontWeight="700" fill="#475569">&#8644;</text>
            <rect x="450" y="42" width="215" height="34" rx="6" fill="#F1F5F9" stroke="#64748B" strokeWidth="1.4" />
            <text x="557" y="63" textAnchor="middle" fontSize="12" fontWeight="600" fill="#475569">Charged Cation (BH+) + H+</text>

            {/* LIPID BILAYER MEMBRANE */}
            <rect x="24" y="106" width="772" height="50" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.6" />
            <text x="460" y="136" textAnchor="middle" fontSize="12" fontWeight="700" fill="#92400E">
              AXONAL PHOSPHOLIPID BILAYER (Crossed ONLY by uncharged lipophilic &lsquo;B&rsquo;)
            </text>

            {/* Vertical Membrane Passage of B */}
            <line x1="210" y1="76" x2="210" y2="178" stroke="#1D4ED8" strokeWidth="2.8" markerEnd="url(#la-moa-blue)" />

            {/* INTRACELLULAR ZONE */}
            <rect x="24" y="174" width="772" height="210" rx="8" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="44" y="198" fontSize="11.5" fontWeight="700" fill="#334155">INTRACELLULAR AXOPLASM (Relatively Acidic)</text>

            <rect x="120" y="208" width="225" height="34" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="232" y="229" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">Uncharged Base (B) + H+</text>
            <text x="382" y="229" textAnchor="middle" fontSize="16" fontWeight="700" fill="#475569">&#8644;</text>
            <rect x="420" y="208" width="240" height="34" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="540" y="229" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">Active Charged Cation (BH+)</text>

            <line x1="540" y1="242" x2="540" y2="264" stroke="#DC2626" strokeWidth="2.2" markerEnd="url(#la-moa-red)" />

            <rect x="330" y="270" width="420" height="36" rx="7" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <text x="540" y="293" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">
              BH+ Binds Inner Receptor Site of Voltage-Gated Na+ Channel Pore
            </text>

            <line x1="540" y1="306" x2="540" y2="324" stroke="#DC2626" strokeWidth="2.2" markerEnd="url(#la-moa-red)" />

            <rect x="70" y="330" width="680" height="42" rx="8" fill="#B91C1C" />
            <text x="410" y="349" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">
              Inhibits Na+ Influx &rarr; Slows Phase 0 Depolarisation &rarr; Threshold Potential NOT Reached
            </text>
            <text x="410" y="365" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FEE2E2">
              NO ACTION POTENTIAL CONDUCTION
            </text>
          </svg>
        </div>

        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong>Diffusion and Intracellular Ionisation:</strong> Local anaesthetics are weak bases supplied as acidic hydrochloride salts (<MathTex tex="\text{pH } 3.5\text{–}6.5" />) to maintain aqueous solubility. Once injected into physiological tissue (<MathTex tex="\text{pH } 7.4" />), a fraction of the drug hydrolyses into the <strong>uncharged, lipophilic base form (B)</strong>.
          </li>
          <li>
            <strong>Trans-membrane Migration:</strong> <strong>Only the uncharged base (B) can cross the lipid bilayer</strong> of the epineurium and axonal membrane.
          </li>
          <li>
            <strong>Protonation at the Target:</strong> Once inside the relatively acidic axoplasm, the base re-equilibrates and accepts a hydrogen ion (<MathTex tex="\text{H}^+" />) to reform the <strong>cationic quaternary conjugate acid (<MathTex tex="\text{BH}^+" />)</strong>.
          </li>
          <li>
            <strong>Receptor Blockade:</strong> It is the <strong>cationic species (<MathTex tex="\text{BH}^+" />) that binds with high affinity to a specific receptor on the intracellular mouth/pore</strong> of the <MathTex tex="\alpha" />-subunit of the <MathTex tex="\text{Na}_v" /> channel.
          </li>
          <li>
            <strong>Failure of Action Potential:</strong> This binding physically occludes the channel pore, decreasing <MathTex tex="\text{Na}^+" /> conductance, blunting the rate of Phase 0 depolarisation, and preventing the membrane potential from reaching its threshold firing level. Resting membrane potential and threshold potential remain unaffected.
          </li>
        </ol>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          A. Modulated Receptor Hypothesis &amp; Frequency-Dependent (Use-Dependent) Blockade
        </h5>
        <p>
          Voltage-gated <MathTex tex="\text{Na}^+" /> channels cycle through three distinct conformations: <strong>Resting (closed) <MathTex tex="\rightarrow" /> Open (activated) <MathTex tex="\rightarrow" /> Inactivated (refractory)</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-2">
          <li>Local anaesthetic molecules have the <strong>highest affinity for the channel in its open and inactivated states</strong>, and lowest affinity in the resting state.</li>
          <li>Consequently, repetitive depolarization increases the frequency of channel opening, facilitating local anaesthetic access to the binding pocket. This is termed <strong>frequency-dependent (or use-dependent) block</strong>. Rapidly firing sensory pain fibres are blocked far more rapidly than quiescent fibres.</li>
        </ul>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          B. Alternative Theory: Membrane Expansion Hypothesis
        </h5>
        <p>
          A small fraction of the lipophilic, uncharged base (B) dissolves directly into the hydrophobic core of the neuronal membrane, causing <strong>lateral expansion and mechanical distortion</strong> of the surrounding lipoprotein matrix, which indirectly compresses and inactivates the <MathTex tex="\text{Na}^+" /> channel pore.
        </p>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="la-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Factors Affecting Local Anaesthetic Activity
        </h4>
        <p>
          Examiners look for a structured breakdown into <strong>physicochemical properties</strong>, <strong>anatomical/patient factors</strong>, and <strong>pharmacological additives</strong>:
        </p>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">A. Physicochemical Properties</h5>
        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong><MathTex tex="\text{p}K_a" /> (Determines Speed of Onset):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li><MathTex tex="\text{p}K_a" /> is the pH at which 50% of the drug exists in the ionised form and 50% in the unionised base form.</li>
              <li>Because all LAs are weak bases with <MathTex tex="\text{p}K_a > 7.4" />, they are predominantly ionised at physiological pH.</li>
              <li>
                The <strong>closer the <MathTex tex="\text{p}K_a" /> is to physiological pH (7.4)</strong>, the higher the unionised fraction (B), and the <strong>faster the clinical onset</strong> (e.g., Mepivacaine <MathTex tex="\text{p}K_a\text{ }7.6 \rightarrow 39\%" /> unionised <MathTex tex="\rightarrow" /> rapid onset; Bupivacaine <MathTex tex="\text{p}K_a\text{ }8.1 \rightarrow 15\%" /> unionised <MathTex tex="\rightarrow" /> slower onset).
              </li>
            </ul>
          </li>
          <li>
            <strong>Lipid Solubility (Determines Intrinsic Potency):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Governed by the chemical substitutions on the aromatic ring and carbon chain.</li>
              <li>Higher lipid solubility enables rapid partitioning across lipid membranes, directly correlating with <strong>greater potency</strong> (e.g., Bupivacaine is ~4 times more potent than Lidocaine).</li>
              <li><strong>Bowman’s Principle Caveat:</strong> Although highly lipid-soluble drugs permeate membranes rapidly, they are administered clinically at lower concentrations due to high potency, which can reduce the concentration gradient and result in a paradoxically slower onset compared to high-concentration, less-potent agents.</li>
            </ul>
          </li>
          <li>
            <strong>Protein Binding (Determines Duration of Action):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Local anaesthetics bind primarily to <strong><MathTex tex="\alpha_1" />-acid glycoprotein (high affinity, low capacity)</strong> and <strong>albumin (low affinity, high capacity)</strong>.</li>
              <li>
                Extensive plasma protein binding correlates directly with <strong>binding to tissue structural proteins</strong> at the nerve membrane, serving as a reservoir that prolongs the <strong>duration of action</strong> (e.g., Bupivacaine is 95% bound <MathTex tex="\rightarrow" /> long-acting; Lidocaine is 70% bound <MathTex tex="\rightarrow" /> intermediate).
              </li>
            </ul>
          </li>
          <li>
            <strong>Intrinsic Vasoactivity:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Most local anaesthetics exhibit a <strong>biphasic vasoactive profile</strong>: mild vasoconstriction at very subtherapeutic doses, but <strong>potent vasodilation at clinical concentrations</strong> (Prilocaine &gt; Lidocaine &gt; Bupivacaine &gt; Ropivacaine). Vasodilation enhances vascular uptake away from the nerve, reducing block duration and increasing systemic toxicity.</li>
              <li>Ropivacaine has mild intrinsic cutaneous vasoconstrictor properties. Cocaine is purely vasoconstrictive.</li>
            </ul>
          </li>
        </ol>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">B. Physiological, Pathological, and Patient Factors</h5>
        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>Tissue pH (Infection and Inflammation):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Infected or inflamed tissues are acidotic (<MathTex tex="\text{pH } 5.0\text{–}6.0" />).</li>
              <li>
                Per the Henderson-Hasselbalch equation:
                <div className="my-2 overflow-x-auto">
                  <MathTex display tex="\text{pH} - \text{p}K_a = \log\left(\frac{[\text{Base}]}{[\text{Cation}]}\right)" />
                </div>
              </li>
              <li>
                Lowering local pH drives the equilibrium towards the protonated cationic form (<MathTex tex="\text{BH}^+" />). With very few uncharged base molecules (B) available to traverse the axonal lipid membrane, <strong>local anaesthetics fail to work in infected tissues</strong>. Hyperaemia in inflamed tissue further increases systemic drug washout.
              </li>
            </ul>
          </li>
          <li>
            <strong>Nerve Fibre Susceptibility and Critical Length:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <strong>Differential block:</strong> Small, myelinated <strong><MathTex tex="\text{B}" /> preganglionic autonomic fibres</strong> are blocked first, followed by <strong>small myelinated <MathTex tex="\text{A}\delta" /> (pain, temperature)</strong>, <strong>unmyelinated <MathTex tex="\text{C}" /> fibres</strong>, and finally large motor <strong><MathTex tex="\text{A}\alpha" /></strong> fibres.
              </li>
              <li>
                <strong>Critical Length Concept:</strong> In myelinated axons, action potentials propagate via saltatory conduction. Successful conduction blockade requires that a minimum of <strong>three consecutive nodes of Ranvier (approx. 8–10 mm)</strong> be completely submerged in a concentration exceeding the minimum blocking concentration (<MathTex tex="C_m" />).
              </li>
            </ul>
          </li>
        </ol>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">C. Pharmacological Interventions and Additives</h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Alkalinisation (Sodium Bicarbonate):</strong> Adding <MathTex tex="1\text{ mL}" /> of 8.4% <MathTex tex="\text{NaHCO}_3" /> to <MathTex tex="10\text{ mL}" /> of local anaesthetic raises the pH, increasing the unionised base fraction. This <strong>speeds onset of action, increases block density, and reduces injection sting</strong>.
          </li>
          <li>
            <strong>Vasoconstrictor Additives (Adrenaline 1:200,000 / <MathTex tex="5,\mu\text{g/mL}" />):</strong> Counteracts drug-induced vasodilation, decreases systemic peak absorption (lowering LAST risk), and <strong>significantly extends duration of action</strong> for short/intermediate agents (e.g., Lidocaine duration doubles). It has less effect on highly protein-bound agents like bupivacaine or ropivacaine.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="la-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Local Anaesthetic Systemic Toxicity (LAST)
        </h4>
        <p>
          LAST is a life-threatening systemic complication occurring when plasma concentrations exceed toxic thresholds—typically secondary to <strong>inadvertent direct intravascular injection</strong> (~most common) or <strong>excessive tissue absorption</strong>.
        </p>

        <div className="space-y-3">
          <p className="font-semibold">Rate of Systemic Vascular Absorption by Anatomical Site (Highest to Lowest):</p>
          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 880 140"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Rate of systemic vascular absorption by anatomical site from highest to lowest: Intravascular > Intercostal > Caudal > Epidural > Brachial Plexus > Femoral/Sciatic > Subcutaneous"
            >
              <rect x="195" y="10" width="490" height="30" rx="7" fill="#1E3A8A" />
              <text x="440" y="30" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF" letterSpacing="0.4">
                SYSTEMIC ABSORPTION RATE BY SITE (HIGHEST TO LOWEST)
              </text>

              {/* 7 ranked gradient pills left to right */}
              <rect x="12" y="58" width="110" height="54" rx="7" fill="#B91C1C" />
              <text x="67" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Intravascular</text>
              <text x="67" y="99" textAnchor="middle" fontSize="10" fill="#FEE2E2">1st (Direct)</text>
              <text x="128" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="134" y="58" width="104" height="54" rx="7" fill="#DC2626" />
              <text x="186" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Intercostal</text>
              <text x="186" y="99" textAnchor="middle" fontSize="10" fill="#FEE2E2">2nd (Highest EV)</text>
              <text x="244" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="250" y="58" width="90" height="54" rx="7" fill="#EA580C" />
              <text x="295" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Caudal</text>
              <text x="295" y="99" textAnchor="middle" fontSize="10" fill="#FFEDD5">3rd</text>
              <text x="346" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="352" y="58" width="92" height="54" rx="7" fill="#D97706" />
              <text x="398" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Epidural</text>
              <text x="398" y="99" textAnchor="middle" fontSize="10" fill="#FEF3C7">4th</text>
              <text x="450" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="456" y="58" width="124" height="54" rx="7" fill="#0284C7" />
              <text x="518" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Brachial Plexus</text>
              <text x="518" y="99" textAnchor="middle" fontSize="10" fill="#E0F2FE">5th</text>
              <text x="586" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="592" y="58" width="134" height="54" rx="7" fill="#1D4ED8" />
              <text x="659" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Femoral / Sciatic</text>
              <text x="659" y="99" textAnchor="middle" fontSize="10" fill="#DBEAFE">6th</text>
              <text x="732" y="90" textAnchor="middle" fontSize="14" fontWeight="700" fill="#334155">&gt;</text>

              <rect x="738" y="58" width="128" height="54" rx="7" fill="#059669" />
              <text x="802" y="82" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">Subcutaneous</text>
              <text x="802" y="99" textAnchor="middle" fontSize="10" fill="#D1FAE5">7th (Lowest)</text>
            </svg>
          </div>
          <p>
            (<strong className="text-[#D59F0F]">Mnemonic:</strong> <strong>I-I-C-E-B-S</strong> <MathTex tex="\rightarrow" /> <strong>I</strong>ntravascular, <strong>I</strong>ntercostal, <strong>C</strong>audal, <strong>E</strong>pidural, <strong>B</strong>rachial plexus, <strong>S</strong>ubcutaneous).
          </p>
        </div>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          A. Clinical Presentation (Dose-Dependent and Biphasic)
        </h5>
        <div className="space-y-2">
          <p className="font-semibold">Plasma Concentration Profile:</p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#FFFFFF] p-4 sm:p-6 flex justify-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_7ca223f5.png`}
              alt="Graph showing dose-dependent local anaesthetic plasma concentration (micrograms/mL) against progressive adverse effects from tongue numbness and lightheadedness to seizures, coma, respiratory arrest, and cardiac arrest"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain"
            />
          </div>
        </div>

        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>Central Nervous System Toxicity (Biphasic):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li><strong>Excitatory Phase:</strong> Local anaesthetics rapidly cross the blood-brain barrier. At early toxic levels, they <strong>selectively block inhibitory interneurons in the cerebral cortex</strong>, leaving excitatory pathways unopposed. Manifests as <strong>perioral tingling, numbness of tongue, metallic taste, tinnitus, light-headedness, visual disturbances, tremors</strong>, progressing to <strong>tonic-clonic convulsions</strong>.</li>
              <li><strong>Depressive Phase:</strong> As plasma concentrations rise further, both inhibitory and facilitatory neurons are depressed, causing <strong>loss of consciousness, coma, respiratory depression, and apnoea</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>Cardiovascular System Toxicity (Triphasic):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li><strong>Initial Phase:</strong> Sympathetic excitation (tachycardia and hypertension).</li>
              <li><strong>Intermediate Phase:</strong> Direct myocardial depression, reduced cardiac output, and peripheral vasodilation resulting in hypotension.</li>
              <li><strong>Terminal Phase:</strong> Conduction abnormalities: <strong>prolonged PR interval, widening of the QRS complex, heart block, re-entrant ventricular tachycardias (VT), ventricular fibrillation (VF), and asystole</strong>.</li>
            </ul>
          </li>
        </ol>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          B. The CC/CNS Ratio
        </h5>
        <ul className="list-disc pl-5 space-y-3">
          <li>
            <strong>Definition:</strong> The <strong>Cardiovascular Collapse to Central Nervous System (CC/CNS) toxicity ratio</strong> is the ratio of the dose or plasma concentration required to cause cardiovascular collapse compared to that required to provoke tonic-clonic convulsions.
            <div className="my-2 overflow-x-auto">
              <MathTex display tex="\text{CC/CNS Ratio} = \frac{\text{Dose required for Cardiovascular Collapse}}{\text{Dose required to produce Seizures}}" />
            </div>
          </li>
          <li>
            <strong>Clinical Significance:</strong> It represents the <strong>safety margin</strong> or &ldquo;warning window&rdquo; available to the clinician.
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <strong>Lidocaine (CC/CNS ratio <MathTex tex="\approx 7.1" />):</strong> A wide margin of safety. Seizures occur at <MathTex tex="10\text{–}15,\mu\text{g/mL}" />, whereas lethal cardiovascular collapse occurs only at levels <MathTex tex=">25,\mu\text{g/mL}" />. Premonitory CNS symptoms allow prompt clinical intervention before cardiovascular catastrophe strikes.
              </li>
              <li>
                <strong>Bupivacaine (CC/CNS ratio <MathTex tex="\approx 2.0\text{ to }2.7" />):</strong> A narrow, dangerous margin of safety. Cardiovascular arrest can develop rapidly following the onset of seizures, or even present simultaneously without prior CNS warning signs.
              </li>
              <li>
                <strong>Ropivacaine (CC/CNS ratio <MathTex tex="\approx 5.0" />):</strong> Intermediate safety profile; far less cardiotoxic than bupivacaine.
              </li>
            </ul>
            <div className="mt-4 rounded-xl border border-[#D59F0F]/30 bg-[#FFFFFF] p-4 sm:p-6 flex justify-center">
              <img
                loading="lazy"
                decoding="async"
                src={`${import.meta.env.BASE_URL}assets/aistudio/image_029e3871.png`}
                alt="Bar chart comparing convulsive dose versus cardiovascular collapse dose in mg/kg for Lidocaine, Etidocaine, and Bupivacaine"
                referrerPolicy="no-referrer"
                className="w-full max-w-lg h-auto object-contain"
              />
            </div>
          </li>
          <li>
            <strong>Why is Bupivacaine so Lethally Cardiotoxic? (&ldquo;Fast-in, Slow-out&rdquo; Kinetics):</strong>
            <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
              <li>
                <strong>Kinetics of Channel Dissociation:</strong> Both lidocaine and bupivacaine block cardiac <MathTex tex="\text{Na}^+" /> channels during systole. However, lidocaine dissociates rapidly during diastole (&ldquo;fast-in, fast-out&rdquo;), whereas bupivacaine <strong>dissociates 10 times more slowly (&ldquo;fast-in, slow-out&rdquo;)</strong>. Blockade accumulates rapidly during normal heart rates, slowing Phase 0 depolarisation, prolonging conduction, and precipitating re-entrant ventricular dysrhythmias.
              </li>
              <li>
                <strong>Off-target Channel Blockade:</strong> Bupivacaine blocks cardiac <strong><MathTex tex="L\text{-type } \text{Ca}^{2+}" /> channels</strong> and voltage-gated <strong><MathTex tex="\text{K}^+" /> channels</strong>, exacerbating direct electromechanical dissociation.
              </li>
              <li>
                <strong>Metabolic Poisoning:</strong> Bupivacaine accumulates in cardiac mitochondria, directly <strong>inhibiting carnitine-acyltransferase and interrupting mitochondrial fatty acid oxidation</strong>, depleting myocardial ATP reserves.
              </li>
            </ol>
          </li>
        </ul>

        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08]">
          <p>
            <strong className="text-[#D59F0F]">Factors Worsening Cardiotoxicity:</strong> <strong>Acidosis, hypercapnia, and hypoxaemia</strong> aggravate cardiotoxicity by causing <strong>ion-trapping</strong> of cationic drug inside cardiac myocytes, decreasing plasma protein binding (spiking free unbound drug), and hyperpolarizing/depolarizing thresholds to provoke arrhythmias.
          </p>
        </div>

        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          C. Treatment of LAST (AAGBI / ASRA Protocol Guidelines)
        </h5>
        <p>Management requires an immediate, disciplined emergency approach:</p>
        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>Immediate Measures:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li><strong>STOP the injection</strong> immediately.</li>
              <li><strong>Call for emergency help</strong> and retrieve the <strong>LAST Rescue Kit (20% Lipid Emulsion)</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>Airway and Breathing (ABC):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li>Administer <strong>100% Oxygen</strong>; secure airway early via endotracheal intubation if unconscious.</li>
              <li><strong>Prevent/correct acidosis and hypercapnia:</strong> Hyperventilate appropriately, as acidosis and hypercarbia exponentially increase the free fraction of local anaesthetic and worsen myocardial depression.</li>
            </ul>
          </li>
          <li>
            <strong>Seizure Management:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li>First-line: <strong>Benzodiazepines</strong> (Midazolam 1–2 mg IV).</li>
              <li><strong>Crucial Exam Warning:</strong> Propofol is NOT a substitute for lipid emulsion. While it possesses anticonvulsant properties, large doses exacerbate cardiovascular collapse. If seizures are refractory, administer a neuromuscular blocker (e.g., Suxamethonium) to abolish muscular contractions and arrest metabolic acidosis.</li>
            </ul>
          </li>
          <li>
            <strong>Advanced Life Support (ALS) Modifications:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1">
              <li>Initiate cardiopulmonary resuscitation (CPR). Resuscitation may require prolonged effort (&gt;1 hour).</li>
              <li>
                <strong>Reduce Adrenaline (Epinephrine) doses:</strong> Administer low boluses (<MathTex tex="10\text{ to }100,\mu\text{g}" /> in adults; <MathTex tex="1,\mu\text{g/kg}" />). High doses impair lipid emulsion efficacy and exacerbate arrhythmias.
              </li>
              <li><strong>Avoid Vasopressin.</strong></li>
              <li><strong>Avoid Calcium Channel Blockers and <MathTex tex="\beta" />-blockers.</strong></li>
              <li>For ventricular arrhythmias, <strong>Amiodarone</strong> is preferred; avoid class Ib agents (Lidocaine).</li>
            </ul>
          </li>
          <li>
            <strong>Targeted Antidote: Intravenous Lipid Emulsion (ILE / Intralipid 20%):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-2">
              <li>
                <strong>Dosing Protocol:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li><strong>Initial IV Bolus:</strong> <MathTex tex="1.5\text{ mL/kg}" /> of 20% Lipid Emulsion over 1 minute (~100 mL for a 70 kg adult).</li>
                  <li><strong>Continuous IV Infusion:</strong> <MathTex tex="0.25\text{ mL/kg/min}" /> (or <MathTex tex="15\text{ mL/kg/hr}" />; ~1000 mL/hr).</li>
                  <li>If hemodynamic stability is not achieved after 5 minutes: Re-bolus up to twice more (maximum 3 boluses) and double the infusion rate to <strong><MathTex tex="0.5\text{ mL/kg/min}" /></strong> (<MathTex tex="30\text{ mL/kg/hr}" />).</li>
                  <li>Maximum recommended initial dose: <strong><MathTex tex="10\text{ to }12\text{ mL/kg}" /> over the first 30 minutes</strong>.</li>
                </ul>
              </li>
              <li>
                <strong>Proposed Mechanisms of Action:</strong>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li><strong>Lipid Sink Theory:</strong> Creates an expanded intravascular lipid phase (&ldquo;sink&rdquo;) that partitions and sequesters lipophilic local anaesthetics away from high-affinity target tissue receptors in the myocardium and brain.</li>
                  <li><strong>Metabolic Effect:</strong> Overcomes bupivacaine&apos;s inhibition of carnitine-acyltransferase, providing a rich fatty acid substrate for direct myocardial energy generation.</li>
                  <li><strong>Direct Inotropic / Channel Effect:</strong> Increases intracellular calcium in cardiac myocytes and promotes channel recovery.</li>
                </ol>
              </li>
              <li><strong>Monitoring:</strong> Check serum amylase/lipase for 48 hours post-resuscitation to monitor for <strong>acute pancreatitis</strong>.</li>
            </ul>
          </li>
          <li>
            <strong>Cardiopulmonary Bypass (CPB / ECMO):</strong> Contact perfusionists early if refractory to medical management.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="la-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Master Comparison Table of Local Anaesthetics (PK/PD)
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm whitespace-nowrap">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]"><MathTex tex="\text{p}K_a" /></th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">% Unionised at pH 7.4</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Protein Binding (%)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Relative Lipid Solubility</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Relative Potency</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Onset of Action</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Duration of Action</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Max Safe Dose (mg/kg) [Plain / +Adrenaline]</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Toxic Plasma Level (<MathTex tex="\mu\text{g/mL}" />)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">CC/CNS Ratio</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 font-mono tabular-nums">
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Procaine</td>
                <td className="p-3 font-sans">Ester</td>
                <td className="p-3">8.9</td>
                <td className="p-3">~3%</td>
                <td className="p-3">6%</td>
                <td className="p-3">0.6</td>
                <td className="p-3 font-sans">1 (Reference)</td>
                <td className="p-3 font-sans">Slow</td>
                <td className="p-3 font-sans">Short (30–60 min)</td>
                <td className="p-3">12 mg/kg</td>
                <td className="p-3">&gt;10</td>
                <td className="p-3 font-sans">High</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">2-Chloroprocaine</td>
                <td className="p-3 font-sans">Ester</td>
                <td className="p-3">8.7–8.9</td>
                <td className="p-3">~5%</td>
                <td className="p-3 font-sans">Minimal</td>
                <td className="p-3">35</td>
                <td className="p-3">4</td>
                <td className="p-3 font-sans">Very Rapid</td>
                <td className="p-3 font-sans">Ultra-short (30–45 min)</td>
                <td className="p-3">11 mg/kg (800 mg)</td>
                <td className="p-3">&gt;15</td>
                <td className="p-3 font-sans">High</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Tetracaine (Amethocaine)</td>
                <td className="p-3 font-sans">Ester</td>
                <td className="p-3">8.5</td>
                <td className="p-3">7%</td>
                <td className="p-3">76%</td>
                <td className="p-3">80</td>
                <td className="p-3">16</td>
                <td className="p-3 font-sans">Slow</td>
                <td className="p-3 font-sans">Long (120–240 min)</td>
                <td className="p-3">1.5 mg/kg (100 mg)</td>
                <td className="p-3">&gt;2.5</td>
                <td className="p-3 font-sans">Low</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Cocaine</td>
                <td className="p-3 font-sans">Ester</td>
                <td className="p-3">8.6</td>
                <td className="p-3">5%</td>
                <td className="p-3">95%</td>
                <td className="p-3">100</td>
                <td className="p-3 font-sans">Moderate</td>
                <td className="p-3 font-sans">Fast</td>
                <td className="p-3 font-sans">Short (30–60 min)</td>
                <td className="p-3">1.5–3 mg/kg (max 100–150 mg)</td>
                <td className="p-3">0.5–1.0</td>
                <td className="p-3 font-sans">N/A (Vasospastic)</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Lidocaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">7.9</td>
                <td className="p-3">25%</td>
                <td className="p-3">65–70%</td>
                <td className="p-3">150 (Heptane: 2.9)</td>
                <td className="p-3">1–2</td>
                <td className="p-3 font-sans">Rapid (1–3 min)</td>
                <td className="p-3 font-sans">Intermediate (60–120 min)</td>
                <td className="p-3">3 mg/kg / 7 mg/kg</td>
                <td className="p-3">&gt;5.0</td>
                <td className="p-3">7.1</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Prilocaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">7.7–7.9</td>
                <td className="p-3">33%</td>
                <td className="p-3">55%</td>
                <td className="p-3">50 (Heptane: 0.9)</td>
                <td className="p-3">1–2</td>
                <td className="p-3 font-sans">Rapid</td>
                <td className="p-3 font-sans">Intermediate (60–120 min)</td>
                <td className="p-3">6 mg/kg / 8–9 mg/kg (+Felypressin)</td>
                <td className="p-3">&gt;5.0</td>
                <td className="p-3 font-sans">High</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Mepivacaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">7.6</td>
                <td className="p-3">39%</td>
                <td className="p-3">77%</td>
                <td className="p-3">100</td>
                <td className="p-3">1–2</td>
                <td className="p-3 font-sans">Rapid</td>
                <td className="p-3 font-sans">Intermediate (90–180 min)</td>
                <td className="p-3">4 mg/kg / 7 mg/kg</td>
                <td className="p-3">&gt;5.0</td>
                <td className="p-3 font-sans">High</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Bupivacaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">8.1</td>
                <td className="p-3">15–17%</td>
                <td className="p-3">95%</td>
                <td className="p-3">1000 (Heptane: 27.5)</td>
                <td className="p-3">4–8</td>
                <td className="p-3 font-sans">Moderate/Slow</td>
                <td className="p-3 font-sans">Long (240–480 min)</td>
                <td className="p-3">2 mg/kg (max 175–200 mg)</td>
                <td className="p-3">&gt;1.5–2.0</td>
                <td className="p-3">~2.0</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Levobupivacaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">8.1</td>
                <td className="p-3">15–17%</td>
                <td className="p-3">&gt;97%</td>
                <td className="p-3 font-sans">High</td>
                <td className="p-3">4–8</td>
                <td className="p-3 font-sans">Moderate/Slow</td>
                <td className="p-3 font-sans">Long (240–480 min)</td>
                <td className="p-3">2 mg/kg (max 150 mg)</td>
                <td className="p-3">&gt;2.5</td>
                <td className="p-3">~3.5–4.0</td>
              </tr>
              <tr>
                <td className="p-3 font-sans font-semibold text-[#231F20] dark:text-[#FFFFFF]">Ropivacaine</td>
                <td className="p-3 font-sans">Amide</td>
                <td className="p-3">8.1</td>
                <td className="p-3">15–17%</td>
                <td className="p-3">94%</td>
                <td className="p-3">300</td>
                <td className="p-3">4–8</td>
                <td className="p-3 font-sans">Moderate/Slow</td>
                <td className="p-3 font-sans">Long (240–480 min)</td>
                <td className="p-3">3 mg/kg (max 200–250 mg)</td>
                <td className="p-3">&gt;4.0</td>
                <td className="p-3">~5.0</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="la-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Master Exam Pitfalls &amp; Tips
        </h4>
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-6 sm:p-8 space-y-5">
          <ol className="list-decimal pl-5 space-y-5">
            <li>
              <strong>The Fetal Ion-Trapping Phenomenon:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li><strong>Exam question:</strong> &ldquo;Why do acidotic fetuses suffer higher local anaesthetic toxicity during labour epidural analgesia?&rdquo;</li>
                <li>
                  <strong>Answer:</strong> The uncharged base fraction crosses the placenta freely. When the fetus is acidemic (<MathTex tex="\text{pH } < 7.20" />), the transplacental environment drives protonation into the charged cationic form (<MathTex tex="\text{BH}^+" />). The charged cation cannot traverse back across the placental barrier to the maternal circulation, becoming physically &ldquo;trapped&rdquo; within the fetus.
                </li>
              </ul>
            </li>
            <li>
              <strong>The Prilocaine Methemoglobinaemia Mechanism:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li><strong>Exam question:</strong> &ldquo;How does prilocaine cause cyanosis unresponsive to oxygen, and what is its treatment?&rdquo;</li>
                <li>
                  <strong>Answer:</strong> Prilocaine is metabolised in the liver, lungs, and kidneys to <strong>ortho-toluidine (<MathTex tex="o" />-toluidine)</strong>. <MathTex tex="O" />-toluidine oxidises the iron in haemoglobin from the <strong>ferrous state (<MathTex tex="\text{Fe}^{2+}" />) to the ferric state (<MathTex tex="\text{Fe}^{3+}" />)</strong>, forming <strong>methemoglobin</strong>. Methemoglobin cannot bind oxygen and shifts the oxyhaemoglobin curve to the left, impairing tissue oxygen delivery. Usually seen at doses <MathTex tex=">600\text{ mg}" />.
                </li>
                <li>
                  <strong>Antidote:</strong> <strong>Methylene blue <MathTex tex="1\text{ to }2\text{ mg/kg}" /> IV over 5 minutes</strong> (acts as an artificial electron acceptor reducing <MathTex tex="\text{Fe}^{3+}" /> back to <MathTex tex="\text{Fe}^{2+}" />). Contraindicated in G6PD deficiency.
                </li>
              </ul>
            </li>
            <li>
              <strong>Drawing the Quantal Dose-Response / Therapeutic Index Curve:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Examiner reports repeatedly flag candidates who incorrectly label the y-axis as &ldquo;percentage of response&rdquo; instead of <strong>&ldquo;percentage of population&rdquo;</strong>. Remember that Therapeutic Index (<MathTex tex="TI = LD_{50}/ED_{50}" />) is derived strictly from quantal, population-based curves.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <LocalAnaestheticsPyqSection />
    </div>
  );
}
