import React from 'react';
import { MathTex } from './MathTex';
import { AntidepressantsPyqSection } from './AntidepressantsPyqSection';

export function AntidepressantsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 16
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antidepressants
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="ad-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Antidepressants
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Antidepressants
          </strong>{' '}
          are a chemically and pharmacologically diverse group of psychotropic agents primarily formulated to treat major depressive illness, anxiety disorders, chronic neuropathic pain syndromes, obsessive-compulsive disorder (OCD), and post-traumatic stress disorder (PTSD).
        </p>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="ad-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms, Examples, Side Effects &amp; Perioperative Management
        </h4>

        {/* Antidepressants Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 300"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification of antidepressants into tricyclics, monoamine oxidase inhibitors, and targeted reuptake/atypical agents"
          >
            <defs>
              <marker id="ad-cls-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="240" y="6" width="340" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              ANTIDEPRESSANTS CLASSIFICATION
            </text>

            <line x1="410" y1="42" x2="410" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="140" y1="56" x2="680" y2="56" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="140" y1="56" x2="140" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ad-cls-arr)" />
            <line x1="410" y1="56" x2="410" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ad-cls-arr)" />
            <line x1="680" y1="56" x2="680" y2="72" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#ad-cls-arr)" />

            {/* Group 1: TCAs */}
            <rect x="16" y="76" width="248" height="44" rx="8" fill="#1D4ED8" />
            <text x="140" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">TRICYCLICS (TCAs)</text>
            <text x="140" y="111" textAnchor="middle" fill="#DBEAFE" fontSize="9.5">Dual reuptake &amp; multi-receptor block</text>
            <line x1="140" y1="120" x2="140" y2="136" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="76" y1="136" x2="204" y2="136" stroke="#1D4ED8" strokeWidth="1.6" />
            <line x1="76" y1="136" x2="76" y2="150" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />
            <line x1="204" y1="136" x2="204" y2="150" stroke="#1D4ED8" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />

            <rect x="16" y="154" width="118" height="134" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="75" y="176" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Tertiary Amines</text>
            <text x="26" y="202" fill="#1E293B" fontSize="10.5">&bull; Amitriptyline</text>
            <text x="26" y="222" fill="#1E293B" fontSize="10.5">&bull; Imipramine</text>

            <rect x="146" y="154" width="118" height="134" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.4" />
            <text x="205" y="176" textAnchor="middle" fill="#1E3A8A" fontSize="11" fontWeight="700">Secondary Amines</text>
            <text x="156" y="202" fill="#1E293B" fontSize="10.5">&bull; Nortriptyline</text>
            <text x="156" y="222" fill="#1E293B" fontSize="10.5">&bull; Desipramine</text>

            {/* Group 2: MAOIs */}
            <rect x="286" y="76" width="248" height="44" rx="8" fill="#D97706" />
            <text x="410" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">MAO INHIBITORS (MAOIs)</text>
            <text x="410" y="111" textAnchor="middle" fill="#FEF3C7" fontSize="9.5">Monoamine Oxidase Blockade</text>
            <line x1="410" y1="120" x2="410" y2="136" stroke="#D97706" strokeWidth="1.6" />
            <line x1="346" y1="136" x2="474" y2="136" stroke="#D97706" strokeWidth="1.6" />
            <line x1="346" y1="136" x2="346" y2="150" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />
            <line x1="474" y1="136" x2="474" y2="150" stroke="#D97706" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />

            <rect x="286" y="154" width="118" height="134" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <text x="345" y="174" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Irreversible</text>
            <text x="345" y="188" textAnchor="middle" fill="#92400E" fontSize="10">Non-Selective</text>
            <text x="294" y="212" fill="#1E293B" fontSize="10.5">&bull; Phenelzine</text>
            <text x="294" y="232" fill="#1E293B" fontSize="10.5">&bull; Tranylcypromine</text>

            <rect x="416" y="154" width="118" height="134" rx="8" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.4" />
            <text x="475" y="174" textAnchor="middle" fill="#92400E" fontSize="10.5" fontWeight="700">Reversible</text>
            <text x="475" y="188" textAnchor="middle" fill="#92400E" fontSize="10">MAO-A (RIMA)</text>
            <text x="424" y="212" fill="#1E293B" fontSize="10.5">&bull; Moclobemide</text>

            {/* Group 3: Targeted Reuptake & Atypical */}
            <rect x="556" y="76" width="248" height="44" rx="8" fill="#059669" />
            <text x="680" y="96" textAnchor="middle" fill="#FFFFFF" fontSize="11.5" fontWeight="700">TARGETED REUPTAKE &amp;</text>
            <text x="680" y="111" textAnchor="middle" fill="#D1FAE5" fontSize="10.5" fontWeight="700">ATYPICAL AGENTS</text>
            <line x1="680" y1="120" x2="680" y2="150" stroke="#059669" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />
            <line x1="596" y1="136" x2="764" y2="136" stroke="#059669" strokeWidth="1.6" />
            <line x1="596" y1="136" x2="596" y2="150" stroke="#059669" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />
            <line x1="764" y1="136" x2="764" y2="150" stroke="#059669" strokeWidth="1.6" markerEnd="url(#ad-cls-arr)" />

            <rect x="556" y="154" width="78" height="134" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="595" y="176" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">SSRIs</text>
            <text x="562" y="202" fill="#1E293B" fontSize="10">&bull; Fluoxetine</text>
            <text x="562" y="222" fill="#1E293B" fontSize="10">&bull; Sertraline</text>

            <rect x="641" y="154" width="78" height="134" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="680" y="176" textAnchor="middle" fill="#065F46" fontSize="11" fontWeight="700">SNRIs</text>
            <text x="646" y="202" fill="#1E293B" fontSize="10">&bull; Venlafaxine</text>
            <text x="646" y="222" fill="#1E293B" fontSize="10">&bull; Duloxetine</text>

            <rect x="726" y="154" width="78" height="134" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.4" />
            <text x="765" y="172" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">TeCAs /</text>
            <text x="765" y="185" textAnchor="middle" fill="#065F46" fontSize="10" fontWeight="700">NaSSA</text>
            <text x="731" y="206" fill="#1E293B" fontSize="10">&bull; Mianserin</text>
            <text x="731" y="226" fill="#1E293B" fontSize="10">&bull; Mirtazapine</text>
          </svg>
        </div>

        {/* 2A */}
        <div id="ad-sec-2a" className="scroll-mt-6 space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Tricyclic Antidepressants (TCAs)
          </h5>
          <p>
            Named after their characteristic three-ring chemical nucleus, TCAs remain second-line agents for major depression but are widely utilized as essential adjuncts in chronic and neuropathic pain management, as well as nocturnal enuresis.
          </p>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Mechanism of Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-2">
                <li>
                  <strong>Monoamine Reuptake Blockade:</strong> Competitively inhibit the presynaptic neuronal reuptake of biogenic amines—the <strong>serotonin transporter (SERT)</strong> and the <strong>noradrenaline transporter (NET)</strong> (historically termed &ldquo;Uptake 1&rdquo;)—substantially augmenting monoamine transmitter concentration within the central synaptic cleft.
                </li>
                <li>
                  <strong>Off-Target Multi-Receptor Antagonism:</strong> Act as competitive antagonists at:
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Muscarinic cholinergic receptors (<MathTex tex="M_1\text{–}M_3" />).
                    </li>
                    <li>
                      Histaminergic receptors (<MathTex tex="H_1" /> and <MathTex tex="H_2" />).
                    </li>
                    <li>
                      Alpha-1 (<MathTex tex="\alpha_1" />) adrenergic receptors.
                    </li>
                    <li>
                      <strong>NMDA receptors</strong> (contributing to neuropathic pain attenuation).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Cardiac Electrophysiological Blockade:</strong> At toxic levels, they exhibit Class Ia antiarrhythmic-like membrane stabilizing actions by blocking <strong>cardiac fast voltage-gated <MathTex tex="\text{Na}^+" /> channels</strong> (blunting Phase 0 depolarisation), myocardial potassium efflux channels, and <MathTex tex="L" />-type <MathTex tex="\text{Ca}^{2+}" /> channels.
                </li>
              </ol>
            </li>
            <li>
              <strong>Examples:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Tertiary Amines</strong> (predominantly 5-HT reuptake inhibition + potent sedation and antimuscarinic load): <strong>Amitriptyline</strong>, <strong>Imipramine</strong>, <strong>Clomipramine</strong>, <strong>Dothiepin (Dosulepin)</strong>, <strong>Doxepin</strong>.
                </li>
                <li>
                  <strong>Secondary Amines</strong> (active metabolites; predominantly NA reuptake inhibition with reduced anticholinergic burden): <strong>Nortriptyline</strong> (metabolite of amitriptyline), <strong>Desipramine</strong> (metabolite of imipramine).
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Anticholinergic:</strong> Dry mouth, blurred vision, constipation, urinary retention, delayed gastric emptying, and precipitation of narrow-angle glaucoma.
                </li>
                <li>
                  <strong>Cardiovascular:</strong> Orthostatic hypotension (due to peripheral <MathTex tex="\alpha_1" />-blockade), resting sinus tachycardia, cardiac conduction delays (PR, QRS, and QT prolongation), and risk of dysrhythmias.
                </li>
                <li>
                  <strong>Central Nervous System:</strong> Pronounced sedation, weakness, lowered seizure threshold, and confusion.
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative Drug Management (&ldquo;Going for Op&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Recommendation:</strong> <strong>Continue perioperatively.</strong> Abrupt cessation provokes acute discontinuation syndrome and exacerbates depression or chronic pain.
                </li>
                <li>
                  <strong>Sympathomimetic Selection:</strong> <strong>Avoid indirect-acting sympathomimetics</strong> (e.g., ephedrine) due to risk of exaggerated hypertensive responses from accumulated synaptic noradrenaline. If vasopressors are indicated, use <strong>direct-acting agents (e.g., phenylephrine)</strong> titrated cautiously at <strong>reduced doses</strong>.
                </li>
                <li>
                  <strong>Arrhythmia and Pressor Cautions:</strong> Exercise extreme vigilance when using <strong>adrenaline-containing local anaesthetics</strong>, as TCAs potentiate systemic adrenergic actions and dysrhythmias.
                </li>
                <li>
                  <strong>Anaesthetic Depth:</strong> Increased central monoamines may elevate anaesthetic requirements; however, chronic myocardial catecholamine depletion potentiates the cardiodepressant effects of general anaesthesia.
                </li>
                <li>
                  <strong>Avoid:</strong> <strong>Ketamine</strong> and <strong>pancuronium</strong> (exaggerate sympathetic outflow), and centrally acting anticholinergics like <strong>atropine</strong> (crosses the blood-brain barrier and provokes central anticholinergic delirium; use glycopyrrolate instead).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2B */}
        <div id="ad-sec-2b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Selective Serotonin Reuptake Inhibitors (SSRIs)
          </h5>
          <p>
            The mainstay first-line pharmacotherapy for major depressive disorder, generalized anxiety, panic disorder, OCD, and PTSD.
          </p>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Potently and selectively block the <strong>serotonin transporter (SERT)</strong> on the presynaptic neuronal membrane, preventing 5-HT reuptake and selectively augmenting serotonergic neurotransmission.
                </li>
                <li>
                  Unlike TCAs, they exhibit <strong>negligible affinity for muscarinic, histaminergic, or <MathTex tex="\alpha" />-adrenergic receptors</strong>, providing a significantly wider therapeutic safety margin.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Fluoxetine</strong>, <strong>Sertraline</strong>, <strong>Paroxetine</strong>, <strong>Citalopram</strong>, <strong>Escitalopram</strong>, <strong>Fluvoxamine</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Gastrointestinal:</strong> Nausea, vomiting, abdominal cramping, and diarrhoea (stimulation of peripheral <MathTex tex="5\text{-HT}_3" /> and <MathTex tex="5\text{-HT}_4" /> receptors).
                </li>
                <li>
                  <strong>Haematological / Haemostatic:</strong> Impaired primary haemostasis and increased perioperative bleeding. Platelets do not synthesize serotonin and rely on SERT to take it up from plasma; SERT inhibition depletes intracellular platelet serotonin stores, impairing platelet activation and aggregation.
                </li>
                <li>
                  <strong>Electrolyte / Endocrine:</strong> <strong>Hyponatraemia</strong> secondary to the Syndrome of Inappropriate Antidiuretic Hormone (SIADH), especially when combined with diuretics in elderly surgical patients.
                </li>
                <li>
                  <strong>Cardiovascular:</strong> Dose-dependent <strong>QTc interval prolongation</strong> (notably citalopram and escitalopram).
                </li>
                <li>
                  <strong>Sexual Dysfunction:</strong> Reduced libido, anorgasmia, and erectile impairment.
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative Drug Management (&ldquo;Going for Op&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Recommendation:</strong> <strong>Continue perioperatively.</strong>
                </li>
                <li>
                  <strong>Discontinuation Syndrome:</strong> Abrupt withdrawal triggers a debilitating syndrome (dizziness, electric shock sensations/paresthesias, nausea, insomnia, agitation, and flu-like symptoms), particularly with paroxetine due to its short elimination half-life.
                </li>
                <li>
                  <strong>Bleeding Vigilance:</strong> Note the additive bleeding risks when co-administered with NSAIDs, aspirin, or antiplatelet agents. Ensure meticulous surgical haemostasis; routine discontinuation solely for bleeding risk is not recommended.
                </li>
                <li>
                  <strong>Cytochrome P450 Inhibition:</strong> SSRIs (especially fluoxetine and paroxetine) are potent inhibitors of <strong>CYP2D6</strong> and other CYP enzymes. They elevate plasma concentrations of co-administered drugs metabolized by these pathways (e.g., beta-blockers, antiarrhythmics, warfarin, benzodiazepines).
                </li>
                <li>
                  <strong>Avoid Serotonergic Precipitant Drugs:</strong> Strictly avoid co-administration of <strong>tramadol</strong>, <strong>pethidine</strong>, <strong>dextromethorphan</strong>, and <strong>linezolid</strong> due to the danger of precipitating life-threatening <strong>Serotonin Syndrome</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2C */}
        <div id="ad-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Serotonin-Norepinephrine Reuptake Inhibitors (SNRIs)
          </h5>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Dual, concentration-dependent inhibitors of both the <strong>serotonin transporter (SERT)</strong> and <strong>noradrenaline transporter (NET)</strong> at the presynaptic terminal, without significant antagonist activity at histaminergic, muscarinic, or adrenergic receptors.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Venlafaxine</strong>, <strong>Duloxetine</strong>, <strong>Desvenlafaxine</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Cardiovascular:</strong> <strong>Dose-dependent systemic hypertension</strong> and sustained resting tachycardia (driven by systemic noradrenergic stimulation).
                </li>
                <li>
                  <strong>General:</strong> Resembles SSRIs (nausea, insomnia, sexual dysfunction, SIADH-induced hyponatraemia, diaphoresis, and discontinuation syndrome).
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative Drug Management (&ldquo;Going for Op&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Recommendation:</strong> <strong>Continue perioperatively.</strong>
                </li>
                <li>
                  <strong>Haemodynamic Monitoring:</strong> Anticipate labile intraoperative blood pressure and ensure tight blood pressure control, as pre-existing drug-induced hypertension may complicate surgical stimulation.
                </li>
                <li>
                  <strong>Serotonin Syndrome Precaution:</strong> Avoid serotonergic opioids (pethidine, tramadol) and linezolid.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2D */}
        <div id="ad-sec-2d" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Monoamine Oxidase Inhibitors (MAOIs)
          </h5>
          <p>
            Primarily indicated for treatment-resistant depression, severe panic disorder, or refractory phobias.
          </p>
          <ul className="list-disc pl-5 space-y-4">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Inhibit the <strong>monoamine oxidase (MAO)</strong> flavoenzymes bound to outer mitochondrial membranes in presynaptic nerve terminals, liver, and gut mucosa.
                </li>
                <li>
                  Inhibition blocks the oxidative deamination and degradation of biogenic amines, resulting in massive cytosolic accumulation and vesicular overflow of active neurotransmitters into the synaptic cleft.
                </li>
                <li>
                  <strong>Isoforms:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>MAO-A:</strong> Preferentially metabolizes <strong>serotonin (5-HT)</strong>, <strong>noradrenaline (NA)</strong>, and <strong>adrenaline</strong>.
                    </li>
                    <li>
                      <strong>MAO-B:</strong> Preferentially metabolizes non-polar aromatic amines such as <strong>phenylethylamine</strong> and benzylamine.
                    </li>
                    <li>
                      <strong>Both isoforms</strong> metabolize <strong>dopamine</strong> and dietary <strong>tyramine</strong>.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Subclassification &amp; Examples:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-2">
                <li>
                  <strong>Irreversible, Non-Selective (MAO-A &amp; MAO-B) Inhibitors:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>Form permanent, covalent chemical bonds with the catalytic enzyme site.</li>
                    <li>
                      Hydrazine derivatives: <strong>Phenelzine</strong>, <strong>Isocarboxazid</strong>.
                    </li>
                    <li>
                      Non-hydrazine derivative (exhibits direct amphetamine-like central stimulant actions): <strong>Tranylcypromine</strong>.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Reversible Inhibitor of MAO-A (RIMA):</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Selectively and reversibly binds MAO-A; high substrate concentrations (such as dietary tyramine) can displace the drug, significantly attenuating the risk of malignant hypertensive crisis.
                    </li>
                    <li>
                      Example: <strong>Moclobemide</strong>.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Selective MAO-B Inhibitors:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      Selectively inhibits MAO-B at therapeutic doses; spares intestinal MAO-A tyramine degradation.
                    </li>
                    <li>
                      Example: <strong>Selegiline</strong>, <strong>Rasagiline</strong> (predominantly anti-Parkinsonian agents).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Antimicrobial with Reversible MAOI Properties:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Linezolid</strong> (oxazolidinone antibiotic) possesses non-selective MAOI activity and can trigger severe serotonergic crises when combined with reuptake inhibitors.
                    </li>
                  </ul>
                </li>
              </ol>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Orthostatic hypotension (the most common cardiovascular effect; historically utilized as antihypertensives).
                </li>
                <li>CNS excitation, motor agitation, tremors, and profound suppression of REM sleep.</li>
                <li>Hepatotoxicity (peculiar to hydrazine derivatives like phenelzine).</li>
                <li>Inhibition of plasma pseudocholinesterase (prolonging the duration of suxamethonium).</li>
                <li>
                  <strong>The &ldquo;Cheese Reaction&rdquo; (Hypertensive Crisis):</strong> Ingestion of dietary <strong>tyramine</strong> (aged cheeses, red wine, fava beans, yeast extracts like Marmite/Bovril, pickled herring). Intestinal and hepatic first-pass breakdown of tyramine by MAO is blocked; systemic tyramine displaces huge quantities of stored noradrenaline from peripheral sympathetic nerve terminals, precipitating <strong>malignant hypertension, intracranial haemorrhage, and myocardial infarction</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Perioperative Drug Management (&ldquo;Going for Op&rdquo;):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  <strong>Elective Surgery Decision:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Classic Irreversible MAOIs (Phenelzine, Tranylcypromine):</strong> Historically, guidelines mandated stopping therapy for <strong>14 to 21 days (2 to 3 weeks)</strong> prior to elective surgery to permit de novo synthesis of mitochondrial enzyme reserves. However, abrupt cessation carries a severe risk of psychiatric relapse and suicide. Modern practice recommends <strong>continuing the MAOI</strong> under modified, highly vigilant anaesthetic techniques in close consultation with the patient&apos;s psychiatrist, reserving gradual withdrawal solely for select high-risk procedures.
                    </li>
                    <li>
                      <strong>RIMAs (Moclobemide):</strong> Discontinue <strong>24 hours prior</strong> to elective surgery; enzyme activity normalizes within one day.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Sympathomimetic Strategy:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Indirect-acting sympathomimetics (e.g., ephedrine, metaraminol) are ABSOLUTELY CONTRAINDICATED.</strong> They trigger catastrophic vesicular dumping of accumulated catecholamines, causing fatal hypertensive crises and ventricular fibrillation.
                    </li>
                    <li>
                      <strong>Direct-acting vasopressors (e.g., phenylephrine, noradrenaline):</strong> Permissible, but must be titrated with extreme caution at <strong>vastly reduced starting doses (10–20% of normal)</strong> due to chronic denervation adrenoceptor supersensitivity.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Opioid Rules:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Pethidine (meperidine), tramadol, and dextromethorphan are ABSOLUTELY CONTRAINDICATED.</strong>
                    </li>
                    <li>
                      Morphine, fentanyl, alfentanil, and remifentanil are safe, although MAOIs inhibit hepatic microsomal enzymes and may moderately prolong opioid duration.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Neuromuscular Blockers:</strong> MAOIs inhibit plasma cholinesterase; anticipate prolonged paralysis if suxamethonium is administered. Avoid pancuronium (vagolytic and stimulates catecholamine release).
                </li>
                <li>
                  <strong>General Anaesthesia:</strong> Volatile agents cause exaggerated blood pressure drops; titrate induction and maintenance carefully. Benzodiazepine premedication is useful to blunt sympathetic surges.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2E */}
        <div id="ad-sec-2e" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            E. Atypical Antidepressants &amp; Receptor Modulators
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Noradrenergic and Specific Serotonergic Antidepressants (NaSSA) / Tetracyclics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism:</strong> Antagonizes <strong>presynaptic inhibitory <MathTex tex="\alpha_2" />-adrenoceptors</strong>, abolishing negative feedback and enhancing the exocytotic release of both noradrenaline and 5-HT. Concurrently antagonizes post-synaptic <MathTex tex="5\text{-HT}_2" /> and <MathTex tex="5\text{-HT}_3" /> receptors and <MathTex tex="H_1" /> histamine receptors.
                </li>
                <li>
                  <strong>Examples:</strong> <strong>Mirtazapine</strong>, <strong>Mianserin</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> Marked sedation and somnolence (especially at lower doses due to <MathTex tex="H_1" /> blockade), increased appetite, and weight gain. Minimal anticholinergic or cardiovascular instability.
                </li>
                <li>
                  <strong>Perioperative Management:</strong> Continue perioperatively. Anticipate prolonged postoperative sedation if sedating premedications or opioids are co-administered.
                </li>
              </ul>
            </li>
            <li>
              <strong>Norepinephrine-Dopamine Reuptake Inhibitors (NDRI):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism:</strong> Selectively inhibits neuronal reuptake of dopamine and noradrenaline with no serotonergic action.
                </li>
                <li>
                  <strong>Example:</strong> <strong>Bupropion</strong> (also prescribed for smoking cessation).
                </li>
                <li>
                  <strong>Side Effects:</strong> Dose-dependent reduction in seizure threshold (contraindicated in patients with seizure disorders or bulimia), dry mouth, insomnia.
                </li>
                <li>
                  <strong>Perioperative Management:</strong> Continue perioperatively; avoid proconvulsant anaesthetic adjuncts.
                </li>
              </ul>
            </li>
            <li>
              <strong>Serotonin Antagonist and Reuptake Inhibitors (SARI):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism:</strong> Combines <MathTex tex="5\text{-HT}_{2A}" /> receptor antagonism with weak SERT inhibition.
                </li>
                <li>
                  <strong>Example:</strong> <strong>Trazodone</strong>.
                </li>
                <li>
                  <strong>Side Effects:</strong> Marked sedation, postural hypotension, risk of priapism.
                </li>
                <li>
                  <strong>Perioperative Management:</strong> Continue perioperatively; monitor for additive hypotensive effects under general or neuraxial anaesthesia.
                </li>
              </ul>
            </li>
            <li>
              <strong>Mood Stabilizer: Lithium:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism:</strong> Alters phosphoinositide signaling cascades and promotes serotonin release.
                </li>
                <li>
                  <strong>Anaesthetic Implications:</strong> Reduces minimum alveolar concentration (MAC) of volatile agents and <strong>prolongs the duration of action of both depolarizing and non-depolarizing neuromuscular blocking drugs</strong>.
                </li>
                <li>
                  <strong>Perioperative Management:</strong> Narrow therapeutic index (0.6–1.0 mmol/L). Toxicity is precipitated by dehydration, sodium depletion, and drugs that reduce renal lithium excretion (NSAIDs, thiazide/loop diuretics, ACE inhibitors). <strong>Discontinue 24 to 72 hours prior to major surgery</strong>; monitor serum levels and restart only once euvolemia and renal function are confirmed.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="ad-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Table
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Antidepressant Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Representative Drug</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Transporter Target</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Off-Target Receptor Affinity</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Sedation Potential</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Anticholinergic Load</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Haemodynamic Impact</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pre-Op Withholding Rule</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">TCA (Tertiary)</td>
                <td className="p-3.5">Amitriptyline</td>
                <td className="p-3.5">SERT <MathTex tex="\ge" /> NET</td>
                <td className="p-3.5"><MathTex tex="M_1, H_1, \alpha_1," /> fast <MathTex tex="\text{Na}^+" /></td>
                <td className="p-3.5 font-mono">++++</td>
                <td className="p-3.5 font-mono">++++</td>
                <td className="p-3.5">Postural hypotension, arrhythmias, QRS/QT widening</td>
                <td className="p-3.5 font-semibold">Continue</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">TCA (Secondary)</td>
                <td className="p-3.5">Nortriptyline</td>
                <td className="p-3.5">NET <MathTex tex=">" /> SERT</td>
                <td className="p-3.5">Mild <MathTex tex="M_1, H_1, \alpha_1" /></td>
                <td className="p-3.5 font-mono">++</td>
                <td className="p-3.5 font-mono">++</td>
                <td className="p-3.5">Mild orthostasis, lower dysrhythmia risk</td>
                <td className="p-3.5 font-semibold">Continue</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">SSRI</td>
                <td className="p-3.5">Fluoxetine</td>
                <td className="p-3.5">SERT (Selective)</td>
                <td className="p-3.5">Minimal / Negligible</td>
                <td className="p-3.5 font-mono">Nil / +</td>
                <td className="p-3.5 font-mono">Nil / +</td>
                <td className="p-3.5">Variable heart rate, orthostasis; QTc prolongation</td>
                <td className="p-3.5 font-semibold">Continue</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">SNRI</td>
                <td className="p-3.5">Venlafaxine</td>
                <td className="p-3.5">SERT + NET</td>
                <td className="p-3.5">Negligible</td>
                <td className="p-3.5 font-mono">+</td>
                <td className="p-3.5 font-mono">Nil</td>
                <td className="p-3.5">Dose-dependent systemic hypertension</td>
                <td className="p-3.5 font-semibold">Continue</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">MAOI (Classic)</td>
                <td className="p-3.5">Phenelzine</td>
                <td className="p-3.5">None (MAO-A &amp; B block)</td>
                <td className="p-3.5">None (indirect monoamine surge)</td>
                <td className="p-3.5 font-mono">++</td>
                <td className="p-3.5 font-mono">+</td>
                <td className="p-3.5">Orthostatic hypotension; Malignant Hypertensive Crisis</td>
                <td className="p-3.5">Continue with caution OR stop <strong>2–3 weeks</strong></td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">RIMA</td>
                <td className="p-3.5">Moclobemide</td>
                <td className="p-3.5">None (Reversible MAO-A)</td>
                <td className="p-3.5">None</td>
                <td className="p-3.5 font-mono">Nil / +</td>
                <td className="p-3.5 font-mono">Nil</td>
                <td className="p-3.5">Minimal orthostasis, safe with tyramine</td>
                <td className="p-3.5">Stop <strong>24 hours</strong> pre-op</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">NaSSA</td>
                <td className="p-3.5">Mirtazapine</td>
                <td className="p-3.5">None (<MathTex tex="\alpha_2" /> antagonist)</td>
                <td className="p-3.5">Potent <MathTex tex="H_1, 5\text{-HT}_2, 5\text{-HT}_3" /></td>
                <td className="p-3.5 font-mono">++++</td>
                <td className="p-3.5 font-mono">Nil</td>
                <td className="p-3.5">Minimal (weight gain, appetite stimulation)</td>
                <td className="p-3.5 font-semibold">Continue</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER EXAM PITFALLS */}
      <section id="ad-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls and Tips Summary
        </h4>
        <p>
          Examiner reports from primary and conjoint anaesthetic examinations repeatedly identify major errors on psychotropic pharmacology. Ensure you review these specific distinctions:
        </p>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Failing to Distinguish the Two Distinct Forms of MAOI–Pethidine Interaction
          </h5>
          <p>
            Examiner reports specifically highlight that candidates fail to delineate the two completely different clinical presentations of this lethal drug interaction:
          </p>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Type 1 (Excitatory / Serotonergic Reaction):</strong>
              <ul className="list-disc pl-5 mt-1">
                <li>
                  <strong>Mechanism:</strong> Pethidine (meperidine) has intrinsic <strong>serotonin reuptake inhibitor (SERT blockade)</strong> activity. When co-administered with an MAOI, central serotonergic transmission surges uncontrollably, precipitating <strong>hyperpyrexia, motor rigidity, agitation, myoclonus, ocular clonus, labile blood pressure, convulsions, coma, and cardiovascular collapse (Serotonin Syndrome)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Type 2 (Depressive Reaction):</strong>
              <ul className="list-disc pl-5 mt-1">
                <li>
                  <strong>Mechanism:</strong> MAOIs inhibit hepatic cytochrome P450 microsomal enzymes that clear pethidine. This causes massive, toxic accumulation of free parent drug, resulting in <strong>profound respiratory depression, severe hypotension, and prolonged coma</strong>.
                </li>
              </ul>
            </li>
          </ol>
          <ul className="list-disc pl-5 pt-1">
            <li>
              <strong>Safe Analgesic Alternatives:</strong> <strong>Morphine, fentanyl, alfentanil, and remifentanil</strong> are not primary SERT blockers and can be safely titrated with caution. <strong>Tramadol, tapentadol, and dextromethorphan are strictly contraindicated</strong> due to potent monoamine reuptake inhibition.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Choice of Sympathomimetic Vasopressors in MAOI Therapy
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Indirect-Acting Agents (e.g., Ephedrine, Metaraminol):</strong> <strong>ABSOLUTELY CONTRAINDICATED.</strong> Because MAO is blocked, intraneuronal vesicular stores of catecholamines are massive. Indirect agents displace these supranormal stores into the synapse, triggering <strong>catastrophic, uncontrolled hypertensive crises and lethal dysrhythmias</strong>.
            </li>
            <li>
              <strong>Direct-Acting Agents (e.g., Phenylephrine, Noradrenaline):</strong> Permissible, but candidates frequently lose marks by omitting that <strong>doses must be drastically reduced (titrated starting at 10–20% of standard doses)</strong>. Chronic disruption of endogenous monoaminergic firing induces post-synaptic <strong>denervation supersensitivity / adrenoceptor upregulation</strong>, producing exaggerated hypertensive spikes if normal bolus doses are delivered.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. The Hunter Diagnostic Criteria for Serotonin Syndrome
          </h5>
          <p>
            Serotonin syndrome is an adverse, predictable drug-interaction toxidrome (not an idiosyncratic reaction).
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Hunter Decision Rules (Gold Standard Clinical Criteria):</strong> The patient must be taking a serotonergic agent <strong>AND</strong> fulfill one of the following diagnostic criteria:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>Spontaneous clonus</li>
                <li>Inducible clonus PLUS agitation or diaphoresis</li>
                <li>Ocular clonus PLUS agitation or diaphoresis</li>
                <li>Tremor PLUS hyperreflexia</li>
                <li>Hypertonia PLUS pyrexia (&gt;38°C) PLUS ocular or inducible clonus</li>
              </ol>
            </li>
            <li>
              <strong>Key Differentiating Feature in Exams:</strong> Serotonin syndrome is characterized by <strong>hyperreflexia and marked clonus</strong> with a rapid onset (hours), whereas Neuroleptic Malignant Syndrome (NMS) features <strong>&ldquo;lead-pipe&rdquo; rigidity, hyporeflexia, and an insidious onset over days to weeks</strong>.
            </li>
            <li>
              <strong>Treatment:</strong> Discontinue serotonergic agents, provide supportive care/active cooling, administer benzodiazepines for sedation, and consider the <MathTex tex="5\text{-HT}_2" /> antagonist <strong>cyproheptadine</strong> in severe cases.
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Management of Acute TCA Overdose
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Cardinal ECG Indicators:</strong> <strong>QRS duration &gt;100 ms (0.10 s)</strong> predicts seizure risk; <strong>QRS &gt;160 ms (0.16 s)</strong> strongly predicts life-threatening ventricular arrhythmias, accompanied by terminal rightward axis deviation (prominent <MathTex tex="R" /> wave in aVR <MathTex tex=">3\text{ mm}" />).
            </li>
            <li>
              <strong>Definitive Treatment:</strong> <strong>Intravenous Sodium Bicarbonate (8.4% <MathTex tex="\text{NaHCO}_3" />)</strong>, given as <MathTex tex="1\text{–}2\text{ mmol/kg}" /> IV boluses, targeting an arterial pH of <strong>7.45 to 7.55</strong>.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Dual Mechanism of Action:</strong>
                  <ol className="list-decimal pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Systemic Alkalinisation:</strong> Drives the basic TCA molecule into its uncharged, unionized base form, dramatically decreasing its affinity for and promoting detachment from the cardiac fast <MathTex tex="\text{Na}^+" /> channel pore.
                    </li>
                    <li>
                      <strong>Extracellular Sodium Loading:</strong> Increases the transmembrane sodium concentration gradient, overcoming competitive channel blockade.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Fatal Exam Error:</strong> Never suggest Class Ia (procainamide) or Class Ic (flecainide) antiarrhythmics—they exacerbate sodium channel block.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Preoperative Continuation vs. Cessation Decisions
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>SSRIs / SNRIs:</strong> Continue throughout the perioperative period. The risk of acute SSRI discontinuation syndrome (nausea, insomnia, dizziness, paresthesias/head zaps) and worsening depressive illness outweighs surgical bleeding concerns.
            </li>
            <li>
              <strong>Classic MAOIs:</strong> State clearly that while traditional guidelines recommended a <strong>14- to 21-day washout period</strong>, modern consensus emphasizes continuing therapy in consultation with the treating psychiatrist to avoid catastrophic depressive relapse and suicide.
            </li>
            <li>
              <strong>RIMAs (Moclobemide):</strong> Discontinue <strong>24 hours prior</strong> to elective surgery.
            </li>
          </ul>
        </div>

        {/* High-Yield Mnemonics */}
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-6 sm:p-8 space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            High-Yield Mnemonics for Viva Voce
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>TCA Toxicity Triad: The &ldquo;3 Cs&rdquo;:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Convulsions</strong> (Neurotoxicity via GABA antagonism and central receptor blockade).
                </li>
                <li>
                  <strong>Coma</strong> (Profound CNS depression).
                </li>
                <li>
                  <strong>Cardiac dysrhythmias</strong> (Fast <MathTex tex="\text{Na}^+" /> channel blockade <MathTex tex="\rightarrow" /> wide QRS, VT, VF).
                </li>
              </ul>
            </li>
            <li>
              <strong>Classic Anticholinergic Spectrum (TCA Off-Target Burden):</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  &ldquo;Blind as a bat (mydriasis), Dry as a bone (anhidrosis, dry mouth), Red as a beet (cutaneous vasodilation), Hot as a hare (hyperthermia), Mad as a hatter (delirium), Full as a flask (urinary retention)&rdquo;.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AntidepressantsPyqSection />
    </div>
  );
}
