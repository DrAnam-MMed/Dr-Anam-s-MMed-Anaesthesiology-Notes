import React from 'react';
import { MathTex } from './MathTex';
import { AntithyroidsPyqSection } from './AntithyroidsPyqSection';

export function AntithyroidsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 21
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antithyroids
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="antithy-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Antithyroid Drugs
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Antithyroid drugs
          </strong>{' '}
          are pharmacological agents that counteract excessive circulating thyroid hormone levels (thyrotoxicosis / hyperthyroidism).
        </p>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="antithy-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms of Action, Examples &amp; Side Effects
        </h4>

        {/* Antithyroid Pharmacotherapy Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 315"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of antithyroid pharmacotherapy into thionamides, inorganic anions/radioisotopes, and peripheral modulators"
          >
            <defs>
              <marker id="thy-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="220" y="6" width="400" height="36" rx="8" fill="#1E3A8A" />
            <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ANTITHYROID PHARMACOTHERAPY
            </text>

            <line x1="420" y1="42" x2="420" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="145" y1="56" x2="695" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="145" y1="56" x2="145" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#thy-cls-arr)" />
            <line x1="420" y1="56" x2="420" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#thy-cls-arr)" />
            <line x1="695" y1="56" x2="695" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#thy-cls-arr)" />

            {/* Group 1: Thionamides */}
            <rect x="14" y="76" width="262" height="44" rx="8" fill="#1D4ED8" />
            <text x="145" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">THIONAMIDES / THIOAMIDES</text>
            <text x="145" y="111" textAnchor="middle" fill="#DBEAFE" fontSize="10">(Inhibit Biosynthesis &amp; TPO)</text>
            <line x1="145" y1="120" x2="145" y2="134" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="78" y1="134" x2="212" y2="134" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="78" y1="134" x2="78" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />
            <line x1="212" y1="134" x2="212" y2="148" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />

            <rect x="14" y="152" width="126" height="150" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="77" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Carbimazole /</text>
            <text x="77" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Methimazole</text>
            <text x="77" y="218" textAnchor="middle" fill="#334155" fontSize="10">Inhibits TPO &amp;</text>
            <text x="77" y="234" textAnchor="middle" fill="#334155" fontSize="10">iodide oxidation</text>

            <rect x="150" y="152" width="126" height="150" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="213" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Propylthiouracil</text>
            <text x="213" y="190" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="700">(PTU)</text>
            <text x="213" y="218" textAnchor="middle" fill="#334155" fontSize="10">Dual action: TPO</text>
            <text x="213" y="234" textAnchor="middle" fill="#334155" fontSize="10">+ Peripheral</text>
            <text x="213" y="250" textAnchor="middle" fill="#334155" fontSize="10">5&prime;-deiodinase block</text>

            {/* Group 2: Inorganic Anions & Radioisotopes */}
            <rect x="289" y="76" width="262" height="44" rx="8" fill="#D97706" />
            <text x="420" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">INORGANIC ANIONS &amp;</text>
            <text x="420" y="111" textAnchor="middle" fill="#FEF3C7" fontSize="10.5" fontWeight="700">RADIOACTIVE ISOTOPES</text>
            <line x1="420" y1="120" x2="420" y2="134" stroke="#D97706" strokeWidth="1.6" />
            <line x1="353" y1="134" x2="487" y2="134" stroke="#D97706" strokeWidth="1.6" />
            <line x1="353" y1="134" x2="353" y2="148" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />
            <line x1="487" y1="134" x2="487" y2="148" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />

            <rect x="289" y="152" width="126" height="150" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <text x="352" y="174" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Iodides /</text>
            <text x="352" y="190" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Lugol Solution</text>
            <text x="352" y="218" textAnchor="middle" fill="#334155" fontSize="10">Wolff&ndash;Chaikoff</text>
            <text x="352" y="234" textAnchor="middle" fill="#334155" fontSize="10">effect &amp; &darr; gland</text>
            <text x="352" y="250" textAnchor="middle" fill="#334155" fontSize="10">vascularity</text>

            <rect x="425" y="152" width="126" height="150" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <text x="488" y="174" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Radioiodine</text>
            <text x="488" y="190" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">(&sup1;&sup3;&sup1;I)</text>
            <text x="488" y="218" textAnchor="middle" fill="#334155" fontSize="10">&beta;-particle</text>
            <text x="488" y="234" textAnchor="middle" fill="#334155" fontSize="10">follicular cell</text>
            <text x="488" y="250" textAnchor="middle" fill="#334155" fontSize="10">destruction</text>

            {/* Group 3: Symptomatic / Peripheral Modulators */}
            <rect x="564" y="76" width="262" height="44" rx="8" fill="#059669" />
            <text x="695" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11" fontWeight="700">SYMPTOMATIC / PERIPHERAL</text>
            <text x="695" y="111" textAnchor="middle" fill="#D1FAE5" fontSize="10.5" fontWeight="700">MODULATORS</text>
            <line x1="695" y1="120" x2="695" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="628" y1="134" x2="762" y2="134" stroke="#059669" strokeWidth="1.6" />
            <line x1="628" y1="134" x2="628" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />
            <line x1="762" y1="134" x2="762" y2="148" stroke="#059669" strokeWidth="1.6" markerEnd="url(#thy-cls-arr)" />

            <rect x="564" y="152" width="126" height="150" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="627" y="174" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">&beta;-Adrenoceptor</text>
            <text x="627" y="190" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Antagonists</text>
            <text x="627" y="218" textAnchor="middle" fill="#334155" fontSize="10">Propranolol:</text>
            <text x="627" y="234" textAnchor="middle" fill="#334155" fontSize="10">CVS control &amp;</text>
            <text x="627" y="250" textAnchor="middle" fill="#334155" fontSize="10">&darr; T&#x2084; &rarr; T&#x2083;</text>

            <rect x="700" y="152" width="126" height="150" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="763" y="174" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Corticosteroids /</text>
            <text x="763" y="190" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Lithium</text>
            <text x="763" y="218" textAnchor="middle" fill="#334155" fontSize="10">Inhibits release &amp;</text>
            <text x="763" y="234" textAnchor="middle" fill="#334155" fontSize="10">provides adrenal</text>
            <text x="763" y="250" textAnchor="middle" fill="#334155" fontSize="10">coverage</text>
          </svg>
        </div>

        {/* Thyroid Storm Mnemonic Box */}
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-5 sm:p-6 space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Emergency Management of Thyroid Storm: The &ldquo;B-I-T-C-H&rdquo; Treatment Algorithm:
          </h5>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>B</strong> – <strong>Beta-Blocker</strong> (IV Propranolol or Esmolol to control hyperadrenergic toxicity and block 5&apos;-deiodinase).
            </li>
            <li>
              <strong>I</strong> – <strong>Iodine</strong> (Lugol&apos;s iodine or potassium iodide, given <strong>1 hour after</strong> thionamides to arrest hormone release).
            </li>
            <li>
              <strong>T</strong> – <strong>Thionamides</strong> (High-dose PTU via NG tube: inhibits TPO + blocks peripheral <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" /> conversion).
            </li>
            <li>
              <strong>C</strong> – <strong>Corticosteroids</strong> (IV Hydrocortisone 100 mg: treats relative adrenal exhaustion and blunts <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" /> conversion).
            </li>
            <li>
              <strong>H</strong> – <strong>Heated State Control / Hemodynamic Support</strong> (Active cooling, paracetamol, IV fluids; avoid aspirin as it displaces <MathTex tex="\text{T}_4" /> from thyroid-binding globulin).
            </li>
          </ul>
        </div>

        {/* 2A */}
        <div id="antithy-sec-2a" className="scroll-mt-6 space-y-6 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Thionamides
          </h5>
          <p>
            Thionamides represent the primary medical therapy for hyperthyroidism (Graves&apos; disease and toxic multinodular goitre).
          </p>

          {/* 1. Carbimazole and Methimazole */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Carbimazole and Methimazole
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Chemical Relationship &amp; Pharmacokinetics:</strong> <strong>Carbimazole</strong> is a synthetic carbethoxy derivative and prodrug that undergoes rapid and complete hepatic first-pass bioactivation into its active metabolite, <strong>methimazole</strong> (thiamazole). Methimazole has minimal plasma protein binding, concentrates actively within the thyroid gland, and is metabolised intrathyroidally.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2">
                  <li>
                    Inhibits the haem-containing enzyme <strong>thyroid peroxidase (TPO)</strong> situated at the apical follicular membrane.
                  </li>
                  <li>
                    TPO inhibition halts two fundamental biochemical steps:
                    <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                      <li>
                        Oxidation of trapped inorganic iodide (<MathTex tex="\text{I}^-" />) to active neutral iodine (<MathTex tex="\text{I}^0" /> / iodinium).
                      </li>
                      <li>
                        <strong>Organification / Iodination of tyrosine residues</strong> on thyroglobulin, preventing the formation of monoiodotyrosine (MIT) and diiodotyrosine (DIT).
                      </li>
                      <li>
                        <strong>Coupling Reaction Blockade:</strong> Prevents the oxidative coupling of MIT and DIT to form <MathTex tex="\text{T}_3" /> and <MathTex tex="\text{T}_4" />.
                      </li>
                    </ol>
                  </li>
                  <li>
                    <strong>The Latency Paradox:</strong> Thionamides{' '}
                    <strong>
                      do not inhibit the release of preformed, stored <MathTex tex="\text{T}_3" /> and <MathTex tex="\text{T}_4" />
                    </strong>{' '}
                    packaged within follicular colloid. Because normal human thyroid stores of thyroglobulin-bound hormone suffice for several weeks,{' '}
                    <strong>clinical euthyroidism requires 3 to 6 weeks of continuous administration</strong>.
                  </li>
                  <li>
                    <strong>Thyroid Vascularity:</strong> Chronic carbimazole therapy elevates endogenous TSH (via loss of negative feedback), which{' '}
                    <strong>increases glandular vascularity and hyperplasia</strong>, making the gland friable during surgery if given alone.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Common / Mild:</strong> Maculopapular pruritic skin rash, arthralgia, fever, gastrointestinal upset, and altered taste.
                  </li>
                  <li>
                    <strong>Agranulocytosis (&lt;0.5%):</strong> A rare, idiosyncratic, life-threatening bone marrow suppression resulting in absolute neutrophil counts <MathTex tex="<0.5 \times 10^9\text{/L}" />. Typically heralded by a{' '}
                    <strong>sore throat, stomatitis, and unexplained pyrexia</strong>.
                  </li>
                  <li>
                    <strong>Teratogenicity &amp; Pregnancy:</strong> Readily crosses the placenta and can cause fetal goitre and neonatal hypothyroidism. (Associated with rare congenital aplasia cutis and choanal atresia). While tiny amounts enter breast milk, it is not strictly contraindicated during breastfeeding.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Propylthiouracil (PTU) */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Propylthiouracil (PTU)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Shares the core mechanism of carbimazole: <strong>inhibits thyroid peroxidase (TPO)</strong>, blocking the oxidation of iodide and the iodination and coupling of tyrosyl residues.
                  </li>
                  <li>
                    <strong>Crucial Dual / Peripheral Action:</strong> At higher concentrations, PTU <strong>partially inhibits type 1 iodothyronine 5&apos;-deiodinase (5&apos;-DI)</strong> in peripheral tissues (principally liver and kidneys), blocking the extrathyroidal conversion of <MathTex tex="\text{T}_4" /> to the far more potent <MathTex tex="\text{T}_3" />.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Formulation &amp; Route:</strong> Exclusively available in <strong>oral formulations</strong>; there is no parenteral preparation.
              </li>
              <li>
                <strong>Special Clinical Indications:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    Preferred over carbimazole in the <strong>first trimester of pregnancy</strong> (lower risk of congenital malformations).
                  </li>
                  <li>
                    Preferred in <strong>acute thyroid storm</strong> due to its immediate inhibition of peripheral <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" /> conversion.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Agranulocytosis:</strong> Slightly higher incidence than carbimazole.
                  </li>
                  <li>
                    <strong>Severe Hepatotoxicity:</strong> Black-box warning for fulminant drug-induced hepatitis and acute hepatic necrosis (contrast with carbimazole/methimazole, which more commonly induces cholestatic jaundice).
                  </li>
                  <li>ANCA-positive vasculitis, lupus-like syndrome, and arthralgia.</li>
                </ul>
              </li>
            </ul>
          </div>

          {/* SARAH Mnemonic Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
            <p className="font-semibold text-[#D59F0F]">
              Thionamide Toxicity: The &ldquo;S-A-R-A-H&rdquo; Mnemonic:
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>S</strong> – <strong>Sore throat</strong> (first clinical herald of agranulocytosis).
              </li>
              <li>
                <strong>A</strong> – <strong>Agranulocytosis</strong>.
              </li>
              <li>
                <strong>R</strong> – <strong>Rash</strong> (maculopapular pruritus).
              </li>
              <li>
                <strong>A</strong> – <strong>Arthralgia</strong>.
              </li>
              <li>
                <strong>H</strong> – <strong>Hepatotoxicity</strong> (PTU: acute hepatic necrosis; Carbimazole: cholestasis).
              </li>
            </ul>
          </div>
        </div>

        {/* 2B */}
        <div id="antithy-sec-2b" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Stable Iodides &amp; Inorganic Salts
          </h5>

          {/* 1. Potassium Iodide */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Potassium Iodide (Lugol’s Iodine / Aqueous Iodine Solution)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Formulations:</strong> Lugol’s solution (5% elemental iodine and 10% potassium iodide in aqueous solution) and Saturated Solution of Potassium Iodide (SSKI).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>The Wolff–Chaikoff Effect:</strong> Acute administration of high concentrations of circulating inorganic iodide transiently and reversibly{' '}
                    <strong>shuts down intrathyroidal iodide organification and hormone synthesis</strong> (by suppressing TPO activity and generating iodolipids).
                  </li>
                  <li>
                    <strong>Inhibition of Hormone Proteolysis and Release:</strong> Directly blocks the lysosomal proteolysis of thyroglobulin, halting the exocytosis of preformed <MathTex tex="\text{T}_4" /> and <MathTex tex="\text{T}_3" /> into the capillary circulation. This provides the{' '}
                    <strong>most rapid onset of action of any antithyroid agent (within 24–48 hours)</strong>.
                  </li>
                  <li>
                    <strong>Involution and Devascularization of the Gland:</strong> Decreases glandular blood flow, diminishes hyperplasia, and firms the gland parenchyma.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Clinical Roles:</strong>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Preoperative Preparation for Thyroidectomy:</strong> Administered for <strong>10 to 14 days immediately prior to surgery</strong> to reduce glandular vascularity, minimize intraoperative haemorrhage, and facilitate surgical handling.
                  </li>
                  <li>
                    <strong>Thyroid Storm:</strong> Administered <strong>at least 1 hour after thionamide therapy</strong> to arrest the systemic release of preformed hormones.
                  </li>
                </ol>
              </li>
              <li>
                <strong>Side Effects &amp; Limitations:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>&ldquo;Escape Phenomenon&rdquo; (Tachyphylaxis):</strong> The Wolff–Chaikoff effect is self-limiting; the thyroid gland adapts within <strong>10 to 14 days</strong> by downregulating the sodium-iodide symporter (NIS), leading to renewed hormone synthesis (&ldquo;escape&rdquo;). Hence, iodides <strong>cannot be used as long-term monotherapy</strong>.
                  </li>
                  <li>
                    <strong>Iodism:</strong> Metallic taste, burning sensation in the mouth, excessive salivation, coryza, swollen salivary (parotid) glands, and lacrimation.
                  </li>
                  <li>Allergic / hypersensitivity reactions and skin eruptions (iododerma).</li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Ionic Inhibitors */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Ionic Inhibitors (e.g., Potassium Perchlorate)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong> Competitively blocks the basolateral{' '}
                <strong>
                  Sodium-Iodide Symporter (<MathTex tex="\text{Na}^+/\text{I}^-" /> NIS)
                </strong>{' '}
                in thyroid follicular cells, halting active iodide uptake and trapping from the bloodstream.
              </li>
              <li>
                <strong>Side Effects:</strong> High risk of <strong>fatal aplastic anaemia, agranulocytosis, and nephrotic syndrome</strong>; use is largely restricted to treating amiodarone-induced thyrotoxicosis type 1.
              </li>
            </ul>
          </div>

          {/* 3. Lithium Carbonate */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Lithium Carbonate
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong> Competitively mimics sodium; concentrates within the thyroid gland and{' '}
                <strong>inhibits the colloid endocytosis and proteolytic cleavage of thyroglobulin</strong>, arresting <MathTex tex="\text{T}_3" /> and <MathTex tex="\text{T}_4" /> exocytosis.
              </li>
              <li>
                <strong>Clinical Role:</strong> Useful as an alternative to iodides in patients who are allergic to iodine or during severe refractory thyrotoxic crises.
              </li>
            </ul>
          </div>
        </div>

        {/* 2C */}
        <div id="antithy-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Radioactive Iodine (<MathTex tex="^{131}\text{I}" />)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Administered orally as sodium iodide (<MathTex tex="\text{Na}^{131}\text{I}" />); rapidly trapped and organified by thyroid follicular cells via the <MathTex tex="\text{Na}^+/\text{I}^-" /> symporter.
                </li>
                <li>
                  Undergoes radioactive decay by emitting{' '}
                  <strong>
                    beta (<MathTex tex="\beta^-" />) particles (90%)
                  </strong>{' '}
                  and{' '}
                  <strong>
                    gamma (<MathTex tex="\gamma" />) photons (10%)
                  </strong>
                  .
                </li>
                <li>
                  Beta radiation has an average tissue penetration path of only <strong>1 to 2 mm</strong>, delivering localized ionizing radiation that induces extensive pyknosis, chromosomal disruption, and parenchymal necrosis strictly restricted to thyroid follicular cells, without damaging adjacent parathyroid glands or surrounding cervical tissues.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Permanent Hypothyroidism:</strong> The predictable therapeutic end-point in &gt;80% of patients, requiring lifelong levothyroxine replacement therapy.
                </li>
                <li>Transient exacerbation of thyrotoxicosis (radiation thyroiditis releasing stored hormone into circulation).</li>
                <li>Worsening of Graves&apos; ophthalmopathy / orbitopathy.</li>
                <li>
                  <strong>Absolute Contraindications:</strong> Pregnancy and breastfeeding (readily crosses the placenta and concentrates in breast milk, causing irreversible fetal thyroid ablation and cretinism).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2D */}
        <div id="antithy-sec-2d" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Peripheral Sympatholytic &amp; Deiodinase Modulators
          </h5>
          <p>
            These agents do not reduce thyroid gland hormone production directly, but control life-threatening peripheral end-organ manifestations.
          </p>

          {/* 1. Beta-Blockers */}
          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Non-Selective Beta-Adrenergic Antagonists (e.g., Propranolol)
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Adrenoreceptor Antagonism:</strong> Competitively antagonizes{' '}
                    <strong>
                      <MathTex tex="\beta_1" /> and <MathTex tex="\beta_2" /> receptors
                    </strong>
                    , blunting the hyperadrenergic state provoked by thyroid-hormone-induced upregulation of myocardial adrenoceptor density and sensitivity. Acutely controls tachycardia, palpitations, tremor, hyperpyrexia, and cardiac tachydysrhythmias.
                  </li>
                  <li>
                    <strong>Direct 5&apos;-Deiodinase Blockade:</strong> Uniquely among beta-blockers,{' '}
                    <strong>
                      propranolol (mediated specifically by its <MathTex tex="R" />-enantiomer)
                    </strong>{' '}
                    inhibits peripheral <strong>5&apos;-monodeiodinase</strong>, halting the conversion of <MathTex tex="\text{T}_4" /> into biologically active <MathTex tex="\text{T}_3" /> and shunting metabolism into inactive{' '}
                    <strong>
                      reverse <MathTex tex="\text{T}_3" /> (<MathTex tex="\text{rT}_3" />)
                    </strong>
                    .
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5">
                  <li>
                    Bronchospasm in asthmatic patients (due to <MathTex tex="\beta_2" /> antagonism), bradycardia, heart block, precipitation of acute cardiac failure in patients with decompensated ventricular function, and masking of hypoglycaemic warning signs.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Other Beta-Blockers:</strong> <strong>Esmolol</strong> (ultra-short-acting cardioselective <MathTex tex="\beta_1" /> blocker) is widely utilized by intravenous titration in intensive care and intraoperatively to control tachyarrhythmias and hypertension during thyroid storm.
              </li>
            </ul>
          </div>

          {/* 2. Corticosteroids */}
          <div className="space-y-3 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Corticosteroids (e.g., Hydrocortisone, Dexamethasone)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Inhibit peripheral <strong>type 1 5&apos;-deiodinase</strong>, reducing conversion of <MathTex tex="\text{T}_4" /> to active <MathTex tex="\text{T}_3" />.
                  </li>
                  <li>Directly suppress hypothalamic-pituitary TSH release.</li>
                  <li>Provide essential physiological stress replacement for relative adrenal exhaustion / hypoadrenalism commonly associated with severe hyperthyroidism.</li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="antithy-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix of Antithyroid Agents
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Agent</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Molecular Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Intragastric / Intrathyroidal Mechanism</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Effect on Peripheral <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" />
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Speed of Onset</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Impact on Glandular Vascularity</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Key Adverse Effects</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Thionamide (Prodrug)</td>
                <td className="p-3.5">Carbimazole (converted to methimazole)</td>
                <td className="p-3.5">Thyroid Peroxidase (TPO)</td>
                <td className="p-3.5">Inhibits iodide oxidation, organification &amp; coupling</td>
                <td className="p-3.5">None</td>
                <td className="p-3.5">Delayed (3–6 weeks)</td>
                <td className="p-3.5">Increases vascularity &amp; friability</td>
                <td className="p-3.5">Agranulocytosis (sore throat), rash, teratogenic risk</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Thionamide (Direct)</td>
                <td className="p-3.5">Propylthiouracil (PTU)</td>
                <td className="p-3.5">
                  <strong>TPO</strong> + Peripheral <strong>5&apos;-deiodinase</strong>
                </td>
                <td className="p-3.5">
                  Inhibits TPO AND blocks peripheral conversion of <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" />
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">Inhibits (Yes)</td>
                <td className="p-3.5">Intermediate (days to weeks)</td>
                <td className="p-3.5">Increases vascularity</td>
                <td className="p-3.5">Severe hepatotoxicity / liver necrosis, agranulocytosis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Inorganic Iodide</td>
                <td className="p-3.5">Lugol&apos;s Solution / KI</td>
                <td className="p-3.5">Intrathyroidal processing &amp; proteolysis</td>
                <td className="p-3.5">Wolff–Chaikoff effect; inhibits proteolysis of thyroglobulin</td>
                <td className="p-3.5">None</td>
                <td className="p-3.5">Rapid (24–48 hours)</td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">Decreases vascularity &amp; firms gland</td>
                <td className="p-3.5">Escape phenomenon (at 10–14 d); iodism, metallic taste</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Radioactive Isotope</td>
                <td className="p-3.5">
                  Radioiodine (<MathTex tex="^{131}\text{I}" />)
                </td>
                <td className="p-3.5">
                  Follicular cell DNA (<MathTex tex="\beta" />-particles)
                </td>
                <td className="p-3.5">
                  Emits <MathTex tex="\beta" />-radiation (90%) <MathTex tex="\rightarrow" /> follicular necrosis
                </td>
                <td className="p-3.5">None</td>
                <td className="p-3.5">Slow (weeks to months)</td>
                <td className="p-3.5">Fibrosis / destruction</td>
                <td className="p-3.5">Permanent hypothyroidism, contraindicated in pregnancy</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  Non-Selective <MathTex tex="\beta" />-Blocker
                </td>
                <td className="p-3.5">Propranolol</td>
                <td className="p-3.5">
                  <MathTex tex="\beta_1/\beta_2" /> adrenoceptors + 5&apos;-deiodinase
                </td>
                <td className="p-3.5">
                  Controls hyperadrenergic signs + inhibits peripheral <MathTex tex="\text{T}_4 \rightarrow \text{T}_3" />
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">Inhibits (Yes)</td>
                <td className="p-3.5">Immediate (minutes)</td>
                <td className="p-3.5">None</td>
                <td className="p-3.5">Bronchospasm, bradycardia, masks hypoglycaemia</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="antithy-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Thionamide Latency with Pharmacokinetics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that carbimazole has an extremely long elimination half-life because its clinical effect takes 3 to 4 weeks to manifest.
            </li>
            <li>
              <strong>The Physiological Truth:</strong> Methimazole&apos;s plasma elimination half-life is relatively short (~6 to 9 hours). The 3- to 6-week clinical delay is entirely <strong>pharmacodynamic and physiological</strong>: thionamides block <strong>new synthesis</strong> via TPO, but{' '}
              <strong>
                stored preformed colloid in follicular lumens (containing weeks of <MathTex tex="\text{T}_4" />) must be depleted
              </strong>{' '}
              before circulating concentrations decline.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. The Critical Sequencing Error in Thyroid Storm Management
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Mistake:</strong> Recommending administration of Lugol&apos;s iodine <strong>before</strong> or <strong>simultaneously with</strong> PTU/carbimazole in acute thyrotoxic crisis.
            </li>
            <li>
              <strong>The Biochemical Fact:</strong> If inorganic iodide is administered to an unblocked thyroid gland, the large exogenous iodine load serves as additional substrate for thyroid peroxidase, potentially accelerating synthesis and <strong>catastrophically worsening thyrotoxicosis (&ldquo;Jod-Basedow phenomenon&rdquo;)</strong>.
            </li>
            <li>
              <strong>The Mandatory Sequence:</strong> Always administer <strong>PTU or carbimazole FIRST</strong> to block organification, and wait <strong>at least 1 to 2 hours BEFORE administering Lugol&apos;s iodine</strong> to shut down hormone release.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Explain Why Lugol&apos;s Iodine is Used Preoperatively
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates vaguely state that Lugol&apos;s iodine is given &ldquo;to treat hyperthyroidism&rdquo;.
            </li>
            <li>
              <strong>The Marking Scheme:</strong> Examiners expect two specific surgical pharmacology points:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Reduces thyroid vascularity and blood flow</strong>, decreasing intraoperative bleeding and making the gland firm and easier to dissect.
                </li>
                <li>
                  Its use must be restricted to <strong>10 to 14 days immediately prior to surgery</strong> because beyond 2 weeks, the gland undergoes the <strong>&ldquo;escape phenomenon&rdquo;</strong>, restoring hormone production.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Overlooking Propranolol’s Dual Action
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that propranolol is used in thyrotoxicosis solely as a symptomatic cardiac drug.
            </li>
            <li>
              <strong>The Full-Mark Fact:</strong> Propranolol does two distinct tasks:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  Competitive{' '}
                  <strong>
                    <MathTex tex="\beta_1/\beta_2" /> adrenoceptor blockade
                  </strong>{' '}
                  (controls heart rate, contractility, tremor, and dysrhythmias).
                </li>
                <li>
                  Inhibition of <strong>peripheral 5&apos;-monodeiodinase</strong> (specifically by the <MathTex tex="R" />-enantiomer), actively preventing the conversion of prohormone <MathTex tex="\text{T}_4" /> into active <MathTex tex="\text{T}_3" />.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Vasopressor Selection in the Hyperthyroid Patient
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Prescribing indirect-acting sympathomimetics (e.g., ephedrine or metaraminol) to treat intraoperative hypotension in a patient with thyrotoxicosis.
            </li>
            <li>
              <strong>The Mechanism:</strong> Hyperthyroidism increases myocardial adrenoceptor density and sensitivity. Indirect agents cause uncontrolled endogenous catecholamine release, provoking <strong>lethal tachydysrhythmias and hypertensive crisis</strong>. Titrate{' '}
              <strong>
                direct-acting <MathTex tex="\alpha_1" />-agonists (e.g., phenylephrine)
              </strong>{' '}
              with extreme caution.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AntithyroidsPyqSection />
    </div>
  );
}
