import React, { useEffect, useRef } from 'react';
import katex from 'katex';

interface MathTexProps {
  tex: string;
}

function MathTex({ tex }: MathTexProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: false,
    });
  }, [tex]);

  return <span ref={ref} className="inline-block" />;
}

export function SympathomimeticDrugsSection() {
  return (
    <section id="sym-sec-8" className="scroll-mt-6 space-y-8">
      <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
        8. Key Sympathomimetic Drugs
      </h4>

      {/* 1. Adrenaline */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          1. Adrenaline (Epinephrine)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Naturally occurring catecholamine</strong>; endogenous hormone synthesized and stored within the chromaffin cells of the adrenal medulla.
              </li>
              <li>Direct-acting sympathomimetic amine.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                Direct, non-selective agonist at <strong><MathTex tex="\alpha_1, \alpha_2, \beta_1, \beta_2" /></strong> (and <MathTex tex="\beta_3" />) adrenoceptors.
              </li>
              <li>
                <em>Dose-Dependent Receptor Profile:</em> At lower infusion rates (0.01–0.05 <MathTex tex="\mu\text{g/kg/min}" />), <strong><MathTex tex="\beta_2" /> and <MathTex tex="\beta_1" /> actions predominate</strong>; at higher infusion rates (&gt;0.1 <MathTex tex="\mu\text{g/kg/min}" />), <strong><MathTex tex="\alpha_1" />-mediated vasoconstrictor actions override <MathTex tex="\beta_2" /> vasodilation</strong>.
              </li>
              <li>
                <em>Cellular Signal Transduction:</em>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong><MathTex tex="\beta_1 / \beta_2" /> (<MathTex tex="G_s" />-coupled):</strong> Stimulates membrane-bound adenylyl cyclase <MathTex tex="\rightarrow" /> <MathTex tex="\uparrow" /> intracellular <strong>cyclic AMP (cAMP)</strong> <MathTex tex="\rightarrow" /> activates <strong>protein kinase A (PKA)</strong>. In cardiac myocytes, PKA phosphorylates <MathTex tex="\text{Ca}_v1.2" /> L-type calcium channels, ryanodine receptors, and phospholamban (positive inotropy and lusitropy). In bronchial smooth muscle, PKA inactivates myosin light-chain kinase (MLCK), stimulating bronchodilation.
                  </li>
                  <li>
                    <strong><MathTex tex="\alpha_1" /> (<MathTex tex="G_q" />-coupled):</strong> Activates phospholipase C-<MathTex tex="\beta" /> (PLC) <MathTex tex="\rightarrow" /> hydrolyses <MathTex tex="\text{PIP}_2" /> into <strong><MathTex tex="\text{IP}_3" /> and diacylglycerol (DAG)</strong> <MathTex tex="\rightarrow" /> releases calcium from the sarcoplasmic reticulum, driving arteriolar and venular smooth muscle contraction.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Cardiac Arrest (ALS Algorithm):</strong> <strong>1 mg IV/IO</strong> (10 mL of 1:10,000 solution) every 3–5 minutes (after the 3rd shock in shockable rhythms; immediately in non-shockable rhythms).
              </li>
              <li>
                <strong>Anaphylaxis (First-Line IM):</strong> Adult dose <strong>0.5 mg IM (0.5 mL of 1:1,000)</strong> anterolateral thigh; paediatric: &lt;6 years = 0.15 mg, 6–12 years = 0.3 mg, &gt;12 years = 0.5 mg.
              </li>
              <li>
                <strong>Inotropic / Vasopressor Infusion:</strong> <strong>0.01 to 0.1 <MathTex tex="\mu\text{g/kg/min}" /></strong> IV titrated centrally.
              </li>
              <li>
                <strong>Upper Airway Stridor / Croup:</strong> 1 mL of 1:1,000 adrenaline made up to 5 mL with normal saline nebulized.
              </li>
              <li>
                <strong>Local Anaesthetic Adjunct:</strong> Added at concentrations of <strong>1:200,000 (5 <MathTex tex="\mu\text{g/mL}" />)</strong> to reduce systemic absorption and prolong block duration.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapid cellular clearance via <strong>Uptake 1 (neuronal / NET)</strong> and <strong>Uptake 2 (extraneuronal)</strong>.
              </li>
              <li>
                Inactivated sequentially by <strong>Catechol-<MathTex tex="O" />-Methyltransferase (COMT)</strong> (principally in liver and kidneys) and <strong>mitochondrial Monoamine Oxidase (MAO)</strong> to <strong>metadrenaline</strong> and ultimately <strong>3-methoxy-4-hydroxymandelic acid (Vanillylmandelic Acid, VMA)</strong>.
              </li>
              <li>Metabolites are conjugated to glucuronide/sulfates and excreted in urine (&gt;90%).</li>
              <li>
                <strong>Elimination Half-Life:</strong> Approximately <strong>1 to 2 minutes</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Potent augmentation of myocardial contractility (positive inotropy), heart rate (positive chronotropy), and conduction velocity.</li>
              <li>Marked bronchodilation and stabilization of mast cell membranes (attenuating release of histamine and leukotrienes).</li>
              <li>Restoration of systemic perfusion pressure in shock and anaphylaxis.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Cardiovascular:</em> Tachycardia, severe hypertension, myocardial ischaemia/angina (due to marked elevation in <MathTex tex="\text{MVO}_2" />), ventricular dysrhythmias, and extravasation tissue necrosis.
              </li>
              <li>
                <em>Metabolic:</em> <strong>Hyperglycaemia</strong> (<MathTex tex="\alpha_2" /> inhibition of insulin release, <MathTex tex="\beta_2" /> stimulation of glucagon release and hepatic glycogenolysis), <strong>hyperlactataemia</strong> (accelerated aerobic glycolysis), and initial transient hyperkalaemia followed by prolonged <strong>hypokalaemia</strong> (<MathTex tex="\beta_2" />-mediated stimulation of <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pumps).
              </li>
              <li>
                <em>Renal &amp; Uterine:</em> Decreased renal blood flow by up to 40% and reduced uterine blood flow.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Inhalational Anaesthetics (Halothane, Isoflurane):</strong> Sensitizes myocardium to catecholamine-induced ventricular dysrhythmias; total infiltrated dose should not exceed 1 <MathTex tex="\mu\text{g/kg}" /> over 10–30 min with halothane or 3 <MathTex tex="\mu\text{g/kg}" /> with isoflurane.
              </li>
              <li>
                <strong>Non-Selective <MathTex tex="\beta" />-Blockers (Propranolol):</strong> Unopposed <MathTex tex="\alpha_1" />-vasoconstriction precipitates catastrophic hypertensive crisis with severe reflex bradycardia.
              </li>
              <li>
                <strong>Tricyclic Antidepressants (TCAs) &amp; Cocaine:</strong> Block Uptake-1 (NET), leading to supranormal synaptic adrenaline accumulation and malignant hypertension.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 2. Noradrenaline */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          2. Noradrenaline (Norepinephrine)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Naturally occurring catecholamine</strong>; the primary postganglionic neurotransmitter of the sympathetic nervous system.
              </li>
              <li>Direct-acting sympathomimetic amine (with minor indirect action).</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                Potent, selective agonist at <strong><MathTex tex="\alpha_1" /> and <MathTex tex="\alpha_2" /> adrenoceptors</strong>, with modest activity at <strong><MathTex tex="\beta_1" /> adrenoceptors</strong> and <strong>negligible activity at <MathTex tex="\beta_2" /> adrenoceptors</strong> (<MathTex tex="\alpha_1 > \alpha_2 > \beta_1 \gg \beta_2" />).
              </li>
              <li>
                <em>Cellular Signal Transduction:</em>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong><MathTex tex="\alpha_1" /> (<MathTex tex="G_q" />):</strong> Drives the <MathTex tex="\text{PLC} \rightarrow \text{IP}_3/\text{DAG} \rightarrow \text{Ca}^{2+}" /> cascade in vascular smooth muscle, producing intense arteriolar and venous vasoconstriction.
                  </li>
                  <li>
                    <strong><MathTex tex="\beta_1" /> (<MathTex tex="G_s" />):</strong> Activates adenylyl cyclase <MathTex tex="\rightarrow \uparrow" /> cAMP in myocardium, providing modest intrinsic positive inotropic support that is often masked clinically by vagal reflex baroreceptor stimulation.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>First-Line Vasopressor in Septic, Distributive, and Vasoplegic Shock:</strong> Administered strictly via a central venous catheter.
              </li>
              <li>
                <strong>Dosing:</strong> Initiated at <strong>0.01 to 0.05 <MathTex tex="\mu\text{g/kg/min}" /></strong>, titrated according to target Mean Arterial Pressure (MAP <MathTex tex="\ge 65\text{ mmHg}" />) up to 0.5–1.0 <MathTex tex="\mu\text{g/kg/min}" /> in refractory shock.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Terminated rapidly by <strong>neuronal reuptake (Uptake 1, 75–80%)</strong> via NET.
              </li>
              <li>
                <strong>Pulmonary Clearance:</strong> Uniquely, <strong>up to 25% of circulating noradrenaline is extracted and cleared in a single pass across the pulmonary capillary bed</strong>.
              </li>
              <li>
                Metabolised by <strong>mitochondrial MAO</strong> in neuronal cytoplasm and extraneuronal <strong>COMT</strong> (liver, kidneys, vascular endothelium) to <strong>normetadrenaline</strong> and <strong>vanillylmandelic acid (VMA)</strong>.
              </li>
              <li>
                Elimination half-life: <strong>0.5 to 2.4 minutes</strong>; clearance 28–100 mL/min/kg.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapid elevation of <strong>Systemic Vascular Resistance (SVR)</strong>, diastolic blood pressure, and MAP.
              </li>
              <li>Venoconstriction increases venous return (mean systemic filling pressure), maintaining cardiac preload without driving excessive tachycardia.</li>
              <li>Coronary blood flow is preserved or augmented secondary to elevated aortic root diastolic perfusion pressure and metabolic coronary vasodilation.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Reflex Bradycardia:</em> Marked elevation in afterload triggers carotid and aortic baroreceptors, producing compensatory vagal bradycardia that may lower cardiac output.
              </li>
              <li>
                <em>Excessive Vasoconstriction:</em> Severe splanchnic, renal, and peripheral digital ischaemia (acrocyanosis, digital necrosis) in underfilled patients.
              </li>
              <li>
                <em>Extravasation:</em> Intense local <MathTex tex="\alpha_1" />-vasoconstriction causes ischaemic blanching, ulceration, and full-thickness cutaneous gangrene (antidote: local infiltration of phentolamine 5–10 mg).
              </li>
              <li>
                <em>Uterine Hypoperfusion:</em> Causes uterine arterial vasoconstriction, fetal bradycardia, and asphyxia.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Monoamine Oxidase Inhibitors (MAOIs):</strong> Exaggerated pressor response due to impaired enzymatic degradation.
              </li>
              <li>
                <strong>Tricyclic Antidepressants (TCAs):</strong> Blockade of NET produces dramatic, unpredictable pressor surges.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 3. Dopamine */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          3. Dopamine
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Naturally occurring catecholamine</strong>; immediate biochemical precursor to noradrenaline and an essential central neurotransmitter.
              </li>
              <li>Direct- and indirect-acting sympathomimetic amine.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <p className="mt-1">Dose-dependent agonist acting across three distinct receptor systems:</p>
            <ol className="list-decimal pl-5 mt-1 space-y-1">
              <li>
                <strong>Low Dose (1–5 <MathTex tex="\mu\text{g/kg/min}" /> - &ldquo;Renal / Dopaminergic Dose&rdquo;):</strong> Agonist at vascular <strong><MathTex tex="D_1" /> receptors</strong> (coupled to <MathTex tex="G_s" /> <MathTex tex="\rightarrow" /> <MathTex tex="\uparrow" /> cAMP), causing vasodilation in renal, mesenteric, coronary, and cerebral arterial beds. (Stimulation of presynaptic <strong><MathTex tex="D_2" /> receptors</strong> [<MathTex tex="G_i" />] inhibits noradrenaline exocytosis).
              </li>
              <li>
                <strong>Intermediate Dose (5–10 <MathTex tex="\mu\text{g/kg/min}" /> - &ldquo;Inotropic / <MathTex tex="\beta" /> Dose&rdquo;):</strong> Stimulates cardiac <strong><MathTex tex="\beta_1" /> adrenoceptors</strong> (both directly and via indirect release of noradrenaline from sympathetic varicosities) <MathTex tex="\rightarrow" /> positive inotropy and chronotropy.
              </li>
              <li>
                <strong>High Dose (&gt;10–15 <MathTex tex="\mu\text{g/kg/min}" /> - &ldquo;Vasopressor / <MathTex tex="\alpha" /> Dose&rdquo;):</strong> Overriding stimulation of vascular <strong><MathTex tex="\alpha_1" /> adrenoceptors</strong> <MathTex tex="\rightarrow" /> generalised systemic vasoconstriction and elevated SVR.
              </li>
            </ol>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Low Cardiac Output &amp; Cardiogenic Shock:</strong> <strong>5 to 15 <MathTex tex="\mu\text{g/kg/min}" /></strong> IV infusion titrated to response.
              </li>
              <li>
                <em>The &ldquo;Renal Dose&rdquo; Fallacy:</em> Clinical trials have demonstrated that low-dose dopamine (1–3 <MathTex tex="\mu\text{g/kg/min}" />) does <strong>not</strong> protect against acute kidney injury or reduce mortality; any observed diuresis is primarily mediated by tubular natriuresis and elevated cardiac output rather than selective renal protection.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Conversion to Noradrenaline:</strong> Approximately <strong>25% of an administered dose is taken up into sympathetic storage vesicles and converted directly to noradrenaline</strong> via dopamine <MathTex tex="\beta" />-hydroxylase.
              </li>
              <li>
                Remaining drug is rapidly metabolised in liver, kidneys, and plasma by <strong>MAO and COMT</strong> into <strong>3,4-dihydroxyphenylacetic acid (DOPAC)</strong> and <strong>homovanillic acid (HVA)</strong>.
              </li>
              <li>Metabolites are excreted in urine as sulfate/glucuronide conjugates.</li>
              <li>
                Elimination half-life: <strong>~2 to 3 minutes</strong>; duration of clinical action 10 minutes.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Augmentation of cardiac output, stroke volume, and arterial blood pressure in decompensated heart failure and shock.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Cardiovascular:</em> Tachycardia, severe tachyarrhythmias (atrial fibrillation, premature ventricular contractions, ventricular tachycardia), angina, and elevated pulmonary vascular resistance.
              </li>
              <li>
                <em>Endocrine &amp; Immunological Suppression:</em> Potent suppression of anterior pituitary hormone exocytosis: markedly <strong>depresses prolactin, thyroid-stimulating hormone (TSH), and growth hormone</strong>, aggravating the &ldquo;sick euthyroid&rdquo; syndrome in critical illness.
              </li>
              <li>
                <em>Blunted Ventilatory Drive:</em> Directly suppresses carotid body chemoreceptor sensitivity to arterial hypoxaemia.
              </li>
              <li>
                <em>Gastrointestinal:</em> Triggers nausea and vomiting via <strong><MathTex tex="D_2" /> receptor stimulation in the chemoreceptor trigger zone (CTZ)</strong>; delays gastric emptying.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>MAO Inhibitors:</strong> Catastrophic potentiation of cardiovascular effects; dopamine dose must be reduced to &lt;10% of normal.
              </li>
              <li>
                <strong>Halogenated Volatile Anaesthetics:</strong> Potentiates ventricular dysrhythmias.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 4. Dobutamine */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          4. Dobutamine
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Synthetic catecholamine</strong>; chemically synthesized as a racemic mixture of <MathTex tex="(+)" /> and <MathTex tex="(-)" /> enantiomers.
              </li>
              <li>Direct-acting inotrope.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                <strong>Receptor Stereoisomer Dynamics:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong><MathTex tex="(+)\text{-Enantiomer}:" /></strong> Potent, selective <strong><MathTex tex="\beta_1" /> agonist</strong> and moderate <strong><MathTex tex="\beta_2" /> agonist</strong>; exhibits competitive <strong><MathTex tex="\alpha_1" />-antagonist</strong> properties.
                  </li>
                  <li>
                    <strong><MathTex tex="(-)\text{-Enantiomer}:" /></strong> Potent <strong><MathTex tex="\alpha_1" /> agonist</strong> and mild <MathTex tex="\beta_1" /> agonist.
                  </li>
                </ul>
              </li>
              <li>
                <em>Net Clinical Pharmacodynamic Result:</em> The <MathTex tex="\alpha_1" />-agonist and <MathTex tex="\alpha_1" />-antagonist effects cancel each other out, leaving <strong>potent, predominant cardiac <MathTex tex="\beta_1" /> stimulation (positive inotropy)</strong> accompanied by mild vascular <strong><MathTex tex="\beta_2" />-mediated afterload reduction (vasodilation)</strong>.
              </li>
              <li>
                <em>Cellular Signal Transduction:</em> <MathTex tex="G_s" />-mediated adenylyl cyclase activation <MathTex tex="\rightarrow \uparrow" /> cAMP <MathTex tex="\rightarrow" /> PKA activation <MathTex tex="\rightarrow \uparrow" /> trans-sarcolemmal <MathTex tex="\text{Ca}^{2+}" /> influx.
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Decompensated Acute Heart Failure, Cardiogenic Shock, Post-Cardiac Surgery Low Cardiac Output States:</strong> Continuous IV infusion of <strong>2.5 to 20 <MathTex tex="\mu\text{g/kg/min}" /></strong>.
              </li>
              <li>
                <strong>Dobutamine Stress Echocardiography:</strong> Incremental stepped infusions (up to 40 <MathTex tex="\mu\text{g/kg/min}" /> <MathTex tex="\pm" /> atropine) to identify viable ischaemic myocardium.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapidly metabolised in the liver, erythrocytes, and vascular tissues by <strong>COMT</strong> to the inactive metabolite <strong>3-<MathTex tex="O" />-methyldobutamine</strong>, which subsequently undergoes glucuronidation.
              </li>
              <li>Metabolites are excreted in urine (70%) and faeces (20%).</li>
              <li>
                Elimination half-life: <strong>~2 minutes</strong>; steady-state achieved within 8–10 minutes.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Marked increase in <strong>stroke volume and cardiac output</strong>.
              </li>
              <li>Reduces left-ventricular end-diastolic pressure (LVEDP) and pulmonary capillary wedge pressure (PCWP) with minimal change or slight reduction in SVR.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Tachycardia, ventricular ectopy, and ventricular arrhythmias (significantly less arrhythmogenic than dopamine or isoprenaline, but risks remain elevated at &gt;10 <MathTex tex="\mu\text{g/kg/min}" />).</li>
              <li>
                Can precipitate <strong>systemic hypotension</strong> in hypovolaemic patients due to unmasked <MathTex tex="\beta_2" />-vasodilation.
              </li>
              <li>Pharmacodynamic tolerance / receptor downregulation with prolonged infusions (&gt;48–72 hours).</li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Concurrent <MathTex tex="\beta" />-Blocker Therapy:</strong> Antagonizes dobutamine&apos;s inotropic response, leaving unopposed <MathTex tex="(-)\text{-isomer } \alpha_1" />-vasoconstriction, precipitating acute SVR elevation and heart failure decompensation.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 5. Isoproterenol */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          5. Isoproterenol (Isoprenaline)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Synthetic catecholamine</strong>; <MathTex tex="N" />-isopropyl-substituted analogue of noradrenaline.
              </li>
              <li>Direct-acting, pure <MathTex tex="\beta" />-adrenoceptor agonist.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Potent, non-selective agonist at <strong><MathTex tex="\beta_1" /> and <MathTex tex="\beta_2" /> adrenoceptors</strong>, possessing <strong>virtually zero <MathTex tex="\alpha" />-adrenoceptor activity</strong>.
              </li>
              <li>
                <em>Cellular Signal Transduction:</em> Robust activation of the <MathTex tex="G_s \rightarrow \text{adenylyl cyclase} \rightarrow \text{cAMP} \rightarrow \text{PKA}" /> cascade in both nodal/myocardial tissues (<MathTex tex="\beta_1" />) and vascular/bronchial smooth muscle (<MathTex tex="\beta_2" />).
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Severe Symptomatic Bradycardia / Complete Heart Block:</strong> Temporary pharmacological bridge while awaiting transvenous pacemaker insertion: IV infusion of <strong>0.5 to 10 <MathTex tex="\mu\text{g/min}" /></strong> (0.01–0.15 <MathTex tex="\mu\text{g/kg/min}" />) titrated to target ventricular rate.
              </li>
              <li>
                <strong>Torsades de Pointes:</strong> Overdrive pacing agent to shorten ventricular repolarization (APD) and eliminate pause-dependent triggered early afterdepolarizations.
              </li>
              <li>
                <strong>Post-Cardiac Transplantation:</strong> First-line chronotrope for the denervated heart (which does not respond to atropine).
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Inactivated primarily by <strong>COMT</strong> in the liver and kidneys to <strong>3-<MathTex tex="O" />-methylisoprenaline</strong>.
              </li>
              <li>Poor substrate for MAO; completely resistant to neuronal Uptake 1 (NET).</li>
              <li>Excreted renally as sulfate conjugates and unchanged drug.</li>
              <li>
                Elimination half-life: <strong>~2 to 5 minutes</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Intense positive chronotropy (increases SA nodal rate, AV nodal conduction velocity, and pacemaker automaticity) and positive inotropy.</li>
              <li>Potent bronchodilation.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Profound Vasodilation &amp; Hypotension:</em> Widespread <MathTex tex="\beta_2" />-arteriolar vasodilation markedly drops SVR and diastolic blood pressure.
              </li>
              <li>
                <em>Myocardial Ischaemia (&ldquo;Coronary Steal&rdquo; &amp; Oxygen Mismatch):</em> Marked tachycardia shortens diastolic filling time, while reduced diastolic blood pressure collapses coronary perfusion pressure, occurring simultaneously with a massive surge in <MathTex tex="\text{MVO}_2" />.
              </li>
              <li>
                <em>Malignant Tachydysrhythmias:</em> High incidence of atrial fibrillation, ventricular ectopy, and ventricular fibrillation.
              </li>
              <li>
                <em>Ventilation-Perfusion Mismatch:</em> Blunts hypoxic pulmonary vasoconstriction (HPV), worsening intrapulmonary shunting.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Halothane / Volatiles:</strong> Synergistic arrhythmogenicity provoking intractable ventricular fibrillation.
              </li>
              <li>
                <strong><MathTex tex="\beta" />-Adrenoceptor Blockers:</strong> Competitive mutual antagonism.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 6. Ephedrine */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          6. Ephedrine
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Synthetic non-catecholamine</strong>; plant alkaloid (derived from <em>Ephedra sinica</em>).
              </li>
              <li>
                <strong>Mixed-acting sympathomimetic amine</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                <em>Dual Mechanism of Action:</em>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>
                    <strong>Indirect Action (Dominant):</strong> Enters presynaptic sympathetic nerve varicosities via Uptake 1, displacing stored <strong>noradrenaline from neurosecretory vesicles into the synaptic cleft</strong>, while competitively inhibiting MAO and NET.
                  </li>
                  <li>
                    <strong>Direct Action:</strong> Binds directly to and stimulates <strong><MathTex tex="\alpha_1, \alpha_2, \beta_1, \beta_2" /></strong> (and <MathTex tex="\beta_3" /> on adipocytes) adrenoceptors.
                  </li>
                </ol>
              </li>
              <li>
                <em>Isomerism:</em> Possesses two chiral carbons yielding four stereoisomers; <strong>only the <MathTex tex="L(-)" />-erythro-isomer is clinically active</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Hypotension from Spinal, Epidural, or General Anaesthesia:</strong> Titrated IV boluses of <strong>3 to 9 mg</strong> every 3–4 minutes (maximum cumulative dose: <strong>30 mg</strong>).
              </li>
              <li>
                <strong>Nasal Decongestant:</strong> 0.5–1% topical nasal drops or 30 mg oral tablets.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Resistance to Enzymes:</em> Lacks phenolic hydroxyl groups (completely resistant to COMT) and possesses an <MathTex tex="\alpha" />-methyl group (sterically hinders MAO).
              </li>
              <li>
                <strong>Renal Excretion:</strong> <strong>60% to 65% is excreted completely unchanged in the urine</strong>.
              </li>
              <li>
                Minor hepatic metabolism via <MathTex tex="N" />-demethylation to <strong>phenylpropanolamine (norephedrine)</strong> and oxidative deamination to benzoic acid.
              </li>
              <li>
                Elimination half-life: <strong>3 to 6 hours</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Balanced elevation of systolic and diastolic blood pressure, heart rate, cardiac output, and stroke volume.</li>
              <li>Ideal for post-neuraxial hypotension accompanied by relative maternal/patient bradycardia.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Tachyphylaxis (Acute Tolerance):</em> Progressively declining haemodynamic response upon repeated administration due to <strong>acute exhaustion and depletion of finite presynaptic noradrenaline vesicle pools</strong>.
              </li>
              <li>
                <em>Tachyarrhythmias:</em> Supraventricular tachycardia, palpitations, ventricular ectopy.
              </li>
              <li>
                <em>CNS Stimulation:</em> Insomnia, restlessness, tremors, anxiety (crosses blood-brain barrier).
              </li>
              <li>
                <em>Urinary Retention:</em> Bladder sphincter contraction and detrusor relaxation.
              </li>
              <li>
                <em>Obstetric Fetal Acidosis:</em> Readily crosses the placenta, stimulating fetal <MathTex tex="\beta" />-receptors to accelerate fetal metabolism, lipolysis, and oxygen consumption, producing a <strong>lower umbilical artery pH and higher base deficit compared to phenylephrine</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Monoamine Oxidase Inhibitors (MAOIs):</strong> Absolute contraindication; triggers explosive release of supra-accumulated vesicular noradrenaline, precipitating <strong>fatal hyperpyrexic hypertensive crisis and intracranial haemorrhage</strong>.
              </li>
              <li>
                <strong>Oxytocic Drugs (Ergometrine):</strong> Synergistic vasoconstriction causing severe hypertensive crisis.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 7. Phenylephrine */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          7. Phenylephrine
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Synthetic non-catecholamine</strong>; phenylethylamine derivative lacking a 4-hydroxyl group.
              </li>
              <li>
                <strong>Direct-acting, pure <MathTex tex="\alpha_1" />-adrenoceptor agonist</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Selective agonist at post-synaptic <strong><MathTex tex="\alpha_1" /> adrenoceptors</strong>.
              </li>
              <li>
                <strong>Zero affinity for <MathTex tex="\beta" />-adrenoceptors</strong> at therapeutic concentrations.
              </li>
              <li>
                <em>Cellular Signal Transduction:</em> Couples to <MathTex tex="G_q" /> proteins <MathTex tex="\rightarrow" /> stimulates phospholipase C (PLC) <MathTex tex="\rightarrow" /> <MathTex tex="\uparrow \text{IP}_3/\text{DAG}" /> <MathTex tex="\rightarrow" /> mobilizes sarcoplasmic reticulum <MathTex tex="\text{Ca}^{2+}" />, inducing robust arteriolar vasoconstriction.
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>First-Line Vasopressor for Spinal Anaesthesia Hypotension in Obstetrics (LSCS):</strong> Intermittent IV boluses of <strong>50 to 100 <MathTex tex="\mu\text{g}" /></strong> or continuous IV infusion of <strong>25 to 100 <MathTex tex="\mu\text{g/min}" /></strong>.
              </li>
              <li>
                <strong>Surgical Hypotension Associated with Vasodilation / General Anaesthesia:</strong> Bolus 50–100 <MathTex tex="\mu\text{g}" /> IV.
              </li>
              <li>
                <strong>Topical Nasal Decongestant &amp; Mydriatic:</strong> 0.25–1% nasal drops / 2.5–10% ophthalmic solution.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Lacks the 4-hydroxyl group; thus completely resistant to COMT.</li>
              <li>
                Metabolised by <strong>intestinal mucosal and hepatic Monoamine Oxidase (MAO)</strong> to phenolic conjugates and deaminated metabolites.
              </li>
              <li>
                Elimination half-life: <strong>~2 to 3 hours</strong>; duration of IV bolus action is <strong>5 to 10 minutes</strong> due to rapid tissue redistribution.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapid, predictable increase in <strong>Systemic Vascular Resistance (SVR)</strong>, systolic, diastolic, and Mean Arterial Pressure.
              </li>
              <li>Maintains uteroplacental perfusion pressure during elective Caesarean delivery without driving fetal hypermetabolism.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Baroreceptor-Mediated Reflex Bradycardia:</em> Pure arteriolar vasoconstriction elevates MAP without stimulating cardiac <MathTex tex="\beta_1" /> receptors, triggering profound vagal reflex discharge and <strong>depressing cardiac output</strong>.
              </li>
              <li>
                <em>Elevated Left-Ventricular Afterload:</em> May precipitate acute left ventricular failure, pulmonary oedema, or subendocardial ischaemia in patients with underlying cardiac dysfunction.
              </li>
              <li>
                <em>Uterine &amp; Renal Blood Flow Reduction:</em> High doses cause uterine and renal artery vasoconstriction.
              </li>
              <li>
                <em>Extravasation:</em> Local ischaemic necrosis.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>MAO Inhibitors:</strong> Impairs phenylephrine clearance, vastly exaggerating and prolonging its pressor profile.
              </li>
              <li>
                <strong>Pre-Existing <MathTex tex="\beta" />-Blockade:</strong> Concurrent administration leads to extreme reflex bradycardia, heart block, and profound afterload-induced left-ventricular decompensation.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 8. Vasopressin */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          8. Vasopressin (Arginine Vasopressin / ADH)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Endogenous nonapeptide neurohypophyseal hormone</strong> (synthesized in the supraoptic and paraventricular nuclei of the hypothalamus; stored and released from the posterior pituitary).
              </li>
              <li>
                <strong>Non-adrenergic, receptor-mediated vasopressor</strong> and antidiuretic agent.
              </li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <p className="mt-1">Acts via three distinct G-protein coupled vasopressin receptors and vascular oxytocin receptors:</p>
            <ol className="list-decimal pl-5 mt-1 space-y-1.5">
              <li>
                <strong><MathTex tex="V_1" /> Receptors (<MathTex tex="V_{1a}" /> - Vascular Smooth Muscle):</strong> Coupled to <strong><MathTex tex="G_q" /></strong> <MathTex tex="\rightarrow" /> activates PLC <MathTex tex="\rightarrow" /> <MathTex tex="\uparrow \text{IP}_3/\text{DAG} \rightarrow \uparrow" /> intracellular ionized calcium <MathTex tex="\rightarrow" /> <strong>potent arteriolar vasoconstriction</strong>. (Also closes ATP-sensitive <MathTex tex="\text{K}^+" /> channels and blunts inducible nitric oxide synthase [iNOS] expression).
              </li>
              <li>
                <strong><MathTex tex="V_2" /> Receptors (Renal Basolateral Collecting Ducts &amp; Endothelium):</strong> Coupled to <strong><MathTex tex="G_s" /></strong> <MathTex tex="\rightarrow" /> stimulates adenylyl cyclase <MathTex tex="\rightarrow \uparrow" /> cAMP <MathTex tex="\rightarrow" /> induces exocytotic translocation and insertion of <strong>Aquaporin-2 water channels</strong> into the apical luminal membrane, promoting antidiuresis and water reabsorption. Endothelial <MathTex tex="V_2" /> activation stimulates exocytosis of Weibel-Palade bodies, releasing <strong>von Willebrand Factor (vWF) and Factor VIII</strong>.
              </li>
              <li>
                <strong><MathTex tex="V_3" /> Receptors (<MathTex tex="V_{1b}" /> - Anterior Pituitary):</strong> Couples to <MathTex tex="G_q" /> to stimulate <strong>corticotropin (ACTH) release</strong>.
              </li>
              <li>
                <strong>Oxytocin-Type Receptors:</strong> Stimulates endothelial nitric oxide synthase, mediating mild vasodilation in selected pulmonary and coronary beds.
              </li>
            </ol>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Refractory Septic, Distributive, and Post-Bypass Vasoplegic Shock:</strong> Continuous IV infusion of <strong>0.01 to 0.04 units/min</strong> (fixed, non-titrated infusion to restore vascular tone without provoking digital ischaemia).
              </li>
              <li>
                <strong>Cranial Diabetes Insipidus (DI):</strong> 1 to 4 units IM/SC once daily (or synthetic Desmopressin [DDAVP] 1–4 <MathTex tex="\mu\text{g}" /> IV/SC).
              </li>
              <li>
                <strong>Bleeding Oesophageal Varices:</strong> Terlipressin 1–2 mg IV every 4–6 hours.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapidly hydrolysed and cleaved by circulating and tissue <strong>vasopressinases (aminopeptidases and endopeptidases)</strong> in the liver and kidneys.
              </li>
              <li>
                Elimination half-life: <strong>10 to 20 minutes</strong> (short duration requires continuous infusion).
              </li>
              <li>Approximately 65% excreted unchanged in urine.</li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Restores vascular tone and MAP in profound catecholamine-refractory, acidotic vasoplegia.</li>
              <li>Selective pulmonary vasodilation via oxytocin-receptor-mediated NO release.</li>
              <li>Marked reduction in polyuria and urinary concentration in cranial DI.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Ischaemic Complications:</em> High doses provoke intense splanchnic, mesenteric, cutaneous, and myocardial vasoconstriction, risking <strong>bowel necrosis, myocardial infarction, and peripheral digital gangrene</strong>.
              </li>
              <li>
                <em>Water Intoxication:</em> Excessive water reabsorption causing dilutional hyponatraemia and cerebral oedema.
              </li>
              <li>
                <em>Platelet Aggregation:</em> Thromboembolic phenomena.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Catecholamine-Sparing Effect:</strong> Reverses vasoplegia and restores vascular sensitivity to noradrenaline and adrenaline, allowing dramatic dose reductions of concurrent adrenergic infusions.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 9. Milrinone */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          9. Milrinone
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Selective Type-III Phosphodiesterase (PDE3) Inhibitor</strong>; bipyridine derivative.
              </li>
              <li>Non-adrenergic inodilator (positive inotrope and balanced vasodilator).</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                Selectively binds to and inhibits <strong>Phosphodiesterase Isoenzyme 3 (PDE3)</strong>, the primary enzyme responsible for the hydrolytic degradation of cyclic AMP into 5&apos;-AMP in cardiac and vascular smooth muscle.
              </li>
              <li>
                <em>Tissue-Specific Dual Action:</em>
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>
                    <strong>In Myocardium:</strong> Halts cAMP degradation <MathTex tex="\rightarrow \uparrow" /> intracellular cAMP <MathTex tex="\rightarrow" /> activates PKA <MathTex tex="\rightarrow" /> enhances <MathTex tex="\text{Ca}^{2+}" /> influx via <MathTex tex="\text{Ca}_v1.2" /> channels during systole (<strong>positive inotropy</strong>). Crucially, PKA phosphorylates phospholamban, accelerating <MathTex tex="\text{Ca}^{2+}" /> sequestration into the sarcoplasmic reticulum during diastole (<strong>positive lusitropy</strong>).
                  </li>
                  <li>
                    <strong>In Vascular Smooth Muscle:</strong> Elevated cAMP stimulates extrusion of cytosolic calcium and inactivates MLCK <MathTex tex="\rightarrow" /> <strong>profound systemic arteriolar vasodilation (afterload reduction), venous dilation (preload reduction), and pulmonary vasodilation</strong>.
                  </li>
                </ol>
              </li>
              <li>
                <em>Bypasses <MathTex tex="\beta" />-Adrenoceptors:</em> Exerts full inotropic and lusitropic efficacy <strong>even in the presence of complete <MathTex tex="\beta" />-adrenoceptor down-regulation or concurrent <MathTex tex="\beta" />-blocker administration</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Acute Decompensated Heart Failure, Low Cardiac Output Post-Cardiopulmonary Bypass, and Right Ventricular Failure with Pulmonary Hypertension:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <em>Loading Dose:</em> <strong>50 <MathTex tex="\mu\text{g/kg}" /> IV infused slowly over 10 to 30 minutes</strong> (frequently omitted or reduced in ICU practice to avoid precipitous hypotension).
                  </li>
                  <li>
                    <em>Continuous Maintenance Infusion:</em> <strong>0.375 to 0.75 <MathTex tex="\mu\text{g/kg/min}" /></strong> IV titrated to haemodynamic response.
                  </li>
                </ul>
              </li>
              <li>
                <em>Renal Dose Adjustment:</em> Clearance is directly proportional to creatinine clearance; dose must be reduced by 50–75% in severe renal impairment.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Renal Elimination:</strong> <strong>83% to 85% of an administered dose is excreted unchanged in the urine</strong> via active tubular secretion and glomerular filtration.
              </li>
              <li>
                12% undergoes hepatic conjugation to an inactive <MathTex tex="O" />-glucuronide metabolite.
              </li>
              <li>Plasma protein binding: 70–80%; volume of distribution: 0.38–0.45 L/kg.</li>
              <li>
                Elimination half-life: <strong>2.3 to 2.4 hours</strong> (prolonged up to 6–10 hours in renal failure).
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Significant elevation in <strong>stroke volume, cardiac index, and cardiac output without a proportional surge in myocardial oxygen consumption (<MathTex tex="\text{MVO}_2" />)</strong> (because reduced ventricular afterload and wall stress offset inotropic oxygen costs).
              </li>
              <li>
                Marked reduction in <strong>Pulmonary Vascular Resistance (PVR)</strong>, offloading the right ventricle.
              </li>
              <li>Improved left-ventricular diastolic compliance and filling (lusitropy).</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Systemic Hypotension:</em> Due to powerful peripheral arteriolar and venous vasodilation.
              </li>
              <li>
                <em>Ventricular Arrhythmias:</em> Increased intracellular calcium can provoke premature ventricular contractions, non-sustained VT, and rarely VF (10–12% incidence).
              </li>
              <li>
                <em>Atrial Conduction:</em> Slightly accelerates AV nodal conduction; can induce rapid ventricular response in pre-existing atrial fibrillation/flutter.
              </li>
              <li>
                <em>Thrombocytopenia:</em> Rare (&lt;0.4%) compared to the older bipyridine amrinone.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Adrenaline / Noradrenaline / Dobutamine:</strong> Synergistic positive inotropy (catecholamines accelerate cAMP generation via adenylyl cyclase, while milrinone halts its degradation via PDE3).
              </li>
              <li>
                <strong>Hypotensive Vasodilators:</strong> Additive, profound hypotension when co-administered with nitrates or volatile anaesthetics.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 10. Levosimendan */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          10. Levosimendan
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Calcium-Sensitizing Inodilator</strong>; propanedinitrile derivative.
              </li>
              <li>Non-adrenergic inotropic agent.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <p className="mt-1">
              <em>Dual / Triple Mechanism of Action:</em>
            </p>
            <ol className="list-decimal pl-5 mt-1 space-y-1.5">
              <li>
                <strong>Calcium Sensitization of Myocardial Filaments:</strong> Selectively binds to the amino-terminal domain of <strong>cardiac Troponin C (TnC)</strong> in a <strong>calcium-dependent manner</strong> (binding occurs only during systole when intracellular <MathTex tex="[\text{Ca}^{2+}]" /> is high). It stabilizes the calcium-induced conformational change of TnC and prolongs actin-myosin cross-bridge duration, <strong>increasing myocardial contractility WITHOUT increasing intracellular ionized calcium concentrations</strong>. (During diastole, as cytosolic <MathTex tex="[\text{Ca}^{2+}]" /> drops, levosimendan dissociates from TnC, <strong>preserving normal diastolic relaxation</strong>).
              </li>
              <li>
                <strong>ATP-Sensitive Potassium (<MathTex tex="\text{K}_{\text{ATP}}" />) Channel Opening:</strong> Opens <MathTex tex="\text{K}_{\text{ATP}}" /> channels on vascular smooth muscle, promoting potassium efflux, membrane hyperpolarization, and profound <strong>arteriolar, coronary, and venous vasodilation</strong> (reducing both preload and afterload).
              </li>
              <li>
                <strong>Mitochondrial <MathTex tex="\text{K}_{\text{ATP}}" /> Activation:</strong> Protects cardiomyocytes against ischaemia-reperfusion injury, conferring significant <strong>myocardial preconditioning and anti-stunning properties</strong>.
              </li>
              <li>
                <em>Minor Action:</em> Weak, concentration-dependent inhibition of PDE3 at high doses.
              </li>
            </ol>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Acute Decompensated Heart Failure (Cardiogenic Shock, Post-Cardiac Surgery Stunned Myocardium, Acute Exacerbation of Severe Ischaemic Cardiomyopathy):</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <em>Loading Dose:</em> <strong>6 to 12 <MathTex tex="\mu\text{g/kg}" /> IV infused over 10 minutes</strong> (frequently omitted in ICU practice due to risk of hypotension).
                  </li>
                  <li>
                    <em>Continuous Infusion:</em> <strong>0.05 to 0.2 <MathTex tex="\mu\text{g/kg/min}" /></strong> administered as a single, finite <strong>24-hour infusion</strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Plasma protein binding: <strong>97% to 98%</strong> to albumin; volume of distribution: 0.2 L/kg.
              </li>
              <li>
                <strong>Unique Elimination Kinetics &amp; Active Metabolite:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>95% is metabolised rapidly in the liver to inactive cysteine conjugates.</li>
                  <li>
                    Crucially, <strong>5% is excreted into the intestine, reduced by enteric bacteria to aminophenylpyridazinone (OR-1855), reabsorbed into plasma, and acetylated by hepatic <MathTex tex="N" />-acetyltransferase into the active metabolite OR-1896</strong>.
                  </li>
                  <li>
                    <strong>OR-1896</strong> possesses identical haemodynamic, calcium-sensitizing, and <MathTex tex="\text{K}_{\text{ATP}}" /> channel-opening properties to the parent drug.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Prolonged Duration of Action:</strong> While parent levosimendan has a half-life of <strong>~1 hour</strong>, the active metabolite <strong>OR-1896 has an elimination half-life of 70 to 80 hours</strong>, producing sustained haemodynamic improvement and clinical benefits that <strong>persist for 7 to 10 days after stopping the 24-hour infusion</strong>.
              </li>
              <li>Excreted in urine and faeces.</li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Dose-dependent increase in <strong>stroke volume and cardiac output with NO increase in myocardial oxygen consumption (<MathTex tex="\text{MVO}_2" />) or ATP expenditure</strong>.
              </li>
              <li>Reduces SVR, pulmonary capillary wedge pressure, and pulmonary vascular resistance.</li>
              <li>Anti-stunning and anti-apoptotic cardioprotective effects.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>Hypotension and reflex tachycardia (vasodilation).</li>
              <li>Headache, nausea, vomiting.</li>
              <li>
                Hypokalaemia (due to <MathTex tex="\text{K}_{\text{ATP}}" /> channel activation driving potassium into cells).
              </li>
              <li>New-onset atrial fibrillation or ventricular ectopy (rare, ~5–8%).</li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Vasopressors (Noradrenaline, Vasopressin):</strong> Often co-administered clinically to counteract peripheral <MathTex tex="\text{K}_{\text{ATP}}" /> vasodilation while preserving levosimendan&apos;s inotropic actions.
              </li>
              <li>
                <strong>Haemodialysis:</strong> Does <strong>not</strong> remove levosimendan or OR-1896.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 11. Methylene Blue */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          11. Methylene Blue (Methylthioninium Chloride)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Synthetic heterocyclic phenothiazine dye</strong> (organic chloride salt).
              </li>
              <li>
                <strong>Endothelial Nitric Oxide / Guanylyl Cyclase Pathway Inhibitor</strong> and biological redox electron carrier.
              </li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <p className="mt-1">
              <em>Dual Therapeutic Cellular Mechanism:</em>
            </p>
            <ol className="list-decimal pl-5 mt-1 space-y-1.5">
              <li>
                <strong>Reversal of Vasoplegia:</strong> Acts as a direct competitive inhibitor of <strong>soluble Guanylyl Cyclase (sGC)</strong> and selectively inhibits <strong>inducible Nitric Oxide Synthase (iNOS)</strong>. This prevents nitric oxide from activating sGC, completely arresting the intracellular generation of <strong>cyclic GMP (cGMP)</strong> in vascular smooth muscle, reversing pathological cGMP-mediated calcium extrusion and restoring intense arteriolar vasoconstrictor tone.
              </li>
              <li>
                <strong>Treatment of Methaemoglobinaemia:</strong> In the presence of <strong>NADPH and erythrocyte glucose-6-phosphate dehydrogenase (G6PD)</strong>, methylene blue is enzymatically reduced by NADPH-methaemoglobin reductase to <strong>leucomethylene blue</strong>. Leucomethylene blue then acts as an electron donor, non-enzymatically transferring an electron to convert toxic <strong>ferric iron (<MathTex tex="\text{Fe}^{3+}" />) back into functional ferrous iron (<MathTex tex="\text{Fe}^{2+}" />)</strong>, restoring normal oxygen-binding capacity to haemoglobin.
              </li>
            </ol>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Refractory Vasoplegic Syndrome (Post-Cardiopulmonary Bypass, Septic Shock, Severe Anaphylaxis Resistant to Catecholamines/Vasopressin):</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    IV bolus of <strong>1.5 to 2 mg/kg administered slowly over 20 to 60 minutes</strong>, followed by an optional continuous infusion of <strong>0.25 to 0.5 mg/kg/hour</strong> for up to 12–24 hours.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Toxic Methaemoglobinaemia (Levels &gt;20–30% or Symptomatic Hypoxia):</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong>1 to 2 mg/kg IV (0.1–0.2 mL/kg of a 1% solution)</strong> infused slowly over 5 minutes; can be repeated once after 60 minutes if cyanosis persists.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapidly reduced in tissues and erythrocytes to <strong>leucomethylene blue</strong>.
              </li>
              <li>
                Clearance is hepatic and renal; <strong>excreted in urine (75%) and bile/faeces as leucomethylene blue and unchanged drug</strong>.
              </li>
              <li>
                Terminal elimination half-life: <strong>~5.25 to 6.5 hours</strong>.
              </li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapid increase in <strong>Systemic Vascular Resistance (SVR)</strong> and Mean Arterial Pressure in vasoplegia refractory to high-dose noradrenaline and vasopressin, dramatically reducing catecholamine requirements.
              </li>
              <li>Rapid reversal of cyanosis and hypoxaemia in acute methaemoglobinaemia.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Artifactual Pulse Oximetry Collapse:</em> Absorbs light at <strong>660 nm</strong> (the exact wavelength used by pulse oximeters to detect deoxygenated haemoglobin); injection triggers a transient, dramatic <strong>false drop in <MathTex tex="\text{SpO}_2" /> (often to ~65–85%)</strong> despite entirely normal arterial <MathTex tex="\text{PaO}_2" />.
              </li>
              <li>
                <em>Chromaturia &amp; Discoloration:</em> Imparts an intense <strong>blue-green discoloration to the urine</strong> and skin, confounding clinical monitoring.
              </li>
              <li>
                <em>Haemolysis &amp; Heinz Body Anaemia:</em> In high doses (&gt;4–7 mg/kg) or in patients with <strong>Glucose-6-Phosphate Dehydrogenase (G6PD) Deficiency</strong>, methylene blue cannot be reduced to leucomethylene blue; it acts as an oxidizing toxin, precipitating <strong>acute intravascular haemolytic anaemia, Heinz bodies, and severe hyperbilirubinaemia</strong> (contraindicated in severe G6PD deficiency).
              </li>
              <li>
                <em>Pulmonary Vasoconstriction:</em> Inhibits pulmonary vascular sGC, potentially increasing pulmonary artery pressure.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Serotonergic Psychiatric Medications (SSRIs, SNRIs, MAOIs, TCAs):</strong> Methylene blue is a <strong>potent, reversible inhibitor of Monoamine Oxidase-A (MAO-A)</strong>. Co-administration with serotonergic agents prevents serotonin breakdown, provoking life-threatening <strong>Serotonin Syndrome / Toxicity</strong> (hyperthermia, autonomic instability, clonus, delirium, neuromuscular rigidity).
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* 12. Calcium */}
      <article className="p-5 sm:p-6 rounded-2xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          12. Calcium (Calcium Chloride vs. Calcium Gluconate)
        </h5>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Drug class:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Essential physiological bivalent inorganic cation / electrolyte</strong>.
              </li>
              <li>Non-adrenergic, direct-acting positive inotrope and membrane stabilizer.</li>
            </ul>
          </li>
          <li>
            <strong>Mechanism of Action:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1.5">
              <li>
                <em>Excitation-Contraction Coupling in Myocardium:</em> Ionized calcium (<MathTex tex="\text{Ca}^{2+}" />) enters cardiac myocytes during <strong>Phase 2 plateau</strong> through voltage-gated L-type calcium channels (<MathTex tex="\text{Ca}_v1.2" />), triggering <strong>Calcium-Induced Calcium Release (CICR)</strong> from the sarcoplasmic reticulum via ryanodine receptors (RyR2). Free cytosolic <MathTex tex="\text{Ca}^{2+}" /> binds to Troponin C, shifting tropomyosin to expose actin-myosin binding sites, driving cross-bridge cycling and <strong>immediate, potent positive inotropy</strong>.
              </li>
              <li>
                <em>Vascular Smooth Muscle Tone:</em> Activates calmodulin-dependent myosin light-chain kinase (MLCK), stimulating <strong>arteriolar vasoconstriction and elevating SVR</strong>.
              </li>
              <li>
                <em>Cardiac Membrane Stabilization in Hyperkalaemia:</em> Hyperkalaemia shifts the resting membrane potential closer to threshold potential, inactivating fast <MathTex tex="\text{Nav}1.5" /> channels. Exogenous calcium <strong>restores the normal trans-sarcolemmal voltage gradient and stabilizes myocardial excitability</strong> without altering serum potassium concentrations.
              </li>
              <li>
                <em>Physiological Antagonism:</em> Competitively antagonizes the toxic actions of magnesium and calcium channel blockers at the motor endplate and sarcolemma.
              </li>
            </ul>
          </li>
          <li>
            <strong>Usage &amp; Dose:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Formulation Equivalence (Crucial Examination Point):</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong>Calcium Chloride (10% Solution):</strong> 10 mL contains <strong>1 g <MathTex tex="\text{CaCl}_2" /></strong>, yielding <strong>6.8 mmol (272 mg / 13.6 mEq) of elemental calcium</strong>. (3 times more concentrated; highly ionised).
                  </li>
                  <li>
                    <strong>Calcium Gluconate (10% Solution):</strong> 10 mL contains <strong>1 g calcium gluconate</strong>, yielding only <strong>2.2 mmol (90 mg / 4.5 mEq) of elemental calcium</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Hyperkalaemia with ECG Changes / Severe Hypermagnesaemia:</strong> <strong>10 mL of 10% Calcium Chloride IV</strong> (via central line) or <strong>10 to 30 mL of 10% Calcium Gluconate IV</strong> infused over 5–10 minutes.
              </li>
              <li>
                <strong>Massive Transfusion-Induced Hypocalcaemia (Citrate Toxicity):</strong> Administer 10 mL calcium gluconate per 2–4 units of packed red blood cells or fresh frozen plasma to maintain ionized calcium <MathTex tex="> 1.0\text{–}1.1\text{ mmol/L}" />.
              </li>
              <li>
                <strong>Post-Cardiopulmonary Bypass Weaning:</strong> 5 to 10 mg/kg calcium chloride IV to restore vascular tone and contractility.
              </li>
            </ul>
          </li>
          <li>
            <strong>Metabolism &amp; Elimination:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Hepatic Dissociation Difference:</em> <strong>Calcium chloride dissociates immediately</strong> in aqueous solution to yield active ionized <MathTex tex="\text{Ca}^{2+}" /> without requiring hepatic metabolism. <strong>Calcium gluconate requires hepatic oxidative biotransformation</strong> to release free ionized calcium (slower onset; blunted in severe hepatic hypoperfusion).
              </li>
              <li>
                Endogenous handling: 99% stored in skeletal hydroxyapatite bone lattice. 50% of plasma calcium is biologically active ionized <MathTex tex="\text{Ca}^{2+}" />; 40% is bound to albumin; 10% is complexed to citrate/phosphate.
              </li>
              <li>Excreted renally via glomerular filtration with &gt;98% tubular reabsorption (tightly regulated by Parathyroid Hormone [PTH] and Calcitriol).</li>
            </ul>
          </li>
          <li>
            <strong>Intended Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                Rapid increase in <strong>myocardial contractility, stroke volume, and arterial blood pressure</strong>.
              </li>
              <li>Immediate reversal of toxic ECG abnormalities in hyperkalaemia (peaked T-waves, PR prolongation, QRS widening).</li>
              <li>Restoration of neuromuscular transmission in hypermagnesaemia.</li>
            </ul>
          </li>
          <li>
            <strong>Side Effects:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <em>Severe Bradycardia &amp; Asystole:</em> Rapid IV injection of calcium chloride triggers profound bradycardia, conduction blocks, and fatal asystolic arrest.
              </li>
              <li>
                <em>Tissue Necrosis &amp; Sloughing:</em> <strong>Calcium chloride is a severe vesicant</strong>; extravasation from peripheral veins leads to intense chemical cellulitis, calcinosis cutis, and full-thickness skin sloughing (must be administered via central venous access or large proximal veins).
              </li>
              <li>
                <em>Coronary &amp; Mesenteric Vasospasm:</em> Acute spikes in ionized calcium induce arterial vasospasm, precipitating myocardial ischaemia.
              </li>
            </ul>
          </li>
          <li>
            <strong>Important Drug Interactions:</strong>
            <ul className="list-disc pl-5 mt-1 space-y-1">
              <li>
                <strong>Digoxin Toxicity (&ldquo;Stone Heart&rdquo;):</strong> Severe hypercalcaemia in a digitalized patient provokes lethal intracellular calcium overload and intractable ventricular fibrillation (calcium was historically contraindicated; if used, infuse with extreme caution).
              </li>
              <li>
                <strong>Calcium Channel Blocker (CCB) Overdose:</strong> Administered in high doses as competitive antidote therapy to overcome competitive L-type channel blockade.
              </li>
              <li>
                <strong>Intravenous Ceftriaxone:</strong> Co-infusion precipitates fatal insoluble <strong>calcium-ceftriaxone crystals</strong> in pulmonary and renal vascular beds (contraindicated).
              </li>
              <li>
                <strong>Sodium Bicarbonate:</strong> Physical incompatibility; precipitates insoluble chalk (calcium carbonate, <MathTex tex="\text{CaCO}_3" />) in IV lines.
              </li>
            </ul>
          </li>
        </ul>
      </article>

      {/* Master Comparative Pharmacology Matrix */}
      <div className="space-y-4 pt-2">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F]">
          Master Comparative Pharmacology Matrix
        </h5>
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold">Drug</th>
                <th className="p-3.5 font-semibold">Primary Functional Classification</th>
                <th className="p-3.5 font-semibold">Dominant Receptor / Cellular Target</th>
                <th className="p-3.5 font-semibold">Primary Haemodynamic Profile</th>
                <th className="p-3.5 font-semibold">Onset &amp; Duration</th>
                <th className="p-3.5 font-semibold">Elimination Pathway</th>
                <th className="p-3.5 font-semibold">Distinctive Toxicity / Exam Flag</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/60 dark:bg-[#171310]/60">
              <tr>
                <td className="p-3.5 font-semibold">Adrenaline</td>
                <td className="p-3.5">Natural Catecholamine</td>
                <td className="p-3.5">
                  <MathTex tex="\beta_1 = \beta_2 > \alpha_1" /> (low) <MathTex tex="\rightarrow \alpha_1" /> (high)
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow\uparrow \text{ CO, } \uparrow \text{ HR, } \uparrow/\downarrow \text{ SVR}" />
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 2\text{ min}" /></strong>
                </td>
                <td className="p-3.5">Neuronal Uptake 1 + Hepatic/Renal COMT/MAO</td>
                <td className="p-3.5 font-semibold">Lactic acidosis, hypokalaemia, hyperglycaemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Noradrenaline</td>
                <td className="p-3.5">Natural Catecholamine</td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\alpha_1 > \alpha_2 > \beta_1 \gg \beta_2" />
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow\uparrow \text{ SVR, } \uparrow \text{ BP, } \leftrightarrow/\downarrow \text{ CO, } \downarrow \text{ HR}" />
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 2\text{ min}" /></strong>
                </td>
                <td className="p-3.5 font-semibold">Uptake 1 (80%) + 25% pulmonary clearance</td>
                <td className="p-3.5 font-semibold">Extravasation gangrene, reflex bradycardia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Dopamine</td>
                <td className="p-3.5">Natural Catecholamine</td>
                <td className="p-3.5">
                  Dose: <MathTex tex="D_1 \rightarrow \beta_1 \rightarrow \alpha_1" />
                </td>
                <td className="p-3.5">
                  <MathTex tex="\uparrow \text{ RBF}" /> (low) <MathTex tex="\rightarrow \uparrow \text{ CO}" /> (med) <MathTex tex="\rightarrow \uparrow \text{ SVR}" /> (high)
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 2\text{ min}" /></strong>
                </td>
                <td className="p-3.5">
                  <strong>25% converted to NA in nerves</strong>; MAO/COMT
                </td>
                <td className="p-3.5 font-semibold">Suppresses TSH/Prolactin/GH; nausea (CTZ)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Dobutamine</td>
                <td className="p-3.5">Synthetic Catecholamine</td>
                <td className="p-3.5">
                  <strong><MathTex tex="\beta_1 > \beta_2 > \alpha_1" /></strong> (racemate)
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow\uparrow \text{ CO, } \uparrow \text{ SV, } \downarrow \text{ SVR, } \downarrow \text{ LVEDP}" />
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 2\text{ min}" /></strong>
                </td>
                <td className="p-3.5">
                  Hepatic COMT to 3-<MathTex tex="O" />-methyldobutamine
                </td>
                <td className="p-3.5 font-semibold">Tachycardia; hypotension in hypovolaemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Isoprenaline</td>
                <td className="p-3.5">Synthetic Catecholamine</td>
                <td className="p-3.5">
                  Pure <strong><MathTex tex="\beta_1 + \beta_2" /></strong> (zero <MathTex tex="\alpha" />)
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow\uparrow\uparrow \text{ HR, } \uparrow \text{ CO, } \downarrow\downarrow \text{ SVR \& DBP}" />
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 2\text{–}5\text{ min}" /></strong>
                </td>
                <td className="p-3.5">Hepatic COMT; resistant to MAO</td>
                <td className="p-3.5 font-semibold">Severe myocardial ischaemia (&ldquo;coronary steal&rdquo;)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Ephedrine</td>
                <td className="p-3.5">Synthetic Non-Catecholamine</td>
                <td className="p-3.5">
                  <strong>Mixed</strong> (indirect NA displacement + <MathTex tex="\alpha/\beta" />)
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow \text{ BP, } \uparrow \text{ HR, } \uparrow \text{ CO, } \uparrow \text{ SVR}" />
                </td>
                <td className="p-3.5">
                  1 min IV; <strong><MathTex tex="t_{1/2} \approx 3\text{–}6\text{ h}" /></strong>
                </td>
                <td className="p-3.5">
                  <strong>65% excreted unchanged in urine</strong>; no COMT/MAO
                </td>
                <td className="p-3.5 font-semibold">Tachyphylaxis (NA depletion); fetal acidosis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Phenylephrine</td>
                <td className="p-3.5">Synthetic Non-Catecholamine</td>
                <td className="p-3.5">
                  Pure <strong><MathTex tex="\alpha_1" /></strong> agonist (zero <MathTex tex="\beta" />)
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow\uparrow \text{ SVR, } \uparrow \text{ BP, } \downarrow\downarrow \text{ HR, } \downarrow \text{ CO}" />
                </td>
                <td className="p-3.5">Rapid; lasts 5–10 min</td>
                <td className="p-3.5">Gut/Hepatic MAO; resistant to COMT</td>
                <td className="p-3.5 font-semibold">Baroreceptor reflex bradycardia; elevated afterload</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Vasopressin</td>
                <td className="p-3.5">Nonapeptide Hormone</td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="V_1" /> (<MathTex tex="G_q" />), <MathTex tex="V_2" /> (<MathTex tex="G_s" />), <MathTex tex="V_3" />, OT-R
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow\uparrow \text{ SVR, } \uparrow \text{ BP, } \downarrow \text{ Urine Output}" />
                </td>
                <td className="p-3.5">
                  Rapid; <strong><MathTex tex="t_{1/2} \approx 10\text{–}20\text{ min}" /></strong>
                </td>
                <td className="p-3.5">Endothelial/Tissue Vasopressinases</td>
                <td className="p-3.5 font-semibold">Splanchnic &amp; digital necrosis; hyponatraemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Milrinone</td>
                <td className="p-3.5">Bipyridine Inodilator</td>
                <td className="p-3.5">
                  Selective <strong>PDE3 Inhibitor</strong> (<MathTex tex="\uparrow" /> cAMP)
                </td>
                <td className="p-3.5 font-semibold">
                  <MathTex tex="\uparrow \text{ CO, } \uparrow \text{ Inotropy/Lusitropy, } \downarrow \text{ SVR/PVR}" />
                </td>
                <td className="p-3.5">
                  5–15 min; <strong><MathTex tex="t_{1/2} \approx 2.4\text{ h}" /></strong>
                </td>
                <td className="p-3.5 font-semibold">83% excreted unchanged by kidneys</td>
                <td className="p-3.5 font-semibold">Hypotension, ventricular arrhythmias</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Levosimendan</td>
                <td className="p-3.5">Calcium-Sensitizing Inodilator</td>
                <td className="p-3.5 font-semibold">
                  Troponin C Sensitizer + <MathTex tex="\text{K}_{\text{ATP}}" /> Opener
                </td>
                <td className="p-3.5">
                  <strong><MathTex tex="\uparrow \text{ CO, } \uparrow \text{ SV, } \downarrow \text{ SVR/PVR}" /></strong> (Zero <MathTex tex="\Delta \text{MVO}_2" />)
                </td>
                <td className="p-3.5 font-semibold">t½ 1 h; active OR-1896 t½ 80 h</td>
                <td className="p-3.5">
                  Gut flora <MathTex tex="\rightarrow" /> OR-1896 <MathTex tex="\rightarrow" /> Urine/Bile
                </td>
                <td className="p-3.5 font-semibold">Prolonged effects (7–10 days); hypokalaemia</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Methylene Blue</td>
                <td className="p-3.5">Phenothiazine Dye</td>
                <td className="p-3.5 font-semibold">sGC Inhibitor + iNOS Inhibitor + Redox</td>
                <td className="p-3.5">
                  <strong><MathTex tex="\uparrow\uparrow \text{ SVR, } \uparrow \text{ MAP}" /></strong> (Reverses vasoplegia)
                </td>
                <td className="p-3.5">
                  Peak 30 min; <strong><MathTex tex="t_{1/2} \approx 5.25\text{ h}" /></strong>
                </td>
                <td className="p-3.5">
                  Reduced to leucomethylene blue <MathTex tex="\rightarrow" /> Renal/Bile
                </td>
                <td className="p-3.5">
                  <strong>False <MathTex tex="\text{SpO}_2" /> drop (~65%); Serotonin Syndrome</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Calcium</td>
                <td className="p-3.5">Inorganic Cation / Ion</td>
                <td className="p-3.5">
                  <strong>Phase 2 Influx <MathTex tex="\rightarrow" /> CICR via RyR2</strong>
                </td>
                <td className="p-3.5">
                  <strong><MathTex tex="\uparrow \text{ Inotropy, } \uparrow \text{ SVR,}" /></strong> Membrane Stabilizer
                </td>
                <td className="p-3.5">Immediate; lasts 15–30 min</td>
                <td className="p-3.5">Bone deposition + Renal tubular reabsorption</td>
                <td className="p-3.5">
                  <strong>Extravasation necrosis (<MathTex tex="\text{CaCl}_2" />); &ldquo;Stone Heart&rdquo;</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
