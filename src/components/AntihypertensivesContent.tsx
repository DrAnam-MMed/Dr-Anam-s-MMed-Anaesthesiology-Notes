import React from 'react';
import { MathTex } from './MathTex';
import { AntihypertensivesPyqSection } from './AntihypertensivesPyqSection';

export function AntihypertensivesContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 12
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antihypertensives
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ah-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Antihypertensives
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Antihypertensive agents
          </strong>{' '}
          are pharmacological compounds administered to lower pathologically elevated systemic arterial blood pressure, thereby mitigating end-organ damage (cerebrovascular events, myocardial infarction, congestive heart failure, and nephropathy).
        </p>
        <p>From an applied physiological perspective:</p>
        <div className="overflow-x-auto py-3 px-4 rounded-xl border border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] text-center space-y-2">
          <MathTex
            display
            tex="\text{Mean Arterial Pressure (MAP)} = \text{Cardiac Output (CO)} \times \text{Systemic Vascular Resistance (SVR)}"
          />
          <MathTex
            display
            tex="\text{CO} = \text{Stroke Volume (SV)} \times \text{Heart Rate (HR)}"
          />
        </div>
        <p>
          Consequently, all antihypertensive drugs lower arterial pressure by reducing{' '}
          <strong>cardiac output</strong> (via negative chronotropy, negative inotropy, or decreased circulating volume/preload), reducing{' '}
          <strong>systemic vascular resistance</strong> (via arteriolar vasodilation), or modulating both simultaneously.
        </p>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ah-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms, Examples &amp; Side Effects
        </h4>

        {/* Antihypertensive Taxonomy Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 270"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Taxonomy of antihypertensive agents: RAAS inhibitors, sympatholytics, calcium channel blockers, and vasodilators/diuretics"
          >
            <defs>
              <marker id="ah-tax-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="200" y="6" width="420" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              TAXONOMY OF ANTIHYPERTENSIVE AGENTS
            </text>

            <line x1="410" y1="42" x2="410" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="58" x2="712" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="58" x2="108" y2="76" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ah-tax-arr)" />
            <line x1="309" y1="58" x2="309" y2="76" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ah-tax-arr)" />
            <line x1="511" y1="58" x2="511" y2="76" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ah-tax-arr)" />
            <line x1="712" y1="58" x2="712" y2="76" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ah-tax-arr)" />

            {/* Column 1 */}
            <rect x="14" y="80" width="188" height="178" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="14" y="80" width="188" height="44" rx="10" fill="#1D4ED8" />
            <text x="108" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">RAAS INHIBITORS</text>
            <text x="108" y="115" textAnchor="middle" fill="#DBEAFE" fontSize="10">(Renin, ACE, AT&#x2081;, MR)</text>
            <text x="26" y="148" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; ACE Inhibitors (ACEIs)</text>
            <text x="26" y="176" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; ARBs (AT&#x2081; Blockers)</text>
            <text x="26" y="204" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Aldosterone Antagonists</text>
            <text x="26" y="232" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Direct Renin Inhibitors</text>

            {/* Column 2 */}
            <rect x="215" y="80" width="188" height="178" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="215" y="80" width="188" height="44" rx="10" fill="#059669" />
            <text x="309" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">SYMPATHOLYTICS</text>
            <text x="309" y="115" textAnchor="middle" fill="#D1FAE5" fontSize="10">(Central, &alpha;, &beta;, &alpha;+&beta;)</text>
            <text x="227" y="148" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Central &alpha;&#x2082;-Agonists</text>
            <text x="227" y="176" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Selective &alpha;&#x2081;-Blockers</text>
            <text x="227" y="204" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; &beta;-Blockers (&beta;&#x2081;, &beta;&#x2082;)</text>
            <text x="227" y="232" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Mixed &alpha;/&beta;-Blockers</text>

            {/* Column 3 */}
            <rect x="417" y="80" width="188" height="178" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <rect x="417" y="80" width="188" height="44" rx="10" fill="#D97706" />
            <text x="511" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">CALCIUM CHANNEL</text>
            <text x="511" y="115" textAnchor="middle" fill="#FEF3C7" fontSize="10.5" fontWeight="700">BLOCKERS (CCBs)</text>
            <text x="429" y="152" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Dihydropyridines (DHP)</text>
            <text x="439" y="168" fill="#64748B" fontSize="10">(Vascular selective)</text>
            <text x="429" y="194" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Phenylalkylamines</text>
            <text x="439" y="210" fill="#64748B" fontSize="10">(Cardio-selective)</text>
            <text x="429" y="234" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Benzothiazepines</text>

            {/* Column 4 */}
            <rect x="618" y="80" width="188" height="178" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
            <rect x="618" y="80" width="188" height="44" rx="10" fill="#7C3AED" />
            <text x="712" y="100" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">DIRECT &amp; INDIRECT</text>
            <text x="712" y="115" textAnchor="middle" fill="#EDE9FE" fontSize="10.5" fontWeight="700">VASODILATORS</text>
            <text x="630" y="148" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Nitrodilators (NO)</text>
            <text x="630" y="176" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; K&plus; Channel Openers</text>
            <text x="630" y="204" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Hydralazine</text>
            <text x="630" y="232" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Diuretics (Thiazides)</text>
          </svg>
        </div>

        {/* B-A-N-D-V-O Mnemonic Box */}
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-5 sm:p-6 space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Intraoperative Hypertensive Crisis Agents: The &ldquo;B-A-N-D-V-O&rdquo; Stepladder:
          </h5>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>B</strong> –{' '}
              <strong>
                <MathTex tex="\beta" />-Blockers
              </strong>{' '}
              (Esmolol 0.5–1 mg/kg IV, Labetalol 5–20 mg IV).
            </li>
            <li>
              <strong>A</strong> –{' '}
              <strong>
                <MathTex tex="\alpha_2" />-Agonists
              </strong>{' '}
              (Clonidine 1–2 <MathTex tex="\mu\text{g/kg}" />, Dexmedetomidine).
            </li>
            <li>
              <strong>N</strong> – <strong>Nitrates / Nitrodilators</strong> (SNP 0.2–5{' '}
              <MathTex tex="\mu\text{g/kg/min}" />, GTN).
            </li>
            <li>
              <strong>D</strong> – <strong>Direct arteriolar dilators</strong> (Hydralazine 5–10 mg IV).
            </li>
            <li>
              <strong>V</strong> – <strong>Volatile anaesthetics / Propofol</strong> (deepen hypnotic depth).
            </li>
            <li>
              <strong>O</strong> – <strong>Opioids</strong> (Remifentanil / Fentanyl blunting surgical stimulation).
            </li>
          </ul>
        </div>

        {/* 2A */}
        <div id="ah-sec-2a" className="scroll-mt-6 space-y-6 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Renin-Angiotensin-Aldosterone System (RAAS) Inhibitors
          </h5>

          {/* 1. ACEIs */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Angiotensin-Converting Enzyme Inhibitors (ACEIs)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Competitively inhibit <strong>peptidyl-dipeptidase A (angiotensin-converting enzyme)</strong>, preventing the hydrolytic conversion of inactive <strong>angiotensin I to the potent vasoconstrictor angiotensin II</strong>.
                  </li>
                  <li>
                    Simultaneously block the degradation of <strong>bradykinin</strong> (a potent endogenous vasodilator that stimulates endothelial nitric oxide and prostacyclin release).
                  </li>
                  <li>
                    <strong>Systemic Hemodynamic Actions:</strong> Produce balanced arterial and venous vasodilation (afterload reduction &gt; preload reduction), downregulate sympathetic outflow (by inhibiting Ang II-mediated presynaptic noradrenaline release), and reduce aldosterone secretion, promoting natriuresis without altering baseline GFR under normal perfusion. They also blunt long-term cardiac and vascular hypertrophy/remodeling.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Ramipril</strong> (prodrug bioactivated to ramiprilat), <strong>Enalapril</strong>, <strong>Captopril</strong> (active drug, short duration), <strong>Lisinopril</strong> (water-soluble, excreted unchanged).
              </li>
              <li>
                <strong>Adverse / Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Dry, Intractable Cough (5–20%):</strong> Mediated by pulmonary accumulation of <strong>bradykinin, substance P, and prostaglandins</strong>.
                  </li>
                  <li>
                    <strong>Angioedema:</strong> Life-threatening bradykinin-mediated swelling of the tongue, glottis, and pharynx.
                  </li>
                  <li>
                    <strong>Hyperkalaemia:</strong> Secondary to reduced aldosterone-driven <MathTex tex="\text{Na}^+/\text{K}^+" /> exchange in the cortical collecting duct.
                  </li>
                  <li>
                    <strong>Acute Renal Impairment / Failure:</strong> Angiotensin II preferentially constricts the <strong>efferent glomerular arteriole</strong> to maintain filtration pressure. Inhibiting Ang II in bilateral renal artery stenosis or severe hypovolaemia causes glomerular capillary hydrostatic pressure to plunge.
                  </li>
                  <li>
                    <strong>Refractory Intraoperative &ldquo;Vasoplegic&rdquo; Hypotension:</strong> Chronic ACE inhibition uncouples compensatory vasoconstrictor responses under general anaesthesia, leading to profound hypotension that can be resistant to phenylephrine and ephedrine, requiring vasopressin/terlipressin or methylene blue.
                  </li>
                </ul>
              </li>
            </ul>

            {/* CAPTOPRIL Mnemonic Box */}
            <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
              <p className="font-semibold text-[#D59F0F]">
                ACE Inhibitor Adverse Profile: The &ldquo;C-A-P-T-O-P-R-I-L&rdquo; Mnemonic:
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>C</strong> – <strong>Cough</strong> (bradykinin / substance P accumulation).
                </li>
                <li>
                  <strong>A</strong> – <strong>Angioedema</strong> (swelling of glottis/tongue).
                </li>
                <li>
                  <strong>P</strong> – <strong>Potassium elevation</strong> (hyperkalaemia).
                </li>
                <li>
                  <strong>T</strong> – <strong>Taste changes</strong> (dysgeusia).
                </li>
                <li>
                  <strong>O</strong> – <strong>Orthostatic / first-dose hypotension</strong>.
                </li>
                <li>
                  <strong>P</strong> – <strong>Pregnancy contraindication</strong> (teratogenic / fetal renal dysgenesis).
                </li>
                <li>
                  <strong>R</strong> – <strong>Renal artery stenosis acute renal failure</strong>.
                </li>
                <li>
                  <strong>I</strong> – <strong>Intraoperative refractory vasoplegia</strong>.
                </li>
                <li>
                  <strong>L</strong> – <strong>Leucopenia / agranulocytosis</strong> (rare idiosyncratic).
                </li>
              </ul>
            </div>
          </div>

          {/* 2. ARBs */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Angiotensin II Type 1 (<MathTex tex="\text{AT}_1" />) Receptor Blockers (ARBs)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Competitive, insurmountable antagonism of{' '}
                <strong>
                  <MathTex tex="\text{AT}_1" /> receptors
                </strong>{' '}
                in vascular smooth muscle and the adrenal cortex. This blocks all Ang II-mediated vasoconstriction and aldosterone release while leaving the{' '}
                <strong>
                  <MathTex tex="\text{AT}_2" /> receptor unblocked
                </strong>{' '}
                (permitting ongoing anti-proliferative vasodilation).
                <ul className="list-disc pl-5 mt-1.5">
                  <li>
                    <strong>Key Distinction from ACEIs:</strong> ARBs <strong>do not inhibit kinase II / ACE</strong>; hence, <strong>bradykinin does not accumulate</strong>, virtually eliminating the dry cough.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Losartan</strong> (active carboxylic acid metabolite EXP3174), <strong>Candesartan</strong>, <strong>Valsartan</strong>.
              </li>
              <li>
                <strong>Adverse Effects:</strong> First-dose hypotension, hyperkalaemia, deterioration of renal function in renal artery stenosis, teratogenicity (fetal renal dysgenesis/oligohydramnios—contraindicated in pregnancy), and refractory intraoperative hypotension.
              </li>
            </ul>
          </div>
        </div>

        {/* 2B */}
        <div id="ah-sec-2b" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Sympatholytic Agents
          </h5>

          {/* 1. Central Alpha-2 Agonists */}
          <div className="space-y-2.5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Centrally Acting <MathTex tex="\alpha_2" />-Adrenoceptor Agonists
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Stimulate post-synaptic{' '}
                <strong>
                  <MathTex tex="\alpha_2" />-adrenoceptors within the nucleus tractus solitarius (NTS) and the rostral ventrolateral medulla (RVLM)
                </strong>
                , reducing sympathetic outflow from the central nervous system to the peripheral vasculature and heart. Secondarily increase vagal parasympathetic tone.
              </li>
              <li>
                <strong>Examples:</strong> <strong>Clonidine</strong> (<MathTex tex="\alpha_2:\alpha_1" /> selectivity 200:1), <strong>Dexmedetomidine</strong> (<MathTex tex="\alpha_2:\alpha_1" /> selectivity 1620:1),{' '}
                <strong>
                  <MathTex tex="\alpha" />-Methyldopa
                </strong>{' '}
                (centrally metabolized to <MathTex tex="\alpha" />-methylnoradrenaline).
              </li>
              <li>
                <strong>Adverse Effects:</strong> Sedation, marked dry mouth (antisialagogue), sinus bradycardia, and <strong>life-threatening rebound hypertensive crisis</strong> upon abrupt cessation (due to massive surge in unblocked catecholamines). <strong>Methyldopa specifically:</strong> Positive direct Coombs test (10–20%), autoimmune haemolytic anaemia, and drug-induced hepatitis.
              </li>
            </ul>
          </div>

          {/* 2. Beta-Blockers */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. <MathTex tex="\beta" />-Adrenoceptor Antagonists (<MathTex tex="\beta" />-Blockers)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Competitive antagonism of catecholamines at{' '}
                <strong>
                  <MathTex tex="\beta_1" />-receptors
                </strong>{' '}
                in cardiac tissue (causing negative inotropy, negative chronotropy, and decreased myocardial oxygen consumption). Crucially, they block{' '}
                <strong>
                  <MathTex tex="\beta_1" />-receptors on renal juxtaglomerular cells
                </strong>
                , reducing renin secretion and suppressing downstream Ang II and aldosterone.
              </li>
              <li>
                <strong>Classification &amp; Examples:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>
                      <MathTex tex="\beta_1" />-Cardioselective (at standard doses):
                    </strong>{' '}
                    <strong>Esmolol</strong> (ultra-short acting, metabolized by red blood cell esterases; half-life ~9 min), <strong>Metoprolol</strong>, <strong>Atenolol</strong>, <strong>Bisoprolol</strong>.
                  </li>
                  <li>
                    <strong>
                      Non-Selective (<MathTex tex="\beta_1 + \beta_2" />):
                    </strong>{' '}
                    <strong>Propranolol</strong> (lacks ISA, lipophilic, crosses BBB), <strong>Timolol</strong>.
                  </li>
                  <li>
                    <strong>
                      Combined <MathTex tex="\alpha_1" /> and <MathTex tex="\beta" />-Blockers:
                    </strong>{' '}
                    <strong>Labetalol</strong> (<MathTex tex="\alpha_1:\beta" /> ratio 1:3 oral, 1:7 IV), <strong>Carvedilol</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Adverse Effects:</strong> Severe bradycardia, AV block, acute heart failure, bronchospasm in asthma/COPD (via <MathTex tex="\beta_2" />-blockade), exacerbation of peripheral vascular disease, and <strong>masking of hypoglycaemic autonomic warning signs (tachycardia, tremor)</strong> in diabetics.
              </li>
            </ul>
          </div>

          {/* 3. Alpha-Blockers */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. <MathTex tex="\alpha" />-Adrenoceptor Antagonists (<MathTex tex="\alpha" />-Blockers)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>
                      Selective <MathTex tex="\alpha_1" />-Antagonists:
                    </strong>{' '}
                    Block post-synaptic vascular <MathTex tex="\alpha_1" />-receptors, producing arteriolar and venous dilation without blocking presynaptic inhibitory <MathTex tex="\alpha_2" />-receptors, resulting in vasodilation with minimal reflex tachycardia.
                  </li>
                  <li>
                    <strong>
                      Non-Selective <MathTex tex="\alpha" />-Antagonists:
                    </strong>{' '}
                    Block both <MathTex tex="\alpha_1" /> and <MathTex tex="\alpha_2" /> receptors. Presynaptic <MathTex tex="\alpha_2" />-blockade disinhibits noradrenaline release, precipitating pronounced reflex tachycardia.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Prazosin</strong>, <strong>Doxazosin</strong> (selective <MathTex tex="\alpha_1" />); <strong>Phentolamine</strong> (competitive non-selective <MathTex tex="\alpha_{1/2}" />); <strong>Phenoxybenzamine</strong> (haloalkylamine that binds <strong>irreversibly via covalent alkylation</strong> to <MathTex tex="\alpha" />-receptors).
              </li>
              <li>
                <strong>Adverse Effects:</strong> Severe <strong>first-dose postural hypotension and syncope</strong>, reflex tachycardia, nasal congestion, and miosis.
              </li>
            </ul>
          </div>
        </div>

        {/* 2C */}
        <div id="ah-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Calcium Channel Blockers (CCBs)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Bind with high specificity to the <MathTex tex="\alpha_1" />-subunit of <strong>voltage-gated L-type (&ldquo;Long-lasting&rdquo;) calcium channels</strong> on vascular smooth muscle and cardiac myocytes, stabilizing the channel in its <strong>closed inactive state</strong>.
                </li>
                <li>
                  Inhibits inward trans-sarcolemmal <MathTex tex="\text{Ca}^{2+}" /> influx during Phase 2 of the myocardial action potential and Phase 0 of the sinoatrial/AV nodal action potential.
                </li>
                <li>
                  Produces relaxation of arterial resistance vessels (reducing afterload and SVR) with minimal effect on venous capacitance vessels.
                </li>
              </ul>
            </li>
            <li>
              <strong>Chemical Subclasses &amp; Examples:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Dihydropyridines (Vascular-selective):</strong> <strong>Amlodipine</strong>, <strong>Nifedipine</strong>, <strong>Nicardipine</strong>, <strong>Clevidipine</strong> (ultra-short-acting, hydrolyzed by blood/tissue esterases; onset 2–4 min).
                </li>
                <li>
                  <strong>Phenylalkylamines (Myocardial/Nodal-selective):</strong> <strong>Verapamil</strong> (predominantly negative inotropic, chronotropic, and dromotropic).
                </li>
                <li>
                  <strong>Benzothiazepines (Intermediate):</strong> <strong>Diltiazem</strong> (balanced vascular vasodilation and nodal slowing).
                </li>
              </ul>
            </li>
            <li>
              <strong>Adverse Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Dihydropyridines:</strong> Flushing, pounding headache, <strong>peripheral pedal oedema</strong> (pre-capillary arteriolar dilation without venous dilation, elevating trans-capillary hydrostatic pressure), and reflex tachycardia.
                </li>
                <li>
                  <strong>Non-Dihydropyridines:</strong> Severe bradycardia, complete heart block, cardiogenic shock, and potentiation of neuromuscular blocking agents.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2D */}
        <div id="ah-sec-2d" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Direct Vasodilators &amp; Nitrodilators
          </h5>

          {/* 1. SNP */}
          <div className="space-y-2.5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Sodium Nitroprusside (SNP)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Inorganic iron, cyanide, and nitroso complex. Reacts directly with <strong>tissue sulfhydryl groups and oxyhaemoglobin</strong> without enzymatic cleavage, releasing <strong>free nitric oxide (NO)</strong>. NO activates soluble guanylyl cyclase, generating <strong>cyclic GMP (cGMP)</strong>, which activates protein kinase G (PKG), extrudes intracellular <MathTex tex="\text{Ca}^{2+}" />, and produces <strong>potent, balanced arteriolar and venous vasodilation</strong>.
              </li>
              <li>
                <strong>Adverse / Toxic Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Rapid rebound hypertension upon discontinuation.</li>
                  <li>
                    <strong>Cyanide and Thiocyanate Toxicity:</strong> Metabolism of 1 mole of SNP releases 5 moles of cyanide ion. Cyanide binds to ferric (<MathTex tex="\text{Fe}^{3+}" />) iron in <strong>mitochondrial cytochrome oxidase</strong>, arresting aerobic oxidative phosphorylation and causing severe <strong>anion-gap lactic acidosis, tachycardia, rising mixed venous oxygen saturation (<MathTex tex="\text{SvO}_2" />), and tachyphylaxis</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. GTN */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Glyceryl Trinitrate (GTN)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> An organic nitrate that requires enzymatic denitration by mitochondrial <strong>aldehyde dehydrogenase (ALDH-2)</strong> to generate nitric oxide. At clinical doses, it produces <strong>predominant venous capacitance vasodilation</strong>, reducing right- and left-ventricular preload, end-diastolic wall tension, and myocardial oxygen demand.
              </li>
              <li>
                <strong>Adverse Effects:</strong> Throbbing headache (meningeal vasodilation), postural hypotension, reflex tachycardia, and <strong>tachyphylaxis / nitrate tolerance</strong> upon continuous infusion (due to depletion of essential intracellular sulfhydryl donors).
              </li>
            </ul>
          </div>

          {/* 3. Hydralazine */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Hydralazine
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Direct-acting <strong>arteriolar vasodilator</strong> (negligible action on venous capacitance vessels). Likely inhibits <MathTex tex="\text{IP}_3" />-mediated <MathTex tex="\text{Ca}^{2+}" /> release from the vascular sarcoplasmic reticulum and stimulates endothelial NO release.
              </li>
              <li>
                <strong>Adverse Effects:</strong> Pronounced <strong>compensatory baroreceptor-mediated reflex tachycardia, palpitations, and increased cardiac output</strong> (can precipitate myocardial ischaemia/angina); sodium and water retention; and drug-induced <strong>Systemic Lupus Erythematosus (SLE)</strong> in slow hepatic acetylators on chronic high doses.
              </li>
            </ul>
          </div>

          {/* 4. K_ATP Channel Openers */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              4. Potassium (<MathTex tex="\text{K}_{\text{ATP}}" />) Channel Openers
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Examples:</strong> <strong>Nicorandil</strong>, <strong>Minoxidil</strong>, <strong>Diazoxide</strong>.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Open ATP-sensitive potassium channels in vascular smooth muscle, causing <MathTex tex="\text{K}^+" /> efflux, membrane hyperpolarization, closure of voltage-dependent <MathTex tex="\text{Ca}^{2+}" /> channels, and potent arteriolar vasodilation. Nicorandil features a hybrid nitrate moiety providing concurrent venodilation.
              </li>
              <li>
                <strong>Adverse Effects:</strong> Giant painful mucosal/oral apthous ulcerations (nicorandil); hypertrichosis (minoxidil); hyperglycaemia via inhibition of pancreatic insulin secretion (diazoxide).
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ah-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix of Major Antihypertensives
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Agent</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Receptor / Molecular Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Hemodynamic Profile (<MathTex tex="\Delta" /> CO / <MathTex tex="\Delta" /> SVR)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Onset &amp; Duration</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Clinical Indications</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Side Effects / Toxicities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">ACE Inhibitor</td>
                <td className="p-3.5">Ramipril</td>
                <td className="p-3.5">Angiotensin-converting enzyme</td>
                <td className="p-3.5">
                  <MathTex tex="\leftrightarrow / \uparrow \text{ CO}" />, <MathTex tex="\downarrow\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Slow onset; lasts 24 h</td>
                <td className="p-3.5">Essential HTN, CHF, diabetic nephropathy</td>
                <td className="p-3.5">Dry cough (bradykinin), angioedema, hyperkalaemia, vasoplegia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\text{AT}_1" /> Blocker
                </td>
                <td className="p-3.5">Losartan</td>
                <td className="p-3.5">Angiotensin II Type 1 receptor</td>
                <td className="p-3.5">
                  <MathTex tex="\leftrightarrow / \uparrow \text{ CO}" />, <MathTex tex="\downarrow\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Slow onset; lasts 24 h</td>
                <td className="p-3.5">HTN in ACEI-intolerant patients</td>
                <td className="p-3.5">
                  Hyperkalaemia, renal failure in bilateral RAS; <strong>no cough</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Dihydropyridine CCB</td>
                <td className="p-3.5">Amlodipine</td>
                <td className="p-3.5">
                  L-type <MathTex tex="\text{Ca}^{2+}" /> channel (inactive state)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\leftrightarrow / \uparrow \text{ CO}" />, <MathTex tex="\downarrow\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Gradual; prolonged</td>
                <td className="p-3.5">Essential HTN, chronic stable angina</td>
                <td className="p-3.5">Pedal oedema, headache, flushing, reflex tachycardia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Non-Dihydropyridine</td>
                <td className="p-3.5">Verapamil</td>
                <td className="p-3.5">
                  L-type <MathTex tex="\text{Ca}^{2+}" /> channel (cardiac &gt; vascular)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow\downarrow \text{ CO}" />, <MathTex tex="\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Rapid IV / mod PO</td>
                <td className="p-3.5">SVT, rate control in AF, angina</td>
                <td className="p-3.5">Severe bradycardia, AV block, heart failure, constipation</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\beta_1" />-Selective Blocker
                </td>
                <td className="p-3.5">Esmolol</td>
                <td className="p-3.5">
                  <MathTex tex="\beta_1" />-Adrenoceptor (<MathTex tex="G_s" /> uncoupling)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow\downarrow \text{ CO}" />, <MathTex tex="\leftrightarrow / \downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Rapid (1 min); 10–15 min</td>
                <td className="p-3.5">Intraop crisis, SVT, dissection</td>
                <td className="p-3.5">Bradycardia, hypotension, heart failure, bronchospasm at high doses</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  Mixed <MathTex tex="\alpha/\beta" /> Blocker
                </td>
                <td className="p-3.5">Labetalol</td>
                <td className="p-3.5">
                  <MathTex tex="\alpha_1" /> and <MathTex tex="\beta_1/\beta_2" /> receptors
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow \text{ CO}" />, <MathTex tex="\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">5–10 min IV; 2–4 h PO</td>
                <td className="p-3.5">Pre-eclampsia, acute dissection, perioperative crisis</td>
                <td className="p-3.5">Bradycardia, postural hypotension, bronchospasm</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  Central <MathTex tex="\alpha_2" />-Agonist
                </td>
                <td className="p-3.5">Clonidine</td>
                <td className="p-3.5">
                  Central post-synaptic <MathTex tex="\alpha_2" /> (RVLM/NTS)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow \text{ CO}" />, <MathTex tex="\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">10–20 min IV; lasts 6–10 h</td>
                <td className="p-3.5">HTN, opioid withdrawal, sedation adjunct</td>
                <td className="p-3.5">
                  Sedation, dry mouth, <strong>lethal rebound hypertension on stopping</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Direct Vasodilator</td>
                <td className="p-3.5">Hydralazine</td>
                <td className="p-3.5">
                  Vascular smooth muscle <MathTex tex="\text{IP}_3/\text{Ca}^{2+}" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow\uparrow \text{ CO}" />, <MathTex tex="\downarrow\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">10–20 min IV; lasts 3–6 h</td>
                <td className="p-3.5">Pregnancy HTN, severe refractory HTN</td>
                <td className="p-3.5">Marked reflex tachycardia, headache, drug-induced SLE</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Balanced Nitrodilator</td>
                <td className="p-3.5">Sodium Nitroprusside</td>
                <td className="p-3.5">
                  Direct sulfhydryl reaction <MathTex tex="\rightarrow \text{NO}" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="\leftrightarrow / \uparrow \text{ CO}" />, <MathTex tex="\downarrow\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">Immediate (30 s); 2–5 min</td>
                <td className="p-3.5">Hypertensive emergency, controlled hypotension</td>
                <td className="p-3.5">Cyanide / thiocyanate toxicity, lactic acidosis, reflex tachycardia</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="ah-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing General Antihypertensives with Acute Intraoperative Agents
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> In the October 2015 and October 2024 papers on <strong>managing an intraoperative hypertensive crisis</strong>, many candidates failed by regurgitating chronic oral medications (e.g., amlodipine, ramipril, oral bendroflumethiazide).
            </li>
            <li>
              <strong>The Examiner Feedback:</strong>
            </li>
            <li>
              &ldquo;Only 29% passed... Many candidates merely regurgitated the whole list of antihypertensive drugs as their answer, failing to appreciate that what was required was a discussion on drugs that can be used in the intraoperative setting. Oral antihypertensive is not an accepted answer... Preference only to drugs that were easily available during the conduct of anaesthesia, given intravenously or via inhalational route for a rapid, titratable effect.&rdquo;
            </li>
            <li>
              <strong>The Full-Mark Strategy:</strong> For acute/intraoperative crisis questions, restrict answers strictly to <strong>rapidly titratable intravenous or inhalational agents</strong>:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Deepening of anaesthesia / analgesia:</strong> Propofol, Volatile agents (Sevoflurane/Isoflurane), Remifentanil.
                </li>
                <li>
                  <strong>
                    <MathTex tex="\beta" />-Blockers:
                  </strong>{' '}
                  Esmolol (1 mg/kg loading, titrated infusion), Labetalol.
                </li>
                <li>
                  <strong>Nitrovasodilators:</strong> Sodium nitroprusside, Glyceryl trinitrate.
                </li>
                <li>
                  <strong>Direct Vasodilators:</strong> Hydralazine.
                </li>
                <li>
                  <strong>
                    Central <MathTex tex="\alpha_2" />-Agonists:
                  </strong>{' '}
                  Clonidine, Dexmedetomidine.
                </li>
                <li>
                  <strong>Calcium Channel Blockers:</strong> Clevidipine, Nicardipine.
                </li>
                <li>
                  <strong>Membrane stabilizer:</strong> Magnesium sulphate.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Superficial Descriptions of Calcium Channel Blockers
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Simply writing &ldquo;calcium channel blockers block calcium channels&rdquo; scores zero marks.
            </li>
            <li>
              <strong>The Exact Marking Key:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  Must state that they bind to the{' '}
                  <strong>
                    <MathTex tex="\alpha_1" />-subunit of L-type voltage-gated calcium channels
                  </strong>
                  .
                </li>
                <li>
                  <strong>Crucial omitted detail:</strong> They stabilize the channel in its closed inactive state.
                </li>
                <li>
                  <strong>Differentiate tissue tropism:</strong> <strong>Dihydropyridines</strong> act selectively on vascular smooth muscle to cause arterial vasodilation; <strong>non-dihydropyridines (verapamil, diltiazem)</strong> depress Phase 0 of nodal tissue (negative chronotropy and dromotropy) and Phase 2 plateau in ventricular myocytes (negative inotropy).
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Incomplete Mechanism of ACE Inhibitors
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating only that ACE inhibitors prevent the synthesis of angiotensin II.
            </li>
            <li>
              <strong>What Examiners Require for Full Marks:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Block Ang II formation AND inhibit bradykinin breakdown</strong> (dual enzymatic action dilating both arteries and veins).
                </li>
                <li>
                  <strong>Downregulate sympathetic tone</strong> (by blocking Ang II-facilitated presynaptic release and reuptake of noradrenaline).
                </li>
                <li>
                  <strong>Promote renal natriuresis</strong> (via reduction of aldosterone synthesis and direct loss of Ang II tubular actions).
                </li>
                <li>
                  <strong>Inhibit cardiac and vascular remodeling</strong> associated with long-term hypertrophy.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misattributing Vasodilatory Mechanisms to <MathTex tex="\beta" />-Blockers
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Many candidates state that standard <MathTex tex="\beta" />-blockers (e.g., esmolol, metoprolol) lower blood pressure by causing vasodilation.
            </li>
            <li>
              <strong>The Physiological Reality:</strong> Standard <MathTex tex="\beta" />-blockers lower blood pressure by:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Decreasing cardiac output</strong> (negative chronotropy and negative inotropy via cardiac <MathTex tex="\beta_1" />-blockade).
                </li>
                <li>
                  <strong>
                    Inhibiting <MathTex tex="\beta_1" />-adrenoceptors on renal juxtaglomerular cells
                  </strong>
                  , which shuts off renin release and downregulates the entire RAAS pathway. (Only non-selective/mixed agents like labetalol or carvedilol exert direct vasodilation via concurrent <MathTex tex="\alpha_1" />-blockade).
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Vasodilator Selection in Severe Pre-eclampsia / Obstetric Hypertension
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Examination Traps:</strong> Recommending ACE inhibitors or nitroprusside in pregnant patients.
            </li>
            <li>
              <strong>The Rule:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>ACEIs / ARBs are strictly contraindicated in pregnancy</strong> due to fetal renal dysgenesis, calvarial hypoplasia, oligohydramnios, and intrauterine fetal demise.
                </li>
                <li>
                  <strong>Sodium nitroprusside is avoided</strong> due to the rapid accumulation of fetal cyanide toxicity.
                </li>
                <li>
                  <strong>Accepted First-Line Acute Agents:</strong> <strong>Intravenous Labetalol, Intravenous Hydralazine, or Oral Nifedipine</strong>.
                </li>
                <li>
                  <strong>High-Yield Distinctions:</strong> <strong>Magnesium sulphate</strong> is administered for seizure prophylaxis and neuroprotection in eclampsia (not primarily as a titratable antihypertensive); oral{' '}
                  <strong>
                    <MathTex tex="\alpha" />-methyldopa
                  </strong>{' '}
                  is safe for chronic control, but its slow onset makes it unsuitable as monotherapy for acute hypertensive crises.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AntihypertensivesPyqSection />
    </div>
  );
}
