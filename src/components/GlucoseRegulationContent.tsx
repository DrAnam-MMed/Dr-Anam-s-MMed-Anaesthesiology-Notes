import React from 'react';
import { MathTex } from './MathTex';
import { GlucoseRegulationPyqSection } from './GlucoseRegulationPyqSection';

export function GlucoseRegulationContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 15
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Glucose-Regulating Drugs
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="gr-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Glucose-regulating (antidiabetic / hypoglycaemic) agents
          </strong>{' '}
          are pharmacological compounds administered to modulate, maintain, or restore normal physiological blood glucose concentrations (euglycaemia) by augmenting insulin availability, enhancing tissue insulin sensitivity, mimicking or potentiating incretin hormones, or promoting insulin-independent glucose excretion and absorption inhibition.
        </p>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">Examiner Tip:</strong> In postgraduate examinations, avoid defining these agents purely as &ldquo;drugs that lower blood sugar.&rdquo; Modern curricula emphasize that these medications are <strong>glucose-regulating drugs</strong> with pleiotropic cardiometabolic, renal, and weight-modulating effects, rather than mere &ldquo;hypoglycaemics&rdquo;.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="gr-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification by Mechanism of Action
        </h4>
        <p>
          Glucose-regulating agents are classified into <strong>parenteral insulin therapy</strong> and <strong>six primary non-insulin classes</strong> based on their molecular and receptor targets.
        </p>

        {/* Glucose-Regulating Drugs Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 295"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of glucose-regulating drugs into parenteral insulins and oral secretagogues, sensitizers, and pathway modulators"
          >
            <defs>
              <marker id="gr-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="230" y="6" width="360" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              GLUCOSE-REGULATING DRUGS
            </text>

            {/* Main branch */}
            <line x1="410" y1="42" x2="410" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="120" y1="56" x2="540" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="120" y1="56" x2="120" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#gr-cls-arr)" />
            <line x1="540" y1="56" x2="540" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#gr-cls-arr)" />

            {/* Parenteral */}
            <rect x="20" y="78" width="200" height="206" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="20" y="78" width="200" height="44" rx="10" fill="#1D4ED8" />
            <text x="120" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">PARENTERAL</text>
            <text x="120" y="113" textAnchor="middle" fill="#DBEAFE" fontSize="10">(Insulin &amp; Analogues)</text>
            <text x="34" y="148" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Rapid-Acting (Lispro, Aspart)</text>
            <text x="34" y="176" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Short-Acting (Regular)</text>
            <text x="34" y="204" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Intermediate (NPH)</text>
            <text x="34" y="232" fill="#1E293B" fontSize="11" fontWeight="600">&bull; Long-Acting (Glargine)</text>

            {/* Oral Header */}
            <rect x="255" y="78" width="545" height="36" rx="8" fill="#059669" />
            <text x="527" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">
              ORAL &amp; NON-INSULIN AGENTS
            </text>

            <line x1="527" y1="114" x2="527" y2="128" stroke="#059669" strokeWidth="1.8" />
            <line x1="335" y1="128" x2="700" y2="128" stroke="#059669" strokeWidth="1.8" />
            <line x1="335" y1="128" x2="335" y2="142" stroke="#059669" strokeWidth="1.8" markerEnd="url(#gr-cls-arr)" />
            <line x1="510" y1="128" x2="510" y2="142" stroke="#059669" strokeWidth="1.8" markerEnd="url(#gr-cls-arr)" />
            <line x1="700" y1="128" x2="700" y2="142" stroke="#059669" strokeWidth="1.8" markerEnd="url(#gr-cls-arr)" />

            {/* Subcategory 1: Secretagogues */}
            <rect x="250" y="146" width="166" height="36" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.4" />
            <text x="333" y="168" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Insulin Secretagogues</text>
            <line x1="333" y1="182" x2="333" y2="196" stroke="#D97706" strokeWidth="1.5" />
            <line x1="290" y1="196" x2="376" y2="196" stroke="#D97706" strokeWidth="1.5" />
            <line x1="290" y1="196" x2="290" y2="210" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <line x1="376" y1="196" x2="376" y2="210" stroke="#D97706" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <rect x="248" y="214" width="84" height="70" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
            <text x="290" y="244" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Sulfonyl-</text>
            <text x="290" y="260" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">ureas</text>
            <rect x="338" y="214" width="82" height="70" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
            <text x="379" y="244" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Megliti-</text>
            <text x="379" y="260" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">nides</text>

            {/* Subcategory 2: Sensitizers */}
            <rect x="430" y="146" width="160" height="36" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="1.4" />
            <text x="510" y="168" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">Insulin Sensitizers</text>
            <line x1="510" y1="182" x2="510" y2="196" stroke="#059669" strokeWidth="1.5" />
            <line x1="470" y1="196" x2="550" y2="196" stroke="#059669" strokeWidth="1.5" />
            <line x1="470" y1="196" x2="470" y2="210" stroke="#059669" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <line x1="550" y1="196" x2="550" y2="210" stroke="#059669" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <rect x="430" y="214" width="76" height="70" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.2" />
            <text x="468" y="252" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">Biguanides</text>
            <rect x="514" y="214" width="76" height="70" rx="6" fill="#ECFDF5" stroke="#059669" strokeWidth="1.2" />
            <text x="552" y="252" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">TZDs</text>

            {/* Subcategory 3: Pathway Modulators */}
            <rect x="602" y="146" width="204" height="36" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.4" />
            <text x="704" y="168" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">Pathway Modulators</text>
            <line x1="704" y1="182" x2="704" y2="210" stroke="#7C3AED" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <line x1="636" y1="196" x2="772" y2="196" stroke="#7C3AED" strokeWidth="1.5" />
            <line x1="636" y1="196" x2="636" y2="210" stroke="#7C3AED" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <line x1="772" y1="196" x2="772" y2="210" stroke="#7C3AED" strokeWidth="1.5" markerEnd="url(#gr-cls-arr)" />
            <rect x="602" y="214" width="64" height="70" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
            <text x="634" y="244" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">GLP-1</text>
            <text x="634" y="260" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">RAs</text>
            <rect x="672" y="214" width="64" height="70" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
            <text x="704" y="244" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">DPP-4</text>
            <text x="704" y="260" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">Inhib.</text>
            <rect x="742" y="214" width="64" height="70" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
            <text x="774" y="244" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">SGLT2</text>
            <text x="774" y="260" textAnchor="middle" fill="#5B21B6" fontSize="10.5" fontWeight="700">Inhib.</text>
          </svg>
        </div>

        {/* 2A */}
        <div id="gr-sec-2a" className="scroll-mt-6 space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Exogenous Insulin and Insulin Analogues (Insulin Receptor Agonists)
          </h5>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Insulin binds to the extracellular <MathTex tex="\alpha" />-subunits of the heterotetrameric membrane-bound <strong>insulin receptor</strong>, triggering autophosphorylation of intracellular <MathTex tex="\beta" />-subunits and activating intrinsic <strong>tyrosine kinase activity</strong>.
                </li>
                <li>
                  This initiates downstream intracellular signaling cascades (PI3K/Akt and MAPK pathways), driving the translocation of <strong>GLUT4 glucose transporter vesicles</strong> to the plasma membrane of skeletal muscle and adipose tissue, accelerating peripheral glucose uptake.
                </li>
                <li>
                  Concurrently, it stimulates hepatic glycogen synthesis, promotes lipogenesis, and inhibits gluconeogenesis, glycogenolysis, and lipolysis.
                </li>
              </ul>
            </li>
            <li>
              <strong>Classification by Duration of Action &amp; Examples:</strong> (Examiners require duration of action and at least one representative example per class):
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Ultra-Short / Rapid-Acting Analogues:</strong> Onset 5–15 mins, peak 1–2 hours, <strong>duration 3–5 hours</strong>. Examples: <strong>Insulin Lispro</strong>, <strong>Insulin Aspart</strong>, <strong>Insulin Glulisine</strong>.
                </li>
                <li>
                  <strong>Short-Acting (Soluble) Insulin:</strong> Onset 30–60 mins, peak 2–4 hours, <strong>duration 6–8 hours</strong>. Example: <strong>Regular / Neutral Soluble Human Insulin</strong> (Actrapid, Humulin R).
                </li>
                <li>
                  <strong>Intermediate-Acting Insulin:</strong> Onset 1–2 hours, peak 4–10 hours, <strong>duration 12–18 hours</strong>. Example: <strong>Neutral Protamine Hagedorn (NPH) / Isophane Insulin</strong>.
                </li>
                <li>
                  <strong>Long-Acting Analogues:</strong> Onset 1–2 hours, minimal peak (&ldquo;peakless profile&rdquo;), <strong>duration 20–24+ hours</strong>. Examples: <strong>Insulin Glargine</strong>, <strong>Insulin Detemir</strong>, <strong>Insulin Degludec</strong> (ultra-long, &gt;40 hours).
                </li>
              </ol>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li><strong>Hypoglycaemia:</strong> The most common and potentially lethal complication.</li>
                <li><strong>Lipodystrophy:</strong> Lipoatrophy or lipohypertrophy at repeated subcutaneous injection sites.</li>
                <li><strong>Weight Gain:</strong> Due to anabolic stimulation of adipocytes and lipogenesis.</li>
                <li><strong>Hypokalaemia:</strong> Intracellular shifting of potassium co-transported with glucose.</li>
                <li><strong>Immunological Reactions:</strong> Local erythema or rare systemic hypersensitivity reactions to formulations or added protamine.</li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2B */}
        <div id="gr-sec-2b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Insulin Secretagogues (Pancreatic <MathTex tex="\beta" />-Cell <MathTex tex="K_{ATP}" /> Channel Blockers)
          </h5>
          <p>
            These agents stimulate endogenous insulin exocytosis and <strong>require residual, functioning pancreatic <MathTex tex="\beta" />-cell reserve</strong>.
          </p>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Sulfonylureas (Long-Acting Secretagogues):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Selectively bind to the <strong>Sulfonylurea Receptor 1 (SUR1)</strong> subunit physically coupled to the ATP-sensitive potassium (<MathTex tex="K_{ATP}" />) channels on the pancreatic <MathTex tex="\beta" />-cell membrane. This blocks <MathTex tex="K^+" /> efflux, causing membrane <strong>depolarization</strong>, which opens voltage-gated <strong><MathTex tex="L" />-type calcium channels</strong>. The resulting intracellular <MathTex tex="\text{Ca}^{2+}" /> influx triggers the exocytosis of pre-formed insulin granules.
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Gliclazide</strong>, <strong>Glimepiride</strong>, <strong>Glibenclamide (Glyburide)</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> <strong>Severe, prolonged hypoglycaemia</strong> (especially with long-acting agents in elderly or renal-impaired patients), <strong>weight gain</strong>, cholestatic jaundice, skin rashes, and secondary pancreatic <MathTex tex="\beta" />-cell exhaustion.
                </li>
              </ul>
            </li>
            <li>
              <strong>Meglitinides / Glinides (Short-Acting Secretagogues):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Function through the same final pathway as sulfonylureas (<MathTex tex="K_{ATP}" /> channel closure <MathTex tex="\rightarrow" /> depolarization <MathTex tex="\rightarrow" /> <MathTex tex="\text{Ca}^{2+}" /> influx <MathTex tex="\rightarrow" /> insulin release), but bind to a <strong>distinct, non-sulfonylurea binding site on the SUR1 receptor</strong> with rapid association and dissociation kinetics.
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Repaglinide</strong>, <strong>Nateglinide</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> Hypoglycaemia (significantly lower risk and shorter duration than sulfonylureas), mild gastrointestinal disturbance.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 2C */}
        <div id="gr-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Insulin Sensitizers
          </h5>
          <p>
            These drugs do not stimulate insulin secretion; they amplify tissue sensitivity to endogenous or exogenous insulin.
          </p>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Biguanides:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Metformin acts primarily by activating intracellular <strong>adenosine monophosphate-activated protein kinase (AMPK)</strong> in hepatocytes. This inhibits hepatic gluconeogenesis and glycogenolysis, decreases intestinal glucose absorption, and enhances peripheral glucose uptake and utilization in skeletal muscle.
                </li>
                <li>
                  <strong>Example:</strong> <strong>Metformin</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> <strong>Gastrointestinal distress</strong> (anorexia, nausea, abdominal cramps, diarrhoea; up to 20%), <strong>lactic acidosis</strong> (rare but severe, resulting from inhibition of mitochondrial complex I and impaired lactate clearance, particularly in renal impairment where eGFR &lt;30 mL/min), and vitamin <MathTex tex="\text{B}_{12}" /> deficiency with prolonged use.
                </li>
              </ul>
            </li>
            <li>
              <strong>Thiazolidinediones (TZDs / &ldquo;Glitazones&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Act as synthetic agonists at the nuclear <strong>Peroxisome Proliferator-Activated Receptor-gamma (PPAR-<MathTex tex="\gamma" />)</strong>. Upon activation, PPAR-<MathTex tex="\gamma" /> heterodimerizes with the retinoid X receptor (RXR), binds to DNA response elements, and modulates the transcription of insulin-responsive genes governing adipogenesis and glucose disposal.
                </li>
                <li>
                  <strong>Example:</strong> <strong>Pioglitazone</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> <strong>Fluid retention and peripheral oedema</strong> (due to renal collecting duct <MathTex tex="\text{Na}^+" /> reabsorption, predisposing to or worsening congestive heart failure), <strong>weight gain</strong>, increased bone fracture risk in women, and delayed onset of action (requiring weeks of transcription).
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 2D */}
        <div id="gr-sec-2d" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Incretin-Based Therapies
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Glucagon-Like Peptide-1 (GLP-1) Receptor Agonists (&ldquo;Incretin Mimetics&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Synthetic peptide analogues resistant to dipeptidyl peptidase-4 (DPP-4) degradation that bind directly to transmembrane <strong>GLP-1 receptors</strong> (G-protein coupled receptors activating adenylyl cyclase). They stimulate <strong>glucose-dependent insulin secretion</strong> (avoiding hypoglycaemia in euglycaemic states), suppress inappropriate postprandial <strong>glucagon secretion</strong>, induce central satiety, and <strong>profoundly delay gastric emptying</strong>.
                </li>
                <li>
                  <strong>Route of Administration &amp; Formulation:</strong> Administered <strong>subcutaneously</strong> (daily or weekly regimens) or <strong>orally</strong> (e.g., oral semaglutide formulated with absorption enhancers).
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Semaglutide</strong>, <strong>Liraglutide</strong>, <strong>Dulaglutide</strong>, <strong>Exenatide</strong>.
                </li>
                <li>
                  <strong>Side Effects &amp; Perioperative Concerns:</strong> Nausea, vomiting, diarrhoea, acute pancreatitis, and <strong>delayed gastric emptying that significantly increases the risk of &ldquo;full stomach&rdquo; and pulmonary aspiration during anaesthetic induction</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Dipeptidyl Peptidase-4 (DPP-4) Inhibitors (&ldquo;Incretin Enhancers&rdquo; / &ldquo;Gliptins&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> Competitively inhibit the circulating enzyme <strong>DPP-4</strong>, preventing the rapid physiological degradation and cleavage of endogenous incretin hormones (GLP-1 and GIP). This prolongs endogenous incretin half-life, enhancing glucose-dependent insulin release and suppressing glucagon.
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Sitagliptin</strong>, <strong>Linagliptin</strong>, <strong>Saxagliptin</strong>, <strong>Vildagliptin</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> Nasopharyngitis, upper respiratory tract infections, headache, hypersensitivity reactions, pancreatitis; weight-neutral with minimal gastrointestinal upset.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 2E */}
        <div id="gr-sec-2e" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            E. Sodium-Glucose Co-Transporter 2 (SGLT2) Inhibitors (&ldquo;Glucosurics&rdquo; / &ldquo;Gliflozins&rdquo;)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong> Reversibly inhibit the <strong>Sodium-Glucose Co-Transporter 2 (SGLT2)</strong> located in the S1 segment of the <strong>renal proximal convoluted tubule</strong>, which is physiologically responsible for ~90% of filtered glucose reabsorption. Blocking SGLT2 promotes urinary glucose excretion (~70 g/day), inducing glucosuria and osmotic diuresis, reducing blood glucose completely <strong>independently of insulin</strong> and <MathTex tex="\beta" />-cell function.
            </li>
            <li>
              <strong>Route of Administration:</strong> Exclusively <strong>oral</strong> administration.
            </li>
            <li>
              <strong>Examples:</strong> <strong>Empagliflozin</strong>, <strong>Dapagliflozin</strong>, <strong>Canagliflozin</strong>.
            </li>
            <li>
              <strong>Side Effects &amp; Perioperative Concerns:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Euglycaemic Diabetic Ketoacidosis (EDKA):</strong> During acute fasting, illness, or surgical stress, glucosuria lowers circulating insulin and elevates glucagon, driving lipolysis and ketogenesis while blood glucose remains normal or only mildly elevated (<MathTex tex="<11\text{ mmol/L}" /> or <MathTex tex="<200\text{ mg/dL}" />), delaying clinical recognition.
                </li>
                <li>
                  Genital mycotic infections, urinary tract infections, osmotic diuresis leading to dehydration and hypotension.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2F */}
        <div id="gr-sec-2f" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            F. Intestinal Carbohydrate Absorption Inhibitors (<MathTex tex="\alpha" />-Glucosidase Inhibitors)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong> Competitively inhibit membrane-bound <strong><MathTex tex="\alpha" />-glucosidase enzymes</strong> (maltase, isomaltase, sucrase) in the intestinal brush border, delaying the enzymatic cleavage of complex oligosaccharides and disaccharides into absorbable monosaccharides, thus blunting postprandial glucose surges.
            </li>
            <li>
              <strong>Example:</strong> <strong>Acarbose</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong> Significant gastrointestinal flatulence, abdominal bloating, and diarrhoea due to bacterial fermentation of undigested carbohydrates in the large intestine.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="gr-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Table
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Target / Site</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Cellular Mechanism</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Key Examples</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Route</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Adverse Effects / Exam Warnings</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Insulin Analogues</td>
                <td className="p-3.5">Insulin Receptor (<MathTex tex="\alpha/\beta" />)</td>
                <td className="p-3.5">Tyrosine kinase activation <MathTex tex="\rightarrow" /> GLUT4 membrane translocation</td>
                <td className="p-3.5">Lispro, Aspart, NPH, Glargine</td>
                <td className="p-3.5">Subcutaneous / IV</td>
                <td className="p-3.5">Hypoglycaemia, lipodystrophy, weight gain</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Sulfonylureas</td>
                <td className="p-3.5">SUR1 subunit of <MathTex tex="K_{ATP}" /> channel</td>
                <td className="p-3.5"><MathTex tex="K_{ATP}" /> closure <MathTex tex="\rightarrow" /> depolarization <MathTex tex="\rightarrow" /> <MathTex tex="\text{Ca}^{2+}" /> influx <MathTex tex="\rightarrow" /> insulin exocytosis</td>
                <td className="p-3.5">Gliclazide, Glimepiride</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Prolonged hypoglycaemia, weight gain</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Meglitinides</td>
                <td className="p-3.5">SUR1 (non-sulfonylurea site)</td>
                <td className="p-3.5">Rapid <MathTex tex="K_{ATP}" /> closure <MathTex tex="\rightarrow" /> short-lived insulin release</td>
                <td className="p-3.5">Repaglinide</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Hypoglycaemia (lower incidence)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Biguanides</td>
                <td className="p-3.5">Intracellular AMPK</td>
                <td className="p-3.5">Inhibits hepatic gluconeogenesis; enhances peripheral uptake</td>
                <td className="p-3.5">Metformin</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">GI upset, <strong>Lactic acidosis</strong> in renal failure</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">TZDs</td>
                <td className="p-3.5">Nuclear PPAR-<MathTex tex="\gamma" /> receptor</td>
                <td className="p-3.5">Gene transcription of insulin-sensitizing pathways</td>
                <td className="p-3.5">Pioglitazone</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Fluid retention / Heart failure, weight gain</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">GLP-1 Receptor Agonists</td>
                <td className="p-3.5">GLP-1 Receptor (GPCR / <MathTex tex="G_s" />)</td>
                <td className="p-3.5">Glucose-dependent insulin release; glucagon suppression; <strong>delayed gastric emptying</strong></td>
                <td className="p-3.5">Semaglutide, Liraglutide</td>
                <td className="p-3.5">SC &amp; Oral</td>
                <td className="p-3.5">Nausea, <strong>increased pulmonary aspiration risk</strong></td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">DPP-4 Inhibitors</td>
                <td className="p-3.5">DPP-4 Enzyme</td>
                <td className="p-3.5">Inhibits degradation of endogenous incretins (GLP-1/GIP)</td>
                <td className="p-3.5">Sitagliptin, Linagliptin</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Nasopharyngitis, hypersensitivity, pancreatitis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">SGLT2 Inhibitors</td>
                <td className="p-3.5">SGLT2 (Proximal Renal Tubule)</td>
                <td className="p-3.5">Inhibits renal glucose reabsorption <MathTex tex="\rightarrow" /> <strong>glucosuria</strong></td>
                <td className="p-3.5">Dapagliflozin, Empagliflozin</td>
                <td className="p-3.5">Oral only</td>
                <td className="p-3.5">Euglycaemic DKA (EDKA), mycotic UTIs, dehydration</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]"><MathTex tex="\alpha" />-Glucosidase Is</td>
                <td className="p-3.5">Brush border oligosaccharidases</td>
                <td className="p-3.5">Delays intestinal breakdown of complex carbohydrates</td>
                <td className="p-3.5">Acarbose</td>
                <td className="p-3.5">Oral</td>
                <td className="p-3.5">Flatulence, diarrhoea, abdominal bloating</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="gr-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls &amp; Tips
        </h4>
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-6 sm:p-8 space-y-5">
          <ol className="list-decimal pl-5 space-y-5">
            <li>
              <strong>The &ldquo;Gliptin&rdquo; vs. &ldquo;Glutide&rdquo; Classification Confusion:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Common Mistake:</strong> Examiners noted that candidates frequently confused GLP-1 Receptor Agonists with DPP-4 Inhibitors, incorrectly listing &ldquo;gliptins&rdquo; under GLP-1 mimetics.
                </li>
                <li>
                  <strong className="text-[#D59F0F]">Mnemonic:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>-glutide / -natide</strong> = <strong>Peptide / Agonist</strong> (GLP-1 Receptor Agonist: Liraglutide, Semaglutide, Exenatide).
                    </li>
                    <li>
                      <strong>-gliptin</strong> = Inhibitin (DPP-4 Inhibitor: Sitagliptin, Linagliptin).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>SGLT2 Inhibitors and Euglycaemic DKA (EDKA):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Candidates in the examination repeatedly misattributed lactic acidosis (which is metformin-related) to SGLT2 inhibitors. SGLT2 inhibitors cause <strong>Euglycaemic Diabetic Ketoacidosis (EDKA)</strong> during periods of fasting or surgical stress. Because blood glucose levels remain normal or minimally elevated due to ongoing urinary glucose excretion, diagnosis is frequently delayed.
                </li>
              </ul>
            </li>
            <li>
              <strong>GLP-1 Agonists and Pulmonary Aspiration Risk:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Candidates regularly miss the crucial clinical correlation that GLP-1 receptor agonists cause <strong>delayed gastric emptying</strong>, predisposing patients to large volumes of retained gastric contents and <strong>pulmonary aspiration under anaesthesia</strong>, even after standard fasting intervals.
                </li>
              </ul>
            </li>
            <li>
              <strong>Listing Physiological Actions as &ldquo;Side Effects&rdquo; of Insulin:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  In the October 2022 SAQ on insulin, candidates lost marks by writing normal physiological actions (e.g., &ldquo;causes glycogenesis,&rdquo; &ldquo;inhibits lipolysis&rdquo;) when asked for complications/side effects. Marks are allocated strictly for <strong>adverse complications of exogenous therapy</strong> (hypoglycaemia, lipodystrophy, hypokalaemia, weight gain, allergic reactions).
                </li>
              </ul>
            </li>
            <li>
              <strong>Beta-Blockers Masking Hypoglycaemia:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>High-Yield Point:</strong> In diabetic patients taking insulin or secretagogues, concurrent administration of non-selective <MathTex tex="\beta" />-blockers blunts sympathetic warning signs of hypoglycaemia (tremors, tachycardia, palpitations) while diaphoresis (mediated by cholinergic sympathetic fibers) remains the sole reliable warning sign.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <GlucoseRegulationPyqSection />
    </div>
  );
}
