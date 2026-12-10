import React from 'react';
import { MathTex } from './MathTex';
import { OpioidsKeyDrugsSection } from './OpioidsKeyDrugsSection';
import { OpioidsPyqSection } from './OpioidsPyqSection';

export function OpioidsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 09
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Opioids
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="op-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Opioids
        </h4>
        <ul className="list-disc pl-5 space-y-3">
          <li>
            <strong>Opium:</strong> The dried milky exudate obtained from the unripened seed capsules of the opium poppy,{' '}
            <em>Papaver somniferum</em>, containing at least 20 distinct alkaloids.
          </li>
          <li>
            <strong>Opiates:</strong> Naturally occurring alkaloid derivatives extracted directly from opium that possess morphine-like analgesic activity (principally{' '}
            <strong>morphine, codeine, and thebaine</strong>).
          </li>
          <li>
            <strong>Opioids:</strong> A broad, inclusive pharmacological designation encompassing all substances—natural (opiates), semisynthetic, synthetic, and endogenous peptides—that exhibit specific binding affinity for stereospecific{' '}
            <strong>opioid receptors</strong> (producing agonist, partial agonist, or antagonist actions).
          </li>
          <li>
            <strong>Narcotic:</strong> An obsolete legal and historical term derived from the Greek{' '}
            <em>narkotikos</em> (&ldquo;benumbing&rdquo; or &ldquo;stupor&rdquo;); rigorously discouraged in scientific pharmacology because it conflates analgesic mechanisms with illicit regulatory classifications.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="op-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Opioids
        </h4>
        <p>
          Opioids are systematically classified via three distinct frameworks:{' '}
          <strong>by Origin</strong>, <strong>by Chemical Structure</strong>, and{' '}
          <strong>by Pharmacodynamic Action / Intrinsic Activity</strong>.
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 425"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Opioid classification across three frameworks: By Origin (endogenous peptides, opiates, semisynthetic, synthetic), By Chemical Structure (phenanthrenes, phenylpiperidines, diphenylheptylamines, cyclohexanols, benzomorphans), and By Receptor Action (full agonists, partial agonists, mixed agonist-antagonists, pure antagonists)"
          >
            <defs>
              <marker id="op-cls-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
            </defs>

            <rect x="240" y="14" width="400" height="36" rx="8" fill="#1E3A8A" />
            <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              OPIOID CLASSIFICATION
            </text>

            <line x1="440" y1="50" x2="440" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="70" x2="726" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="70" x2="154" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-cls-blue)" />
            <line x1="440" y1="70" x2="440" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-cls-blue)" />
            <line x1="726" y1="70" x2="726" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-cls-blue)" />

            {/* Column 1: By Origin */}
            <rect x="20" y="96" width="268" height="312" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="20" y="96" width="268" height="34" rx="8" fill="#1D4ED8" />
            <text x="154" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BY ORIGIN</text>
            <text x="34" y="150" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Endogenous Peptides:</text>
            <text x="46" y="168" fontSize="10.5" fill="#1E293B">- Endorphins (&mu;), Enkephalins (&delta;)</text>
            <text x="46" y="184" fontSize="10.5" fill="#1E293B">- Dynorphins (&kappa;), Nociceptin/OFQ (NOP)</text>
            <text x="34" y="212" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Naturally Occurring (Opiates):</text>
            <text x="46" y="230" fontSize="10.5" fill="#1E293B">- Morphine, Codeine</text>
            <text x="34" y="258" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Semisynthetic:</text>
            <text x="46" y="276" fontSize="10.5" fill="#1E293B">- Diamorphine, Buprenorphine</text>
            <text x="46" y="292" fontSize="10.5" fill="#1E293B">- Oxycodone, Hydromorphone</text>
            <text x="34" y="320" fontSize="10.8" fontWeight="700" fill="#1E3A8A">&bull; Synthetic:</text>
            <text x="46" y="338" fontSize="10.5" fill="#1E293B">- Fentanyl series, Pethidine</text>
            <text x="46" y="354" fontSize="10.5" fill="#1E293B">- Methadone, Tramadol</text>

            {/* Column 2: By Chemical Structure */}
            <rect x="306" y="96" width="268" height="312" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="306" y="96" width="268" height="34" rx="8" fill="#0284C7" />
            <text x="440" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BY CHEMICAL STRUCTURE</text>
            <text x="320" y="150" fontSize="10.8" fontWeight="700" fill="#0369A1">&bull; Phenanthrenes:</text>
            <text x="332" y="168" fontSize="10.5" fill="#1E293B">- Morphine, Codeine, Thebaine</text>
            <text x="332" y="184" fontSize="10.5" fill="#1E293B">- Diamorphine, Hydromorphone</text>
            <text x="332" y="200" fontSize="10.5" fill="#1E293B">- Oxycodone, Buprenorphine</text>
            <text x="320" y="226" fontSize="10.8" fontWeight="700" fill="#0369A1">&bull; Phenylpiperidines:</text>
            <text x="332" y="244" fontSize="10.5" fill="#1E293B">- Pethidine (Meperidine)</text>
            <text x="332" y="260" fontSize="10.5" fill="#1E293B">- Fentanyl, Sufentanil, Alfentanil,</text>
            <text x="338" y="276" fontSize="10.5" fill="#1E293B">Remifentanil</text>
            <text x="320" y="302" fontSize="10.8" fontWeight="700" fill="#0369A1">&bull; Diphenylheptylamines:</text>
            <text x="332" y="320" fontSize="10.5" fill="#1E293B">- Methadone, Dextropropoxyphene</text>
            <text x="320" y="346" fontSize="10.8" fontWeight="700" fill="#0369A1">&bull; Cyclohexanols: <tspan fontWeight="400" fill="#1E293B">Tramadol</tspan></text>
            <text x="320" y="372" fontSize="10.8" fontWeight="700" fill="#0369A1">&bull; Benzomorphans: <tspan fontWeight="400" fill="#1E293B">Pentazocine</tspan></text>

            {/* Column 3: By Receptor Action */}
            <rect x="592" y="96" width="268" height="312" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="592" y="96" width="268" height="34" rx="8" fill="#059669" />
            <text x="726" y="118" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BY RECEPTOR ACTION</text>
            <text x="606" y="150" fontSize="10.8" fontWeight="700" fill="#047857">&bull; Pure Full Agonists:</text>
            <text x="618" y="168" fontSize="10.5" fill="#1E293B">- Morphine, Fentanyl, Sufentanil,</text>
            <text x="624" y="184" fontSize="10.5" fill="#1E293B">Alfentanil, Remifentanil, Pethidine,</text>
            <text x="624" y="200" fontSize="10.5" fill="#1E293B">Methadone, Oxycodone</text>
            <text x="606" y="228" fontSize="10.8" fontWeight="700" fill="#047857">&bull; Partial Agonists:</text>
            <text x="618" y="246" fontSize="10.5" fill="#1E293B">- Buprenorphine (MOP)</text>
            <text x="606" y="274" fontSize="10.8" fontWeight="700" fill="#B45309">&bull; Mixed Agonist-Antagonists:</text>
            <text x="618" y="292" fontSize="10.5" fill="#1E293B">- Nalbuphine (&kappa; ag, &mu; antag)</text>
            <text x="618" y="308" fontSize="10.5" fill="#1E293B">- Pentazocine (&kappa; ag, &mu; antag)</text>
            <text x="606" y="336" fontSize="10.8" fontWeight="700" fill="#B91C1C">&bull; Pure Antagonists:</text>
            <text x="618" y="354" fontSize="10.5" fill="#1E293B">- Naloxone, Naltrexone,</text>
            <text x="624" y="370" fontSize="10.5" fill="#1E293B">Nalmefene, Methylnaltrexone</text>
          </svg>
        </div>

        {/* 2A */}
        <div id="op-sec-2a" className="scroll-mt-6 space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Classification by Origin
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Endogenous Opioid Peptides:</strong> Gene-encoded peptide neurotransmitters derived from distinct polypeptide precursors:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>
                    <MathTex tex="\beta" />-Endorphin
                  </strong>{' '}
                  (derived from Pro-opiomelanocortin, POMC; preferential affinity for{' '}
                  <strong>
                    <MathTex tex="\mu" />-MOP
                  </strong>{' '}
                  receptors).
                </li>
                <li>
                  <strong>Enkephalins</strong> (Met-enkephalin, Leu-enkephalin derived from Pro-enkephalin A; preferential affinity for{' '}
                  <strong>
                    <MathTex tex="\delta" />-DOP
                  </strong>{' '}
                  receptors).
                </li>
                <li>
                  <strong>Dynorphins</strong> (Dynorphin A and B derived from Pro-dynorphin; preferential affinity for{' '}
                  <strong>
                    <MathTex tex="\kappa" />-KOP
                  </strong>{' '}
                  receptors).
                </li>
                <li>
                  <strong>Nociceptin / Orphanin FQ (N/OFQ)</strong> (derived from Pre-pro-N/OFQ; endogenous ligand for the{' '}
                  <strong>NOP</strong> receptor).
                </li>
              </ul>
            </li>
            <li>
              <strong>Naturally Occurring Opium Alkaloids (Opiates):</strong> Extracted from{' '}
              <em>Papaver somniferum</em>:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Phenanthrenes:</strong> Morphine (~10% raw opium), Codeine (~0.5%), Thebaine (~0.2%).
                </li>
                <li>
                  <strong>Benzylisoquinolines:</strong> Papaverine (~1%), Noscapine (~6%)—these possess{' '}
                  <strong>no analgesic properties</strong>; papaverine functions as a non-specific phosphodiesterase inhibitor and vascular smooth muscle relaxant.
                </li>
              </ul>
            </li>
            <li>
              <strong>Semisynthetic Opioids:</strong> Synthesized via straightforward chemical modification of natural phenanthrenes:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>From Morphine:</strong> <strong>Diamorphine</strong> (diacetylmorphine / heroin),{' '}
                  <strong>Hydromorphone</strong>.
                </li>
                <li>
                  <strong>From Codeine:</strong> <strong>Dihydrocodeine</strong>, <strong>Hydrocodone</strong>.
                </li>
                <li>
                  <strong>From Thebaine:</strong> <strong>Buprenorphine</strong>, <strong>Oxycodone</strong>,{' '}
                  <strong>Oxymorphone</strong>, <strong>Etorphine</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Synthetic Opioids:</strong> Manufactured de novo without utilizing natural opium precursors:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Phenylpiperidines:</strong> Pethidine (meperidine), Fentanyl, Alfentanil, Sufentanil, Remifentanil.
                </li>
                <li>
                  <strong>Diphenylheptylamines (Phenylpropylamines):</strong> Methadone, Dextropropoxyphene.
                </li>
                <li>
                  <strong>Cyclohexanols:</strong> Tramadol, Tapentadol.
                </li>
                <li>
                  <strong>Benzomorphans:</strong> Pentazocine.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 2B */}
        <div id="op-sec-2b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Classification by Chemical Structure
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Chemical Class</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Core Molecular Architecture</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Drugs</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold">Phenanthrenes (Morphinans)</td>
                  <td className="p-3.5">
                    Rigid 5-ring system (Morphinan nucleus: 3 benzene/cyclohexane rings, 1 furan, 1 piperidine ring with N-methyl at C17)
                  </td>
                  <td className="p-3.5">
                    Morphine, Codeine, Diamorphine, Hydromorphone, Oxycodone, Buprenorphine, Nalbuphine, Naloxone, Naltrexone
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Phenylpiperidines (Anilidopiperidines)</td>
                  <td className="p-3.5">
                    Monocyclic piperidine ring with phenyl substitution at C4 (4-anilidopiperidines)
                  </td>
                  <td className="p-3.5">
                    Pethidine (ester group at C4), Fentanyl, Alfentanil, Sufentanil, Remifentanil
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Diphenylpropylamines (Diphenylheptylamines)</td>
                  <td className="p-3.5">
                    Acyclic aliphatic backbone attached to two phenyl rings (flexible conformation)
                  </td>
                  <td className="p-3.5">Methadone, Dextropropoxyphene</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Cyclohexanols</td>
                  <td className="p-3.5">
                    Alicyclic cyclohexanol core linked to a dimethylaminomethyl-methoxyphenyl group
                  </td>
                  <td className="p-3.5">
                    Tramadol (dual enantiomer with monoaminergic reuptake inhibition)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">Benzomorphans</td>
                  <td className="p-3.5">
                    Fused benzene and piperidine rings (lacks the furan ring of morphine)
                  </td>
                  <td className="p-3.5">Pentazocine</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 2C */}
        <div id="op-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Classification by Pharmacodynamic Action (Intrinsic Efficacy, <MathTex tex="\alpha" />)
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>
                Pure Full Agonists (Intrinsic Efficacy <MathTex tex="\alpha = 1.0" />):
              </strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Bind to opioid receptors and evoke the maximum tissue biological response (high intrinsic activity).
                </li>
                <li>
                  <strong>Examples:</strong> Morphine, Diamorphine, Fentanyl, Alfentanil, Remifentanil, Sufentanil, Pethidine, Methadone, Oxycodone.
                </li>
              </ul>
              <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                <img
                  loading="lazy"
                  decoding="async"
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Analgesics3_56b37b6e.png`}
                  alt="Fractional response versus effect-site opioid concentration log dose-response curves for sufentanil, remifentanil, fentanyl, alfentanil, morphine, and pethidine"
                  className="w-full max-w-xl h-auto object-contain"
                />
              </figure>
            </li>
            <li>
              <strong>
                Partial Agonists (Intrinsic Efficacy <MathTex tex="0 < \alpha < 1.0" />):
              </strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Possess high receptor affinity but submaximal intrinsic activity even at 100% receptor occupancy. When co-administered with a full agonist, they competitively displace the full agonist and shift the dose-response curve downward/rightward, acting functionally as{' '}
                  <strong>competitive antagonists</strong>.
                </li>
                <li>
                  <strong>Example:</strong> <strong>Buprenorphine</strong> (partial agonist at MOP; dissociates extremely slowly,{' '}
                  <MathTex tex="t_{1/2}^{\text{dissoc}} > 1\text{ hour}" />; antagonist at KOP and DOP).
                </li>
              </ul>
              <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                <img
                  loading="lazy"
                  decoding="async"
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Analgesics2_53806388.png`}
                  alt="Log dose-response curves comparing a full agonist, a partial agonist, and a full agonist in the presence of a partial agonist"
                  className="w-full max-w-xl h-auto object-contain"
                />
              </figure>
            </li>
            <li>
              <strong>Mixed Agonist-Antagonists:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Act as agonists at one opioid receptor subtype while acting as competitive antagonists or partial agonists at another.
                </li>
                <li>
                  <strong>Nalbuphine:</strong> Agonist at{' '}
                  <strong>
                    <MathTex tex="\kappa" />-KOP
                  </strong>{' '}
                  receptors (yielding spinal analgesia and sedation) combined with competitive antagonist activity at{' '}
                  <strong>
                    <MathTex tex="\mu" />-MOP
                  </strong>{' '}
                  receptors (reversing MOP-mediated respiratory depression and pruritus while preserving analgesia).
                </li>
                <li>
                  <strong>Pentazocine:</strong> Agonist at{' '}
                  <strong>
                    <MathTex tex="\kappa" />-KOP
                  </strong>{' '}
                  and{' '}
                  <strong>
                    <MathTex tex="\delta" />-DOP
                  </strong>
                  ; weak antagonist at{' '}
                  <strong>
                    <MathTex tex="\mu" />-MOP
                  </strong>
                  .
                </li>
              </ul>
            </li>
            <li>
              <strong>
                Pure Antagonists (Intrinsic Efficacy <MathTex tex="\alpha = 0" />):
              </strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Possess receptor affinity but zero intrinsic activity; competitively displace agonists from receptor binding pockets.
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Naloxone</strong> (short-acting non-selective antagonist),{' '}
                  <strong>Naltrexone</strong> (long-acting oral antagonist), <strong>Nalmefene</strong>,{' '}
                  <strong>Methylnaltrexone</strong> (quaternary amine; does not cross blood-brain barrier; reverses peripheral GI opioid effects).
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="op-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Structure-Activity Relationships (SAR) of Opioids
        </h4>
        <p>
          Examiners award high marks for detailing how specific functional group substitutions on the{' '}
          <strong>morphinan nucleus</strong> alter receptor affinity, lipid solubility, and metabolic profiles:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 330"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Morphinan pentacyclic phenanthrene core structure showing Rings A, B, C, furan oxygen bridge, and piperidine ring with key substitution hotspots at C3 phenolic OH, C6 alcoholic OH, and C17 tertiary amine N-CH3"
          >
            <rect x="170" y="14" width="480" height="34" rx="8" fill="#1E3A8A" />
            <text x="410" y="36" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              MORPHINAN CORE: PHENANTHRENE &amp; KEY SAR SITES
            </text>

            {/* Left Schematic Pentacyclic Morphinan Rings */}
            <g transform="translate(80, 74)">
              {/* Ring A (Aromatic Phenolic Hexagon) */}
              <polygon points="80,26 124,52 124,104 80,130 36,104 36,52" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
              <circle cx="80" cy="78" r="22" fill="none" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4 3" />
              <text x="80" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E3A8A">A</text>

              {/* Ring B (Cyclohexane) */}
              <polygon points="124,52 168,26 212,52 212,104 168,130 124,104" fill="#F0F9FF" stroke="#0284C7" strokeWidth="2.2" />
              <text x="168" y="83" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369A1">B</text>

              {/* Ring C (Cyclohexene) */}
              <polygon points="124,104 168,130 168,182 124,208 80,182 80,130" fill="#EFF6FF" stroke="#0284C7" strokeWidth="2.2" />
              <text x="124" y="161" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369A1">C</text>

              {/* Dihydrofuran Bridge (Oxygen D) */}
              <polygon points="36,104 80,130 80,182 46,162" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
              <text x="58" y="148" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#B45309">(O)</text>

              {/* Piperidine Ring (N-CH3 bridge / E-D ring) */}
              <polygon points="212,52 256,78 256,130 212,156 168,130 168,104" fill="#ECFDF5" stroke="#059669" strokeWidth="2.2" />
              <text x="216" y="114" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#047857">D / E</text>

              {/* C3 Substituent */}
              <line x1="80" y1="26" x2="80" y2="2" stroke="#1D4ED8" strokeWidth="2" />
              <rect x="26" y="-22" width="108" height="24" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="80" y="-6" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">HO&ndash; (C3)</text>

              {/* C6 Substituent */}
              <line x1="124" y1="208" x2="124" y2="226" stroke="#0284C7" strokeWidth="2" />
              <rect x="70" y="226" width="108" height="24" rx="5" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
              <text x="124" y="242" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#0369A1">&ndash;OH (C6)</text>

              {/* C17 N-CH3 Substituent */}
              <line x1="256" y1="104" x2="280" y2="104" stroke="#059669" strokeWidth="2" />
              <rect x="280" y="90" width="118" height="28" rx="5" fill="#D1FAE5" stroke="#059669" strokeWidth="1.5" />
              <text x="339" y="108" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#047857">N&ndash;CH3 (C17)</text>
            </g>

            {/* Right-hand SAR Callout Cards */}
            <g transform="translate(490, 68)">
              <rect x="0" y="0" width="306" height="72" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="14" y="22" fontSize="11.5" fontWeight="700" fill="#1E3A8A">C3 Phenolic &ndash;OH (Ring A)</text>
              <text x="14" y="40" fontSize="10.5" fill="#1E293B">Essential for high &mu;-affinity (H-bond).</text>
              <text x="14" y="56" fontSize="10.5" fill="#475569">Methyl &rarr; Codeine; Diacetyl &rarr; Diamorphine</text>

              <rect x="0" y="84" width="306" height="72" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
              <text x="14" y="106" fontSize="11.5" fontWeight="700" fill="#0369A1">C6 Alcoholic &ndash;OH (Ring C)</text>
              <text x="14" y="124" fontSize="10.5" fill="#1E293B">Glucuronidation &rarr; active M6G (13&ndash;20&times; potency).</text>
              <text x="14" y="140" fontSize="10.5" fill="#475569">6-Keto oxidation &rarr; Hydromorphone/Oxycodone</text>

              <rect x="0" y="168" width="306" height="76" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
              <text x="14" y="190" fontSize="11.5" fontWeight="700" fill="#047857">C17 Tertiary Amine (Piperidine Ring)</text>
              <text x="14" y="208" fontSize="10.5" fill="#1E293B">Cationic binding to receptor Asp147.</text>
              <text x="14" y="224" fontSize="10.5" fill="#475569">Bulky allyl / cyclopropylmethyl &rarr; Antagonists</text>
            </g>
          </svg>
        </div>

        <ol className="list-decimal pl-5 space-y-5">
          <li>
            <strong>The Phenolic Hydroxyl Group at Carbon-3 (C3):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                Essential for high <MathTex tex="\mu" />-receptor affinity and potency. The free phenolic{' '}
                <MathTex tex="-\text{OH}" /> forms a critical hydrogen bond with conserved histidine/aspartate residues in the MOP binding pocket.
              </li>
              <li>
                <strong>Masking C3:</strong> Methylation of the C3 hydroxyl yields{' '}
                <strong>codeine (3-methylmorphine)</strong>. This modification drops <MathTex tex="\mu" />-affinity to{' '}
                <strong>1/10th of morphine</strong> and renders codeine an analgesic prodrug dependent on hepatic{' '}
                <MathTex tex="O" />-demethylation. Conversely, masking C3 increases oral bioavailability (~60%) by escaping intestinal first-pass glucuronidation.
              </li>
              <li>
                <strong>Diacetylation:</strong> Acetylation at both C3 and C6 yields{' '}
                <strong>diamorphine (heroin)</strong>. The C3 acetyl ester eliminates direct receptor affinity entirely; however, it dramatically increases lipid solubility, enabling rapid crossing of the blood-brain barrier. In the CNS, esterases rapidly deacetylate it into active{' '}
                <strong>6-monoacetylmorphine (6-MAM)</strong> and <strong>morphine</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>The Alcoholic Hydroxyl Group at Carbon-6 (C6):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Non-essential for analgesic activity.</li>
              <li>
                <strong>Glucuronidation:</strong> Conjugation at C6 produces{' '}
                <strong>Morphine-6-Glucuronide (M6G)</strong>, which retains a highly active conformation with{' '}
                <strong>13 to 20 times greater analgesic potency than parent morphine</strong> in the CNS. In contrast, glucuronidation at C3 produces{' '}
                <strong>Morphine-3-Glucuronide (M3G)</strong>, which has <strong>zero analgesic activity</strong> and acts as an antagonist/neurotoxin causing hyperalgesia and myoclonus.
              </li>
              <li>
                <strong>Oxidation / 6-Keto Substitution:</strong> Replacing the C6 hydroxyl with a ketone group and saturating the C7-C8 double bond yields{' '}
                <strong>hydromorphone</strong> (5–8x morphine potency) and <strong>oxycodone</strong> (adds a C14 hydroxyl), markedly augmenting potency and oral bioavailability.
              </li>
            </ul>
          </li>
          <li>
            <strong>The Tertiary Amine Nitrogen at Carbon-17 (C17):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                Located on the piperidine D-ring; <strong>obligatory for receptor binding</strong>. At physiological pH (7.4), the basic amine (<MathTex tex="\text{p}K_a \approx 8.0" />) is heavily protonated (&gt;80%), forming a positively charged ammonium cation that binds the anionic aspartate residue (Asp147) within the transmembrane opioid receptor cavity.
              </li>
              <li>
                <strong>Agonist-to-Antagonist Molecular Switch:</strong> Replacing the small <MathTex tex="N" />-methyl group (<MathTex tex="-\text{CH}_3" />) with a larger alkyl/allyl side chain transforms an agonist into a competitive antagonist:
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    Substitution with an <strong>allyl group</strong> (<MathTex tex="-\text{CH}_2\text{CH}=\text{CH}_2" />) yields{' '}
                    <strong>Naloxone</strong> (from oxymorphone) or <strong>Nalorphine</strong> (from morphine).
                  </li>
                  <li>
                    Substitution with a <strong>cyclopropylmethyl group</strong> (
                    <MathTex tex="-\text{CH}_2\text{–c-C}_3\text{H}_5" />) yields <strong>Naltrexone</strong>,{' '}
                    <strong>Nalmefene</strong>, and <strong>Buprenorphine</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>Ring Simplification &amp; Creation of Synthetic Phenylpiperidines:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                Removal of rings B, C, and D (the furan and cyclohexenyl rings) retains only the phenolic ring A and the piperidine ring E, giving rise to the{' '}
                <strong>4-phenylpiperidine class (meperidine/pethidine)</strong>.
              </li>
              <li>
                Adding an anilido group and an extended phenylethyl side-chain on the piperidine nitrogen generates{' '}
                <strong>Fentanyl</strong>, conferring massive lipophilicity (600x morphine) and{' '}
                <strong>50 to 100 times greater potency</strong>.
              </li>
              <li>
                <strong>The Remifentanil Ester Modification:</strong> Incorporating a{' '}
                <strong>methyl ester linkage</strong> (carbomethoxy group) onto the piperidine ring creates{' '}
                <strong>Remifentanil</strong>. This ester bond is susceptible to rapid hydrolysis by ubiquitous, non-specific plasma and tissue esterases, yielding an inactive carboxylic acid metabolite (GI-90291, 1/4600th potency) and conferring an ultra-short, fixed{' '}
                <strong>context-sensitive half-time (CSHT) of 3 to 5 minutes</strong>, independent of infusion duration.
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="op-sec-4" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Mechanism of Action &amp; Receptor Pharmacology
        </h4>

        {/* 4A */}
        <div className="space-y-5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Opioid Receptors (IUPHAR Official Nomenclature)
          </h5>
          <p>
            Opioid receptors belong to the{' '}
            <strong>Class A Rhodopsin-like 7-Transmembrane G-Protein Coupled Receptor (GPCR)</strong> superfamily. The{' '}
            <strong>International Union of Basic and Clinical Pharmacology (IUPHAR)</strong> designated four validated opioid receptor types:
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">IUPHAR Class</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Classical Name</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Endogenous Ligand</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Physiological / Clinical Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>MOP</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      <MathTex tex="\mu" /> (Mu)
                    </strong>{' '}
                    (Morphine)
                  </td>
                  <td className="p-3.5">
                    <strong>
                      <MathTex tex="\beta" />-Endorphin
                    </strong>
                  </td>
                  <td className="p-3.5">
                    Supraspinal (<MathTex tex="\mu_1" />) &amp; spinal (<MathTex tex="\mu_2" />) analgesia, respiratory depression (<MathTex tex="\mu_2" />), euphoria, miosis, physical dependence, constipation, bradycardia
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>KOP</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      <MathTex tex="\kappa" /> (Kappa)
                    </strong>{' '}
                    (Ketocyclazocine)
                  </td>
                  <td className="p-3.5">
                    <strong>Dynorphins</strong> (Dynorphin A)
                  </td>
                  <td className="p-3.5">
                    Spinal analgesia, sedation, dysphoria, hallucinations, miosis, diuresis (inhibits ADH release);{' '}
                    <strong>minimal respiratory depression</strong>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>DOP</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      <MathTex tex="\delta" /> (Delta)
                    </strong>{' '}
                    (Vas Deferens)
                  </td>
                  <td className="p-3.5">
                    <strong>Enkephalins</strong> (Leu/Met-enkephalin)
                  </td>
                  <td className="p-3.5">
                    Spinal/supraspinal analgesia, respiratory depression, physical dependence, modulation of MOP activity
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>NOP</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>N/OFQ</strong> (Orphanin FQ)
                  </td>
                  <td className="p-3.5">
                    <strong>Nociceptin / Orphanin FQ</strong>
                  </td>
                  <td className="p-3.5">
                    Supraspinal hyperalgesia (low dose), spinal analgesia (high dose), tolerance modulation;{' '}
                    <strong>insusceptible to naloxone antagonism</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/10 text-[#231F20] dark:text-[#FFFFFF]">
            <p>
              <strong className="text-[#D59F0F]">
                Critical Exam Distinction (Examiners&apos; Report April 2019, Q5):
              </strong>
              <br />
              The{' '}
              <strong>
                Sigma (<MathTex tex="\sigma" />) receptor
              </strong>{' '}
              is <strong>NO LONGER classified as an opioid receptor</strong>. It does not exhibit stereospecificity for opioid ligands, is not blocked by naloxone, and is a non-GPCR chaperone protein located primarily on endoplasmic reticulum membranes.
            </p>
          </div>
        </div>

        {/* 4B */}
        <div className="space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Intracellular Molecular Signal Transduction
          </h5>
          <p>
            Opioids execute their biological actions through coupling to pertussis toxin-sensitive{' '}
            <strong>
              inhibitory G-proteins (<MathTex tex="\text{G}_i / \text{G}_o" />)
            </strong>
            . Upon agonist binding, GDP dissociates from the <MathTex tex="\text{G}\alpha_i" /> subunit and is replaced by GTP, causing the heterotrimer to dissociate into active{' '}
            <strong>
              <MathTex tex="\text{G}\alpha_i\text{-GTP}" />
            </strong>{' '}
            and{' '}
            <strong>
              <MathTex tex="\text{G}\beta\gamma" />
            </strong>{' '}
            subunits:
          </p>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 535"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Opioid agonist 7-TMD MOP GPCR intracellular signaling cascade splitting into G-alpha-i inhibition of adenylyl cyclase (falling cAMP/PKA) and G-beta-gamma presynaptic N-type Ca2+ closure plus postsynaptic GIRK K+ opening, arresting nociceptive transmission"
            >
              <defs>
                <marker id="op-sig-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
                <marker id="op-sig-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
                </marker>
                <marker id="op-sig-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
                </marker>
              </defs>

              <rect x="275" y="12" width="290" height="34" rx="8" fill="#1E3A8A" />
              <text x="420" y="34" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF">OPIOID AGONIST</text>
              <line x1="420" y1="46" x2="420" y2="62" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-sig-blue)" />

              <rect x="255" y="68" width="330" height="34" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
              <text x="420" y="90" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">7-TMD GPCR (MOP / KOP / DOP)</text>

              {/* Split Galpha_i vs Gbeta_gamma */}
              <line x1="420" y1="102" x2="420" y2="120" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="150" y1="120" x2="555" y2="120" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="150" y1="120" x2="150" y2="138" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-sig-blue)" />
              <line x1="555" y1="120" x2="555" y2="138" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              {/* Left Branch: Galpha_i */}
              <rect x="30" y="144" width="240" height="40" rx="7" fill="#1D4ED8" />
              <text x="150" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">G&alpha;i SUBUNIT DISSOCIATION</text>
              <line x1="150" y1="184" x2="150" y2="202" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-sig-blue)" />

              <rect x="30" y="208" width="240" height="44" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="150" y="227" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">Inhibition of Adenylyl Cyclase</text>
              <text x="150" y="244" textAnchor="middle" fontSize="10.5" fill="#475569">(&darr; ATP &rarr; cAMP conversion)</text>
              <line x1="150" y1="252" x2="150" y2="270" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#op-sig-blue)" />

              <rect x="30" y="276" width="240" height="44" rx="7" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="150" y="295" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">&darr; cAMP &amp; &darr; PKA Activation</text>
              <text x="150" y="312" textAnchor="middle" fontSize="10.5" fill="#475569">Altered phosphorylation &amp; transcription</text>

              {/* Right Branch: Gbeta_gamma */}
              <rect x="425" y="144" width="260" height="40" rx="7" fill="#0284C7" />
              <text x="555" y="169" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#FFFFFF">G&beta;&gamma; SUBUNIT TRANSLOCATION</text>

              <line x1="555" y1="184" x2="555" y2="200" stroke="#0284C7" strokeWidth="2" />
              <line x1="415" y1="200" x2="690" y2="200" stroke="#0284C7" strokeWidth="2" />
              <line x1="415" y1="200" x2="415" y2="216" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />
              <line x1="690" y1="200" x2="690" y2="216" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              {/* Presynaptic */}
              <rect x="295" y="222" width="240" height="48" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
              <text x="415" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Presynaptic Closure of</text>
              <text x="415" y="259" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">N-Type Ca2+ Channels</text>
              <line x1="415" y1="270" x2="415" y2="286" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="295" y="292" width="240" height="36" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
              <text x="415" y="314" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E293B">Blunted Ca2+ Influx</text>
              <line x1="415" y1="328" x2="415" y2="344" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="295" y="350" width="240" height="52" rx="7" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
              <text x="415" y="370" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#B45309">&darr; Exocytosis of Transmitters</text>
              <text x="415" y="388" textAnchor="middle" fontSize="10.5" fill="#475569">(Substance P, Glutamate)</text>
              <line x1="415" y1="402" x2="415" y2="418" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="295" y="424" width="240" height="34" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="415" y="445" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">PRESYNAPTIC BLOCKADE</text>

              {/* Postsynaptic */}
              <rect x="560" y="222" width="256" height="48" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
              <text x="688" y="242" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">Postsynaptic Opening of</text>
              <text x="688" y="259" textAnchor="middle" fontSize="11" fontWeight="700" fill="#0369A1">GIRK K+ Channels</text>
              <line x1="688" y1="270" x2="688" y2="286" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="560" y="292" width="256" height="36" rx="7" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.4" />
              <text x="688" y="314" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E293B">Rapid K+ Efflux</text>
              <line x1="688" y1="328" x2="688" y2="344" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="560" y="350" width="256" height="52" rx="7" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
              <text x="688" y="370" textAnchor="middle" fontSize="10.8" fontWeight="700" fill="#B45309">Membrane Hyperpolarization</text>
              <text x="688" y="388" textAnchor="middle" fontSize="10.5" fill="#475569">(RMP shifted &minus;70 &rarr; &minus;90 mV)</text>
              <line x1="688" y1="402" x2="688" y2="418" stroke="#0284C7" strokeWidth="2" markerEnd="url(#op-sig-cyan)" />

              <rect x="560" y="424" width="256" height="34" rx="7" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
              <text x="688" y="445" textAnchor="middle" fontSize="11" fontWeight="700" fill="#1E3A8A">POSTSYNAPTIC INEXCITABILITY</text>

              {/* Merge to Arrest of Nociception */}
              <line x1="415" y1="458" x2="415" y2="472" stroke="#059669" strokeWidth="2" />
              <line x1="688" y1="458" x2="688" y2="472" stroke="#059669" strokeWidth="2" />
              <line x1="415" y1="472" x2="688" y2="472" stroke="#059669" strokeWidth="2" />
              <line x1="552" y1="472" x2="552" y2="484" stroke="#059669" strokeWidth="2" markerEnd="url(#op-sig-green)" />

              <rect x="362" y="490" width="380" height="36" rx="8" fill="#059669" />
              <text x="552" y="513" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
                ARREST OF NOCICEPTIVE SIGNAL PROPAGATION
              </text>
            </svg>
          </div>

          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>
                Inhibition of Adenylyl Cyclase (<MathTex tex="\text{G}\alpha_i" /> mediated):
              </strong>
            </li>
            <li>
              Inactivates membrane-bound adenylyl cyclase, depleting intracellular{' '}
              <strong>cyclic adenosine monophosphate (cAMP)</strong>. This suppresses{' '}
              <strong>Protein Kinase A (PKA)</strong>, altering the phosphorylation status of downstream transcription factors and intracellular enzymes.
            </li>
            <li>
              <strong>
                Presynaptic Inhibition of Voltage-Gated Calcium Channels (<MathTex tex="\text{G}\beta\gamma" /> /{' '}
                <MathTex tex="\text{G}_o" /> mediated):
              </strong>
            </li>
            <li>
              Closes presynaptic{' '}
              <strong>
                voltage-sensitive N-type and P/Q-type <MathTex tex="\text{Ca}^{2+}" /> channels
              </strong>{' '}
              on primary afferent nociceptive terminals (dorsal horn substantia gelatinosa). Blunting calcium influx halts vesicular exocytosis, preventing the release of primary excitatory nociceptive transmitters (Substance P, Calcitonin Gene-Related Peptide [CGRP], and Glutamate).
            </li>
            <li>
              <strong>Postsynaptic Activation of Inwardly Rectifying Potassium Channels (GIRK):</strong>
            </li>
            <li>
              Stimulates opening of{' '}
              <strong>
                G-protein-coupled Inwardly Rectifying <MathTex tex="\text{K}^+" /> channels (GIRK)
              </strong>{' '}
              on postsynaptic neurons. This drives rapid <strong>potassium efflux</strong>, hyperpolarizing the neuronal membrane (resting membrane potential shifts from -70 mV to -90 mV), rendering postsynaptic spinothalamic neurons resistant to depolarizing action potentials.
            </li>
            <li>
              <strong>
                Biased Agonism &amp; <MathTex tex="\beta" />-Arrestin-2 Pathway:
              </strong>
            </li>
            <li>
              Agonist binding also recruits <strong>G-protein coupled receptor kinase (GRK)</strong>, which phosphorylates the receptor&apos;s intracellular C-terminus. This promotes the binding of{' '}
              <strong>
                <MathTex tex="\beta" />-arrestin-2
              </strong>
              , driving receptor internalization via clathrin-coated pits (desensitization/tolerance) and stimulating mitogen-activated protein kinase (MAPK) pathways.{' '}
              <MathTex tex="\beta" />-arrestin signaling has been implicated in driving respiratory depression and GI constipation, spurring modern development of &ldquo;G-protein biased&rdquo; ligands.
            </li>
          </ol>
        </div>

        {/* 4C */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Factors Modulating Opioid Activity
          </h5>
          <ul className="list-disc pl-5 space-y-3.5">
            <li>
              <strong>Physicochemical Properties (The Bowman Principle &amp; Onset Speed):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>
                    <MathTex tex="\text{p}K_a" /> and Fraction Unionized:
                  </strong>{' '}
                  At biological pH (7.4), opioids with a{' '}
                  <strong>
                    <MathTex tex="\text{p}K_a" /> closer to physiological pH
                  </strong>{' '}
                  possess a vastly superior uncharged, unionized fraction capable of crossing the lipid bilayer of the blood-brain barrier.
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>
                        Alfentanil (<MathTex tex="\text{p}K_a = 6.5" />):
                      </strong>{' '}
                      89% unionized at pH 7.4; achieves instantaneous brain effect-site equilibration (
                      <MathTex tex="t_{1/2}k_{e0} \approx 1.1\text{ to }1.4\text{ min}" />) despite only moderate lipid solubility.
                    </li>
                    <li>
                      <strong>
                        Fentanyl (<MathTex tex="\text{p}K_a = 8.4" />):
                      </strong>{' '}
                      Only <strong>8.5–9% unionized</strong> at pH 7.4; despite extreme lipophilicity (octanol:water partition coefficient 717–955), its onset is delayed relative to alfentanil (
                      <MathTex tex="t_{1/2}k_{e0} \approx 6.8\text{ min}" />).
                    </li>
                    <li>
                      <strong>
                        Morphine (<MathTex tex="\text{p}K_a = 8.0" />):
                      </strong>{' '}
                      Highly ionized (77%), poor lipid solubility (partition coefficient = 1); takes{' '}
                      <strong>15 to 30 minutes</strong> to equilibrate across the blood-brain barrier into CSF.
                    </li>
                  </ul>
                  <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                    <img
                      loading="lazy"
                      decoding="async"
                      src={`${import.meta.env.BASE_URL}assets/aistudio/Pharmacokinetics_110715_2a309f1d.png`}
                      alt="Graph comparing percentage ionisation across pH for alfentanil (pKa 6.5, 90% unionised at pH 7.4) and fentanyl (pKa 8.4, 10% unionised at pH 7.4)"
                      className="w-full max-w-xl h-auto object-contain"
                    />
                  </figure>
                </li>
              </ul>
            </li>
            <li>
              <strong>Context-Sensitive Half-Time (CSHT):</strong>
              <p className="mt-1">
                The time required for plasma/effect-site drug concentration to decline by 50% following termination of a steady-state continuous infusion of specified duration. Fentanyl exhibits an exponential increase in CSHT with infusion duration (&gt;260 min after 4 hours) due to deep peripheral compartment saturation; Remifentanil maintains a flat, invariant CSHT (~3–5 minutes) due to rapid, high-capacity metabolic clearance by esterases.
              </p>
              <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                <img
                  loading="lazy"
                  decoding="async"
                  src={`${import.meta.env.BASE_URL}assets/aistudio/Analgesics_853b1713.png`}
                  alt="Graph of context-sensitive half-time (time to 50% drop in minutes) versus infusion duration (minutes) comparing fentanyl, alfentanil, sufentanil, and remifentanil"
                  className="w-full max-w-xl h-auto object-contain"
                />
              </figure>
            </li>
            <li>
              <strong>Pharmacogenomics (CYP2D6 Polymorphism):</strong>
              <p className="mt-1">
                Codeine, tramadol, and oxycodone require hepatic <strong>CYP2D6</strong> bioactivation.
              </p>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Poor Metabolizers (5–10% of Caucasians, up to 30% of East Asians):</strong> Carry loss-of-function alleles (e.g.,{' '}
                  <MathTex tex="CYP2D6*4, *5" />); fail to convert codeine to morphine, experiencing{' '}
                  <strong>zero analgesia</strong>.
                </li>
                <li>
                  <strong>Ultra-Rapid Metabolizers (up to 29% of North/East Africans and Middle Eastern populations):</strong> Gene duplications cause massive, rapid morphine production from therapeutic codeine, triggering{' '}
                  <strong>fatal respiratory depression and coma</strong> (leading to FDA/EMA bans in children &lt;12 years and breastfeeding mothers).
                </li>
              </ul>
            </li>
            <li>
              <strong>Tolerance Mechanisms:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Receptor Desensitization &amp; Internalization:</strong> Phosphorylation by GRK and uncoupling from{' '}
                  <MathTex tex="\text{G}_i" /> mediated by <MathTex tex="\beta" />-arrestin.
                </li>
                <li>
                  <strong>Adenylyl Cyclase Super-Activation (cAMP Upregulation):</strong> Chronic suppression of adenylyl cyclase leads to homeostatic compensatory upregulation of cAMP production in the locus ceruleus.
                </li>
                <li>
                  <strong>NMDA Receptor Activation &amp; Glutamate Neuroplasticity:</strong> Opioids indirectly activate{' '}
                  <strong>NMDA receptors</strong> in the dorsal horn; sustained glutamate release downregulates glutamate transporters, causing central sensitization and{' '}
                  <strong>Opioid-Induced Hyperalgesia (OIH)</strong>. Prevented clinically by co-administering low-dose Ketamine (an uncompetitive NMDA antagonist).
                </li>
              </ol>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="op-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Systemic Adverse Effects
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Systemic Axis</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Clinical Adverse Manifestation</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Exact Underlying Pathophysiological Mechanism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Respiratory</strong>
                </td>
                <td className="p-3.5">
                  <strong>Dose-dependent respiratory depression</strong> (<MathTex tex="\downarrow" /> RR &gt;{' '}
                  <MathTex tex="\downarrow" /> VT; predictable <MathTex tex="\uparrow \text{PaCO}_2" />); Apnea
                </td>
                <td className="p-3.5">
                  Direct depression of brainstem medullary respiratory centres;{' '}
                  <strong>
                    shifts the <MathTex tex="\text{CO}_2" /> response curve to the right
                  </strong>{' '}
                  and depresses hypoxic ventilatory drive
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Cardiovascular</strong>
                </td>
                <td className="p-3.5">
                  Bradycardia; Orthostatic hypotension; <strong>Zero direct myocardial depression</strong>
                </td>
                <td className="p-3.5">
                  Direct stimulation of central medullary vagal nuclei; peripheral arteriolar and venous dilation via{' '}
                  <strong>histamine release</strong> (morphine/pethidine) and central sympathetic outflow blockade
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Central Nervous</strong>
                </td>
                <td className="p-3.5">
                  Sedation, drowsiness, dysphoria/euphoria; <strong>Miosis (Pinpoint pupils)</strong>; EEG high-voltage delta waves
                </td>
                <td className="p-3.5">
                  Disinhibition of dopaminergic neurons in VTA;{' '}
                  <strong>Excitation of the parasympathetic Edinger-Westphal nucleus</strong> via oculomotor nerve (cranial nerve III)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Gastrointestinal</strong>
                </td>
                <td className="p-3.5">
                  <strong>Constipation &amp; paralytic ileus</strong>; <strong>Nausea &amp; Vomiting (PONV)</strong>; Biliary spasm (Sphincter of Oddi hypertension)
                </td>
                <td className="p-3.5">
                  Stimulation of myenteric <MathTex tex="\mu" /> and <MathTex tex="\kappa" /> receptors:{' '}
                  <MathTex tex="\downarrow" /> propulsive peristalsis, <MathTex tex="\uparrow" /> resting sphincter tone; direct trigger of{' '}
                  <strong>
                    CTZ via dopamine <MathTex tex="\text{D}_2" /> and 5-HT₃
                  </strong>{' '}
                  receptors in area postrema
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Musculoskeletal</strong>
                </td>
                <td className="p-3.5">
                  <strong>Chest Wall &amp; Laryngeal Rigidity</strong> (&ldquo;Wooden Chest&rdquo;)
                </td>
                <td className="p-3.5">
                  Occurs with rapid, high-dose lipophilic synthetic opioids (fentanyl); mediated by{' '}
                  <strong>striatal dopamine and GABAergic interneuron inhibition</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Genitourinary</strong>
                </td>
                <td className="p-3.5">
                  <strong>Urinary Retention</strong>
                </td>
                <td className="p-3.5">
                  <strong>
                    <MathTex tex="\uparrow" /> Vesical sphincter tone
                  </strong>{' '}
                  and{' '}
                  <strong>
                    <MathTex tex="\uparrow" /> bladder detrusor muscle tone
                  </strong>
                  ; suppression of parasympathetic sacral reflex
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Neuroendocrine</strong>
                </td>
                <td className="p-3.5">Adrenal insufficiency, hypogonadism, hyponatraemia</td>
                <td className="p-3.5">
                  Suppression of hypothalamic GnRH, CRH, and pituitary ACTH/gonadotropins; stimulation of ADH (vasopressin) release causing water retention
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <strong>Cutaneous</strong>
                </td>
                <td className="p-3.5">Pruritus, flushing, urticaria</td>
                <td className="p-3.5">
                  Non-immunological mast cell histamine release (systemic morphine); spinal dorsal horn 5-HT₃ and MOP receptor crosstalk (intrathecal opioids)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="op-sec-6" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Opioid Conversion &amp; Equianalgesic Dosing Principles
        </h4>
        <p>
          When rotating opioids to overcome tolerance, mitigate adverse effects, or alter routes of administration, conversions must be grounded in{' '}
          <strong>Oral Morphine Equivalents (OME)</strong>:
        </p>

        {/* 6A */}
        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Reference Equianalgesic Potency Ratios
          </h5>
          <p className="text-sm text-[#5C5852] dark:text-[#A39E93]">
            (Standard reference: 10 mg Parenteral [IV/IM] Morphine)
          </p>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Opioid Drug</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Route of Admin.</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Equianalgesic Dose</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Relative Potency Ratio (vs. Oral Morphine)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Morphine</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>Oral (PO)</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>10 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>1.0 (Baseline Reference)</strong>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Morphine</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>IV / IM / SC</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>3.3 to 5 mg</strong> (typ. 5 mg)
                  </td>
                  <td className="p-3.5">
                    <strong>2.0 to 3.0</strong> (10 mg IV Morphine ≈ 20–30 mg PO)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Codeine Phosphate</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>100 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>0.1</strong> (1/10th potency)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Dihydrocodeine</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>100 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>0.1</strong> (~2x codeine potency in vivo)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Tramadol</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>67 to 100 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>0.1 to 0.15</strong> (1/5th to 1/10th potency)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Oxycodone</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>6.6 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>1.5</strong> (10 mg PO Oxycodone ≈ 15–20 mg PO Morphine)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Oxycodone</strong>
                  </td>
                  <td className="p-3.5">IV / SC</td>
                  <td className="p-3.5">
                    <strong>3.3 to 5 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>2.0 to 3.0</strong> (2 mg PO Oxycodone ≈ 1 mg IV)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Hydromorphone</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>2.0 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>5.0</strong> (5x potency of oral morphine)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Pethidine</strong>
                  </td>
                  <td className="p-3.5">Oral (PO)</td>
                  <td className="p-3.5">
                    <strong>100 mg</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>0.1</strong> (1/10th potency of morphine)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Fentanyl</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>IV</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      100 <MathTex tex="\mu\text{g}" />
                    </strong>
                  </td>
                  <td className="p-3.5">
                    <strong>100x IV Morphine</strong> (75–125x potency)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Alfentanil</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>IV</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      500–1000 <MathTex tex="\mu\text{g}" />
                    </strong>
                  </td>
                  <td className="p-3.5">
                    <strong>10 to 20x IV Morphine</strong>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Remifentanil</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>IV</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      100 <MathTex tex="\mu\text{g}" />
                    </strong>
                  </td>
                  <td className="p-3.5">
                    <strong>100x IV Morphine</strong> (similar to fentanyl)
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Sufentanil</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>IV</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>
                      10–20 <MathTex tex="\mu\text{g}" />
                    </strong>
                  </td>
                  <td className="p-3.5">
                    <strong>500 to 1000x IV Morphine</strong> (5–10x fentanyl) [215, 239
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <strong>Transdermal Fentanyl</strong>
                  </td>
                  <td className="p-3.5">Patch</td>
                  <td className="p-3.5">
                    <strong>
                      25 <MathTex tex="\mu\text{g/hr}" />
                    </strong>
                  </td>
                  <td className="p-3.5">
                    Equates to <strong>60 to 90 mg/24 hr Oral Morphine</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* 6B */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Stepwise Calculation Protocol for Opioid Rotation
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Step 1:</strong> Calculate the patient&apos;s <strong>Total 24-Hour Baseline Dose</strong> of current opioid (including scheduled and PRN breakthrough doses).
            </li>
            <li>
              <strong>Step 2:</strong> Convert that total baseline consumption into{' '}
              <strong>24-Hour Oral Morphine Equivalent (OME)</strong> using standard conversion ratios.
            </li>
            <li>
              <strong>Step 3:</strong> Convert the 24-hour OME into the target drug&apos;s daily requirement via its specific equianalgesic ratio.
            </li>
            <li>
              <strong>Step 4: The Incomplete Cross-Tolerance Rule (MANDATORY EXAM POINT):</strong>
            </li>
            <li>
              Because opioid receptor heteromers and conformational affinities differ between distinct chemical classes, patients exhibit{' '}
              <strong>incomplete cross-tolerance</strong>.{' '}
              <strong>Always reduce the calculated target equianalgesic dose by 25% to 50%</strong> to prevent life-threatening accidental overdose. (If switching due to uncontrolled pain, reduce by 25%; if switching due to toxicity/side effects, reduce by 50%).
            </li>
            <li>
              <strong>Step 5:</strong> Divide the daily target dose into appropriate administration intervals, and prescribe{' '}
              <strong>
                breakthrough rescue medication calculated at 10% to 1/6th (16.7%) of the total 24-hour baseline requirement
              </strong>
              , available 2- to 4-hourly.
            </li>
          </ol>

          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/10 text-[#231F20] dark:text-[#FFFFFF]">
            <p>
              <strong className="text-[#D59F0F]">The Methadone Anomaly:</strong>
              <br />
              Methadone exhibits <strong>non-linear, variable equianalgesic ratios</strong> (ranging from 3:1 at low doses up to 20:1 at doses &gt;300 mg OME) due to its extreme lipophilicity, huge volume of distribution (
              <MathTex tex="V_d > 4\text{ L/kg}" />), unpredictable terminal half-life (15–120 hours), tissue accumulation, and supplementary non-competitive NMDA receptor antagonism. Fixed conversion ratios must never be applied; conversion requires specialist inpatient &ldquo;stop-and-go&rdquo; or <em>ad libitum</em> titration regimens.
            </p>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="op-sec-7" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Opioid Overdose &amp; Evidence-Based Treatments
        </h4>

        {/* 7A */}
        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. The Pathognomonic Clinical Overdose Triad
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Coma / Severe CNS Depression</strong> (unresponsiveness, flaccid skeletal tone).
            </li>
            <li>
              <strong>Profound Respiratory Depression</strong> (bradypnea &lt;6–8 breaths/min, shallow tidal volume, Cheyne-Stokes pattern, progressing to fatal apnea).
            </li>
            <li>
              <strong>Bilateral Symmetrical Pinpoint Pupils (Miosis).</strong>
            </li>
            <li>
              <strong>Examiner Trap:</strong> In profound terminal asphyxia/cerebral anoxia, severe arterial hypoxemia triggers massive sympathetic discharge and paralysis of pupillary sphincters, causing{' '}
              <strong>bilateral non-reactive mydriasis (dilated pupils)</strong>.
            </li>
            <li>
              <strong>Associated Complications:</strong> <strong>Non-cardiogenic pulmonary edema</strong> (precipitated by precapillary transudation or severe negative-pressure alveolar stress following upper airway obstruction), hypothermia, rhabdomyolysis, and compartment syndrome.
            </li>
          </ol>
        </div>

        {/* 7B */}
        <div className="space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Treatment Algorithm
          </h5>

          <ol className="list-decimal pl-5 space-y-3.5">
            <li>
              <strong>Airway and Ventilatory Resuscitation (First Priority):</strong>
            </li>
            <li>Administer 100% oxygen via bag-valve-mask manual ventilation.</li>
            <li>
              <strong>Key Anaesthetic Mandate:</strong>{' '}
              <strong>Never administer immediate, rapid, large-dose IV naloxone to a profoundly hypoxic patient.</strong> Abrupt reversal in the presence of severe myocardial hypoxia and acidosis precipitates an enormous catecholaminergic surge, triggering{' '}
              <strong>
                ventricular tachycardia, ventricular fibrillation, acute pulmonary edema, and sudden cardiac arrest
              </strong>
              . Ventilate and pre-oxygenate first.
            </li>
            <li>
              <strong>Specific Antagonist Dosing (Naloxone Hydrochloride):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Competitive Mechanism:</strong> A pure, non-selective competitive antagonist at{' '}
                  <strong>
                    <MathTex tex="\mu" />, <MathTex tex="\kappa" />, and <MathTex tex="\delta" /> receptors
                  </strong>{' '}
                  with highest affinity for <strong><MathTex tex="\mu" /></strong>. Rapidly displaces agonists from the receptor pocket within{' '}
                  <strong>1 to 2 minutes</strong> of IV administration.
                </li>
                <li>
                  <strong>Titrated Reversal (Postoperative setting):</strong> Dilute a standard 400{' '}
                  <MathTex tex="\mu\text{g}" /> ampoule to 10 mL in normal saline (40 <MathTex tex="\mu\text{g/mL}" />). Administer{' '}
                  <strong>
                    40 to 80 <MathTex tex="\mu\text{g}" /> (0.04 to 0.08 mg) IV every 2 minutes
                  </strong>{' '}
                  until spontaneous respiratory rate exceeds 10–12 breaths/min and tidal volume normalizes, leaving analgesia intact.
                </li>
                <li>
                  <strong>Emergency / Out-of-Hospital Overdose:</strong> Administer{' '}
                  <strong>0.4 to 2.0 mg IV, IM, or SC</strong>, repeated every 2 to 3 minutes up to a cumulative dose of 10 mg. Alternatively, administer{' '}
                  <strong>intranasal naloxone (2 to 4 mg)</strong>. (Massive doses may be mandatory to overcome ultra-potent illicit fentanyl analogues like carfentanil).
                </li>
              </ul>
            </li>
            <li>
              <strong>Kinetics &amp; The Hazard of &ldquo;Re-Narcotization&rdquo;:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Naloxone undergoes extensive hepatic glucuronidation (bioavailability &lt;2% orally due to massive first-pass clearance).
                </li>
                <li>
                  Its <strong>elimination half-life is only 60 to 90 minutes</strong>, and its{' '}
                  <strong>effective duration of action is only 20 to 40 minutes</strong>.
                </li>
                <li>
                  Because the terminal half-life of most clinical opioids (Morphine 2–3 h, Methadone 24–48 h, Transdermal Fentanyl reservoir 17–24 h) far exceeds naloxone, the antagonist clears while toxic tissue levels of agonist remain. Patients will awake, appear stable, and then{' '}
                  <strong>relapse into fatal secondary respiratory arrest (&ldquo;re-narcotization&rdquo;)</strong>.
                </li>
                <li>
                  <strong>Management:</strong> All patients revived with naloxone require intensive monitoring for at least 4 to 6 hours. If recurrent boluses are required, initiate a{' '}
                  <strong>
                    continuous intravenous naloxone infusion: calculate two-thirds of the initial successful reversal bolus per hour
                  </strong>
                  , titrated against spontaneous respiratory parameters.
                </li>
              </ul>
            </li>
            <li>
              <strong>Adverse Effects of Naloxone Administration:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Catastrophic Sympathetic Surge:</strong> Severe hypertension, tachycardia, myocardial ischemia, acute right- and left-ventricular strain, and ventricular arrhythmias (VF).
                </li>
                <li>
                  <strong>Non-Cardiogenic Pulmonary Edema:</strong> Driven by massive centrally mediated adrenergic vasoconstriction shifting blood from the systemic to the pulmonary capacitance bed, combined with high negative intrathoracic pressures generated against an obstructed glottis.
                </li>
                <li>
                  <strong>Acute Severe Withdrawal (Abstinence Syndrome):</strong> In opioid-dependent patients: nausea, projectile vomiting, diarrhea, intense abdominal cramps, lacrimation, piloerection, severe agitation, and violent craving.
                </li>
                <li>
                  <strong>Antanalgesia:</strong> Abrupt loss of all surgical analgesia in postoperative patients, unmasking excruciating visceral pain.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8 */}
      <OpioidsKeyDrugsSection />

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="op-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Master Exam Pitfalls &amp; Examiners&apos; Feedback Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Erroneously Classifying Sigma (<MathTex tex="\sigma" />) as an Opioid Receptor
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback (Pass Rate 22.2%):</strong> Candidates routinely listed the sigma receptor as an opioid subtype.
            </li>
            <li>
              <strong>The Model Fact:</strong> The{' '}
              <strong>International Union of Basic and Clinical Pharmacology (IUPHAR)</strong> formally excluded the sigma receptor from the opioid family. It does not meet the physiological criteria of an opioid receptor: it is a non-GPCR endoplasmic reticulum chaperone protein that does not mediate naloxone-reversible analgesia. The only recognized types are{' '}
              <strong>MOP, KOP, DOP, and NOP</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Molecular Confusion on Ion Channels &amp; Adenylyl Cyclase
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates were confused about whether ion channels were stimulated or inhibited, opened or closed, or whether ions moved in or out.
            </li>
            <li>
              <strong>The Exact Marking Key:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Adenylyl cyclase is INHIBITED</strong> (via <MathTex tex="\text{G}\alpha_i" />), decreasing intracellular cAMP.
                </li>
                <li>
                  Presynaptic voltage-sensitive <strong>Calcium channels are CLOSED</strong>, decreasing{' '}
                  <MathTex tex="\text{Ca}^{2+}" /> influx and suppressing exocytosis of Substance P and glutamate.
                </li>
                <li>
                  Postsynaptic inwardly rectifying <strong>Potassium channels are OPENED</strong>, causing{' '}
                  <strong>potassium EFFLUX</strong> and neuronal membrane <strong>HYPERPOLARIZATION</strong>.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Superficial Answers on Respiratory Depression
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates wrote simplistic answers stating merely that opioids cause &ldquo;hypercarbia or acidosis.&rdquo;
            </li>
            <li>
              <strong>The PhD/Fellowship Standard:</strong> State explicitly that opioids cause{' '}
              <strong>direct depression of the medullary respiratory rhythm generator</strong>, causing a{' '}
              <strong>
                decrease in respiratory frequency that exceeds the decrease in tidal volume (
                <MathTex tex="\downarrow \text{RR} > \downarrow \text{VT}" />)
              </strong>
              , shifting the{' '}
              <strong>
                minute ventilation-to-<MathTex tex="\text{PaCO}_2" /> ventilatory response curve to the right
              </strong>
              , and attenuating the carotid and aortic body ventilatory response to arterial hypoxia.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misunderstanding Alfentanil&apos;s Rapid Onset vs. Fentanyl
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Believing fentanyl has a faster onset than alfentanil because fentanyl is vastly more lipid soluble (600x vs. 90x morphine).
            </li>
            <li>
              <strong>The Biophysical Reality:</strong> Fentanyl&apos;s <MathTex tex="\text{p}K_a" /> of 8.4 leaves only{' '}
              <strong>8.5–9% unionized</strong> at pH 7.4. Alfentanil&apos;s unique <MathTex tex="\text{p}K_a" /> of 6.5 means{' '}
              <strong>89% of the drug is unionized</strong> at physiological pH. The massive concentration gradient of diffusible unionized molecules drives rapid transit across the blood-brain barrier, making{' '}
              <strong>
                alfentanil&apos;s effect-site equilibration time (<MathTex tex="t_{1/2}k_{e0} \approx 1.4\text{ min}" />) far faster than fentanyl&apos;s (~6.8 min)
              </strong>
              .
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <OpioidsPyqSection />
    </div>
  );
}
