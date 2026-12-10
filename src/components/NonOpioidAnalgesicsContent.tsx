import React from 'react';
import { MathTex } from './MathTex';
import { NonOpioidOtherAgentsSection } from './NonOpioidOtherAgentsSection';
import { NonOpioidAnalgesicsPyqSection } from './NonOpioidAnalgesicsPyqSection';
import arachidonicAcidCascadeImg from '../assets/images/arachidonic_acid_cascade_1795947860810.jpg';

export function NonOpioidAnalgesicsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 10
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Non-Opioid Analgesics
        </h3>
      </header>

      {/* SECTION: NSAIDs */}
      <section id="noa-sec-nsaids" className="scroll-mt-6 space-y-10">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. NSAIDs
        </h4>

        {/* PART 1: INTRODUCTION */}
        <div className="space-y-8">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Introduction
          </h5>

          {/* 1A */}
          <div id="noa-sec-1a" className="scroll-mt-6 space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Group and Systematic Classification
            </h6>
          <p>
            Non-Steroidal Anti-Inflammatory Drugs (NSAIDs) are a chemically and pharmacologically diverse class of non-opioid compounds that exert{' '}
            <strong>analgesic, antipyretic, and anti-inflammatory actions</strong> primarily through the inhibition of{' '}
            <strong>cyclooxygenase (prostaglandin endoperoxide synthase)</strong>.
          </p>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 860 390"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Systematic classification of NSAIDs by chemical family (Salicylates, Acetic Acid, Propionic Acid, Oxicams, Fenamates, Pyrazolones, Coxibs) and by COX selectivity (Non-selective, Preferential COX-2, Specific COX-2)"
            >
              <defs>
                <marker id="nsaid-cls-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="nsaid-cls-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
                </marker>
              </defs>

              <rect x="200" y="14" width="460" height="36" rx="8" fill="#1E3A8A" />
              <text x="430" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                SYSTEMATIC CLASSIFICATION OF NSAIDs
              </text>

              <line x1="430" y1="50" x2="430" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="220" y1="70" x2="640" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="220" y1="70" x2="220" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#nsaid-cls-blue)" />
              <line x1="640" y1="70" x2="640" y2="90" stroke="#0284C7" strokeWidth="2" markerEnd="url(#nsaid-cls-cyan)" />

              {/* Left: Chemical Family */}
              <rect x="24" y="96" width="392" height="278" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
              <rect x="24" y="96" width="392" height="34" rx="8" fill="#1D4ED8" />
              <text x="220" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BY CHEMICAL FAMILY</text>
              <text x="40" y="152" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Salicylates: <tspan fontWeight="400" fill="#1E293B">Aspirin (acetylsalicylic acid)</tspan></text>
              <text x="40" y="176" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Acetic Acid Derivatives:</text>
              <text x="52" y="194" fontSize="10.5" fill="#1E293B">- Phenylacetic: Diclofenac</text>
              <text x="52" y="210" fontSize="10.5" fill="#1E293B">- Pyrrole/Carboacetic: Ketorolac, Indomethacin, Etodolac</text>
              <text x="40" y="234" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Propionic Acids (Profens): <tspan fontWeight="400" fill="#1E293B">Ibuprofen, Naproxen, Ketoprofen</tspan></text>
              <text x="40" y="258" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Enolic Acids (Oxicams):</text>
              <text x="52" y="276" fontSize="10.5" fill="#1E293B">Piroxicam, Tenoxicam (ultra-long-acting), Meloxicam</text>
              <text x="40" y="300" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Anthranilic Acids (Fenamates): <tspan fontWeight="400" fill="#1E293B">Mefenamic acid</tspan></text>
              <text x="40" y="324" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Pyrazolones: <tspan fontWeight="400" fill="#1E293B">Phenylbutazone</tspan></text>
              <text x="40" y="348" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Coxibs: <tspan fontWeight="400" fill="#1E293B">Celecoxib, Parecoxib, Etoricoxib</tspan></text>

              {/* Right: COX Selectivity */}
              <rect x="444" y="96" width="392" height="278" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
              <rect x="444" y="96" width="392" height="34" rx="8" fill="#0284C7" />
              <text x="640" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BY COX SELECTIVITY</text>
              <text x="460" y="156" fontSize="11" fontWeight="700" fill="#0369A1">&bull; Non-Selective (Traditional) COX Inhibitors:</text>
              <text x="472" y="176" fontSize="10.5" fill="#1E293B">- Ketorolac (most COX-1 selective)</text>
              <text x="472" y="194" fontSize="10.5" fill="#1E293B">- Aspirin, Indomethacin, Naproxen, Ibuprofen, Diclofenac</text>

              <text x="460" y="228" fontSize="11" fontWeight="700" fill="#B45309">&bull; Preferential COX-2 Inhibitors:</text>
              <text x="472" y="248" fontSize="10.5" fill="#1E293B">- Meloxicam (3- to 50-fold COX-2 selective)</text>

              <text x="460" y="282" fontSize="11" fontWeight="700" fill="#047857">&bull; Specific / Highly Selective COX-2 (Coxibs):</text>
              <text x="472" y="302" fontSize="10.5" fill="#1E293B">- Celecoxib (COX-1:COX-2 = 1:30)</text>
              <text x="472" y="320" fontSize="10.5" fill="#1E293B">- Parecoxib (prodrug; COX-1:COX-2 = 1:61)</text>
              <text x="472" y="338" fontSize="10.5" fill="#1E293B">- Etoricoxib (methylsulfone)</text>
            </svg>
          </div>

          <ol className="list-decimal pl-5 space-y-3">
            <li>
              <strong>Structural / Chemical Families:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Salicylates:</strong> <strong>Aspirin</strong> (acetylsalicylic acid; an acetate ester of salicylic acid).
                </li>
                <li>
                  <strong>Acetic Acid Derivatives:</strong> Divided into <strong>phenylacetic acids</strong> (diclofenac) and{' '}
                  <strong>pyrrole-acetic / carboacetic acids</strong> (ketorolac, indomethacin, etodolac).
                </li>
                <li>
                  <strong>Propionic Acid Derivatives (Profens):</strong> <strong>Ibuprofen</strong>, <strong>naproxen</strong>,{' '}
                  <strong>ketoprofen</strong>.
                </li>
                <li>
                  <strong>Enolic Acid Derivatives (Oxicams):</strong> <strong>Piroxicam</strong>, <strong>tenoxicam</strong>, and{' '}
                  <strong>meloxicam</strong>.
                </li>
                <li>
                  <strong>Anthranilic Acids (Fenamates):</strong> <strong>Mefenamic acid</strong>.
                </li>
                <li>
                  <strong>Pyrazolones:</strong> <strong>Phenylbutazone</strong>.
                </li>
                <li>
                  <strong>Pyrazoles / Coxibs:</strong> <strong>Celecoxib</strong>, <strong>parecoxib</strong>,{' '}
                  <strong>etoricoxib</strong> (a methylsulfone).
                </li>
              </ul>
            </li>
          </ol>

          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Cyclooxygenase Isoform Selectivity:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Traditional / Non-Selective COX Inhibitors:</strong> Inhibit both COX-1 and COX-2. Within this group,{' '}
                  <strong>ketorolac exhibits the highest selectivity for COX-1</strong>, followed by flurbiprofen, ketoprofen, indomethacin, aspirin, naproxen, and ibuprofen. Diclofenac exhibits balanced inhibition with a slight preferential bias toward COX-2.
                </li>
                <li>
                  <strong>Preferential COX-2 Inhibitors:</strong> Display a 5- to 50-fold higher inhibitory potency for COX-2 over COX-1 (e.g.,{' '}
                  <strong>meloxicam, etodolac</strong>).
                </li>
                <li>
                  <strong>Specific / Highly Selective COX-2 Inhibitors (Coxibs):</strong> Display &gt;50-fold selectivity for COX-2 over COX-1 (
                  <strong>celecoxib, parecoxib, etoricoxib</strong>).
                </li>
              </ul>
            </li>
            <li>
              <strong>The Molecular Structural Basis of Selectivity (The Hydrophobic Pocket):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>COX-1 (Constitutive):</strong> Encoded on chromosome 9; expressed in platelets, gastric mucosa, and renal vascular beds to maintain homeostatic prostaglandin synthesis.
                </li>
                <li>
                  <strong>COX-2 (Inducible &amp; Constitutive):</strong> Encoded on chromosome 1; induced in inflammatory states by cytokines, but also constitutively expressed in vascular endothelium, renal macula densa/medulla, and the central nervous system.
                </li>
                <li>
                  <strong>The Active Site Distinction:</strong> The primary amino acid sequence differs crucially at{' '}
                  <strong>residue 523</strong>: COX-1 possesses an isoleucine, whereas COX-2 possesses a valine. The smaller valine side chain creates an accessible{' '}
                  <strong>hydrophobic side pocket</strong> within the catalytic channel. Bulky side-chain moieties (such as the sulfonamide phenyl ring of celecoxib) fit into this side pocket, allowing selective blockade of COX-2 without obstructing the narrower channel of COX-1.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 1B */}
        <div id="noa-sec-1b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            B. Commercial Preparations
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Ibuprofen:</strong> Oral immediate-release tablets/capsules (200, 400, 600, 800 mg), oral suspensions (100 mg/5 mL), effervescent granules, and topical gels.
            </li>
            <li>
              <strong>Diclofenac:</strong> Sodium or potassium salts; enteric-coated delayed-release tablets (25, 50 mg), sustained-release tablets (75, 100 mg), rectal suppositories (12.5, 25, 50, 100 mg), topical formulations, and parenteral solution for injection (25 mg/mL; 75 mg/3 mL ampoules).
            </li>
            <li>
              <strong>Ketorolac:</strong> Trometamol salt; parenteral solution for IV/IM injection (10 mg/mL, 30 mg/mL) and oral tablets (10 mg).
            </li>
            <li>
              <strong>Aspirin:</strong> Enteric-coated, plain, or dispersible tablets (75, 100, 300, 600 mg) and rectal suppositories.
            </li>
            <li>
              <strong>Celecoxib:</strong> Oral hard gelatin capsules (100, 200 mg) containing a <strong>sulfonamide side-chain moiety</strong>.
            </li>
            <li>
              <strong>Parecoxib:</strong> Lyophilized powder in glass vials containing <strong>20 mg or 40 mg parecoxib sodium</strong>, reconstituted with 0.9% normal saline for parenteral administration.
            </li>
          </ul>
        </div>

        {/* 1C */}
        <div id="noa-sec-1c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            C. Clinical Usage and Dosing
          </h6>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Ibuprofen:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Adult Dosing:</strong> <strong>400 to 800 mg orally 8-hourly</strong> (typical daily analgesic dose 1200 mg/day; maximum ceiling dose{' '}
                  <strong>2400 mg/day</strong>).
                </li>
                <li>
                  <strong>Paediatric Dosing:</strong> <strong>10 mg/kg orally 8-hourly</strong> (maximum 30–40 mg/kg/day).
                </li>
                <li>
                  <strong>Indications:</strong> Mild-to-moderate inflammatory and postoperative pain; medical closure of patent ductus arteriosus in premature neonates.
                </li>
              </ul>
            </li>
            <li>
              <strong>Diclofenac:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Adult Dosing:</strong> <strong>50 mg orally or rectally 8-hourly, or 75 mg slow deep IM injection</strong> (maximum{' '}
                  <strong>150 mg/day</strong>).
                </li>
                <li>
                  <strong>Paediatric Dosing:</strong> <strong>1 mg/kg orally or rectally 8-hourly</strong>.
                </li>
                <li>
                  <strong>Indications:</strong> Acute postoperative pain, renal colic, and musculoskeletal trauma.{' '}
                  <strong>
                    Parenteral administration warning: IM injection can cause sterile abscesses and tissue necrosis; rapid IV administration carries thrombophlebitis risks.
                  </strong>
                </li>
              </ul>
            </li>
            <li>
              <strong>Ketorolac:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Adult Dosing:</strong> <strong>15 to 30 mg IV or IM every 6 hours</strong> (titrated down to 15 mg every 6 hours in patients &gt;65 years, weight &lt;50 kg, or with mild renal impairment; maximum daily dose{' '}
                  <strong>40 mg orally or 120 mg parenterally</strong>).
                </li>
                <li>
                  <strong>Strict Clinical Restriction:</strong> <strong>Therapy must never exceed 5 consecutive days</strong> due to high risks of peptic ulcer perforation, severe GI bleeding, and acute renal failure.
                </li>
              </ul>
            </li>
            <li>
              <strong>Celecoxib:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Adult Dosing:</strong> <strong>100 to 200 mg orally once or twice daily</strong> (maximum <strong>400 mg/day</strong>).
                </li>
                <li>
                  <strong>Indications:</strong> Osteoarthritis, rheumatoid arthritis, and perioperative opioid-sparing analgesia.
                </li>
              </ul>
            </li>
            <li>
              <strong>Parecoxib:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Adult Dosing:</strong> <strong>20 to 40 mg IV or IM 12-hourly</strong> (maximum <strong>80 mg/day</strong>).
                </li>
                <li>
                  <strong>Indications:</strong> Short-term management of acute postoperative pain where enteral intake is impossible.
                </li>
              </ul>
            </li>
            <li>
              <strong>Aspirin (Acetylsalicylic Acid):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Antiplatelet Prophylaxis (Secondary Prevention of CVA/MI):</strong>{' '}
                  <strong>75 to 100 mg orally once daily</strong> (irreversibly acetylates platelet COX-1).
                </li>
                <li>
                  <strong>Acute Coronary Syndrome Loading:</strong> <strong>300 mg orally chewed as a single dose</strong>.
                </li>
                <li>
                  <strong>Analgesia / Antipyresis:</strong> <strong>300 to 900 mg orally every 4 to 6 hours</strong> (maximum <strong>4 g/day</strong>).
                </li>
                <li>
                  <strong>Absolute Paediatric Contraindication:</strong> <strong>Contraindicated in children &lt;12–16 years</strong> due to the risk of{' '}
                  <strong>Reye&rsquo;s syndrome</strong> (acute mitochondrial hepatopathy, microvesicular fatty liver, and cerebral edema with high mortality).
                </li>
              </ul>
            </li>
          </ul>
        </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

        {/* PART 2: PHARMACOKINETICS */}
        <div className="space-y-8">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Pharmacokinetics
          </h5>

        {/* PK Summary Table */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-36">Phase</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Distinctive Pharmacokinetic Features Across the NSAID Class</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Absorption</strong>
                </td>
                <td className="p-3.5">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Weak organic acids (pKa 3.0–5.0); unionized in gastric acid, but predominantly absorbed across the large surface area of the upper small intestine.</li>
                    <li>High oral bioavailability (ibuprofen ~80%, diclofenac ~60%, celecoxib &gt;90%).</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Distribution</strong>
                </td>
                <td className="p-3.5">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      <strong>Extensive plasma protein binding (&gt;90% to 99.5%)</strong>, almost exclusively to Site I and Site II on human serum albumin.
                    </li>
                    <li>
                      <strong>Low volume of distribution (Vd = 0.1 to 0.3 L/kg)</strong> approximating extracellular fluid volume.{' '}
                      <em>Exception:</em> Celecoxib (lipophilic, Vd ~5.7 L/kg). Rapid penetration into inflamed synovial fluid.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Metabolism</strong>
                </td>
                <td className="p-3.5">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>
                      Extensive hepatic biotransformation via <strong>CYP2C9, CYP2C8, and CYP3A4</strong> followed by glucuronide and sulfate conjugation.
                    </li>
                    <li>
                      <em>Chiral Inversion:</em> Inactive (R)-enantiomer of ibuprofen inverts in vivo to active (S)-dexibuprofen.
                    </li>
                    <li>
                      <em>Prodrug Activations:</em> Parecoxib cleaved to valdecoxib by hepatic esterases; aspirin de-acetylated to salicylic acid.
                    </li>
                    <li>
                      <em>Non-linear kinetics:</em> Salicylate displays Michaelis-Menten capacity-limited metabolism, shifting from 1st-order to zero-order elimination at high doses.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Elimination</strong>
                </td>
                <td className="p-3.5">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Inactive polar conjugates cleared primarily by glomerular filtration and tubular secretion in urine (60–90%); biliary excretion contributes (e.g., diclofenac ~35%) with enterohepatic recirculation.</li>
                    <li>
                      <em>Elimination Half-Lives:</em> Ultra-short (aspirin 15–20 min); short (diclofenac 1–2 h, ibuprofen 2 h, ketorolac 3–6 h); intermediate (celecoxib 8–12 h, naproxen 12–17 h); long (meloxicam 20 h, tenoxicam 72 h).
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 2A */}
        <div className="space-y-3">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">A. Absorption</h6>
          <p>
            All traditional NSAIDs are <strong>weak organic acids</strong> with low dissociation constants (<MathTex tex="\text{p}K_a" /> ranging between 3.0 and 5.0; e.g., aspirin{' '}
            <MathTex tex="\text{p}K_a \approx 3.0" />, ibuprofen <MathTex tex="\text{p}K_a \approx 4.9" />). In the acidic milieu of the stomach (pH 1.5–2.5), they exist largely in their non-ionized, lipid-diffusible state. While limited passive transmucosal diffusion occurs in the stomach,{' '}
            <strong>the vast majority of systemic absorption occurs in the duodenum and jejunum</strong> due to the enormous surface area provided by intestinal microvilli. Oral bioavailability is consistently high:{' '}
            <strong>ibuprofen ~80%, diclofenac ~60% (due to first-pass hepatic extraction), naproxen ~100%, and celecoxib &gt;90%</strong>.
          </p>
        </div>

        {/* 2B */}
        <div className="space-y-3 pt-2">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">B. Distribution</h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Plasma Protein Binding:</strong> Traditional NSAIDs display{' '}
              <strong>intense binding to plasma proteins (&gt;90% to 99.5%)</strong>, binding almost exclusively to albumin (at Sudlow Site I and Site II).
            </li>
            <li>
              <strong>
                Volume of Distribution (<MathTex tex="V_d" />):
              </strong>{' '}
              Because of near-total sequestration within the intravascular albumin compartment, the steady-state volume of distribution for most traditional acidic NSAIDs is{' '}
              <strong>very low, typically 0.1 to 0.2 L/kg</strong> (e.g., ibuprofen 0.14 L/kg, diclofenac 0.12–0.17 L/kg, naproxen 0.16 L/kg), approximating extracellular water.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <strong>The Coxib Exception:</strong> Celecoxib is non-polar and lipophilic, exhibiting an extensive tissue distribution with a{' '}
                  <MathTex tex="V_d" /> of <strong>~5.7 L/kg</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Tissue and Synovial Penetration:</strong> NSAIDs cross endothelial barriers and accumulate in high concentrations in inflamed synovial joints, where local albumin exudation and lower pH trap the drug, extending therapeutic efficacy beyond the duration predicted by plasma half-lives. NSAIDs freely cross the placenta.
            </li>
          </ul>
        </div>

        {/* 2C */}
        <div className="space-y-3 pt-2">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">C. Metabolism (Biotransformation)</h6>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Hepatic Pathways:</strong> Extensively biotransformed in the liver via Phase I cytochrome P450 oxidation (predominantly{' '}
              <strong>CYP2C9</strong>, with contributions from CYP2C8 and CYP3A4), followed by Phase II glucuronidation and sulfation.
            </li>
            <li>
              <strong>Chiral Inversion of Ibuprofen:</strong> Ibuprofen is administered as a racemic mixture of{' '}
              <MathTex tex="(R)\text{-}" /> and <MathTex tex="(S)\text{-enantiomers}" />. The{' '}
              <MathTex tex="(R)\text{-enantiomer}" /> is pharmacologically inactive at COX enzymes but undergoes{' '}
              <strong>
                in vivo unidirectional chiral inversion in the gut wall and liver to the active <MathTex tex="(S)\text{-enantiomer}" /> (dexibuprofen)
              </strong>
              , mediated by an acyl-CoA synthetase/racemase enzyme.
            </li>
            <li>
              <strong>The Prodrug Mechanisms (Aspirin vs. Parecoxib):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Aspirin (Acetylsalicylic Acid):</strong> Formulated as a prodrug to{' '}
                  <strong>reduce direct contact gastric mucosal toxicity</strong>. It is cleaved by non-specific plasma and erythrocyte esterases (
                  <MathTex tex="t_{1/2} = 15\text{ to }20\text{ min}" />) to liberate <strong>salicylic acid (active)</strong>. Salicylate is conjugated hepatically to salicyluric acid (~75%) and phenolic/acyl glucuronides.
                </li>
                <li>
                  <strong>Parecoxib:</strong> Valdecoxib has poor aqueous solubility, precluding parenteral preparation. Parecoxib was developed as a{' '}
                  <strong>water-soluble, inactive sulfonamide prodrug</strong>, enabling IV/IM administration; it is rapidly converted by hepatic carboxylesterases (
                  <MathTex tex="t_{1/2} \approx 20\text{ min}" />) into active <strong>valdecoxib</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Saturable / Capacity-Limited Elimination Kinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>At low doses, salicylate follows linear first-order elimination (half-life 2 to 3 hours).</li>
                <li>
                  At higher doses (&gt;1 g), hepatic glycine conjugation (salicyluric acid pathway) and phenolic glucuronidation{' '}
                  <strong>become saturated</strong>. Elimination transitions to <strong>Michaelis-Menten zero-order saturation kinetics</strong>, extending the elimination half-life to{' '}
                  <strong>15 to 30 hours in overdose</strong>, risking severe cumulative toxicity.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2D */}
        <div className="space-y-3 pt-2">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">D. Elimination</h6>
          <p>
            Polar, water-soluble inactive metabolites are cleared primarily by{' '}
            <strong>glomerular filtration and active organic anion tubular secretion in the kidneys (60% to 90%)</strong>. A significant fraction of certain agents is excreted in the bile (e.g.,{' '}
            <strong>diclofenac ~35% excreted in bile</strong>; sulindac, indomethacin, and piroxicam undergo extensive{' '}
            <strong>enterohepatic recirculation</strong>, prolonging their systemic duration of action).
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Elimination Half-Lives Across the Class:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Ultra-short:</strong> Aspirin parent drug (15 to 20 minutes).
                </li>
                <li>
                  <strong>Short (1 to 6 hours):</strong> Diclofenac (1 to 2 hours), Ibuprofen (2 hours), Ketorolac (3 to 6 hours).
                </li>
                <li>
                  <strong>Intermediate (8 to 17 hours):</strong> Celecoxib (8 to 12 hours), Naproxen (12 to 17 hours).
                </li>
                <li>
                  <strong>Long (&gt;20 hours):</strong> Meloxicam (20 hours), Tenoxicam (72 hours, permitting once-daily administration).
                </li>
              </ul>
            </li>
          </ul>
        </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

        {/* PART 3: PHARMACODYNAMICS */}
        <div className="space-y-8">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Pharmacodynamics
          </h5>

          {/* 3A */}
          <div id="noa-sec-3a" className="scroll-mt-6 space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. The Cyclooxygenase Cascade and Prostanoid Biology
            </h6>
          <p>
            NSAIDs act by inhibiting cyclooxygenase (prostaglandin <MathTex tex="\text{G/H}" /> synthase), blocking the conversion of membrane-derived{' '}
            <strong>
              arachidonic acid to unstable cyclic endoperoxides (<MathTex tex="\text{PGG}_2" /> and <MathTex tex="\text{PGH}_2" />)
            </strong>
            . <MathTex tex="\text{PGH}_2" /> serves as the obligate substrate for downstream terminal synthases that produce specific prostanoids:
          </p>

          {/* Arachidonic Acid Cascade Diagram */}
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={arachidonicAcidCascadeImg}
              alt="The Arachidonic Acid Cascade showing Phospholipase A2 inhibition by steroids, Cyclooxygenase COX-1 and COX-2 pathways inhibited by NSAIDs, and the 5-Lipoxygenase leukotriene pathway"
              referrerPolicy="no-referrer"
              className="w-full max-w-2xl h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center">
              The Arachidonic Acid Cascade: sites of corticosteroid and NSAID inhibition, prostanoid synthesis, and leukotriene shunting.
            </figcaption>
          </figure>

          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>
                Thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />):
              </strong>{' '}
              Synthesized by <strong>platelet COX-1</strong>; binds <MathTex tex="\text{TP}" /> receptors on vascular smooth muscle and platelets, stimulating{' '}
              <strong>platelet aggregation, shape change, degranulation, and arterial vasoconstriction</strong>.
            </li>
            <li>
              <strong>
                Prostacyclin (<MathTex tex="\text{PGI}_2" />):
              </strong>{' '}
              Synthesized by <strong>endothelial COX-2</strong>; binds <MathTex tex="\text{IP}" /> receptors, causing{' '}
              <strong>potent systemic vasodilation and preventing platelet aggregation</strong>.
            </li>
            <li>
              <strong>
                Prostaglandin <MathTex tex="\text{E}_2" /> (<MathTex tex="\text{PGE}_2" />):
              </strong>{' '}
              Synthesized constitutively in the gastric mucosa and renal vasculature, and induced at sites of tissue injury; binds{' '}
              <MathTex tex="\text{EP}_{1\text{–}4}" /> receptors to promote cytoprotection, preserve renal blood flow, and lower nociceptor thresholds.
            </li>
          </ol>
        </div>

        {/* 3B */}
        <div id="noa-sec-3b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            B. Intended Pharmacodynamic Effects
          </h6>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Analgesia:</strong> Prostaglandins do not activate nociceptors directly. Instead, locally generated{' '}
              <strong>
                <MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" /> sensitize primary peripheral nociceptive afferents (A<MathTex tex="\delta" /> and C fibers)
              </strong>{' '}
              to chemical mediators (bradykinin, substance P, histamine) by increasing intracellular cAMP and phosphorylating voltage-gated tetrodotoxin-resistant sodium channels. NSAIDs ablate this peripheral sensitization. Additionally, central inhibition of spinal COX-2 blocks prostaglandin-mediated suppression of inhibitory glycinergic neurotransmission in the dorsal horn.
            </li>
            <li>
              <strong>Antipyresis:</strong> During systemic inflammation, circulating pyrogens (IL-1, IL-6, TNF-<MathTex tex="\alpha" />) stimulate microvascular endothelial cells in the{' '}
              <strong>preoptic anterior hypothalamus</strong> to express COX-2, synthesizing <MathTex tex="\text{PGE}_2" />.{' '}
              <MathTex tex="\text{PGE}_2" /> acts on <MathTex tex="\text{EP}_3" /> receptors to elevate the hypothalamic thermoregulatory set point. NSAIDs cross into the brainstem and abolish hypothalamic <MathTex tex="\text{PGE}_2" /> synthesis, prompting peripheral vasodilation and diaphoresis that dissipate heat.
            </li>
            <li>
              <strong>Anti-Inflammatory Action:</strong> Decreases local arteriolar vasodilation, suppresses microvascular endothelial permeability, and limits leukocyte recruitment and tissue edema.
            </li>
            <li>
              <strong>Opioid-Sparing Effect:</strong> When incorporated into perioperative multimodal analgesia regimens, NSAIDs reduce postoperative opioid requirements by{' '}
              <strong>20% to 35%</strong>, significantly reducing opioid-induced hypoventilation, sedation, and PONV.
            </li>
          </ul>
        </div>

        {/* 3C */}
        <div id="noa-sec-3c" className="scroll-mt-6 space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            C. Side Effects &amp; Systemic Pathophysiology
          </h6>

          <ol className="list-decimal pl-5 space-y-5">
            <li>
              <strong>Gastrointestinal Complications:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Spectrum:</strong> Dyspepsia, superficial erosions, peptic ulceration, perforation, and fatal GI hemorrhage.
                </li>
                <li>
                  <strong>Pathophysiology (The Dual-Insult Mechanism):</strong>
                  <ol className="list-decimal pl-5 mt-1 space-y-1.5">
                    <li>
                      <strong>Topical Insult:</strong> Weakly acidic NSAIDs become non-ionized in gastric acid, passively diffuse across mucosal cell membranes into neutral intracellular cytoplasm, become ionized, and cannot escape (intracellular ion trapping), uncoupling oxidative phosphorylation and causing direct epithelial necrosis.
                    </li>
                    <li>
                      <strong>Systemic Prostaglandin Depletion:</strong> Inhibition of mucosal COX-1 suppresses <MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" />. This impairs mucosal bicarbonate and glycoprotein mucus secretion, accelerates hydrochloric acid secretion, and ablates mucosal blood flow, leading to ischemic mucosal breakdown.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Relative GI Risk:</strong> Ketorolac / Piroxicam &gt; Indomethacin &gt; Diclofenac / Naproxen &gt; Ibuprofen (&lt;1200 mg/day) &gt; Coxibs.
                </li>
              </ul>
            </li>
            <li>
              <strong>Platelet Dysfunction and Bleeding:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Pathophysiology:</strong> Inhibition of platelet COX-1 blocks the synthesis of pro-aggregatory thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />), prolonging template bleeding time.
                </li>
                <li>
                  <strong>Aspirin vs. Reversible NSAIDs:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Aspirin covalently and irreversibly acetylates Serine-529</strong> in the platelet COX-1 channel. Because platelets are anucleate and lack ribosomal protein translation machinery, they cannot synthesize new COX-1; inhibition persists for the entire platelet lifespan (7 to 10 days).
                    </li>
                    <li>Traditional NSAIDs (ibuprofen, diclofenac) are competitive, reversible inhibitors; platelet aggregation normalizes once circulating drug concentrations fall.</li>
                  </ul>
                </li>
                <li>
                  <strong>The Coxib Sparing Effect:</strong> Platelets express only COX-1, with zero COX-2 expression; selective coxibs (celecoxib, parecoxib) have{' '}
                  <strong>zero effect on platelet aggregation or bleeding time</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Renal Impairment and Hemodynamic Collapse:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Pathophysiology:</strong> In healthy, normovolemic individuals, basal renal blood flow and GFR are largely independent of prostaglandins.
                </li>
                <li>
                  <strong>The Stressed / Hypovolemic State:</strong> During surgical hemorrhage, hypovolemia, sepsis, cardiac failure, or cirrhosis, systemic vasoconstrictor systems (sympathetic nerves, Angiotensin II, vasopressin) constrict renal arterioles to preserve systemic blood pressure.
                </li>
                <li>
                  <strong>The Compensatory Defense:</strong> The kidney synthesizes{' '}
                  <strong>
                    vasodilatory prostaglandins (<MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" />) locally, acting primarily on the afferent arteriole
                  </strong>{' '}
                  to counterbalance vasoconstriction, maintain renal perfusion, and preserve intraglomerular filtration pressure.
                </li>
                <li>
                  <strong>The NSAID Insult:</strong> NSAIDs block this compensatory afferent arteriolar vasodilation, triggering{' '}
                  <strong>severe afferent arteriolar vasoconstriction, a sharp drop in GFR, prerenal azotemia, and acute medullary papillary necrosis</strong>. Additionally, inhibition of tubular <MathTex tex="\text{PGE}_2" /> drives sodium and water retention, causing peripheral edema and worsening congestive heart failure.
                </li>
              </ul>
            </li>
            <li>
              <strong>Cardiovascular Atherothrombotic Risks:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Pathophysiology (The Prostacyclin / Thromboxane Imbalance):</strong> Endothelial COX-2 produces antiaggregatory, vasodilatory prostacyclin (<MathTex tex="\text{PGI}_2" />), whereas platelet COX-1 produces proaggregatory, vasoconstrictive thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />).
                </li>
                <li>
                  <strong>The Prothrombotic Shift:</strong> Selective COX-2 inhibitors suppress endothelial <MathTex tex="\text{PGI}_2" /> synthesis without suppressing platelet COX-1 <MathTex tex="\text{TXA}_2" />. This creates an unopposed prothrombotic state, increasing the risk of myocardial infarction, atherothrombosis, and ischemic stroke.
                </li>
                <li>
                  <strong>Market Withdrawals:</strong> <strong>Rofecoxib was withdrawn globally in September 2004</strong> after clinical trials confirmed excess cardiovascular events, and{' '}
                  <strong>valdecoxib was withdrawn in 2005</strong>. Non-selective agents like <strong>high-dose diclofenac</strong> share a cardiovascular risk profile similar to selective coxibs.
                </li>
              </ul>
            </li>
            <li>
              <strong>Aspirin-Exacerbated Respiratory Disease (AERD) / Analgesic Asthma:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Incidence:</strong> Occurs in <strong>10% to 20% of adult asthmatics</strong>, classical in Samter&rsquo;s Triad (asthma, nasal polyposis, and aspirin sensitivity).
                </li>
                <li>
                  <strong>Pathophysiology (The Arachidonic Acid Shunt):</strong> Blocking the cyclooxygenase pathway prevents arachidonic acid conversion to cyclic endoperoxides. The excess substrate is{' '}
                  <strong>shunted down the 5-lipoxygenase (5-LOX) pathway</strong>, creating a massive increase in cysteinyl leukotrienes (
                  <MathTex tex="\text{LTC}_4, \text{LTD}_4, \text{LTE}_4" />). These leukotrienes act on <MathTex tex="\text{CysLT}_1" /> receptors to trigger intense bronchial smooth muscle spasm, airway edema, and rhinorrhea.
                </li>
              </ul>
            </li>
            <li>
              <strong>Obstetric and Fetal Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  Prostaglandins (<MathTex tex="\text{PGE}_2, \text{PGI}_2" />) maintain patency of the <strong>ductus arteriosus</strong> in utero. Maternal NSAID administration during the third trimester causes{' '}
                  <strong>premature closure of the ductus arteriosus, pulmonary hypertension, and fetal renal dysfunction (oligohydramnios)</strong>. Furthermore, NSAIDs exert tocolytic actions by suppressing myometrial <MathTex tex="\text{PGF}_{2\alpha}" /> synthesis, potentially prolonging labor.
                </li>
              </ul>
            </li>
          </ol>

          {/* PAINS Mnemonic Box */}
          <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-5 sm:p-6 space-y-2.5">
            <p className="font-semibold text-[#D59F0F]">
              Systemic Side Effects of NSAIDs: &ldquo;P-A-I-N-S&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>P</strong> – <strong>Peptic ulceration &amp; GI bleeding</strong> (COX-1 inhibition blocks mucosal <MathTex tex="\text{PGE}_2" />).
              </li>
              <li>
                <strong>A</strong> – <strong>Asthmatic bronchospasm / AERD</strong> (5-LOX shunt producing excess cysteinyl leukotrienes).
              </li>
              <li>
                <strong>I</strong> – <strong>Ischemic atherothrombosis &amp; MI</strong> (COX-2 suppression of endothelial <MathTex tex="\text{PGI}_2" />).
              </li>
              <li>
                <strong>N</strong> – <strong>Nephrotoxicity / AKI</strong> (afferent arteriolar vasoconstriction dropping GFR).
              </li>
              <li>
                <strong>S</strong> – <strong>Sodium &amp; water retention</strong> (fluid overload and blunting of antihypertensive therapy).
              </li>
            </ul>
          </div>
        </div>

        {/* 3D */}
        <div id="noa-sec-3d" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            D. Important Drug Interactions
          </h6>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>The &ldquo;Triple Whammy&rdquo; Acute Renal Failure:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Triad Combination:</strong> NSAID + ACE-Inhibitor (or ARB) + Diuretic.
                </li>
                <li>
                  <strong>Mechanism:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>Diuretics induce systemic hypovolemia, activating compensatory renin-angiotensin-aldosterone signaling.</li>
                    <li>
                      <strong>NSAIDs block vasodilatory prostaglandins, constricting the afferent arteriole</strong> (reducing glomerular inflow pressure).
                    </li>
                    <li>
                      <strong>ACE-inhibitors block Angiotensin II-mediated efferent arteriolar constriction, dilating the efferent arteriole</strong> (collapsing glomerular outflow resistance).
                    </li>
                    <li>
                      <strong>Result:</strong> Glomerular filtration pressure collapses, precipitating acute anuric renal failure.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Plasma Protein Displacement of Warfarin:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  NSAIDs are <strong>&gt;90% to 99% bound to albumin</strong>. Co-administration with warfarin displaces warfarin from albumin-binding sites, increasing the pharmacologically active unbound free fraction.
                </li>
                <li>Combined with platelet COX-1 inhibition and gastric mucosal ulceration, this produces a marked, synergistic risk of major gastrointestinal hemorrhage.</li>
              </ul>
            </li>
            <li>
              <strong>Decreased Renal Clearance of Lithium and Digoxin:</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  NSAIDs suppress renal prostaglandins that maintain renal blood flow and tubular secretion,{' '}
                  <strong>decreasing the renal clearance of lithium (by 20% to 40%) and digoxin</strong>. This leads to toxic accumulation, precipitating neurotoxicity (ataxia, tremors, convulsions) and cardiac dysrhythmias.
                </li>
              </ul>
            </li>
            <li>
              <strong>Blunting of Antihypertensive Therapy:</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  By inhibiting renal vasodilatory prostaglandins and promoting sodium and water retention, NSAIDs{' '}
                  <strong>antagonize the blood-pressure-lowering effects of ACE-inhibitors, beta-blockers, loop diuretics, and thiazides</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Competitive Displacement of Anticonvulsants:</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  NSAIDs displace <strong>phenytoin and valproic acid</strong> from albumin binding sites, transiently elevating their free active concentrations and potentially increasing clinical toxicity.
                </li>
              </ul>
            </li>
          </ol>
        </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

        {/* PART 4: MASTER EXAM PITFALLS */}
        <div className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Master Exam Pitfalls &amp; Feedback
          </h5>
          <p className="font-semibold text-[#D59F0F]">
            Examiner Traps &amp; Common Failures
          </p>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing NSAIDs with Antiplatelets
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates frequently classify non-selective NSAIDs as antiplatelet agents.
            </li>
            <li>
              <strong>The Model Fact:</strong> <strong>Only aspirin is an antiplatelet agent</strong> because it irreversibly acetylates platelet COX-1 for the platelet&rsquo;s lifespan. Reversible NSAIDs (ibuprofen, diclofenac) are analgesics with transient antiplatelet side effects. Selective coxibs have{' '}
              <strong>zero antiplatelet effect</strong> because platelets do not express COX-2.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Superficial Descriptions of Renal Hemodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates often write vague statements that NSAIDs &ldquo;cause renal damage&rdquo; without explaining intrarenal autoregulation, receiving low marks.
            </li>
            <li>
              <strong>The High-Scoring Standard:</strong> Emphasize that <strong>basal renal flow is prostaglandin-independent</strong>, but under physiological stress (hypovolemia, cardiac failure), renal blood flow depends on{' '}
              <strong>
                afferent arteriolar vasodilation mediated by <MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" />
              </strong>
              . Explain how NSAIDs abolish this defense, precipitating prerenal ischemia, a steep fall in GFR, and medullary necrosis.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Prodrug Rationale Confusion
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates failed to distinguish between the clinical rationales for administering aspirin and parecoxib as prodrugs.
            </li>
            <li>
              <strong>The Model Answer:</strong> Aspirin (acetylsalicylic acid) is formulated as a prodrug to{' '}
              <strong>reduce direct contact gastric mucosal irritation</strong> before being cleaved to salicylic acid. Parecoxib was developed because its active moiety, valdecoxib, is insoluble in water and cannot be given intravenously; parecoxib is an{' '}
              <strong>aqueous-soluble inactive prodrug that enables parenteral IV/IM administration</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Drawing Pathways Without Functional Explanation
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Candidates draw the arachidonic acid cascade without explaining tissue sites of production or clinical pathophysiological links.
            </li>
            <li>
              <strong>The Remedy:</strong> Always pair pathways with clinical outcomes:{' '}
              <strong>
                Platelet COX-1 <MathTex tex="\rightarrow" /> <MathTex tex="\text{TXA}_2" />
              </strong>{' '}
              (thrombosis/bleeding);{' '}
              <strong>
                Endothelial COX-2 <MathTex tex="\rightarrow" /> <MathTex tex="\text{PGI}_2" />
              </strong>{' '}
              (vasodilation/atherothrombosis);{' '}
              <strong>
                Gastric COX-1 <MathTex tex="\rightarrow" /> <MathTex tex="\text{PGE}_2" />
              </strong>{' '}
              (mucosal barrier/ulceration);{' '}
              <strong>
                5-LOX shunt <MathTex tex="\rightarrow" /> Leukotrienes
              </strong>{' '}
              (AERD bronchospasm).
            </li>
          </ul>
        </div>
        </div>
      </section>

      <NonOpioidOtherAgentsSection />

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <NonOpioidAnalgesicsPyqSection />
    </div>
  );
}
