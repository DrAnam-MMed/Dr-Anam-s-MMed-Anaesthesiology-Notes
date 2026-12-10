import React from 'react';
import { MathTex } from './MathTex';
import { AntiplateletsPyqSection } from './AntiplateletsPyqSection';

export function AntiplateletsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 14
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antiplatelet Agents
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ap-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Antiplatelet Agents
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Antiplatelet agents
          </strong>{' '}
          are pharmacological compounds that prevent, attenuate, or disrupt{' '}
          <strong>primary haemostasis</strong> by inhibiting the activation, adhesion, secretion, or aggregation of circulating blood platelets (thrombocytes).
        </p>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/10 text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">Postgraduate Examination Warning:</strong> In the Conjoint Part I examinations, candidates who cited anticoagulants (such as heparin, warfarin, rivaroxaban, or dabigatran) when asked to classify antiplatelet agents received{' '}
            <strong>zero marks</strong>.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ap-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Antiplatelet Agents
        </h4>
        <p>
          Antiplatelet agents are classified according to their <strong>biochemical target</strong> and the{' '}
          <strong>stage of platelet plug formation</strong> they inhibit:
        </p>

        {/* Antiplatelet Agents Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 850 285"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of antiplatelet agents: COX-1 inhibitors, ADP P2Y12 antagonists, GP IIb/IIIa inhibitors, PDE inhibitors, and PAR-1 antagonists"
          >
            <defs>
              <marker id="ap-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="235" y="6" width="380" height="36" rx="8" fill="#1E3A8A" />
            <text x="425" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ANTIPLATELET AGENTS CLASSIFICATION
            </text>

            <line x1="425" y1="42" x2="425" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="90" y1="56" x2="760" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="90" y1="56" x2="90" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ap-cls-arr)" />
            <line x1="257" y1="56" x2="257" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ap-cls-arr)" />
            <line x1="425" y1="56" x2="425" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ap-cls-arr)" />
            <line x1="592" y1="56" x2="592" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ap-cls-arr)" />
            <line x1="760" y1="56" x2="760" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ap-cls-arr)" />

            {/* Col 1: COX-1 */}
            <rect x="10" y="78" width="158" height="196" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="10" y="78" width="158" height="48" rx="9" fill="#1D4ED8" />
            <text x="89" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">COX-1 INHIBITOR</text>
            <text x="89" y="114" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">(Irreversible TXA&#x2082; block)</text>
            <text x="22" y="150" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Aspirin</text>
            <text x="30" y="168" fill="#475569" fontSize="10.5">(Acetylsalicylic acid)</text>

            {/* Col 2: P2Y12 */}
            <rect x="178" y="78" width="158" height="196" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <rect x="178" y="78" width="158" height="48" rx="9" fill="#059669" />
            <text x="257" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">ADP P2Y&#x2081;&#x2082;</text>
            <text x="257" y="114" textAnchor="middle" fill="#D1FAE5" fontSize="10" fontWeight="600">Antagonists</text>
            <text x="188" y="146" fill="#065F46" fontSize="10.5" fontWeight="700">Thienopyridines:</text>
            <text x="194" y="164" fill="#1E293B" fontSize="10.5">&bull; Clopidogrel</text>
            <text x="194" y="180" fill="#1E293B" fontSize="10.5">&bull; Prasugrel</text>
            <text x="194" y="196" fill="#1E293B" fontSize="10.5">&bull; Ticlopidine</text>
            <text x="188" y="218" fill="#065F46" fontSize="10.5" fontWeight="700">Non-Thienopyridines:</text>
            <text x="194" y="236" fill="#1E293B" fontSize="10.5">&bull; Ticagrelor (oral)</text>
            <text x="194" y="254" fill="#1E293B" fontSize="10.5">&bull; Cangrelor (IV)</text>

            {/* Col 3: GP IIb/IIIa */}
            <rect x="346" y="78" width="158" height="196" rx="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <rect x="346" y="78" width="158" height="48" rx="9" fill="#D97706" />
            <text x="425" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">GP IIb/IIIa</text>
            <text x="425" y="114" textAnchor="middle" fill="#FEF3C7" fontSize="9.5">(Final Common Path)</text>
            <text x="358" y="150" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Abciximab</text>
            <text x="358" y="176" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Eptifibatide</text>
            <text x="358" y="202" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Tirofiban</text>

            {/* Col 4: PDE / Adenosine */}
            <rect x="514" y="78" width="158" height="196" rx="9" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="514" y="78" width="158" height="48" rx="9" fill="#0284C7" />
            <text x="593" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">PDE INHIBITORS /</text>
            <text x="593" y="114" textAnchor="middle" fill="#E0F2FE" fontSize="9.5">Adenosine Reuptake</text>
            <text x="526" y="150" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Dipyridamole</text>
            <text x="526" y="176" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Cilostazol</text>

            {/* Col 5: PAR-1 */}
            <rect x="682" y="78" width="158" height="196" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
            <rect x="682" y="78" width="158" height="48" rx="9" fill="#7C3AED" />
            <text x="761" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">PAR-1 RECEPTOR</text>
            <text x="761" y="114" textAnchor="middle" fill="#EDE9FE" fontSize="10">Antagonists</text>
            <text x="696" y="150" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Vorapaxar</text>
          </svg>
        </div>

        {/* C-A-P-P Mnemonic Box */}
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
          <p className="font-semibold text-[#D59F0F]">
            Antiplatelet Receptors &amp; Targets: &ldquo;C-A-P-P&rdquo;
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <strong>C</strong> – <strong>COX-1 Inhibitors</strong> (Aspirin).
            </li>
            <li>
              <strong>A</strong> –{' '}
              <strong>
                ADP <MathTex tex="\text{P2Y}_{12}" /> Antagonists
              </strong>{' '}
              (Clopidogrel, Prasugrel, Ticagrelor).
            </li>
            <li>
              <strong>P</strong> – <strong>Phosphodiesterase / Adenosine Reuptake Inhibitors</strong> (Dipyridamole).
            </li>
            <li>
              <strong>P</strong> – <strong>Protease-Activated Receptor-1 (PAR-1) Blockers</strong> (Vorapaxar).
            </li>
            <li>
              (Plus <strong>GPIIb/IIIa</strong> blockers for the final common pathway).
            </li>
          </ul>
        </div>

        {/* CLASS 1 */}
        <div id="ap-class-1" className="scroll-mt-6 space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 1: Cyclo-Oxygenase (COX-1) Inhibitors
          </h5>
          <p>
            <strong>Representative Example:</strong> Aspirin (Acetylsalicylic Acid)
          </p>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Group &amp; Chemical Nature:</strong> Aromatic ester of acetic acid; non-selective, irreversible cyclo-oxygenase inhibitor.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Covalently acetylates a specific serine residue (Serine 529) located within the catalytic hydrophobic channel of the{' '}
                  <strong>Cyclo-Oxygenase-1 (COX-1)</strong> enzyme.
                </li>
                <li>
                  This steric and covalent blockade permanently inactivates COX-1, preventing the conversion of membrane-derived{' '}
                  <strong>arachidonic acid</strong> into prostaglandin endoperoxides (<MathTex tex="\text{PGG}_2 / \text{PGH}_2" />).
                </li>
                <li>
                  Consequently, platelets cannot synthesize{' '}
                  <strong>
                    Thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />)
                  </strong>
                  , a potent eicosanoid driver of intracellular calcium mobilization, dense-granule secretion, vasoconstriction, and platelet aggregation.
                </li>
                <li>
                  <strong>The Platelet vs. Endothelial Dichotomy:</strong> Because platelets are{' '}
                  <strong>anucleate cell fragments</strong>, they lack transcriptional machinery and cannot synthesize new COX-1 de novo. Platelet inhibition persists for the{' '}
                  <strong>entire physiological lifespan of the platelet (7 to 10 days)</strong>. In contrast, vascular endothelial cells possess nuclei; despite temporary COX inhibition, they rapidly synthesize new COX enzymes within hours, preserving protective endothelial{' '}
                  <strong>
                    prostacyclin (<MathTex tex="\text{PGI}_2" />)
                  </strong>{' '}
                  synthesis (which drives vasodilation and anti-aggregation).
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage &amp; Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Secondary Cardiovascular / Cerebrovascular Prophylaxis:</strong>{' '}
                  <strong>75 to 100 mg orally once daily</strong>.
                </li>
                <li>
                  <strong>Acute Coronary Syndrome (ACS) / Acute STEMI / Ischaemic Stroke Loading:</strong>{' '}
                  <strong>150 to 300 mg orally</strong> (chewed for rapid buccal transmucosal absorption).
                </li>
                <li>
                  <strong>Analgesic / Antipyretic Dosing:</strong> <strong>300 to 900 mg 4- to 6-hourly</strong> (maximum 4 g/day).
                </li>
              </ul>
            </li>
            <li>
              <strong>Metabolism &amp; Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Rapid oral absorption with significant gastric mucosal hydrolysis (bioavailability ~50–75%).
                </li>
                <li>
                  Hydrolysed rapidly by non-specific plasma, erythrocyte, and hepatic esterases to{' '}
                  <strong>salicylic acid (active salicylate)</strong> with a plasma half-life of only{' '}
                  <strong>15 to 20 minutes</strong>.
                </li>
                <li>
                  Salicylic acid is subsequently metabolised in the liver via glycine and glucuronide conjugation into{' '}
                  <strong>salicyluric acid, salicyl phenolic glucuronide, and gentisic acid</strong>.
                </li>
                <li>
                  <strong>Capacity-Limited Kinetics:</strong> At high therapeutic doses or in overdose, hepatic conjugating enzymes become saturated, shifting elimination from linear first-order to{' '}
                  <strong>zero-order (Michaelis-Menten) kinetics</strong>, extending the elimination half-life from 2–3 hours to{' '}
                  <strong>15–30 hours</strong>. Excreted renally (enhanced by urinary alkalinization).
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Gastrointestinal:</strong> Dyspepsia, erosive gastritis, gastric ulceration, and upper GI haemorrhage (due to loss of protective mucosal <MathTex tex="\text{PGE}_2 / \text{PGI}_2" />).
                </li>
                <li>
                  <strong>Respiratory: Aspirin-Exacerbated Respiratory Disease (AERD / Samter&apos;s Triad):</strong> Inhibition of COX-1 shunts arachidonic acid into the 5-lipoxygenase pathway, driving excess cysteinyl leukotriene (<MathTex tex="\text{LTC}_4, \text{LTD}_4, \text{LTE}_4" />) synthesis, precipitating severe bronchospasm in susceptible asthmatics.
                </li>
                <li>
                  <strong>Metabolic / Toxic:</strong> Tinnitus, hyperventilation and respiratory alkalosis (direct medullary chemoreceptor stimulation), followed by high anion-gap metabolic acidosis (uncoupling of oxidative phosphorylation).
                </li>
                <li>
                  <strong>Paediatric:</strong> <strong>Reye&apos;s Syndrome</strong> (hepatic steatosis and microvesicular encephalopathy; contraindicated in children &lt;16 years).
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Low-Dose Aspirin (&lt;200 mg/day):</strong>{' '}
                  <strong>Does NOT need to be discontinued</strong> prior to neuraxial blockade or peripheral nerve blocks. Single-puncture spinal anaesthesia is preferred over epidural techniques.
                </li>
                <li>
                  <strong>
                    High-Dose Aspirin (<MathTex tex="\ge 200\text{ mg/day}" />):
                  </strong>{' '}
                  Discontinue <strong>3 days (if normal platelet count) up to 7 days</strong> prior to neuraxial interventions.
                </li>
                <li>
                  <strong>Restart Interval:</strong> Low-dose aspirin resumed at the next scheduled dosing point; high-dose aspirin resumed after <strong>6 hours</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* CLASS 2 */}
        <div id="ap-class-2" className="scroll-mt-6 space-y-8 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 2: ADP <MathTex tex="\text{P2Y}_{12}" /> Receptor Antagonists
          </h5>

          {/* A. Thienopyridines */}
          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Thienopyridines (Clopidogrel, Prasugrel, Ticlopidine)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Synthetic thienopyridine derivatives; oral, indirect-acting prodrugs that function as{' '}
                <strong>
                  irreversible <MathTex tex="\text{P2Y}_{12}" /> receptor antagonists
                </strong>
                .
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Platelets express two distinct purinergic ADP receptors:{' '}
                    <strong>
                      <MathTex tex="\text{P2Y}_1" />
                    </strong>{' '}
                    (coupled to <MathTex tex="G_q" />, driving calcium mobilization and initial shape change) and{' '}
                    <strong>
                      <MathTex tex="\text{P2Y}_{12}" />
                    </strong>{' '}
                    (coupled to <MathTex tex="G_i" />, which inhibits adenylyl cyclase, lowering cAMP and activating the GPIIb/IIIa complex).
                  </li>
                  <li>
                    The active metabolites of thienopyridines bind covalently via a{' '}
                    <strong>disulfide bridge to cysteine residues</strong> on the platelet{' '}
                    <strong>
                      <MathTex tex="\text{P2Y}_{12}" /> receptor
                    </strong>
                    .
                  </li>
                  <li>
                    This irreversible covalent bond permanently halts <MathTex tex="G_i" /> signaling, maintains high intracellular cAMP, and prevents the inside-out conformational activation of the{' '}
                    <strong>
                      Glycoprotein IIb/IIIa (<MathTex tex="\alpha_{\text{IIb}}\beta_3" />) receptor complex
                    </strong>
                    , blocking fibrinogen-mediated cross-linking for the platelet&apos;s lifespan.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2">
                  <li>
                    <strong>Clopidogrel:</strong> ACS, recent MI, ischaemic stroke, peripheral arterial disease, and post-coronary stent dual antiplatelet therapy (DAPT).
                    <ul className="list-disc pl-5 mt-1">
                      <li>
                        <strong>Dose:</strong> Loading dose: 300 to 600 mg orally;{' '}
                        <strong>Maintenance dose: 75 mg orally once daily</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Prasugrel:</strong> ACS undergoing percutaneous coronary intervention (PCI).
                    <ul className="list-disc pl-5 mt-1">
                      <li>
                        <strong>Dose:</strong> Loading dose: 60 mg orally;{' '}
                        <strong>Maintenance dose: 10 mg orally once daily</strong> (5 mg if body weight &lt;60 kg or age &gt;75 years).
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2.5">
                  <li>
                    <strong>Clopidogrel (Complex Two-Step Hepatic Bioactivation):</strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                      <li>
                        Following oral ingestion,{' '}
                        <strong>85% is rapidly hydrolysed by ubiquitous human carboxylesterase-1 (CES1)</strong> into an inactive carboxylic acid derivative.
                      </li>
                      <li>
                        Only <strong>15%</strong> remains available for hepatic cytochrome P450 oxidation, which requires a{' '}
                        <strong>sequential two-step process</strong>:
                        <ol className="list-decimal pl-5 mt-1 space-y-1">
                          <li>
                            <strong>Step 1:</strong> <strong>CYP2C19, CYP1A2, and CYP2B6</strong> oxidize clopidogrel to 2-oxo-clopidogrel.
                          </li>
                          <li>
                            <strong>Step 2:</strong> <strong>CYP3A4, CYP3A5, CYP2C19, and CYP2C9</strong> cleave the intermediate into the active, unstable thiol metabolite.
                          </li>
                        </ol>
                      </li>
                      <li>
                        <strong>Pharmacogenomics &amp; Drug Interactions:</strong> Loss-of-function alleles (e.g.,{' '}
                        <strong>CYP2C19*2 and *3</strong>) result in &ldquo;clopidogrel resistance&rdquo; (poor metabolizers who form inadequate active drug, risking stent thrombosis). Co-administration with{' '}
                        <strong>omeprazole or esomeprazole</strong> competitively inhibits CYP2C19, significantly reducing active metabolite formation and blunting antiplatelet protection.
                      </li>
                      <li>
                        Plasma half-life of parent drug is ~6 hours; active metabolite half-life is 30–60 minutes; pharmacodynamic duration is{' '}
                        <strong>7 to 10 days</strong> due to irreversible receptor alkylation. Excreted equally in urine (50%) and faeces (46%).
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Prasugrel (Rapid Single-Step Activation):</strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                      <li>
                        Hydrolysed rapidly by intestinal and serum carboxylesterases to a thiolactone intermediate, then converted in a{' '}
                        <strong>single, highly efficient CYP3A4 and CYP2B6 hepatic step</strong> into its active metabolite.
                      </li>
                      <li>
                        Provides faster, more potent, and more consistent platelet inhibition than clopidogrel, with negligible susceptibility to CYP2C19 polymorphisms or PPI interactions.
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Haemorrhage (higher with prasugrel than clopidogrel).</li>
                  <li>Gastrointestinal upset, rash, purpura.</li>
                  <li>
                    <strong>Thrombotic Thrombocytopenic Purpura (TTP):</strong> Rare but life-threatening immunological syndrome characterised by microangiopathic haemolytic anaemia, profound thrombocytopenia, fever, renal failure, and neurological deficits (seen historically with ticlopidine, rarely with clopidogrel).
                  </li>
                  <li>
                    Neutropenia / Agranulocytosis (predominantly associated with ticlopidine, mandating frequent haematological surveillance).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2">
                  <li>
                    <strong>Pre-Procedure Discontinuation Window for Neuraxial / Deep Nerve Blocks:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Clopidogrel:</strong> Withhold for <strong>5 to 7 days</strong> prior to the procedure. (In urgent situations, 5 days is acceptable if supported by normal platelet function tests).
                      </li>
                      <li>
                        <strong>Prasugrel:</strong> Withhold for <strong>7 days</strong> prior to the procedure.
                      </li>
                      <li>
                        <strong>Ticlopidine:</strong> Withhold for <strong>10 days</strong> prior to the procedure.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Indwelling Catheters:</strong> Thienopyridines must NEVER be administered while an indwelling neuraxial catheter is in situ.
                  </li>
                  <li>
                    <strong>Post-Procedure / Catheter Removal Restart:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        Maintenance dose (Clopidogrel 75 mg): Restart <strong>after 6 hours</strong>.
                      </li>
                      <li>
                        Loading dose (Clopidogrel 300–600 mg or Prasugrel 60 mg): Delay restart to{' '}
                        <strong>24 to 48 hours postoperatively</strong>.
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* B. Non-Thienopyridines */}
          <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Non-Thienopyridines (Ticagrelor, Cangrelor)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <strong>Ticagrelor:</strong> Oral cyclopentyltriazolopyrimidine (CPTP); direct-acting,{' '}
                    <strong>
                      reversible <MathTex tex="\text{P2Y}_{12}" /> receptor allosteric antagonist
                    </strong>
                    .
                  </li>
                  <li>
                    <strong>Cangrelor:</strong> Intravenous non-thienopyridine adenosine triphosphate (ATP) analogue; direct-acting, ultra-short-acting, reversible{' '}
                    <MathTex tex="\text{P2Y}_{12}" /> antagonist.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Unlike thienopyridines, these agents are <strong>not prodrugs</strong> and do not require hepatic enzymatic biotransformation for activity.
                  </li>
                  <li>
                    They bind directly to an{' '}
                    <strong>
                      allosteric site on the <MathTex tex="\text{P2Y}_{12}" /> receptor distinct from the endogenous ADP binding pocket
                    </strong>
                    .
                  </li>
                  <li>
                    This lock-and-key allosteric modulation alters the receptor conformation, preventing ADP-induced intracellular{' '}
                    <MathTex tex="G_i" /> signaling in a <strong>concentration-dependent, reversible manner</strong>.
                  </li>
                  <li>
                    <strong>Ticagrelor&apos;s Dual Action:</strong> Inhibits the{' '}
                    <strong>Equilibrative Nucleoside Transporter-1 (ENT-1)</strong>, blunting cellular reuptake of endogenous adenosine, thereby augmenting systemic extracellular adenosine levels.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Ticagrelor (ACS Management with Aspirin):</strong> Loading dose: 180 mg orally;{' '}
                    <strong>Maintenance dose: 90 mg orally twice daily</strong>.
                  </li>
                  <li>
                    <strong>Cangrelor (Bridging / Acute PCI):</strong>{' '}
                    <strong>
                      30 <MathTex tex="\mu\text{g/kg}" /> IV bolus
                    </strong>
                    , followed by{' '}
                    <strong>
                      4 <MathTex tex="\mu\text{g/kg/min}" /> IV infusion
                    </strong>{' '}
                    for at least 2 hours or duration of PCI.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Ticagrelor:</strong> Oral bioavailability ~36%. Extensively metabolised by{' '}
                    <strong>hepatic CYP3A4 and CYP3A5</strong> into an active metabolite (AR-C124910XX), which exhibits antiplatelet potency equipotent to the parent drug. Elimination half-life:{' '}
                    <strong>7 to 8.5 hours (parent drug) and 8.5 to 12 hours (active metabolite)</strong>. Cleared primarily via biliary and faecal excretion (~60%) and urine (~26%).
                  </li>
                  <li>
                    <strong>Cangrelor:</strong> Completely independent of hepatic or renal clearance; rapidly deactivated in plasma via{' '}
                    <strong>dephosphorylation by endothelial and circulating ectonucleotidases</strong> into an inactive nucleoside metabolite. Elimination half-life is{' '}
                    <strong>3 to 5 minutes</strong>; full baseline platelet function returns within{' '}
                    <strong>60 minutes</strong> of stopping infusion.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Haemorrhage.</li>
                  <li>
                    <strong>Dyspnoea (10–15%):</strong> Occurs early in therapy; mediated by{' '}
                    <strong>ENT-1 inhibition causing local adenosine accumulation</strong>, which stimulates pulmonary vagal C-fibres (typically self-limiting, not associated with bronchospasm or heart failure).
                  </li>
                  <li>
                    <strong>Bradyarrhythmias:</strong> Sinus pauses (&gt;3 seconds) and ventricular pauses, also mediated by elevated myocardial adenosine acting on nodal purinergic receptors.
                  </li>
                  <li>Hyperuricaemia (asymptomatic elevation of serum uric acid).</li>
                </ul>
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Ticagrelor Discontinuation:</strong> Withhold for{' '}
                    <strong>5 days prior to neuraxial blockade or deep nerve blocks</strong>.
                  </li>
                  <li>
                    <strong>Cangrelor Discontinuation:</strong> Discontinue infusion <strong>3 hours prior</strong> to neuraxial block or surgery (given its 3–5 min half-life and 60-min recovery window).
                  </li>
                  <li>
                    <strong>Restart Interval:</strong> Ticagrelor maintenance restarted <strong>after 6 hours</strong> post-procedure / catheter removal; loading doses delayed{' '}
                    <strong>24 hours</strong>. Cangrelor can be used as a parenteral bridging agent in patients with recent drug-eluting stents undergoing urgent surgery.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS 3 */}
        <div id="ap-class-3" className="scroll-mt-6 space-y-4 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 3: Glycoprotein IIb/IIIa (<MathTex tex="\alpha_{\text{IIb}}\beta_3" />) Receptor Antagonists
          </h5>
          <p>
            <strong>Representative Examples:</strong> Abciximab, Eptifibatide, Tirofiban
          </p>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Group &amp; Classification:</strong> Parenteral antiplatelet agents targeting the{' '}
              <strong>final common pathway of platelet aggregation</strong>.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Abciximab:</strong> Chimeric human-murine monoclonal antibody Fab fragment (MW 47,615 Da).
                </li>
                <li>
                  <strong>Eptifibatide:</strong> Synthetic cyclic heptapeptide based on the active KGD (Lys-Gly-Asp) motif (MW 832 Da).
                </li>
                <li>
                  <strong>Tirofiban:</strong> Synthetic, non-peptide tyrosine derivative based on the RGD (Arg-Gly-Asp) mimetic sequence (MW 495 Da).
                </li>
              </ul>
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Regardless of the upstream stimulus (collagen, thrombin, <MathTex tex="\text{TXA}_2" />, or ADP), the ultimate execution of platelet aggregation requires the conformational activation of the surface{' '}
                  <strong>
                    Glycoprotein IIb/IIIa (integrin <MathTex tex="\alpha_{\text{IIb}}\beta_3" />) receptor complex
                  </strong>
                  .
                </li>
                <li>
                  Once activated, each GPIIb/IIIa receptor binds to the divalent amino acid sequences on soluble{' '}
                  <strong>fibrinogen</strong> (and von Willebrand factor), allowing a single fibrinogen molecule to form cross-links bridging adjacent platelets into a mechanical platelet aggregate.
                </li>
                <li>
                  GPIIb/IIIa antagonists competitively block the ligand-binding pocket on the receptor, preventing fibrinogen bridging and providing{' '}
                  <strong>the most potent platelet inhibition known (&gt;80–90% blockade)</strong>.
                </li>
                <li>
                  <strong>Note:</strong> They do <strong>not</strong> inhibit initial platelet adhesion to collagen via GPIa or subendothelial vWF tethering via GPIb.
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage &amp; Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Clinical Indications:</strong> Emergency PCI, high-risk non-ST-elevation ACS with planned revascularization, and bailout rescue for refractory intraprocedural intracoronary thrombus. Always co-administered with unfractionated heparin or bivalirudin.
                </li>
                <li>
                  <strong>Regimens:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Abciximab:</strong> <strong>0.25 mg/kg IV bolus</strong> (administered 10–60 min before PCI), followed by{' '}
                      <strong>
                        0.125 <MathTex tex="\mu\text{g/kg/min}" /> IV infusion
                      </strong>{' '}
                      for 12 hours.
                    </li>
                    <li>
                      <strong>Eptifibatide:</strong>{' '}
                      <strong>
                        180 <MathTex tex="\mu\text{g/kg}" /> IV bolus
                      </strong>
                      , followed by{' '}
                      <strong>
                        2.0 <MathTex tex="\mu\text{g/kg/min}" /> infusion
                      </strong>{' '}
                      for up to 18–24 hours (reduced by 50% if <MathTex tex="\text{CrCl } 30\text{–}50\text{ mL/min}" />).
                    </li>
                    <li>
                      <strong>Tirofiban:</strong>{' '}
                      <strong>
                        25 <MathTex tex="\mu\text{g/kg}" /> IV loading infusion over 30 minutes
                      </strong>
                      , followed by{' '}
                      <strong>
                        0.15 <MathTex tex="\mu\text{g/kg/min}" /> infusion
                      </strong>{' '}
                      for up to 18 hours (reduced by 50% if <MathTex tex="\text{CrCl} < 30\text{ mL/min}" />).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Laboratory Monitoring:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Activated Clotting Time (ACT):</strong> Maintained between <strong>200 to 300 seconds</strong> during concurrent heparinization in PCI.
                </li>
                <li>
                  <strong>Platelet Count Surveillance:</strong> Baseline, at 2–4 hours post-infusion, and daily thereafter to detect acute drug-induced thrombocytopenia.
                </li>
              </ul>
            </li>
            <li>
              <strong>Metabolism &amp; Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Abciximab:</strong> Rapid clearance from plasma with an{' '}
                  <strong>elimination half-life of 10 to 30 minutes</strong>, but exhibits high-affinity steric binding to platelet membrane receptors. It{' '}
                  <strong>remains bound to circulating platelets in the vascular space for up to 15 days</strong>, with measurable biological inhibition persisting for{' '}
                  <strong>48 hours</strong>. Cleared via reticuloendothelial degradation.
                </li>
                <li>
                  <strong>Eptifibatide:</strong> Plasma half-life: <strong>2.5 hours</strong>; rapid reversibility with platelet function returning to baseline within{' '}
                  <strong>4 to 8 hours</strong> of stopping infusion.{' '}
                  <strong>Eliminated 50% unchanged by the kidneys.</strong>
                </li>
                <li>
                  <strong>Tirofiban:</strong> Plasma half-life: <strong>1.5 to 2 hours</strong>; platelet recovery occurs within{' '}
                  <strong>4 to 8 hours</strong>. Cleared via{' '}
                  <strong>renal excretion (65%) and biliary/faecal routes (25%)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>Severe haemorrhage (especially groin access site, retroperitoneal, and GI bleeding).</li>
                <li>
                  <strong>Acute Severe Immune-Mediated Thrombocytopenia (1–5%):</strong> Platelet counts collapse precipitously to{' '}
                  <MathTex tex="< 20 \times 10^9/\text{L}" /> within hours of exposure due to pre-existing or drug-induced antibodies recognizing the foreign murine Fab sequence (abciximab) or ligand-induced binding sites (LIBS on eptifibatide/tirofiban).
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Discontinuation Intervals Prior to Neuraxial / Deep Blocks:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Tirofiban &amp; Eptifibatide:</strong> Withhold for <strong>8 hours</strong> (assuming normal renal function).
                    </li>
                    <li>
                      <strong>Abciximab:</strong> Withhold for <strong>24 to 48 hours</strong>.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Neuraxial Catheters:</strong> Absolutely contraindicated while these infusions are running.
                </li>
                <li>
                  <strong>Postoperative Resumption:</strong> Delay for at least <strong>6 to 8 hours</strong> post-procedure / catheter removal.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* CLASS 4 */}
        <div id="ap-class-4" className="scroll-mt-6 space-y-4 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 4: Phosphodiesterase Inhibitors &amp; Adenosine Modulators
          </h5>
          <p>
            <strong>Representative Examples:</strong> Dipyridamole, Cilostazol
          </p>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Group &amp; Classification:</strong> Pyrimidopyrimidine derivative; platelet phosphodiesterase (PDE) inhibitor and adenosine reuptake inhibitor.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Dual Cellular Mode of Action:</strong>
                  <ol className="list-decimal pl-5 mt-1 space-y-1.5">
                    <li>
                      <strong>Inhibition of Platelet Phosphodiesterase (PDE-3 and PDE-5):</strong> Prevents the intracellular enzymatic breakdown of{' '}
                      <strong>cyclic AMP (cAMP) and cyclic GMP (cGMP)</strong> into 5&apos;-AMP and 5&apos;-GMP. Elevated intracellular cAMP and cGMP suppress intracellular calcium release, immobilize the platelet cytoskeleton, and inhibit degranulation and aggregation.
                    </li>
                    <li>
                      <strong>Inhibition of Cellular Adenosine Reuptake:</strong> Blocks the{' '}
                      <strong>Equilibrative Nucleoside Transporter (ENT)</strong> in erythrocytes and vascular endothelial cells, elevating extracellular adenosine levels. Free adenosine stimulates endothelial and platelet{' '}
                      <strong>
                        <MathTex tex="A_2" /> adenosine receptors
                      </strong>
                      , further activating adenylyl cyclase to generate intraplatelet cAMP.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Pharmacological Profile:</strong> Weak antiplatelet monotherapy; primarily inhibits{' '}
                  <strong>platelet adhesion to damaged vascular endothelium and prosthetic materials</strong> rather than primary aggregation.
                </li>
                <li>
                  <strong>Vascular Effect:</strong> A potent systemic and coronary arteriolar vasodilator.
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage &amp; Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Secondary Ischaemic Stroke / TIA Prevention:</strong> <strong>200 mg orally twice daily</strong> (administered as a modified-release capsule, typically combined with low-dose aspirin 25 mg).
                </li>
                <li>
                  <strong>Adjunct in Mechanical Prosthetic Heart Valves:</strong> Co-administered with warfarin.
                </li>
                <li>
                  <strong>Diagnostic Pharmacological Stress Echocardiography / Nuclear MPI:</strong> High-dose IV infusion (0.56 mg/kg over 4 min) to induce maximal coronary arteriolar vasodilation.
                </li>
              </ul>
            </li>
            <li>
              <strong>Metabolism &amp; Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Oral bioavailability is variable (30–65%); highly protein-bound (99% to albumin and{' '}
                  <MathTex tex="\alpha_1" />-acid glycoprotein).
                </li>
                <li>
                  Rapidly and extensively metabolised in the liver via <strong>glucuronide conjugation</strong> to mono- and di-glucuronide metabolites.
                </li>
                <li>
                  Undergoes significant <strong>enterohepatic recirculation</strong>. Excreted almost entirely in bile and faeces (&gt;95%); negligible renal excretion (&lt;1%).
                </li>
                <li>
                  Elimination half-life: Biphasic kinetics with a terminal elimination half-life of{' '}
                  <strong>10 to 12 hours</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Vascular Headache &amp; Facial Flushing:</strong> Common (&gt;15%) during initiation due to cerebral and systemic vasodilation.
                </li>
                <li>
                  <strong>Coronary Steal Syndrome:</strong> Arteriolar vasodilation in non-ischaemic myocardial beds diverts blood flow away from fixed, stenotic coronary territories, precipitating myocardial ischaemia in patients with severe coronary artery disease.
                </li>
                <li>Gastrointestinal upset (nausea, diarrhoea, abdominal cramping).</li>
              </ul>
            </li>
            <li>
              <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Dipyridamole Monotherapy:</strong> Does <strong>not</strong> require discontinuation prior to neuraxial anaesthesia or peripheral nerve blocks (bleeding risk is comparable to baseline).
                </li>
                <li>
                  <strong>Combination Regimens (Dipyridamole + Aspirin):</strong> Management is governed entirely by the{' '}
                  <strong>aspirin</strong> component (continue low dose; withhold if high dose).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* CLASS 5 */}
        <div id="ap-class-5" className="scroll-mt-6 space-y-4 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 5: Protease-Activated Receptor-1 (PAR-1) Antagonists
          </h5>
          <p>
            <strong>Representative Example:</strong> Vorapaxar
          </p>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Group &amp; Classification:</strong> Synthetic tricyclic hymenidin-derived non-peptide; oral{' '}
              <strong>Protease-Activated Receptor-1 (PAR-1) antagonist</strong>.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Thrombin is the most potent physiological activator of platelets in vivo, executing its effects via{' '}
                  <strong>Protease-Activated Receptors (PAR-1 and PAR-4)</strong>.
                </li>
                <li>
                  Thrombin cleaves the <MathTex tex="N" />-terminal extracellular domain of the PAR-1 receptor, exposing a &ldquo;tethered ligand&rdquo; that folds back and auto-activates the receptor.
                </li>
                <li>
                  Vorapaxar is a high-affinity, competitive, and{' '}
                  <strong>reversible antagonist that selectively binds to the PAR-1 extracellular pocket</strong>, preventing the tethered ligand from activating the receptor.
                </li>
                <li>
                  Inhibits{' '}
                  <strong>
                    thrombin-mediated platelet activation and aggregation without interfering with thrombin&apos;s ability to cleave fibrinogen into fibrin
                  </strong>{' '}
                  (sparing secondary haemostasis).
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage &amp; Dose:</strong> 2.08 mg (equivalent to 2.5 mg vorapaxar sulfate) orally once daily, indicated for the reduction of thrombotic cardiovascular events in patients with a history of MI or established peripheral arterial disease.
            </li>
            <li>
              <strong>Metabolism &amp; Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Extensively metabolised hepatically by <strong>CYP3A4 and CYP2J2</strong> to an active amine metabolite (M20).
                </li>
                <li>
                  <strong>Pharmacokinetic Persistence:</strong> Characterised by an{' '}
                  <strong>ultra-long effective elimination half-life of 8 days (terminal half-life ~20 days)</strong>. Platelet inhibition persists for up to{' '}
                  <strong>4 weeks</strong> after a single dose.
                </li>
                <li>Eliminated predominantly via faecal and biliary excretion (~60%) and urine (~25%).</li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong> Severe bleeding;{' '}
              <strong>contraindicated in any patient with a history of stroke, TIA, or intracerebral haemorrhage</strong> due to a marked increase in fatal intracranial bleeding.
            </li>
            <li>
              <strong>Perioperative Management:</strong> Due to its prolonged half-life, vorapaxar must be discontinued at least{' '}
              <strong>4 weeks prior to major elective surgery or neuraxial blockade</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ap-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparative Antiplatelet Pharmacology Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Antiplatelet Agent</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Specific Molecular Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Reversibility at Receptor</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Onset of Action</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Elimination Half-Life (<MathTex tex="t_{1/2}" />)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Biological Recovery of Platelets</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pre-Neuraxial Stop Time (ESAIC 2022)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Emergency Reversal Strategy</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Aspirin</td>
                <td className="p-3.5">COX-1 (Ser-529)</td>
                <td className="p-3.5">
                  <strong>Irreversible</strong> (covalent acetylation)
                </td>
                <td className="p-3.5">
                  <strong>15–30 min</strong> (oral)
                </td>
                <td className="p-3.5">15–20 min (salicylate 2–3 h)</td>
                <td className="p-3.5">7–10 days (platelet lifespan)</td>
                <td className="p-3.5">
                  <strong>0 days</strong> (low dose &lt;200 mg) / <strong>3–7 days</strong> (high dose)
                </td>
                <td className="p-3.5">
                  <strong>Platelet Transfusion</strong> <MathTex tex="\pm" /> DDAVP
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Clopidogrel</td>
                <td className="p-3.5">
                  <MathTex tex="\text{P2Y}_{12}" /> Receptor
                </td>
                <td className="p-3.5">
                  <strong>Irreversible</strong> (covalent disulfide)
                </td>
                <td className="p-3.5">2–4 hours (loading dose)</td>
                <td className="p-3.5">6 hours (prodrug)</td>
                <td className="p-3.5">7–10 days</td>
                <td className="p-3.5">
                  <strong>5 to 7 days</strong>
                </td>
                <td className="p-3.5">
                  <strong>Platelet Transfusion</strong> <MathTex tex="\pm" /> DDAVP
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Prasugrel</td>
                <td className="p-3.5">
                  <MathTex tex="\text{P2Y}_{12}" /> Receptor
                </td>
                <td className="p-3.5">
                  <strong>Irreversible</strong> (covalent disulfide)
                </td>
                <td className="p-3.5">30–60 min (rapid)</td>
                <td className="p-3.5">
                  <strong>7 hours</strong> (active metabolite)
                </td>
                <td className="p-3.5">7–10 days</td>
                <td className="p-3.5">
                  <strong>7 days</strong>
                </td>
                <td className="p-3.5">
                  <strong>Platelet Transfusion</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Ticagrelor</td>
                <td className="p-3.5">
                  <MathTex tex="\text{P2Y}_{12}" /> Receptor
                </td>
                <td className="p-3.5">
                  <strong>Reversible</strong> (allosteric site)
                </td>
                <td className="p-3.5">1–2 hours</td>
                <td className="p-3.5">7–8.5 hours (metabolite 12 h)</td>
                <td className="p-3.5">3–5 days</td>
                <td className="p-3.5">
                  <strong>5 days</strong>
                </td>
                <td className="p-3.5">
                  <strong>Platelets ineffective</strong>; consider CytoSorb / TIMI antidote
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Cangrelor</td>
                <td className="p-3.5">
                  <MathTex tex="\text{P2Y}_{12}" /> Receptor
                </td>
                <td className="p-3.5">
                  <strong>Reversible</strong> (direct active-site)
                </td>
                <td className="p-3.5">
                  <strong>2 minutes</strong> (IV)
                </td>
                <td className="p-3.5">3–5 minutes (plasma ectonucleotidase)</td>
                <td className="p-3.5">60 minutes</td>
                <td className="p-3.5">
                  <strong>3 hours</strong>
                </td>
                <td className="p-3.5">Simple cessation of infusion</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Abciximab</td>
                <td className="p-3.5">
                  GPIIb/IIIa (<MathTex tex="\alpha_{\text{IIb}}\beta_3" />)
                </td>
                <td className="p-3.5">Reversible (very slow dissociation)</td>
                <td className="p-3.5">Immediate IV</td>
                <td className="p-3.5">10–30 min (bound up to 15 d)</td>
                <td className="p-3.5">24–48 hours</td>
                <td className="p-3.5">
                  <strong>24 to 48 hours</strong>
                </td>
                <td className="p-3.5">
                  <strong>Platelet Transfusion</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Eptifibatide</td>
                <td className="p-3.5">
                  GPIIb/IIIa (<MathTex tex="\alpha_{\text{IIb}}\beta_3" />)
                </td>
                <td className="p-3.5">Reversible (competitive KGD)</td>
                <td className="p-3.5">Immediate IV</td>
                <td className="p-3.5">
                  <strong>2.5 hours</strong> (50% renal)
                </td>
                <td className="p-3.5">4–8 hours</td>
                <td className="p-3.5">
                  <strong>8 hours</strong>
                </td>
                <td className="p-3.5">Dialysis / Stop drug (platelets displaced)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Tirofiban</td>
                <td className="p-3.5">
                  GPIIb/IIIa (<MathTex tex="\alpha_{\text{IIb}}\beta_3" />)
                </td>
                <td className="p-3.5">Reversible (competitive RGD)</td>
                <td className="p-3.5">Immediate IV</td>
                <td className="p-3.5">1.5–2 hours (65% renal)</td>
                <td className="p-3.5">4–8 hours</td>
                <td className="p-3.5">
                  <strong>8 hours</strong>
                </td>
                <td className="p-3.5">Stop infusion; Haemofiltration / Dialysis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Dipyridamole</td>
                <td className="p-3.5">PDE-3/5 + ENT-1</td>
                <td className="p-3.5">Reversible</td>
                <td className="p-3.5">30–60 min</td>
                <td className="p-3.5">10–12 hours</td>
                <td className="p-3.5">24 hours</td>
                <td className="p-3.5">
                  <strong>0 days</strong> (no stoppage needed)
                </td>
                <td className="p-3.5">Aminophylline (adenosine antagonist)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Vorapaxar</td>
                <td className="p-3.5">PAR-1 Receptor</td>
                <td className="p-3.5">Reversible (high affinity)</td>
                <td className="p-3.5">1–2 hours</td>
                <td className="p-3.5">8 to 20 days</td>
                <td className="p-3.5">4 weeks</td>
                <td className="p-3.5">
                  <strong>4 weeks</strong>
                </td>
                <td className="p-3.5">Recombinant Factor VIIa / Supportive</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="ap-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Emergency Reversal Strategies for Antiplatelet Therapy
        </h4>
        <p>
          Unlike anticoagulants, where targeted enzymatic decoys or neutralizers exist (e.g., protamine, idarucizumab, andexanet alfa),{' '}
          <strong>no licensed pharmacological antidotes exist for oral antiplatelet agents</strong>. In life-threatening surgical haemorrhage or acute intracranial bleeding:
        </p>
        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>Platelet Transfusion:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-2">
              <li>
                <strong>When it Works:</strong> Highly effective for{' '}
                <strong>irreversible agents (Aspirin, Clopidogrel, Prasugrel, Abciximab)</strong> once parent drugs and short-lived active metabolites have cleared from circulation. Infused donor platelets introduce uninhibited COX-1 and functional{' '}
                <MathTex tex="\text{P2Y}_{12}" /> receptors, restoring haemostasis. Dose:{' '}
                <strong>1 to 2 adult therapeutic doses (ATD)</strong> of pooled or apheresis platelets.
              </li>
              <li>
                <strong>The Ticagrelor Exception (Examiner Favourite):</strong>{' '}
                <strong>Platelet transfusion is completely INEFFECTIVE for reversing ticagrelor</strong> within 24–48 hours of ingestion. Because ticagrelor and its active metabolite circulate at high concentrations with a half-life of ~12 hours,{' '}
                <strong>
                  free drug in the recipient&apos;s plasma immediately binds to and inhibits the newly transfused donor platelets
                </strong>
                .
              </li>
            </ul>
          </li>
          <li>
            <strong>Desmopressin (DDAVP):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                <strong>Dose:</strong>{' '}
                <strong>
                  0.3 to 0.4 <MathTex tex="\mu\text{g/kg}" /> IV infused in 50–100 mL saline over 30 minutes
                </strong>
                .
              </li>
              <li>
                <strong>Mechanism:</strong> Triggers endothelial <MathTex tex="V_2" /> receptor exocytosis, releasing large multimers of{' '}
                <strong>von Willebrand factor (vWF) and Factor VIII</strong> from Weibel-Palade bodies into plasma. This supranormal vWF concentration coats platelets, augmenting GPIb-mediated platelet-subendothelial adhesion and partially overcoming the aggregation defect.
              </li>
            </ul>
          </li>
          <li>
            <strong>Antifibrinolytic Therapy:</strong>
            <ul className="list-disc pl-5 mt-1.5">
              <li>
                <strong>Tranexamic Acid (TXA):</strong> 1 g IV infused over 10 minutes, followed by 1 g over 8 hours. TXA stabilizes whatever primary and secondary haemostatic clot can form by blocking plasminogen lysine-binding sites, protecting against premature fibrinolysis.
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: MASTER EXAM PITFALLS */}
      <section id="ap-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Master Exam Pitfalls, Common Mistakes &amp; Examiners&apos; Advice
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Primary vs. Secondary Haemostasis
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Examiner Trap:</strong> In Question 5 of the April 2018 examination and Question 6b of the October 2024 paper, candidates were asked to classify antiplatelet agents.
            </li>
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates who cited{' '}
              <strong>heparin, warfarin, dabigatran, or rivaroxaban</strong> received <strong>zero marks</strong>. Antiplatelets inhibit platelet adhesion, activation, and aggregation (primary haemostasis); anticoagulants target plasma clotting factors and fibrin generation (secondary haemostasis).
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Stating that Aspirin Inhibits Platelets Reversibly
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that aspirin binds competitively and reversibly, confusing it with conventional NSAIDs (e.g., ibuprofen, diclofenac).
            </li>
            <li>
              <strong>The Pharmacological Truth:</strong> Aspirin is an{' '}
              <strong>irreversible covalent acetylator of COX-1</strong>. Other NSAIDs produce competitive, reversible active-site inhibition that dissipates as drug concentrations fall.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Claiming Transfused Platelets Reverse Ticagrelor
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Suggesting an emergency pool of platelets for an acute intracranial bleed on ticagrelor.
            </li>
            <li>
              <strong>The Mechanism:</strong> Transfused platelets are immediately inhibited by high circulating plasma levels of active ticagrelor and its active metabolite (AR-C124910XX).
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Mismanaging Indwelling Epidural Catheters in Patients on DAPT (ESAIC/ESRA 2022 Guidelines)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Lethal Mistake:</strong> Removing an epidural catheter while a patient is receiving clopidogrel or ticagrelor, or re-initiating DAPT with a catheter in situ.
            </li>
            <li>
              <strong>The Reality:</strong> Catheter removal causes substantial vascular trauma to epidural venous plexuses. Withholding intervals for catheter removal are identical to needle puncture. Re-initiating{' '}
              <MathTex tex="\text{P2Y}_{12}" /> inhibitors with a catheter in place risks{' '}
              <strong>Spinal Epidural Haematoma (SEH)</strong> and irreversible cord paraplegia unless surgically decompressed{' '}
              <strong>within 6 hours</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Stopping Low-Dose Aspirin Electively Before Spine or Arthroplasty Surgery
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Mistake:</strong> Instructing every patient to stop low-dose aspirin 7 days before surgery.
            </li>
            <li>
              <strong>The Guideline Standard:</strong> Under ESAIC/ESRA 2022,{' '}
              <strong>low-dose aspirin (&lt;200 mg/day) monotherapy should be CONTINUED</strong> perioperatively for secondary cardiovascular prevention, as the risk of catastrophic stent thrombosis or myocardial infarction far outweighs the minor increase in surgical bleeding. It is NOT a contraindication to neuraxial anaesthesia.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <AntiplateletsPyqSection />
    </div>
  );
}
