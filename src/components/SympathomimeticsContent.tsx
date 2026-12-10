import React from 'react';
import { MathTex } from './MathTex';
import { SympathomimeticDrugsSection } from './SympathomimeticDrugsSection';
import { SympathomimeticsPyqSection } from './SympathomimeticsPyqSection';

export function SympathomimeticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 11
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Sympathomimetic Agents
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="sym-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Sympathomimetic Agents
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Sympathomimetic agents
          </strong>{' '}
          are pharmacological compounds that stimulate and activate adrenergic receptors (<MathTex tex="\alpha_1, \alpha_2, \beta_1, \beta_2, \beta_3" />) or dopamine receptors (<MathTex tex="D_1, D_2" />), either by:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>Directly binding to and activating these transmembrane receptors as agonists.</li>
          <li>
            Indirectly augmenting the synaptic concentration of endogenous catecholamines (predominantly noradrenaline) by promoting their presynaptic exocytosis/displacement or inhibiting their reuptake/enzymatic degradation.
          </li>
          <li>A combination of both mechanisms (mixed-acting).</li>
        </ol>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/45 bg-[#D59F0F]/[0.08] text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">Examiner&apos;s Warning:</strong> In the Primary Specialty Examinations (e.g., April 2016 and April 2021 reports), examiners awarded zero marks for tautological or linguistic definitions like &ldquo;drugs that mimic, act like, or exert the action of the sympathetic nervous system&rdquo;. A passing mark strictly requires stating direct and/or indirect stimulation of adrenergic (<MathTex tex="\alpha" /> and/or <MathTex tex="\beta" />) and dopaminergic receptors. Furthermore, phosphodiesterase inhibitors (e.g., milrinone) and <MathTex tex="\alpha_2" />-agonists/antagonists are not classified as sympathomimetics.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="sym-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Pathway for Biosynthesis of Endogenous Catecholamines
        </h4>
        <p>
          Endogenous catecholamine synthesis takes place within postganglionic sympathetic varicosities and adrenal medullary chromaffin cells, proceeding through five sequential enzymatic steps:
        </p>

        {/* Catecholamine Biosynthesis Diagram */}
        <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
          <img
            loading="lazy"
            decoding="async"
            src={`${import.meta.env.BASE_URL}assets/aistudio/image_6d299ccc.png`}
            alt="Chemical structures and enzymatic biosynthesis pathway of endogenous catecholamines from L-tyrosine via L-3,4-dihydroxyphenylalanine (L-DOPA), dopamine, and noradrenaline to adrenaline"
            className="w-full max-w-md h-auto object-contain"
          />
          <figcaption className="mt-3 text-xs text-[#5C5852] text-center">
            Biosynthesis of endogenous catecholamines: L-tyrosine → L-DOPA → Dopamine → Noradrenaline → Adrenaline.
          </figcaption>
        </figure>

        <ol className="list-decimal pl-5 space-y-3">
          <li>
            <strong>
              L-Tyrosine <MathTex tex="\rightarrow" /> L-DOPA:
            </strong>{' '}
            Catalysed by tyrosine hydroxylase in the axoplasm. This is the rate-limiting step governed by end-product feedback inhibition. (Competitively inhibited by metirosine in phaeochromocytoma management).
          </li>
          <li>
            <strong>
              L-DOPA <MathTex tex="\rightarrow" /> Dopamine:
            </strong>{' '}
            Rapidly decarboxylated in the cytoplasm by DOPA decarboxylase. (Inhibited peripherally by carbidopa and benserazide in Parkinson&apos;s disease).
          </li>
          <li>
            <strong>
              Dopamine <MathTex tex="\rightarrow" /> Noradrenaline:
            </strong>{' '}
            Dopamine is actively transported via VMAT-2 into neurosecretory storage granules where it is hydroxylated on its <MathTex tex="\beta" />-carbon by dopamine <MathTex tex="\beta" />-hydroxylase.
          </li>
          <li>
            <strong>
              Noradrenaline <MathTex tex="\rightarrow" /> Adrenaline:
            </strong>{' '}
            In adrenal chromaffin cells, noradrenaline diffuses into the cytoplasm to undergo <MathTex tex="N" />-methylation by phenylethanolamine <MathTex tex="N" />-methyltransferase (PNMT). Cortisol from the adjacent adrenal cortex reaches chromaffin cells via portal flow, dramatically upregulating PNMT synthesis. Adrenaline is re-sequestered into granules for exocytosis.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="sym-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Structure-Activity Relationships (SAR)
        </h4>
        <p>
          The core pharmacophore of all sympathomimetics is <MathTex tex="\beta" />-phenylethylamine, consisting of a planar benzene ring attached to an ethylamine side-chain (<MathTex tex="\beta" />-carbon <MathTex tex="\rightarrow" /> <MathTex tex="\alpha" />-carbon <MathTex tex="\rightarrow" /> terminal nitrogen):
        </p>

        {/* SAR Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 350"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Beta-phenylethylamine structure-activity relationship map showing C3/C4 ring hydroxyls and terminal amine R1 substitutions"
          >
            <defs>
              <marker id="sym-sar-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            {/* Title Banner */}
            <rect x="0" y="0" width="820" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              &beta;-PHENYLETHYLAMINE CORE &amp; STRUCTURE&ndash;ACTIVITY RELATIONSHIP (SAR) MAP
            </text>

            {/* Chemical Backbone Schematic */}
            <rect x="65" y="48" width="690" height="96" rx="10" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="1.5" />
            {/* Benzene hexagon */}
            <polygon points="155,70 185,87 185,121 155,138 125,121 125,87" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2.2" />
            <circle cx="155" cy="104" r="16" fill="none" stroke="#1D4ED8" strokeWidth="1.4" strokeDasharray="4,2" />
            <text x="155" y="108" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Ring</text>
            {/* C3 & C4 -OH tags */}
            <line x1="125" y1="87" x2="100" y2="75" stroke="#059669" strokeWidth="2" />
            <text x="95" y="75" textAnchor="end" fill="#065F46" fontSize="11.5" fontWeight="700">C3: &ndash;OH</text>
            <line x1="125" y1="121" x2="100" y2="132" stroke="#059669" strokeWidth="2" />
            <text x="95" y="136" textAnchor="end" fill="#065F46" fontSize="11.5" fontWeight="700">C4: &ndash;OH</text>

            {/* Ethylamine Chain */}
            <line x1="185" y1="104" x2="275" y2="104" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="290" cy="104" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="290" y="108" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">CH&#x2082;</text>
            <text x="290" y="74" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">&beta;-Carbon</text>
            <text x="290" y="134" textAnchor="middle" fill="#64748B" fontSize="10">(&beta;-OH &rarr; chirality)</text>

            <line x1="308" y1="104" x2="420" y2="104" stroke="#1E293B" strokeWidth="2.2" />
            <circle cx="435" cy="104" r="18" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.8" />
            <text x="435" y="108" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">CH&#x2082;</text>
            <text x="435" y="74" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="700">&alpha;-Carbon</text>
            <text x="435" y="134" textAnchor="middle" fill="#64748B" fontSize="10">(&alpha;-CH&#x2083; &rarr; MAO resist.)</text>

            <line x1="453" y1="104" x2="555" y2="104" stroke="#1E293B" strokeWidth="2.2" />
            <rect x="555" y="84" width="128" height="40" rx="8" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="2" />
            <text x="619" y="109" textAnchor="middle" fill="#5B21B6" fontSize="13" fontWeight="700">NH &ndash; R&#x2081;</text>
            <text x="619" y="74" textAnchor="middle" fill="#6D28D9" fontSize="11" fontWeight="700">Terminal Amine (R&#x2081;)</text>

            {/* Left Branch: C3, C4 Hydroxyls */}
            <rect x="85" y="156" width="275" height="28" rx="6" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="1.5" />
            <text x="222" y="174" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">C3, C4 Ring Hydroxyls</text>
            <path d="M150,184 V198 H95 V210" fill="none" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#sym-sar-arr)" />
            <path d="M295,184 V198 H305 V210" fill="none" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#sym-sar-arr)" />

            <rect x="10" y="214" width="185" height="124" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <text x="102" y="234" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">Both &ndash;OH Present</text>
            <text x="102" y="250" textAnchor="middle" fill="#047857" fontSize="11" fontWeight="600">(Catecholamine)</text>
            <text x="22" y="272" fill="#1E293B" fontSize="11">&bull; High &alpha; &amp; &beta; potency</text>
            <text x="22" y="292" fill="#1E293B" fontSize="11">&bull; Susceptible to COMT</text>
            <text x="22" y="312" fill="#1E293B" fontSize="11">&bull; Poor BBB penetrance</text>

            <rect x="208" y="214" width="190" height="124" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <text x="303" y="234" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">Missing &ndash;OH</text>
            <text x="303" y="250" textAnchor="middle" fill="#B45309" fontSize="11" fontWeight="600">(Non-Catecholamine)</text>
            <text x="220" y="272" fill="#1E293B" fontSize="11">&bull; Longer half-life (t&frac12;)</text>
            <text x="220" y="292" fill="#1E293B" fontSize="11">&bull; Resistant to COMT</text>
            <text x="220" y="312" fill="#1E293B" fontSize="11">&bull; High lipophilicity (CNS)</text>

            {/* Right Branch: Terminal Amine R1 */}
            <rect x="460" y="156" width="275" height="28" rx="6" fill="#EDE9FE" stroke="#7C3AED" strokeWidth="1.5" />
            <text x="597" y="174" textAnchor="middle" fill="#5B21B6" fontSize="12" fontWeight="700">Terminal Amine Bulk (R&#x2081;)</text>
            <path d="M525,184 V198 H515 V210" fill="none" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#sym-sar-arr)" />
            <path d="M670,184 V198 H715 V210" fill="none" stroke="#1E3A8A" strokeWidth="1.6" markerEnd="url(#sym-sar-arr)" />

            <rect x="422" y="214" width="185" height="124" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <text x="514" y="234" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Small / No Substituent</text>
            <text x="514" y="250" textAnchor="middle" fill="#1D4ED8" fontSize="11" fontWeight="600">(e.g., &ndash;H, &ndash;CH&#x2083;)</text>
            <text x="434" y="274" fill="#1E293B" fontSize="11">&bull; High &alpha;-selectivity</text>
            <text x="434" y="294" fill="#1E293B" fontSize="11">&bull; e.g., Noradrenaline (&ndash;H)</text>
            <text x="434" y="314" fill="#1E293B" fontSize="11">&bull; Adrenaline (&ndash;CH&#x2083;: &alpha; + &beta;)</text>

            <rect x="620" y="214" width="190" height="124" rx="8" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.6" />
            <text x="715" y="234" textAnchor="middle" fill="#0369A1" fontSize="12" fontWeight="700">Bulky Alkyl Group</text>
            <text x="715" y="250" textAnchor="middle" fill="#0284C7" fontSize="11" fontWeight="600">(e.g., Isopropyl)</text>
            <text x="632" y="274" fill="#1E293B" fontSize="11">&bull; High &beta;-selectivity</text>
            <text x="632" y="294" fill="#1E293B" fontSize="11">&bull; Minimal/zero &alpha; affinity</text>
            <text x="632" y="314" fill="#1E293B" fontSize="11">&bull; e.g., Isoprenaline, Salbutamol</text>
          </svg>
        </div>

        {/* 3A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Substitutions on the Benzene Ring (Positions C3, C4, C5)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>The Catechol Moiety (3,4-dihydroxybenzene):</strong> The presence of adjacent hydroxyl (<MathTex tex="-\text{OH}" />) groups at both the 3- and 4-positions confers maximal intrinsic activity at both <MathTex tex="\alpha" />- and <MathTex tex="\beta" />-adrenoceptors.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Loss of Ring Hydroxyls (Non-Catecholamines):</strong> Losing one hydroxyl group (e.g., phenylephrine, metaraminol) decreases receptor potency ~10-fold and abolishes susceptibility to Catechol-<MathTex tex="O" />-Methyltransferase (COMT), significantly prolonging the duration of action.
                </li>
                <li>
                  Losing both hydroxyl groups (e.g., ephedrine, amphetamine) decreases potency ~100-fold, renders the drug completely resistant to COMT, increases lipid solubility, and allows extensive blood-brain barrier penetration.
                </li>
              </ul>
            </li>
            <li>
              <strong>Relocation of Hydroxyls (3,5-dihydroxybenzene / Resorcinol):</strong> Shifting ring hydroxyls to C3 and C5 (e.g., terbutaline, metaproterenol) or substituting with a saligenin hydroxymethyl group at C3 (e.g., salbutamol) confers potent <MathTex tex="\beta_2" />-selectivity and complete resistance to COMT.
            </li>
          </ul>
        </div>

        {/* 3B */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Substitutions on the Terminal Amine Nitrogen (<MathTex tex="R_1" />)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Size Governs <MathTex tex="\beta" />-Selectivity:</strong> Increasing the steric bulk of the alkyl substituent on the terminal amine progressively enhances <MathTex tex="\beta" />-receptor affinity and decreases <MathTex tex="\alpha" />-affinity:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Noradrenaline (<MathTex tex="-\text{NH}_2" />):</strong> No alkyl substituent <MathTex tex="\rightarrow" /> potent <MathTex tex="\alpha_1, \alpha_2, \beta_1" />; negligible <MathTex tex="\beta_2" />.
                </li>
                <li>
                  <strong>Adrenaline (<MathTex tex="-\text{NH}-\text{CH}_3" />):</strong> Single methyl group <MathTex tex="\rightarrow" /> balanced <MathTex tex="\alpha_1, \alpha_2, \beta_1, \beta_2" />.
                </li>
                <li>
                  <strong>Isoprenaline (<MathTex tex="-\text{NH}-\text{CH}(\text{CH}_3)_2" />):</strong> Bulky isopropyl substituent <MathTex tex="\rightarrow" /> pure <MathTex tex="\beta_1, \beta_2" /> activity; zero <MathTex tex="\alpha" /> affinity.
                </li>
                <li>
                  <strong>Salmeterol:</strong> Massive lipophilic non-polar side chain anchors the molecule to the <MathTex tex="\beta_2" />-receptor exosite, providing an extended duration of action (&gt;12 hours).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 3C */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Substitutions on the <MathTex tex="\alpha" />-Carbon
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>MAO Resistance &amp; Indirect Activity:</strong> Addition of an alkyl (methyl, <MathTex tex="-\text{CH}_3" />) group to the <MathTex tex="\alpha" />-carbon (e.g., ephedrine, metaraminol, amphetamine) sterically hinders the mitochondrial enzyme Monoamine Oxidase (MAO).
            </li>
            <li>
              This confers oral bioavailability, extends plasma half-life, and enhances the drug&apos;s capacity to displace vesicular noradrenaline, conferring indirect sympathomimetic activity.
            </li>
          </ul>
        </div>

        {/* 3D */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Substitutions on the <MathTex tex="\beta" />-Carbon
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Hydroxyl Addition:</strong> Introducing an <MathTex tex="-\text{OH}" /> group on the <MathTex tex="\beta" />-carbon decreases lipid solubility (preventing CNS penetration) and maximizes direct agonist efficacy at both <MathTex tex="\alpha" /> and <MathTex tex="\beta" /> receptors (e.g., dopamine lacks a <MathTex tex="\beta\text{-OH}" /> and is less potent than noradrenaline at adrenoceptors).
            </li>
            <li>
              <strong>Stereoisomerism (Chirality):</strong> Hydroxylation of the <MathTex tex="\beta" />-carbon creates a chiral centre. The <MathTex tex="R(-)" />-levo-enantiomer possesses up to 12- to 18-fold greater adrenoceptor affinity than the <MathTex tex="S(+)" />-dextro-enantiomer.
            </li>
          </ul>
        </div>

        {/* SAR Hydroxyl Profile Box */}
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
          <p className="font-semibold text-[#D59F0F]">
            SAR Hydroxyl Profile: &ldquo;Catechol = Two, Phenol = One, Ephedrine = None&rdquo;
          </p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>Two ring -OH (3,4-OH):</strong> Highly potent, COMT-metabolised, brief action (Adrenaline, Noradrenaline, Dopamine).
            </li>
            <li>
              <strong>One ring -OH (3-OH):</strong> Moderate potency, COMT-resistant, longer action (Phenylephrine, Metaraminol).
            </li>
            <li>
              <strong>Zero ring -OH:</strong> Lower potency, COMT-resistant, crosses BBB, long half-life (Ephedrine, Amphetamine).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="sym-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Systematic Classification of Sympathomimetics
        </h4>
        <p>
          Examiner reports emphasize classifying sympathomimetics across multiple complementary dimensions:
        </p>

        {/* Taxonomy Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 265"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Taxonomy of sympathomimetics by origin and structure, mechanism of action, receptor profile, and clinical uses"
          >
            <defs>
              <marker id="sym-tax-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="220" y="6" width="380" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              TAXONOMY OF SYMPATHOMIMETICS
            </text>

            <line x1="410" y1="42" x2="410" y2="62" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="62" x2="712" y2="62" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="62" x2="108" y2="80" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-tax-arr)" />
            <line x1="309" y1="62" x2="309" y2="80" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-tax-arr)" />
            <line x1="511" y1="62" x2="511" y2="80" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-tax-arr)" />
            <line x1="712" y1="62" x2="712" y2="80" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-tax-arr)" />

            {/* Column 1 */}
            <rect x="14" y="84" width="188" height="168" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="14" y="84" width="188" height="34" rx="10" fill="#1D4ED8" />
            <text x="108" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">1. Origin &amp; Structure</text>
            <text x="26" y="140" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Natural Catecholamine</text>
            <text x="26" y="168" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Synthetic Catecholamine</text>
            <text x="26" y="196" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Synthetic Non-</text>
            <text x="36" y="212" fill="#1E293B" fontSize="11.5" fontWeight="600">Catecholamine</text>

            {/* Column 2 */}
            <rect x="215" y="84" width="188" height="168" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="215" y="84" width="188" height="34" rx="10" fill="#059669" />
            <text x="309" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">2. Mechanism of Action</text>
            <text x="227" y="142" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Direct-Acting</text>
            <text x="227" y="172" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Indirect-Acting</text>
            <text x="227" y="202" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Mixed-Acting</text>

            {/* Column 3 */}
            <rect x="417" y="84" width="188" height="168" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <rect x="417" y="84" width="188" height="34" rx="10" fill="#D97706" />
            <text x="511" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">3. Receptor Profile</text>
            <text x="429" y="140" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Pure &alpha;-Agonists</text>
            <text x="429" y="168" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Pure &beta;-Agonists</text>
            <text x="429" y="196" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Mixed &alpha;/&beta;-Agonists</text>
            <text x="429" y="224" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Dopaminergic (D&#x2081;/D&#x2082;)</text>

            {/* Column 4 */}
            <rect x="618" y="84" width="188" height="168" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
            <rect x="618" y="84" width="188" height="34" rx="10" fill="#7C3AED" />
            <text x="712" y="106" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">4. Clinical Uses</text>
            <text x="630" y="140" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Vasopressors</text>
            <text x="630" y="168" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Inotropes / Inodilators</text>
            <text x="630" y="196" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Bronchodilators</text>
            <text x="630" y="224" fill="#1E293B" fontSize="11.5" fontWeight="600">&bull; Tocolytics</text>
          </svg>
        </div>

        {/* 4A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Classification by Origin and Chemical Structure
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Naturally Occurring Catecholamines:</strong> Contain a 3,4-dihydroxybenzene core; endogenous hormones/transmitters.
              <ul className="list-disc pl-5 mt-1">
                <li>Examples: Adrenaline, Noradrenaline, Dopamine.</li>
              </ul>
            </li>
            <li>
              <strong>Synthetic Catecholamines:</strong> Retain the 3,4-dihydroxybenzene core but synthesized chemically.
              <ul className="list-disc pl-5 mt-1">
                <li>Examples: Isoprenaline, Dobutamine, Dopexamine.</li>
              </ul>
            </li>
            <li>
              <strong>Synthetic Non-Catecholamines:</strong> Lack one or both ring hydroxyls.
              <ul className="list-disc pl-5 mt-1">
                <li>Examples: Ephedrine, Metaraminol, Phenylephrine, Salbutamol, Clonidine.</li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 4B */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Classification by Mechanism of Action (The Examiner Gold Standard)
          </h5>
          <p>
            The April 2021 and April 2025 examiner reports identified this as the single most critical classification framework:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 820 320"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Mechanism of action classification comparing direct-acting, indirect-acting, and mixed-acting sympathomimetics"
            >
              <rect x="0" y="0" width="820" height="36" rx="8" fill="#1E3A8A" />
              <text x="410" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                MECHANISM OF ACTION CLASSIFICATION
              </text>

              {/* Column Headers */}
              <rect x="10" y="46" width="165" height="30" rx="6" fill="#DBEAFE" />
              <text x="92" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Class</text>

              <rect x="183" y="46" width="380" height="30" rx="6" fill="#DBEAFE" />
              <text x="373" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Pharmacological Definition &amp; Site of Action</text>

              <rect x="571" y="46" width="239" height="30" rx="6" fill="#DBEAFE" />
              <text x="690" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Representative Drugs</text>

              {/* Row 1: Direct-Acting */}
              <rect x="10" y="84" width="800" height="72" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <rect x="18" y="96" width="150" height="48" rx="6" fill="#1D4ED8" />
              <text x="93" y="124" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Direct-Acting</text>
              <text x="192" y="114" fill="#1E293B" fontSize="12">Directly binds to &amp; activates postsynaptic</text>
              <text x="192" y="134" fill="#1E293B" fontSize="12">&alpha;/&beta;-adrenoceptors or dopamine receptors</text>
              <line x1="564" y1="92" x2="564" y2="148" stroke="#93C5FD" strokeWidth="1.2" />
              <text x="578" y="108" fill="#1E3A8A" fontSize="11.5" fontWeight="600">Adrenaline, Noradrenaline,</text>
              <text x="578" y="126" fill="#1E3A8A" fontSize="11.5" fontWeight="600">Phenylephrine, Dobutamine,</text>
              <text x="578" y="144" fill="#1E3A8A" fontSize="11.5" fontWeight="600">Salbutamol, Isoprenaline</text>

              {/* Row 2: Indirect-Acting */}
              <rect x="10" y="164" width="800" height="72" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.5" />
              <rect x="18" y="176" width="150" height="48" rx="6" fill="#D97706" />
              <text x="93" y="204" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Indirect-Acting</text>
              <text x="192" y="190" fill="#1E293B" fontSize="12">Does not bind receptors directly; acts</text>
              <text x="192" y="208" fill="#1E293B" fontSize="12">presynaptically to displace vesicular NA</text>
              <text x="192" y="226" fill="#1E293B" fontSize="12">or inhibit uptake-1 (NET)</text>
              <line x1="564" y1="172" x2="564" y2="228" stroke="#FCD34D" strokeWidth="1.2" />
              <text x="578" y="195" fill="#92400E" fontSize="11.5" fontWeight="600">Amphetamine, Tyramine,</text>
              <text x="578" y="215" fill="#92400E" fontSize="11.5" fontWeight="600">Cocaine (NET blocker)</text>

              {/* Row 3: Mixed-Acting */}
              <rect x="10" y="244" width="800" height="68" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <rect x="18" y="254" width="150" height="48" rx="6" fill="#059669" />
              <text x="93" y="282" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">Mixed-Acting</text>
              <text x="192" y="272" fill="#1E293B" fontSize="12">Exerts simultaneous direct receptor agonism</text>
              <text x="192" y="292" fill="#1E293B" fontSize="12">AND indirect displacement of presynaptic NA</text>
              <line x1="564" y1="252" x2="564" y2="304" stroke="#6EE7B7" strokeWidth="1.2" />
              <text x="578" y="282" fill="#065F46" fontSize="12" fontWeight="700">Ephedrine, Metaraminol</text>
            </svg>
          </div>
        </div>

        {/* 4C */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Classification by Receptor Selectivity
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Selective <MathTex tex="\alpha_1" />-Agonists:</strong> Phenylephrine, Methoxamine.
            </li>
            <li>
              <strong>Selective <MathTex tex="\alpha_2" />-Agonists:</strong> Clonidine, Dexmedetomidine.
            </li>
            <li>
              <strong>Non-Selective <MathTex tex="\beta_1 / \beta_2" />-Agonists:</strong> Isoprenaline.
            </li>
            <li>
              <strong>Selective <MathTex tex="\beta_1" />-Agonists:</strong> Dobutamine (predominantly <MathTex tex="\beta_1 > \beta_2 > \alpha_1" />).
            </li>
            <li>
              <strong>Selective <MathTex tex="\beta_2" />-Agonists:</strong> Salbutamol, Terbutaline, Salmeterol.
            </li>
            <li>
              <strong>Mixed <MathTex tex="\alpha" /> and <MathTex tex="\beta" />-Agonists:</strong> Adrenaline (<MathTex tex="\beta > \alpha" /> at low doses; <MathTex tex="\alpha > \beta" /> at high doses), Noradrenaline (<MathTex tex="\alpha_1, \alpha_2, \beta_1 \gg \beta_2" />), Ephedrine.
            </li>
            <li>
              <strong>Dopaminergic Agonists:</strong> Dopamine (dose-dependent: <MathTex tex="D_1/D_2 \rightarrow \beta_1 \rightarrow \alpha_1" />), Dopexamine (<MathTex tex="D_1, D_2, \beta_2" />).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="sym-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Cellular Mechanisms of Action (GPCR Signaling Cascades)
        </h4>
        <p>
          All adrenergic and dopaminergic receptors are heptahelical (7-transmembrane domain) G-protein coupled receptors (GPCRs). Signal transduction occurs via three principal G-protein families:
        </p>

        {/* GPCR Signaling Pathways Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 370"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="GPCR signaling pathways for adrenergic and dopaminergic receptors: Gq, Gs, and Gi cascades"
          >
            <defs>
              <marker id="sym-gpcr-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#334155" />
              </marker>
            </defs>

            <rect x="200" y="6" width="420" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ADULT ADRENERGIC &amp; DOPAMINERGIC GPCR PATHWAYS
            </text>

            <line x1="410" y1="42" x2="410" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="140" y1="58" x2="680" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="140" y1="58" x2="140" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-gpcr-arr)" />
            <line x1="410" y1="58" x2="410" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-gpcr-arr)" />
            <line x1="680" y1="58" x2="680" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-gpcr-arr)" />

            {/* Gq Pathway */}
            <rect x="16" y="78" width="248" height="282" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.8" />
            <rect x="16" y="78" width="248" height="44" rx="10" fill="#D97706" />
            <text x="140" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">G&#x71; PATHWAY</text>
            <text x="140" y="114" textAnchor="middle" fill="#FEF3C7" fontSize="11" fontWeight="600">&alpha;&#x2081;-Adrenoceptor</text>

            <rect x="30" y="134" width="220" height="34" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="140" y="155" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Activates Phospholipase C (PLC)</text>
            <line x1="140" y1="168" x2="140" y2="184" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="30" y="186" width="220" height="36" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="140" y="208" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Hydrolyses PIP&#x2082; &rarr; IP&#x2083; + DAG</text>
            <line x1="140" y1="222" x2="140" y2="238" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="30" y="240" width="220" height="52" rx="6" fill="#FFFFFF" stroke="#F59E0B" strokeWidth="1.2" />
            <text x="140" y="260" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">IP&#x2083; releases Ca&sup2;&plus; from SR</text>
            <text x="140" y="279" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">DAG activates Protein Kinase C</text>
            <line x1="140" y1="292" x2="140" y2="308" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="30" y="310" width="220" height="38" rx="6" fill="#FEF3C7" stroke="#B45309" strokeWidth="1.4" />
            <text x="140" y="333" textAnchor="middle" fill="#92400E" fontSize="11.5" fontWeight="700">Smooth Muscle Contraction</text>

            {/* Gs Pathway */}
            <rect x="286" y="78" width="248" height="282" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
            <rect x="286" y="78" width="248" height="44" rx="10" fill="#059669" />
            <text x="410" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">G&#x209B; PATHWAY</text>
            <text x="410" y="114" textAnchor="middle" fill="#D1FAE5" fontSize="11" fontWeight="600">&beta;&#x2081;, &beta;&#x2082;, &beta;&#x2083;, D&#x2081; Receptors</text>

            <rect x="300" y="134" width="220" height="34" rx="6" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.2" />
            <text x="410" y="155" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Activates Adenylyl Cyclase (AC)</text>
            <line x1="410" y1="168" x2="410" y2="184" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="300" y="186" width="220" height="36" rx="6" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.2" />
            <text x="410" y="208" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Accelerates ATP &rarr; cAMP</text>
            <line x1="410" y1="222" x2="410" y2="238" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="300" y="240" width="220" height="52" rx="6" fill="#FFFFFF" stroke="#10B981" strokeWidth="1.2" />
            <text x="410" y="260" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Activates Protein Kinase A (PKA)</text>
            <text x="410" y="279" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">PKA phosphorylates target proteins</text>
            <line x1="410" y1="292" x2="410" y2="308" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="300" y="310" width="220" height="38" rx="6" fill="#D1FAE5" stroke="#047857" strokeWidth="1.4" />
            <text x="410" y="333" textAnchor="middle" fill="#065F46" fontSize="11.5" fontWeight="700">Myocyte Inotropy / Relaxation</text>

            {/* Gi Pathway */}
            <rect x="556" y="78" width="248" height="282" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
            <rect x="556" y="78" width="248" height="44" rx="10" fill="#1D4ED8" />
            <text x="680" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">G&#x1D62; PATHWAY</text>
            <text x="680" y="114" textAnchor="middle" fill="#DBEAFE" fontSize="11" fontWeight="600">&alpha;&#x2082;, D&#x2082; Receptors</text>

            <rect x="570" y="134" width="220" height="34" rx="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="680" y="155" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Inhibits Adenylyl Cyclase (AC)</text>
            <line x1="680" y1="168" x2="680" y2="184" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="570" y="186" width="220" height="36" rx="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="680" y="208" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">&darr; Intracellular cAMP &amp; PKA</text>
            <line x1="680" y1="222" x2="680" y2="238" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="570" y="240" width="220" height="52" rx="6" fill="#FFFFFF" stroke="#3B82F6" strokeWidth="1.2" />
            <text x="680" y="260" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Opens inward K&plus; channels (GIRK)</text>
            <text x="680" y="279" textAnchor="middle" fill="#1E293B" fontSize="11" fontWeight="600">Inhibits voltage-gated Ca&sup2;&plus; ch.</text>
            <line x1="680" y1="292" x2="680" y2="308" stroke="#334155" strokeWidth="1.6" markerEnd="url(#sym-gpcr-arr)" />

            <rect x="570" y="310" width="220" height="38" rx="6" fill="#DBEAFE" stroke="#1E40AF" strokeWidth="1.4" />
            <text x="680" y="333" textAnchor="middle" fill="#1E3A8A" fontSize="11.5" fontWeight="700">Hyperpolarization / &darr; NA Release</text>
          </svg>
        </div>

        {/* 1. Gq Pathway */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. The <MathTex tex="G_q" /> Pathway (<MathTex tex="\alpha_1" />-Adrenoceptors)
          </h5>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Agonist binding causes a conformational change that promotes GTP exchange for GDP on the <MathTex tex="\alpha_q" /> subunit.
            </li>
            <li>
              The active <MathTex tex="\text{G}\alpha_q\text{-GTP}" /> complex stimulates phospholipase C-<MathTex tex="\beta" /> (PLC) on the inner sarcolemma.
            </li>
            <li>
              PLC hydrolyses membrane phosphatidylinositol 4,5-bisphosphate (<MathTex tex="\text{PIP}_2" />) into two second messengers:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Inositol 1,4,5-trisphosphate (<MathTex tex="\text{IP}_3" />):</strong> Diffuses into the cytosol and binds to <MathTex tex="\text{IP}_3" />-gated calcium channels on the sarcoplasmic reticulum, triggering rapid efflux of stored <MathTex tex="\text{Ca}^{2+}" />.
                </li>
                <li>
                  <strong>Diacylglycerol (DAG):</strong> Activates membrane-bound Protein Kinase C (PKC), which phosphorylates regulatory proteins and sustains calcium sensitivity.
                </li>
              </ul>
            </li>
            <li>
              Free cytosolic <MathTex tex="\text{Ca}^{2+}" /> binds to calmodulin; the <MathTex tex="\text{Ca}^{2+}\text{-calmodulin}" /> complex activates myosin light-chain kinase (MLCK), which phosphorylates myosin light chains, driving cross-bridge cycling and smooth muscle contraction (vasoconstriction).
            </li>
          </ol>
        </div>

        {/* 2. Gs Pathway */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. The <MathTex tex="G_s" /> Pathway (<MathTex tex="\beta_1, \beta_2, \beta_3, D_1" /> Receptors)
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              Agonist binding dissociates the <MathTex tex="\text{G}\alpha_s" /> subunit, which binds and activates adenylyl cyclase (AC) in the presence of magnesium.
            </li>
            <li>Adenylyl cyclase catalyses the conversion of cellular ATP into cyclic adenosine monophosphate (cAMP).</li>
            <li>
              cAMP binds to the regulatory subunits of Protein Kinase A (PKA), releasing the active catalytic subunits.
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  <strong>
                    Tissue-Specific Divergence of PKA Actions: In Cardiac Myocytes (<MathTex tex="\beta_1" />):
                  </strong>{' '}
                  PKA phosphorylates:
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Sarcolemmal L-type <MathTex tex="\text{Ca}^{2+}" /> channels (<MathTex tex="\text{Ca}_v1.2" />):</strong> Increases open probability, augmenting the Phase 2 inward calcium current (positive inotropy).
                    </li>
                    <li>
                      <strong>Ryanodine receptors (RyR2):</strong> Enhances calcium-induced calcium release (CICR) from the sarcoplasmic reticulum.
                    </li>
                    <li>
                      <strong>Phospholamban:</strong> Relieves its tonic inhibition on SERCA2a, accelerating <MathTex tex="\text{Ca}^{2+}" /> re-uptake back into the sarcoplasmic reticulum, hastening myocardial relaxation (positive lusitropy).
                    </li>
                    <li>
                      <strong>SA/AV Nodal Channels:</strong> Enhances Phase 4 inward pacemaker currents (<MathTex tex="I_f" /> funny current and <MathTex tex="I_{\text{Ca-L}}" />), accelerating heart rate (positive chronotropy) and AV nodal conduction (positive dromotropy).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>
                    In Bronchial &amp; Vascular Smooth Muscle (<MathTex tex="\beta_2" />):
                  </strong>{' '}
                  Elevated cAMP/PKA promotes smooth muscle relaxation:
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>PKA phosphorylates and inactivates Myosin Light-Chain Kinase (MLCK).</li>
                    <li>
                      Stimulates <MathTex tex="\text{Na}^+/\text{Ca}^{2+}" /> exchange (NCX) and sarcolemmal <MathTex tex="\text{Ca}^{2+}" /> ATPases, lowering cytosolic calcium.
                    </li>
                    <li>
                      Directly stimulates the <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump, causing intracellular potassium uptake and hyperpolarization.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* 3. Gi Pathway */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. The <MathTex tex="G_i" /> Pathway (<MathTex tex="\alpha_2, D_2" /> Receptors)
          </h5>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              Agonist binding releases the inhibitory <MathTex tex="\text{G}\alpha_i" /> subunit, which inhibits adenylyl cyclase, suppressing cAMP formation and PKA activity.
            </li>
            <li>
              The dissociated <MathTex tex="\text{G}\beta\gamma" /> subunit interacts directly with membrane ion channels:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Inwardly rectifying potassium channels (GIRK):</strong> Opens <MathTex tex="\text{K}^+" /> channels, promoting potassium efflux and inducing cellular hyperpolarization.
                </li>
                <li>
                  <strong>Voltage-gated N-type <MathTex tex="\text{Ca}^{2+}" /> channels:</strong> Directly inhibits presynaptic calcium influx, preventing the exocytosis of noradrenaline storage vesicles at the synaptic cleft (presynaptic negative feedback autoinhibition).
                </li>
              </ul>
            </li>
          </ol>
        </div>

        {/* Q-I-S-S Mnemonic Box */}
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] space-y-2">
          <p className="font-semibold text-[#D59F0F]">
            G-Protein Receptor Coupling: The &ldquo;Q-I-S-S&rdquo; Mnemonic
          </p>
          <ul className="list-disc pl-5 space-y-1">
            <li>
              <MathTex tex="\alpha_1" /> <MathTex tex="\rightarrow" /> <MathTex tex="G_q" /> (PLC / <MathTex tex="\text{IP}_3" /> / DAG / <MathTex tex="\text{Ca}^{2+}" />).
            </li>
            <li>
              <MathTex tex="\alpha_2" /> <MathTex tex="\rightarrow" /> <MathTex tex="G_i" /> (Inhibits AC / <MathTex tex="\downarrow" /> cAMP).
            </li>
            <li>
              <MathTex tex="\beta_1" /> <MathTex tex="\rightarrow" /> <MathTex tex="G_s" /> (Stimulates AC / <MathTex tex="\uparrow" /> cAMP / PKA).
            </li>
            <li>
              <MathTex tex="\beta_2" /> <MathTex tex="\rightarrow" /> <MathTex tex="G_s" /> (Stimulates AC / <MathTex tex="\uparrow" /> cAMP / PKA).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="sym-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Physiological Effects of Receptor Activation
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Receptor Subtype</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary G-Protein Coupling</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Anatomical Tissue Distribution</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Physiological Action upon Stimulation</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Master Clinical Pearls &amp; Exam Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\alpha_1" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_q" /> (<MathTex tex="\uparrow \text{IP}_3, \text{DAG}, \text{Ca}^{2+}" />)
                </td>
                <td className="p-3.5">
                  Vascular smooth muscle (arterioles &amp; venules), radial eye muscle, bladder neck, liver
                </td>
                <td className="p-3.5">
                  Arteriolar vasoconstriction (<MathTex tex="\uparrow\uparrow" /> SVR &amp; MAP), venoconstriction, mydriasis, contraction of internal bladder sphincter, glycogenolysis
                </td>
                <td className="p-3.5">
                  Induces baroreceptor-mediated reflex bradycardia; reduces uterine blood flow and causes myometrial hypertonus.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\alpha_2" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_i" /> (<MathTex tex="\downarrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">
                  Presynaptic sympathetic varicosities, CNS (locus coeruleus, NTS, dorsal horn), pancreatic beta-cells, platelets
                </td>
                <td className="p-3.5">
                  Inhibits presynaptic noradrenaline release (negative feedback autoinhibition); centrally mediates sedation, anxiolysis, sympatholysis, analgesia; inhibits insulin release; promotes platelet aggregation.
                </td>
                <td className="p-3.5">
                  Postsynaptic <MathTex tex="\alpha_2" /> on peripheral vessels causes transient initial vasoconstriction upon rapid IV bolus.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\beta_1" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_s" /> (<MathTex tex="\uparrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">
                  Myocardium (atria, ventricles, SA/AV nodes), juxtaglomerular apparatus (JGA) of kidney
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow" /> Inotropy, <MathTex tex="\uparrow" /> Chronotropy, <MathTex tex="\uparrow" /> Dromotropy, <MathTex tex="\uparrow" /> Lusitropy; increases myocardial <MathTex tex="\text{MVO}_2" />; stimulates renin release.
                </td>
                <td className="p-3.5">
                  Primary driver of tachyarrhythmias; renal <MathTex tex="\beta_1" /> activation initiates downstream RAAS vasoconstriction.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\beta_2" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_s" /> (<MathTex tex="\uparrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">
                  Bronchial smooth muscle, skeletal muscle arterioles, liver, uterus, skeletal muscle cell membranes
                </td>
                <td className="p-3.5">
                  Bronchodilation, vasodilation (<MathTex tex="\downarrow" /> SVR, <MathTex tex="\downarrow" /> diastolic BP); uterine relaxation (tocolysis); glycogenolysis &amp; gluconeogenesis; <MathTex tex="\uparrow \text{Na}^+/\text{K}^+" /> ATPase pump activity.
                </td>
                <td className="p-3.5">
                  Drives potassium into cells (causes hypokalaemia); triggers fine skeletal muscle tremor; blunts hypoxic pulmonary vasoconstriction.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\beta_3" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_s" /> (<MathTex tex="\uparrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">Adipose tissue, human detrusor muscle</td>
                <td className="p-3.5">
                  Lipolysis, thermogenesis; detrusor muscle relaxation (mirabegron target).
                </td>
                <td className="p-3.5">
                  Frequently missed in viva exams; ephedrine stimulates lipolysis and thermogenesis via <MathTex tex="\beta_3" />.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="D_1" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_s" /> (<MathTex tex="\uparrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">Renal, mesenteric, coronary, and cerebral arterial beds</td>
                <td className="p-3.5">
                  Vasodilation of renal, mesenteric, and coronary vasculature; promotes renal natriuresis and diuresis.
                </td>
                <td className="p-3.5">
                  Low-dose dopamine (1–5 <MathTex tex="\mu\text{g/kg/min}" />) selectively activates vascular <MathTex tex="D_1" /> receptors.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="D_2" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="G_i" /> (<MathTex tex="\downarrow \text{cAMP}" />)
                </td>
                <td className="p-3.5">
                  Presynaptic sympathetic terminals, Chemoreceptor Trigger Zone (CTZ), pituitary gland
                </td>
                <td className="p-3.5">
                  Inhibits presynaptic noradrenaline release; modulates extrapyramidal movement; inhibits prolactin release; triggers nausea and vomiting.
                </td>
                <td className="p-3.5">
                  Dopexamine targets <MathTex tex="D_2" /> to downregulate sympathetic tone.
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="sym-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Metabolism and Elimination of Sympathomimetics
        </h4>
        <p>
          The termination of sympathomimetic action differs fundamentally between endogenous/natural catecholamines and synthetic non-catecholamines:
        </p>

        {/* Catecholamine Inactivation Architecture Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 265"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Catecholamine inactivation architecture comparing Uptake 1 neuronal reuptake and Uptake 2 extraneuronal uptake"
          >
            <defs>
              <marker id="sym-inact-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="200" y="6" width="420" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              CATECHOLAMINE INACTIVATION ARCHITECTURE
            </text>

            <line x1="410" y1="42" x2="410" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="58" x2="615" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="205" y1="58" x2="205" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-inact-arr)" />
            <line x1="615" y1="58" x2="615" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-inact-arr)" />

            {/* Uptake 1 */}
            <rect x="16" y="78" width="378" height="176" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.8" />
            <rect x="16" y="78" width="378" height="36" rx="10" fill="#1D4ED8" />
            <text x="205" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              UPTAKE 1 (Neuronal / 75&ndash;80%)
            </text>
            <text x="32" y="136" fill="#1E293B" fontSize="11.5">&bull; High-affinity, low-capacity (NET / SLC6A2)</text>
            <text x="32" y="158" fill="#1E293B" fontSize="11.5">&bull; Transported back into presynaptic cytoplasm</text>
            <text x="32" y="180" fill="#1E293B" fontSize="11.5">&bull; Sequestered by VMAT-2 into vesicles (recycled)</text>
            <text x="32" y="202" fill="#1E293B" fontSize="11.5">&bull; Excess deaminated by mitochondrial MAO</text>
            <text x="32" y="224" fill="#DC2626" fontSize="11.5" fontWeight="600">&bull; Inhibited by Cocaine, TCAs, Pethidine</text>

            {/* Uptake 2 */}
            <rect x="426" y="78" width="378" height="176" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.8" />
            <rect x="426" y="78" width="378" height="36" rx="10" fill="#059669" />
            <text x="615" y="101" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
              UPTAKE 2 (Extraneuronal / 15&ndash;20%)
            </text>
            <text x="442" y="136" fill="#1E293B" fontSize="11.5">&bull; Low-affinity, high-capacity (OCT3)</text>
            <text x="442" y="158" fill="#1E293B" fontSize="11.5">&bull; Diffuses into vascular endothelium, liver, kidneys</text>
            <text x="442" y="180" fill="#1E293B" fontSize="11.5">&bull; Inactivated by cytoplasmic COMT &amp; mitoch. MAO</text>
            <text x="442" y="202" fill="#1E293B" fontSize="11.5">&bull; Converted to VMA, metanephrines &amp; conjugates</text>
            <text x="442" y="224" fill="#065F46" fontSize="11.5" fontWeight="600">&bull; Excreted renally (&gt;90%)</text>
          </svg>
        </div>

        {/* 7A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. The Reuptake Pathways (Uptake 1 vs. Uptake 2)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Neuronal Reuptake (Uptake 1):</strong> Active, high-affinity, saturable, sodium- and chloride-dependent transporter system (Norepinephrine Transporter, NET / SLC6A2) located on the presynaptic nerve terminal.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>Responsible for terminating 75% to 80% of endogenously released noradrenaline.</li>
                <li>
                  Once returned to the axoplasm, noradrenaline is largely re-sequestered by VMAT-2 into storage vesicles for reuse; the excess is deaminated by mitochondrial MAO.
                </li>
                <li>
                  <strong>Inhibitors:</strong> Cocaine, Tricyclic Antidepressants (TCAs), and Pethidine block NET, producing a dangerous accumulation of synaptic noradrenaline that triggers severe hypertension and tachyarrhythmias.
                </li>
              </ul>
            </li>
            <li>
              <strong>Extraneuronal Uptake (Uptake 2):</strong> Low-affinity, non-saturable transport system (Organic Cation Transporter 3, OCT3) into adjacent non-neuronal cells (vascular endothelium, myocardium, liver, kidneys).
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Responsible for the remaining 15% to 20% of released transmitter and the dominant pathway for circulating exogenous catecholamines.
                </li>
                <li>Molecules entering Uptake 2 are degraded by COMT and MAO.</li>
              </ul>
            </li>
          </ul>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Pulmonary Clearance:</strong> Up to 25% of circulating noradrenaline is extracted and degraded in a single pass through the pulmonary capillary bed (adrenaline and dopamine pass through the pulmonary vasculature largely unaffected).
            </li>
          </ol>
        </div>

        {/* 7B */}
        <div className="space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Enzymatic Breakdown Cascades (MAO and COMT)
          </h5>
          <p>
            Endogenous catecholamines are enzymatically degraded into inactive, water-soluble products via two principal enzymes:
          </p>

          {/* Catecholamine Metabolic Cascade Diagram */}
          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 820 385"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Catecholamine metabolic cascade converting noradrenaline via MAO and COMT into vanillylmandelic acid for renal excretion"
            >
              <defs>
                <marker id="sym-met-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                  <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
                </marker>
              </defs>

              <rect x="0" y="0" width="820" height="36" rx="8" fill="#1E3A8A" />
              <text x="410" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                CATECHOLAMINE METABOLIC CASCADE (MAO &amp; COMT)
              </text>

              {/* Top Node: Noradrenaline */}
              <rect x="300" y="52" width="220" height="44" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="2" />
              <text x="410" y="79" textAnchor="middle" fill="#1E3A8A" fontSize="14" fontWeight="700">Noradrenaline</text>

              {/* Diagonal Arrows Down */}
              <line x1="340" y1="96" x2="215" y2="162" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-met-arr)" />
              <line x1="480" y1="96" x2="605" y2="162" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-met-arr)" />

              {/* Enzyme Badges Top */}
              <rect x="92" y="106" width="176" height="38" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
              <text x="180" y="122" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Mitochondrial MAO</text>
              <text x="180" y="137" textAnchor="middle" fill="#B45309" fontSize="10">(Oxidative Deamination)</text>

              <rect x="552" y="106" width="184" height="38" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
              <text x="644" y="122" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">Cytoplasmic COMT</text>
              <text x="644" y="137" textAnchor="middle" fill="#6D28D9" fontSize="10">(3-O-Methylation via SAMe)</text>

              {/* Middle Nodes: DOMA & Normetadrenaline */}
              <rect x="85" y="166" width="230" height="52" rx="10" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
              <text x="200" y="189" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="700">DOMA</text>
              <text x="200" y="207" textAnchor="middle" fill="#334155" fontSize="11">(Dihydroxymandelic Acid)</text>

              <rect x="505" y="166" width="230" height="52" rx="10" fill="#F0F9FF" stroke="#0284C7" strokeWidth="1.8" />
              <text x="620" y="189" textAnchor="middle" fill="#0369A1" fontSize="13" fontWeight="700">Normetadrenaline</text>
              <text x="620" y="207" textAnchor="middle" fill="#334155" fontSize="11">(Normetanephrine)</text>

              {/* Diagonal Arrows Converging */}
              <line x1="215" y1="218" x2="340" y2="274" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-met-arr)" />
              <line x1="605" y1="218" x2="480" y2="274" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-met-arr)" />

              {/* Enzyme Badges Bottom */}
              <rect x="92" y="232" width="166" height="28" rx="6" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.2" />
              <text x="175" y="250" textAnchor="middle" fill="#5B21B6" fontSize="11" fontWeight="700">Cytoplasmic COMT</text>

              <rect x="562" y="232" width="166" height="28" rx="6" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.2" />
              <text x="645" y="250" textAnchor="middle" fill="#92400E" fontSize="11" fontWeight="700">Mitochondrial MAO</text>

              {/* Bottom Node: VMA */}
              <rect x="255" y="276" width="310" height="48" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="2" />
              <text x="410" y="297" textAnchor="middle" fill="#065F46" fontSize="13" fontWeight="700">Vanillylmandelic Acid (VMA)</text>
              <text x="410" y="314" textAnchor="middle" fill="#047857" fontSize="11">(3-Methoxy-4-Hydroxymandelic Acid)</text>

              <line x1="410" y1="324" x2="410" y2="342" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#sym-met-arr)" />

              <rect x="290" y="346" width="240" height="32" rx="8" fill="#1E3A8A" />
              <text x="410" y="366" textAnchor="middle" fill="#FFFFFF" fontSize="12.5" fontWeight="700">
                Renal Excretion (&gt;90%)
              </text>
            </svg>
          </div>

          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Monoamine Oxidase (MAO):</strong> A flavin-containing enzyme localized to the outer mitochondrial membrane of neuronal terminals, liver, kidneys, and intestinal mucosa.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>Catalyses oxidative deamination of primary and secondary monoamines to their corresponding aldehydes.</li>
                <li>
                  <strong>Isoforms:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>MAO-A:</strong> Preferentially degrades noradrenaline, adrenaline, and 5-HT (serotonin). Inhibited by phenelzine and moclobemide.
                    </li>
                    <li>
                      <strong>MAO-B:</strong> Preferentially degrades non-polar aromatic amines, phenylethylamine, and dopamine. Inhibited by selegiline.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>
                Catechol-<MathTex tex="O" />-Methyltransferase (COMT):
              </strong>{' '}
              A soluble cytoplasmic enzyme distributed widely in extraneuronal tissues (highest concentrations in the liver and kidneys; completely absent from sympathetic nerve endings).
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Catalyses the transfer of a methyl group from <MathTex tex="S" />-adenosylmethionine (SAMe) to the hydroxyl group at the 3-position (meta-position) of the catechol ring.
                </li>
                <li>
                  <strong>Inactivation Sequence:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>Noradrenaline is methylated to normetadrenaline (normetanephrine).</li>
                    <li>Adrenaline is methylated to metadrenaline (metanephrine).</li>
                    <li>
                      Dopamine is converted to 3,4-dihydroxyphenylacetic acid (DOPAC) and ultimately to homovanillic acid (HVA).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Final Common Metabolites &amp; Renal Elimination:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  The end-products of adrenaline and noradrenaline metabolism converge upon 3-methoxy-4-hydroxymandelic acid (Vanillylmandelic Acid, VMA).
                </li>
                <li>
                  Metabolites are conjugated with glucuronic acid or sulfate in the liver and excreted in the urine (&gt;90%).
                </li>
                <li>
                  <strong>Elimination Half-Life:</strong> Due to instantaneous Uptake 1 and rapid hepatic/endothelial clearance, circulating endogenous catecholamines (adrenaline, noradrenaline) have an elimination half-life of only 1 to 3 minutes.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 7C */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Metabolism of Synthetic Non-Catecholamines
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Ephedrine:</strong> Lacks ring hydroxyls (resistant to COMT) and has an <MathTex tex="\alpha" />-methyl group (resistant to MAO). Consequently, it is largely excreted unchanged in the urine (60–65%), with a prolonged elimination half-life of 3 to 6 hours.
            </li>
            <li>
              <strong>Metaraminol:</strong> Contains only one ring hydroxyl (resistant to COMT) and possesses an <MathTex tex="\alpha" />-methyl group (resistant to MAO). It is metabolised slowly in the liver, with an effective duration of action of 20 to 60 minutes.
            </li>
            <li>
              <strong>Phenylephrine:</strong> Lacks a 4-hydroxyl group (resistant to COMT) but has no <MathTex tex="\alpha" />-methyl substitution; it is metabolised by hepatic and gut mucosal MAO into phenolic conjugates, giving an IV duration of 5 to 10 minutes.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8: KEY SYMPATHOMIMETIC DRUGS */}
      <SympathomimeticDrugsSection />

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 9: MASTER EXAM PITFALLS */}
      <section id="sym-sec-9" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Defining Sympathomimetics by Linguistics Rather than Receptors
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Mistake:</strong> Writing &ldquo;drugs that mimic the sympathetic system&rdquo;.
            </li>
            <li>
              <strong>The Examiner Feedback:</strong> &ldquo;Only 19% of candidates passed... No marks were awarded for linguistic definitions that included &apos;mimic&apos;, &apos;act&apos;, or &apos;exert&apos; the action of the sympathetic nervous system. Candidates were expected to state stimulation of <MathTex tex="\alpha" /> and/or <MathTex tex="\beta" /> adrenergic receptors directly or indirectly.&rdquo;
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Misunderstanding the Term &ldquo;Mixed-Acting&rdquo;
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that ephedrine or metaraminol are &ldquo;mixed&rdquo; because they act on both alpha and beta receptors.
            </li>
            <li>
              <strong>The Truth:</strong> &ldquo;Mixed&rdquo; refers strictly to the mechanism of action: a drug that exerts direct receptor agonism COMBINED with indirect presynaptic displacement of noradrenaline.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Explain Ephedrine Tachyphylaxis
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that ephedrine causes tachyphylaxis due to &ldquo;receptor downregulation.&rdquo;
            </li>
            <li>
              <strong>The Accurate Fact:</strong> Repeated boluses of ephedrine cause acute exhaustion and depletion of finite intracytoplasmic and vesicular noradrenaline stores within sympathetic nerve varicosities. Because noradrenaline cannot be re-synthesized as rapidly as it is displaced, subsequent doses yield progressively smaller cardiovascular responses.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Ephedrine vs. Phenylephrine in Obstetric Hypotension
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that ephedrine is preferred because it preserves uterine blood flow, or attributing fetal acidosis from ephedrine to &ldquo;ion trapping.&rdquo;
            </li>
            <li>
              <strong>The Model Answer:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Phenylephrine is the first-line vasopressor in obstetrics because it is associated with a higher umbilical artery pH and significantly lower incidence of fetal acidosis.
                </li>
                <li>
                  Although ephedrine maintains uterine perfusion pressure, it is highly lipophilic and readily crosses the placenta. In the fetus, ephedrine stimulates fetal <MathTex tex="\beta" />-adrenoceptors, driving accelerated fetal metabolism, lipolysis, and oxygen consumption, which causes fetal accumulation of non-esterified fatty acids, lactate, and progressive acidosis.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Vasopressor Interactions with MAOIs
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Lethal Clinical Mistake:</strong> Administering an indirect-acting sympathomimetic (ephedrine, metaraminol) to a patient taking a Monoamine Oxidase Inhibitor (e.g., phenelzine).
            </li>
            <li>
              <strong>The Mechanism:</strong> MAO inhibition leads to supranormal accumulation of un-degraded noradrenaline in presynaptic vesicles. An indirect-acting agent provokes massive, explosive release of this expanded pool into the synaptic cleft, triggering fatal malignant hypertensive crisis, intracranial haemorrhage, and hyperpyrexia. In patients on MAOIs, titrate direct-acting agents (e.g., phenylephrine or noradrenaline) with extreme caution.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 10: PAST YEARS QUESTIONS */}
      <SympathomimeticsPyqSection />
    </div>
  );
}
