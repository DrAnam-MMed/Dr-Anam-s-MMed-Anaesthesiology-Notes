import React from 'react';
import { MathTex } from './MathTex';
import { DiureticsPyqSection } from './DiureticsPyqSection';

export function DiureticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 20
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Diuretics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="diu-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Diuretics
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Diuretics
            </strong>{' '}
            are pharmacological agents that act directly on the renal tubular epithelium to{' '}
            <strong>increase the rate of urine formation and output</strong>.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="diu-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Diuretics
        </h4>
        <p>
          The most rigorous way to classify diuretics is{' '}
          <strong>anatomically and mechanistically along the nephron</strong>:
        </p>

        {/* Nephron Sites of Action Diagram */}
        <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center">
          <img
            loading="lazy"
            decoding="async"
            src={`${import.meta.env.BASE_URL}assets/aistudio/The_Primary_FRCA_Structured_Oral_Examination_Study_Guide_2_-_--_Kate_McCombe___Lara_Wijayasiri___Paul_Hatton_--_3__2025_--_CRC_P_78f96710.png`}
            alt="Anatomical sites of action of diuretics along the nephron: proximal convoluted tubule, loop of Henle, distal convoluted tubule, and collecting duct"
            className="w-full max-w-2xl h-auto object-contain"
          />
          <figcaption className="mt-3 text-xs text-[#5C5852] text-center">
            Sites of action of major diuretic classes along the nephron.
          </figcaption>
        </figure>

        {/* Nephron & Diuretic Targets Schematic Flow */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 860 320"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Schematic nephron flow showing diuretic targets at glomerulus, proximal tubule, thick ascending loop of Henle, distal convoluted tubule, and collecting duct"
          >
            <defs>
              <marker id="diu-flow-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#0284C7" />
              </marker>
              <marker id="diu-call-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="210" y="6" width="440" height="36" rx="8" fill="#1E3A8A" />
            <text x="430" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              THE NEPHRON &amp; DIURETIC TARGET SITES
            </text>

            {/* Schematic Tubule Flow */}
            <rect x="14" y="60" width="144" height="48" rx="24" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
            <text x="86" y="81" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">GLOMERULUS /</text>
            <text x="86" y="96" textAnchor="middle" fill="#5B21B6" fontSize="10">WHOLE TUBULE</text>

            <line x1="158" y1="84" x2="180" y2="84" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#diu-flow-arr)" />

            <rect x="184" y="60" width="148" height="48" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
            <text x="258" y="81" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">PROXIMAL TUBULE</text>
            <text x="258" y="96" textAnchor="middle" fill="#1D4ED8" fontSize="10.5">(PCT)</text>

            <line x1="332" y1="84" x2="354" y2="84" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#diu-flow-arr)" />

            <rect x="358" y="60" width="148" height="48" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
            <text x="432" y="81" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">LOOP OF HENLE</text>
            <text x="432" y="96" textAnchor="middle" fill="#047857" fontSize="10">(Thick Ascending Limb)</text>

            <line x1="506" y1="84" x2="528" y2="84" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#diu-flow-arr)" />

            <rect x="532" y="60" width="148" height="48" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="2" />
            <text x="606" y="81" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">EARLY DISTAL</text>
            <text x="606" y="96" textAnchor="middle" fill="#B45309" fontSize="10.5">TUBULE (DCT)</text>

            <line x1="680" y1="84" x2="702" y2="84" stroke="#0284C7" strokeWidth="2.5" markerEnd="url(#diu-flow-arr)" />

            <rect x="706" y="60" width="144" height="48" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="2" />
            <text x="778" y="81" textAnchor="middle" fill="#991B1B" fontSize="10.5" fontWeight="700">LATE DISTAL /</text>
            <text x="778" y="96" textAnchor="middle" fill="#B91C1C" fontSize="10">COLLECTING DUCT</text>

            {/* Vertical Drop Arrows */}
            <line x1="86" y1="108" x2="86" y2="132" stroke="#7C3AED" strokeWidth="1.8" markerEnd="url(#diu-call-arr)" />
            <line x1="258" y1="108" x2="258" y2="132" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#diu-call-arr)" />
            <line x1="432" y1="108" x2="432" y2="132" stroke="#059669" strokeWidth="1.8" markerEnd="url(#diu-call-arr)" />
            <line x1="606" y1="108" x2="606" y2="132" stroke="#D97706" strokeWidth="1.8" markerEnd="url(#diu-call-arr)" />
            <line x1="778" y1="108" x2="778" y2="132" stroke="#DC2626" strokeWidth="1.8" markerEnd="url(#diu-call-arr)" />

            {/* Drug Target Cards */}
            <rect x="10" y="136" width="152" height="170" rx="9" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.5" />
            <text x="86" y="160" textAnchor="middle" fill="#5B21B6" fontSize="11.5" fontWeight="700">Osmotic Diuretics</text>
            <text x="86" y="182" textAnchor="middle" fill="#475569" fontSize="10">(Osmotic Water Draw)</text>
            <text x="86" y="214" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">e.g., Mannitol</text>

            <rect x="180" y="136" width="156" height="170" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="258" y="160" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Carbonic Anhydrase</text>
            <text x="258" y="176" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Inhibitors</text>
            <text x="258" y="214" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">e.g., Acetazolamide</text>

            <rect x="354" y="136" width="156" height="170" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <text x="432" y="160" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">Loop Diuretics</text>
            <text x="432" y="182" textAnchor="middle" fill="#047857" fontSize="10.5">(Inhibit NKCC2)</text>
            <text x="432" y="214" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">e.g., Furosemide,</text>
            <text x="432" y="232" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Bumetanide</text>

            <rect x="528" y="136" width="156" height="170" rx="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <text x="606" y="160" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">Thiazide Diuretics</text>
            <text x="606" y="182" textAnchor="middle" fill="#B45309" fontSize="10.5">(Inhibit NCC)</text>
            <text x="606" y="214" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">e.g., Bendroflu-</text>
            <text x="606" y="232" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">methiazide</text>

            <rect x="700" y="136" width="152" height="170" rx="9" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
            <text x="776" y="160" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">K&plus;-Sparing</text>
            <text x="776" y="176" textAnchor="middle" fill="#991B1B" fontSize="11.5" fontWeight="700">Diuretics</text>
            <text x="710" y="206" fill="#1E293B" fontSize="10" fontWeight="700">&bull; ENaC Blockers:</text>
            <text x="718" y="222" fill="#334155" fontSize="10">(Amiloride)</text>
            <text x="710" y="248" fill="#1E293B" fontSize="10" fontWeight="700">&bull; Aldosterone Block:</text>
            <text x="718" y="264" fill="#334155" fontSize="10">(Spironolactone)</text>
          </svg>
        </div>

        {/* Colt-K Mnemonic Box */}
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
          <p className="font-semibold text-[#D59F0F]">
            Nephron Site Progression: The &ldquo;Colt-K&rdquo; Mnemonic:
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>C</strong> – <strong>Carbonic Anhydrase Inhibitors</strong> <MathTex tex="\longrightarrow" /> <strong>PCT</strong>
            </li>
            <li>
              <strong>O</strong> – <strong>Osmotic Diuretics</strong> <MathTex tex="\longrightarrow" /> <strong>PCT &amp; Descending Loop</strong>
            </li>
            <li>
              <strong>L</strong> – <strong>Loop Diuretics</strong> <MathTex tex="\longrightarrow" /> <strong>Thick Ascending Limb</strong>
            </li>
            <li>
              <strong>T</strong> – <strong>Thiazides</strong> <MathTex tex="\longrightarrow" /> <strong>Early DCT</strong>
            </li>
            <li>
              <strong>K</strong> – <strong>K-Sparing (ENaC &amp; Aldosterone blockers)</strong> <MathTex tex="\longrightarrow" />{' '}
              <strong>Late DCT &amp; Collecting Duct</strong>
            </li>
          </ul>
        </div>

        {/* 2A */}
        <div id="diu-sec-2a" className="scroll-mt-6 space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Carbonic Anhydrase Inhibitors
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Anatomical Site of Action:</strong> <strong>Proximal Convoluted Tubule (PCT)</strong> (brush border and cytoplasm of tubular epithelial cells).
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  Reversibly and non-competitively inhibit the zinc-containing metalloenzyme{' '}
                  <strong>carbonic anhydrase (CA)</strong>, which catalyses the reversible hydration of carbon dioxide:
                  <div className="my-2 overflow-x-auto py-2 px-3 rounded-lg border border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] text-center">
                    <MathTex
                      tex="\text{CO}_2 + \text{H}_2\text{O} \xrightleftharpoons{\quad\text{CA}\quad} \text{H}_2\text{CO}_3 \xrightleftharpoons{\quad} \text{H}^+ + \text{HCO}_3^-"
                      display
                    />
                  </div>
                </li>
                <li>
                  Inhibition of CA within the tubular lumen and cytoplasm halts the generation of intracellular{' '}
                  <strong>
                    <MathTex tex="\text{H}^+" /> ions
                  </strong>
                  , depriving the apical <MathTex tex="\text{Na}^+/\text{H}^+" /> antiporter (NHE3) of hydrogen ions to exchange for luminal sodium.
                </li>
                <li>
                  As a consequence,{' '}
                  <strong>
                    bicarbonate (<MathTex tex="\text{HCO}_3^-" />) reabsorption is abolished
                  </strong>
                  , leading to renal loss of <MathTex tex="\text{HCO}_3^-" />, <MathTex tex="\text{Na}^+" />, and water.
                </li>
                <li>
                  <strong>Self-Limiting Efficacy:</strong> As systemic metabolic acidosis develops and filtered bicarbonate loads fall, the diuretic efficacy rapidly declines.
                </li>
              </ul>
            </li>
            <li>
              <strong>Example:</strong> <strong>Acetazolamide</strong> (oral and parenteral formulations).
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Biochemical / Acid-Base:</strong> <strong>Hyperchloraemic normal-anion-gap metabolic acidosis</strong> (due to urinary bicarbonate wasting) accompanied by an <strong>alkaline urine</strong> (<MathTex tex="\text{pH } > 7.5\text{–}8.0" />).
                </li>
                <li>
                  <strong>Electrolyte:</strong> <strong>Hypokalaemia</strong> (increased distal sodium delivery accelerates distal <MathTex tex="\text{Na}^+/\text{K}^+" /> exchange).
                </li>
                <li>
                  <strong>Renal / Metabolic:</strong> Increased precipitation of calcium phosphate renal calculi (due to alkaline urine); drowsiness, paresthesias, and hypersensitivity reactions in sulfonamide-allergic individuals.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2B */}
        <div id="diu-sec-2b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Osmotic Diuretics
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Anatomical Site of Action:</strong> Primarily the <strong>Proximal Convoluted Tubule (PCT)</strong> and the{' '}
              <strong>Thin Descending Limb of the Loop of Henle</strong> (water-permeable segments).
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Low-molecular-weight, pharmacologically inert polyhydric alcohol molecules that are{' '}
                  <strong>freely filtered across the glomerulus and undergo essentially zero tubular reabsorption</strong>.
                </li>
                <li>
                  Within the tubular lumen, they exert a powerful <strong>colligative osmotic force</strong> that opposes passive water reabsorption.
                </li>
                <li>
                  By washing large volumes of fluid rapidly through the Loop of Henle, they dilute medullary hypertonicity and{' '}
                  <strong>disrupt the renal counter-current multiplier mechanism</strong>, reducing passive water reabsorption from the medullary collecting ducts.
                </li>
              </ul>
            </li>
            <li>
              <strong>Example:</strong> <strong>Mannitol</strong> (administered as a 10% or 20% IV hypertonic solution).
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Cardiovascular (The Biphasic Fluid Threat):</strong> Immediately upon IV infusion, hypertonic mannitol extracts water from the intracellular space into the vascular compartment, causing{' '}
                  <strong>acute intravascular volume expansion and hypervolaemia</strong>. In patients with impaired left ventricular function or congestive cardiac failure, this can precipitate{' '}
                  <strong>acute fulminant pulmonary oedema</strong>.
                </li>
                <li>
                  <strong>Electrolytic:</strong> Initial <strong>dilutional hyponatraemia</strong>, followed by severe{' '}
                  <strong>hypernatraemia and dehydration</strong> once profound water-predominant diuresis ensues.
                </li>
                <li>
                  <strong>Renal Failure:</strong> If cumulative dosing drives plasma osmolality{' '}
                  <strong>
                    <MathTex tex="> 320\text{ mOsm/kg}" />
                  </strong>
                  , mannitol can induce acute intrarenal vasoconstriction and <strong>osmotic nephrosis / acute kidney injury</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2C */}
        <div id="diu-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Loop Diuretics (High-Ceiling Diuretics)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Anatomical Site of Action:</strong> <strong>Thick Ascending Limb (TAL) of the Loop of Henle</strong> (luminal surface).
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Act on the luminal side of the epithelial cell to reversibly bind and inhibit the{' '}
                  <strong>
                    <MathTex tex="\text{Na}^+\text{-K}^+\text{-2Cl}^-" /> co-transporter (NKCC2 isoform)
                  </strong>
                  .
                </li>
                <li>
                  Under normal physiology, the TAL reabsorbs <strong>20% to 25% of the filtered sodium load</strong>; blocking NKCC2 produces a massive, high-ceiling natriuresis.
                </li>
                <li>
                  <strong>Disruption of Medullary Interstitial Tonicity:</strong> Because the TAL is impermeable to water, solute transport by NKCC2 normally generates the hypertonic medullary gradient required for the{' '}
                  <strong>counter-current multiplier system</strong>. Loop diuretics abolish this medullary hypertonicity, rendering the collecting duct incapable of concentrating urine even in the presence of maximal ADH (vasopressin).
                </li>
                <li>
                  <strong>Abolition of Lumen-Positive Transepithelial Potential:</strong> Potassium back-leak via apical ROMK channels normally generates an electrogenic{' '}
                  <strong>lumen-positive potential difference (~+10 mV)</strong>, driving the paracellular reabsorption of divalent cations (<MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Mg}^{2+}" />). NKCC2 blockade eliminates this positive potential, causing marked urinary excretion of calcium and magnesium.
                </li>
                <li>
                  <strong>Vascular Effect:</strong> Intravenous loop diuretics stimulate renal and systemic prostaglandin synthesis (<MathTex tex="\text{PGI}_2/\text{PGE}_2" />), causing{' '}
                  <strong>acute systemic venodilation and reduced cardiac preload</strong> within 5 to 15 minutes, improving pulmonary oedema{' '}
                  <strong>prior to the onset of diuresis</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Furosemide (Frusemide)</strong>, <strong>Bumetanide</strong>, <strong>Torsemide</strong>,{' '}
              <strong>Ethacrynic acid</strong> (phenoxyacetic acid derivative lacking a sulfonamide group, safe in severe sulfa allergy).
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Biochemical / Electrolyte:</strong> <strong>Hypokalaemia, hyponatraemia, hypomagnesaemia, and hypocalcaemia</strong>. (Contrast with thiazides: <strong>loops cause hypocalcaemia</strong>).
                </li>
                <li>
                  <strong>Acid-Base:</strong> <strong>Hypochloraemic metabolic alkalosis</strong> (driven by distal <MathTex tex="\text{H}^+" /> secretion and volume-contraction alkalosis).
                </li>
                <li>
                  <strong>Ototoxicity:</strong> Dose-dependent, sensorineural hearing loss, tinnitus, and vertigo caused by inhibition of the NKCC1 transporter isoform in the stria vascularis of the inner ear; risk increases with rapid IV injection (&gt;4 mg/min), high doses, renal failure, and co-administration with{' '}
                  <strong>aminoglycosides</strong>.
                </li>
                <li>
                  <strong>Metabolic:</strong> <strong>Hyperuricaemia</strong> (competition with uric acid for proximal organic acid secretory transporters) which may precipitate gout, and mild hyperglycaemia.
                </li>
              </ul>
            </li>
          </ul>

          {/* OH DANG Mnemonic Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
            <p className="font-semibold text-[#D59F0F]">Loop Diuretic Toxicity: The &ldquo;OH DANG&rdquo; Mnemonic:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>O</strong> – <strong>Ototoxicity</strong>
              </li>
              <li>
                <strong>H</strong> – <strong>Hypokalaemia &amp; Hypocalcaemia</strong>
              </li>
              <li>
                <strong>D</strong> – <strong>Dehydration / hypotension</strong>
              </li>
              <li>
                <strong>A</strong> – <strong>Allergies</strong> (sulfa cross-reactivity)
              </li>
              <li>
                <strong>N</strong> – <strong>Nephritis</strong> (interstitial)
              </li>
              <li>
                <strong>G</strong> – <strong>Gout</strong> (hyperuricaemia)
              </li>
            </ul>
          </div>
        </div>

        {/* 2D */}
        <div id="diu-sec-2d" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Thiazide and Thiazide-Like Diuretics
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Anatomical Site of Action:</strong> <strong>Early Distal Convoluted Tubule (DCT)</strong>.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Competitively inhibit the electroneutral{' '}
                  <strong>
                    <MathTex tex="\text{Na}^+\text{-Cl}^-" /> co-transporter (NCC)
                  </strong>{' '}
                  located on the apical luminal membrane of DCT epithelial cells.
                </li>
                <li>
                  Normally, the DCT reabsorbs <strong>5% to 8% of the filtered sodium load</strong>; thus, thiazides are classified as moderately potent diuretics.
                </li>
                <li>
                  <strong>Calcium Conservation:</strong> In stark contrast to loop diuretics, thiazides{' '}
                  <strong>decrease renal calcium excretion, causing hypercalcaemia</strong>. Lowering intracellular sodium enhances basolateral <MathTex tex="3\text{Na}^+/\text{Ca}^{2+}" /> exchange, accelerating passive apical calcium influx through TRPV5 channels.
                </li>
                <li>
                  <strong>Antihypertensive Action:</strong> Chronic blood pressure reduction is mediated not only by initial plasma volume contraction but by a sustained{' '}
                  <strong>reduction in systemic vascular resistance (SVR)</strong> via direct vasodilation of vascular smooth muscle.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>True Thiazides (Benzothiadiazines):</strong> <strong>Bendroflumethiazide</strong>, <strong>Hydrochlorothiazide (HCTZ)</strong>, <strong>Chlorothiazide</strong>.
                </li>
                <li>
                  <strong>Thiazide-Like Diuretics:</strong> <strong>Metolazone</strong> (highly synergistic with loop diuretics in refractory oedema), <strong>Indapamide</strong>, <strong>Chlortalidone</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Biochemical:</strong> Hypokalaemia, hyponatraemia, hypochloraemic metabolic alkalosis, and hypomagnesaemia.
                </li>
                <li>
                  <strong>Calcium Divergence:</strong> <strong>Hypercalcaemia</strong>.
                </li>
                <li>
                  <strong>Metabolic Disturbance:</strong> <strong>Hyperglycaemia</strong> (blunted insulin release from pancreatic beta cells due to hypokalaemia, coupled with enhanced glycogenolysis);{' '}
                  <strong>hyperuricaemia and clinical gout</strong>; and <strong>dyslipidaemia</strong> (elevated plasma LDL cholesterol and triglycerides).
                </li>
                <li>
                  <strong>Miscellaneous:</strong> Erectile dysfunction / impotence, blood dyscrasias, photosensitivity, and acute pancreatitis.
                </li>
              </ul>
            </li>
          </ul>

          {/* Hyper GLUC Mnemonic Box */}
          <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
            <p className="font-semibold text-[#D59F0F]">Thiazide Metabolic Complications: The &ldquo;Hyper GLUC&rdquo; Mnemonic:</p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>Hyper</strong> – <strong>Glycaemia</strong> (impaired insulin release)
              </li>
              <li>
                <strong>Hyper</strong> – <strong>Lipidaemia</strong> (elevated cholesterol &amp; triglycerides)
              </li>
              <li>
                <strong>Hyper</strong> – <strong>Uricaemia</strong> (precipitates gout)
              </li>
              <li>
                <strong>Hyper</strong> – <strong>Calcaemia</strong> (increased distal <MathTex tex="\text{Ca}^{2+}" /> reabsorption)
              </li>
            </ul>
          </div>
        </div>

        {/* 2E */}
        <div id="diu-sec-2e" className="scroll-mt-6 space-y-6 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            E. Potassium-Sparing Diuretics
          </h5>
          <p>
            Divided into direct channel blockers and mineralocorticoid receptor antagonists:
          </p>

          {/* 1. ENaC */}
          <div className="space-y-2.5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Epithelial Sodium Channel (ENaC) Blockers
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Anatomical Site of Action:</strong> <strong>Late Distal Convoluted Tubule and Cortical Collecting Duct (CCD)</strong> (apical membrane of Principal Cells).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Directly and competitively plug the pore of the <strong>apical Epithelial Sodium Channel (ENaC)</strong>, independent of aldosterone presence.
                  </li>
                  <li>
                    Normally, sodium entry through ENaC creates a <strong>lumen-negative transepithelial potential difference (-10 to -20 mV)</strong> that provides the primary electrical driving force for{' '}
                    <strong>
                      potassium (<MathTex tex="\text{K}^+" />) and hydrogen (<MathTex tex="\text{H}^+" />) excretion
                    </strong>{' '}
                    into the tubular lumen via apical ROMK channels and intercalated cells.
                  </li>
                  <li>
                    ENaC blockade eliminates this lumen-negative voltage, inhibiting potassium and hydrogen excretion, while causing mild natriuresis.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Amiloride</strong>, <strong>Triamterene</strong>.
              </li>
              <li>
                <strong>Side Effects:</strong> <strong>Hyperkalaemia</strong> (potentiated if administered with ACE inhibitors, ARBs, or NSAIDs) and <strong>hyperchloraemic metabolic acidosis</strong>.
              </li>
            </ul>
          </div>

          {/* 2. Aldosterone */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Aldosterone Receptor Antagonists (Mineralocorticoid Receptor Antagonists - MRAs)
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Anatomical Site of Action:</strong> <strong>Late Distal Convoluted Tubule and Cortical Collecting Duct</strong> (cytosol and nucleus of Principal Cells).
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Act as competitive antagonists at the <strong>intracellular cytosolic mineralocorticoid receptor (MR)</strong>.
                  </li>
                  <li>
                    Normally, aldosterone diffuses across basolateral membranes, binds MR, translocates to the nucleus, and induces transcription of <strong>Aldosterone-Induced Proteins (AIPs)</strong> that upregulate apical ENaC expression and activate basolateral <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pumps.
                  </li>
                  <li>
                    MR antagonists prevent AIP transcription, inhibiting sodium reabsorption and potassium secretion.
                  </li>
                  <li>
                    <strong>Delayed Onset:</strong> Because efficacy depends on nuclear genomic transcription and the degradation of pre-existing channel proteins,{' '}
                    <strong>the clinical diuretic onset requires 24 to 72 hours (3–4 days to establish)</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Examples:</strong> <strong>Spironolactone</strong> (steroid derivative; active metabolite canrenone),{' '}
                <strong>Eplerenone</strong> (selective MRA with low androgen-receptor affinity).
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Hyperkalaemia</strong> and hyperchloraemic metabolic acidosis.
                  </li>
                  <li>
                    <strong>Endocrine Off-Target Actions (Spironolactone):</strong> Antagonism at peripheral androgen receptors and inhibition of steroidogenesis leads to{' '}
                    <strong>painful gynaecomastia, testicular atrophy, impotence in males, and menstrual irregularities in females</strong>. (Eplerenone avoids these anti-androgenic effects).
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* 2F */}
        <div id="diu-sec-2f" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            F. Sodium-Glucose Co-Transporter 2 (SGLT2) Inhibitors (Gliflozins)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Anatomical Site of Action:</strong> Early S1/S2 segments of the <strong>Proximal Convoluted Tubule (PCT)</strong>.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Competitively inhibit the high-capacity, low-affinity <strong>SGLT2 transporter</strong>, which is normally responsible for <strong>~90% of renal tubular glucose reabsorption</strong>.
                </li>
                <li>
                  Inhibiting SGLT2 promotes daily urinary loss of <strong>50 to 80 grams of glucose</strong>, producing mild osmotic diuresis, natriuresis, and blood pressure reduction.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Dapagliflozin</strong>, <strong>Empagliflozin</strong>, <strong>Canagliflozin</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong> Mycotic genital infections, volume depletion, and <strong>Euglycaemic Diabetic Ketoacidosis (EDKA)</strong> (a critical life-threatening perioperative risk triggered by fasting and surgical stress).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="diu-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix of Diuretic Classes
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Diuretic Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Prototype Drug</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Anatomical Site of Action</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Molecular Target / Transporter</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Relative Efficacy</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Effect on Urinary <MathTex tex="\text{K}^+" />
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Effect on Urinary <MathTex tex="\text{Ca}^{2+}" />
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Systemic Acid-Base Disturbance</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Clinical Side Effects</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Carbonic Anhydrase Inhibitor</td>
                <td className="p-3.5">Acetazolamide</td>
                <td className="p-3.5">Proximal Tubule (PCT)</td>
                <td className="p-3.5">Carbonic Anhydrase (CA II &amp; IV)</td>
                <td className="p-3.5">Low (2–3%)</td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Loss
                </td>
                <td className="p-3.5">Variable</td>
                <td className="p-3.5">Hyperchloraemic Metabolic Acidosis</td>
                <td className="p-3.5">Drowsiness, urinary stones, sulfa allergy</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Osmotic Diuretic</td>
                <td className="p-3.5">Mannitol</td>
                <td className="p-3.5">PCT &amp; Descending Loop of Henle</td>
                <td className="p-3.5">Luminal Osmolality (Non-reabsorbed)</td>
                <td className="p-3.5">Moderate</td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Loss
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Loss
                </td>
                <td className="p-3.5">Minimal</td>
                <td className="p-3.5">Initial pulmonary oedema / volume overload, osmotic nephrosis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Loop Diuretic</td>
                <td className="p-3.5">Furosemide</td>
                <td className="p-3.5">Thick Ascending Limb (TAL)</td>
                <td className="p-3.5">
                  <strong>NKCC2</strong> (<MathTex tex="\text{Na}^+\text{-K}^+\text{-2Cl}^-" /> co-transporter)
                </td>
                <td className="p-3.5 font-semibold text-[#D59F0F]">High (&ldquo;High-Ceiling&rdquo;, 20–25%)</td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow\uparrow" /> Loss
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Loss (Hypocalcaemia)
                </td>
                <td className="p-3.5">Hypochloraemic Metabolic Alkalosis</td>
                <td className="p-3.5">Ototoxicity, hypokalaemia, gout, pre-diuretic preload drop</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Thiazide Diuretic</td>
                <td className="p-3.5">Bendroflumethiazide</td>
                <td className="p-3.5">Early Distal Tubule (DCT)</td>
                <td className="p-3.5">
                  <strong>NCC</strong> (<MathTex tex="\text{Na}^+\text{-Cl}^-" /> co-transporter)
                </td>
                <td className="p-3.5">Moderate (5–8%)</td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Loss
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow" /> Loss (Hypercalcaemia)
                </td>
                <td className="p-3.5">Hypochloraemic Metabolic Alkalosis</td>
                <td className="p-3.5">Impaired glucose tolerance, hyperuricaemia / gout, hyponatraemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">ENaC Blocker</td>
                <td className="p-3.5">Amiloride</td>
                <td className="p-3.5">Late DCT &amp; Cortical Collecting Duct</td>
                <td className="p-3.5">
                  <strong>ENaC</strong> (Epithelial Sodium Channel)
                </td>
                <td className="p-3.5">Weak (2–3%)</td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow" /> Loss (K+ Sparing)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow" /> Loss
                </td>
                <td className="p-3.5">Hyperchloraemic Metabolic Acidosis</td>
                <td className="p-3.5">
                  <strong>Hyperkalaemia</strong> (lethal arrhythmias)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Aldosterone Antagonist</td>
                <td className="p-3.5">Spironolactone</td>
                <td className="p-3.5">Late DCT &amp; Cortical Collecting Duct</td>
                <td className="p-3.5">Cytosolic Mineralocorticoid Receptor</td>
                <td className="p-3.5">Weak (1–2%)</td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow" /> Loss (K+ Sparing)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\downarrow" /> Loss
                </td>
                <td className="p-3.5">Hyperchloraemic Metabolic Acidosis</td>
                <td className="p-3.5">
                  Hyperkalaemia, <strong>gynaecomastia / anti-androgenic effects</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">SGLT2 Inhibitor</td>
                <td className="p-3.5">Dapagliflozin</td>
                <td className="p-3.5">Proximal Tubule (S1/S2 PCT)</td>
                <td className="p-3.5">
                  SGLT2 (<MathTex tex="\text{Na}^+" />-Glucose Co-transporter)
                </td>
                <td className="p-3.5">Mild</td>
                <td className="p-3.5">Minimal</td>
                <td className="p-3.5">Minimal</td>
                <td className="p-3.5">Euglycaemic Ketoacidosis</td>
                <td className="p-3.5">
                  Genital mycotic infections, <strong>Euglycaemic DKA</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER EXAM PITFALLS */}
      <section id="diu-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Claiming Osmotic Diuretics Act at the Glomerulus
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Mistake:</strong>, examiners explicitly noted: &ldquo;A few candidates made mistake in stating osmotic diuretic site of action is at the glomerulus.&rdquo;
            </li>
            <li>
              <strong>The Absolute Truth:</strong> Mannitol is <strong>freely filtered across the glomerulus</strong>, but the glomerulus is an ultrafiltration barrier, not a site of water reabsorption. Mannitol&apos;s <strong>site of action is tubular: primarily the proximal convoluted tubule and descending limb of the loop of Henle</strong>, where it exerts its intraluminal osmotic pull against water reabsorption.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Confusing Calcium Handling Between Loop and Thiazide Diuretics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that all diuretics waste electrolytes equally, grouping loop diuretics and thiazides together as causing hypocalcaemia.
            </li>
            <li>
              <strong>The Full-Mark Distinction:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Loop Diuretics cause HYPOCALCAEMIA:</strong> NKCC2 inhibition abolishes the lumen-positive potential (~+10 mV), eliminating the electrical gradient required to push <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Mg}^{2+}" /> paracellularly back into blood. (Hence, furosemide is used in treating symptomatic hypercalcaemia).
                </li>
                <li>
                  <strong>Thiazide Diuretics cause HYPERCALCAEMIA:</strong> NCC inhibition lowers intracellular sodium, stimulating basolateral <MathTex tex="\text{Na}^+/\text{Ca}^{2+}" /> exchange and driving apical <MathTex tex="\text{Ca}^{2+}" /> reabsorption.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Name Specific Transporters and Co-Transporters
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates lose easy marks by vaguely stating &ldquo;inhibits sodium exchange&rdquo;.
            </li>
            <li>
              <strong>Precision Required:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Loop diuretics:</strong> Specify <strong>NKCC2</strong> (<MathTex tex="\text{Na}^+\text{-K}^+\text{-2Cl}^-" /> co-transporter) in the <strong>thick ascending limb</strong>.
                </li>
                <li>
                  <strong>Thiazides:</strong> Specify <strong>NCC</strong> (electroneutral <MathTex tex="\text{Na}^+\text{-Cl}^-" /> co-transporter) in the <strong>early distal convoluted tubule</strong>.
                </li>
                <li>
                  <strong>Amiloride:</strong> Specify <strong>ENaC</strong> (epithelial sodium channel) in the <strong>late DCT and collecting duct</strong>.
                </li>
                <li>
                  <strong>Spironolactone:</strong> Specify <strong>cytosolic mineralocorticoid receptor (MR)</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Overlooking the Pre-Diuretic Vascular Action of Furosemide
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The High-Yield Clinical Concept:</strong> When intravenous furosemide is administered in acute cardiogenic pulmonary oedema, dyspnoea and pulmonary congestion improve within <strong>5 to 10 minutes</strong>—well before any measurable increase in urine output occurs. Candidates must explain that this is mediated by <strong>prostaglandin-dependent systemic and pulmonary venodilation</strong>, acutely reducing right- and left-ventricular preload.
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Misunderstanding Mannitol&apos;s Cardiovascular Dynamics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Describing mannitol as immediately reducing total blood volume.
            </li>
            <li>
              <strong>The Truth:</strong> Mannitol is hypertonic. Its initial effect is to <strong>expand intravascular volume by drawing fluid from the intracellular and interstitial compartments</strong>. In a patient with congestive cardiac failure, this acute preload surge can precipitate catastrophic pulmonary oedema. Diuresis and volume contraction occur only secondarily after glomerular filtration.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <DiureticsPyqSection />
    </div>
  );
}
