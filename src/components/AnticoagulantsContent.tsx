import React from 'react';
import { MathTex } from './MathTex';
import { AnticoagulantsPyqSection } from './AnticoagulantsPyqSection';

export function AnticoagulantsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 13
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Anticoagulants
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ac-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Anticoagulants
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Anticoagulants
          </strong>{' '}
          are endogenous or exogenous pharmacological agents that arrest, attenuate, or retard the enzymatic propagation of the{' '}
          <strong>coagulation cascade</strong>.
        </p>
        <ul className="list-disc pl-5 space-y-3">
          <li>
            <strong>Targeting Secondary Haemostasis:</strong> Anticoagulants specifically modulate{' '}
            <strong>secondary haemostasis</strong>—the enzymatic cascade of serine proteases that culminates in the conversion of soluble fibrinogen into an insoluble cross-linked fibrin clot.
          </li>
          <li>
            <strong>The Conceptual Boundary (Crucial Examiner Distinction):</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-2">
              <li>
                <strong>Antiplatelet agents</strong> target <strong>primary haemostasis</strong> by blocking platelet tethering, activation, shape change, secretion, and aggregation (e.g., via COX-1,{' '}
                <MathTex tex="\text{P2Y}_{12}" />, or GP IIb/IIIa receptors).
              </li>
              <li>
                <strong>Anticoagulants</strong> target <strong>secondary haemostasis</strong> by suppressing the synthesis or catalytic activity of soluble clotting factors (predominantly{' '}
                <strong>Thrombin [Factor IIa]</strong> and <strong>activated Factor X [FXa]</strong>).
              </li>
              <li>
                <strong>Fibrinolytics (Thrombolytics)</strong> enzymatically degrade a{' '}
                <strong>pre-formed fibrin clot</strong> by converting plasminogen into active plasmin (e.g., alteplase, streptokinase).
              </li>
            </ul>
          </li>
        </ul>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/10 text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">Examiner Warning:</strong> In the Part I examinations, candidates who listed anticoagulants (heparin, warfarin, rivaroxaban, dabigatran) when asked to classify antiplatelet agents received{' '}
            <strong>zero marks</strong>.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ac-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Anticoagulants
        </h4>
        <p>
          Anticoagulants are classified systematically into <strong>Indirect-Acting</strong> (requiring an endogenous plasma cofactor like Antithrombin III or impairing hepatic zymogen synthesis) and{' '}
          <strong>Direct-Acting</strong> (catalytic active-site inhibition without cofactors):
        </p>

        {/* Anticoagulants Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 355"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Systematic classification of anticoagulants into indirect-acting and direct-acting agents"
          >
            <defs>
              <marker id="ac-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="240" y="6" width="340" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ANTICOAGULANTS CLASSIFICATION
            </text>

            {/* Primary split */}
            <line x1="410" y1="42" x2="410" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="56" x2="615" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="56" x2="205" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ac-cls-arr)" />
            <line x1="615" y1="56" x2="615" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ac-cls-arr)" />

            {/* Indirect Header */}
            <rect x="25" y="74" width="360" height="48" rx="8" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="205" y="94" textAnchor="middle" fill="#1E3A8A" fontSize="12.5" fontWeight="700">INDIRECT-ACTING</text>
            <text x="205" y="111" textAnchor="middle" fill="#1E40AF" fontSize="10.5">
              Require Antithrombin III cofactor or inhibit zymogen synthesis
            </text>

            {/* Direct Header */}
            <rect x="435" y="74" width="360" height="48" rx="8" fill="#D1FAE5" stroke="#059669" strokeWidth="1.6" />
            <text x="615" y="94" textAnchor="middle" fill="#065F46" fontSize="12.5" fontWeight="700">DIRECT-ACTING</text>
            <text x="615" y="111" textAnchor="middle" fill="#047857" fontSize="10.5">
              Direct active-site catalytic inhibition without cofactors
            </text>

            {/* Sub-branches */}
            <line x1="205" y1="122" x2="205" y2="136" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="108" y1="136" x2="305" y2="136" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="108" y1="136" x2="108" y2="152" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ac-cls-arr)" />
            <line x1="305" y1="136" x2="305" y2="152" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ac-cls-arr)" />

            <line x1="615" y1="122" x2="615" y2="136" stroke="#059669" strokeWidth="1.8" />
            <line x1="515" y1="136" x2="715" y2="136" stroke="#059669" strokeWidth="1.8" />
            <line x1="515" y1="136" x2="515" y2="152" stroke="#059669" strokeWidth="1.8" markerEnd="url(#ac-cls-arr)" />
            <line x1="715" y1="136" x2="715" y2="152" stroke="#059669" strokeWidth="1.8" markerEnd="url(#ac-cls-arr)" />

            {/* Col 1: ATIII-Dependent */}
            <rect x="12" y="156" width="194" height="190" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="12" y="156" width="194" height="40" rx="9" fill="#1D4ED8" />
            <text x="109" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">ATIII-DEPENDENT</text>
            <text x="109" y="189" textAnchor="middle" fill="#DBEAFE" fontSize="10">Factor Xa / IIa Inhibitors</text>
            <text x="22" y="214" fill="#1E293B" fontSize="10.5" fontWeight="700">&bull; UFH (anti-IIa : Xa = 1:1)</text>
            <text x="22" y="236" fill="#1E293B" fontSize="10.5" fontWeight="700">&bull; LMWHs:</text>
            <text x="32" y="254" fill="#334155" fontSize="10.5">&ndash; Enoxaparin (3.8:1)</text>
            <text x="32" y="272" fill="#334155" fontSize="10.5">&ndash; Dalteparin (2.7:1)</text>
            <text x="22" y="296" fill="#1E293B" fontSize="10.5" fontWeight="700">&bull; Pentasaccharide:</text>
            <text x="32" y="314" fill="#334155" fontSize="10.5">&ndash; Fondaparinux (pure Xa)</text>

            {/* Col 2: Vitamin K Antagonists */}
            <rect x="216" y="156" width="180" height="190" rx="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <rect x="216" y="156" width="180" height="40" rx="9" fill="#D97706" />
            <text x="306" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">VITAMIN K</text>
            <text x="306" y="189" textAnchor="middle" fill="#FEF3C7" fontSize="10">Antagonists (VKORC1)</text>
            <text x="230" y="220" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Warfarin</text>
            <text x="230" y="248" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Acenocoumarol</text>
            <text x="230" y="276" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Phenprocoumon</text>

            {/* Col 3: Direct Xa */}
            <rect x="422" y="156" width="186" height="190" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <rect x="422" y="156" width="186" height="40" rx="9" fill="#059669" />
            <text x="515" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">DIRECT FACTOR Xa</text>
            <text x="515" y="189" textAnchor="middle" fill="#D1FAE5" fontSize="10">Inhibitors (Oral &lsquo;Xabans&rsquo;)</text>
            <text x="438" y="220" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Rivaroxaban</text>
            <text x="438" y="248" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Apixaban</text>
            <text x="438" y="276" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Edoxaban</text>

            {/* Col 4: Direct Thrombin */}
            <rect x="618" y="156" width="190" height="190" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
            <rect x="618" y="156" width="190" height="40" rx="9" fill="#7C3AED" />
            <text x="713" y="174" textAnchor="middle" fill="#FFFFFF" fontSize="10.5" fontWeight="700">DIRECT THROMBIN</text>
            <text x="713" y="189" textAnchor="middle" fill="#EDE9FE" fontSize="10">Inhibitors (DTIs)</text>
            <text x="632" y="218" fill="#1E293B" fontSize="11" fontWeight="700">&bull; Parenteral:</text>
            <text x="644" y="238" fill="#334155" fontSize="11">&ndash; Bivalirudin</text>
            <text x="644" y="258" fill="#334155" fontSize="11">&ndash; Argatroban</text>
            <text x="632" y="286" fill="#1E293B" fontSize="11" fontWeight="700">&bull; Oral:</text>
            <text x="644" y="306" fill="#334155" fontSize="11">&ndash; Dabigatran</text>
          </svg>
        </div>

        {/* CLASS 1 */}
        <div id="ac-class-1" className="scroll-mt-6 space-y-8 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 1: Indirect Antithrombin-Dependent Inhibitors (Heparinoids)
          </h5>

          {/* A. UFH */}
          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Unfractionated Heparin (UFH)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Naturally occurring, heterogeneous sulfated glycosaminoglycan (acid mucopolysaccharide); indirect parenteral antithrombin III-dependent anticoagulant. Molecular weight ranges from{' '}
                <strong>3,000 to 40,000 Da</strong> (mean ~15,000 Da).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Possesses a unique, high-affinity <strong>pentasaccharide sequence</strong> that binds reversibly to{' '}
                    <strong>Antithrombin III (ATIII)</strong>.
                  </li>
                  <li>
                    Induces an allosteric conformational change in ATIII that{' '}
                    <strong>accelerates its enzymatic neutralization of Thrombin (Factor IIa) and Factor Xa by 1,000-fold</strong>.
                  </li>
                  <li>
                    <strong>The Ternary Complex &amp; Chain Length Rule:</strong> To neutralize{' '}
                    <strong>Thrombin (IIa)</strong>, heparin must bind simultaneously to both ATIII and thrombin in a ternary bridging complex; this strictly requires a molecular chain length of{' '}
                    <strong>
                      <MathTex tex="\ge 18" /> saccharide units
                    </strong>{' '}
                    (MW &gt;5,400 Da). In contrast, neutralization of <strong>Factor Xa</strong> requires only the pentasaccharide-induced allosteric change on ATIII, without requiring physical contact between heparin and FXa. Because UFH consists predominantly of long chains, it produces an{' '}
                    <strong>anti-IIa to anti-Xa ratio of exactly 1:1</strong>. At higher therapeutic concentrations, it also inhibits Factors IXa, XIa, XIIa, and blunts platelet aggregation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Therapeutic Anticoagulation (VTE Treatment, ACS, Systemic Embolism):</strong> IV loading bolus of{' '}
                    <strong>80 units/kg (or 5,000 units)</strong>, followed by continuous infusion of{' '}
                    <strong>18 units/kg/hr (typically ~1,000 IU/hr)</strong>.
                  </li>
                  <li>
                    <strong>Cardiopulmonary Bypass (CPB):</strong> <strong>300 to 400 units/kg IV bolus</strong>.
                  </li>
                  <li>
                    <strong>VTE Thromboprophylaxis:</strong> <strong>5,000 units SC 8- to 12-hourly</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Laboratory Monitoring:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Activated Partial Thromboplastin Time (APTT):</strong> The standard test used for therapeutic IV infusions; characterises the intrinsic and final common pathways. Target{' '}
                    <strong>APTT ratio of 1.5 to 2.5 times baseline</strong>. (Sample drawn 6 hours post-initiation or dosage change).
                  </li>
                  <li>
                    <strong>Activated Clotting Time (ACT):</strong> Point-of-care whole-blood test used during cardiac surgery / CPB. Target{' '}
                    <strong>ACT &gt;400 to 480 seconds</strong> prior to going on bypass.
                  </li>
                  <li>
                    <strong>Note:</strong> Routine monitoring is not required for low-dose subcutaneous thromboprophylaxis.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Antidote (Reversal Agent):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Protamine Sulfate:</strong> Strongly basic, polycationic low-molecular-weight protein derived from salmon sperm. Highly positively charged alkaline guanidine groups form a stable, inactive neutral salt with the strongly acidic, negatively charged sulfate groups of heparin.
                  </li>
                  <li>
                    <strong>Dose:</strong> <strong>1 mg of protamine neutralizes 100 units of UFH.</strong> Dose is adjusted based on the time elapsed since heparin administration (accounting for UFH&apos;s short half-life of ~60 min). Administer via{' '}
                    <strong>slow IV injection over 10 minutes</strong>; maximum single adult dose:{' '}
                    <strong>50 mg in any 10-minute period</strong>.
                  </li>
                  <li>
                    <strong>Side Effects of Protamine:</strong>
                    <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                      <li>
                        <strong>Cardiovascular Collapse:</strong> Rapid injection triggers severe{' '}
                        <strong>systemic hypotension secondary to non-immunologic histamine release</strong>.
                      </li>
                      <li>
                        <strong>Catastrophic Acute Pulmonary Hypertension:</strong> Mediated by complement activation and thromboxane{' '}
                        <MathTex tex="\text{A}_2" /> release, inducing acute right-ventricular afterload strain, dilation, left-ventricular underfilling via interventricular interdependence, and circulatory arrest.
                      </li>
                      <li>
                        <strong>Allergic / Anaphylactoid Reactions:</strong> Markedly elevated risk in patients with{' '}
                        <strong>fish/seafood allergy</strong>, prior exposure to{' '}
                        <strong>protamine-containing NPH insulin</strong>, or history of{' '}
                        <strong>vasectomy</strong> (due to anti-protamine antibodies against human sperm).
                      </li>
                      <li>
                        <strong>Paradoxical Anticoagulation (Overdose):</strong> If administered in excess of uncomplexed heparin,{' '}
                        <strong>free protamine acts as an anticoagulant itself</strong> by inhibiting platelets, blunting thrombin generation, and accelerating fibrin breakdown.
                      </li>
                    </ol>
                  </li>
                </ul>
              </li>
            </ul>

            {/* Protamine C-A-H Mnemonic Box */}
            <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
              <p className="font-semibold text-[#D59F0F]">Protamine Adverse Reactions: &ldquo;C-A-H&rdquo;</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>C</strong> – <strong>Cardiovascular collapse</strong> (histamine-mediated vasodilation &amp; pulmonary hypertension-induced RV failure).
                </li>
                <li>
                  <strong>A</strong> – <strong>Anaphylactoid / Allergic hypersensitivity</strong> (fish allergy, vasectomy, NPH protamine insulin).
                </li>
                <li>
                  <strong>H</strong> – <strong>Haemorrhage</strong> (paradoxical anticoagulant effect when administered in excess).
                </li>
              </ul>
            </div>

            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Exhibits non-linear, zero-order saturable clearance via internalization and degradation by{' '}
                    <strong>macrophages of the reticuloendothelial system and vascular endothelium</strong>, with a slower first-order renal clearance.
                  </li>
                  <li>
                    Elimination half-life is <strong>dose-dependent: 30 to 120 minutes</strong> (prolonged during CPB hypothermia).{' '}
                    <strong>Not dialysable.</strong>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Haemorrhage.</li>
                  <li>
                    <strong>Heparin-Induced Thrombocytopenia (HIT):</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Type I HIT (Benign):</strong> Non-immune, transient, modest platelet drop occurring within 1–2 days due to direct platelet aggregation; platelet counts rarely fall below <MathTex tex="100 \times 10^9/\text{L}" />; resolves spontaneously without stopping heparin.
                      </li>
                      <li>
                        <strong>Type II HIT (Immune-Mediated):</strong> Severe, life-threatening immunological reaction developing 5 to 10 days post-exposure. Mediated by IgG autoantibodies directed against multimolecular Heparin-Platelet Factor 4 (PF4) complexes. The Fc domains of these IgG antibodies cross-link platelet Fc<MathTex tex="\gamma" />RIIa receptors, inducing massive platelet aggregation, profound thrombocytopenia (typically a &gt;50% drop), and widespread paradoxically fatal arterial and venous thrombosis (Heparin-Induced Thrombocytopenia and Thrombosis, HITT).
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Bone Metabolism:</strong> Accelerates bone resorption and suppresses osteoblast function, causing osteoporosis with chronic therapy (&gt;3 months).
                  </li>
                  <li>
                    <strong>Endocrine:</strong> Direct toxic suppression of aldosterone synthesis in the adrenal zona glomerulosa, precipitating hyperkalaemia.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Low-Dose / Prophylactic UFH (5,000 U SC BD/TDS):</strong> Withhold for{' '}
                    <strong>4 hours</strong> before neuraxial block or catheter removal. Restart{' '}
                    <strong>1 hour</strong> post-procedure.
                  </li>
                  <li>
                    <strong>High-Dose / Therapeutic UFH (Continuous IV Infusion):</strong> Withhold for{' '}
                    <strong>4 to 6 hours</strong>; mandatory verification of a{' '}
                    <strong>normal APTT or ACT</strong> prior to puncture or catheter removal. Restart therapeutic infusion delayed{' '}
                    <strong>4 hours</strong> post-procedure.
                  </li>
                  <li>
                    <strong>Catheter in situ:</strong> Therapeutic UFH must{' '}
                    <strong>never be infused with an indwelling neuraxial catheter in place</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* B. LMWH */}
          <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Low-Molecular-Weight Heparins (LMWH: Enoxaparin, Dalteparin, Tinzaparin)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Semisynthetic, depolymerised glycosaminoglycan fragments derived from UFH; indirect parenteral factor Xa-predominant inhibitors. Molecular weight:{' '}
                <strong>2,000 to 8,000 Da (mean ~4,500 Da)</strong>.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Contains the identical ATIII-binding pentasaccharide sequence, but because the average fragment chain length is{' '}
                    <strong>&lt;18 saccharide units</strong>, it lacks the molecular length required to bridge ATIII to thrombin.
                  </li>
                  <li>
                    It efficiently accelerates the inactivation of <strong>Factor Xa</strong>, with minimal ability to enhance thrombin (IIa) neutralization.
                  </li>
                  <li>
                    Yields an <strong>anti-Xa to anti-IIa ratio ranging from 2:1 to 4:1</strong> (e.g., Enoxaparin ~3.8:1; Dalteparin ~2.7:1).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Enoxaparin VTE Prophylaxis:</strong> <strong>40 mg (4,000 IU) SC once daily</strong> (dose halved to 20 mg if{' '}
                    <MathTex tex="\text{CrCl} < 30\text{ mL/min}" />).
                  </li>
                  <li>
                    <strong>Enoxaparin VTE Treatment &amp; ACS:</strong> <strong>1 mg/kg (100 IU/kg) SC 12-hourly</strong> (or 1.5 mg/kg once daily).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Laboratory Monitoring:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Routine monitoring is not required</strong> due to high subcutaneous bioavailability (~90%) and predictable pharmacokinetics.
                  </li>
                  <li>
                    <strong>Chromogenic Anti-Factor Xa Assay:</strong> The only accurate quantitative test (APTT is not significantly prolonged and cannot be used). Indicated in{' '}
                    <strong>
                      severe renal failure (<MathTex tex="\text{CrCl} < 30\text{ mL/min}" />), pregnancy, extreme obesity (&gt;120 kg), or unexplained bleeding
                    </strong>
                    . Target peak anti-Xa level (drawn 4 hours post-dose): <strong>0.2 to 0.4 IU/mL</strong> for prophylaxis;{' '}
                    <strong>0.6 to 1.0 IU/mL</strong> for BD therapeutic dosing.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Antidote (Reversal Agent):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Protamine Sulfate:</strong> Provides only{' '}
                    <strong>partial reversal (maximum 50% to 60%)</strong>.
                  </li>
                  <li>
                    <strong>Dose:</strong> If enoxaparin was administered within the past 8 hours, give{' '}
                    <strong>1 mg protamine per 1 mg (100 IU) enoxaparin</strong>. If given 8–12 hours prior, give 0.5 mg protamine per 1 mg enoxaparin. Beyond 12 hours, reversal is generally unhelpful.
                  </li>
                  <li>
                    <strong>Why Reversal is Incomplete:</strong> Protamine ionically neutralizes only the longer heparin fragments that exert anti-IIa activity; it cannot bind or neutralize the short-chain oligosaccharide fragments that inactivate Factor Xa.
                  </li>
                  <li>
                    <strong>Investigational Reversal:</strong> <strong>Andexanet alfa</strong> partially reduces anti-Xa activity of enoxaparin; ciraparantag remains in development.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Does not bind non-specifically to endothelium or plasma proteins.</li>
                  <li>Excreted predominantly unchanged via renal glomerular filtration.</li>
                  <li>
                    Elimination half-life: <strong>3 to 6 hours</strong> (substantially prolonged in renal failure, leading to drug accumulation and haemorrhage).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong> Haemorrhage; dramatically lower incidence of Type II HIT (&lt;1%) and osteoporosis compared to UFH due to low affinity for PF4 and bone matrix.
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Low-Dose / Prophylactic LMWH (e.g., Enoxaparin 40 mg OD):</strong> Interruption window:{' '}
                    <strong>12 hours</strong> (extend to{' '}
                    <strong>
                      24 hours if <MathTex tex="\text{CrCl} < 30\text{ mL/min}" />
                    </strong>
                    ). Restart: <strong>4 hours post-puncture / catheter removal</strong>.
                  </li>
                  <li>
                    <strong>High-Dose / Therapeutic LMWH (e.g., Enoxaparin 1 mg/kg BD):</strong> Interruption window:{' '}
                    <strong>24 hours</strong> (extend to{' '}
                    <strong>
                      48 hours if <MathTex tex="\text{CrCl} < 30\text{ mL/min}" />
                    </strong>
                    , or verify{' '}
                    <strong>
                      anti-Xa <MathTex tex="\le 0.1\text{ IU/mL}" />
                    </strong>
                    ). Restart: <strong>24 hours post-procedure</strong>.
                  </li>
                  <li>
                    <strong>Catheter in situ:</strong> Therapeutic LMWH is{' '}
                    <strong>strictly contraindicated with an indwelling catheter</strong>; only prophylactic low-dose LMWH may be continued.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* C. Fondaparinux */}
          <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Synthetic Pentasaccharide: Fondaparinux
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Pure synthetic pentasaccharide; indirect parenteral selective Factor Xa inhibitor. Molecular weight:{' '}
                <strong>1,728 Da</strong>.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Selectively binds antithrombin III with high affinity, inducing a conformational change that accelerates ATIII-mediated{' '}
                <strong>neutralization of Factor Xa 300-fold</strong>. Possesses{' '}
                <strong>zero activity against Thrombin (Factor IIa)</strong> because its molecule cannot bridge ATIII to thrombin. Does not bind PF4; therefore,{' '}
                <strong>carries zero risk of HIT</strong>.
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong> Prophylaxis: <strong>2.5 mg SC once daily</strong>. Treatment:{' '}
                <strong>7.5 mg SC once daily</strong> (5 mg if &lt;50 kg; 10 mg if &gt;100 kg).
              </li>
              <li>
                <strong>Laboratory Monitoring:</strong> Routine testing is unnecessary. If required, measured using a{' '}
                <strong>calibrated chromogenic anti-Factor Xa assay</strong> (expressed in mg/L of fondaparinux).
              </li>
              <li>
                <strong>Antidote (Reversal Agent):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    No specific licensed antidote exists; protamine has <strong>zero efficacy</strong> against fondaparinux.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong> Bioavailability is 100%.{' '}
                <strong>Eliminated 100% unchanged via renal excretion.</strong> Elimination half-life:{' '}
                <strong>17 to 21 hours</strong>. Absolutely contraindicated in severe renal impairment (
                <MathTex tex="\text{CrCl} < 20\text{ mL/min}" />).
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Low-Dose Fondaparinux (2.5 mg/day):</strong> Discontinue <strong>36 hours prior</strong> (extend to{' '}
                    <strong>
                      72 hours if <MathTex tex="\text{CrCl} < 50\text{ mL/min}" />
                    </strong>
                    ). Next dose: <strong>12 hours post-catheter removal</strong>.
                  </li>
                  <li>
                    <strong>High-Dose Fondaparinux:</strong> Discontinue <strong>4 days prior</strong>, or verify anti-Xa{' '}
                    <MathTex tex="\le 0.1\text{ IU/mL}" />. Neuraxial blocks are generally not recommended with high doses.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* CLASS 2 */}
        <div id="ac-class-2" className="scroll-mt-6 space-y-4 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 2: Vitamin K Antagonists (VKAs: Warfarin)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Group &amp; Classification:</strong> Synthetic 4-hydroxycoumarin derivative; oral indirect anticoagulant. Administered as a{' '}
              <strong>
                racemic mixture of <MathTex tex="R" />- and <MathTex tex="S" />-enantiomers
              </strong>
              . The{' '}
              <strong>
                <MathTex tex="S" />-enantiomer is 2 to 5 times more biologically potent
              </strong>{' '}
              than the <MathTex tex="R" />-enantiomer.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Competitively inhibits the transmembrane enzyme{' '}
                  <strong>Vitamin K 2,3-Epoxide Reductase Complex 1 (VKORC1)</strong>.
                </li>
                <li>
                  Prevents the enzymatic reduction of vitamin K 2,3-epoxide into its active hydroquinone cofactor form (
                  <MathTex tex="\text{Vit K}_1\text{H}_2" />).
                </li>
                <li>
                  Deprives the enzyme{' '}
                  <strong>
                    <MathTex tex="\gamma" />-glutamyl carboxylase
                  </strong>{' '}
                  of its obligate cofactor, preventing the post-translational{' '}
                  <strong>
                    <MathTex tex="\gamma" />-carboxylation of glutamic acid residues
                  </strong>{' '}
                  into <MathTex tex="\gamma" />-carboxyglutamic acid (Gla domains) on the <MathTex tex="N" />-terminal ends of{' '}
                  <strong>Procoagulant Factors II (Prothrombin), VII, IX, and X</strong>, as well as{' '}
                  <strong>Anticoagulant Proteins C and S</strong>.
                </li>
                <li>
                  Lacking carboxylated Gla domains, these factors cannot coordinate with{' '}
                  <strong>
                    calcium ions (<MathTex tex="\text{Ca}^{2+}" />)
                  </strong>{' '}
                  to attach to negatively charged platelet membrane phospholipids, remaining biologically inactive.
                </li>
              </ul>
            </li>
            <li>
              <strong>The Paradoxical Procoagulant Window (Examiner&apos;s Gold Standard):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Warfarin has <strong>no effect on pre-existing circulating clotting factors</strong>.
                </li>
                <li>
                  Its therapeutic onset is dictated by the physiological degradation half-lives of circulating factors: Factor VII (~6 h){' '}
                  <MathTex tex="\rightarrow" /> Factor IX (~24 h) <MathTex tex="\rightarrow" /> Factor X (~36 h){' '}
                  <MathTex tex="\rightarrow" /> Factor II / Prothrombin (~60–72 h).
                </li>
                <li>
                  <strong>The Hazard:</strong> Protein C has an ultra-short half-life (~8 hours). Within the first 24 to 48 hours of starting warfarin, Protein C levels drop rapidly while prothrombin levels remain near normal. This precipitates a transient{' '}
                  <strong>paradoxical procoagulant / hypercoagulable state</strong> that can trigger microvascular thrombosis and{' '}
                  <strong>Warfarin-Induced Skin Necrosis</strong>. <strong>Clinical Rule:</strong> Always co-administer therapeutic bridging with parenteral heparin/LMWH until the INR has been therapeutic for{' '}
                  <MathTex tex="\ge 24\text{ hours}" />.
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage &amp; Dose:</strong> 2 to 9 mg once daily orally, individualized and titrated against the INR.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Target INR 2.0 to 3.0:</strong> Non-valvular AF, VTE treatment/prophylaxis, bioprosthetic valves.
                </li>
                <li>
                  <strong>Target INR 2.5 to 3.5:</strong> Mechanical prosthetic heart valves (especially mitral position).
                </li>
              </ul>
            </li>
            <li>
              <strong>Laboratory Monitoring:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Prothrombin Time / International Normalized Ratio (PT/INR):</strong> Reflects the extrinsic and final common pathways (Factors VII, X, II).
                </li>
                <li>
                  <MathTex tex="\text{INR} = (\text{PT}_{\text{patient}} / \text{PT}_{\text{control}})^{\text{ISI}}" />, where ISI is the International Sensitivity Index of the thromboplastin reagent.
                </li>
              </ul>
            </li>
            <li>
              <strong>Antidotes (Reversal Agents):</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-2.5">
                <li>
                  <strong>4-Factor Prothrombin Complex Concentrate (4F-PCC / Beriplex / Octaplex):</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Dose:</strong> 25 to 50 IU/kg IV. Contains concentrated human factors II, VII, IX, and X, plus Protein C and S.
                    </li>
                    <li>
                      <strong>Onset:</strong> Immediate normalization of INR within 10 to 15 minutes.
                    </li>
                    <li>
                      <strong>Side Effects:</strong> Low risk of thromboembolism, DIC with excessive repeat doses, and rare allergic reactions.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Phytomenadione (Intravenous Vitamin K1):</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Dose:</strong> 5 to 10 mg slow IV infusion.
                    </li>
                    <li>
                      <strong>Onset:</strong> Takes <strong>6 to 12 hours</strong> to stimulate de novo hepatic factor synthesis. Must be co-administered with PCC because the half-life of infused Factor VII in PCC is only ~6 hours; without Vitamin K, the patient suffers{' '}
                      <strong>rebound anticoagulation</strong> once PCC factors clear.
                    </li>
                    <li>
                      <strong>Side Effects:</strong> Anaphylactoid reactions with rapid IV injection; renders the patient refractory to warfarin re-anticoagulation for 1–2 weeks.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Fresh Frozen Plasma (FFP):</strong> 15 mL/kg IV; inferior to PCC due to delayed thawing, large volume requirements (~1–2 L risking TACO/TRALI), incomplete INR correction, and infection transmission risks.
                </li>
              </ol>
            </li>
            <li>
              <strong>Metabolism &amp; Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Oral bioavailability &gt;95%; highly bound to plasma albumin (&gt;99%; <MathTex tex="V_d \approx 0.14\text{ L/kg}" />).
                </li>
                <li>
                  Metabolised hepatically:{' '}
                  <strong>
                    <MathTex tex="S" />-enantiomer by CYP2C9
                  </strong>
                  ;{' '}
                  <strong>
                    <MathTex tex="R" />-enantiomer by CYP1A2, CYP2C19, and CYP3A4
                  </strong>
                  .
                </li>
                <li>
                  Elimination half-life: <strong>35 to 45 hours</strong>; excreted renally as inactive metabolites.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong> Haemorrhage; <strong>teratogenicity</strong> (contraindicated in pregnancy: causes bone hypoplasia, nasal flattening, and chondrodysplasia punctata in 1st trimester; fetal cerebral haemorrhage in 3rd trimester); purple toe syndrome; warfarin-induced skin necrosis.
            </li>
            <li>
              <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Pre-Procedure Discontinuation:</strong> Stop warfarin <strong>5 days prior to surgery</strong>.
                </li>
                <li>
                  <strong>Target for Neuraxial Puncture / Catheter Removal:</strong> INR must be{' '}
                  <MathTex tex="\le 1.4" /> (ideally normal <MathTex tex="\le 1.1" />).
                </li>
                <li>
                  <strong>Restart:</strong> Restart oral warfarin only <strong>after neuraxial catheter removal</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* CLASS 3 */}
        <div id="ac-class-3" className="scroll-mt-6 space-y-8 pt-6 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class 3: Direct Oral Anticoagulants (DOACs / NOACs)
          </h5>
          <p>
            DOACs act as competitive, reversible, active-site catalytic inhibitors that do not require plasma cofactors.
          </p>

          {/* DOAC Mnemonic Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
            <p className="font-semibold text-[#D59F0F]">
              DOAC Molecular Targets: &ldquo;Xa-bans vs. Throm-bi-gatran&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Rivarox-Xa-ban, Api-Xa-ban, Edo-Xa-ban <MathTex tex="\longrightarrow" /> Direct Factor{' '}
                <strong>Xa</strong> Inhibitors.
              </li>
              <li>
                Da-bi-gatran <MathTex tex="\longrightarrow" /> Direct Factor <strong>IIa (bi = 2)</strong> / Thrombin Inhibitor.
              </li>
            </ul>
          </div>

          {/* A. Direct Factor Xa Inhibitors */}
          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Direct Factor Xa Inhibitors (Rivaroxaban, Apixaban, Edoxaban)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Synthetic direct oral anticoagulants; small-molecule direct, reversible Factor Xa inhibitors (&ldquo;Xabans&rdquo;).
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Selectively and reversibly binds directly to the active catalytic site of{' '}
                <strong>both free Factor Xa and prothrombinase-bound Factor Xa</strong>. Halts the prothrombinase conversion of prothrombin (II) into thrombin (IIa) without inhibiting pre-existing thrombin or baseline platelet aggregation.
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Rivaroxaban:</strong> VTE Prophylaxis: <strong>10 mg OD</strong>. Non-Valvular AF:{' '}
                    <strong>20 mg OD</strong> (15 mg if <MathTex tex="\text{CrCl } 15\text{–}50\text{ mL/min}" />). VTE Treatment:{' '}
                    <strong>15 mg BD for 21 days, then 20 mg OD</strong>.
                  </li>
                  <li>
                    <strong>Apixaban:</strong> VTE Prophylaxis: <strong>2.5 mg BD</strong>. Non-Valvular AF:{' '}
                    <strong>5 mg BD</strong> (reduce to 2.5 mg BD if 2 of 3 met: age <MathTex tex="\ge 80" />, weight{' '}
                    <MathTex tex="\le 60\text{ kg}" />, creatinine <MathTex tex="\ge 133\ \mu\text{mol/L}" />). VTE Treatment:{' '}
                    <strong>10 mg BD for 7 days, then 5 mg BD</strong>.
                  </li>
                  <li>
                    <strong>Edoxaban:</strong> Non-Valvular AF &amp; VTE: <strong>60 mg OD</strong> (30 mg if{' '}
                    <MathTex tex="\text{CrCl } 15\text{–}50\text{ mL/min}" /> or weight <MathTex tex="\le 60\text{ kg}" />).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Laboratory Monitoring:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Routine monitoring is not required</strong> due to predictable pharmacokinetics and wide therapeutic windows.
                  </li>
                  <li>
                    <strong>When Testing is Required (Emergency surgery, major trauma, overdose):</strong> Standard coagulation assays (PT/INR and APTT) are unreliable and{' '}
                    <strong>cannot be used to quantify coagulopathy</strong>.
                  </li>
                  <li>
                    <strong>Calibrated Chromogenic Anti-Factor Xa Assay:</strong> Uses drug-specific calibrators (anti-Xa levels expressed in ng/mL of rivaroxaban or apixaban). Haemostatic threshold safe for major surgery/neuraxial block:{' '}
                    <strong>&lt;30 ng/mL</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Antidote (Reversal Agent):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Andexanet Alfa (Ondexxya):</strong> Recombinant, modified human Factor Xa decoy protein. The catalytic serine residue is substituted with alanine (preventing procoagulant enzymatic activity), and the membrane-anchoring Gla domain is removed. It binds and sequesters circulating rivaroxaban and apixaban with high affinity within 2 minutes.
                  </li>
                  <li>
                    <strong>Dose:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Low-Dose Regimen:</strong> <strong>400 mg IV bolus at 30 mg/min</strong>, followed by an infusion of{' '}
                        <strong>480 mg at 4 mg/min for 120 minutes</strong>. (Indicated if last dose was &gt;8 hours ago, or if rivaroxaban{' '}
                        <MathTex tex="\le 10\text{ mg}" /> / apixaban <MathTex tex="\le 5\text{ mg}" />).
                      </li>
                      <li>
                        <strong>High-Dose Regimen:</strong> <strong>800 mg IV bolus at 30 mg/min</strong>, followed by an infusion of{' '}
                        <strong>960 mg at 8 mg/min for 120 minutes</strong>. (Indicated if last dose was &lt;8 hours ago with rivaroxaban &gt;10 mg or apixaban &gt;5 mg).
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Side Effects:</strong> <strong>High incidence of prothrombotic events</strong> (DVT 6%, ischaemic stroke 5%, acute MI 3%) due to transient suppression of endogenous Tissue Factor Pathway Inhibitor (TFPI).
                  </li>
                  <li>
                    <strong>Alternative Reversal:</strong> If andexanet alfa is unavailable, administer{' '}
                    <strong>4-Factor PCC at 50 IU/kg IV</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Rivaroxaban:</strong> Bioavailability 80–100%; highly protein bound (92–95%). Dual clearance:{' '}
                    <strong>
                      one-third excreted unchanged renally; two-thirds hepatically metabolised by CYP3A4/CYP2J2 and non-CYP mechanisms
                    </strong>
                    . Half-life: <strong>5 to 9 hours</strong> (9 to 13 hours in elderly/renal impairment).
                  </li>
                  <li>
                    <strong>Apixaban:</strong> Bioavailability ~50%.{' '}
                    <strong>
                      Lowest renal dependence among DOACs (~27%); eliminated primarily via hepatic CYP3A4 and biliary/faecal excretion.
                    </strong>{' '}
                    Half-life: <strong>8 to 15 hours</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong> Haemorrhage (favourable reduction in intracranial bleeding vs. warfarin, but elevated GI mucosal bleeding); GI dyspepsia.
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Low-Dose Prophylaxis:</strong> Withhold <strong>24 hours for rivaroxaban/edoxaban</strong> (extend to{' '}
                    <strong>
                      30 hours if <MathTex tex="\text{CrCl} < 30\text{ mL/min}" />
                    </strong>
                    ); withhold <strong>36 hours for apixaban</strong>.
                  </li>
                  <li>
                    <strong>High-Dose Treatment:</strong> Withhold <strong>72 hours</strong> (or verify drug level{' '}
                    <strong>&lt;30 ng/mL</strong>).
                  </li>
                  <li>
                    <strong>Restart Interval:</strong> Low-dose prophylaxis restarted{' '}
                    <strong>6 hours post-puncture / catheter removal</strong>. High-dose treatment restarted after{' '}
                    <strong>24 hours</strong>. <strong>Never administer with an indwelling neuraxial catheter.</strong>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* B. Dabigatran */}
          <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Direct Thrombin Inhibitor: Dabigatran Etexilate
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Group &amp; Classification:</strong> Oral direct thrombin inhibitor (DTI); synthetic non-peptide benzamidine-based prodrug.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Dabigatran etexilate is an inactive, lipophilic prodrug. Following oral absorption, non-specific plasma and hepatic microsomal esterases hydrolyse it into{' '}
                <strong>active dabigatran</strong>. Dabigatran acts as a competitive, reversible direct inhibitor of{' '}
                <strong>both free and clot-bound Thrombin (Factor IIa)</strong>. It prevents thrombin-mediated cleavage of fibrinogen into fibrin, blocks positive-feedback factor activation (V, VIII, XI, XIII), and suppresses thrombin-induced platelet aggregation.
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>VTE Prophylaxis:</strong> <strong>220 mg once daily</strong> (150 mg if{' '}
                    <MathTex tex="\text{CrCl } 30\text{–}50\text{ mL/min}" /> or age <MathTex tex="\ge 75" />).
                  </li>
                  <li>
                    <strong>Non-Valvular AF &amp; VTE Treatment:</strong> <strong>150 mg BD</strong> (110 mg BD if age{' '}
                    <MathTex tex="\ge 80" /> or on verapamil).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Laboratory Monitoring:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Routine monitoring is not required. Standard PT/INR is insensitive. APTT can detect the presence of dabigatran qualitatively but lacks linearity at therapeutic/high concentrations.
                  </li>
                  <li>
                    <strong>Quantitative Assays:</strong> <strong>Dilute Thrombin Time (dTT / Hemoclot)</strong> or{' '}
                    <strong>Ecarin Clotting Time (ECT)</strong>. Haemostatic threshold for neuraxial block or surgery:{' '}
                    <strong>DTI level &lt;30 ng/mL (or normal Thrombin Time)</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Antidote (Reversal Agent):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Idarucizumab (Praxbind):</strong> Humanized monoclonal antibody antigen-binding fragment (Fab). Binds free and thrombin-bound dabigatran with an affinity{' '}
                    <strong>350 times greater than thrombin</strong>, neutralizing it within minutes.
                  </li>
                  <li>
                    <strong>Dose:</strong>{' '}
                    <strong>5 g IV administered as two consecutive 2.5 g boluses / infusions</strong> (each over 5–10 min).
                  </li>
                  <li>
                    <strong>Side Effects:</strong> Well-tolerated; mild headache, transient hypokalaemia, low immunogenic risk; does not exert prothrombotic rebound.
                  </li>
                  <li>
                    <strong>Alternative Clearance:</strong>{' '}
                    <strong>Intermittent Haemodialysis clears ~60% of active dabigatran within 2 to 4 hours</strong> due to its low plasma protein binding (~35%).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism &amp; Elimination:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Oral bioavailability is very low (~6.5%); capsules contain tartaric acid pellets to maintain an acidic microenvironment for absorption.
                  </li>
                  <li>
                    Low plasma protein binding (~35%); <MathTex tex="V_d \approx 1.0\text{ L/kg}" />.
                  </li>
                  <li>
                    <strong>Key Clearance Pathway: 80% to 85% is excreted unchanged by the kidneys.</strong>
                  </li>
                  <li>
                    Elimination half-life: <strong>12 to 14 hours in normal renal function</strong>; extends to{' '}
                    <strong>18 to 28 hours in severe renal impairment</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong> Haemorrhage;{' '}
                <strong>dyspepsia, gastritis, and abdominal pain (up to 35% of patients)</strong> caused by the caustic effect of tartaric acid pellets.
              </li>
              <li>
                <strong>Perioperative &amp; Neuraxial Management (ESAIC/ESRA 2022 Guidelines):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Low-Dose Prophylaxis:</strong> Discontinue <strong>48 hours prior</strong>.
                  </li>
                  <li>
                    <strong>High-Dose Treatment:</strong> Discontinue{' '}
                    <strong>
                      72 hours prior if <MathTex tex="\text{CrCl} > 80\text{ mL/min}" />
                    </strong>
                    ; extend to{' '}
                    <strong>
                      96 hours prior if <MathTex tex="\text{CrCl } 30\text{–}50\text{ mL/min}" />
                    </strong>{' '}
                    (or verify active drug level <strong>&lt;30 ng/mL</strong>).
                  </li>
                  <li>
                    <strong>Restart:</strong> Restart low-dose prophylaxis after{' '}
                    <strong>6 hours post-puncture / catheter removal</strong>; high-dose treatment restarted after{' '}
                    <strong>24 hours</strong>. <strong>Strictly contraindicated with an indwelling catheter.</strong>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ac-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparative Anticoagulant Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pharmacological Parameter</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Unfractionated Heparin (UFH)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Low-Molecular-Weight Heparin (LMWH)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Warfarin (VKA)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Direct Factor Xa Inhibitors (Xabans)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Dabigatran (DTI)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Primary Target</td>
                <td className="p-3.5">
                  ATIII <MathTex tex="\rightarrow" /> <strong>IIa &amp; Xa (1:1)</strong>
                </td>
                <td className="p-3.5">
                  ATIII <MathTex tex="\rightarrow" /> <strong>Xa &gt; IIa (2–4:1)</strong>
                </td>
                <td className="p-3.5">
                  <strong>VKORC1</strong> (II, VII, IX, X, Prot C/S)
                </td>
                <td className="p-3.5">
                  <strong>Factor Xa</strong> directly (free &amp; clot-bound)
                </td>
                <td className="p-3.5">
                  <strong>Thrombin (IIa)</strong> directly (free &amp; clot-bound)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Route of Admin.</td>
                <td className="p-3.5">IV infusion / SC</td>
                <td className="p-3.5">Subcutaneous (SC)</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Oral (prodrug)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Onset of Action</td>
                <td className="p-3.5">Immediate IV</td>
                <td className="p-3.5">30–60 min</td>
                <td className="p-3.5">
                  <strong>18–72 hours</strong> (delayed)
                </td>
                <td className="p-3.5">2–4 hours</td>
                <td className="p-3.5">1.5–3 hours</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Elimination Half-Life</td>
                <td className="p-3.5">30–120 minutes</td>
                <td className="p-3.5">3–6 hours</td>
                <td className="p-3.5">35–45 hours</td>
                <td className="p-3.5">5–13 hours</td>
                <td className="p-3.5">
                  <strong>12–14 hours</strong> (<MathTex tex="\uparrow" /> in CKD)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Elimination Route</td>
                <td className="p-3.5">Reticuloendothelial / Endothelial</td>
                <td className="p-3.5">Renal (Glomerular filtration)</td>
                <td className="p-3.5">Hepatic (CYP2C9 / CYP3A4)</td>
                <td className="p-3.5">Dual: 1/3 Renal, 2/3 Hepatic CYP3A4</td>
                <td className="p-3.5">80–85% Renal unchanged</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Laboratory Monitoring</td>
                <td className="p-3.5">
                  <strong>APTT</strong> (ratio 1.5–2.5) / ACT
                </td>
                <td className="p-3.5">
                  <strong>Anti-Xa activity</strong> (if renal failure)
                </td>
                <td className="p-3.5">
                  <strong>PT / INR</strong> (target 2–3 or 2.5–3.5)
                </td>
                <td className="p-3.5">None routine (calibrated anti-Xa &lt;30 ng/mL)</td>
                <td className="p-3.5">None routine (dTT / ECT / TT &lt;30 ng/mL)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Specific Antidote</td>
                <td className="p-3.5">
                  <strong>Protamine Sulfate</strong> (1 mg / 100 U)
                </td>
                <td className="p-3.5">Protamine (partial ~50–60%)</td>
                <td className="p-3.5">4F-PCC (25–50 IU/kg) + IV Vit K</td>
                <td className="p-3.5">
                  <strong>Andexanet Alfa</strong> (or 4F-PCC)
                </td>
                <td className="p-3.5">
                  <strong>Idarucizumab</strong> (5 g IV) / Dialysis
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Pre-Neuraxial Stop Time (Low / Proph. Dose)</td>
                <td className="p-3.5">
                  <strong>4 hours</strong>
                </td>
                <td className="p-3.5">
                  <strong>12 hours</strong> (24 h if CrCl &lt;30)
                </td>
                <td className="p-3.5">
                  <strong>5 days</strong> (target <MathTex tex="\text{INR} \le 1.4" />)
                </td>
                <td className="p-3.5">
                  <strong>24 hours</strong> (30 h if CrCl &lt;30; 36 h apixaban)
                </td>
                <td className="p-3.5">
                  <strong>48 hours</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Pre-Neuraxial Stop Time (High / Tx Dose)</td>
                <td className="p-3.5">
                  <strong>4–6 hours</strong> + normal APTT/ACT
                </td>
                <td className="p-3.5">
                  <strong>24 hours</strong> (48 h if CrCl &lt;30)
                </td>
                <td className="p-3.5">
                  <strong>5 days</strong> (target <MathTex tex="\text{INR} \le 1.4" />)
                </td>
                <td className="p-3.5">
                  <strong>72 hours</strong> (or level &lt;30 ng/mL)
                </td>
                <td className="p-3.5">
                  <strong>72 hours</strong> (96 h if CrCl 30–50)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Restart Delay Post-Catheter Removal</td>
                <td className="p-3.5">
                  <strong>1 hour</strong> (prophylaxis)
                </td>
                <td className="p-3.5">
                  <strong>4 hours</strong>
                </td>
                <td className="p-3.5">Post-catheter removal only</td>
                <td className="p-3.5">
                  <strong>6 hours</strong>
                </td>
                <td className="p-3.5">
                  <strong>6 hours</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="ac-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Anticoagulants with Antiplatelet Agents
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Examiner Trap:</strong> In Question 5 of the April 2018 examination and the October 2024 report, candidates were asked to classify antiplatelet drugs.
            </li>
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates who listed{' '}
              <strong>heparin, warfarin, dabigatran, or rivaroxaban</strong> received <strong>zero marks</strong>. Antiplatelets inhibit platelet adhesion, activation, and aggregation (primary haemostasis); anticoagulants target plasma serine proteases and fibrin generation (secondary haemostasis).
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Omitting the Paradoxical Procoagulant State of Warfarin
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that warfarin &ldquo;thins the blood starting at 12 hours&rdquo; without acknowledging its initial prothrombotic risk.
            </li>
            <li>
              <strong>The Model Fact:</strong> Examiners specifically awarded marks for explaining that warfarin suppresses{' '}
              <strong>Protein C and Protein S</strong> alongside Factors II, VII, IX, and X. Because{' '}
              <strong>Protein C has a short half-life (~8 hours)</strong>, its rapid disappearance creates an initial, temporary hypercoagulable window that requires parenteral heparin bridging.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. The Protamine Anticoagulation Paradox
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Believing that administering extra protamine provides a safety buffer against surgical bleeding.
            </li>
            <li>
              <strong>The Pharmacological Truth:</strong> When given in excess of circulating heparin,{' '}
              <strong>free protamine acts as an anticoagulant itself</strong>. It inhibits platelets, impairs thromboplastin generation, and accelerates clot lysis. Furthermore, rapid IV bolusing triggers catastrophic{' '}
              <strong>histamine-induced hypotension</strong> and{' '}
              <strong>thromboxane-induced fatal acute pulmonary hypertension</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misconceptions Regarding DOAC Bridging &amp; Monitoring
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates showed poor understanding of DOAC pharmacokinetics:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Standard coagulation assays (PT/INR and APTT){' '}
                  <strong>cannot be used to quantify DOAC coagulopathy</strong>; they lack sensitivity and linearity. Calibrated chromogenic anti-Xa assays (for xabans) or dilute thrombin time / ecarin clotting time (for dabigatran) are required.
                </li>
                <li>
                  Unlike warfarin, <strong>DOACs do NOT require bridging therapy with LMWH</strong> when interrupted electively due to their rapid onset (2–4 hours) and short elimination half-lives.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Removing Indwelling Epidural Catheters During Anticoagulation (ESAIC/ESRA Guidelines)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Lethal Mistake:</strong> Pulling a thoracic or lumbar epidural catheter while a patient is receiving therapeutic LMWH or shortly after a dose of rivaroxaban.
            </li>
            <li>
              <strong>The Reality:</strong> Catheter removal carries a vascular disruption risk identical to needle insertion. If removed while anticoagulant levels are elevated, venous bleeding from epidural plexuses forms a{' '}
              <strong>Spinal Epidural Haematoma (SEH)</strong>. Compressive cord ischaemia becomes irreversible unless an emergency decompressive laminectomy is performed{' '}
              <strong>within 6 hours</strong> of neurological symptom onset.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <AnticoagulantsPyqSection />
    </div>
  );
}
