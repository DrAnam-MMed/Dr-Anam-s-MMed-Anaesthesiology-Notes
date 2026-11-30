import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { DiabetesMellitusPyqSection } from './DiabetesMellitusPyqSection';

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

export function DiabetesMellitusContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">·</span>
          <span>Anaesthesiology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Diabetes mellitus
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="dm-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Pathophysiological &amp; Multisystem Issues
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/5">
                  System / Component
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[40%]">
                  Pathophysiological Mechanism
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[40%]">
                  Perioperative Clinical Implication
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Cardiovascular</td>
                <td className="p-3.5 align-top">
                  Accelerated macrovascular atherosclerosis; microangiopathy; autonomic denervation.
                </td>
                <td className="p-3.5 align-top">
                  2–4&times; higher CAD risk; silent myocardial ischaemia; independent RCRI predictor; early diastolic failure.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Autonomic Nervous System (ANS)</td>
                <td className="p-3.5 align-top">
                  Cardiovascular Autonomic Neuropathy (CAN); degeneration of unmyelinated fibers.
                </td>
                <td className="p-3.5 align-top">
                  Profound post-induction vasoplegia; blunted response to ephedrine/atropine; impaired thermoregulation.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Airway &amp; Musculoskeletal</td>
                <td className="p-3.5 align-top">
                  Non-enzymatic glycosylation of collagen; abnormal intermolecular cross-linking.
                </td>
                <td className="p-3.5 align-top">
                  &ldquo;Stiff Joint Syndrome&rdquo; (cheiroarthropathy); restricted atlanto-occipital/TMJ extension; difficult laryngoscopy.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Gastrointestinal</td>
                <td className="p-3.5 align-top">
                  Visceral autonomic neuropathy affecting vagal motor supply to the stomach.
                </td>
                <td className="p-3.5 align-top">
                  Gastroparesis diabeticorum; gastric stasis; unreliable fasting; pulmonary aspiration risk.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Renal</td>
                <td className="p-3.5 align-top">
                  Glomerulosclerosis, microalbuminuria, hyperfiltration, reduced nephron reserve.
                </td>
                <td className="p-3.5 align-top">
                  High risk for perioperative Acute Kidney Injury (AKI); impaired drug clearance; hyperkalaemia risk.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Metabolic &amp; Immune</td>
                <td className="p-3.5 align-top">
                  Insulinopenia; counter-regulatory hormone surge (glucagon, cortisol, catecholamines).
                </td>
                <td className="p-3.5 align-top">
                  Impaired neutrophil phagocytosis; high surgical site infection (SSI); life-threatening DKA / HHS.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Cardiovascular System: Silent Ischaemia &amp; Cardiomyopathy
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Accelerated Atherosclerosis:</strong> Diabetes confers a{' '}
              <strong>two- to fourfold increased risk of coronary artery disease (CAD)</strong>. The risk of myocardial infarction (MI) in a diabetic patient without clinically evident CAD matches that of a non-diabetic patient with a prior MI. In patients with co-existing CAD and diabetes, 10-year mortality approaches 70%.
            </li>
            <li>
              <strong>Silent Myocardial Ischaemia:</strong> Visceral afferent sensory neuropathy disrupts cardiac nociceptive pathways, causing myocardial ischaemia to present{' '}
              <strong>without classical angina pectoris</strong>, manifesting instead as unexplained intraoperative hypotension, diaphoresis, dyspnea, nausea, or new-onset arrhythmias.
            </li>
            <li>
              <strong>Risk Stratification:</strong> Preoperative insulin requirement represents an independent variable in{' '}
              <strong>Lee&rsquo;s Revised Cardiac Risk Index (RCRI)</strong>. Diabetics also develop a distinct{' '}
              <strong>microangiopathic cardiomyopathy</strong> manifesting as early diastolic dysfunction, which progresses to heart failure even without epicardial coronary artery occlusion.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Autonomic Nervous System: Cardiovascular Autonomic Neuropathy (CAN)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Pathophysiology:</strong> Chronic hyperglycemia induces microvascular ischaemia and oxidative stress in unmyelinated autonomic nerve fibers, affecting up to 40% of diabetics.
            </li>
            <li>
              <strong>Clinical Implications:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Refractory Vasoplegia:</strong> Loss of compensatory sympathetic vasoconstriction causes profound, sudden hypotension upon induction of general anaesthesia or initiation of neuraxial blockade.
                </li>
                <li>
                  <strong>Pharmacodynamic Blunting:</strong> Denervation renders cardiovascular responses blunted to indirect-acting sympathomimetics (e.g., ephedrine) and anticholinergics (atropine), requiring{' '}
                  <strong>direct-acting <MathTex tex="\alpha" />-agonists (e.g., phenylephrine, noradrenaline)</strong>.
                </li>
                <li>
                  <strong>Thermoregulatory Impairment:</strong> Loss of peripheral vasomotor control increases susceptibility to perioperative hypothermia.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Airway &amp; Musculoskeletal System: Diabetic Stiff Joint Syndrome
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Pathophysiology:</strong> Long-standing chronic hyperglycemia leads to non-enzymatic glycosylation of tissue proteins and abnormal cross-linking of type I collagen in periarticular connective tissue.
            </li>
            <li>
              <strong>Anesthetic Impact:</strong> Manifests as <strong>diabetic cheiroarthropathy</strong> in 30–40% of patients with long-standing Type 1 DM. Collagen rigidity involves the{' '}
              <strong>cervical spine, atlanto-occipital joint, and temporomandibular joint (TMJ)</strong>, impairing neck extension and mouth opening, leading to high rates of unanticipated difficult direct laryngoscopy.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Gastrointestinal System: Gastroparesis Diabeticorum
          </h5>
          <p>
            Vagal autonomic neuropathy impairs gastric motor function in 25–50% of patients. Gastric emptying is delayed, and{' '}
            <strong>large residual gastric volumes persist despite standard preoperative fasting intervals</strong>, placing the patient at high risk for regurgitation and pulmonary aspiration upon induction and emergence.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. Renal &amp; Immunological Impairment
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Diabetic Nephropathy:</strong> Present in 30–40% of Type 1 and 5–10% of Type 2 diabetics. Progressive glomerulosclerosis reduces baseline glomerular filtration rate (GFR). These patients have precarious renal autoregulation and are susceptible to perioperative Acute Kidney Injury (AKI) precipitated by surgical hypotension, hypovolemia, and nephrotoxic exposures (e.g., radiocontrast dye, aminoglycosides, NSAIDs).
            </li>
            <li>
              <strong>Immune Dysfunction &amp; Wound Healing:</strong> Acute hyperglycemia impairs leukocyte chemotaxis, phagocytosis, and intracellular bactericidal oxidative bursts, predisposing to surgical site infections (SSIs), delayed tissue repair, and dehiscence.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="dm-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Structured Preoperative Assessment
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Targeted History
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Characterization of Diabetes:</strong> Distinguish between{' '}
              <strong>Type 1 DM (absolute insulin deficiency; prone to DKA; mandatory basal insulin)</strong>,{' '}
              <strong>Type 2 DM (insulin resistance/deficiency)</strong>, LADA (latent autoimmune diabetes in adults), pancreatogenic (Type 3c), and Gestational Diabetes.
            </li>
            <li>
              <strong>Glycaemic Stability &amp; Trajectory:</strong> Frequency of home capillary blood glucose (CBG) testing; trends in daily profiles; previous hospitalizations for DKA or Hyperosmolar Hyperglycemic State (HHS); history of{' '}
              <strong>hypoglycemic unawareness</strong> (loss of autonomic warning signs—tremor, palpitations—due to CAN or <MathTex tex="\beta" />-blocker therapy).
            </li>
            <li>
              <strong>Comprehensive Review of Systems:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Cardiovascular:</em> Dyspnea, orthopnea, ankle edema, and functional exercise capacity quantified in{' '}
                  <strong>Metabolic Equivalents (METs)</strong> or the <strong>Duke Activity Status Index (DASI)</strong>.
                </li>
                <li>
                  <em>Autonomic Neuropathy:</em> Postural dizziness, syncopal episodes, diaphoresis patterns, nocturnal diarrhea, and early satiety.
                </li>
                <li>
                  <em>Peripheral Neuropathy:</em> Paresthesias, dysesthesias, or numbness in a &ldquo;glove-and-stocking&rdquo; distribution.{' '}
                  <strong>Pre-existing sensory/motor deficits must be documented prior to any regional anaesthetic technique</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Medication Audit:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>Complete list of oral hypoglycaemics (dose, timing, last taken).</li>
                <li>
                  Exact insulin regimen (rapid-, intermediate-, long-acting, mixed) or use of{' '}
                  <strong>Continuous Subcutaneous Insulin Infusion (CSII / insulin pump)</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Physical Examination
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Airway Examination (Stiff Joint Evaluation):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>The &ldquo;Prayer Sign&rdquo;:</strong> The patient attempts to approximate the palmar surfaces of the phalangeal joints with wrists flexed. An inability to contact the palmar surfaces fully indicates joint rigidity.
                </li>
                <li>
                  <strong>The &ldquo;Tabletop Sign&rdquo;:</strong> The patient places hands flat on a firm surface; if the palmar surface cannot touch the table completely due to contractures, the test is positive.
                </li>
                <li>
                  <em>Airway Metrics:</em> Inter-incisor distance, Mallampati score, thyromental distance, and{' '}
                  <strong>range of motion of the atlanto-occipital and cervical spine</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Cardiovascular &amp; Autonomic Assessment:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Orthostatic Vital Signs:</strong> A drop in systolic BP <MathTex tex="> 20\text{ mmHg}" /> or diastolic BP <MathTex tex="> 10\text{ mmHg}" /> upon standing confirms vasomotor adrenergic failure.
                </li>
                <li>
                  <strong>Resting Heart Rate &amp; Sinus Arrhythmia:</strong> A fixed, resting tachycardia (pulse <MathTex tex="> 90\text{–}100\text{ bpm}" />) with lack of beat-to-beat variability during deep breathing confirms vagal cardiac denervation.
                </li>
                <li>Peripheral vascular assessment (distal pedal pulses, bruits).</li>
              </ul>
            </li>
            <li>
              <strong>Neurological Examination:</strong> Baseline sensory mapping (light touch, pinprick, vibration) in upper and lower extremities to delineate baseline diabetic polyneuropathy.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Laboratory Investigations &amp; Imaging
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Glycaemic Markers:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Glycosylated Haemoglobin (<MathTex tex="\text{HbA}_{1\text{c}}" />):</strong> Reflects average glycaemic control over the past 60–90 days.
                </li>
                <li>
                  <em>Surgical Threshold:</em> Target <strong><MathTex tex="\text{HbA}_{1\text{c}} < 8.5\%\text{ (69 mmol/mol)}" /></strong> prior to elective surgery. Values <MathTex tex="\ge 8.5\%" /> warrant referral to a diabetologist and consideration of postponing elective non-urgent operations to minimize SSI and metabolic crisis risks.
                </li>
                <li>
                  <em>Acute Glycaemia:</em> Point-of-care fasting blood glucose on admission.
                </li>
              </ul>
            </li>
            <li>
              <strong>Renal Profile &amp; Electrolytes:</strong> Serum creatinine, blood urea nitrogen, eGFR, and baseline electrolytes (potassium is critical, as insulin shifts <MathTex tex="\text{K}^+" /> intracellularly).
            </li>
            <li>
              <strong>Acid-Base &amp; Ketone Evaluation:</strong> In any unwell, tachypneic, or hyperglycaemic patient, check{' '}
              <strong>blood <MathTex tex="\beta" />-hydroxybutyrate / blood ketones</strong> (superior to urine dipstick) and perform an{' '}
              <strong>arterial blood gas (ABG)</strong> to assess metabolic acidosis and calculate the anion gap:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\text{Anion Gap} = [\text{Na}^+] - ([\text{Cl}^-] + [\text{HCO}_3^-])" display />
              </div>
              <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                (Hyperglycaemia induces dilutional hyponatremia: <MathTex tex="\text{Corrected Na}^+ = \text{Measured Na}^+ + 1.6 \times \left[\frac{\text{Glucose (mg/dL)} - 100}{100}\right]" /> or <MathTex tex="\text{Measured Na}^+ + 0.3 \times [\text{Glucose (mmol/L)} - 5.5]" />).
              </p>
            </li>
            <li>
              <strong>Cardiopulmonary Imaging &amp; Diagnostics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>12-Lead ECG:</strong> Essential to screen for silent ischaemia (pathological Q waves, ST-segment depression, T-wave inversion), QT interval prolongation, and conduction blocks.
                </li>
                <li>
                  <strong>Transthoracic Echocardiogram (TTE):</strong> Indicated if functional capacity is poor (&lt; 4 METs) or if there are signs of heart failure/murmurs.
                </li>
                <li>
                  <strong>Chest Radiograph (CXR):</strong> Evaluate for cardiomegaly, pulmonary vascular congestion, or occult infection.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="dm-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Perioperative Management Strategy
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Preoperative Medication Adjustments (CPOC, AAGBI &amp; BJA Education Guidelines)
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/4">
                    Drug Class
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                    Perioperative Instruction
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                    Evidence / Exam Mechanism
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    SGLT2 Inhibitors<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Dapagliflozin, Empagliflozin)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Omit 48–72 hours prior to surgery (UK CPOC: 48h; ADA/FDA: 72h).
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>HIGH RISK of Euglycaemic DKA</strong> (normal glucose with profound ketoacidosis).
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Biguanides<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Metformin)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Take as normal day prior; omit on the morning of surgery. Omit 48h if eGFR &lt;50 mL/min or iodinated contrast planned.
                  </td>
                  <td className="p-3.5 align-top">
                    Risk of lactic acidosis if hypoperfusion, sepsis, or IV contrast dye occurs.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Sulfonylureas<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Gliclazide, Glibenclamide)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Omit morning dose on the day of surgery (both OD and BD regimens).
                  </td>
                  <td className="p-3.5 align-top">
                    High risk of prolonged fasting hypoglycemia; impairs ischemic preconditioning.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    GLP-1 Receptor Agonists<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Liraglutide, Semaglutide)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Continue or hold morning dose. High suspicion for residual gastric contents.
                  </td>
                  <td className="p-3.5 align-top">
                    Delays gastric emptying; increases pulmonary aspiration risk even after standard fasting.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    DPP-4 Inhibitors<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Sitagliptin, Vildagliptin)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Take as normal on the morning of surgery.
                  </td>
                  <td className="p-3.5 align-top">
                    Low hypoglycemia risk; weight-neutral.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Subcutaneous Basal Insulin<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Glargine, Detemir)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Administer 75–80% of normal dose the night before and on the morning of surgery.
                  </td>
                  <td className="p-3.5 align-top">
                    Prevents unchecked hepatic gluconeogenesis and ketogenesis; <strong>NEVER omit in T1DM</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Intermediate-Acting Insulin<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(NPH)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Reduce dose by 20–33% the evening before; give 50% of usual morning dose on day of surgery.
                  </td>
                  <td className="p-3.5 align-top">
                    Prevents intraoperative hypoglycemia during starvation.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Short-Acting Bolus Insulin<br />
                    <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">(Actrapid, Lispro, Aspart)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Omit morning dose while fasting; reserve for corrective sliding-scale doses.
                  </td>
                  <td className="p-3.5 align-top">
                    Avoids uncoupled hypoglycemia.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    CSII (Insulin Pump)
                  </td>
                  <td className="p-3.5 align-top">
                    Continue basal rate if fasting &le;1 meal; switch to VRIII for major/prolonged surgery.
                  </td>
                  <td className="p-3.5 align-top">
                    Must avoid placing cannula over diathermy return; requires hourly glucose checks.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Induction &amp; Airway Strategy
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Operating List Prioritization:</strong> Schedule diabetic patients as the{' '}
              <strong>first case on the morning list</strong> to minimize catabolic starvation and disruption of therapy.
            </li>
            <li>
              <strong>Aspiration Prophylaxis &amp; RSI:</strong> Given the high prevalence of gastroparesis, patients with long-standing disease, autonomic symptoms, or acute distress must be treated as having a{' '}
              <strong>&ldquo;full stomach&rdquo;</strong>. Administer oral nonparticulate antacids (sodium citrate 0.3 M 30 mL) and prokinetics (metoclopramide 10 mg IV), followed by a{' '}
              <strong>Rapid Sequence Induction (RSI) with cricoid pressure</strong>.
            </li>
            <li>
              <strong>Difficult Airway Readiness:</strong> Because of potential diabetic cheiroarthropathy and atlanto-occipital stiffness, have{' '}
              <strong>videolaryngoscopy (e.g., McGrath, Glidescope) and a flexible fiberoptic bronchoscope immediately available in theatre</strong>.
            </li>
            <li>
              <strong>Hemodynamic Induction Control:</strong> Titrate induction agents cautiously (or use etomidate/titrated propofol with fentanyl/remifentanil) to prevent post-induction circulatory collapse in the presence of CAN. Direct-acting vasopressors (phenylephrine or noradrenaline) should be drawn up and connected.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Intraoperative Glycaemic Targets &amp; Monitoring
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Target Range:</strong> Maintain intraoperative blood glucose between{' '}
              <strong>6.0 and 10.0 mmol/L (acceptable up to 12.0 mmol/L; 100–180 mg/dL)</strong>.
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Evidence Level 1 (NICE-SUGAR Trial):</em>{' '}
                  <strong>
                    Strict &ldquo;tight&rdquo; control (4.5–6.0 mmol/L or 80–110 mg/dL) significantly increases severe hypoglycemic episodes and all-cause mortality
                  </strong>
                  .
                </li>
              </ul>
            </li>
            <li>
              <strong>Monitoring Frequency:</strong> Check capillary/arterial blood glucose{' '}
              <strong>on arrival, at induction, and every 1 hour (if on insulin infusion/pump) or every 2 hours (if stable on oral agents)</strong>.
            </li>
            <li>
              <strong>Fluid Management:</strong> Use <strong>balanced crystalloids (e.g., Plasmalyte, Hartmann&rsquo;s solution)</strong>. Avoid large volumes of 0.9% Normal Saline, which cause hyperchloremic metabolic acidosis, and avoid dextrose-containing solutions unless infused in conjunction with insulin.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Intravenous Insulin Regimens
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Short Starvation Period (<MathTex tex="\le 1" /> missed meal, minor/intermediate elective case):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>Modify usual medication; manage fasting with omission of morning oral drugs and reduced basal insulin.</li>
                <li>
                  If blood glucose rises <MathTex tex="> 10.0\text{–}12.0\text{ mmol/L}" />, administer small intravenous/subcutaneous boluses of rapid-acting insulin (0.1 units/kg or 2–4 units) and recheck in 1 hour.
                </li>
              </ul>
            </li>
            <li>
              <strong>Long Starvation Period (<MathTex tex="\ge 2" /> missed meals, major cavity surgery, emergency laparotomy, T1DM):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Commence a <strong>Variable Rate Intravenous Insulin Infusion (VRIII)</strong>.
                </li>
                <li>
                  <em>Operational Safety:</em> Infuse soluble insulin (50 units in 50 mL 0.9% NaCl) via an electronic syringe driver,{' '}
                  <strong>
                    paired with a dedicated substrate infusion (5% Dextrose in 0.45% NaCl with 20 mmol/L KCl) administered via an anti-reflux valve on the same IV cannula
                  </strong>
                  . This ensures that if the substrate stops, the insulin is not inadvertently delivered unbuffered, preventing hypoglycemia.
                </li>
                <li>Continue 75–80% of subcutaneous basal insulin to avoid rebound ketoacidosis upon stopping the infusion.</li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. Postoperative Care &amp; Analgesia
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Transition off VRIII:</strong> Maintain the infusion until the patient is alert and tolerating a normal meal. Administer the subcutaneous mealtime insulin with food, and{' '}
              <strong>discontinue the VRIII 30–60 minutes later</strong> to ensure adequate subcutaneous drug absorption before IV insulin stops.
            </li>
            <li>
              <strong>Postoperative Ward Protocol:</strong> A{' '}
              <strong>basal-bolus insulin regimen is significantly superior to sliding-scale (bolus-only) insulin</strong> on surgical wards, achieving lower glycemic variability and lower infection rates.
            </li>
            <li>
              <strong>Analgesic Hierarchy:</strong> Opioid-sparing multimodal analgesia (paracetamol, regional/neuraxial blocks, local infiltration) facilitates early gastrointestinal recovery.{' '}
              <strong>Avoid or minimize NSAIDs</strong> in patients with diabetic nephropathy or microalbuminuria to prevent acute tubular damage.
            </li>
            <li>
              <strong>Dexamethasone Safety:</strong> High-level evidence from the <strong>PADDI Trial</strong> demonstrates that an intraoperative dose of dexamethasone (4–8 mg IV) for PONV prophylaxis causes an expected, transient elevation in blood glucose (peaking 8–16 hours postoperatively) but{' '}
              <strong>does not increase the incidence of surgical site infections in diabetic patients</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="dm-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Master Exam Pitfalls, Common Mistakes &amp; High-Yield Mnemonics
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 1: Missing Euglycaemic DKA (The SGLT2 Inhibitor Trap)
          </h5>
          <p>
            Candidates often believe that DKA requires massive hyperglycemia (&gt; 20 mmol/L). In patients taking{' '}
            <strong>SGLT2 inhibitors (-gliflozins)</strong>, persistent glycosuria lowers blood glucose, allowing DKA to develop with{' '}
            <strong>near-normal or mildly elevated glucose (&lt; 11–14 mmol/L)</strong>. In any unwell, tachypneic, or acidotic postoperative diabetic on SGLT2 inhibitors, immediately check{' '}
            <strong>blood ketones and arterial blood gases</strong>.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 2: Discontinuing Basal Insulin in Type 1 Diabetes
          </h5>
          <p>
            Stopping basal insulin simply because the patient is nil-by-mouth will cause rapid ketoacidosis within hours due to uninhibited lipolysis, even if glucose is within normal limits.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 3: Hypoglycemia Under General Anaesthesia
          </h5>
          <p>
            Neuroglycopenic symptoms (dizziness, confusion, diaphoresis) are{' '}
            <strong>masked under GA or <MathTex tex="\beta" />-blockade</strong>. Intraoperative hypoglycemia (blood glucose &lt; 4.0 mmol/L) may present only as unexplained tachycardia, diaphoresis, pupillary dilatation, or failure to awaken in PACU. If an anesthetized diabetic develops unexplained hemodynamic instability,{' '}
            <strong>the first mandatory action is to check blood glucose</strong>.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 4: Treating Autonomic Vasoplegia with Ephedrine
          </h5>
          <p>
            Cardiovascular autonomic neuropathy exhausts endogenous norepinephrine stores and impairs adrenergic receptor responsiveness. Administering repeated boluses of indirect-acting ephedrine leads to refractory hypotension; use{' '}
            <strong>titrated direct-acting vasoconstrictors (phenylephrine or noradrenaline infusions)</strong>.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 5: Assuming Fasting Equals an Empty Stomach
          </h5>
          <p>
            Gastroparesis renders fasting intervals unreliable. Failing to consider a rapid sequence induction (RSI) in an unoptimized, symptomatic diabetic is an automatic point deduction.
          </p>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`========================================================================================================
MNEMONIC: "P - R - A - Y - E - R" for Preoperative Diabetic Vulnerabilities
========================================================================================================
P  -  Prayer Sign & Peripheral Neuropathy (stiff joint syndrome; map baseline neurological deficits)
R  -  Renal Compromise (microalbuminuria, reduced GFR, avoid nephrotoxic drugs/NSAIDs)
A  -  Autonomic Neuropathy (CAN: vasoplegia, fixed heart rate, blunted ephedrine response)
Y  -  Yield of Glucose (target 6–10 mmol/L; avoid NICE-SUGAR tight-control traps)
E  -  Emptying Delayed (gastroparesis diabeticorum; manage as full stomach / RSI)
R  -  RCRI & Silent Ischemia (high CAD risk; dyspnea/hypotension as anginal equivalents)
========================================================================================================`}</pre>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <DiabetesMellitusPyqSection />
    </div>
  );
}
