import React from 'react';
import { MathTex } from './MathTex';
import { ArdsPyqSection } from './ArdsPyqSection';

export function ArdsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">·</span>
          <span>ICU · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          ARDS
        </h3>
      </header>

      {/* SECTION 1: DEFINITIONS */}
      <section id="ards-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definitions
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[18%]">
                  Criterion
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[27%]">
                  AECC Consensus (1994)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[27%]">
                  Berlin Definition (2012)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[28%]">
                  New Global Definition (2023)
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Timing</td>
                <td className="p-3.5 align-top">&ldquo;Acute onset&rdquo; (undefined)</td>
                <td className="p-3.5 align-top">
                  Within 1 week of clinical insult or new/worsening symptoms
                </td>
                <td className="p-3.5 align-top">
                  Within 1 week of known insult; or new/worsening symptoms
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Oxygenation</td>
                <td className="p-3.5 align-top space-y-1">
                  <p>ALI: PaO₂/FiO₂ &le; 300 mmHg</p>
                  <p>ARDS: PaO₂/FiO₂ &le; 200 mmHg</p>
                  <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                    (No PEEP requirement specified)
                  </p>
                </td>
                <td className="p-3.5 align-top space-y-1">
                  <p>Mild: 200 &lt; PaO₂/FiO₂ &le; 300</p>
                  <p>Moderate: 100 &lt; PaO₂/FiO₂ &le; 200</p>
                  <p>Severe: PaO₂/FiO₂ &le; 100 mmHg</p>
                  <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                    (Requires PEEP/CPAP &ge; 5 cmH₂O)
                  </p>
                </td>
                <td className="p-3.5 align-top space-y-1">
                  <p>Mild, Moderate, Severe;</p>
                  <p>
                    Adds SpO₂/FiO₂ ratio criteria (&le;315 for non-intubated / resource-limited settings)
                  </p>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Ventilatory Support Requirement
                </td>
                <td className="p-3.5 align-top">Mandatory invasive mechanical ventilation</td>
                <td className="p-3.5 align-top">
                  Allows CPAP &ge; 5 cmH₂O in Mild ARDS only; Moderate/Severe requires invasive PEEP
                </td>
                <td className="p-3.5 align-top">
                  Includes HFNO (&ge; 30 L/min) and NIV with PEEP/CPAP &ge; 5 cmH₂O without intubation
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Radiology</td>
                <td className="p-3.5 align-top">Bilateral infiltrates on frontal CXR</td>
                <td className="p-3.5 align-top">
                  Bilateral opacities on CXR or CT not fully explained by effusions, collapse, or nodules
                </td>
                <td className="p-3.5 align-top">
                  Bilateral opacities on CXR/CT OR bilateral B-lines / consolidation on{' '}
                  <strong>LUNG ULTRASOUND</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Origin of Edema</td>
                <td className="p-3.5 align-top">
                  PAOP &le; 18 mmHg or no clinical evidence of left atrial hypertension
                </td>
                <td className="p-3.5 align-top">
                  Respiratory failure not fully explained by cardiac failure or fluid overload; requires objective evaluation (Echo)
                </td>
                <td className="p-3.5 align-top">
                  Respiratory failure not fully explained by cardiac failure/fluid; objective assessment (e.g. echo) if no risk factor identified
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: DIFFERENTIAL DIAGNOSIS & AETIOLOGICAL TRIGGERS */}
      <section id="ards-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Differential Diagnosis &amp; Aetiological Triggers
        </h4>

        <p>
          Examiners look for a clear distinction between <strong>direct (pulmonary)</strong> epithelial insults and{' '}
          <strong>indirect (extrapulmonary)</strong> microvascular endothelial insults:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/5">
                  Category
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-2/5">
                  Direct (Pulmonary) Epithelial Insults
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-2/5">
                  Indirect (Extrapulmonary) Endothelial Insults
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Common Causes</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Severe bacterial / viral / atypical pneumonia</li>
                    <li>Gastric aspiration (Mendelson&rsquo;s syndrome)</li>
                    <li>Pulmonary contusion (thoracic trauma)</li>
                    <li>Inhalational / smoke burn injury</li>
                    <li>Near-drowning / toxic gas inhalation</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Sepsis of any extrapulmonary origin (e.g., urosepsis)</li>
                    <li>Polytrauma with hypovolemic / hemorrhagic shock</li>
                    <li>Severe acute pancreatitis</li>
                    <li>Massive transfusion (TRALI)</li>
                    <li>Extensive thermal surface burns</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Pathology</td>
                <td className="p-3.5 align-top">
                  Primary alveolar epithelial breakdown; exudative alveolar flooding; localized edema.
                </td>
                <td className="p-3.5 align-top">
                  Systemic cytokine release; capillary endothelial leak; widespread pulmonary microvascular injury.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Mechanics &amp; PEEP Response</td>
                <td className="p-3.5 align-top">
                  Often patchy, consolidation-predominant; lower compliance; variable recruitment.
                </td>
                <td className="p-3.5 align-top">
                  More diffuse, gravity-dependent atelectasis; often demonstrates greater recruitment with PEEP.
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Differential Diagnoses of Diffuse Bilateral Infiltrates
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Cardiogenic / Hydrostatic Pulmonary Edema:</strong> High capillary hydrostatic pressure; elevated BNP/NT-proBNP; echocardiography reveals LV systolic/diastolic failure or acute mitral regurgitation.
            </li>
            <li>
              <strong>Diffuse Alveolar Hemorrhage (DAH):</strong> Vasculitis (ANCA-associated), anti-GBM disease, or systemic lupus erythematosus; characterized by progressive hemoptysis and sequentially bloodier aliquots on serial bronchoalveolar lavage (BAL).
            </li>
            <li>
              <strong>Acute Exacerbation of Idiopathic Pulmonary Fibrosis (AE-IPF) / ILD:</strong> Pre-existing architectural distortion, honeycombing on CT, lack of acute infectious trigger.
            </li>
            <li>
              <strong>Acute Eosinophilic Pneumonia:</strong> Rapid onset of fever, diffuse infiltrates, <MathTex tex="> 25\%" /> eosinophils on BAL fluid analysis.
            </li>
            <li>
              <strong>Disseminated Malignancy:</strong> Lymphangitic carcinomatosis, acute leukemic blast crisis, or invasive fungal infection in immunocompromised hosts.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: ASSESSMENT */}
      <section id="ards-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Assessment
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Targeted History
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Onset &amp; Trigger Identification:</strong> Exact timeline of clinical deterioration (must be{' '}
              <MathTex tex="\le 7\text{ days}" />). Elicit predisposing risk factors: aspiration episodes during induction or altered sensorium, persistent fever/productive cough, trauma, blood product administration (TRALI presents within 6 hours of transfusion), or severe abdominal pain (pancreatitis).
            </li>
            <li>
              <strong>Comorbidities:</strong> Prior cardiac disease, baseline renal impairment, chronic immunosuppression, or pre-existing interstitial lung disease.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Physical Examination
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Respiratory Mechanics:</strong> Severe tachypnea (<MathTex tex="\text{RR} > 30\text{/min}" />), accessory muscle use, intercostal recession, tracheal tug, and cyanosis refractory to high-flow oxygen. Auscultation reveals diffuse bilateral fine inspiratory crackles and bronchial breath sounds over dependent lung regions.
            </li>
            <li>
              <strong>Hemodynamics &amp; Right Heart Assessment:</strong> Tachycardia and hypotension (from sepsis, high intrathoracic pressure, or sedation). Actively examine for signs of{' '}
              <strong>Acute Cor Pulmonale (ACP)</strong>: elevated jugular venous pressure, prominent right ventricular heave, gallop rhythm, and tricuspid regurgitation murmur.
            </li>
            <li>
              <strong>Extrapulmonary Systems:</strong> Abdominal distension (increased intra-abdominal pressure directly reduces chest wall compliance), septic shock manifestations (mottled extremities, delayed capillary refill), and peripheral edema.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Laboratory Investigations &amp; Imaging
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Arterial Blood Gas (ABG):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Severe hypoxemia with widened alveolar-arterial oxygen gradient <MathTex tex="P(A-a)O_2" />.
                </li>
                <li>
                  Calculate the <strong><MathTex tex="\text{PaO}_2/\text{FiO}_2" /> ratio</strong> with calibrated PEEP.
                </li>
                <li>
                  Respiratory alkalosis in early stages progressing to severe respiratory and metabolic acidosis in fatigued or septic patients.
                </li>
                <li>
                  Elevated dead-space fraction (<MathTex tex="V_D/V_T = [PaCO_2 - P_{\bar{E}}CO_2] / PaCO_2 > 0.6" />).
                </li>
              </ul>
            </li>
            <li>
              <strong>Chest Radiography (CXR):</strong> Bilateral, patchy, or homogeneous alveolar infiltrates classically described as &ldquo;fluffy&rdquo; or &ldquo;ground-glass&rdquo;, sparing the costophrenic angles in early stages.
            </li>
            <li>
              <strong>High-Resolution CT Thorax:</strong> Demonstrates the hallmark{' '}
              <strong>anatomical heterogeneity of ARDS</strong>—a ventral, aerated &ldquo;baby lung&rdquo;, an intermediate zone of cyclic atelectasis, and dense dependent consolidation.
            </li>
            <li>
              <strong>Point-of-Care Lung Ultrasound (POCUS / BLUE Protocol):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>B-Profile:</strong> Multiple bilateral, non-homogeneous B-lines (&ldquo;lung rockets&rdquo;) originating from thickened pleura, signifying interstitial/alveolar fluid.
                </li>
                <li>
                  <strong>Consolidation &amp; Sparing:</strong> Subpleural consolidations, reduced or absent lung sliding, and &ldquo;spared areas&rdquo; of normal A-line parenchyma (differentiating ARDS from the uniform, homogeneous B-profile of cardiogenic pulmonary edema).
                </li>
              </ul>
            </li>
            <li>
              <strong>Transthoracic / Transesophageal Echocardiography:</strong> Mandatory to rule out primary hydrostatic/cardiogenic failure, assess left ventricular filling, and screen for{' '}
              <strong>pulmonary hypertension and acute cor pulmonale</strong> (RV dilatation, septal flattening, and{' '}
              <MathTex tex="D" />-shaped LV in systole).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: SEVERITY STRATIFICATION & PROGNOSTIC DETERMINANTS */}
      <section id="ards-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Severity Stratification &amp; Prognostic Determinants
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/4">
                  Berlin Severity Tier
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[32%]">
                  PaO₂/FiO₂ Cutoff (PEEP &ge; 5 cmH₂O)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[23%]">
                  SpO₂/FiO₂ (Global 2023)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/5">
                  Estimated Mortality
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Mild ARDS</td>
                <td className="p-3.5">200 &lt; PaO₂/FiO₂ &le; 300 mmHg</td>
                <td className="p-3.5">235 – 315</td>
                <td className="p-3.5 font-mono">~27%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Moderate ARDS</td>
                <td className="p-3.5">100 &lt; PaO₂/FiO₂ &le; 200 mmHg</td>
                <td className="p-3.5">148 – 235</td>
                <td className="p-3.5 font-mono">~32%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Severe ARDS</td>
                <td className="p-3.5">PaO₂/FiO₂ &le; 100 mmHg</td>
                <td className="p-3.5">&lt; 148</td>
                <td className="p-3.5 font-mono">~45%</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Physiological &amp; Molecular Prognostic Markers
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Driving Pressure (<MathTex tex="\Delta P" />):</strong>
              <div className="my-2.5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\Delta P = P_{plat} - \text{PEEP} = \frac{V_T}{C_{rs}}" display />
              </div>
              Validated as the ventilatory variable that most strongly correlates with in-hospital mortality. Maintaining{' '}
              <strong>
                <MathTex tex="\Delta P < 14\text{–}15\text{ cmH}_2\text{O}" />
              </strong>{' '}
              is protective.
            </li>
            <li>
              <strong>Physiological Dead Space (<MathTex tex="V_D/V_T" />):</strong> An elevated dead-space fraction (<MathTex tex="> 0.6" />) reflects pulmonary capillary microthrombosis and unperfused alveolar units; it serves as a powerful independent predictor of mortality.
            </li>
            <li>
              <strong>Multisystem Organ Dysfunction:</strong> The majority of ARDS deaths result from{' '}
              <strong>sepsis and multiple organ dysfunction syndrome (MODS)</strong>, not isolated hypoxemia. The Sequential Organ Failure Assessment (SOFA) score tracks this trajectory.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: MANAGEMENT */}
      <section id="ards-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Management
        </h4>

        <p>
          The management of ARDS is organized into a <strong>tiered, evidence-based algorithm</strong> prioritizing interventions with proven survival benefits:
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`ARDS Stepwise Escalation Matrix:
-------------------------------------------------------------------------------------------------
Severity:        Mild (P/F 200-300)     Moderate (P/F 100-200)      Severe (P/F < 100)
-------------------------------------------------------------------------------------------------
Ventilation:     • Low Vt (6 mL/kg PBW) • Low Vt (6 mL/kg PBW)      • Ultra-low Vt (4-6 mL/kg)
                 • Pplat ≤ 30 cmH₂O     • Higher PEEP titration    • Driving pressure < 14 cmH₂O
                 • PEEP 5-10 cmH₂O      • Permissive hypercapnia   • Prone Position ≥ 16 h/day
-------------------------------------------------------------------------------------------------
Adjuncts:        • Conservative fluids  • Early NMBA (≤ 48 h)      • APRV or Recruitment trial
                 • Treat cause / sepsis • Prone Position           • Inhaled NO / Prostacyclin
                                                                   • VV-ECMO Evaluation
-------------------------------------------------------------------------------------------------`}</pre>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Ventilatory Strategies
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Low Tidal Volume Ventilation (ARDSNet Protocol):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Tidal volume strictly calculated using <strong>Predicted Body Weight (PBW)</strong>, not actual weight:
                  <div className="my-2.5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 space-y-2 text-center">
                    <MathTex tex="\text{PBW (Male)} = 50 + 0.91 \times (\text{Height in cm} - 152.4)" display />
                    <MathTex tex="\text{PBW (Female)} = 45.5 + 0.91 \times (\text{Height in cm} - 152.4)" display />
                  </div>
                </li>
                <li>
                  Initial <MathTex tex="V_T = 6\text{ mL/kg PBW}" />, titratable down to{' '}
                  <strong>
                    <MathTex tex="4\text{ mL/kg PBW}" />
                  </strong>{' '}
                  if needed to maintain plateau pressure.
                </li>
              </ul>
            </li>
            <li>
              <strong>Inspiratory Plateau Pressure (<MathTex tex="P_{plat}" />) Limitation:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Keep <MathTex tex="P_{plat} \le 30\text{ cmH}_2\text{O}" /> (measured via an{' '}
                  <strong>inspiratory hold</strong> of 0.5–1.0 s) to eliminate volutrauma and barotrauma to aerated alveoli.
                </li>
              </ul>
            </li>
            <li>
              <strong>Positive End-Expiratory Pressure (PEEP) Titration:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>Counteracts atelectrauma (cyclical end-expiratory alveolar collapse and reopening).</li>
                <li>
                  Higher PEEP strategies (10–24 <MathTex tex="\text{cmH}_2\text{O}" />) titrated using the{' '}
                  <strong>ARDSNet FiO₂-PEEP titration table</strong>, static compliance optimization, or driving pressure minimization.
                </li>
              </ul>
            </li>
            <li>
              <strong>Permissive Hypercapnia:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Accept respiratory acidosis (<MathTex tex="\text{PaCO}_2\text{ up to } 60\text{–}80\text{ mmHg}" />) provided{' '}
                  <strong>
                    <MathTex tex="\text{pH} \ge 7.20\text{–}7.25" />
                  </strong>
                  .
                </li>
                <li>
                  <em>Contraindications:</em> Acute intracranial hypertension, severe right ventricular failure, and unstable tachyarrhythmias.
                </li>
              </ul>
            </li>
            <li>
              <strong>Mode Selection:</strong> Assist-Control Volume (VCV) or Pressure Control (PCV); PCV offers a decelerating flow waveform that recruits lung units with long time constants, but delivered volume must be monitored to prevent excessive tidal volumes when compliance changes.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Advanced Ventilatory &amp; Rescue Strategies
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Prone Positioning (PROSEVA Trial):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Strongly indicated for{' '}
                  <strong>
                    moderate-to-severe ARDS (<MathTex tex="\text{PaO}_2/\text{FiO}_2 < 150\text{ mmHg}" />)
                  </strong>
                  .
                </li>
                <li>
                  Must be maintained for <strong>at least 16 continuous hours per day</strong>.
                </li>
                <li>
                  <em>Mechanisms:</em> Homogenizes transpulmonary pressure gradients, reduces ventral-dorsal pleural pressure differences, relieves cardiac compressive weight on lower lobes, and promotes uniform alveolar recruitment with improved V/Q matching.
                </li>
              </ul>
            </li>
            <li>
              <strong>Neuromuscular Blockade (ACURASYS Evidence):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Continuous infusion of{' '}
                  <strong>
                    cisatracurium for <MathTex tex="\le 48\text{ hours}" />
                  </strong>{' '}
                  in early severe ARDS.
                </li>
                <li>
                  Abolishes patient-ventilator dyssynchrony, eliminates reverse triggering, decreases oxygen consumption, and lowers transpulmonary pressure swings.
                </li>
              </ul>
            </li>
            <li>
              <strong>Airway Pressure Release Ventilation (APRV):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  CPAP applied at high pressure (<MathTex tex="P_{high}" />) for a prolonged period (
                  <MathTex tex="T_{high}" /> 4–6 s) with brief pressure releases (
                  <MathTex tex="P_{low} = 0\text{ cmH}_2\text{O}" />, <MathTex tex="T_{low}" /> 0.2–0.8 s).
                </li>
                <li>
                  Maintains end-expiratory volume via intentional auto-PEEP while allowing unforced spontaneous breathing throughout the cycle.
                </li>
              </ul>
            </li>
            <li>
              <strong>Extracorporeal Membrane Oxygenation (VV-ECMO):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Considered for refractory hypoxemia (<MathTex tex="\text{PaO}_2/\text{FiO}_2 < 80\text{ mmHg}" /> for &gt; 6 hours) or severe uncorrectable respiratory acidosis (<MathTex tex="\text{pH} < 7.15" />) despite optimal lung-protective settings (CESAR and EOLIA trial frameworks).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Non-Ventilatory &amp; Adjunctive Medical Management
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Conservative Fluid Strategy (FACTT Trial):</strong> Maintaining a{' '}
              <strong>neutral-to-negative cumulative fluid balance</strong> once septic shock has stabilized shortens duration of mechanical ventilation and ICU length of stay without increasing renal failure.
            </li>
            <li>
              <strong>Inhaled Pulmonary Vasodilators (Nitric Oxide / Epoprostenol):</strong> Selectively dilate pulmonary arterioles in well-ventilated lung segments, reducing intrapulmonary shunt and lowering pulmonary artery pressures.{' '}
              <strong>Improves short-term oxygenation but has no proven mortality benefit</strong>; reserved strictly as a bridge to proning or ECMO.
            </li>
            <li>
              <strong>Corticosteroids (DEXA-ARDS Framework):</strong> Early administration of dexamethasone (20 mg OD for 5 days, then 10 mg OD for 5 days) reduces ventilator-free days and mortality in persistent moderate-to-severe ARDS.
            </li>
            <li>
              <strong>General ICU Supportive Bundles (FAST HUG):</strong> Early enteral nutrition, VTE prophylaxis with LMWH, proton-pump inhibitor stress ulcer prophylaxis, strict glycaemic control, and elevation of the head of bed (30–45°) to prevent ventilator-associated pneumonia.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: MASTER EXAM PITFALLS & TIPS */}
      <section id="ards-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Exam Pitfalls &amp; Tips
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 1: The Actual vs. Predicted Body Weight Trap
          </h5>
          <p>
            Calculating tidal volumes using total (actual) body weight instead of{' '}
            <strong>Predicted Body Weight (PBW)</strong> in an obese patient results in severe volutrauma and is an automatic mark deduction.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 2: The Inspiratory vs. Expiratory Pause Confusion
          </h5>
          <p>
            Candidates often confuse <strong>inspiratory hold</strong> (used to measure static{' '}
            <strong>plateau pressure</strong> to evaluate compliance and barotrauma risk in ARDS) with{' '}
            <strong>expiratory hold</strong> (used to measure <strong>intrinsic / auto-PEEP</strong> in obstructive airway disease).
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 3: Tunnel Vision on Ventilator Settings
          </h5>
          <p>
            When asked to &ldquo;optimize management of an ARDS patient&rdquo;, weaker candidates write exclusively about{' '}
            <MathTex tex="V_T" /> and PEEP while completely omitting{' '}
            <strong>
              fluid restriction, secondary infection screening, electrolyte correction (magnesium, phosphate), and VAP prevention bundles
            </strong>
            .
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 4: Misinterpreting PEEP Hemodynamics
          </h5>
          <p>
            Stating that PEEP &ldquo;improves cardiac output&rdquo; is incorrect. High PEEP reduces systemic venous return, increases right ventricular afterload, and can precipitate hemodynamic collapse in hypovolemic patients.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-2">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            Pitfall 5: APRV Weaning Failure
          </h5>
          <p>
            Describing weaning from APRV as simple pressure support reduction rather than the correct protocol:{' '}
            <strong>
              &ldquo;Drop and Grope&rdquo; (gradually reducing <MathTex tex="P_{high}" /> while lengthening{' '}
              <MathTex tex="T_{high}" /> to convert into pure CPAP)
            </strong>
            .
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <ArdsPyqSection />
    </div>
  );
}
