import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { SympathomimeticDrugsSection } from './SympathomimeticDrugsSection';
import { SympathomimeticsPyqSection } from './SympathomimeticsPyqSection';

interface MathTexProps {
  tex: string;
  display?: boolean;
}

function MathTex({ tex, display = false }: MathTexProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: display,
    });
  }, [tex, display]);

  return <span ref={ref} className={display ? 'block overflow-x-auto' : 'inline-block'} />;
}

export function SympathomimeticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 10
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

        {/* ASCII SAR Diagram */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                      (β)     (α)
           [Benzene]──CH₂ ─── CH₂ ─── NH₂
           (Ring)    Carbon  Carbon   Amine
                  STRUCTURE-ACTIVITY RELATIONSHIP (SAR) MAP
                  ─────────────────────────────────────────
             C3, C4 Hydroxyls                     Terminal Amine (R₁)
       ┌───────────┴───────────┐                ┌──────────┴──────────┐
       ▼                       ▼                ▼                     ▼
 Both -OH present        Missing -OH       Small/No Sub.        Bulky Alkyl Group
 (Catecholamine)         (Non-catechol)    (e.g., -H, -CH₃)     (e.g., Isopropyl)
- High α & β potency    • Longer t½       • High α-selectivity • High β-selectivity
- Susceptible to COMT   • Resistant COMT  • Noradrenaline      • Isoprenaline
- Poor BBB penetrance   • High lipophilic`}</pre>
        </div>

        {/* 3A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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

        {/* ASCII Taxonomy */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                       TAXONOMY OF SYMPATHOMIMETICS
                                     │
     ┌───────────────────────┬───────┴───────────────┬───────────────────────┐
     ▼                       ▼                       ▼                       ▼
1. BY ORIGIN & STRUCTURE 2. BY MECHANISM OF ACTION 3. BY RECEPTOR PROFILE  4. BY CLINICAL USES
   ├─ Natural Catechol      ├─ Direct-Acting         ├─ Pure α-Agonists       ├─ Vasopressors
   ├─ Synthetic Catechol    ├─ Indirect-Acting       ├─ Pure β-Agonists       ├─ Inotropes / Inodilators
   └─ Synthetic Non-        └─ Mixed-Acting          ├─ Mixed α/β Agonists    ├─ Bronchodilators
      Catecholamine                                  └─ Dopaminergic          └─ Tocolytics`}</pre>
        </div>

        {/* 4A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
            B. Classification by Mechanism of Action (The Examiner Gold Standard)
          </h5>
          <p>
            The April 2021 and April 2025 examiner reports identified this as the single most critical classification framework:
          </p>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`MECHANISM OF ACTION CLASSIFICATION:
─────────────────────────────────────────────────────────────────────────────
Class             Pharmacological Definition              Representative Drugs
─────────────────────────────────────────────────────────────────────────────
Direct-Acting     Directly binds to & activates postsynaptic  Adrenaline, Noradrenaline,
                  α/β-adrenoceptors or dopamine receptors   Phenylephrine, Dobutamine,
                                                          Salbutamol, Isoprenaline

Indirect-Acting   Does not bind receptors directly; acts   Amphetamine, Tyramine,
                  presynaptically to displace vesicular   Cocaine (NET blocker)
                  NA or inhibit uptake-1 (NET)

Mixed-Acting      Exerts simultaneous direct receptor     Ephedrine, Metaraminol
                  agonism AND indirect displacement of
                  presynaptic noradrenaline
─────────────────────────────────────────────────────────────────────────────`}</pre>
          </div>
        </div>

        {/* 4C */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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

        {/* ASCII GPCR Diagram */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                                  GPCR SIGNALING PATHWAYS
                                             │
         ┌───────────────────────────────────┼───────────────────────────────────┐
         ▼                                   ▼                                   ▼
    Gq PATHWAY                          Gs PATHWAY                          Gi PATHWAY
 (α₁-Adrenoceptor)                (β₁, β₂, β₃, D₁ Receptors)             (α₂, D₂ Receptors)
         │                                   │                                   │
Activates Phospholipase C (PLC)     Activates Adenylyl Cyclase (AC)     Inhibits Adenylyl Cyclase (AC)
         │                                   │                                   │
Hydrolyses PIP₂ to IP₃ + DAG        Accelerates ATP ──► cAMP            Decreases intracellular cAMP
         │                                   │                                   │
IP₃ releases Ca²⁺ from SR           Activates Protein Kinase A (PKA)    Suppresses PKA activation
DAG activates Protein Kinase C      PKA phosphorylates target proteins  Opens inward K⁺ channels (GIRK)
         │                                   │                          Inhibits voltage-gated Ca²⁺ channels
Smooth Muscle Contraction           Myocyte Inotropy / Relaxation       Hyperpolarization / ↓ NA Release`}</pre>
        </div>

        {/* 1. Gq Pathway */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
            1. The <MathTex tex="G_q" /> Pathway (<MathTex tex="\alpha_1" />-Adrenoceptors)
          </h5>
          <ol className="list-decimal pl-5 space-y-2" start={2}>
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold">Receptor Subtype</th>
                <th className="p-3.5 font-semibold">Primary G-Protein Coupling</th>
                <th className="p-3.5 font-semibold">Anatomical Tissue Distribution</th>
                <th className="p-3.5 font-semibold">Physiological Action upon Stimulation</th>
                <th className="p-3.5 font-semibold">Master Clinical Pearls &amp; Exam Flags</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/60 dark:bg-[#171310]/60">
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

        {/* ASCII Inactivation Diagram */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     CATECHOLAMINE INACTIVATION ARCHITECTURE
                                        │
           ┌────────────────────────────┴────────────────────────────┐
           ▼                                                         ▼
  UPTAKE 1 (Neuronal / 75-80%)                             UPTAKE 2 (Extraneuronal / 15-20%)
- High-affinity, low-capacity (NET)                      • Low-affinity, high-capacity (OCT3)
- Transported back into presynaptic cytoplasm            • Diffuses into vascular endothelia, liver, kidneys
- Sequestrated by VMAT-2 into granules (recycled)        • Inactivated by cytoplasmic COMT & mitochondrial MAO
- Excess deaminated by mitochondrial MAO                 • Converted to VMA, metanephrines, & sulfate conjugates
- Inhibited by Cocaine, TCAs, Pethidine                  • Excreted renally`}</pre>
        </div>

        {/* 7A */}
        <div className="space-y-3 pt-2">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
            B. Enzymatic Breakdown Cascades (MAO and COMT)
          </h5>
          <p>
            Endogenous catecholamines are enzymatically degraded into inactive, water-soluble products via two principal enzymes:
          </p>

          {/* ASCII Metabolic Cascade */}
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                               CATECHOLAMINE METABOLIC CASCADE
                               ───────────────────────────────
                                         Noradrenaline
                                        /             \\
                   Mitochondrial MAO   /               \\   Cytoplasmic COMT
                  (Oxidative Deamination)             (3-O-Methylation via SAMe)
                                     /                   \\
                                    ▼                     ▼
                           DOMA                       Normetadrenaline
                      (Dihydroxymandelic Acid)         (Normetanephrine)
                                    \\                     /
                   Cytoplasmic COMT  \\                   /   Mitochondrial MAO
                                      \\                 /
                                       ▼               ▼
                                       Vanillylmandelic Acid (VMA)
                                    (3-Methoxy-4-Hydroxymandelic Acid)
                                                │
                                                ▼
                                    Renal Excretion (>90%)`}</pre>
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
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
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
            ❌ Pitfall 1: Defining Sympathomimetics by Linguistics Rather than Receptors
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
            ❌ Pitfall 2: Misunderstanding the Term &ldquo;Mixed-Acting&rdquo;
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
            ❌ Pitfall 3: Failing to Explain Ephedrine Tachyphylaxis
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
            ❌ Pitfall 4: Ephedrine vs. Phenylephrine in Obstetric Hypotension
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
            ❌ Pitfall 5: Vasopressor Interactions with MAOIs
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
