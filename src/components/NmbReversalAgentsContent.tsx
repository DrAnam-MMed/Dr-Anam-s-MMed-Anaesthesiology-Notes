import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { NmbReversalAgentsPyqSection } from './NmbReversalAgentsPyqSection';

interface MathTexProps {
  tex: string;
  display?: boolean;
}

function MathTex({ tex, display = false }: MathTexProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: display,
    });
  }, [tex, display]);

  return <span ref={ref} className={display ? 'block overflow-x-auto' : 'inline-block'} />;
}

export function NmbReversalAgentsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 06
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          NMB reversal agents
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="nmb-rev-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>
        <p>
          <strong>Neuromuscular blocking agent (NMBA) reversal agents</strong> are pharmacological compounds administered to accelerate, restore, or terminate neuromuscular transmission at the post-junctional motor end-plate of skeletal muscle following the administration of non-depolarizing neuromuscular blocking drugs.
        </p>
        <p>
          Their primary clinical objective is to restore muscle tone, protective airway reflexes, and spontaneous ventilatory mechanics, eliminating <strong>Postoperative Residual Curarization (PORC)</strong>.
        </p>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="nmb-rev-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification &amp; Group Features
        </h4>
        <p>
          Neuromuscular reversal agents are divided into two distinct pharmacological classes based on their molecular mechanism of action:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`             CLASSIFICATION OF NEUROMUSCULAR REVERSAL AGENTS
                                    │
         ┌──────────────────────────┴──────────────────────────┐
         ▼                                                     ▼
ACETYLCHOLINESTERASE INHIBITORS                     SELECTIVE RELAXANT BINDING AGENTS
(Anticholinesterases / Indirect Antagonists)        (Encapsulating Inactivation Agents)
• Reversible Carbamylating Esters:                  • Modified γ-Cyclodextrins:
  - Neostigmine                                       - Sugammadex
  - Pyridostigmine                                  • Novel Investigational Calixarenes:
  - Physostigmine (tertiary amine)                    - Calabadion (broad-spectrum research)
• Reversible Electrostatic Inhibitors:
  - Edrophonium
• Irreversible Phosphorylating Agents:
  - Organophosphates (toxicological)`}</pre>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold">Pharmacological Metric</th>
                <th className="p-3.5 font-semibold">Anticholinesterases (e.g., Neostigmine)</th>
                <th className="p-3.5 font-semibold">Selective Relaxant Binding Agents (Sugammadex)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/50 dark:bg-[#171310]/60">
              <tr>
                <td className="p-3.5 font-semibold align-top">Molecular Target</td>
                <td className="p-3.5 align-top">Synaptic acetylcholinesterase (AChE) enzyme</td>
                <td className="p-3.5 align-top">Circulating aminosteroid NMBA molecule in plasma</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Pharmacodynamic Mode</td>
                <td className="p-3.5 align-top">Indirect competitive antagonism</td>
                <td className="p-3.5 align-top">Direct chemical encapsulation (neutralization)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Spectrum of Action</td>
                <td className="p-3.5 align-top">
                  Reverses <strong>ALL competitive non-depolarizing relaxants</strong> (Steroids + Benzylisoquinolines)
                </td>
                <td className="p-3.5 align-top">
                  Reverses <strong>Aminosteroids ONLY</strong> (<strong>Rocuronium &gt; Vecuronium &gt;&gt; Pancuronium</strong>)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Ceiling Effect</td>
                <td className="p-3.5 align-top">
                  <strong>Present</strong>; ineffective in deep blockade (TOF count &lt; 2)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Absent</strong>; effective at any depth (including PTC 1–2 and rescue RSI)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Antimuscarinic Need</td>
                <td className="p-3.5 align-top">
                  <strong>Mandatory</strong> (glycopyrrolate or atropine) to blunt parasympathetic surge
                </td>
                <td className="p-3.5 align-top">
                  <strong>None required</strong>; zero affinity for cholinergic receptors
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Effect on Suxamethonium</td>
                <td className="p-3.5 align-top">
                  <strong>Augments and prolongs Phase I block</strong> (inhibits butyrylcholinesterase)
                </td>
                <td className="p-3.5 align-top">
                  <strong>No interaction</strong> (cannot encapsulate choline esters)
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="nmb-rev-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Class-by-Class Pharmacology and Drug Profiles
        </h4>

        {/* CLASS I */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
              Class I: Acetylcholinesterase Inhibitors (Anticholinesterases)
            </h5>
          </div>

          {/* A. Neostigmine */}
          <div className="space-y-5">
            <h6 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              A. Neostigmine Methylsulfate
            </h6>

            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
              <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                  NEOSTIGMINE: MECHANISM OF ENZYME CARBAMYLATION
                                        │
           Neostigmine transfers an alkyl carbamate group to the
                 esteratic site (serine) of Acetylcholinesterase
                                        │
                                        ▼
                   Formation of Carbamylated Enzyme Intermediate
                                        │
                                        ▼
             Hydrolysis occurs at a rate orders of magnitude slower
                     than the hydrolysis of Acetylcholine
                                        │
                                        ▼
             Accumulation of endogenous Acetylcholine within the NMJ
                                        │
                                        ▼
           Competitive displacement of non-depolarizing blocker from
               nAChR α1-subunits (Law of Mass Action; Emax preserved)`}</pre>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Carbamylation of Acetylcholinesterase:</strong> Neostigmine is a quaternary amine ester of an alkyl carbamic acid. It functions as a reversible, acid-transferring cholinesterase inhibitor that binds to the esteratic site of acetylcholinesterase (AChE). The enzyme cleaves the ester bond and transfers a carbamate group to the active catalytic site, creating a <strong>carbamylated enzyme complex</strong>.
                  </li>
                  <li>
                    <strong>Enzymatic Inhibition Kinetic:</strong> Acetylcholine undergoes enzymatic hydrolysis in microseconds, but carbamylated acetylcholinesterase hydrolyzes at a significantly slower rate.
                  </li>
                  <li>
                    <strong>Competitive Mass Action:</strong> The resulting accumulation of unhydrolyzed acetylcholine in the synaptic cleft increases local cholinergic neurotransmitter concentration. Through mass action, acetylcholine outcompetes and displaces the non-depolarizing neuromuscular blocking agent from post-junctional{' '}
                    <MathTex tex="\alpha_1" />-subunits, shifting the concentration-response curve leftward and restoring the end-plate potential.
                  </li>
                  <li>
                    <strong>Presynaptic and Direct End-Plate Effects:</strong> Neostigmine also exerts direct agonist activity on post-junctional nicotinic receptors and stimulates presynaptic terminals to enhance the release of acetylcholine vesicles.
                  </li>
                </ul>
              </li>

              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Clinical Presentation:</strong> Available as clear aqueous solutions of <strong>2.5 mg/mL</strong> (neostigmine metilsulfate) in 1 mL ampoules, and in fixed-dose combinations containing <strong>0.5 mg glycopyrronium bromide + 2.5 mg neostigmine metilsulfate per mL</strong>. Also formulated as 15 mg oral tablets.
                  </li>
                  <li>
                    <strong>Reversal of Non-Depolarizing Blockade:</strong> Administered at <strong>0.05 to 0.07 mg/kg IV</strong> (standard adult dose: <strong>2.5 to 5.0 mg</strong>, maximum single ceiling dose: <strong>5.0 mg</strong>).
                  </li>
                  <li>
                    <strong>Timing of Administration:</strong> <strong>Must NOT be administered during deep or intense blockade (TOF count = 0 to 1)</strong>. Spontaneous recovery must first reach{' '}
                    <strong>
                      at least <MathTex tex="\text{T}_2" />, and preferably <MathTex tex="\text{T}_3" /> to <MathTex tex="\text{T}_4" />
                    </strong>{' '}
                    before administration.
                  </li>
                  <li>
                    <strong>Kinetics of Action:</strong> Peak clinical effect occurs in <strong>7 to 11 minutes</strong>; duration of action lasts <strong>40 to 60 minutes</strong> (up to 1–2 hours). Clearance is 5.7–11.1 mL/min/kg, with an elimination half-life of <strong>15 to 80 minutes</strong>. Approximately <strong>50% to 67% is excreted unchanged by the kidneys</strong>; hence, its elimination half-life is substantially prolonged in renal impairment, providing safety against recurarization.
                  </li>
                  <li>
                    <strong>Other Clinical Indications:</strong> Treatment of myasthenia gravis (15–30 mg orally, 2- to 4-hourly), acute colonic pseudo-obstruction (paralytic ileus), and non-obstructive urinary retention.
                  </li>
                </ul>
              </li>

              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Accelerated recovery of muscle contraction and diaphragmatic power.</li>
                  <li>
                    Elimination of neuromuscular fade and restoration of a sustained Train-of-Four ratio (<MathTex tex="\text{T}_4:\text{T}_1" />){' '}
                    <strong>
                      <MathTex tex="\ge 0.90" />
                    </strong>
                    .
                  </li>
                  <li>Restoration of upper airway dilator tone, laryngeal competence, and protective airway reflexes.</li>
                </ul>
              </li>

              <li>
                <strong>Side Effects:</strong> Because acetylcholinesterase is distributed across somatic, parasympathetic, and central autonomic synapses, non-selective ACh accumulation causes prominent <strong>muscarinic and nicotinic toxicities</strong>:
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>
                      Cardiovascular (Muscarinic <MathTex tex="\text{M}_2" />):
                    </strong>{' '}
                    Severe sinus bradycardia, junctional/nodal escape rhythms, prolongation of AV conduction, ventricular escape beats, hypotension, and potential asystolic cardiac arrest.
                  </li>
                  <li>
                    <strong>
                      Respiratory (Muscarinic <MathTex tex="\text{M}_3" />):
                    </strong>{' '}
                    Bronchoconstriction, bronchospasm (especially in asthmatics), and marked hypersecretion of tracheobronchial mucus.
                  </li>
                  <li>
                    <strong>
                      Gastrointestinal (Muscarinic <MathTex tex="\text{M}_3" />):
                    </strong>{' '}
                    Increased salivation (sialorrhoea), hyperperistalsis, abdominal cramps, nausea, vomiting, increased lower esophageal sphincter tone, and elevated gastric acid output. Evidence links neostigmine to an increased risk of gastrointestinal anastomotic breakdown.
                  </li>
                  <li>
                    <strong>Secretory &amp; Autonomic:</strong> Profuse diaphoresis, lacrimation, miosis, ciliary spasm, and involuntary micturition due to detrusor hypercontraction.
                  </li>
                  <li>
                    <strong>Nicotinic Toxicity (Overdose / Ceiling Effect):</strong> High supramaximal doses flood the NMJ, causing <strong>muscle fasciculations, receptor desensitization, direct open-channel block</strong>, and paradoxical persistent weakness.
                  </li>
                </ul>
              </li>
            </ul>

            <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
              <p className="text-sm font-bold text-[#D59F0F]">
                Anticholinesterase Muscarinic Side Effects: &ldquo;SLUDGE-B&rdquo;
              </p>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm pl-4 list-disc">
                <li><strong>S</strong> – <strong>S</strong>alivation (sialorrhoea)</li>
                <li><strong>L</strong> – <strong>L</strong>acrimation</li>
                <li><strong>U</strong> – <strong>U</strong>rination (detrusor spasm)</li>
                <li><strong>D</strong> – <strong>D</strong>efecation / Diarrhea (increased motility)</li>
                <li><strong>G</strong> – <strong>G</strong>astrointestinal cramping &amp; nausea</li>
                <li><strong>E</strong> – <strong>E</strong>mesis</li>
                <li><strong>B</strong> – <strong>B</strong>radycardia &amp; <strong>B</strong>ronchospasm</li>
              </ul>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Important Drug Interactions:</strong>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Antimuscarinic Agents (Glycopyrrolate / Atropine):</strong> <strong>Mandatory co-administration</strong>. Glycopyrrolate (10–15 mcg/kg or 0.5 mg per 2.5 mg neostigmine) is preferred over atropine because its onset (2–3 minutes) matches neostigmine&apos;s onset (7–11 minutes), minimizing early tachycardia and preventing late bradycardia.
                  </li>
                  <li>
                    <strong>Suxamethonium (Succinylcholine):</strong> Neostigmine inhibits plasma butyrylcholinesterase (pseudocholinesterase), <strong>substantially prolonging suxamethonium Phase I paralysis and mivacurium blockade</strong>.
                  </li>
                  <li>
                    <strong>Aminoglycosides &amp; Polymyxins:</strong> Inhibit presynaptic voltage-gated calcium entry and reduce acetylcholine release, creating a <strong>neostigmine-resistant neuromuscular block</strong>.
                  </li>
                  <li>
                    <strong>Volatile Anesthetics:</strong> Potentiate non-depolarizing blockade, opposing neostigmine reversal unless adequate anesthetic washout has occurred.
                  </li>
                </ol>
              </li>
            </ul>
          </div>

          {/* B. Edrophonium */}
          <div className="space-y-4 pt-5 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              B. Edrophonium Chloride
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Edrophonium is a synthetic quaternary ammonium compound that lacks a carbamyl ester moiety.</li>
                  <li>It binds <strong>reversibly to the anionic site of acetylcholinesterase via electrostatic attraction</strong> and establishes a hydrogen bond at the esteratic site.</li>
                  <li>It acts as a competitive inhibitor of AChE without forming a covalent or intermediate carbamylated enzyme bond.</li>
                  <li>Part of its action is also exerted presynaptically to augment acetylcholine mobilization.</li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Commercial Presentation:</strong> Clear, colorless solution containing <strong>10 mg/mL</strong> of edrophonium chloride.
                  </li>
                  <li>
                    <strong>Reversal of Neuromuscular Blockade:</strong> Administered at <strong>0.5 to 0.7 mg/kg IV by slow injection</strong>, preceded by an anticholinergic agent (preferably <strong>atropine 15–20 mcg/kg</strong>, as glycopyrrolate acts too slowly to match edrophonium&apos;s fast onset).
                  </li>
                  <li>
                    <strong>Tensilon Test for Myasthenia Gravis:</strong> An initial IV test dose of <strong>2 mg</strong> is injected; if no adverse cholinergic reaction occurs within 30 seconds, the remaining <strong>8 mg</strong> is delivered. In myasthenia gravis, muscle strength improves rapidly within 1 to 2 minutes.
                  </li>
                  <li>
                    <strong>Differentiation of Myasthenic vs. Cholinergic Crisis:</strong> A <strong>2 mg IV bolus</strong> is administered with atropine on standby. In <strong>myasthenic crisis</strong> (under-medication), motor weakness improves; in <strong>cholinergic crisis</strong> (AChE inhibitor overdose), motor weakness acutely worsens.
                  </li>
                  <li>
                    <strong>Kinetics:</strong> Rapid onset with peak effect achieved in <strong>0.8 to 2 minutes</strong>; ultra-short duration of action lasting <strong>~10 minutes</strong>. Elimination half-life is <strong>110 minutes</strong>, with a clearance of 6.9–12.3 mL/min/kg.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Rapid reversal of non-profound, shallow non-depolarizing blockade.</li>
                  <li>Transient diagnostic improvement in ocular, bulbar, and skeletal muscle power during myasthenic assessment.</li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong> Potency is <strong>12- to 16-fold lower than neostigmine</strong>, making muscarinic side effects somewhat easier to manage, though they occur rapidly:
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li><em>Cardiovascular:</em> Acute bradycardia, nodal escape rhythms, and hypotension.</li>
                  <li><em>Airway &amp; Secretions:</em> Bronchospasm, increased salivation, and lacrimation.</li>
                  <li><em>Gastrointestinal:</em> Transient abdominal cramps and nausea.</li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Atropine:</strong> Mandatory co-administration to prevent cholinergic bradycardia. Glycopyrrolate is unsuitable due to its delayed onset relative to edrophonium.
                  </li>
                  <li>
                    <strong>Deep Neuromuscular Blockade:</strong> Edrophonium is <strong>unpredictable and ineffective in reversing dense or profound neuromuscular blockade</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS II */}
        <div className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
              Class II: Selective Relaxant Binding Agents (SRBAs)
            </h5>
          </div>

          <div className="space-y-5">
            <h6 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Sugammadex Sodium
            </h6>

            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
              <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                  SUGAMMADEX: 1:1 MOLECULAR ENCAPSULATION SINK
                                        │
             Intravenous injection of modified γ-cyclodextrin
              (8 lipophilic glucopyranose units + 8 carboxyl groups)
                                        │
                                        ▼
             Encapsulates circulating free Rocuronium in plasma via
              van der Waals forces, hydrophobic binding & electrostatics
                                        │
                                        ▼
              Free Rocuronium plasma concentration drops to near zero
                                        │
                                        ▼
           A steep concentration gradient is established from NMJ to plasma;
             Rocuronium rapidly diffuses away from post-junctional nAChRs
                                        │
                                        ▼
             Post-junctional α1-subunits vacated; endogenous ACh binds,
                  rapidly restoring neuromuscular transmission`}</pre>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Supramolecular Host-Guest Encapsulation:</strong> Sugammadex is a <strong>chemically modified <MathTex tex="\gamma" />-cyclodextrin</strong> comprising <strong>eight cyclic glucopyranose oligosaccharide units</strong>. It is engineered with a <strong>lipophilic, hydrophobic internal cavity</strong> sized to house the steroid nucleus of aminosteroidal relaxants.
                  </li>
                  <li>
                    <strong>Electrostatic and Thermodynamic Binding:</strong> Extending from the outer rim are <strong>eight negatively charged carboxyl groups</strong> that electrostatically attract the positively charged quaternary nitrogen on the rocuronium molecule. It binds rocuronium with high thermodynamic affinity (<MathTex tex="K_D \approx 10^{-7}\text{ M}" />) via <strong>van der Waals forces, hydrophobic interactions, and electrostatic attraction</strong>, forming a stable 1:1 guest-host inclusion complex.
                  </li>
                  <li>
                    <strong>The Biophase Concentration Gradient (&ldquo;Sink Effect&rdquo;):</strong> Encapsulation lowers the concentration of free, unbound rocuronium in plasma to near-zero. This creates a <strong>steep concentration gradient that drives free rocuronium away from the effect-site (NMJ biophase) back into the central vascular compartment</strong>, where it is encapsulated. Post-junctional nicotinic receptors are cleared, allowing endogenous acetylcholine to bind and restore transmission.
                  </li>
                  <li>
                    <strong>Target Specificity:</strong> Highly selective for <strong>Rocuronium &gt; Vecuronium &gt;&gt; Pancuronium</strong>. It has <strong>zero affinity for benzylisoquinolinium compounds (atracurium, cisatracurium) or depolarizing blockers (suxamethonium)</strong>.
                  </li>
                </ul>
              </li>

              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Commercial Presentation:</strong> Clear, colorless solution containing <strong>100 mg/mL</strong> sugammadex sodium in 2 mL (200 mg) and 5 mL (500 mg) vials; storage below 30°C; pH 7.0–8.0.
                  </li>
                  <li>
                    <strong>Actual Body Weight Principle:</strong> <strong>Must be dosed on Total (Actual) Body Weight (TBW)</strong>, not Ideal Body Weight, including in obese patients.
                  </li>
                  <li>
                    <strong>Targeted Dosing Schedule:</strong>
                    <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                      <li>
                        <strong>Moderate Neuromuscular Blockade (TOF Count <MathTex tex="\ge 2" /> twitches):</strong> <strong>2.0 mg/kg IV</strong>. Restores TOF ratio to <MathTex tex="\ge 0.90" /> in <strong>~2 minutes</strong>.
                      </li>
                      <li>
                        <strong>Deep Neuromuscular Blockade (No TOF twitches; Post-Tetanic Count [PTC] 1–2):</strong> <strong>4.0 mg/kg IV</strong>. Restores TOF ratio to <MathTex tex="\ge 0.90" /> in <strong>~3 minutes</strong>.
                      </li>
                      <li>
                        <strong>Immediate Rescue Reversal post-RSI (Cannot Intubate, Cannot Oxygenate [CICO] after 1.2 mg/kg Rocuronium):</strong> <strong>16.0 mg/kg IV</strong>. Administered 3 minutes post-rocuronium, it restores the TOF ratio to 0.90 in <strong>~1.5 minutes</strong> (faster than spontaneous recovery from suxamethonium).
                      </li>
                    </ol>
                  </li>
                  <li>
                    <strong>Pediatric Dosing:</strong> In children aged 2 to 17 years, <strong>2 mg/kg</strong> is recommended for reversal at <MathTex tex="\text{T}_2" /> reappearance. Not currently recommended in infants.
                  </li>
                  <li>
                    <strong>Pharmacokinetics:</strong> Biologically inert; undergoes <strong>zero metabolism in the human body</strong>. Volume of distribution is <strong>11 to 14 L</strong> (approximating extracellular water); plasma protein binding is 0%. Elimination half-life is <strong>1.8 to 2.5 hours</strong>, with <strong>&gt;95% excreted unchanged in urine</strong>. In severe renal impairment (<MathTex tex="\text{CrCl} < 30\text{ mL/min}" />), excretion of the complex is prolonged; use is <strong>not recommended</strong>.
                  </li>
                </ul>
              </li>

              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Rapid, complete termination of aminosteroid neuromuscular blockade from any depth.</li>
                  <li>
                    Attainment of an objective <strong>TOF ratio <MathTex tex="\ge 0.90" /></strong>.
                  </li>
                  <li>Avoidance of anticholinesterase-induced cholinergic crises and elimination of antimuscarinic requirements.</li>
                </ul>
              </li>

              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Hypersensitivity &amp; Anaphylaxis:</strong> IgE- and non-IgE-mediated reactions (urticaria, bronchospasm, flushing, and cardiovascular collapse) occur in clinical practice.
                  </li>
                  <li>
                    <strong>Bradycardia &amp; Cardiac Arrest:</strong> Marked sinus bradycardia can manifest within minutes of injection, occasionally progressing to profound arrest.
                  </li>
                  <li>
                    <strong>Dysgeusia:</strong> Transient metallic or bitter taste reported by up to 10% of awake patients.
                  </li>
                  <li>
                    <strong>Coagulopathy &amp; Assay Artifact:</strong> At 16 mg/kg doses, transient increases in <strong>aPTT and Prothrombin Time/INR (up to 25%)</strong> occur for 30–60 minutes via assay interaction, though clinical bleeding is rare.
                  </li>
                  <li>
                    <strong>Recurarization:</strong> Reappearance of paralysis occurs if a <strong>suboptimal dose is administered</strong> (e.g., giving 2 mg/kg during deep block).
                  </li>
                </ul>
              </li>

              <li>
                <strong>Important Drug Interactions:</strong>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>The &ldquo;Capture&rdquo; Phenomenon — Oral Contraceptives:</strong> Sugammadex encapsulates circulating progesterone, causing a <strong>34% reduction in systemic exposure (equivalent to one missed daily dose)</strong>. Female patients on hormonal contraceptives must be counseled to follow <strong>missed-pill guidelines and use alternative non-hormonal barrier contraception for 7 days (or 28 days for non-oral formulations)</strong>.
                  </li>
                  <li>
                    <strong>The &ldquo;Displacement&rdquo; Phenomenon:</strong> Drugs with affinity for cyclodextrin can competitively displace rocuronium from the inclusion cavity if given within <strong>6 hours of reversal</strong>, risking recurarization. Causative agents include: <strong>Toremifene, Flucloxacillin, Fusidic acid, and Diclofenac</strong>.
                  </li>
                  <li>
                    <strong>Re-Paralysis Window (Within 24 Hours):</strong> Residual circulating sugammadex encapsulates subsequent doses of rocuronium or vecuronium, producing clinical resistance. If urgent neuromuscular blockade is needed within 24 hours:
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <strong>Administer a non-steroidal NMBA</strong> (e.g., suxamethonium, atracurium, or cisatracurium).
                      </li>
                      <li>
                        If rocuronium must be used, allow a delay of <strong>24 hours</strong> (or administer 1.2 mg/kg under objective quantitative monitoring).
                      </li>
                    </ul>
                  </li>
                </ol>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER COMPARISON MATRIX */}
      <section id="nmb-rev-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Comparison Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold">Metric / Property</th>
                <th className="p-3.5 font-semibold">Neostigmine Methylsulfate</th>
                <th className="p-3.5 font-semibold">Edrophonium Chloride</th>
                <th className="p-3.5 font-semibold">Sugammadex Sodium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/50 dark:bg-[#171310]/60">
              <tr>
                <td className="p-3.5 font-semibold align-top">Chemical Class</td>
                <td className="p-3.5 align-top">Quaternary carbamic ester</td>
                <td className="p-3.5 align-top">Synthetic quaternary amine</td>
                <td className="p-3.5 align-top">
                  Modified <MathTex tex="\gamma" />-cyclodextrin (octasaccharide)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Mechanism of Action</td>
                <td className="p-3.5 align-top">Reversible carbamylation of AChE esteratic site; raises synaptic ACh</td>
                <td className="p-3.5 align-top">Reversible electrostatic ionic bond at AChE anionic site</td>
                <td className="p-3.5 align-top">1:1 molecular guest-host inclusion complex in plasma; concentration sink</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Pharmacodynamic Type</td>
                <td className="p-3.5 align-top">Indirect competitive antagonist</td>
                <td className="p-3.5 align-top">Indirect competitive antagonist</td>
                <td className="p-3.5 align-top">Direct chemical neutralization</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Target Spectrum</td>
                <td className="p-3.5 align-top">All non-depolarizing NMBAs (Steroids + Benzylisoquin.)</td>
                <td className="p-3.5 align-top">All non-depolarizing NMBAs (Steroids + Benzylisoquin.)</td>
                <td className="p-3.5 align-top">
                  <strong>Aminosteroids ONLY</strong> (Roc &gt; Vec &gt;&gt; Pancuronium)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clinical Dosing</td>
                <td className="p-3.5 align-top">
                  <strong>0.05 to 0.07 mg/kg IV</strong> (Max ceiling: 5.0 mg)
                </td>
                <td className="p-3.5 align-top">
                  <strong>0.5 to 0.7 mg/kg IV</strong> (Tensilon: 2 mg + 8 mg)
                </td>
                <td className="p-3.5 align-top">
                  • Moderate (<MathTex tex="\text{T}_2" />): 2 mg/kg<br />
                  • Deep (PTC 1–2): 4 mg/kg<br />
                  • Rescue RSI: 16 mg/kg
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Weight Basis</td>
                <td className="p-3.5 align-top">Total / Ideal Body Weight</td>
                <td className="p-3.5 align-top">Total / Ideal Body Weight</td>
                <td className="p-3.5 align-top">
                  <strong>Total (Actual) Body Weight (TBW)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Onset / Peak Effect</td>
                <td className="p-3.5 align-top">
                  Peak: <strong>7 to 11 minutes</strong>
                </td>
                <td className="p-3.5 align-top">
                  Peak: <strong>0.8 to 2 minutes</strong>
                </td>
                <td className="p-3.5 align-top">
                  Onset: <strong>&lt;1 to 2 minutes</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Duration of Action</td>
                <td className="p-3.5 align-top">40 to 60 minutes</td>
                <td className="p-3.5 align-top">~10 minutes</td>
                <td className="p-3.5 align-top">
                  Elimination half-life <strong>1.8 to 2.5 hours</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Ceiling Effect</td>
                <td className="p-3.5 align-top">
                  <strong>Strict ceiling present</strong> (flooding causes weakness)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Strict ceiling present</strong> (flooding causes weakness)
                </td>
                <td className="p-3.5 align-top">
                  <strong>None</strong> (dosed to depth of blockade)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Mandatory Co-Drug</td>
                <td className="p-3.5 align-top">
                  <strong>Glycopyrrolate</strong> (or Atropine)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Atropine</strong> (mandatory)
                </td>
                <td className="p-3.5 align-top">
                  <strong>None</strong> (zero cholinergic actions)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Severe Renal Failure</td>
                <td className="p-3.5 align-top">Clearance halved; duration prolonged (safe)</td>
                <td className="p-3.5 align-top">Clearance reduced; duration prolonged</td>
                <td className="p-3.5 align-top">
                  Complex retained; use <strong>not recommended</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: PITFALLS */}
      <section id="nmb-rev-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Claiming Sugammadex is the &ldquo;Only&rdquo; Reversal for Rocuronium
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that rocuronium can only be reversed by sugammadex.
            </li>
            <li>
              <strong>The Fact:</strong> <strong>Neostigmine successfully reverses rocuronium</strong>, provided spontaneous recovery has reached at least{' '}
              <MathTex tex="\text{T}_2" /> (preferably <MathTex tex="\text{T}_3" /> to <MathTex tex="\text{T}_4" />). Sugammadex is an alternative that uniquely permits reversal from deep blockade.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Confusing TOF Count with TOF Ratio
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates frequently confuse TOF count and TOF ratio when defining depth of blockade and reversal targets.
            </li>
            <li>
              <strong>The Fact:</strong> <strong>TOF count (0 to 4)</strong> indicates the absolute number of twitches elicited and is used to titrate block depth and timing of reversal. <strong>TOF ratio (<MathTex tex="\text{T}_4:\text{T}_1" />)</strong> can only be calculated when all 4 twitches are present; a quantitative ratio{' '}
              <strong>
                <MathTex tex="\ge 0.90" />
              </strong>{' '}
              is mandatory before safe extubation.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Misunderstanding the Neostigmine &ldquo;Ceiling Effect&rdquo;
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Proposing that administering 10 mg of neostigmine will reverse a deep, zero-twitch block.
            </li>
            <li>
              <strong>The Fact:</strong> Once junctional acetylcholinesterase is 100% inhibited, additional neostigmine cannot produce further acetylcholine. Excess neostigmine directly triggers <strong>depolarizing channel blockade and receptor desensitization</strong>, paradoxical weakness, and severe cholinergic toxicity.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Sugammadex Dosing Errors in Obesity
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Calculating sugammadex dosage based on Ideal Body Weight (IBW).
            </li>
            <li>
              <strong>The Fact:</strong> Unlike rocuronium (which is dosed on IBW), <strong>sugammadex MUST be dosed on Total (Actual) Body Weight (TBW)</strong>. The volume of distribution scales with extracellular volume and weight; under-dosing based on IBW risks incomplete encapsulation and recurarization.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Omitting the Oral Contraceptive Interaction
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Focusing purely on neuromuscular recovery while omitting non-neuromuscular interactions.
            </li>
            <li>
              <strong>The Fact:</strong> Sugammadex binds circulating progesterone, reducing active levels by <strong>34% (equivalent to one missed daily dose)</strong>. Female patients must be counseled to follow <strong>missed-pill guidelines and use alternative barrier contraception for 7 days (28 days for non-oral)</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Glycopyrrolate vs. Atropine Pharmacokinetic Matching
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state atropine is preferred with neostigmine because it is &ldquo;stronger&rdquo;.
            </li>
            <li>
              <strong>The Fact:</strong> <strong>Glycopyrrolate is the antimuscarinic of choice with neostigmine</strong> because its slower clinical onset (2–3 minutes) matches neostigmine&apos;s 7-to-11-minute onset, preventing early tachycardia and late bradycardia. Atropine acts in 30–60 seconds, which matches edrophonium instead.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <NmbReversalAgentsPyqSection />
    </div>
  );
}
