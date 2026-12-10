import React from 'react';
import { MathTex } from './MathTex';
import { UterotonicsPyqSection } from './UterotonicsPyqSection';

export function UterotonicsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 25
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Uterotonics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ut-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Uterine Physiology
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Uterotonics</strong> (also termed <strong>oxytocic agents</strong>) are pharmacological drugs that selectively stimulate and augment the tone, frequency, and force of rhythmic or sustained contractions of the uterine myometrium.
          </p>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Fundamental Mechanism of Myometrial Contraction
          </h5>
          <p>
            Myometrial smooth muscle contraction is governed by the intracellular concentration of free ionized calcium (<MathTex tex="[\text{Ca}^{2+}]_i" />):
          </p>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Receptor Activation:</strong> Uterotonics bind to specific cell-surface <strong>G-protein-coupled receptors (GPCRs)</strong>—predominantly{' '}
              <strong>
                <MathTex tex="\text{G}_q" />-protein-coupled
              </strong>{' '}
              pathways (oxytocin receptors, <MathTex tex="\text{PGF}_{2\alpha}" /> receptors, <MathTex tex="\alpha_1" />-adrenoceptors, and{' '}
              <MathTex tex="5\text{-HT}_2" /> serotonergic receptors).
            </li>
            <li>
              <strong>Phosphoinositide Cascade:</strong> Receptor coupling activates <strong>Phospholipase C (PLC)</strong>, which cleaves membrane phosphatidylinositol 4,5-bisphosphate (<MathTex tex="\text{PIP}_2" />) into:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>
                    Inositol 1,4,5-trisphosphate (<MathTex tex="\text{IP}_3" />):
                  </strong>{' '}
                  Binds to ligand-gated calcium channels on the sarcoplasmic reticulum, triggering rapid efflux of stored <MathTex tex="\text{Ca}^{2+}" /> into the cytoplasm.
                </li>
                <li>
                  <strong>Diacylglycerol (DAG):</strong> Activates Protein Kinase C (PKC), modulating receptor sensitivity and membrane ion conductance.
                </li>
              </ul>
            </li>
            <li>
              <strong>Cross-Bridge Cycling:</strong> Elevated cytoplasmic <MathTex tex="\text{Ca}^{2+}" /> binds to <strong>calmodulin</strong>; this{' '}
              <strong>
                <MathTex tex="\text{Ca}^{2+}\text{-calmodulin complex}" />
              </strong>{' '}
              activates <strong>Myosin Light-Chain Kinase (MLCK)</strong>. MLCK phosphorylates the 20-kDa regulatory light chain of myosin, initiating cross-bridge cycling with actin filaments to generate tension and myometrial shortening.
            </li>
            <li>
              <strong>Local Amplification Loop:</strong> Activation of myometrial oxytocin receptors directly triggers the paracrine synthesis and release of <strong>endogenous prostaglandins and leukotrienes</strong>, amplifying and sustaining contractility.
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ut-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Uterotonic Agents
        </h4>
        <p>
          Uterotonic agents are classified into four distinct chemical and pharmacological groups:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 280"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of uterotonic agents into neurohypophysial hormones, synthetic oxytocin analogues, ergot alkaloids, and prostaglandin analogues"
          >
            <defs>
              <marker id="ut-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="210" y="6" width="420" height="36" rx="8" fill="#1E3A8A" />
            <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              CLASSIFICATION OF UTEROTONIC AGENTS
            </text>

            <line x1="420" y1="42" x2="420" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="112" y1="58" x2="728" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="112" y1="58" x2="112" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-cls-arr)" />
            <line x1="317" y1="58" x2="317" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-cls-arr)" />
            <line x1="523" y1="58" x2="523" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-cls-arr)" />
            <line x1="728" y1="58" x2="728" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-cls-arr)" />

            {/* Col 1 */}
            <rect x="14" y="78" width="196" height="190" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="14" y="78" width="196" height="44" rx="10" fill="#1D4ED8" />
            <text x="112" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">NEUROHYPOPHYSIAL</text>
            <text x="112" y="112" textAnchor="middle" fill="#DBEAFE" fontSize="10" fontWeight="700">HORMONES &amp; PEPTIDES</text>
            <text x="26" y="148" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Oxytocin (Syntocinon)</text>
            <text x="36" y="168" fill="#475569" fontSize="10.5">(Endogenous cyclic</text>
            <text x="36" y="184" fill="#475569" fontSize="10.5">nonapeptide hormone)</text>

            {/* Col 2 */}
            <rect x="219" y="78" width="196" height="190" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="219" y="78" width="196" height="44" rx="10" fill="#059669" />
            <text x="317" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">SYNTHETIC OXYTOCIN</text>
            <text x="317" y="112" textAnchor="middle" fill="#D1FAE5" fontSize="10" fontWeight="700">ANALOGUES</text>
            <text x="231" y="148" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Carbetocin</text>
            <text x="241" y="168" fill="#475569" fontSize="10.5">(Long-acting heat-stable</text>
            <text x="241" y="184" fill="#475569" fontSize="10.5">carba-analogue)</text>

            {/* Col 3 */}
            <rect x="425" y="78" width="196" height="190" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
            <rect x="425" y="78" width="196" height="44" rx="10" fill="#DC2626" />
            <text x="523" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">ERGOT ALKALOIDS</text>
            <text x="523" y="112" textAnchor="middle" fill="#FEE2E2" fontSize="10" fontWeight="700">DERIVATIVES</text>
            <text x="437" y="148" fill="#1E293B" fontSize="11" fontWeight="700">&bull; Ergometrine maleate</text>
            <text x="447" y="166" fill="#475569" fontSize="10">(5-HT&#x2082; / &alpha;&#x2081; agonist)</text>
            <text x="437" y="196" fill="#1E293B" fontSize="11" fontWeight="700">&bull; Fixed-Dose Combo:</text>
            <text x="447" y="214" fill="#334155" fontSize="10.5">&ndash; Syntometrine</text>
            <text x="453" y="230" fill="#475569" fontSize="10">(Oxytocin + Ergometrine)</text>

            {/* Col 4 */}
            <rect x="630" y="78" width="196" height="190" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <rect x="630" y="78" width="196" height="44" rx="10" fill="#D97706" />
            <text x="728" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">PROSTAGLANDIN</text>
            <text x="728" y="112" textAnchor="middle" fill="#FEF3C7" fontSize="10" fontWeight="700">ANALOGUES</text>
            <text x="642" y="144" fill="#92400E" fontSize="10.5" fontWeight="700">&bull; Prostaglandin F&#x2082;&alpha;:</text>
            <text x="652" y="160" fill="#1E293B" fontSize="10.5">&ndash; Carboprost</text>
            <text x="642" y="186" fill="#92400E" fontSize="10.5" fontWeight="700">&bull; Prostaglandin E&#x2081;:</text>
            <text x="652" y="202" fill="#1E293B" fontSize="10.5">&ndash; Misoprostol</text>
            <text x="642" y="228" fill="#92400E" fontSize="10.5" fontWeight="700">&bull; Prostaglandin E&#x2082;:</text>
            <text x="652" y="244" fill="#1E293B" fontSize="10.5">&ndash; Dinoprostone</text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ut-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Class-by-Class Pharmacology &amp; Drug Profiles
        </h4>

        {/* CLASS I */}
        <div className="space-y-6">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class I: Neurohypophysial Hormones &amp; Peptide Analogues
            </h5>
          </div>

          <div className="space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Oxytocin (Syntocinon)
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
              <svg
                viewBox="0 0 840 315"
                className="w-full max-w-3xl h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Oxytocin receptor signaling and pharmacodynamics: phosphoinositide cascade, paracrine amplification, and systemic off-target effects"
              >
                <defs>
                  <marker id="ut-oxy-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                  </marker>
                </defs>

                <rect x="175" y="6" width="490" height="36" rx="8" fill="#1E3A8A" />
                <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                  OXYTOCIN: RECEPTOR SIGNALING &amp; PHARMACODYNAMICS
                </text>

                <line x1="420" y1="42" x2="420" y2="54" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-oxy-arr)" />
                <rect x="180" y="56" width="480" height="34" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
                <text x="420" y="78" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">
                  Binds to myometrial G&#x71;-protein-coupled oxytocin receptors
                </text>

                <line x1="420" y1="90" x2="420" y2="106" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="145" y1="106" x2="695" y2="106" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="145" y1="106" x2="145" y2="122" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-oxy-arr)" />
                <line x1="420" y1="106" x2="420" y2="122" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-oxy-arr)" />
                <line x1="695" y1="106" x2="695" y2="122" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-oxy-arr)" />

                {/* Card 1 */}
                <rect x="14" y="126" width="262" height="178" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
                <rect x="14" y="126" width="262" height="36" rx="9" fill="#1D4ED8" />
                <text x="145" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">PHOSPHOINOSITIDE CASCADE</text>
                <text x="26" y="182" fill="#1E3A8A" fontSize="10.5" fontWeight="700">PLC-&beta; activation &rarr; &uarr;IP&#x2083; / &uarr;DAG</text>
                <text x="26" y="206" fill="#1E293B" fontSize="10.5">&bull; Intracellular Ca&sup2;&plus; release</text>
                <text x="26" y="226" fill="#1E293B" fontSize="10.5">&bull; MLCK phosphorylation</text>
                <text x="26" y="246" fill="#1E293B" fontSize="10.5">&bull; &uarr; Membrane excitability via</text>
                <text x="36" y="262" fill="#1E293B" fontSize="10.5">altered K&plus; permeability</text>

                {/* Card 2 */}
                <rect x="289" y="126" width="262" height="178" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
                <rect x="289" y="126" width="262" height="36" rx="9" fill="#059669" />
                <text x="420" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">PARACRINE AMPLIFICATION</text>
                <text x="301" y="188" fill="#1E293B" fontSize="11">Stimulates local intrauterine release of</text>
                <text x="301" y="208" fill="#065F46" fontSize="11" fontWeight="700">prostaglandins &amp; leukotrienes</text>
                <text x="301" y="232" fill="#1E293B" fontSize="11">that augment uterine contraction</text>
                <text x="301" y="250" fill="#1E293B" fontSize="11">amplitude and frequency.</text>

                {/* Card 3 */}
                <rect x="564" y="126" width="262" height="178" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
                <rect x="564" y="126" width="262" height="36" rx="9" fill="#DC2626" />
                <text x="695" y="149" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">SYSTEMIC OFF-TARGET EFFECTS</text>
                <text x="576" y="180" fill="#991B1B" fontSize="10.5" fontWeight="700">&bull; Vascular V&#x2081;&alpha; / Oxytocin Receptors:</text>
                <text x="586" y="198" fill="#1E293B" fontSize="10.5">Direct peripheral vasodilation &rarr;</text>
                <text x="586" y="214" fill="#DC2626" fontSize="10.5" fontWeight="600">Hypotension &amp; reflex tachycardia</text>
                <text x="576" y="240" fill="#991B1B" fontSize="10.5" fontWeight="700">&bull; Renal V&#x2082; Tubule Cross-Talk:</text>
                <text x="586" y="258" fill="#1E293B" fontSize="10.5">Antidiuresis &rarr; Water intoxication</text>
                <text x="586" y="274" fill="#1E293B" fontSize="10.5">&amp; hyponatremia (prolonged infusion)</text>
              </svg>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Chemical Structure &amp; Origin:</strong> A naturally occurring <strong>cyclic nonapeptide</strong> secreted by the magnocellular neurons of the paraventricular and supraoptic nuclei of the posterior pituitary gland. Commercial preparations are produced synthetically (free from contaminating vasopressin and animal proteins).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Direct Receptor Activation:</em> Binds selectively to{' '}
                    <strong>
                      <MathTex tex="\text{G}_q" />-protein-coupled oxytocin receptors
                    </strong>{' '}
                    on the uterine sarcolemma (receptor density increases dramatically throughout gestation under estrogenic influence). Receptor occupancy stimulates PLC-mediated <MathTex tex="\text{IP}_3" /> formation, mobilizing intracellular calcium and increasing sarcolemmal potassium permeability to decrease the resting membrane potential and elevate myometrial excitability.
                  </li>
                  <li>
                    <em>Autocrine/Paracrine Augmentation:</em> Directly stimulates intrauterine release of <strong>prostaglandins and leukotrienes</strong>, producing additive contractile activity.
                  </li>
                  <li>
                    <em>Receptor Cross-talk:</em> Shares 7 of its 9 amino acid residues with arginine vasopressin (AVP). At elevated circulating concentrations, it binds renal tubular{' '}
                    <strong>
                      vasopressin <MathTex tex="\text{V}_2" /> receptors
                    </strong>
                    , producing antidiuresis.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentation:</em> Clear aqueous solution for injection containing <strong>5 units/mL or 10 units/mL</strong>.
                  </li>
                  <li>
                    <em>Routine Prophylaxis (Cesarean Section / 3rd Stage of Labor):</em> <strong>2 to 5 International Units (IU) slow IV bolus</strong> (administered over <MathTex tex="\ge 30" /> seconds) following delivery of the infant, or <strong>5 to 10 IU IM</strong>.
                  </li>
                  <li>
                    <em>Postpartum Haemorrhage (PPH) Infusion Regimen:</em> Continuous infusion titrated at <strong>1.5 to 12 milliunits/min</strong>, or <strong>10 to 40 units diluted in 500–1000 mL crystalloid infused at 125 to 250 mL/hour</strong>.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Inactivated by chymotrypsin if swallowed orally. Following IV injection, onset occurs within <strong>30 to 45 seconds</strong> with a duration of ~1 hour; IM onset is 3 to 5 minutes (lasting 2–3 hours). Volume of distribution is ~0.2 L/kg. Extensively degraded by hepatic, renal, and placental <strong>oxytocinase enzymes</strong>; elimination half-life is <strong>1 to 7 minutes (mean 3–5 minutes)</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Rhythmic, coordinated uterine contractions at physiological doses; sustained tetanic contraction at higher doses, compressing intramyometrial spiral arterioles (the &ldquo;physiological ligatures&rdquo;) to arrest bleeding.
                  </li>
                  <li>Contraction of mammary myoepithelial cells to facilitate milk let-down.</li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular (Vasodilation &amp; Reflex Tachycardia):</em> Direct relaxation of vascular smooth muscle causes an immediate <strong>drop in systemic vascular resistance (SVR) and mean arterial pressure (MAP)</strong> within 30 seconds. In conscious patients, this triggers <strong>reflex sinus tachycardia and an elevation in cardiac output (by up to 1.5 L/min)</strong>. <em>In anesthetized or hypovolemic parturients, compensatory reflexes are blunted, risking cardiovascular collapse</em>.
                  </li>
                  <li>
                    <em>Electrocardiographic Aberrations:</em> Transient <strong>QT-interval prolongation and T-wave flattening/inversion</strong>, reflecting altered ventricular repolarization and reduced subendocardial perfusion secondary to hypotension.
                  </li>
                  <li>
                    <em>Renal &amp; Electrolyte (Water Intoxication):</em> Prolonged, high-dose infusions (&gt;20–40 mU/min) combined with hypotonic fluid administration stimulate renal tubular water reabsorption via vasopressin <MathTex tex="\text{V}_2" /> cross-talk, precipitating <strong>acute dilutional hyponatremia, fluid overload, cerebral edema, seizures, and coma</strong>.
                  </li>
                  <li>
                    <em>Uterine Hyperstimulation:</em> Excessive dosing during labor can induce uterine tetany, hypertonus, and rupture, causing fetal asphyxia.
                  </li>
                  <li>
                    <em>Immunological:</em> Anaphylactoid and IgE-mediated hypersensitivity reactions.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Suxamethonium:</em> Oxytocin alters the neuromuscular action of suxamethonium, <strong>attenuating fasciculations and increasing suxamethonium dose requirements</strong>.
                  </li>
                  <li>
                    <em>Incompatibility with Blood Products:</em> Inactivated if run through the same IV line as blood or fresh frozen plasma due to circulating plasma oxytocinase.
                  </li>
                  <li>
                    <em>Sympathomimetics (Ephedrine / Ergot Alkaloids):</em> Co-administration with ephedrine or ergometrine can precipitate an acute hypertensive crisis.
                  </li>
                  <li>
                    <em>Volatile Anesthetics:</em> Halogenated vapors produce dose-dependent myometrial relaxation, competitively attenuating oxytocin-mediated uterine contractility.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS II */}
        <div className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class II: Synthetic Oxytocin Analogues
            </h5>
          </div>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Carbetocin (Pabal / Duratocin)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Chemical Structure &amp; Origin:</strong> A long-acting <strong>synthetic carba-analogue of human oxytocin</strong>. Modifying the disulfide bridge and substituting a methyl group onto the terminal amine renders it resistant to enzymatic cleavage by oxytocinases.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Selectively binds to myometrial <MathTex tex="\text{G}_q" />-protein-coupled oxytocin receptors, initiating PLC activation, <MathTex tex="\text{IP}_3" /> generation, and sustained intracellular calcium influx.
                  </li>
                  <li>
                    Exhibits a <strong>duration of action 4 to 7 times longer than oxytocin</strong>, providing sustained rhythmic contractions and elevated baseline uterine tone without the need for an intravenous infusion.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentation:</em> Clear aqueous solution of <strong>100 mcg/mL</strong>; uniquely formulated as a <strong>heat-stable solution</strong> (retains stability for up to 3 years at temperatures &lt;30°C, removing cold-chain storage dependency).
                  </li>
                  <li>
                    <em>Clinical Dosage:</em> Administered as a <strong>single, slow IV bolus of 100 mcg (over <MathTex tex="\ge 1" /> minute)</strong> or <strong>100 mcg IM</strong> immediately following delivery of the infant via Cesarean section. <strong>Subsequent repeated bolus doses should NOT be administered</strong>.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Bioavailability after IM injection is <strong>77%</strong> with peak plasma concentrations achieved at <strong>30 minutes</strong>. Volume of distribution is <strong>22 L</strong>. Elimination half-life is <strong>33 minutes following IV administration and 55 minutes following IM injection</strong> (compared to 3–5 minutes for oxytocin). Less than 1% is excreted unchanged in urine.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong> Prolonged myometrial contraction and prevention of uterine atony in primary postpartum hemorrhage.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular:</em> Peripheral vasodilation with transient hypotension, reflex tachycardia, and flushing (comparable to oxytocin).
                  </li>
                  <li>
                    <em>Gastrointestinal:</em> Nausea (high incidence), emesis, and abdominal cramping.
                  </li>
                  <li>
                    <em>Central Nervous System:</em> Tremor, dizziness, and headache.
                  </li>
                  <li>
                    <em>Electrolyte / Renal:</em> Cross-reacts with vasopressin <MathTex tex="\text{V}_2" /> receptors, causing water retention; rapid infusion of free water can precipitate acute hyponatremia.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Halogenated Volatile Anesthetics:</em> Potentiate myometrial atony, blunting carbetocin&apos;s uterotonic response.
                  </li>
                  <li>
                    <em>Concomitant Uterotonics:</em> Repeated carbetocin dosing is contraindicated; if uterine atony persists, escalate to alternative classes (ergometrine, carboprost).
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS III */}
        <div className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class III: Ergot Alkaloid Derivatives
            </h5>
          </div>

          <div className="space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Ergometrine Maleate (and Syntometrine)
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
              <svg
                viewBox="0 0 820 285"
                className="w-full max-w-3xl h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Ergometrine smooth muscle vasospasm and tonicity via 5-HT2 and alpha-1 receptors"
              >
                <defs>
                  <marker id="ut-erg-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                    <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                  </marker>
                </defs>

                <rect x="175" y="6" width="470" height="36" rx="8" fill="#1E3A8A" />
                <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                  ERGOMETRINE: SMOOTH MUSCLE VASOSPASM &amp; TONICITY
                </text>

                <line x1="410" y1="42" x2="410" y2="54" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-erg-arr)" />
                <rect x="110" y="56" width="600" height="44" rx="8" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                <text x="410" y="75" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">
                  Dual partial / full agonist activity at myometrial &amp; vascular
                </text>
                <text x="410" y="92" textAnchor="middle" fill="#B45309" fontSize="11.5" fontWeight="700">
                  5-HT&#x2082; serotonergic and &alpha;&#x2081;-adrenergic receptors
                </text>

                <line x1="410" y1="100" x2="410" y2="116" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="205" y1="116" x2="615" y2="116" stroke="#1E3A8A" strokeWidth="2" />
                <line x1="205" y1="116" x2="205" y2="132" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-erg-arr)" />
                <line x1="615" y1="116" x2="615" y2="132" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ut-erg-arr)" />

                {/* Myometrial */}
                <rect x="14" y="136" width="382" height="138" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
                <rect x="14" y="136" width="382" height="34" rx="10" fill="#059669" />
                <text x="205" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">MYOMETRIAL ACTIONS</text>
                <text x="28" y="192" fill="#1E293B" fontSize="11">&bull; Induces non-physiological, sustained tetanic contractions</text>
                <text x="38" y="208" fill="#475569" fontSize="10.5">(loss of resting uterine relaxation).</text>
                <text x="28" y="230" fill="#1E293B" fontSize="11">&bull; Constricts intramyometrial sinuses to control PPH.</text>
                <text x="28" y="254" fill="#065F46" fontSize="11" fontWeight="700">&bull; Onset ~1 min (IV) / 5 min (IM); lasts 3&ndash;6 hours.</text>

                {/* Vascular Systemic */}
                <rect x="424" y="136" width="382" height="138" rx="10" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.6" />
                <rect x="424" y="136" width="382" height="34" rx="10" fill="#DC2626" />
                <text x="615" y="158" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">VASCULAR SYSTEMIC ACTIONS</text>
                <text x="438" y="192" fill="#1E293B" fontSize="11">&bull; Intense generalized arterial vasoconstriction</text>
                <text x="448" y="208" fill="#991B1B" fontSize="11" fontWeight="600">&rarr; Acute, severe elevation of SVR, BP &amp; CVP.</text>
                <text x="438" y="230" fill="#1E293B" fontSize="11">&bull; Coronary artery vasospasm &rarr; Myocardial ischemia/MI.</text>
                <text x="438" y="254" fill="#DC2626" fontSize="11" fontWeight="700">&bull; Contraindicated in Pre-eclampsia &amp; Hypertension.</text>
              </svg>
            </div>

            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Chemical Structure &amp; Origin:</strong> A semi-synthetic amine alkaloid derived from the fungus <em>Claviceps purpurea</em>, structurally related to lysergic acid diethylamide (LSD).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Acts as a potent partial agonist/agonist at{' '}
                    <strong>
                      <MathTex tex="\alpha_1" />-adrenoceptors and <MathTex tex="5\text{-HT}_2" /> serotonergic receptors
                    </strong>{' '}
                    in smooth muscle.
                  </li>
                  <li>
                    Produces <strong>continuous, sustained tetanic contractions</strong> of both the upper and lower uterine segments without rhythmic relaxation phases, closing myometrial sinuses.
                  </li>
                  <li>
                    Directly stimulates dopamine <MathTex tex="\text{D}_2" /> receptors in the chemoreceptor trigger zone (CTZ), causing emesis.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentation:</em> Ampoules containing <strong>500 mcg/mL (0.5 mg/mL)</strong> ergometrine maleate.
                  </li>
                  <li>
                    <em>Syntometrine:</em> Fixed-dose combination containing <strong>5 units oxytocin + 500 mcg ergometrine per 1 mL</strong> (combines the rapid onset of oxytocin with the prolonged duration of ergometrine).
                  </li>
                  <li>
                    <em>Clinical Dosage:</em> <strong>500 mcg IM</strong>, or in life-threatening emergencies, <strong>125 to 250 mcg slow IV injection</strong> (titrated cautiously).
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Onset occurs within <strong>1 minute after IV injection and 5 to 7 minutes after IM injection</strong>; duration of action lasts <strong>3 to 6 hours</strong>. Volume of distribution is <strong>1.04 L/kg</strong>. Extensively metabolized by hepatic hydroxylation and glucuronide conjugation, with active elimination via bile and urine. Elimination half-life is <strong>30 to 120 minutes</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong> Second-line management of refractory uterine atony and life-threatening postpartum hemorrhage.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular (Vasoconstrictive Surge):</em> Systemic <MathTex tex="\alpha_1" />- and <MathTex tex="5\text{-HT}_2" />-mediated vasoconstriction triggers a <strong>dramatic rise in systemic vascular resistance, pulmonary artery pressure, and central venous pressure</strong>. This can precipitate <strong>acute left ventricular strain, flash pulmonary edema, intracerebral hemorrhage, and strokes</strong>.
                  </li>
                  <li>
                    <em>Coronary Vasospasm:</em> Induces direct coronary arterial vasoconstriction, potentially precipitating acute angina, myocardial ischemia, arrhythmias, or myocardial infarction.
                  </li>
                  <li>
                    <em>Gastrointestinal:</em> High incidence of severe nausea, retching, and projectile vomiting via direct CTZ <MathTex tex="\text{D}_2" /> receptor stimulation.
                  </li>
                  <li>
                    <em>Central Nervous System:</em> Pounding throbbing headache, tinnitus, and dizziness.
                  </li>
                  <li>
                    <em>Endocrine:</em> Suppresses anterior pituitary prolactin release, <strong>inhibiting lactation</strong>.
                  </li>
                  <li>
                    <em>Contraindications:</em> <strong>Strictly contraindicated in pre-eclampsia, eclampsia, chronic hypertension, coronary artery disease, and severe peripheral vascular disease</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Sympathomimetics / Vasopressors (Ephedrine, Phenylephrine):</em> Extreme synergistic vasoconstriction; can precipitate fatal hypertensive encephalopathy and intracranial hemorrhage.
                  </li>
                  <li>
                    <em>CYP3A4 Inhibitors (Macrolides, Azoles, Protease Inhibitors):</em> Inhibit hepatic metabolism, causing toxicity and severe peripheral ergotism.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS IV */}
        <div className="space-y-6 pt-6 border-t border-[#D59F0F]/25">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 px-5 py-3.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Class IV: Prostaglandin Analogues
            </h5>
          </div>

          {/* 4. Carboprost */}
          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              4. Carboprost Tromethamine (15-Methyl <MathTex tex="\text{PGF}_{2\alpha}" /> / Hemabate)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Chemical Structure &amp; Origin:</strong> A synthetic methylated analogue of natural <strong>prostaglandin <MathTex tex="\text{F}_{2\alpha}" /></strong>. The addition of a methyl group at the C-15 position inhibits 15-hydroxyprostaglandin dehydrogenase oxidation, extending its biological half-life relative to endogenous <MathTex tex="\text{PGF}_{2\alpha}" />. Formulated as a tromethamine salt with <strong>benzyl alcohol (9.45 mg/mL)</strong> as a preservative.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Binds to <strong><MathTex tex="\text{FP}" /> prostanoid receptors</strong> (coupled to <MathTex tex="\text{G}_q" /> proteins) across the myometrium, activating PLC, generating <MathTex tex="\text{IP}_3" />, and driving massive intracellular calcium release.
                  </li>
                  <li>
                    Induces strong, coordinated myometrial contractions and elevates resting basal uterine tone, compressing bleeding vessels in uterine atony.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentation:</em> Clear, colorless solution containing <strong>carboprost tromethamine equivalent to 250 mcg of carboprost per 1 mL</strong>.
                  </li>
                  <li>
                    <em>Clinical Dosage:</em> <strong>250 mcg deep IM injection</strong> or <strong>direct intramyometrial injection</strong> by the obstetrician. May be repeated every <strong>15 to 90 minutes</strong> according to clinical response.
                  </li>
                  <li>
                    <em>Dose Ceiling:</em> <strong>Maximum cumulative dose must not exceed 2 mg (8 doses of 250 mcg)</strong>. Uterine tone improves and hemorrhage typically slows within <strong>15 to 45 minutes</strong>.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Peak plasma concentrations (2060 pg/mL) occur <strong>30 minutes</strong> after deep IM injection, falling to 770 pg/mL at 2 hours. Extensively metabolized in the lungs and liver via omega- and beta-oxidation into three major metabolites; <strong>80% is excreted in urine within 5 to 10 hours</strong>. Less than 1% of unchanged drug is cleared renally.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong> Third-line agent for the control of severe postpartum hemorrhage refractory to oxytocin and ergometrine.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Gastrointestinal (Very Common):</em> Widespread smooth muscle stimulation causes <strong>watery diarrhea in ~66% of patients and nausea/vomiting in ~33%</strong>.
                  </li>
                  <li>
                    <em>Respiratory (Severe Bronchoconstriction):</em> <MathTex tex="\text{FP}" /> receptor activation on bronchial smooth muscle causes <strong>intense bronchospasm, ventilation-perfusion mismatch, coughing, dyspnea, and acute hypoxia</strong>. <em>Contraindicated in patients with active bronchial asthma</em>.
                  </li>
                  <li>
                    <em>Thermoregulatory (Carboprost Pyrexia):</em> Causes a transient rise in core body temperature (&gt;1–2°C) in <strong>~12% of patients</strong>, mediated by hypothalamic thermoregulatory resetting (must not be confused with chorioamnionitis or puerperal sepsis). Cutaneous flushing occurs in 7%.
                  </li>
                  <li>
                    <em>Cardiovascular:</em> Hypertension and transient rises in pulmonary vascular resistance (PVR).
                  </li>
                  <li>
                    <em>Toxicity Warning (Neonatal Gasping Syndrome):</em> The preservative <strong>benzyl alcohol</strong> causes toxicity if transferred to neonates, characterized by metabolic acidosis, gasping respirations, convulsions, and cardiovascular collapse.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Oxytocin and Ergometrine:</em> Pharmacodynamically additive; lower doses are often required to achieve hemostatic tone.
                  </li>
                  <li>
                    <em>Beta-2 Adrenoceptor Agonists (Salbutamol, Terbutaline):</em> Physiologically antagonize carboprost-induced uterine contractions and bronchospasm.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 5. Misoprostol */}
          <div className="space-y-4 pt-5 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              5. Misoprostol (Cytotec)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Chemical Structure &amp; Origin:</strong> A synthetic, orally active methyl ester analogue of <strong>prostaglandin <MathTex tex="\text{E}_1" /> (<MathTex tex="\text{PGE}_1" />)</strong>.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Acts as an agonist at <strong>prostanoid <MathTex tex="\text{EP}_1, \text{EP}_2, \text{EP}_3" /> receptors</strong> on myometrial smooth muscle. Activation of <MathTex tex="\text{EP}_1/\text{EP}_3" /> (coupled to <MathTex tex="\text{G}_q/\text{G}_i" />) stimulates intracellular calcium release and inhibits adenylyl cyclase, producing sustained myometrial contraction and cervical softening.
              </li>
              <li>
                <strong>Usage and Clinical Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Commercial Presentation:</em> Scored tablets containing <strong>100 mcg or 200 mcg</strong> misoprostol.
                  </li>
                  <li>
                    <em>PPH Prophylaxis &amp; Treatment:</em> <strong>600 to 800 mcg administered sublingually, orally, or rectally (800–1000 mcg)</strong>. Sublingual administration provides the most rapid uptake and highest bioavailability.
                  </li>
                  <li>
                    <em>Pharmacokinetics:</em> Rapidly absorbed from mucosal surfaces and de-esterified via first-pass metabolism to active <strong>misoprostol acid</strong>. Highly stable at ambient room temperature (valuable in low-resource settings).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Intended Effects:</strong> Uterine tone augmentation, PPH prevention, medical termination of pregnancy, and cervical ripening.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Hyperpyrexia &amp; Rigors:</em> Pronounced, dose-dependent shivering and shivering-induced pyrexia (often exceeding 40°C with high sublingual doses).
                  </li>
                  <li>
                    <em>Gastrointestinal:</em> Abdominal cramping, nausea, vomiting, and severe diarrhea.
                  </li>
                  <li>
                    <em>Cardiovascular:</em> Peripheral vasodilation and transient hypotension.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Magnesium-Containing Antacids:</em> Co-administration worsens the incidence and severity of misoprostol-induced diarrhea.
                  </li>
                  <li>
                    <em>Oxytocin:</em> Synergistic uterine hypertonus.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* Contraindications A-B-C-D-E */}
          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
            <p className="font-semibold text-[#D59F0F]">
              Contraindications Matching: &ldquo;A-B-C-D-E&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>A</strong>sthma <MathTex tex="\rightarrow" /> Avoid <strong>Carboprost</strong> (intense bronchospasm via <MathTex tex="\text{FP}" /> receptors)
              </li>
              <li>
                <strong>B</strong>lood pressure / Pre-eclampsia <MathTex tex="\rightarrow" /> Avoid <strong>Ergometrine</strong> (severe vasoconstriction &amp; stroke risk)
              </li>
              <li>
                <strong>C</strong>old chain absent <MathTex tex="\rightarrow" /> Choose <strong>Carbetocin</strong> (heat-stable for 3 years at &lt;30°C) or <strong>Misoprostol</strong>
              </li>
              <li>
                <strong>D</strong>ilutional hyponatremia / Water intoxication <MathTex tex="\rightarrow" /> Monitor high-dose <strong>Oxytocin</strong> infusions (renal <MathTex tex="\text{V}_2" /> antidiuretic effect)
              </li>
              <li>
                <strong>E</strong>xtreme hypovolemia / Fixed cardiac output <MathTex tex="\rightarrow" /> Avoid rapid IV boluses of <strong>Oxytocin</strong> (profound peripheral vasodilation &amp; cardiovascular collapse)
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER COMPARISON MATRIX */}
      <section id="ut-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Comparison Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Metric / Property</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Oxytocin (Syntocinon)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Carbetocin (Pabal)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Ergometrine Maleate</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Carboprost (Hemabate)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Misoprostol (Cytotec)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Chemical Class</td>
                <td className="p-3.5 align-top">Cyclic nonapeptide</td>
                <td className="p-3.5 align-top">Synthetic carba-analogue of oxytocin</td>
                <td className="p-3.5 align-top">Amine ergot alkaloid derivative</td>
                <td className="p-3.5 align-top">Synthetic <MathTex tex="\text{PGF}_{2\alpha}" /> analogue (tromethamine)</td>
                <td className="p-3.5 align-top">Synthetic <MathTex tex="\text{PGE}_1" /> analogue</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary Target Receptor</td>
                <td className="p-3.5 align-top">Myometrial Oxytocin GPCR (<MathTex tex="\text{G}_q/\text{PLC}/\text{IP}_3" />)</td>
                <td className="p-3.5 align-top">Myometrial Oxytocin GPCR (<MathTex tex="\text{G}_q/\text{PLC}/\text{IP}_3" />)</td>
                <td className="p-3.5 align-top"><MathTex tex="5\text{-HT}_2" /> and <MathTex tex="\alpha_1" />-adrenergic GPCRs</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{FP}" /> prostanoid receptors (<MathTex tex="\text{G}_q/\text{PLC}/\text{IP}_3" />)</td>
                <td className="p-3.5 align-top"><MathTex tex="\text{EP}_1 / \text{EP}_3" /> prostanoid receptors (<MathTex tex="\text{G}_q/\text{G}_i" />)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clinical Dose</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Bolus: 2–5 IU slow IV</li>
                    <li>Infusion: 1.5–12 mU/min</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  100 mcg slow IV or IM (single dose ONLY; no repeat)
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>500 mcg IM</li>
                    <li>125–250 mcg slow IV</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  250 mcg deep IM or intramyometrial (max: 2 mg)
                </td>
                <td className="p-3.5 align-top">
                  600–800 mcg sublingual, oral, or rectal
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Route of Choice</td>
                <td className="p-3.5 align-top">IV (slow bolus/infusion) or IM</td>
                <td className="p-3.5 align-top">IV (over <MathTex tex="\ge 1" /> min) or IM</td>
                <td className="p-3.5 align-top">IM (IV restricted to emergencies)</td>
                <td className="p-3.5 align-top">Deep IM or intramyometrial (IV contraindicated)</td>
                <td className="p-3.5 align-top">Sublingual, oral, rectal</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Onset / Peak</td>
                <td className="p-3.5 align-top">Onset: &lt;30–45 s (IV); 3–5 min (IM)</td>
                <td className="p-3.5 align-top">Onset: ~1–2 min (IV); peak: 30 min (IM)</td>
                <td className="p-3.5 align-top">Onset: 1 min (IV); 5–7 min (IM)</td>
                <td className="p-3.5 align-top">Onset: 15–45 min; peak: 30 min</td>
                <td className="p-3.5 align-top">Onset: 8–15 min (sublingual); 30 min PO</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clinical Duration</td>
                <td className="p-3.5 align-top">30–60 min (<MathTex tex="t_{1/2}" />: 1–7 min)</td>
                <td className="p-3.5 align-top">4–6 hours (<MathTex tex="t_{1/2}" />: 33–55 min)</td>
                <td className="p-3.5 align-top">3 to 6 hours (<MathTex tex="t_{1/2}" />: 30–120 min)</td>
                <td className="p-3.5 align-top">2 to 4 hours</td>
                <td className="p-3.5 align-top">3 to 4 hours</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary SVR &amp; BP Effect</td>
                <td className="p-3.5 align-top">
                  <strong>Vasodilation / Marked Hypotension &amp; Reflex Tachycardia</strong>
                </td>
                <td className="p-3.5 align-top">Vasodilation / Moderate hypotension &amp; reflex tachycardia</td>
                <td className="p-3.5 align-top">
                  <strong>Severe Vasoconstriction: ↑SVR, ↑BP, ↑CVP, Coronary spasm</strong>
                </td>
                <td className="p-3.5 align-top">Transient hypertension; ↑PVR</td>
                <td className="p-3.5 align-top">Mild vasodilation; minimal BP impact</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Respiratory Impact</td>
                <td className="p-3.5 align-top">Nil direct effect</td>
                <td className="p-3.5 align-top">Nil direct effect</td>
                <td className="p-3.5 align-top">Nil direct effect</td>
                <td className="p-3.5 align-top">
                  <strong>Severe Bronchospasm</strong> (<MathTex tex="\text{FP}" /> activation)
                </td>
                <td className="p-3.5 align-top">Dyspnea (rare)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">GI Toxicity</td>
                <td className="p-3.5 align-top">Negligible (no effect on LOS pressure)</td>
                <td className="p-3.5 align-top">Nausea &amp; vomiting common</td>
                <td className="p-3.5 align-top">
                  <strong>Profound vomiting</strong> (<MathTex tex="\text{D}_2" /> CTZ stimulation)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Severe watery diarrhea (66%), vomiting (33%)</strong>
                </td>
                <td className="p-3.5 align-top">Diarrhea, abdominal cramps, nausea</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Temperature</td>
                <td className="p-3.5 align-top">Nil effect</td>
                <td className="p-3.5 align-top">Chills / tremor</td>
                <td className="p-3.5 align-top">Nil effect</td>
                <td className="p-3.5 align-top">
                  <strong>Transient pyrexia (12%) &amp; flushing (7%)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Marked shivering &amp; high pyrexia (&gt;40°C)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Electrolyte / Renal Hazard</td>
                <td className="p-3.5 align-top">
                  <strong>Water intoxication &amp; Hyponatremia (<MathTex tex="\text{V}_2" />)</strong>
                </td>
                <td className="p-3.5 align-top">Mild antidiuretic effect (<MathTex tex="\text{V}_2" /> activation)</td>
                <td className="p-3.5 align-top">Nil</td>
                <td className="p-3.5 align-top">Nil</td>
                <td className="p-3.5 align-top">Nil</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Major Contraindications</td>
                <td className="p-3.5 align-top">Uncorrected hypovolemia (blunted reflexes)</td>
                <td className="p-3.5 align-top">Cardiovascular disease, hypovolemia</td>
                <td className="p-3.5 align-top">
                  <strong>Pre-eclampsia, Hypertension, IHD, PVD</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Active Bronchial Asthma, severe renal or cardiac disease</strong>
                </td>
                <td className="p-3.5 align-top">Known prostaglandin hypersensitivity</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: PITFALLS */}
      <section id="ut-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Omitting the Intracellular Secondary Messenger Cascade
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that uterotonics &ldquo;increase calcium&rdquo; without detailing the specific receptors and intracellular mechanics involved.
            </li>
            <li>
              <strong>The Model Fact:</strong> High-scoring answers must identify the exact{' '}
              <strong>
                <MathTex tex="\text{G}_q" />-protein-coupled pathways, Phospholipase C (PLC) activation, membrane <MathTex tex="\text{PIP}_2" /> cleavage into <MathTex tex="\text{IP}_3" /> and DAG, sarcoplasmic reticulum <MathTex tex="\text{Ca}^{2+}" /> release, and <MathTex tex="\text{Ca}^{2+}\text{-calmodulin}" /> activation of Myosin Light-Chain Kinase (MLCK)
              </strong>
              .
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Neglecting Paracrine Amplification of Oxytocin
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates routinely describe direct oxytocin receptor binding but fail to mention that oxytocin <strong>triggers local, paracrine synthesis and release of prostaglandins and leukotrienes</strong>, which are critical for augmenting contractions.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Distinguish Hemodynamic Profiles of Oxytocin vs. Ergometrine
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Candidates frequently confuse oxytocin and ergometrine, attributing systemic hypertension and vasoconstriction to oxytocin.
            </li>
            <li>
              <strong>The Model Fact:</strong> <strong>Oxytocin is a direct vascular smooth muscle relaxant that causes acute hypotension and reflex tachycardia</strong>. Conversely,{' '}
              <strong>
                ergometrine is an intense <MathTex tex="\alpha_1" />- and <MathTex tex="5\text{-HT}_2" />-mediated arterial vasoconstrictor that causes severe hypertension, elevated CVP, and coronary artery vasospasm
              </strong>{' '}
              (strictly contraindicated in pre-eclampsia).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misunderstanding the &ldquo;Second Dose&rdquo; Hemodynamic Tachyphylaxis of Oxytocin
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Few candidates recognize that the <strong>hemodynamic response (hypotension/tachycardia) to an initial IV bolus of oxytocin is far more pronounced than subsequent doses</strong>, reflecting acute receptor desensitization and down-regulation.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Conflating Carboprost Pyrexia with Infection
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Assuming an intraoperative temperature elevation following PPH management is septic in origin.
            </li>
            <li>
              <strong>The Model Fact:</strong>{' '}
              <strong>
                Carboprost causes drug-induced pyrexia (<MathTex tex="\Delta T > 1\text{ to }2^\circ\text{C}" />) in ~12% of patients
              </strong>{' '}
              via altered hypothalamic thermoregulation; it resolves spontaneously and must be distinguished from chorioamnionitis or transfusion reactions.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Confusing Uterotonic and Tocolytic Question Stems
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often misread exam questions, discussing tocolytic mechanisms when asked for adverse effects, or detailing drugs that relax the uterus when asked for uterotonics. Always read the prompt carefully.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <UterotonicsPyqSection />
    </div>
  );
}
