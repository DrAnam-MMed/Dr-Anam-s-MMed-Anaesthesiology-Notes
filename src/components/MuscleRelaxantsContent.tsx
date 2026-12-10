import React from 'react';
import { MathTex } from './MathTex';
import { MuscleRelaxantsPyqSection } from './MuscleRelaxantsPyqSection';

export function MuscleRelaxantsContent() {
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
          Muscle Relaxants
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="mr-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Physiology of the Neuromuscular Junction (NMJ)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Neuromuscular Blocking Agents (NMBAs)</strong> are quaternary ammonium compounds that selectively disrupt cholinergic transmission at the post-junctional motor end-plate of skeletal muscle. This disruption halts action potential propagation across the sarcolemma, producing reversible skeletal muscle flaccidity and complete motor paralysis.
          </p>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 420"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Adult post-junctional nicotinic acetylcholine receptor pentameric structure ((alpha1)2, beta1, delta, epsilon) with binding pockets at alpha1-delta and alpha1-epsilon interfaces comparing agonist activation and competitive antagonism"
            >
              <defs>
                <marker id="mr-nac-green" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#059669" />
                </marker>
                <marker id="mr-nac-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
                </marker>
              </defs>

              <rect x="135" y="14" width="570" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                THE ADULT POST-JUNCTIONAL NICOTINIC RECEPTOR (nAChR)
              </text>

              {/* Pentameric Rosette Schematic on Left + Details Card on Right */}
              <g transform="translate(210, 148)">
                <circle cx="0" cy="0" r="66" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 3" />
                {/* 5 subunits arranged around center (0,0) at radius 44 */}
                <circle cx="0" cy="-44" r="21" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
                <text x="0" y="-39" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">&alpha;1</text>

                <circle cx="42" cy="-14" r="21" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
                <text x="42" y="-9" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">&delta;</text>

                <circle cx="26" cy="36" r="21" fill="#EFF6FF" stroke="#64748B" strokeWidth="1.5" />
                <text x="26" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#334155">&beta;1</text>

                <circle cx="-26" cy="36" r="21" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.6" />
                <text x="-26" y="41" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">&epsilon;</text>

                <circle cx="-42" cy="-14" r="21" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.8" />
                <text x="-42" y="-9" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">&alpha;1</text>

                {/* Central Ion Pore */}
                <circle cx="0" cy="0" r="14" fill="#1E3A8A" />
                <text x="0" y="4" textAnchor="middle" fontSize="9" fontWeight="700" fill="#FFFFFF">PORE</text>

                {/* Binding Pocket Stars at alpha1-delta and alpha1-epsilon */}
                <circle cx="23" cy="-31" r="6.5" fill="#D59F0F" stroke="#FFFFFF" strokeWidth="1.4" />
                <circle cx="-36" cy="12" r="6.5" fill="#D59F0F" stroke="#FFFFFF" strokeWidth="1.4" />
              </g>

              <rect x="330" y="76" width="470" height="142" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="565" y="102" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
                Pentameric Glycoprotein Cylindrical Ring: (&alpha;1)2 &ndash; &beta;1 &ndash; &delta; &ndash; &epsilon;
              </text>
              <text x="350" y="130" fontSize="11.5" fontWeight="600" fill="#1E293B">
                &bull; Molecular mass ~250 kDa spanning post-junctional membrane
              </text>
              <text x="350" y="154" fontSize="11.5" fontWeight="600" fill="#B45309">
                &bull; Binding Pockets (Gold): Two sites at &alpha;1&ndash;&delta; and &alpha;1&ndash;&epsilon; interfaces
              </text>
              <text x="350" y="178" fontSize="11.5" fill="#334155">
                &bull; Fetal / extrajunctional form substitutes &gamma;-subunit for &epsilon; (&alpha;2&beta;1&gamma;&delta;)
              </text>
              <text x="350" y="200" fontSize="11.5" fill="#334155">
                &bull; Central pore gates rapid Na+/Ca2+ influx &amp; K+ efflux
              </text>

              <line x1="420" y1="226" x2="420" y2="246" stroke="#475569" strokeWidth="2" />
              <line x1="215" y1="246" x2="625" y2="246" stroke="#475569" strokeWidth="2" />
              <line x1="215" y1="246" x2="215" y2="264" stroke="#059669" strokeWidth="2" markerEnd="url(#mr-nac-green)" />
              <line x1="625" y1="246" x2="625" y2="264" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-nac-red)" />

              <rect x="28" y="270" width="374" height="130" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
              <text x="215" y="294" textAnchor="middle" fontSize="12" fontWeight="700" fill="#047857">
                AGONIST ACTIVATION (ACh / Suxamethonium)
              </text>
              <text x="44" y="320" fontSize="11" fill="#1E293B">&bull; Simultaneous binding to BOTH &alpha;1-subunits</text>
              <text x="44" y="342" fontSize="11" fill="#1E293B">&bull; Triggers conformational opening of central pore</text>
              <text x="44" y="364" fontSize="11" fontWeight="700" fill="#047857">&bull; Na+/Ca2+ influx, K+ efflux &rarr; End-Plate Potential (EPP)</text>

              <rect x="438" y="270" width="374" height="130" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
              <text x="625" y="294" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">
                COMPETITIVE ANTAGONISM (NDMRs)
              </text>
              <text x="454" y="320" fontSize="11" fill="#1E293B">&bull; Occupancy of ONLY ONE &alpha;1-subunit suffices</text>
              <text x="454" y="342" fontSize="11" fill="#1E293B">&bull; Sterically blocks acetylcholine access</text>
              <text x="454" y="364" fontSize="11" fontWeight="700" fill="#B91C1C">&bull; Prevents channel opening &rarr; Zero EPP generation</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Post-Junctional Nicotinic Acetylcholine Receptor (nAChR)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Subunit Architecture:</strong> The adult post-junctional nAChR is a{' '}
              <strong>~250 kDa pentameric ligand-gated ion channel</strong> composed of{' '}
              <strong>
                five glycoprotein subunits: <MathTex tex="2\alpha_1,\; 1\beta_1,\; 1\delta,\text{ and }1\varepsilon" />
              </strong>{' '}
              arranged symmetrically around a central ion-conducting pore.
            </li>
            <li>
              <strong>Activation Requirement:</strong> The central channel opens only when{' '}
              <strong>two acetylcholine (ACh) molecules bind simultaneously</strong> to the two receptor sites located at the{' '}
              <strong>
                <MathTex tex="\alpha_1\text{–}\delta" /> and <MathTex tex="\alpha_1\text{–}\varepsilon" /> subunit interfaces
              </strong>
              . Opening allows rapid cation flux (principally <MathTex tex="\text{Na}^+" /> influx and <MathTex tex="\text{K}^+" /> efflux), generating an end-plate potential (EPP).
            </li>
            <li>
              <strong>
                Extrajunctional Receptors (<MathTex tex="\alpha_2\beta_1\gamma\delta" /> and <MathTex tex="\alpha_7" />):
              </strong>{' '}
              In denervation, burn injury (&gt;24 hours), spinal cord transection, or prolonged immobilization, the adult <MathTex tex="\varepsilon" />-subunit is replaced by the fetal{' '}
              <strong>
                <MathTex tex="\gamma" />-subunit
              </strong>
              , or homopentameric{' '}
              <strong>
                <MathTex tex="\alpha_7" /> receptors
              </strong>{' '}
              proliferate across the extrajunctional sarcolemma. These immature receptors have longer open-channel durations and heightened agonist sensitivity, leading to life-threatening hyperkalemia if exposed to suxamethonium.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. The Margin of Safety (Paton&rsquo;s Receptor Reserve Concept)
          </h5>
          <p>
            Under normal physiological conditions, the amount of acetylcholine released per nerve impulse exceeds the minimum threshold required to initiate a muscle action potential. Consequently:
          </p>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>&gt;70% to 75% of postsynaptic receptors must be occupied by an antagonist before any twitch height reduction is detected</strong> on a peripheral nerve stimulator.
            </li>
            <li>
              <strong>&gt;90% to 95% receptor occupancy is required to achieve complete surgical flaccidity and total abolition of twitch response</strong> (TOF count = 0).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="mr-sec-2" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Clinical Usage and Indications
        </h4>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Facilitation of Endotracheal Intubation:</strong> Relaxes vocal cords and pharyngeal musculature, establishing optimal conditions for direct or video laryngoscopy while minimizing airway trauma.
          </li>
          <li>
            <strong>Surgical Field Optimization:</strong> Prevents sudden patient movement, suppresses diaphragmatic excursion, and enhances surgical access during laparotomies, laparoscopies, thoracotomies, and microsurgery.
          </li>
          <li>
            <strong>Mechanical Ventilation in Critical Care:</strong> Reduces patient-ventilator dyssynchrony, decreases peak inspiratory pressures, and improves chest wall compliance in severe Acute Respiratory Distress Syndrome (ARDS).
          </li>
          <li>
            <strong>Reduction of Systemic Metabolic Demand:</strong> Decreases whole-body oxygen consumption (<MathTex tex="\text{VO}_2" />) and carbon dioxide production in severe shivering, refractory status epilepticus, and therapeutic hypothermia.
          </li>
          <li>
            <strong>Attenuation of Musculoskeletal Trauma:</strong> Prevents bone fractures, joint dislocations, and muscle tears during Electroconvulsive Therapy (ECT) and severe tetanus.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="mr-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Dosing Science: <MathTex tex="\text{ED}_{95}" /> and the <MathTex tex="2\text{ to }3\times \text{ED}_{95}" /> Intubating Dose Rule
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition of <MathTex tex="\text{ED}_{95}" />
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 text-center">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              <MathTex tex="\text{ED}_{95}" /> is the median dose of a neuromuscular blocking agent required to produce a 95% suppression of baseline twitch height in 50% of a population.
            </p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <em>Key Examiner Principle (April 2018 Report):</em> Candidates often treat <MathTex tex="\text{ED}_{95}" /> as a variable clinical target.{' '}
              <strong>
                <MathTex tex="\text{ED}_{95}" /> is a fixed pharmacological measure of drug potency
              </strong>{' '}
              derived from a quantal log dose-response curve. It is not the intubation dose. Lower <MathTex tex="\text{ED}_{95}" /> signifies higher potency.
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 880 280"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Four physiological principles explaining why 2 to 3 times ED95 is used for intubation: Overcoming Margin of Safety, Bowman's Principle, Differential Muscle Sensitivity, and Population Variability"
            >
              <defs>
                <marker id="mr-ed95-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
                </marker>
              </defs>

              <rect x="160" y="14" width="560" height="36" rx="8" fill="#1E3A8A" />
              <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                WHY ADMINISTER 2 TO 3 TIMES THE ED95 FOR INTUBATION?
              </text>

              <line x1="440" y1="50" x2="440" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="118" y1="70" x2="762" y2="70" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="118" y1="70" x2="118" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-ed95-blue)" />
              <line x1="333" y1="70" x2="333" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-ed95-blue)" />
              <line x1="548" y1="70" x2="548" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-ed95-blue)" />
              <line x1="762" y1="70" x2="762" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-ed95-blue)" />

              <rect x="20" y="96" width="196" height="164" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <rect x="20" y="96" width="196" height="40" rx="8" fill="#1D4ED8" />
              <text x="118" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">OVERCOMING THE</text>
              <text x="118" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">MARGIN OF SAFETY</text>
              <text x="118" y="160" textAnchor="middle" fontSize="10.5" fill="#1E293B">Receptor block must</text>
              <text x="118" y="178" textAnchor="middle" fontSize="10.5" fill="#1E293B">exceed 90&ndash;95% to</text>
              <text x="118" y="196" textAnchor="middle" fontSize="10.5" fill="#1E293B">abolish twitch</text>
              <text x="118" y="214" textAnchor="middle" fontSize="10.5" fill="#1E293B">responses at endplate</text>

              <rect x="235" y="96" width="196" height="164" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
              <rect x="235" y="96" width="196" height="40" rx="8" fill="#0284C7" />
              <text x="333" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">BOWMAN&apos;S PRINCIPLE</text>
              <text x="333" y="129" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#E0F2FE">(CONC. GRADIENT)</text>
              <text x="333" y="160" textAnchor="middle" fontSize="10.5" fill="#1E293B">Mass action generates</text>
              <text x="333" y="178" textAnchor="middle" fontSize="10.5" fill="#1E293B">steep plasma-biophase</text>
              <text x="333" y="196" textAnchor="middle" fontSize="10.5" fill="#1E293B">gradient &rarr; rapid NMJ</text>
              <text x="333" y="214" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0369A1">onset (60&ndash;90 sec)</text>

              <rect x="450" y="96" width="196" height="164" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <rect x="450" y="96" width="196" height="40" rx="8" fill="#D97706" />
              <text x="548" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">DIFFERENTIAL MUSCLE</text>
              <text x="548" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">SENSITIVITY</text>
              <text x="548" y="160" textAnchor="middle" fontSize="10.5" fill="#1E293B">Vocal cords &amp; diaphragm</text>
              <text x="548" y="178" textAnchor="middle" fontSize="10.5" fill="#1E293B">are more resistant</text>
              <text x="548" y="196" textAnchor="middle" fontSize="10.5" fill="#1E293B">than thumb muscles;</text>
              <text x="548" y="214" textAnchor="middle" fontSize="10.5" fill="#1E293B">needs higher plasma conc.</text>

              <rect x="664" y="96" width="196" height="164" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <rect x="664" y="96" width="196" height="40" rx="8" fill="#059669" />
              <text x="762" y="114" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">POPULATION</text>
              <text x="762" y="129" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">VARIABILITY</text>
              <text x="762" y="160" textAnchor="middle" fontSize="10.5" fill="#1E293B">Overcomes PK/PD</text>
              <text x="762" y="178" textAnchor="middle" fontSize="10.5" fill="#1E293B">heterogeneity; ensures</text>
              <text x="762" y="196" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#047857">&gt;95% successful first-pass</text>
              <text x="762" y="214" textAnchor="middle" fontSize="10.5" fill="#1E293B">intubating conditions</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Why the Intubating Dose is <MathTex tex="2\text{ to }3\times \text{ED}_{95}" /> (and <MathTex tex="4\times \text{ED}_{95}" /> for RSI)
          </h5>
          <p>
            Administering <strong><MathTex tex="2\text{ to }3\times \text{ED}_{95}" /></strong> for routine intubation (e.g., atracurium 0.5–0.6 mg/kg [<MathTex tex="\text{ED}_{95} = 0.23\text{ mg/kg}" />], vecuronium 0.1 mg/kg [<MathTex tex="\text{ED}_{95} = 0.057\text{ mg/kg}" />]) or{' '}
            <strong><MathTex tex="4\times \text{ED}_{95}" /></strong> for RSI (e.g., rocuronium 1.0–1.2 mg/kg [<MathTex tex="\text{ED}_{95} = 0.3\text{ mg/kg}" />]) is based on four physiological principles:
          </p>

          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Overcoming Paton&apos;s Margin of Safety:</strong> Delivering <MathTex tex="1\times \text{ED}_{95}" /> achieves ~95% twitch reduction in only half of patients, leaving many with sub-par laryngeal relaxation. Administering{' '}
              <strong>
                <MathTex tex="2\text{ to }3\times \text{ED}_{95}" /> guarantees &gt;95% to 99% receptor occupancy
              </strong>{' '}
              across the motor end-plate.
            </li>
            <li>
              <strong>Bowman&apos;s Principle (Mass Action Diffusion Gradient):</strong> NMBAs are polar, hydrophilic molecules confined to extracellular fluid. Increasing the administered molar dose creates a{' '}
              <strong>steep concentration gradient between central plasma and the NMJ biophase</strong>, driving rapid passive diffusion into the synaptic cleft and shortening onset to 60–90 seconds.
            </li>
            <li>
              <strong>Differential Muscle Sensitivity:</strong>{' '}
              <strong>
                <MathTex tex="\text{ED}_{95}" /> is clinically measured at the adductor pollicis muscle
              </strong>{' '}
              via the ulnar nerve. However, the <strong>diaphragm, laryngeal adductors, and vocal cords are more resistant</strong> to neuromuscular blockade than peripheral hand muscles. Supramaximal dosing ensures prompt, dense vocal cord paralysis for atraumatic intubation.
            </li>
            <li>
              <strong>Inter-Individual Pharmacokinetic Variability:</strong> Compensates for patient-to-patient differences in cardiac output, circulation time, and extracellular volume.
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="mr-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Systematic Classification &amp; Group Features
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 860 360"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of Neuromuscular Blockers into Depolarizing NMBAs (Suxamethonium) and Non-Depolarizing NMBAs split into Aminosteroids and Benzylisoquinoliniums"
          >
            <defs>
              <marker id="mr-cls-amber" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#D97706" />
              </marker>
              <marker id="mr-cls-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="mr-cls-cyan" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#0284C7" />
              </marker>
            </defs>

            <rect x="200" y="14" width="460" height="36" rx="8" fill="#1E3A8A" />
            <text x="430" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              CLASSIFICATION OF NEUROMUSCULAR BLOCKERS
            </text>

            <line x1="430" y1="50" x2="430" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="165" y1="70" x2="575" y2="70" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="165" y1="70" x2="165" y2="90" stroke="#D97706" strokeWidth="2" markerEnd="url(#mr-cls-amber)" />
            <line x1="575" y1="70" x2="575" y2="90" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-cls-blue)" />

            {/* Depolarizing */}
            <rect x="24" y="96" width="282" height="128" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <text x="165" y="120" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">
              DEPOLARIZING NMBAs
            </text>
            <text x="165" y="140" textAnchor="middle" fontSize="11" fontWeight="600" fill="#92400E">
              Non-competitive nAChR Agonist
            </text>
            <text x="40" y="168" fontSize="11" fontWeight="700" fill="#1E293B">&bull; Dicholine Esters:</text>
            <text x="54" y="188" fontSize="11" fill="#334155">- Suxamethonium (Succinylcholine)</text>
            <text x="54" y="206" fontSize="10.5" fill="#64748B">(Phase I depolarization block)</text>

            {/* Non-depolarizing */}
            <rect x="330" y="96" width="490" height="54" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="575" y="119" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              NON-DEPOLARIZING NMBAs (NDMRs)
            </text>
            <text x="575" y="138" textAnchor="middle" fontSize="11" fontWeight="600" fill="#1E40AF">
              Competitive nAChR Antagonists
            </text>

            <line x1="575" y1="150" x2="575" y2="172" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="450" y1="172" x2="710" y2="172" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="450" y1="172" x2="450" y2="192" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-cls-blue)" />
            <line x1="710" y1="172" x2="710" y2="192" stroke="#0284C7" strokeWidth="2" markerEnd="url(#mr-cls-cyan)" />

            <rect x="330" y="198" width="242" height="142" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="451" y="220" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">AMINOSTEROIDS</text>
            <text x="451" y="238" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#1E40AF">Rigid Steroid Core; Biliary/Hepatic</text>
            <text x="344" y="264" fontSize="10.5" fill="#1E293B">&bull; Pancuronium (Long, vagolytic)</text>
            <text x="344" y="286" fontSize="10.5" fill="#1E293B">&bull; Vecuronium (Intermediate, organ)</text>
            <text x="344" y="308" fontSize="10.5" fill="#1E293B">&bull; Rocuronium (Rapid onset; Sugammadex)</text>

            <rect x="590" y="198" width="246" height="142" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <text x="713" y="220" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">BENZYLISOQUINOLINIUMS</text>
            <text x="713" y="238" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#0369A1">Diester Bridges; Hofmann Elimination</text>
            <text x="604" y="264" fontSize="10.5" fill="#1E293B">&bull; Atracurium (Hofmann + ester; histamine)</text>
            <text x="604" y="286" fontSize="10.5" fill="#1E293B">&bull; Cisatracurium (Pure Hofmann; no hist.)</text>
            <text x="604" y="308" fontSize="10.5" fill="#1E293B">&bull; Mivacurium (Short; plasma BChE)</text>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Depolarizing Muscle Relaxants (Suxamethonium)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism:</strong> Functions as a stable ACh receptor agonist. It binds the <MathTex tex="\alpha_1" />-subunits of the nAChR, causing prolonged channel opening and widespread, uncoordinated muscle fasciculations. Because it is not degraded by junctional acetylcholinesterase, it maintains the end-plate in continuous depolarization, inactivating perijunctional{' '}
              <strong>voltage-gated sodium channels</strong> and rendering the membrane inexcitable (<strong>Phase I Block</strong>).
            </li>
            <li>
              <strong>Group Features:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Rapid onset (<strong>30 to 45 seconds</strong>) and ultra-short duration (<strong>5 to 10 minutes</strong>).
                </li>
                <li>
                  Hydrolyzed primarily in plasma by <strong>butyrylcholinesterase (pseudocholinesterase)</strong>.
                </li>
                <li>Exhibits Phase I block (no fade on TOF, no post-tetanic facilitation, block augmented by anticholinesterases).</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Non-Depolarizing Muscle Relaxants (NDMRs)
          </h5>
          <p>
            Act as pure competitive antagonists at the postsynaptic <MathTex tex="\alpha_1" />-subunits, preventing ACh from binding without causing channel activation or depolarization.
          </p>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Aminosteroidal Compounds (Rocuronium, Vecuronium, Pancuronium)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Structure:</strong> Built upon an <strong>androstane (cyclopentanoperhydrophenanthrene) steroid nucleus</strong>.
              </li>
              <li>
                <strong>Elimination:</strong> Cleared primarily through <strong>hepatic uptake, biliary excretion (60% to 70%), and renal filtration (30% to 40%)</strong>. Duration of action is prolonged in liver failure and advanced renal dysfunction.
              </li>
              <li>
                <strong>Histamine Release:</strong> <strong>Zero histamine release</strong> across the class; safe in reactive airway disease.
              </li>
              <li>
                <strong>Specific Reversal:</strong> Rapidly encapsulated and terminated by <strong>Sugammadex</strong>.
              </li>
              <li>
                <strong>ICU Toxicity:</strong> Prolonged infusions (&gt;48 hours), especially when combined with corticosteroids, can lead to <strong>Critical Illness Myopathy</strong>.
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Benzylisoquinolinium Compounds (Atracurium, Cisatracurium, Mivacurium)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Structure:</strong> Bulky <strong>isoquinoline rings</strong> linked by aliphatic diester side chains.
              </li>
              <li>
                <strong>Degradation:</strong> Cleared independently of liver and kidney function via <strong>spontaneous, non-enzymatic Hofmann elimination</strong> (atracurium, cisatracurium).
              </li>
              <li>
                <strong>Histamine Liability:</strong> Rapid bolus administration of older agents (atracurium, mivacurium) triggers mast-cell histamine release.
              </li>
              <li>
                <strong>Sugammadex Insensitivity:</strong> <strong>Sugammadex has no effect on benzylisoquinoliniums</strong>; reversal requires anticholinesterases (neostigmine).
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Electrophysiological Distinction: Phase I vs. Phase II Blockade
          </h5>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Electrophysiological Parameter</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Phase I Block (Depolarizing)</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Phase II Block (Desensitization)</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold align-top">Mechanism</td>
                  <td className="p-3.5 align-top">
                    Persistent end-plate depolarization; perijunctional <MathTex tex="\text{Na}^+" /> channels inactivated.
                  </td>
                  <td className="p-3.5 align-top">
                    Post-junctional nAChR desensitization; channel closure; presynaptic ACh reduction.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Single Twitch Height</td>
                  <td className="p-3.5 align-top">Uniformly reduced.</td>
                  <td className="p-3.5 align-top">Reduced.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Train-of-Four (TOF) Fade</td>
                  <td className="p-3.5 align-top">
                    <strong>No fade (<MathTex tex="\text{T}_4:\text{T}_1\text{ ratio} > 0.7" />)</strong>.
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>Marked fade (<MathTex tex="\text{T}_4:\text{T}_1\text{ ratio} < 0.7" />)</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Tetanic Stimulation (50 Hz)</td>
                  <td className="p-3.5 align-top">
                    <strong>Sustained contraction</strong> (no fade).
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>Tetanic fade</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Post-Tetanic Potentiation</td>
                  <td className="p-3.5 align-top">
                    <strong>Absent</strong>.
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>Present</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Response to Neostigmine</td>
                  <td className="p-3.5 align-top">
                    <strong>Augmented / Prolonged</strong>.
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>Antagonized / Reversed</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Tachyphylaxis</td>
                  <td className="p-3.5 align-top">Absent.</td>
                  <td className="p-3.5 align-top">
                    <strong>Prominent</strong>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Mechanism of Phase II Transition:</strong> Following large single doses (&gt;3–5 mg/kg), repeated boluses, or prolonged infusions of suxamethonium, the end-plate repolarizes while the receptor becomes desensitized. Presynaptic ACh mobilization is also inhibited, producing electrophysiological features indistinguishable from a non-depolarizing block.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="mr-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Structure-Activity Relationships (SAR)
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 420"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Structure-Activity Relationships Pharmacophore Blueprint showing two positively charged quaternary nitrogen centers separated by 1.0 to 1.4 nm across Suxamethonium, Aminosteroids, and Benzylisoquinoliniums"
          >
            <defs>
              <marker id="mr-sar-blue" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1D4ED8" />
              </marker>
              <marker id="mr-sar-gold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5" markerHeight="5" orient="auto">
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#B45309" />
              </marker>
            </defs>

            <rect x="220" y="14" width="440" height="36" rx="8" fill="#1E3A8A" />
            <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
              SAR PHARMACOPHORE BLUEPRINT
            </text>

            {/* Pharmacophore distance schematic */}
            <rect x="130" y="64" width="620" height="58" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <text x="440" y="82" textAnchor="middle" fontSize="11" fontWeight="700" fill="#B45309">
              Positively Charged Quaternary Nitrogen Centers (10&ndash;14 C Bridge)
            </text>
            <rect x="210" y="90" width="118" height="24" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="269" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">[&minus;N+(CH3)3]</text>
            <line x1="334" y1="102" x2="546" y2="102" stroke="#B45309" strokeWidth="2" markerEnd="url(#mr-sar-gold)" />
            <text x="440" y="98" textAnchor="middle" fontSize="10.5" fontWeight="700" fill="#92400E">1.0 to 1.4 nm</text>
            <rect x="552" y="90" width="118" height="24" rx="5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="611" y="106" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1E3A8A">[&minus;N+(CH3)3]</text>

            <line x1="440" y1="122" x2="440" y2="142" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="142" x2="726" y2="142" stroke="#1D4ED8" strokeWidth="2" />
            <line x1="154" y1="142" x2="154" y2="160" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-sar-blue)" />
            <line x1="440" y1="142" x2="440" y2="160" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-sar-blue)" />
            <line x1="726" y1="142" x2="726" y2="160" stroke="#1D4ED8" strokeWidth="2" markerEnd="url(#mr-sar-blue)" />

            {/* Column 1 */}
            <rect x="20" y="166" width="268" height="234" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <rect x="20" y="166" width="268" height="34" rx="8" fill="#D97706" />
            <text x="154" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">SUXAMETHONIUM</text>
            <text x="34" y="220" fontSize="10.8" fill="#1E293B">&bull; 2 ACh molecules joined back-to-back</text>
            <text x="44" y="236" fontSize="10.5" fill="#475569">via a succinic acid bridge</text>
            <text x="34" y="262" fontSize="10.8" fill="#1E293B">&bull; High flexibility allows alignment with</text>
            <text x="44" y="278" fontSize="10.5" fill="#475569">both nAChR &alpha;1-subunits &rarr; opening</text>
            <text x="34" y="304" fontSize="10.8" fill="#1E293B">&bull; Ester bonds allow rapid hydrolysis by</text>
            <text x="44" y="320" fontSize="10.5" fill="#475569">plasma butyrylcholinesterase</text>

            {/* Column 2 */}
            <rect x="306" y="166" width="268" height="234" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="306" y="166" width="268" height="34" rx="8" fill="#1D4ED8" />
            <text x="440" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">AMINOSTEROIDS</text>
            <text x="320" y="218" fontSize="10.5" fontWeight="600" fill="#1E3A8A">&bull; Rigid androstane core holds N+ at 1.1 nm</text>
            <text x="320" y="242" fontSize="10.5" fill="#1E293B">&bull; Pancuronium: Bis-quaternary C2/C16</text>
            <text x="330" y="257" fontSize="10.2" fill="#475569">+ acetyls &rarr; high potency; M2 block (&uarr;HR)</text>
            <text x="320" y="280" fontSize="10.5" fill="#1E293B">&bull; Vecuronium: Mono-quaternary (C2 amine)</text>
            <text x="330" y="295" fontSize="10.2" fill="#475569">&rarr; retains potency, loses cardiac M2 block</text>
            <text x="320" y="318" fontSize="10.5" fill="#1E293B">&bull; Rocuronium: Morpholine C2, allyl C16,</text>
            <text x="330" y="333" fontSize="10.2" fill="#475569">OH at C3 &rarr; lower potency, rapid onset</text>
            <text x="330" y="348" fontSize="10.2" fill="#1E40AF">(Bowman&apos;s principle)</text>

            {/* Column 3 */}
            <rect x="592" y="166" width="268" height="234" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <rect x="592" y="166" width="268" height="34" rx="8" fill="#0284C7" />
            <text x="726" y="188" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">BENZYLISOQUINOLINIUMS</text>
            <text x="606" y="218" fontSize="10.5" fontWeight="600" fill="#0369A1">&bull; Two isoquinolinium rings + diester chain</text>
            <text x="606" y="242" fontSize="10.5" fill="#1E293B">&bull; Atracurium: Quaternary N+ acts as</text>
            <text x="616" y="257" fontSize="10.2" fill="#475569">&ldquo;electron sink&rdquo; &rarr; spontaneous Hofmann</text>
            <text x="616" y="272" fontSize="10.2" fill="#475569">elimination at 37&deg;C / pH 7.4</text>
            <text x="606" y="296" fontSize="10.5" fill="#1E293B">&bull; Cisatracurium: Pure 1R-cis,1&prime;R-cis</text>
            <text x="616" y="311" fontSize="10.2" fill="#475569">isomer; 3&ndash;4&times; potency, avoids histamine</text>
            <text x="606" y="335" fontSize="10.5" fill="#1E293B">&bull; Mivacurium: Forward ester orientation</text>
            <text x="616" y="350" fontSize="10.2" fill="#475569">&rarr; rapid plasma cholinesterase cleavage</text>
          </svg>
        </div>

        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>The Pharmacophore (1.0 to 1.4 nm Rule):</strong> All muscle relaxants possess{' '}
            <strong>
              quaternary ammonium groups (<MathTex tex="-\text{N}^+(\text{CH}_3)_3" />)
            </strong>
            , providing permanently charged, cationic centers that bind electrostatically to anionic sub-sites on the nAChR <MathTex tex="\alpha_1" />-subunits. An inter-nitrogen separation of{' '}
            <strong>1.0 to 1.4 nm (equivalent to a 10- to 14-carbon atom chain)</strong> allows the molecule to span the distance between the receptor binding sites.
          </li>
          <li>
            <strong>Aminosteroid Modifications:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <em>Pancuronium to Vecuronium:</em> Converting the bis-quaternary structure of pancuronium to the mono-quaternary structure of vecuronium removes its affinity for cardiac muscarinic <MathTex tex="\text{M}_2" /> receptors, eliminating vagolytic tachycardia.
              </li>
              <li>
                <em>Vecuronium to Rocuronium:</em> Replacing the C2 piperidine ring with morpholine and de-acetylating C3 lowers its nAChR binding affinity ~5-fold (<MathTex tex="\text{ED}_{95} = 0.3\text{ mg/kg}" />). Under Bowman&apos;s principle, this lower potency requires a larger mass dose,{' '}
                <strong>generating the steep concentration gradient responsible for its fast onset of action</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Benzylisoquinolinium Hofmann Elimination:</strong> Quaternary nitrogens pull electron density from the diester bridge, creating an{' '}
            <strong>electron sink</strong>. At 37°C and pH 7.4, the molecule spontaneously breaks down into{' '}
            <strong>laudanosine and a monoquaternary acrylate</strong> without enzymatic involvement.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="mr-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Factors Affecting and Modifying Neuromuscular Activity
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Modifying Factor</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Impact on NDMR Blockade</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Precise Pathophysiological Mechanism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Volatile Anesthetics</strong>
                  <div className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93] mt-0.5">
                    (Des &gt; Iso &gt; Sevo)
                  </div>
                </td>
                <td className="p-3.5 font-semibold align-top">Potentiates &amp; prolongs (30–50%)</td>
                <td className="p-3.5 align-top">
                  Depresses spinal motor neurons; stabilizes post-junctional membrane; alters nAChR affinity.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Hypothermia (&lt;35°C)</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">Markedly prolongs blockade</td>
                <td className="p-3.5 align-top">
                  Slows Hofmann degradation; reduces hepatic clearance and renal filtration.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Acidosis / Hypercapnia</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">Potentiates &amp; prolongs block</td>
                <td className="p-3.5 align-top">
                  Decreases plasma protein binding (raising free drug); stabilizes resting membrane potential.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Hypokalemia (Low <MathTex tex="\text{K}^+" />)</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">
                  Potentiates NDMR block; antagonizes suxamethonium
                </td>
                <td className="p-3.5 align-top">
                  Hyperpolarizes resting motor end-plate membrane; raises threshold needed to generate an action potential.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Hypermagnesemia (High <MathTex tex="\text{Mg}^{2+}" />)</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">Markedly potentiates block</td>
                <td className="p-3.5 align-top">
                  Competes with <MathTex tex="\text{Ca}^{2+}" /> at presynaptic P/Q channels; inhibits vesicular exocytosis of ACh.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Hypocalcemia (Low <MathTex tex="\text{Ca}^{2+}" />)</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">Potentiates NDMR block</td>
                <td className="p-3.5 align-top">
                  Impairs presynaptic excitation-secretion coupling and reduces quantal ACh release.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Aminoglycosides / Polymyxins</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">Synergistic potentiation</td>
                <td className="p-3.5 align-top">
                  Inhibit presynaptic voltage-gated <MathTex tex="\text{Ca}^{2+}" /> influx; cause post-junctional channel pore blockade.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Chronic Anticonvulsants</strong>
                  <div className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93] mt-0.5">
                    (Phenytoin / Carbamazepine)
                  </div>
                </td>
                <td className="p-3.5 font-semibold align-top">
                  Marked resistance (shorter duration, higher dose needed)
                </td>
                <td className="p-3.5 align-top">
                  Upregulates nAChR density at the NMJ; induces hepatic CYP3A4 enzymes, accelerating clearance.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <strong>Myasthenia Gravis</strong>
                </td>
                <td className="p-3.5 font-semibold align-top">
                  Extreme sensitivity to NDMRs; resistance to suxamethonium
                </td>
                <td className="p-3.5 align-top">
                  Autoimmune destruction leaves &lt;30% functional nAChRs; margin of safety is ablated (requires 1/10th NDMR dose).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="mr-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Neuromuscular Monitoring: TOF, DBS, and PTC
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Train-of-Four (TOF) Monitoring
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>The Stimulus:</strong> Delivers <strong>four supramaximal square-wave pulses (0.1 to 0.2 ms duration) at 2 Hz (over 1.5 seconds)</strong>.
            </li>
            <li>
              <strong>Current Settings:</strong> Delivered at a supramaximal current (<strong>20% to 25% above maximal motor recruitment, typically 40 to 60 mA</strong>) to ensure all nerve fibers depolarize.
            </li>
            <li>
              <strong>Cycle Interval:</strong> <strong>Must not be repeated more often than every 10 to 12 seconds</strong> to allow depleted acetylcholine stores to replenish and avoid artifactual fade.
            </li>
            <li>
              <strong>Mechanism of Fade:</strong> Repetitive 2 Hz stimulation relies on{' '}
              <strong>
                presynaptic <MathTex tex="\alpha_3\beta_2" /> nicotinic receptors
              </strong>{' '}
              to mobilize reserve ACh vesicles into the active release pool. Non-depolarizing relaxants block these presynaptic receptors, impairing mobilization and causing progressive depletion of ACh release with each successive pulse (seen as{' '}
              <strong>
                fade from <MathTex tex="\text{T}_1" /> down to <MathTex tex="\text{T}_4" />
              </strong>
              ).
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 340"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Train-of-Four count versus nAChR receptor occupancy ladder from TOF 0 (100% blockade) down to TOF 4 (<75% blockade) and Quantitative Recovery Target TOF ratio T4:T1 >= 0.90"
            >
              <rect x="145" y="14" width="550" height="36" rx="8" fill="#1E3A8A" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                TRAIN-OF-FOUR (TOF) COUNT VS. RECEPTOR OCCUPANCY
              </text>

              {/* Row 0 */}
              <rect x="28" y="64" width="160" height="36" rx="6" fill="#FEE2E2" stroke="#DC2626" strokeWidth="1.5" />
              <text x="108" y="87" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B91C1C">TOF Count = 0</text>
              <rect x="202" y="64" width="610" height="36" rx="6" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.2" />
              <rect x="208" y="70" width="210" height="24" rx="4" fill="#DC2626" />
              <text x="313" y="86" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">100% Blockade</text>
              <text x="432" y="86" fontSize="11.5" fontWeight="600" fill="#7F1D1D">Deep Block (Diaphragm paralyzed; PTC monitoring)</text>

              {/* Row 1 */}
              <rect x="28" y="108" width="160" height="36" rx="6" fill="#FFEDD5" stroke="#EA580C" strokeWidth="1.5" />
              <text x="108" y="131" textAnchor="middle" fontSize="12" fontWeight="700" fill="#C2410C">TOF Count = 1</text>
              <rect x="202" y="108" width="610" height="36" rx="6" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.2" />
              <rect x="208" y="114" width="188" height="24" rx="4" fill="#EA580C" />
              <text x="302" y="130" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">~90% Blockade</text>
              <text x="432" y="130" fontSize="11.5" fontWeight="600" fill="#9A3412">Intense Block (PTC monitoring; Sugammadex 4 mg/kg)</text>

              {/* Row 2 */}
              <rect x="28" y="152" width="160" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
              <text x="108" y="175" textAnchor="middle" fontSize="12" fontWeight="700" fill="#B45309">TOF Count = 2</text>
              <rect x="202" y="152" width="610" height="36" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
              <rect x="208" y="158" width="166" height="24" rx="4" fill="#D97706" />
              <text x="291" y="174" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">~80% Blockade</text>
              <text x="432" y="174" fontSize="11.5" fontWeight="600" fill="#92400E">Moderate Block (Sugammadex 2 mg/kg indicated)</text>

              {/* Row 3 */}
              <rect x="28" y="196" width="160" height="36" rx="6" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.5" />
              <text x="108" y="219" textAnchor="middle" fontSize="12" fontWeight="700" fill="#0369A1">TOF Count = 3</text>
              <rect x="202" y="196" width="610" height="36" rx="6" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.2" />
              <rect x="208" y="202" width="152" height="24" rx="4" fill="#0284C7" />
              <text x="284" y="218" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">~75% Blockade</text>
              <text x="432" y="218" fontSize="11.5" fontWeight="600" fill="#0369A1">Light Block (Neostigmine reversal possible)</text>

              {/* Row 4 */}
              <rect x="28" y="240" width="160" height="36" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
              <text x="108" y="263" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">TOF Count = 4</text>
              <rect x="202" y="240" width="610" height="36" rx="6" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.2" />
              <rect x="208" y="246" width="134" height="24" rx="4" fill="#1D4ED8" />
              <text x="275" y="262" textAnchor="middle" fontSize="11" fontWeight="700" fill="#FFFFFF">&lt;75% Blockade</text>
              <text x="432" y="262" fontSize="11.5" fontWeight="600" fill="#1E3A8A">Assess TOF Ratio (T4:T1) quantitatively</text>

              {/* Target Footer */}
              <rect x="115" y="288" width="610" height="40" rx="8" fill="#059669" />
              <text x="420" y="307" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">
                Quantitative Recovery Target: TOF Ratio (T4:T1) &ge; 0.90 (90%)
              </text>
              <text x="420" y="322" textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#D1FAE5">
                Mandatory prior to safe tracheal extubation to avoid Postoperative Residual Curarisation (PORC)
              </text>
            </svg>
          </div>

          <div className="space-y-2.5">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Clinical Indications with Concrete Examples (SAQ October 2022 Focus):
            </p>
            <ol className="list-decimal pl-5 space-y-2">
              <li>
                <em>Assessing Block Depth for Surgery:</em> Maintaining <strong>TOF count = 0 (PTC 1–2)</strong> ensures complete diaphragmatic immobility during laparoscopic prostatectomy or robotic upper abdominal surgery.
              </li>
              <li>
                <em>Timing Maintenance Doses:</em> Administering rocuronium top-ups (0.15 mg/kg){' '}
                <strong>
                  upon reappearance of <MathTex tex="\text{T}_1" /> or <MathTex tex="\text{T}_2" />
                </strong>
                .
              </li>
              <li>
                <em>Timing Reversal Delivery:</em> Withholding neostigmine until{' '}
                <strong>
                  <MathTex tex="\text{T}_3" /> or <MathTex tex="\text{T}_4" /> is visible
                </strong>{' '}
                to avoid anticholinesterase ceiling failure, or giving <strong>Sugammadex 2 mg/kg at <MathTex tex="\text{T}_2" /></strong> vs. <strong>4 mg/kg for deep block (PTC 1–2)</strong>.
              </li>
              <li>
                <em>Assessing Readiness for Extubation:</em> Verifying a{' '}
                <strong>
                  calibrated quantitative TOF ratio (<MathTex tex="\text{T}_4:\text{T}_1" />) <MathTex tex="\ge 0.90" />
                </strong>{' '}
                at the adductor pollicis before extubation to prevent residual paralysis.
              </li>
              <li>
                <em>Differentiating Block Types:</em> Diagnosing a <strong>Phase II block during suxamethonium apnoea</strong> by demonstrating TOF fade, tetanic fade, and post-tetanic facilitation.
              </li>
            </ol>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Double Burst Stimulation (DBS)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>The Stimulus:</strong> Delivers two short high-frequency bursts separated by <strong>750 ms (0.75 seconds)</strong>.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em><MathTex tex="\text{DBS}_{3,3}" />:</em> Three 0.2 ms pulses at 50 Hz, followed 750 ms later by three 0.2 ms pulses at 50 Hz.
                </li>
                <li>
                  <em><MathTex tex="\text{DBS}_{3,2}" />:</em> Three 50 Hz pulses followed 750 ms later by two 50 Hz pulses (greater tactile sensitivity).
                </li>
              </ul>
            </li>
            <li>
              <strong>Clinical Utility:</strong> The human hand struggles to visually or tactually detect TOF fade when the ratio is between 0.6 and 0.8. DBS acts as two separated mini-tetanic contractions, making tactile assessment of fade easier.
            </li>
            <li>
              <em>Evaluation:</em> If the second burst feels weaker than the first (<MathTex tex="\text{DBS ratio} < 0.90" />), residual block persists. When both feel equal, the TOF ratio is typically &gt;0.90.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Post-Tetanic Count (PTC)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>The Stimulus:</strong> Applied during <strong>deep neuromuscular blockade when TOF count is 0</strong>.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  Delivers a <strong>50 Hz tetanic stimulation for 5 seconds</strong>, followed by a <strong>3-second pause</strong>, then single twitches delivered at <strong>1 Hz</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Mechanism (Post-Tetanic Potentiation):</strong> The 50 Hz tetanic burst floods the motor nerve terminal with intracellular calcium, mobilizing reserve ACh vesicles to the active zone. The temporary surge in available ACh overcomes competitive post-junctional receptor blockade, transiently restoring twitch responses to 1 Hz stimulation.
            </li>
            <li>
              <strong>Clinical Value:</strong> The number of elicited twitches correlates with time to recovery:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em><MathTex tex="\text{PTC} = 0" />:</em> Irreversible block (extreme depth).
                </li>
                <li>
                  <em><MathTex tex="\text{PTC} = 1\text{ to }2" />:</em> Deep block; requires <strong>Sugammadex 4 mg/kg</strong>.
                </li>
                <li>
                  <em><MathTex tex="\text{PTC} \approx 8\text{ to }9" />:</em> Correlates with the imminent return of <MathTex tex="\text{T}_1" /> on TOF.
                </li>
              </ul>
            </li>
            <li>
              <em>Recycle Limitation:</em> <strong>Do not repeat PTC testing more often than every 6 minutes</strong>, as the tetanic conditioning alters local neuromuscular physiology and creates artifactual recovery.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8 */}
      <section id="mr-sec-8" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Key Muscle Relaxant Drugs: Comprehensive Profiles
        </h4>

        {/* 8A */}
        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Suxamethonium Chloride (Succinylcholine)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Commercial Preparation:</strong> Clear aqueous solution containing <strong>50 mg/mL</strong> suxamethonium chloride;{' '}
              <strong>requires refrigerated storage at 2°C to 8°C (4°C)</strong> to prevent spontaneous ester hydrolysis.
            </li>
            <li>
              <strong>Intubating Dose:</strong> <strong>1.0 to 1.5 mg/kg IV</strong> (pediatrics: <strong>1.5 to 2.0 mg/kg</strong> due to larger <MathTex tex="V_d" />). Dosing in obesity{' '}
              <strong>must be based on Total Body Weight (TBW)</strong>, as plasma cholinesterase levels and extracellular volume scale with total mass.
            </li>
            <li>
              <strong>Pharmacokinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Absorption:</em> Rapid IV onset within <strong>30 to 45 seconds</strong>.
                </li>
                <li>
                  <em>Distribution:</em> Highly water-soluble and ionized; restricted to extracellular water (<MathTex tex="V_d \approx 0.2\text{ to }0.3\text{ L/kg}" />). Negligible placental transfer.
                </li>
                <li>
                  <em>Metabolism:</em>{' '}
                  <strong>Over 80% of an IV dose is hydrolyzed by plasma butyrylcholinesterase before reaching the NMJ</strong>. Cleaved first to <strong>succinylmonocholine</strong> (1/20th to 1/100th parent activity), then slowly to succinic acid and choline.
                </li>
                <li>
                  <em>Elimination:</em> In vivo hydrolysis rate is rapid (3 to 7 mg/L/min); elimination half-life is <strong>2.7 to 4.5 minutes</strong>. Less than 10% is excreted unchanged in urine.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacodynamics &amp; Adverse Effects Profile:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Phase II Block:</em> Repeated boluses or infusions (&gt;3–5 mg/kg) cause receptor desensitization, marked TOF fade, and prolonged recovery.
                </li>
                <li>
                  <em>Hyperkalemia:</em> Serum potassium rises by <strong>0.5 to 1.0 mmol/L</strong> in normal patients. Triggers fatal hyperkalemic arrest in up-regulated extrajunctional receptor states (burns &gt;24 hours, spinal cord transection, prolonged immobility, muscular dystrophies).
                </li>
                <li>
                  <em>Bradycardia:</em> Muscarinic <MathTex tex="\text{M}_2" /> receptor stimulation in the sinoatrial node causes nodal bradycardia or asystole, especially after repeat doses within 5 minutes or in young children.
                </li>
                <li>
                  <em>Elevated Pressures:</em> Transient rises in <strong>Intraocular Pressure (IOP by 5–10 mmHg)</strong> via tonic contraction of extraocular muscles,{' '}
                  <strong>Intracranial Pressure (ICP)</strong>, and <strong>Intragastric Pressure (by ~10 <MathTex tex="\text{cmH}_2\text{O}" />)</strong>.
                </li>
                <li>
                  <em>Postoperative Myalgia:</em> Common in young, ambulatory females secondary to uncoordinated fasciculations.
                </li>
                <li>
                  <em>Anaphylaxis:</em> Highest incidence among all NMBAs (<strong>~11 per 100,000 administrations</strong>).
                </li>
                <li>
                  <em>Malignant Hyperthermia:</em> An obligate triggering agent.
                </li>
              </ul>
            </li>
            <li>
              <strong>Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Anticholinesterases (Neostigmine, Organophosphates):</em> Inhibit butyrylcholinesterase, <strong>prolonging suxamethonium block</strong>.
                </li>
                <li>
                  <em>Digoxin:</em> Enhances myocardial automaticity, predisposing to ventricular arrhythmias.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 8B */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Rocuronium Bromide
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Commercial Preparation:</strong> Aqueous solution containing <strong>10 mg/mL (50 mg in 5 mL)</strong> rocuronium bromide; formulated at <strong>pH 4.0</strong> for stability.
            </li>
            <li>
              <strong>Intubating Dose:</strong> <strong>0.6 mg/kg IV (<MathTex tex="2\times \text{ED}_{95}" />)</strong> for routine intubation (onset 90–120 seconds; duration 30–40 minutes);{' '}
              <strong>1.0 to 1.2 mg/kg IV (<MathTex tex="4\times \text{ED}_{95}" />)</strong> for Rapid Sequence Induction (onset <strong>60 seconds</strong>, duration <strong>60 minutes</strong>). Dosing in obesity{' '}
              <strong>must be based on Ideal Body Weight (IBW)</strong>.
            </li>
            <li>
              <strong>Pharmacokinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Distribution:</em> Highly polar; <MathTex tex="V_d = 0.20\text{ to }0.27\text{ L/kg}" />. Plasma protein binding is <strong>~10% to 30%</strong> (bound to albumin). Does not cross the blood-brain barrier or placenta.
                </li>
                <li>
                  <em>Metabolism:</em> <strong>Minimal hepatic metabolism (&lt;5%)</strong>; no active metabolites.
                </li>
                <li>
                  <em>Elimination:</em> Cleared primarily by <strong>hepatic uptake and biliary excretion (60% to 70% as parent drug)</strong>, with secondary{' '}
                  <strong>renal excretion (30% to 40%)</strong>. Clearance is 3.0 to 4.0 mL/kg/min; elimination half-life is <strong>70 to 90 minutes</strong>. Prolonged in hepatic cirrhosis due to expanded <MathTex tex="V_d" /> and reduced clearance.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacodynamics &amp; Adverse Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Adverse Effects:</em> <strong>Pain on injection</strong> in awake patients (due to acidic pH 4.0); mild vagolytic chronotropy at high doses (&gt;1.2 mg/kg). Prolonged ICU infusions (&gt;48 hours) can lead to <strong>Critical Illness Myopathy</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Sugammadex:</em> Forms a 1:1 inclusion complex that reverses neuromuscular blockade within 90 seconds.
                </li>
                <li>
                  <em>Volatile Anesthetics:</em> Decrease dose requirements and extend duration of action.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 8C */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Atracurium Besilate
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Commercial Preparation:</strong> Clear aqueous solution of <strong>10 mg/mL</strong> atracurium besilate (pH 3.25 to 3.65); stored at <strong>2°C to 8°C</strong>.{' '}
              <em>Precipitates if mixed with alkaline solutions such as thiopental</em>.
            </li>
            <li>
              <strong>Intubating Dose:</strong> <strong>0.5 to 0.6 mg/kg IV (<MathTex tex="2\text{ to }2.5\times \text{ED}_{95}" />)</strong> (intubating conditions achieved in 90–120 seconds; duration 30–45 minutes). Dosed on <strong>Ideal Body Weight (IBW)</strong>.
            </li>
            <li>
              <strong>Pharmacokinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Distribution:</em> Polar; <MathTex tex="V_d = 0.15\text{ to }0.18\text{ L/kg}" />. Protein binding is <strong>~15% to 82%</strong>.
                </li>
                <li>
                  <em>Metabolism (Organ-Independent):</em> Cleared simultaneously via two pathways:
                  <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <strong>Hofmann Elimination (60%):</strong> Spontaneous, non-enzymatic chemical degradation at 37°C and pH 7.4, producing{' '}
                      <strong>laudanosine and a monoquaternary acrylate</strong>. Accelerated by alkalosis and hyperthermia; delayed by acidosis and hypothermia.
                    </li>
                    <li>
                      <strong>Non-Specific Plasma Esterase Hydrolysis (40%):</strong> Cleaved by circulating non-specific esterases (distinct from butyrylcholinesterase) into a quaternary alcohol and acid.
                    </li>
                  </ol>
                </li>
                <li>
                  <em>Elimination:</em> Inactive metabolites are excreted renally and in bile. Elimination half-life is <strong>17 to 21 minutes</strong>; systemic clearance is{' '}
                  <strong>5.0 to 6.0 mL/kg/min</strong>. <strong>Non-cumulative in severe hepatic and renal failure</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacodynamics &amp; Adverse Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Histamine Release:</em> Bolus doses &gt;0.5–0.6 mg/kg given rapidly trigger non-immunologic mast-cell degranulation, causing cutaneous facial flushing, transient hypotension, tachycardia, and bronchospasm.
                </li>
                <li>
                  <em>Laudanosine Toxicity:</em> Laudanosine is a tertiary amine metabolite that crosses the blood-brain barrier; prolonged high-dose infusions in ICU patients can cause CNS excitation and epileptiform seizures.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 8D */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Cisatracurium Besilate
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Commercial Preparation:</strong> Aqueous solution containing <strong>2 mg/mL or 5 mg/mL</strong> cisatracurium besilate (pH 3.25 to 3.65); refrigerated at 2°C to 8°C.
            </li>
            <li>
              <strong>Intubating Dose:</strong> <strong>0.15 mg/kg IV (<MathTex tex="3\times \text{ED}_{95}" />)</strong> provides good-to-excellent intubating conditions in 120 seconds;{' '}
              <strong>0.20 mg/kg IV</strong> shortens onset to 90 seconds. Dosed on <strong>Ideal Body Weight (IBW)</strong>.
            </li>
            <li>
              <strong>Pharmacokinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Distribution:</em> <MathTex tex="V_d = 0.15\text{ L/kg}" />; protein binding is <strong>~15%</strong>.
                </li>
                <li>
                  <em>Metabolism:</em> <strong>Eliminated almost entirely (~77%) via Hofmann elimination</strong> into laudanosine; does not undergo esterase hydrolysis.
                </li>
                <li>
                  <em>Elimination:</em> Clearance is 5.0 mL/kg/min; elimination half-life is <strong>22 to 29 minutes</strong>. Completely organ-independent.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacodynamics &amp; Advantages:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Zero Histamine Release:</strong> 3- to 4-fold higher potency means fewer molecules are injected, avoiding the mast-cell degranulation threshold even at doses up to{' '}
                  <MathTex tex="8\times \text{ED}_{95}" />.
                </li>
                <li>
                  <strong>Lower Laudanosine Levels:</strong> Generates ~5-fold less laudanosine than atracurium, reducing neurotoxic risk during continuous ICU infusions.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 9 */}
      <section id="mr-sec-9" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Suxamethonium Apnoea &amp; Plasma Cholinesterase Genetics
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Pathophysiology
          </h5>
          <p>
            Occurs when an inability to hydrolyze suxamethonium at the physiological rate leads to prolonged paralysis lasting hours instead of minutes. It results from either a{' '}
            <strong>qualitative genetic enzyme mutation</strong> or a <strong>quantitative acquired deficiency</strong> of plasma butyrylcholinesterase (EC 3.1.1.8).
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Genetic Alleles &amp; Population Frequencies (Chromosome 3)
          </h5>
          <p>
            The enzyme is encoded by an autosomal locus on <strong>chromosome 3</strong>, with four major alleles:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong><MathTex tex="E_1^u" /> (Usual):</strong> Normal wild-type enzyme (~94–96% homozygous <MathTex tex="E_1^u:E_1^u" />).
            </li>
            <li>
              <strong><MathTex tex="E_1^a" /> (Atypical / Dibucaine-Resistant):</strong> Point mutation (aspartate replaced by glycine at codon 70); substrate affinity for suxamethonium is reduced 100-fold.
            </li>
            <li>
              <strong><MathTex tex="E_1^f" /> (Fluoride-Resistant):</strong> Point mutation conferring resistance to sodium fluoride inhibition.
            </li>
            <li>
              <strong><MathTex tex="E_1^s" /> (Silent):</strong> Complete absence of functional enzyme production.
            </li>
          </ol>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Genotype</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Population Frequency</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Dibucaine Number (DN) (% Inhibition)</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Fluoride Number (FN) (% Inhibition)</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Clinical Apnoea Duration</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold">
                    <MathTex tex="E_1^u : E_1^u" /> (Normal)
                  </td>
                  <td className="p-3.5">94% to 96%</td>
                  <td className="p-3.5">
                    <strong>75 to 85 (80)</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>55 to 65 (60)</strong>
                  </td>
                  <td className="p-3.5">Normal: 5 to 10 minutes</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <MathTex tex="E_1^u : E_1^a" /> (Heterozyg.)
                  </td>
                  <td className="p-3.5">1 in 25 (~4%)</td>
                  <td className="p-3.5">
                    <strong>50 to 65</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>45 to 55</strong>
                  </td>
                  <td className="p-3.5">Mild: 15 to 30 minutes</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <MathTex tex="E_1^a : E_1^a" /> (Homozygous)
                  </td>
                  <td className="p-3.5">1 in 2,800</td>
                  <td className="p-3.5">
                    <strong>15 to 25 (20)</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>20 to 30</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>Severe: 2 to 4 hours</strong>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <MathTex tex="E_1^f : E_1^f" />
                  </td>
                  <td className="p-3.5">1 in 150,000</td>
                  <td className="p-3.5">65 to 75</td>
                  <td className="p-3.5">
                    <strong>30 to 40</strong>
                  </td>
                  <td className="p-3.5">Moderate: 1 to 2 hours</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold">
                    <MathTex tex="E_1^s : E_1^s" /> (Silent)
                  </td>
                  <td className="p-3.5">1 in 100,000</td>
                  <td className="p-3.5">
                    <strong>0</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>0</strong>
                  </td>
                  <td className="p-3.5">
                    <strong>Profound: &gt;4 to 8 hours</strong>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. The Dibucaine Number (DN)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Definition:</strong> The{' '}
              <strong>
                percentage inhibition of plasma butyrylcholinesterase activity by the local anesthetic dibucaine (cinchocaine) at <MathTex tex="10^{-5}\text{ mol/L}" />
              </strong>
              .
            </li>
            <li>
              <em>Key Examiner Principle (April 2019 Report):</em>{' '}
              <strong>The Dibucaine Number reflects the QUALITATIVE GENETIC PHENOTYPE of the enzyme, NOT its concentration or quantity</strong>.
            </li>
            <li>
              <em>Acquired Deficiency Differential:</em> In hepatic cirrhosis, pregnancy, severe malnutrition, or renal failure, the absolute quantity of circulating enzyme falls, but the{' '}
              <strong>Dibucaine Number remains normal (DN = 80)</strong> because the remaining enzyme molecules are structurally wild-type.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Clinical Management Protocol
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Maintain Sedation and Mechanical Ventilation:</strong>{' '}
              <strong>Continue mechanical ventilation and intravenous sedation (e.g., propofol infusion)</strong> to prevent intraoperative awareness while paralyzed.
            </li>
            <li>
              <strong>Avoid Neostigmine:</strong> Anticholinesterases inhibit remaining butyrylcholinesterase activity, worsening the block.
            </li>
            <li>
              <strong>Serial TOF Monitoring:</strong> Monitor peripheral nerve responses until full recovery is confirmed quantitatively (TOF ratio <MathTex tex="\ge 0.90" />).
            </li>
            <li>
              <strong>Fresh Frozen Plasma (Controversial):</strong> FFP contains active pseudocholinesterase, but routine use is discouraged due to transfusion-related risks (TRALI, TACO, viral transmission); supportive ventilation until spontaneous resolution is standard.
            </li>
            <li>
              <strong>Post-Crisis Investigation:</strong> Collect blood for pseudocholinesterase phenotyping and Dibucaine Number testing after full recovery; screen immediate family members and issue a medical alert warning.
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 10 */}
      <section id="mr-sec-10" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          10. Malignant Hyperthermia (MH)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Pathophysiology &amp; Genetics
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>The Molecular Defect:</strong> An <strong>autosomal dominant pharmacogenetic disorder of skeletal muscle excitation-contraction coupling</strong>.
            </li>
            <li>
              <strong>Target Mutations:</strong> Primarily localized to the <strong>RYR1 gene on chromosome 19q13.1</strong>, which encodes the{' '}
              <strong>skeletal muscle ryanodine receptor type 1 calcium release channel</strong> (&gt;70% of cases).
            </li>
            <li>
              <strong>The Intracellular Crisis:</strong> Exposure to <strong>triggering agents (all halogenated volatile anesthetics and suxamethonium)</strong> causes uncontrolled, persistent opening of the mutated RYR1 channels, driving a{' '}
              <strong>500-fold increase in myoplasmic free calcium release from the sarcoplasmic reticulum</strong>.
            </li>
            <li>
              <strong>Hypermetabolism:</strong> Massive intracellular calcium triggers continuous actin-myosin cross-bridging and activates the SERCA{' '}
              <MathTex tex="\text{Ca}^{2+}\text{-ATPase}" /> pump. Cellular metabolism shifts to anaerobic pathways, generating{' '}
              <strong>uncontrolled heat, lactic acid, and carbon dioxide production, progressing to sarcolemmal lysis, rhabdomyolysis, and hyperkalemic arrest</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Clinical Presentation
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 880 355"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Chronological clinical spectrum of Malignant Hyperthermia progressing from Early Signs in minutes (rising ETCO2, tachycardia, masseter spasm) to Intermediate Signs at 15-30 min (hyperthermia, mixed acidosis, hyperkalemia) to Late Signs after 30-60 min (rhabdomyolysis, DIC, arrest)"
            >
              <defs>
                <marker id="mr-mh-arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
                </marker>
              </defs>

              <rect x="135" y="14" width="610" height="36" rx="8" fill="#1E3A8A" />
              <text x="440" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                CHRONOLOGICAL CLINICAL SPECTRUM OF MALIGNANT HYPERTHERMIA
              </text>

              {/* Timeline Horizontal Connectors */}
              <line x1="286" y1="90" x2="306" y2="90" stroke="#DC2626" strokeWidth="2.2" markerEnd="url(#mr-mh-arrow)" />
              <line x1="572" y1="90" x2="592" y2="90" stroke="#DC2626" strokeWidth="2.2" markerEnd="url(#mr-mh-arrow)" />

              {/* Early */}
              <rect x="20" y="70" width="264" height="266" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
              <rect x="20" y="70" width="264" height="38" rx="8" fill="#D97706" />
              <text x="152" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">EARLY SIGNS (Minutes)</text>
              <text x="34" y="132" fontSize="11" fontWeight="700" fill="#92400E">&bull; Rapid, unexplained rise in ETCO2</text>
              <text x="44" y="148" fontSize="10.5" fill="#475569">out of proportion to ventilation</text>
              <text x="44" y="164" fontSize="10.5" fontWeight="600" fill="#B45309">(earliest, most reliable sign)</text>
              <text x="34" y="192" fontSize="11" fill="#1E293B">&bull; Unexplained sinus tachycardia</text>
              <text x="44" y="208" fontSize="10.5" fill="#475569">&amp; tachypnea</text>
              <text x="34" y="236" fontSize="11" fill="#1E293B">&bull; Masseter Muscle Spasm</text>
              <text x="44" y="252" fontSize="10.5" fill="#475569">(jaw rigidity post-suxamethonium)</text>
              <text x="34" y="280" fontSize="11" fill="#1E293B">&bull; Generalized muscular rigidity</text>

              {/* Intermediate */}
              <rect x="308" y="70" width="264" height="266" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.6" />
              <rect x="308" y="70" width="264" height="38" rx="8" fill="#EA580C" />
              <text x="440" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">INTERMEDIATE (15&ndash;30 min)</text>
              <text x="322" y="132" fontSize="11" fontWeight="700" fill="#9A3412">&bull; Rapidly progressive hyperthermia</text>
              <text x="332" y="148" fontSize="10.5" fill="#475569">(+1&ndash;2&deg;C every 5&ndash;10 min; &gt;41&ndash;42&deg;C)</text>
              <text x="322" y="176" fontSize="11" fill="#1E293B">&bull; Profuse diaphoresis, mottled skin</text>
              <text x="322" y="204" fontSize="11" fill="#1E293B">&bull; Severe combined acidosis</text>
              <text x="332" y="220" fontSize="10.5" fill="#475569">(pH &lt;7.0, lactate &gt;10, BE &lt;&minus;15)</text>
              <text x="322" y="248" fontSize="11" fill="#1E293B">&bull; Peaked T-waves &amp; arrhythmias</text>
              <text x="332" y="264" fontSize="10.5" fill="#475569">from acute hyperkalemia</text>
              <text x="322" y="292" fontSize="11" fill="#1E293B">&bull; Generalized &ldquo;wooden&rdquo; rigidity</text>

              {/* Late */}
              <rect x="596" y="70" width="264" height="266" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
              <rect x="596" y="70" width="264" height="38" rx="8" fill="#DC2626" />
              <text x="728" y="94" textAnchor="middle" fontSize="12" fontWeight="700" fill="#FFFFFF">LATE SIGNS (&gt;30&ndash;60 min)</text>
              <text x="610" y="132" fontSize="11" fontWeight="700" fill="#991B1B">&bull; Gross rhabdomyolysis with</text>
              <text x="620" y="148" fontSize="10.5" fill="#475569">myoglobinuria (dark brown urine)</text>
              <text x="610" y="178" fontSize="11" fill="#1E293B">&bull; Massive serum CK elevation</text>
              <text x="620" y="194" fontSize="10.5" fill="#475569">(&gt;20,000&ndash;100,000 IU/L)</text>
              <text x="610" y="224" fontSize="11" fill="#1E293B">&bull; Disseminated Intravascular</text>
              <text x="620" y="240" fontSize="10.5" fill="#475569">Coagulation (DIC)</text>
              <text x="610" y="270" fontSize="11" fontWeight="700" fill="#B91C1C">&bull; Hyperkalemic cardiac arrest</text>
              <text x="620" y="286" fontSize="10.5" fill="#991B1B">&amp; multiorgan failure</text>
            </svg>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Diagnostic Evaluation
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intraoperative Evaluation:</strong> Serial blood gases show profound combined respiratory and metabolic acidosis (<MathTex tex="\text{PaCO}_2 > 8\text{ to }10\text{ kPa}" />, arterial pH &lt;7.15, <MathTex tex="\text{Base Excess} < -10\text{ mmol/L}" />, <MathTex tex="\text{Lactate} > 8\text{ to }10\text{ mmol/L}" />), alongside rapidly rising serum potassium, calcium, and creatinine kinase.
            </li>
            <li>
              <strong>Gold Standard Confirmatory Test:</strong>{' '}
              <strong>In Vitro Contracture Testing (IVCT / CHCT - Caffeine-Halothane Contracture Test)</strong> performed on a freshly biopsied viable muscle strip (vastus medialis or lateralis) at a specialized testing center.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Interpretation:</em> Exposure to 2% halothane and caffeine (2 mmol/L). A sustained isometric contracture of <MathTex tex="\ge 0.2\text{ g}" /> defines{' '}
                  <strong>Malignant Hyperthermia Susceptible (MHS)</strong>; contracture to only one agent defines Equivocal (MHE); absence of contracture to both defines Non-Susceptible (MHN).
                </li>
              </ul>
            </li>
            <li>
              <strong>Genetic Testing:</strong> Blood DNA screening for known pathogenic RYR1 and CACNA1S variants.
            </li>
          </ul>
        </div>

        <div className="space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Comprehensive Emergency Management Protocol
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 840 615"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Immediate 6-step emergency management protocol for Malignant Hyperthermia: Halt triggers and hyperventilate, Call for help, Administer IV Dantrolene 2.5 mg/kg, Active systemic cooling to 38.5 C, Metabolic and electrolyte resuscitation avoiding calcium channel blockers, and Post-crisis ICU stabilization"
            >
              <defs>
                <marker id="mr-mhem-red" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto">
                  <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#DC2626" />
                </marker>
              </defs>

              <rect x="170" y="14" width="500" height="36" rx="8" fill="#B91C1C" />
              <text x="420" y="37" textAnchor="middle" fontSize="13.5" fontWeight="700" fill="#FFFFFF" letterSpacing="0.5">
                IMMEDIATE EMERGENCY MANAGEMENT OF MH
              </text>

              {/* Step 1 */}
              <rect x="32" y="64" width="776" height="78" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
              <circle cx="62" cy="103" r="16" fill="#DC2626" />
              <text x="62" y="108" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">1</text>
              <text x="92" y="86" fontSize="12" fontWeight="700" fill="#B91C1C">HALT TRIGGERS &amp; HYPERVENTILATE</text>
              <text x="92" y="105" fontSize="11" fill="#1E293B">&bull; Turn off all volatile agents; cease suxamethonium immediately.</text>
              <text x="92" y="122" fontSize="11" fill="#1E293B">&bull; Hyperventilate with 100% O2 at max fresh gas flow (&gt;10&ndash;15 L/min); insert activated charcoal filters.</text>
              <line x1="420" y1="142" x2="420" y2="156" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-mhem-red)" />

              {/* Step 2 */}
              <rect x="32" y="162" width="776" height="56" rx="8" fill="#FFF7ED" stroke="#EA580C" strokeWidth="1.5" />
              <circle cx="62" cy="190" r="16" fill="#EA580C" />
              <text x="62" y="195" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">2</text>
              <text x="92" y="184" fontSize="12" fontWeight="700" fill="#C2410C">CALL FOR HELP &amp; DECLARE EMERGENCY</text>
              <text x="92" y="203" fontSize="11" fill="#1E293B">&bull; Inform surgical team to conclude surgery promptly; alert operating room staff &amp; bring MH cart.</text>
              <line x1="420" y1="218" x2="420" y2="232" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-mhem-red)" />

              {/* Step 3 */}
              <rect x="32" y="238" width="776" height="86" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
              <circle cx="62" cy="281" r="16" fill="#1D4ED8" />
              <text x="62" y="286" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">3</text>
              <text x="92" y="260" fontSize="12" fontWeight="700" fill="#1E3A8A">SPECIFIC PHARMACOTHERAPY (DANTROLENE SODIUM)</text>
              <text x="92" y="279" fontSize="11" fontWeight="700" fill="#1E293B">&bull; Administer IV Dantrolene 2.5 mg/kg bolus immediately; repeat 1 mg/kg q5&ndash;10 min until ETCO2 &amp; rigidity abate.</text>
              <text x="92" y="298" fontSize="11" fill="#1E40AF">&bull; Reconstitute EACH 20 mg vial with 60 mL sterile water ONLY (pH 9.5).</text>
              <line x1="420" y1="324" x2="420" y2="338" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-mhem-red)" />

              {/* Step 4 */}
              <rect x="32" y="344" width="776" height="68" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
              <circle cx="62" cy="378" r="16" fill="#0284C7" />
              <text x="62" y="383" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">4</text>
              <text x="92" y="366" fontSize="12" fontWeight="700" fill="#0369A1">ACTIVE SYSTEMIC COOLING</text>
              <text x="92" y="385" fontSize="11" fill="#1E293B">&bull; Infuse cold IV 0.9% saline (4&deg;C); lavage open cavities/bladder; surface ice to axillae, groin &amp; neck.</text>
              <text x="92" y="402" fontSize="11" fontWeight="700" fill="#0369A1">&bull; STOP active cooling at 38.5&deg;C to prevent iatrogenic hypothermia.</text>
              <line x1="420" y1="412" x2="420" y2="426" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-mhem-red)" />

              {/* Step 5 */}
              <rect x="32" y="432" width="776" height="94" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <circle cx="62" cy="479" r="16" fill="#D97706" />
              <text x="62" y="484" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">5</text>
              <text x="92" y="454" fontSize="12" fontWeight="700" fill="#B45309">METABOLIC &amp; ELECTROLYTE RESUSCITATION</text>
              <text x="92" y="473" fontSize="10.8" fill="#1E293B">&bull; Hyperkalemia: IV Calcium Chloride (10 mL 10%), 10 U insulin + 50 mL 50% Dextrose; Acidosis: NaHCO3 1&ndash;2 mmol/kg.</text>
              <text x="92" y="492" fontSize="10.8" fontWeight="700" fill="#B91C1C">&bull; Arrhythmias: Amiodarone or &beta;-blockers (STRICTLY AVOID Calcium Channel Blockers!). </text>
              <text x="92" y="511" fontSize="10.8" fill="#1E293B">&bull; Renal protection: Maintain urine output &gt;2 mL/kg/h via fluids and mannitol.</text>
              <line x1="420" y1="526" x2="420" y2="540" stroke="#DC2626" strokeWidth="2" markerEnd="url(#mr-mhem-red)" />

              {/* Step 6 */}
              <rect x="32" y="546" width="776" height="56" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <circle cx="62" cy="574" r="16" fill="#059669" />
              <text x="62" y="579" textAnchor="middle" fontSize="13" fontWeight="700" fill="#FFFFFF">6</text>
              <text x="92" y="568" fontSize="12" fontWeight="700" fill="#047857">POST-CRISIS STABILIZATION</text>
              <text x="92" y="587" fontSize="11" fill="#1E293B">&bull; Transfer to ICU; continue IV Dantrolene 1 mg/kg every 4&ndash;6 h for 24&ndash;48 h (recrudescence rate: 25%).</text>
            </svg>
          </div>

          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Dantrolene Sodium Science:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Class &amp; Presentation:</em> Hydantoin derivative presented in vials containing{' '}
                  <strong>20 mg dantrolene sodium, 3 g mannitol</strong> (to enhance water solubility and provide osmotic diuresis), and sodium hydroxide.
                </li>
                <li>
                  <em>Reconstitution Rules:</em> <strong>Must be reconstituted with 60 mL of sterile water ONLY</strong> (it precipitates if dissolved in saline or dextrose). The resulting solution has a{' '}
                  <strong>highly alkaline pH of 9.5</strong> and causes severe tissue necrosis if extravasated.
                </li>
                <li>
                  <em>Mechanism of Action:</em>{' '}
                  <strong>Specific allosteric antagonist of the RYR1 ryanodine receptor on the sarcoplasmic reticulum</strong>; halts intracellular calcium release without altering neuromuscular transmission or cardiac action potentials.
                </li>
                <li>
                  <em>Dosing Strategy:</em> Initial bolus of <strong>2.5 mg/kg IV</strong>, repeated at 1 mg/kg every 5 to 10 minutes up to a maximum ceiling of{' '}
                  <strong>10 mg/kg</strong> until hypermetabolism, tachycardia, and rigidity resolve.
                </li>
                <li>
                  <em>Recrudescence Threat:</em> <strong>Malignant hyperthermia recurs in ~25% of cases within 24 hours</strong>. Maintenance therapy with{' '}
                  <strong>IV dantrolene 1 mg/kg every 4 to 6 hours must be continued for at least 24 to 48 hours</strong> in an ICU.
                </li>
                <li>
                  <em>Drug Interaction Warning:</em>{' '}
                  <strong>Concomitant administration of Calcium Channel Blockers (verapamil, diltiazem) with dantrolene is strictly contraindicated</strong>, as it precipitates cardiovascular collapse and refractory hyperkalemia.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 11: MASTER COMPARISON MATRIX */}
      <section id="mr-sec-11" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          11. Master Comparison Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Metric / Property</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Suxamethonium</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Rocuronium</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Atracurium</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Cisatracurium</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Chemical Class</td>
                <td className="p-3.5 align-top">Dicholine ester</td>
                <td className="p-3.5 align-top">Mono-quaternary aminosteroid</td>
                <td className="p-3.5 align-top">Benzylisoquinolinium (10 isomers)</td>
                <td className="p-3.5 align-top">Purified 1R-cis, 1&apos;R-cis isomer</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Commercial Preparation</td>
                <td className="p-3.5 align-top">50 mg/mL solution (refrigerated 4°C)</td>
                <td className="p-3.5 align-top">10 mg/mL (50 mg/5 mL) aqueous solution (pH 4.0)</td>
                <td className="p-3.5 align-top">10 mg/mL solution (refrigerated 4°C, pH 3.5)</td>
                <td className="p-3.5 align-top">2 mg/mL or 5 mg/mL solution (refrigerated 4°C, pH 3.5)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  <MathTex tex="\text{ED}_{95}" />
                </td>
                <td className="p-3.5 align-top">0.3 mg/kg</td>
                <td className="p-3.5 align-top">0.3 mg/kg</td>
                <td className="p-3.5 align-top">0.23 mg/kg</td>
                <td className="p-3.5 align-top">0.05 mg/kg</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Intubating Dose</td>
                <td className="p-3.5 align-top">1.0–1.5 mg/kg</td>
                <td className="p-3.5 align-top">0.6 mg/kg (RSI: 1.0–1.2 mg/kg)</td>
                <td className="p-3.5 align-top">0.5–0.6 mg/kg</td>
                <td className="p-3.5 align-top">0.15–0.2 mg/kg</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Weight Basis (Obesity)</td>
                <td className="p-3.5 align-top">
                  <strong>Total Body Weight (TBW)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Ideal Body Weight (IBW)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Ideal Body Weight (IBW)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Ideal Body Weight (IBW)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Onset / Duration</td>
                <td className="p-3.5 align-top">
                  Onset: 30–45 s<br />Dur: 5–10 min
                </td>
                <td className="p-3.5 align-top">
                  Onset: 60–90 s<br />Dur: 30–45 min
                </td>
                <td className="p-3.5 align-top">
                  Onset: 90–120 s<br />Dur: 30–45 min
                </td>
                <td className="p-3.5 align-top">
                  Onset: 120–180 s<br />Dur: 45–60 min
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Metabolism</td>
                <td className="p-3.5 align-top">Rapid hydrolysis by plasma butyrylcholinesterase</td>
                <td className="p-3.5 align-top">Minimal hepatic metabolism (&lt;5%)</td>
                <td className="p-3.5 align-top">Spontaneous Hofmann elimination (60%) + non-specific esterases (40%)</td>
                <td className="p-3.5 align-top">Pure Hofmann elimination (~77%) to laudanosine; zero esterase cleavage</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Elimination</td>
                <td className="p-3.5 align-top">Renal (&lt;10% unchanged)</td>
                <td className="p-3.5 align-top">Biliary-hepatic (70%) + renal (30%)</td>
                <td className="p-3.5 align-top">Renal excretion of metabolites (&lt;10% parent unchanged)</td>
                <td className="p-3.5 align-top">Renal excretion of metabolites (&lt;5% parent unchanged)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Histamine Risk</td>
                <td className="p-3.5 align-top">Low direct release; high IgE anaphylaxis risk (~1:10,000)</td>
                <td className="p-3.5 align-top">Zero histamine release</td>
                <td className="p-3.5 align-top">Dose- and rate-dependent (&gt;2–3 &times; ED95, rapid push)</td>
                <td className="p-3.5 align-top">Zero histamine release</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Specific Reversal</td>
                <td className="p-3.5 align-top">Supportive care (FFP if apnoea)</td>
                <td className="p-3.5 align-top">
                  <strong>Sugammadex</strong>
                </td>
                <td className="p-3.5 align-top">Neostigmine + Glycopyrrolate (Sugammadex inactive)</td>
                <td className="p-3.5 align-top">Neostigmine + Glycopyrrolate (Sugammadex inactive)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PITFALLS */}
      <section id="mr-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          12. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Conflating Potency with Onset Time
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often write that rocuronium is &ldquo;more potent&rdquo; than atracurium because its onset is faster.
            </li>
            <li>
              <strong>The Fact:</strong>{' '}
              <strong>
                Rocuronium is LESS potent than atracurium (<MathTex tex="\text{ED}_{95} \approx 0.3\text{ mg/kg}" /> vs. <MathTex tex="0.23\text{ mg/kg}" />)
              </strong>
              . Emphasize <strong>Bowman&rsquo;s principle</strong>: low potency requires a higher milligram dose and more molecules. This generates a steeper plasma-to-biophase concentration gradient, driving rapid diffusion into the NMJ and faster onset of intubating conditions (60–90 seconds).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. <MathTex tex="\text{ED}_{95}" /> Definition Errors
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates often describe <MathTex tex="\text{ED}_{95}" /> as a variable parameter, quoting different values for elective intubation versus rapid sequence induction.
            </li>
            <li>
              <strong>The Fact:</strong>{' '}
              <strong>
                <MathTex tex="\text{ED}_{95}" /> is a fixed pharmacological measure of drug potency: the median dose required to achieve 95% depression of twitch height in 50% of the population
              </strong>
              . Intubating doses are clinical multiples of this fixed parameter (standard intubation = <strong><MathTex tex="2\text{ to }3\times \text{ED}_{95}" /></strong>; RSI = <strong><MathTex tex="4\times \text{ED}_{95}" /></strong>).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Atracurium Metabolism Misconceptions
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that atracurium is metabolized by pseudocholinesterase.
            </li>
            <li>
              <strong>The Fact:</strong> Atracurium is <strong>NOT metabolized by pseudocholinesterase (butyrylcholinesterase)</strong>. It breaks down via <strong>spontaneous, non-enzymatic Hofmann elimination (60%)</strong> and{' '}
              <strong>hydrolysis by non-specific, non-saturable plasma and tissue esterases (40%)</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misinterpreting the Dibucaine Number
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Describing the Dibucaine Number as a measure of enzyme level or quantity.
            </li>
            <li>
              <strong>The Fact:</strong> The Dibucaine Number reflects <strong>enzymatic quality (genetic phenotype), NOT enzyme concentration</strong>. In acquired liver disease, malnutrition, or pregnancy, enzyme quantity is decreased, but the Dibucaine Number remains normal (~80).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Dantrolene Preparation &amp; Reconstitution Failures
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates frequently think dantrolene comes as a prepared solution or suggest dissolving it in saline.
            </li>
            <li>
              <strong>The Fact:</strong> Dantrolene is an orange powder containing <strong>20 mg dantrolene and 3 g mannitol</strong>. It{' '}
              <strong>must be reconstituted with 60 mL of sterile water ONLY</strong>. It forms an alkaline solution (<strong>pH 9.5</strong>) that is highly irritant to tissues.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Suxamethonium Dosing in Elderly with CKD
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often assume that because older patients have a smaller volume of distribution, the suxamethonium intubation dose should be reduced.
            </li>
            <li>
              <strong>The Fact:</strong> <strong>Do NOT reduce the mg/kg intubating dose of suxamethonium in the elderly</strong>; reducing the dose leads to inadequate laryngeal relaxation and failed airway management. Note also that while pre-existing hyperkalemia (&gt;5.5 mmol/L) is a contraindication, stable CKD with normokalemia is not an absolute contraindication.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <MuscleRelaxantsPyqSection />
    </div>
  );
}
