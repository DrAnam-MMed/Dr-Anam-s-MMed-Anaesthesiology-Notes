import React from 'react';
import { MathTex } from './MathTex';
import { IntravenousFluidsPyqSection } from './IntravenousFluidsPyqSection';

export function IntravenousFluidsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 23
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Intravenous Fluids
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ivf-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Intravenous Fluids
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Intravenous (IV) fluids
          </strong>{' '}
          are sterile, non-pyrogenic aqueous solutions administered directly into the intravascular compartment to:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Restore or expand intravascular volume and cardiac preload</strong> (resuscitation).
          </li>
          <li>
            <strong>Meet basal physiological daily losses of water, electrolytes, and minimal dextrose</strong> (maintenance).
          </li>
          <li>
            <strong>Correct ongoing internal or external fluid, electrolyte, and acid-base deficits</strong> (replacement).
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ivf-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification of Intravenous Fluids
        </h4>

        {/* Intravenous Fluids Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 355"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of intravenous fluids into crystalloids and colloids"
          >
            <defs>
              <marker id="ivf-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="240" y="6" width="360" height="36" rx="8" fill="#1E3A8A" />
            <text x="420" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              INTRAVENOUS FLUIDS CLASSIFICATION
            </text>

            <line x1="420" y1="42" x2="420" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="210" y1="56" x2="630" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="210" y1="56" x2="210" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ivf-cls-arr)" />
            <line x1="630" y1="56" x2="630" y2="70" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ivf-cls-arr)" />

            {/* Crystalloids */}
            <rect x="14" y="74" width="392" height="48" rx="8" fill="#1D4ED8" />
            <text x="210" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">CRYSTALLOIDS</text>
            <text x="210" y="111" textAnchor="middle" fill="#DBEAFE" fontSize="10">
              Aqueous solutions of inorganic ions &amp; small organic solutes
            </text>

            <line x1="210" y1="122" x2="210" y2="136" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="108" y1="136" x2="312" y2="136" stroke="#1D4ED8" strokeWidth="1.8" />
            <line x1="108" y1="136" x2="108" y2="152" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ivf-cls-arr)" />
            <line x1="312" y1="136" x2="312" y2="152" stroke="#1D4ED8" strokeWidth="1.8" markerEnd="url(#ivf-cls-arr)" />

            <rect x="14" y="156" width="190" height="188" rx="9" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
            <rect x="14" y="156" width="190" height="38" rx="9" fill="#DBEAFE" />
            <text x="109" y="172" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="700">ECF REPLACEMENT /</text>
            <text x="109" y="186" textAnchor="middle" fill="#1E3A8A" fontSize="10.5" fontWeight="700">RESUSCITATION</text>
            <text x="24" y="212" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; 0.9% NaCl</text>
            <text x="24" y="232" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Balanced Solutions:</text>
            <text x="34" y="250" fill="#334155" fontSize="10.5">&ndash; Hartmann&rsquo;s (CSL)</text>
            <text x="34" y="268" fill="#334155" fontSize="10.5">&ndash; Lactated Ringer&rsquo;s</text>
            <text x="34" y="286" fill="#334155" fontSize="10.5">&ndash; Plasma-Lyte 148</text>
            <text x="34" y="304" fill="#334155" fontSize="10.5">&ndash; Sterofundin</text>

            <rect x="216" y="156" width="190" height="188" rx="9" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.5" />
            <rect x="216" y="156" width="190" height="38" rx="9" fill="#E0F2FE" />
            <text x="311" y="179" textAnchor="middle" fill="#0369A1" fontSize="11" fontWeight="700">SPECIAL SOLUTIONS</text>
            <text x="226" y="212" fill="#1E293B" fontSize="10.5">&bull; 5% Glucose / Dextrose</text>
            <text x="226" y="232" fill="#1E293B" fontSize="10.5">&bull; 0.18% NaCl + 4% Dex.</text>
            <text x="226" y="252" fill="#1E293B" fontSize="10.5">&bull; Hypertonic Saline</text>
            <text x="234" y="268" fill="#475569" fontSize="10">(1.8%, 3%, 5%, 7.5%)</text>
            <text x="226" y="290" fill="#1E293B" fontSize="10.5">&bull; 8.4% NaHCO&#x2083;</text>
            <text x="226" y="310" fill="#1E293B" fontSize="10.5">&bull; Mannitol (10%, 20%)</text>

            {/* Colloids */}
            <rect x="434" y="74" width="392" height="48" rx="8" fill="#059669" />
            <text x="630" y="94" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">COLLOIDS</text>
            <text x="630" y="111" textAnchor="middle" fill="#D1FAE5" fontSize="10">
              High MW molecules dispersed in a carrier crystalloid
            </text>

            <line x1="630" y1="122" x2="630" y2="136" stroke="#059669" strokeWidth="1.8" />
            <line x1="528" y1="136" x2="732" y2="136" stroke="#059669" strokeWidth="1.8" />
            <line x1="528" y1="136" x2="528" y2="152" stroke="#059669" strokeWidth="1.8" markerEnd="url(#ivf-cls-arr)" />
            <line x1="732" y1="136" x2="732" y2="152" stroke="#059669" strokeWidth="1.8" markerEnd="url(#ivf-cls-arr)" />

            <rect x="434" y="156" width="190" height="188" rx="9" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
            <rect x="434" y="156" width="190" height="38" rx="9" fill="#D1FAE5" />
            <text x="529" y="172" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">NATURALLY OCCURRING</text>
            <text x="529" y="186" textAnchor="middle" fill="#065F46" fontSize="10.5" fontWeight="700">HUMAN DERIVATIVES</text>
            <text x="444" y="214" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Human Albumin (HAS)</text>
            <text x="454" y="232" fill="#475569" fontSize="10">(4.5%, 20%, 25%)</text>
            <text x="444" y="258" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Fresh Frozen Plasma</text>
            <text x="444" y="284" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Cryoprecipitate</text>

            <rect x="636" y="156" width="190" height="188" rx="9" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
            <rect x="636" y="156" width="190" height="38" rx="9" fill="#FEF3C7" />
            <text x="731" y="172" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">SEMISYNTHETIC</text>
            <text x="731" y="186" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">COLLOIDS</text>
            <text x="646" y="212" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Gelatins:</text>
            <text x="656" y="230" fill="#334155" fontSize="10">&ndash; Succinylated</text>
            <text x="656" y="246" fill="#334155" fontSize="10">&ndash; Urea-crosslinked</text>
            <text x="646" y="270" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Hydroxyethyl Starches</text>
            <text x="656" y="286" fill="#475569" fontSize="10">(HES &ndash; e.g., Voluven)</text>
            <text x="646" y="310" fill="#1E293B" fontSize="10.5" fontWeight="600">&bull; Dextrans (40, 70)</text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ivf-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Detailed Examples, Formulations &amp; Content
        </h4>

        {/* 3A */}
        <div id="ivf-sec-3a" className="scroll-mt-6 space-y-5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Crystalloid Solutions
          </h5>
          <p>
            Crystalloids consist of inorganic ions (salts) and small organic solutes (glucose) dissolved in water, capable of passing freely through semipermeable membranes.
          </p>

          {/* Crystalloids Table */}
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Fluid Parameter (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Na⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Cl⁻ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">K⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Ca²⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Mg²⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Buffer / Anion</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Osmolarity (mOsm/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">In Vivo Tonicity</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15 font-mono text-xs">
                <tr>
                  <td className="p-3 font-sans font-semibold">Human Plasma</td>
                  <td className="p-3">135–145</td>
                  <td className="p-3">95–105</td>
                  <td className="p-3">3.5–5.0</td>
                  <td className="p-3">2.2–2.6</td>
                  <td className="p-3">0.8–1.2</td>
                  <td className="p-3 font-sans">HCO₃⁻ 24–32</td>
                  <td className="p-3">275–295</td>
                  <td className="p-3 font-sans">Isotonic</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">0.9% NaCl (&ldquo;Normal&rdquo; Sal.)</td>
                  <td className="p-3">154</td>
                  <td className="p-3">154</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">None (pH 4.5–7)</td>
                  <td className="p-3">308</td>
                  <td className="p-3 font-sans">Isotonic (286 mOsm)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Hartmann&apos;s Sol. (Compound Na L.)</td>
                  <td className="p-3">131</td>
                  <td className="p-3">111</td>
                  <td className="p-3">5.0</td>
                  <td className="p-3">2.0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Lactate 29</td>
                  <td className="p-3">278</td>
                  <td className="p-3 font-sans">Slightly Hypotonic</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Lactated Ringer&apos;s (LR)</td>
                  <td className="p-3">130</td>
                  <td className="p-3">109</td>
                  <td className="p-3">4.0</td>
                  <td className="p-3">1.4</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Lactate 28</td>
                  <td className="p-3">273</td>
                  <td className="p-3 font-sans">Slightly Hypotonic</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Plasma-Lyte 148 (Physiolyte)</td>
                  <td className="p-3">140</td>
                  <td className="p-3">98</td>
                  <td className="p-3">5.0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">1.5</td>
                  <td className="p-3 font-sans">Acetate 27 / Gluconate 23</td>
                  <td className="p-3">295</td>
                  <td className="p-3 font-sans">Isotonic</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">5% Glucose (D5W / Dextrose)</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Glucose (278 mmol)</td>
                  <td className="p-3">278 (in vitro)</td>
                  <td className="p-3 font-sans">Hypotonic (in vivo)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">0.18% NaCl + 4% Dextrose</td>
                  <td className="p-3">31</td>
                  <td className="p-3">31</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Glucose (222 mmol)</td>
                  <td className="p-3">284</td>
                  <td className="p-3 font-sans">Severely Hypotonic</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">8.4% Sodium Bicarbonate</td>
                  <td className="p-3">1000</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">HCO₃⁻ 1000</td>
                  <td className="p-3">2000</td>
                  <td className="p-3 font-sans">Severely Hypertonic</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
            (Data synthesized from standard pharmacological composition indices) [18, 34, 53–55, 108].
          </p>

          <div className="space-y-3 pt-2">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Molecular Biochemical Notes on Crystalloid Solutes:
            </p>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>0.9% Sodium Chloride:</strong> 9 g/L NaCl. Although widely termed &ldquo;normal saline&rdquo;, its chloride concentration (154 mmol/L) exceeds physiological plasma chloride (95–105 mmol/L) by &gt;45%. The strong ion difference (<MathTex tex="\text{SID} = [\text{Na}^+] - [\text{Cl}^-]" />) is <strong>zero</strong>, driving metabolic acidosis.
              </li>
              <li>
                <strong>Hartmann&apos;s Solution (Compound Sodium Lactate):</strong> Formulated by Alexis Hartmann in the 1930s by adding sodium lactate to Sydney Ringer&apos;s original electrolyte solution. Sodium lactate acts as a <strong>bicarbonate precursor</strong>; each mole of sodium lactate undergoes hepatic oxidative decarboxylation via the citric acid cycle over 1 to 2 hours, consuming a hydrogen ion (<MathTex tex="\text{H}^+" />) and yielding one mole of bicarbonate (<MathTex tex="\text{HCO}_3^-" />) and glycogen [18–20, 174]. <strong>This hepatic clearance depends entirely on tissue oxygenation and is impaired in shock or cirrhosis.</strong>
              </li>
              <li>
                <strong>Plasma-Lyte 148:</strong> Formulated to match the normal human SID (~42 mmol/L) using <strong>acetate (27 mmol/L)</strong> and <strong>gluconate (23 mmol/L)</strong> as metabolizable bicarbonate precursors. Acetate is rapidly oxidized in extrahepatic tissues (skeletal muscle, myocardium) at rates 3 to 4 times faster than lactate, independent of hepatic clearance.
              </li>
            </ul>
          </div>
        </div>

        {/* 3B */}
        <div id="ivf-sec-3b" className="scroll-mt-6 space-y-5 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Colloid Solutions
          </h5>
          <p>
            Colloids consist of large, high-molecular-weight macromolecules (proteins or polysaccharides) suspended in an aqueous carrier crystalloid. They exert an oncotic pressure (colloid osmotic pressure) that retards rapid transvascular extravasation across an intact endothelial glycocalyx.
          </p>

          {/* Colloids Table */}
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm whitespace-nowrap">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Colloid Prototype</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Na⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Cl⁻ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">K⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Ca²⁺ (mmol/L)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Oncotic Solute / Concentration</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">Weight Avg MW (Da)</th>
                  <th className="p-3 font-serif font-semibold text-[#D59F0F]">In Vivo Half-Life</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15 font-mono text-xs">
                <tr>
                  <td className="p-3 font-sans font-semibold">Human Albumin (4.5% or 5% Solution)</td>
                  <td className="p-3">130–160</td>
                  <td className="p-3">130–160</td>
                  <td className="p-3">&lt;2</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Pooled Human Albumin (45–50 g/L)</td>
                  <td className="p-3">69,000</td>
                  <td className="p-3 font-sans">16–24 hours (intravasc.)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Human Albumin (20% or 25% Solution)</td>
                  <td className="p-3">100–120</td>
                  <td className="p-3">&lt;40</td>
                  <td className="p-3">&lt;10</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Pooled Human Albumin (200–250 g/L)</td>
                  <td className="p-3">69,000</td>
                  <td className="p-3 font-sans">Sustained (hyper-onco)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Gelofusine 4% (Succinylated Gel.)</td>
                  <td className="p-3">154</td>
                  <td className="p-3">120–125</td>
                  <td className="p-3">0.4</td>
                  <td className="p-3">0.4</td>
                  <td className="p-3 font-sans">Succinylated Bovine Gelatin (40 g/L)</td>
                  <td className="p-3">30,000</td>
                  <td className="p-3 font-sans">3–4 hours</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Haemaccel 3.5% (Urea-crosslinked)</td>
                  <td className="p-3">145</td>
                  <td className="p-3">145</td>
                  <td className="p-3">5.1</td>
                  <td className="p-3">6.25</td>
                  <td className="p-3 font-sans">Urea-crosslinked Gelatin (35 g/L)</td>
                  <td className="p-3">35,000</td>
                  <td className="p-3 font-sans">3–4 hours</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Hydroxyethyl Starch 6% (HES 130/0.4)</td>
                  <td className="p-3">154</td>
                  <td className="p-3">154</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Synthetic Amylopectin (60 g/L)</td>
                  <td className="p-3">130,000</td>
                  <td className="p-3 font-sans">4–6 hours (stored RES)</td>
                </tr>
                <tr>
                  <td className="p-3 font-sans font-semibold">Dextran 70 (6%) (Polysaccharide)</td>
                  <td className="p-3">154</td>
                  <td className="p-3">154</td>
                  <td className="p-3">0</td>
                  <td className="p-3">0</td>
                  <td className="p-3 font-sans">Leuconostoc mesent. Polysaccharide (60g/L)</td>
                  <td className="p-3">70,000</td>
                  <td className="p-3 font-sans">6–12 hours</td>
                </tr>
              </tbody>
            </table>
          </div>
          <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
            (Data synthesized from ICU and perioperative pharmacology curricula).
          </p>

          <div className="space-y-3 pt-2">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Molecular Biochemical Notes on Colloids:
            </p>
            <ol className="list-decimal pl-5 space-y-3">
              <li>
                <strong>Human Albumin Solution (HAS):</strong> Prepared by cold ethanol fractionation (Cohn process) of pooled donor plasma, followed by <strong>pasteurization at 60°C for 10 hours</strong> to eliminate blood-borne viruses (HIV, Hepatitis B/C). Albumin is an acidic, negatively charged 585-amino-acid globular protein (MW 69,000 Da) that accounts for ~70–80% of physiological plasma colloid oncotic pressure.
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <strong>5% HAS:</strong> Iso-oncotic with plasma (~20 mmHg); expands intravascular volume 1:1.
                  </li>
                  <li>
                    <strong>20% HAS:</strong> Hyper-oncotic (~100 mmHg); <strong>draws 3 to 3.5 times its administered volume from the interstitial space into the circulation within 15–30 minutes</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Gelatins (Succinylated vs. Urea-Crosslinked):</strong> Polypeptides derived from the thermal degradation and hydrolysis of bovine collagen.
                <ul className="list-disc pl-5 mt-1.5 space-y-1">
                  <li>
                    <strong>Succinylation (Gelofusine):</strong> Chemically links succinic acid to amino groups, conferring a net negative charge that unfolds the molecule, increases its hydration radius, and prolongs intravascular retention.
                  </li>
                  <li>
                    <strong>Urea-Crosslinking (Haemaccel):</strong> Cross-links peptide chains via urea bridges. <strong>High calcium content (6.25 mmol/L)</strong> means it <strong>must never be co-administered in the same giving set as citrated blood products, as it precipitates clotting</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Hydroxyethyl Starches (HES):</strong> Synthetic polymers of amylopectin modified by hydroxyethyl ether substitutions at the C2 and C6 positions of glucose rings to retard enzymatic cleavage by serum <MathTex tex="\alpha" />-amylase. Described by: Concentration (6%), Molecular Weight (130 kDa), and Degree of Molar Substitution (0.4).
              </li>
              <li>
                <strong>Dextrans:</strong> Branched polysaccharides synthesized from sucrose by <em>Leuconostoc mesenteroides</em>. Available as Dextran 40 (10%) and Dextran 70 (6%). They coat erythrocytes and platelets, impairing ADP-induced platelet aggregation and reducing von Willebrand factor (vWF) activity, exerting an antithrombotic effect.
              </li>
            </ol>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="ivf-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Clinical Indications
        </h4>

        <div className="space-y-2.5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Intravascular Resuscitation (Hypovolaemic / Distributive Shock)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Goal:</strong> Rapid expansion of plasma volume to restore end-organ perfusion, cardiac output, and mean arterial pressure.
            </li>
            <li>
              <strong>First-Line Fluids:</strong> <strong>Balanced isotonic crystalloids</strong> (Plasma-Lyte 148, Hartmann&apos;s solution) administered as discrete, rapid boluses (e.g., 500 mL or 10–20 mL/kg) titrated against dynamic markers of fluid responsiveness (stroke volume variation, arterial line pulse pressure variation, passive leg raise).
            </li>
            <li>
              <strong>Haemorrhagic Shock:</strong> Transfusion of packed red blood cells, fresh frozen plasma, and platelets (balanced 1:1:1 massive transfusion protocol) rather than massive crystalloids.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Maintenance Fluid Therapy
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Goal:</strong> Meet normal daily metabolic, insensible, and renal maintenance requirements in patients nil-by-mouth.
            </li>
            <li>
              <strong>Daily Adult Basal Requirements:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Water:</strong> 25 to 30 mL/kg/day.
                </li>
                <li>
                  <strong>Electrolytes:</strong> 1 mmol/kg/day each of <MathTex tex="\text{Na}^+" />, <MathTex tex="\text{K}^+" />, and <MathTex tex="\text{Cl}^-" />.
                </li>
                <li>
                  <strong>Glucose:</strong> 50 to 100 g/day (prevents starvation ketosis and limits muscle catabolism).
                </li>
              </ul>
            </li>
            <li>
              <strong>Paediatric Maintenance Rule (4-2-1 / Holliday-Segar Formula):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>First 10 kg: 4 mL/kg/hr (100 mL/kg/day).</li>
                <li>Second 10 kg: 2 mL/kg/hr (50 mL/kg/day).</li>
                <li>Each kg thereafter: 1 mL/kg/hr (20 mL/kg/day).</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Replacement of Ongoing Pathological Losses
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Gastric Drainage / Prolonged Vomiting:</strong> High <MathTex tex="\text{H}^+" /> and <MathTex tex="\text{Cl}^-" /> content; replace with <strong>0.9% NaCl + KCl</strong> to correct hypokalaemic, hypochloraemic metabolic alkalosis.
            </li>
            <li>
              <strong>Diarrhoea / Pancreatic / Biliary Fistulae:</strong> High <MathTex tex="\text{HCO}_3^-" /> and electrolyte losses; replace with <strong>balanced crystalloids</strong> (Plasma-Lyte or Hartmann&apos;s).
            </li>
            <li>
              <strong>Surgical &ldquo;Third-Space&rdquo; Fluid Shifts:</strong> Large open-cavity bowel surgery with interstitial exudation; replace with balanced crystalloids.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Specialized / Niche Clinical Indications
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Raised Intracranial Pressure (ICP) &amp; Cerebral Oedema:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Mannitol (20%):</strong> 0.25 to 1 g/kg IV; draws water from the intact brain parenchyma across the blood-brain barrier via an osmotic gradient.
                </li>
                <li>
                  <strong>Hypertonic Saline (3% or 5%):</strong> Administered centrally to reduce brain water volume without inducing severe osmotic diuresis and hypovolaemic hypotension.
                </li>
              </ul>
            </li>
            <li>
              <strong>Cirrhotic Ascites &amp; Paracentesis:</strong> <strong>20% Human Albumin Solution (HAS)</strong> administered at 8 g albumin per litre of ascites removed (&gt;5 L paracentesis) to prevent paracentesis-induced circulatory dysfunction (PICD) and hepatorenal syndrome.
            </li>
            <li>
              <strong>Toxic Methaemoglobinaemia &amp; TCA Overdose:</strong> <strong>8.4% Sodium Bicarbonate</strong> (1–2 mmol/kg) to induce alkalinization (serum pH 7.45–7.55), increasing drug protein binding and providing a high sodium load to unblock myocardial fast <MathTex tex="\text{Nav}1.5" /> channels.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="ivf-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Adverse Effects &amp; Systemic Complications
        </h4>
        <p>
          Fluid therapy carries specific, dose-dependent pharmacological toxicities that can be categorized by systemic impact and fluid class:
        </p>

        {/* 5A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. General Complications of Overtransfusion
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Hypervolaemia &amp; Pulmonary Oedema:</strong> Increased left-ventricular end-diastolic pressure and elevated capillary hydrostatic pressure (<MathTex tex="P_c" />) exceed lymphatic drainage capacity, flooding the pulmonary alveoli and interstitium.
            </li>
            <li>
              <strong>Endothelial Glycocalyx Degradation:</strong> Acute hypervolaemic fluid boluses trigger atrial stretch, stimulating <strong>Atrial Natriuretic Peptide (ANP)</strong> release. ANP enzymatically cleaves and sheds the protective endothelial glycocalyx (syndecans, heparan sulfates), leading to widespread vascular hyperpermeability and systemic tissue oedema.
            </li>
            <li>
              <strong>Dilutional Coagulopathy:</strong> Rapid infusions of large volumes of crystalloid or colloid dilute circulating coagulation factors and platelets, causing clinical coagulopathic haemorrhage.
            </li>
            <li>
              <strong>Tissue Hypoperfusion / Compartment Syndromes:</strong> Severe intestinal, visceral, and extremity interstitial oedema, predisposing to <strong>abdominal compartment syndrome</strong>.
            </li>
          </ul>
        </div>

        {/* 5B */}
        <div className="space-y-5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Fluid-Specific Adverse Profiles
          </h5>

          {/* 1. 0.9% NaCl */}
          <div className="space-y-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. 0.9% Sodium Chloride: Hyperchloraemic Metabolic Acidosis
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Biochemical Mechanism (Stewart Acid-Base Approach):</strong> 0.9% NaCl contains 154 mmol/L of both <MathTex tex="\text{Na}^+" /> and <MathTex tex="\text{Cl}^-" />, giving an effective strong ion difference (SID) of zero. Rapid, large-volume infusion increases serum chloride disproportionately relative to sodium, <strong>shrinking the plasma Strong Ion Difference (<MathTex tex="\text{SID} = [\text{Na}^+] - [\text{Cl}^-]" />)</strong>. To preserve electrical neutrality, the dissociation of water increases (<MathTex tex="\text{H}_2\text{O} \rightarrow \text{H}^+ + \text{OH}^-" />), yielding free <MathTex tex="\text{H}^+" /> ions that bind bicarbonate, precipitating <strong>normal anion-gap hyperchloraemic metabolic acidosis</strong>.
              </li>
              <li>
                <strong>Renal Hemodynamic Sequelae:</strong> Excessive chloride load reaching the macula densa triggers <strong>tubuloglomerular feedback (TGF)</strong>, inducing profound <strong>renal afferent arteriolar vasoconstriction</strong>, reduced renal cortical blood flow, and reduced glomerular filtration rate (GFR).
              </li>
            </ul>
          </div>

          {/* 2. Balanced Solutions */}
          <div className="space-y-2 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Balanced Solutions (Hartmann&apos;s &amp; Lactated Ringer&apos;s)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>In Vivo Hypotonicity &amp; Cerebral Oedema:</strong> Although Hartmann&apos;s solution has an in vitro calculated osmolarity of 278 mOsm/L, its in vivo effective osmolality (tonicity) is only <strong>~256 mOsm/kg</strong>. In patients with <strong>traumatic brain injury or intracranial masses</strong>, infusing hypotonic balanced solutions lowers plasma osmolality, driving water across the intact blood-brain barrier via osmosis into brain cells, precipitating <strong>cerebral oedema and intracranial hypertension</strong>.
              </li>
              <li>
                <strong>Metabolic Alkalosis:</strong> High-volume infusions supply excess sodium lactate, which is converted in the liver to bicarbonate, precipitating iatrogenic metabolic alkalosis.
              </li>
              <li>
                <strong>Lactate Accumulation in Hypoperfusion:</strong> In severe septic shock, hepatic ischaemia, or hypothermia, cellular oxidative metabolism is inhibited, preventing hepatic conversion of lactate into bicarbonate, causing endogenous hyperlactataemia and confounding clinical resuscitation monitoring.
              </li>
            </ul>
          </div>

          {/* 3. Hypotonic Dextrose */}
          <div className="space-y-2 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Hypotonic Dextrose / Glucose Solutions (5% Dextrose &amp; 0.18% Saline/4% Dextrose)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Severe Hyponatraemia &amp; Water Intoxication:</strong> Once infused, dextrose is taken up into cells and oxidized by hexokinase within minutes. The solution behaves physiologically as <strong>pure free water</strong>, distributing throughout Total Body Water (two-thirds intracellular, one-third extracellular).
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Hazard:</strong> Injudicious administration (especially in children and post-operative patients with high stress-induced ADH secretion) triggers acute dilutional <strong>hypoosmolar hyponatraemia, cerebral oedema, seizures, and death</strong>. 0.18% saline + 4% dextrose is <strong>strictly contraindicated in paediatric maintenance</strong>.
                  </li>
                  <li>
                    <strong>Osmotic Demyelination Risk:</strong> Rapid, over-aggressive correction of chronic hyponatraemia triggers <strong>Central Pontine Myelinolysis (Osmotic Demyelination Syndrome)</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 4. Semisynthetic Colloids */}
          <div className="space-y-2 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              4. Semisynthetic Colloids
            </h6>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Gelatins:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Highest Anaphylaxis / Hypersensitivity Risk:</strong> Anaphylactoid/anaphylactic reactions occur in approximately <strong>1 in 10,000 administrations</strong> (6.2 per 100,000, comparable to rocuronium) via direct mast cell and basophil degranulation.
                  </li>
                  <li>
                    <strong>Incompatibility with Blood:</strong> Haemaccel&apos;s high ionized calcium concentration (6.25 mmol/L) triggers clotting if infused through lines containing citrated blood.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Hydroxyethyl Starches (HES):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Acute Kidney Injury (AKI) &amp; Renal Replacement Therapy:</strong> Suspended across the European Union and restricted globally due to landmark trials (6S, CHEST) demonstrating <strong>increased mortality and need for renal replacement therapy</strong> in critically ill and septic patients. HES molecules accumulate within renal tubular cells, producing <strong>osmotic nephrosis</strong>.
                  </li>
                  <li>
                    <strong>Coagulopathy:</strong> Impairs haemostasis by reducing circulating Factor VIII and von Willebrand factor (vWF) complexes, coating platelet surfaces, and weakening fibrin clot structure.
                  </li>
                  <li>
                    <strong>Tissue Accumulation:</strong> Reticuloendothelial uptake into skin and liver causes intractable <strong>pruritus</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: MASTER EXAM PITFALLS */}
      <section id="ivf-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Osmolarity, Osmolality, and In Vivo Tonicity
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Examination Trap:</strong> Stating that 0.9% NaCl is &ldquo;hypertonic&rdquo; or that Hartmann&apos;s solution is strictly &ldquo;isotonic&rdquo;.
            </li>
            <li>
              <strong>The Exact Distinction:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>0.9% NaCl:</strong> In vitro osmolarity is <strong>308 mOsm/L</strong>, but due to incomplete ionic dissociation (osmotic coefficient ~0.93), its in vivo effective osmolality is <strong>286 mOsm/kg</strong> (identical to plasma 275–295 mOsm/kg); hence, it is <strong>isotonic in vivo</strong>.
                </li>
                <li>
                  <strong>Hartmann&apos;s / Lactated Ringer&apos;s:</strong> Formally quoted as 278 mOsm/L, but its effective in vivo osmolality is <strong>~256 mOsm/kg</strong>, making it <strong>hypotonic in vivo</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Administering Balanced Crystalloids in Traumatic Brain Injury
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Lethal Mistake:</strong> Recommending Hartmann&apos;s solution or Lactated Ringer&apos;s for acute fluid resuscitation in a patient with severe traumatic brain injury.
            </li>
            <li>
              <strong>The Physiological Truth:</strong> Because Hartmann&apos;s is <strong>hypotonic in vivo (256 mOsm/kg)</strong>, infusing large volumes lowers serum osmolality, establishing a water gradient that drives fluid into the brain parenchyma, worsening <strong>cerebral oedema and elevating intracranial pressure (ICP)</strong>. <strong>0.9% NaCl (isotonic) or hypertonic saline (3%)</strong> are the crystalloids of choice in neurotrauma.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Blood Products and Calcium-Containing Fluids
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Suggesting Hartmann&apos;s solution or Haemaccel as a flush or dilution vehicle for packed red blood cells.
            </li>
            <li>
              <strong>The Biochemical Fact:</strong> Hartmann&apos;s contains <strong>2.0 mmol/L <MathTex tex="\text{Ca}^{2+}" /></strong> and Haemaccel contains <strong>6.25 mmol/L <MathTex tex="\text{Ca}^{2+}" /></strong>. Transfused blood is preserved with <strong>citrate</strong>, which prevents coagulation by chelating ionized calcium. Co-administering calcium-containing solutions overwhelms the citrate buffer, <strong>activating the clotting cascade and forming microthrombi inside the infusion line</strong>. <strong>Only 0.9% NaCl</strong> is licensed for concurrent blood administration.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misunderstanding the Metabolism of Hartmann&apos;s Lactate
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often believe that the lactate in Hartmann&apos;s causes lactic acidosis, or conversely, that it can be used to treat metabolic acidosis in severe hepatic failure.
            </li>
            <li>
              <strong>The Marking Key:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  The lactate in Hartmann&apos;s is sodium lactate, not lactic acid; it does <strong>not</strong> cause an anion-gap metabolic acidosis.
                </li>
                <li>
                  Sodium lactate is <strong>converted to bicarbonate in the liver via oxidative metabolism over 1 to 2 hours</strong> (1 L of Hartmann&apos;s yields ~29 mmol <MathTex tex="\text{HCO}_3^-" />) [18–20, 174].
                </li>
                <li>
                  In severe hypoxia, circulatory shock, or end-stage liver failure, hepatic lactate clearance is impaired, causing exogenous lactate to accumulate and confounding blood gas interpretation.
                </li>
              </ol>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7: PAST YEARS QUESTIONS */}
      <IntravenousFluidsPyqSection />
    </div>
  );
}
