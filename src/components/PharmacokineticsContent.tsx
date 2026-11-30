import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { PharmacokineticsPyqSection } from './PharmacokineticsPyqSection';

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

export function PharmacokineticsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Pharmacokinetics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="pk-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Paradigms of Pharmacokinetics
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Pharmacokinetics (PK)</strong> is the quantitative study of the time course of drug absorption, distribution, metabolism, and excretion (ADME), describing mathematically{' '}
            <strong>&ldquo;what the body does to the drug&rdquo;</strong>. It characterizes the relationship between the administered dose, the resulting drug concentrations in physiological fluids (predominantly plasma/blood), and time.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="pk-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Taxonomic Classification of Pharmacokinetic Parameters (ADME)
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                                TAXONOMIC MAP OF PK PARAMETERS
                                              │
         ┌───────────────────┬────────────────┴───────────────────┬───────────────────┐
         ▼                   ▼                                    ▼                   ▼
     ABSORPTION         DISTRIBUTION                          METABOLISM          ELIMINATION
• Bioavailability   • Apparent Volume of Distribution:    • Intrinsic         • Total Systemic
  (F)                 - Initial/Central (V1)                Clearance (CLint)   Clearance (CL)
• Absorption Rate     - Steady-State (Vss)                • Hepatic           • Renal Clearance
  Constant (ka)       - Elimination phase (Vβ or Varea)     Extraction Ratio    (CLR)
• Peak Time (Tmax)  • Intercompartmental Clearance          (EH)              • Non-Renal /
• Peak Conc.          (CLd)                               • First-Pass Loss     Biliary Clearance
  (Cmax)            • Unbound Fraction in Plasma (fu)       (1 - EH)            (CLNR)
                                                                              • Elimination Half-
                                                                                Life (t1/2)
                                                                              • Area Under Curve
                                                                                (AUC)`}</pre>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="pk-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Comprehensive ADME Parameters: Definition, Determinants &amp; Equations
        </h4>

        {/* I. ABSORPTION */}
        <div className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            I. Absorption Parameters
          </h5>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Bioavailability (<MathTex tex="F" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Definition:</strong> The{' '}
                <strong>
                  fraction (or percentage) of an administered dose of unchanged drug that reaches the systemic circulation
                </strong>{' '}
                following extravascular administration. By definition, for an intravenous bolus, <MathTex tex="F = 1.0" /> (100%).
              </li>
              <li>
                <strong>Physiological Determinants:</strong>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Gastrointestinal Dissolution &amp; Stability:</em> Gastric acid hydrolysis, enzymatic degradation (e.g., intestinal peptidases), and dosage formulation excipients.
                  </li>
                  <li>
                    <em>Physicochemical Permeation:</em> Lipid solubility, molecular weight, and degree of ionization governed by local gastrointestinal <MathTex tex="\text{pH}" /> and drug <MathTex tex="\text{pKa}" /> (Fick&rsquo;s Law of Diffusion).
                  </li>
                  <li>
                    <em>Transporter Activity:</em> Counter-transport efflux pumps (e.g.,{' '}
                    <strong>intestinal P-glycoprotein [ABCB1]</strong>) actively pumping absorbed drug back into the gut lumen.
                  </li>
                  <li>
                    <em>First-Pass Hepatic and Intestinal Extraction:</em> Presystemic metabolism across intestinal mucosal enterocytes (e.g., intestinal CYP3A4) and hepatic parenchymal clearance (portal vein inflow).
                  </li>
                </ol>
              </li>
              <li>
                <strong>Mathematical Calculation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-3">
                  <li>
                    <em>From Plasma Data (Single Dose):</em>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                      <MathTex tex="F = \frac{\text{AUC}_{\text{oral}} \cdot \text{Dose}_{\text{IV}}}{\text{AUC}_{\text{IV}} \cdot \text{Dose}_{\text{oral}}}" display />
                    </div>
                  </li>
                  <li>
                    <em>From Urinary Excretion Data (at <MathTex tex="t = \infty" />):</em>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                      <MathTex tex="F = \frac{\text{Ae}_{\infty,\text{ oral}} \cdot \text{Dose}_{\text{IV}}}{\text{Ae}_{\infty,\text{ IV}} \cdot \text{Dose}_{\text{oral}}}" display />
                    </div>
                  </li>
                  <li>
                    <em>Relationship to Hepatic Extraction (assuming complete gut absorption, <MathTex tex="f_g = 1" />):</em>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                      <MathTex tex="F = 1 - E_H = 1 - \frac{CL_H}{Q_H}" display />
                    </div>
                    <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                      (where <MathTex tex="E_H" /> is the hepatic extraction ratio and <MathTex tex="Q_H" /> is hepatic blood flow, ~1.5 L/min).
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Absorption Rate Constant (<MathTex tex="k_a" />) &amp; Peak Kinetics (<MathTex tex="T_{\max}" />, <MathTex tex="C_{\max}" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Definition:</strong> <MathTex tex="k_a" /> represents the fractional rate of drug mass transferred from the absorption site into the systemic circulation per unit time (units: <MathTex tex="\text{time}^{-1}" />). <MathTex tex="C_{\max}" /> is the observed peak systemic plasma concentration, and <MathTex tex="T_{\max}" /> is the post-dose time required to reach <MathTex tex="C_{\max}" />.
              </li>
              <li>
                <strong>Calculation (One-Compartment First-Order Input):</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-3 text-center">
                  <MathTex tex="T_{\max} = \frac{\ln(k_a / k_e)}{k_a - k_e}" display />
                  <MathTex tex="C_{\max} = \frac{F \cdot \text{Dose}}{V_d} \cdot \left(\frac{k_a}{k_a - k_e}\right) \cdot \left(e^{-k_e \cdot T_{\max}} - e^{-k_a \cdot T_{\max}}\right)" display />
                </div>
              </li>
              <li>
                <em>The &ldquo;Flip-Flop&rdquo; Kinetic Phenomenon:</em> Under typical conditions, <MathTex tex="k_a \gg k_e" />. However, when a drug is formulated as a sustained-release or depot preparation, or when extravascular absorption is slow (e.g., subcutaneous injections in shock),{' '}
                <strong><MathTex tex="k_a < k_e" /></strong>. In this scenario,{' '}
                <strong>the terminal elimination slope reflects the absorption rate constant (<MathTex tex="k_a" />)</strong>, while the initial upstroke is dictated by elimination (<MathTex tex="k_e" />).
              </li>
            </ul>
          </div>
        </div>

        {/* II. DISTRIBUTION */}
        <div className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            II. Distribution Parameters
          </h5>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     PHYSIOLOGICAL BASES OF VOLUME OF DISTRIBUTION
                                           │
         ┌─────────────────────────────────┴─────────────────────────────────┐
         ▼                                                                   ▼
PLASMA BINDING (RESTRICTS Vd)                                       TISSUE BINDING (EXPANDS Vd)
• Albumin (Binds acidic drugs)                                      • Adipose lipid partitioning
• α1-Acid Glycoprotein (Binds basic drugs)                          • Tissue intracellular protein binding
• Unbound drug (fu) crosses endothelial pores                       • Binding to cellular elements (e.g., Na+/K+ ATPase)

                     ┌─────────────────────────────────────────┐
                     │  Vd = Vp + Vt · (fu / fut)              │
                     │  (Vp = Plasma vol; Vt = Tissue vol)     │
                     └─────────────────────────────────────────┘`}</pre>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Apparent Volume of Distribution (<MathTex tex="V_d" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Definition:</strong> The{' '}
                <strong>theoretical, non-physiological volume of fluid</strong> into which an administered dose of drug would need to be uniformly dissolved to produce a concentration equal to that observed in plasma at that moment:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="V_d = \frac{\text{Total Amount of Drug in Body}}{\text{Plasma Concentration } (C_p)}" display />
                </div>
              </li>
              <li>
                <strong>Physiological Determinants:</strong>
                <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Physicochemical Properties:</em> Molecular size, lipophilicity (octanol:water partition coefficient), and ionization fraction at physiological <MathTex tex="\text{pH } 7.4" />.
                  </li>
                  <li>
                    <em>Plasma Protein Binding (<MathTex tex="f_u" />):</em> Free fraction in plasma. Acidic drugs bind <strong>albumin</strong>; basic drugs bind{' '}
                    <strong><MathTex tex="\alpha_1" />-acid glycoprotein (AAG)</strong>.
                  </li>
                  <li>
                    <em>Tissue Binding (<MathTex tex="f_{ut}" />):</em> Free fraction in tissues. High tissue binding or extensive lipid storage causes <MathTex tex="V_d" /> to far exceed total physiological body water (e.g., propofol <MathTex tex="V_{\text{ss}} \approx 4\text{ L/kg}" />, digoxin <MathTex tex="V_d \approx 7\text{ L/kg}" />).
                  </li>
                </ol>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="V_d = V_p + V_t \cdot \left(\frac{f_u}{f_{ut}}\right)" display />
                </div>
                <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                  (Rigorous physiological dilution equation, where <MathTex tex="V_p" /> is physiological plasma volume [~3 L], and <MathTex tex="V_t" /> is extravascular tissue volume [~39 L]).
                </p>
              </li>
              <li>
                <strong>Multi-Compartment Volumes of Distribution:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2.5">
                  <li>
                    <strong>Volume of the Central Compartment (<MathTex tex="V_1" />):</strong> Represents the initial dilutional space immediately following an IV bolus (plasma plus vessel-rich organs):
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_1 = \frac{\text{IV Bolus Dose}}{C_p(0)}" display />
                    </div>
                  </li>
                  <li>
                    <strong>Steady-State Volume of Distribution (<MathTex tex="V_{\text{ss}}" />):</strong> The true anatomical measure of drug distribution when kinetic equilibrium exists between plasma and all tissue compartments (independent of clearance):
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_{\text{ss}} = V_1 + V_2 + V_3 = \text{Dose}_{\text{IV}} \cdot \frac{\text{AUMC}}{(\text{AUC})^2}" display />
                    </div>
                  </li>
                  <li>
                    <strong>Volume during the Elimination Phase (<MathTex tex="V_\beta" /> or <MathTex tex="V_{\text{area}}" />):</strong> Calculated from terminal slope kinetics:
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_\beta = \frac{CL}{\beta} = \frac{\text{Dose}_{\text{IV}}}{\beta \cdot \text{AUC}}" display />
                    </div>
                    <p>
                      <em>Crucial distinction:</em> <strong><MathTex tex="V_\beta > V_{\text{ss}} > V_1" /></strong>. <MathTex tex="V_\beta" /> is an overestimation because drug continues to clear irreversibly from the central compartment during the terminal elimination phase.
                    </p>
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* III. METABOLISM & CLEARANCE */}
        <div className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            III. Metabolism &amp; Clearance Parameters
          </h5>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                   THE WELL-STIRRED (VENOUS EQUILIBRIUM) MODEL
                                         │
                    Inflow (Arterial): Qh · Ca ──┐
                                                 ▼
                                     ┌───────────────────────┐
                                     │  Liver (Qh, Clint, fu)│
                                     └───────────────────────┘
                                                 │
                   Outflow (Venous):  Qh · Cv ◄──┘
                                         │
        Rate of Hepatic Metabolism = Qh · (Ca - Cv) = Qh · Ca · EH
        Hepatic Clearance (CLH) = Qh · EH = Qh · [ (fu · Clint) / (Qh + fu · Clint) ]`}</pre>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Total Systemic Clearance (<MathTex tex="CL" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Definition:</strong> The{' '}
                <strong>volume of blood or plasma completely cleared of drug per unit of time</strong> (units: <MathTex tex="\text{mL/min}" /> or <MathTex tex="\text{L/hour}" />).
              </li>
              <li>
                <em>Key Distinction:</em> Clearance measures the <strong>volume of fluid removed of drug</strong>, <em>not</em> the mass or amount of drug eliminated.
              </li>
              <li>
                <strong>Calculation (Non-Compartmental Model-Independent Method):</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="CL = \frac{\text{Dose}_{\text{IV}}}{\text{AUC}_{0 \rightarrow \infty}}" display />
                </div>
                <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                  (where <MathTex tex="\text{AUC}" /> is the cumulative Area Under the Concentration-Time Curve, derived via the linear-log trapezoidal integration method).
                </p>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Hepatic Clearance (<MathTex tex="CL_H" />), Extraction Ratio (<MathTex tex="E_H" />) &amp; Intrinsic Clearance (<MathTex tex="CL_{\text{int}}" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Hepatic Extraction Ratio (<MathTex tex="E_H" />):</strong> The fraction of drug entering the liver that is irreversibly extracted during a single transhepatic transit:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="E_H = \frac{C_{\text{arterial}} - C_{\text{venous}}}{C_{\text{arterial}}} = \frac{CL_H}{Q_H}" display />
                </div>
              </li>
              <li>
                <strong>The Well-Stirred Mathematical Model of Organ Clearance:</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="CL_H = Q_H \cdot E_H = Q_H \cdot \left[\frac{f_u \cdot CL_{\text{int}}}{Q_H + f_u \cdot CL_{\text{int}}}\right]" display />
                </div>
                <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                  (where <MathTex tex="Q_H" /> is hepatic blood flow [~1.5 L/min or 90 L/hour], <MathTex tex="f_u" /> is unbound fraction in blood, and <MathTex tex="CL_{\text{int}}" /> is intrinsic enzymatic metabolizing capacity).
                </p>
              </li>
            </ul>

            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30 mt-3">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/4">
                      Pharmacological Metric
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                      High Hepatic Extraction Drugs (<MathTex tex="E_H > 0.7" />)
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37.5%]">
                      Low Hepatic Extraction Drugs (<MathTex tex="E_H < 0.3" />)
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D59F0F]/15">
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Clearance Behavior</td>
                    <td className="p-3.5 align-top">
                      <strong>Flow-Limited (Perfusion-dependent)</strong>
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Capacity-Limited (Enzyme-dependent)</strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Mathematical Simplification</td>
                    <td className="p-3.5 align-top">
                      Because <MathTex tex="f_u \cdot CL_{\text{int}} \gg Q_H" />:<br />
                      <strong><MathTex tex="CL_H \approx Q_H" /></strong>
                    </td>
                    <td className="p-3.5 align-top">
                      Because <MathTex tex="f_u \cdot CL_{\text{int}} \ll Q_H" />:<br />
                      <strong><MathTex tex="CL_H \approx f_u \cdot CL_{\text{int}}" /></strong>
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Determinants of Clearance</td>
                    <td className="p-3.5 align-top">
                      Alterations in liver blood flow (cardiac output, cirrhosis shunts, beta-blockers).
                    </td>
                    <td className="p-3.5 align-top">
                      Alterations in enzyme activity (CYP induction/inhibition) and protein binding (<MathTex tex="f_u" />). Changes in hepatic blood flow have negligible effect.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Oral Bioavailability (<MathTex tex="F" />)</td>
                    <td className="p-3.5 align-top">
                      <strong>Very Low (<MathTex tex="F < 0.3" />)</strong>; high first-pass hepatic extraction.
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>High (<MathTex tex="F > 0.7" />)</strong>; minimal first-pass hepatic loss.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Representative Drugs</td>
                    <td className="p-3.5 align-top">
                      Propofol, Lidocaine, Morphine, Fentanyl, Propranolol.
                    </td>
                    <td className="p-3.5 align-top">
                      Thiopental, Diazepam, Warfarin, Theophylline, Phenytoin.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* IV. ELIMINATION & EXCRETION */}
        <div className="space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            IV. Elimination &amp; Excretion Parameters
          </h5>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Renal Clearance (<MathTex tex="CL_R" />) &amp; The Physiological Triple Mechanisms
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Definition:</strong> The volume of blood cleared of intact, unchanged drug by the kidneys per unit time.
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="CL_R = \frac{\text{Urinary Excretion Rate}}{C_p} = \frac{Ae_{\Delta t} / \Delta t}{C_{p,\text{midpoint}}} = \frac{\text{Total Amount Excreted in Urine } (Ae_\infty)}{\text{AUC}_{0 \rightarrow \infty}}" display />
                </div>
              </li>
              <li>
                <strong>The Net Physiological Equation:</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="\mathbf{CL_R = (f_u \cdot \text{GFR}) + CL_{\text{tubular secretion}} - CL_{\text{tubular reabsorption}}}" display />
                </div>
                <ol className="list-decimal pl-5 mt-2 space-y-2">
                  <li>
                    <em>Glomerular Filtration:</em> Passive filtration across the glomerular fenestrations. Only{' '}
                    <strong>free, unbound drug (<MathTex tex="f_u" />)</strong> is filtered. Filtered clearance <MathTex tex="= f_u \cdot \text{GFR}" /> (where normal GFR <MathTex tex="\approx 120\text{ mL/min}" />).
                  </li>
                  <li>
                    <em>Active Tubular Secretion:</em> Active carrier-mediated transport via Organic Anion Transporters (
                    <strong>OAT1/OAT3</strong>; clears penicillins, cephalosporins) and Organic Cation Transporters (
                    <strong>OCT2/MATE</strong>; clears morphine) located in the proximal convoluted tubule. Protein binding does <em>not</em> restrict active secretion because the dissociation rate of drug from albumin is faster than renal transit time.
                  </li>
                  <li>
                    <em>Passive Tubular Reabsorption:</em> Concentration-gradient-driven reabsorption across distal tubule cells back into peritubular capillaries. Governed by urine flow and urine <MathTex tex="\text{pH}" /> (ion trapping):
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Weak acids</em> (e.g., salicylates, phenobarbital; <MathTex tex="\text{pKa } 3\text{–}7.5" />): Urinary{' '}
                        <strong>alkalinization</strong> (with IV <MathTex tex="\text{NaHCO}_3" />) shifts the Henderson-Hasselbalch equilibrium to the{' '}
                        <strong>ionized polar form (<MathTex tex="A^-" />)</strong>, blocking passive reabsorption and enhancing renal elimination.
                      </li>
                      <li>
                        <em>Weak bases</em> (e.g., amphetamines, local anaesthetics): Acidification of urine enhances excretion.
                      </li>
                    </ul>
                  </li>
                </ol>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Elimination Rate Constant (<MathTex tex="k_e" />) &amp; Elimination Half-Life (<MathTex tex="t_{1/2}" />)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Elimination Rate Constant (<MathTex tex="k_e" />):</strong> The fraction of total drug mass cleared from the body per unit time under first-order kinetics:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="k_e = \frac{CL}{V_d}" display />
                </div>
              </li>
              <li>
                <strong>Elimination Half-Life (<MathTex tex="t_{1/2}" />):</strong> The time required for the systemic plasma concentration to decline by <strong>50%</strong>:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="t_{1/2} = \frac{\ln(2)}{k_e} = \frac{0.693}{k_e} = \frac{0.693 \cdot V_d}{CL}" display />
                </div>
              </li>
              <li>
                <em>Steady-State Kinetics Rule:</em> It requires{' '}
                <strong>3.3 half-lives to achieve 90% of steady state</strong>,{' '}
                <strong>4 to 5 half-lives to reach <MathTex tex="\ge 95\%" /> steady state</strong>, and{' '}
                <strong>5 half-lives to clear &gt;97% of drug</strong> following cessation.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="pk-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Pharmacokinetic Changes in Special Populations
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-36">
                  Special Population
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Primary Physiological Alterations
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Pharmacokinetic Consequences &amp; Clinical Action
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Neonates &amp; Pediatrics</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      High Total Body Water (TBW: <strong>80–85%</strong> at birth vs. 60% adult).
                    </li>
                    <li>Low total body adipose mass.</li>
                    <li>
                      Reduced plasma albumin &amp; AAG concentration; lower binding affinity; displaced by unconjugated bilirubin.
                    </li>
                    <li>
                      Immature hepatic Phase I &amp; Phase II enzymes (glucuronyltransferase matures by 1–4 years).
                    </li>
                    <li>
                      Depressed GFR &amp; tubular secretion at birth (reaches adult values at 6–12 months).
                    </li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Enlarged <MathTex tex="V_d" /> of Hydrophilic Drugs</strong> (aminoglycosides, succinylcholine):{' '}
                      <strong>Requires higher mg/kg loading doses</strong> to attain target therapeutic peak levels.
                    </li>
                    <li>
                      <strong>Elevated Unbound Free Fraction (<MathTex tex="f_u" />)</strong> of acidic/basic drugs: Exaggerates clinical toxicity at standard doses.
                    </li>
                    <li>
                      <strong>Prolonged Elimination Half-Lives</strong> for hepatically and renally cleared agents: Requires lengthened dosing intervals.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Geriatrics</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      Relative reduction in TBW; <strong>relative increase in body adipose mass</strong> (TBW:fat ratio drops).
                    </li>
                    <li>
                      <strong>Decreased serum albumin</strong>; increased or unchanged AAG.
                    </li>
                    <li>
                      Reduced hepatic mass (by 20–40%) and hepatic blood flow (by 20–40%). Phase I oxidation declines; Phase II conjugation remains preserved.
                    </li>
                    <li>
                      <strong>Progressive decline in GFR</strong> (~1% per year after 40 yr) due to nephron loss. Serum creatinine may appear deceptively normal due to decreased muscle mass.
                    </li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Decreased <MathTex tex="V_d" /> of Hydrophilic Drugs</strong> (elevates initial peaks);{' '}
                      <strong>Increased <MathTex tex="V_d" /> of Lipophilic Drugs</strong> (diazepam, thiopental): Markedly{' '}
                      <strong>prolongs elimination half-lives</strong> and delays emergence.
                    </li>
                    <li>
                      <strong>Reduced Hepatic Clearance:</strong> Decreased flow-limited clearance; elevated oral bioavailability due to reduced first-pass effect.
                    </li>
                    <li>
                      <strong>Reduced Renal Excretion:</strong> Decreased clearance of polar drugs (digoxin, gentamicin, water-soluble beta-blockers); requires universal dose reduction.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Pregnancy (Term)</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Increased plasma volume (+50%)</strong> and increased Total Body Water (+8 L); cardiac output rises 30–50%.
                    </li>
                    <li>
                      Dilutional hypoalbuminemia (albumin falls 30–40%); free fatty acids displace drugs from binding pockets.
                    </li>
                    <li>
                      <strong>Elevated Renal Blood Flow &amp; GFR (+50–80%)</strong>.
                    </li>
                    <li>
                      Progesterone-mediated hepatic enzyme induction (CYP3A4, CYP2D6); estrogen-mediated inhibition of others (CYP1A2). Reduced plasma cholinesterase by 25–30%.
                    </li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Marked Expansion of <MathTex tex="V_d" /></strong> for hydrophilic and lipophilic agents: Demands{' '}
                      <strong>larger initial loading doses</strong> to achieve immediate target biophase levels.
                    </li>
                    <li>
                      <strong>Accelerated Renal Clearance:</strong> Increased GFR accelerates excretion of renally cleared drugs (e.g., ampicillin, low-molecular-weight heparins); requires shortened dosing intervals.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Obesity</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      Massive increase in adipose tissue; moderate expansion of lean body mass (LBM) and absolute blood volume.
                    </li>
                    <li>Albumin normal; AAG and free fatty acids elevated.</li>
                    <li>
                      GFR and hepatic clearance often elevated or maintained per absolute kilogram.
                    </li>
                    <li>Fatty infiltration of liver (NASH) may impair metabolism in advanced disease.</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <p className="font-semibold mb-1">Dosing Weight Scalar Selection:</p>
                  <ol className="list-decimal pl-4 space-y-1.5">
                    <li>
                      <em>Hydrophilic Drugs (Vecuronium, Rocuronium, Remifentanil):</em> Partition poorly into fat; dosed strictly on{' '}
                      <strong>Ideal Body Weight (IBW)</strong> or <strong>Lean Body Mass (LBM)</strong> to prevent life-threatening overdose.
                    </li>
                    <li>
                      <em>Lipophilic Induction Drugs (Propofol, Thiopental):</em> Initial{' '}
                      <strong>bolus dosed on Lean Body Mass (LBM)</strong> (to prevent cardiac collapse), but maintenance continuous infusions dosed on{' '}
                      <strong>Total Body Weight (TBW)</strong> due to accelerated clearance.
                    </li>
                    <li>
                      <em>Succinylcholine:</em> Dosed on <strong>Total Body Weight</strong> due to increased plasma cholinesterase activity.
                    </li>
                  </ol>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Renal Impairment</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>Reduced GFR, impaired active tubular secretion, and loss of nephron mass.</li>
                    <li>
                      Uremic toxin accumulation (hippuric acid) competitively displaces acidic drugs from albumin.
                    </li>
                    <li>Chronic metabolic acidosis reduces the protein binding of weak acids.</li>
                    <li>Hyperhydration / fluid retention increases <MathTex tex="V_d" />.</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Drug and Toxic Metabolite Accumulation:</strong> Loss of renal clearance causes lethal accumulation of parent drugs and active polar metabolites (e.g.,{' '}
                      <strong>Morphine-6-glucuronide [M6G]</strong> causing respiratory arrest;{' '}
                      <strong>Norpethidine</strong> precipitating status epilepticus).
                    </li>
                    <li>
                      <strong>Dosing Adjustment Protocol:</strong> Normal loading dose (<MathTex tex="V_d" /> is unchanged or expanded), followed by{' '}
                      <strong>dose reduction or extended interval</strong> governed by estimated GFR.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Hepatic Disease &amp; Cirrhosis</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      Hepatocellular parenchymal necrosis, architectural fibrosis, and portosystemic shunting (varices).
                    </li>
                    <li>
                      Impaired hepatic microsomal enzyme synthesis (CYP450) and Phase II glucuronidation.
                    </li>
                    <li>
                      <strong>Hypoalbuminemia</strong> and reduced plasma cholinesterase synthesis.
                    </li>
                    <li>
                      Ascites and peripheral edema (significantly expands <MathTex tex="V_d" /> for hydrophilic drugs).
                    </li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Elevated Oral Bioavailability of High-Extraction Drugs</strong> (e.g., propranolol, morphine, verapamil): First-pass loss is lost, causing{' '}
                      <strong>200% to 400% spikes in systemic plasma concentrations</strong> from standard oral doses.
                    </li>
                    <li>
                      <strong>Marked Reduction in Clearance:</strong> Flows and intrinsic enzymatic capacities collapse, prolonging half-lives.
                    </li>
                    <li>
                      <strong>Expanded <MathTex tex="V_d" />:</strong> Ascites acts as an enormous third space, demanding higher initial loading doses.
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="pk-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Pharmacokinetic Modelling
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Compartmental Models
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>One-Compartment Model:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  Assumes the entire body acts as a single, homogenous, well-mixed kinetic container. Following an intravenous bolus, the drug instantaneously distributes throughout <MathTex tex="V_d" /> and undergoes first-order elimination:
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                    <MathTex tex="C_p(t) = C_0 \cdot e^{-k_e \cdot t} = \frac{\text{Dose}}{V_d} \cdot e^{-\left(\frac{CL}{V_d}\right) \cdot t}" display />
                  </div>
                </li>
                <li>
                  <em>Semilogarithmic Plot:</em> A plot of <MathTex tex="\ln(C_p)" /> versus time yields a{' '}
                  <strong>single straight line</strong> with slope <MathTex tex="= -k_e" /> and y-intercept <MathTex tex="= \ln(C_0)" />.
                </li>
              </ul>
            </li>
            <li>
              <strong>Two-Compartment Model:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  Consists of a <strong>central compartment (<MathTex tex="V_1" />)</strong> (blood plus vessel-rich organs) linked reversibly via first-order rate constants (<MathTex tex="k_{12}, k_{21}" />) to a{' '}
                  <strong>peripheral compartment (<MathTex tex="V_2" />)</strong> (muscle and lean tissue), with elimination occurring from <MathTex tex="V_1" /> (<MathTex tex="k_{10}" />):
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5 text-center">
                    <MathTex tex="\frac{dX_1}{dt} = k_{21}X_2 - k_{12}X_1 - k_{10}X_1" display />
                    <MathTex tex="\frac{dX_2}{dt} = k_{12}X_1 - k_{21}X_2" display />
                  </div>
                </li>
                <li>
                  <em>Biexponential Integrated Solution:</em>
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                    <MathTex tex="C_p(t) = A \cdot e^{-\alpha \cdot t} + B \cdot e^{-\beta \cdot t}" display />
                  </div>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1">
                    <li>
                      <strong><MathTex tex="\alpha" /> (Fast Distribution Phase):</strong> Reflects rapid drug movement from <MathTex tex="V_1" /> into <MathTex tex="V_2" />.
                    </li>
                    <li>
                      <strong><MathTex tex="\beta" /> (Slow Elimination Phase):</strong> Reflects terminal drug elimination from the system as drug returns from <MathTex tex="V_2" /> to <MathTex tex="V_1" />.
                    </li>
                    <li>
                      <em>Hybrid Constants:</em> <MathTex tex="A" /> and <MathTex tex="B" /> are the zero-time mathematical concentration intercepts (<MathTex tex="C_0 = A + B" />).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>Three-Compartment Model:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-2">
                <li>
                  Incorporates a central compartment (<MathTex tex="V_1" />), a rapidly equilibrating vessel-intermediate compartment (<MathTex tex="V_2" />), and a{' '}
                  <strong>slowly equilibrating deep tissue compartment (<MathTex tex="V_3" />)</strong> (poorly perfused adipose tissue):
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                    <MathTex tex="C_p(t) = A \cdot e^{-\alpha \cdot t} + B \cdot e^{-\beta \cdot t} + C \cdot e^{-\gamma \cdot t}" display />
                  </div>
                  <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                    (where <MathTex tex="\alpha" /> is rapid distribution, <MathTex tex="\beta" /> is slow redistribution, and <MathTex tex="\gamma" /> is terminal elimination).
                  </p>
                </li>
              </ul>
            </li>
          </ol>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     THREE-COMPARTMENT MAMMILLARY PK MODEL
                                      │
                                 Input (IV)
                                      │
                                      ▼
             k12 ┌──────────────────────────────────────────┐ k13
      ┌──────────┤   CENTRAL COMPARTMENT (V1) (Plasma/VRG)  ├──────────┐
      │          └────────────────────┬─────────────────────┘          │
      ▼                               │                                ▼
┌───────────┐                         │ k10                      ┌───────────┐
│ PERIPHERAL│ k21                     ▼                          │   DEEP    │ k31
│COMPARTMENT│ ───────────────►  ELIMINATION                      │COMPARTMENT│ ────────►
│   (V2)    │               (Hepatic/Renal)                      │   (V3)    │
│  (Muscle) │                                                    │   (Fat)   │
└───────────┘                                                    └───────────┘`}</pre>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Effect-Site (Biophase) Compartment &amp; <MathTex tex="k_{e0}" />
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Clinical Paradox (Hysteresis):</strong> Following an IV bolus of propofol or fentanyl, peak plasma concentration occurs at <MathTex tex="t = 0" />, yet peak clinical hypnosis or pupillary miosis is delayed by 1.5 to 3 minutes. This temporal delay between plasma concentration and drug effect is termed{' '}
              <strong>hysteresis</strong>.
            </li>
            <li>
              <strong>The Virtual Effect Compartment:</strong> Holford and Sheiner formulated a hypothetical mathematical compartment (<MathTex tex="V_e" />) of negligible physical volume linked to the central compartment.
            </li>
            <li>
              <strong>Rate Constant of Elimination from the Effect Site (<MathTex tex="k_{e0}" />):</strong>
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5 text-center">
                <MathTex tex="\frac{dC_e}{dt} = k_{e0} \cdot (C_p - C_e)" display />
                <MathTex tex="t_{1/2}k_{e0} = \frac{\ln(2)}{k_{e0}} = \frac{0.693}{k_{e0}}" display />
              </div>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <MathTex tex="t_{1/2}k_{e0}" /> quantifies the{' '}
                  <strong>equilibration half-life between plasma and the biophase</strong>.
                </li>
                <li>
                  <em>Examples:</em> Remifentanil has a high <MathTex tex="k_{e0}" /> (<MathTex tex="t_{1/2}k_{e0} \approx 1\text{ min}" />; rapid onset), whereas midazolam has a small <MathTex tex="k_{e0}" /> (<MathTex tex="t_{1/2}k_{e0} \approx 4\text{–}6\text{ min}" />; slow onset).
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="pk-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Infusion Kinetics, TCI &amp; Context-Sensitive Half-Time
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Zero-Order Constant-Rate Infusion Kinetics
          </h5>
          <p>
            When a drug is infused at a constant zero-order rate (<MathTex tex="R_0" /> or <MathTex tex="k_0" />), systemic accumulation follows a mirror-image wash-in exponential equation:
          </p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
            <MathTex tex="C_p(t) = \frac{R_0}{CL} \cdot \left(1 - e^{-k_e \cdot t}\right) = C_{\text{ss}} \cdot \left(1 - e^{-k_e \cdot t}\right)" display />
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Steady-State Plateau Concentration (<MathTex tex="C_{\text{ss}}" />):</strong>
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="C_{\text{ss}} = \frac{\text{Infusion Rate } (R_0)}{\text{Clearance } (CL)}" display />
              </div>
            </li>
            <li>
              <em>Fundamental Rule:</em>{' '}
              <strong>Clearance alone dictates the magnitude of <MathTex tex="C_{\text{ss}}" /></strong>.{' '}
              <strong>The elimination half-life alone dictates the time required to reach <MathTex tex="C_{\text{ss}}" /></strong>. Increasing the infusion rate doubles <MathTex tex="C_{\text{ss}}" />, but does <em>not</em> shorten the time to reach steady state.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Designing Rational Dosing Regimens (Loading vs. Maintenance)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Loading Dose (<MathTex tex="LD" />):</strong> Required to attain immediate therapeutic plasma levels without waiting for 4–5 elimination half-lives:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\mathbf{LD = \frac{C_{\text{target}} \cdot V_d}{F}}" display />
              </div>
              <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                (Note: For rapid-acting IV drugs behaving in multi-compartment systems, <MathTex tex="LD" /> is initially calculated using the central volume <MathTex tex="V_1" /> to avoid lethal overshooting of biophase concentrations).
              </p>
            </li>
            <li>
              <strong>Maintenance Dose Rate (<MathTex tex="MD" />):</strong> Replaces drug lost strictly via irreversible clearance:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\mathbf{MD = \frac{C_{\text{target}} \cdot CL}{F}}" display />
              </div>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Target-Controlled Infusions (TCI)
          </h5>
          <p>
            TCI systems utilize microprocessors programmed with three-compartment population PK models (e.g.,{' '}
            <strong>Marsh, Schnider, Eleveld for propofol; Minto for remifentanil</strong>) to deliver computer-modulated infusion rates matching the{' '}
            <strong>BET Scheme (Bolus, Elimination, Transfer)</strong>:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>B (Bolus):</strong> Delivers an initial rapid dose to instantly fill the central volume <MathTex tex="V_1" /> to <MathTex tex="C_{\text{target}}" />.
            </li>
            <li>
              <strong>E (Elimination):</strong> Maintains a continuous base infusion matching clearance from <MathTex tex="V_1" /> (<MathTex tex="R = C_{\text{target}} \cdot k_{10} \cdot V_1" />).
            </li>
            <li>
              <strong>T (Transfer):</strong> Provides a supplementary exponentially declining infusion matching net distribution into peripheral compartments (<MathTex tex="V_2, V_3" />); as tissues equilibrate, transfer rates automatically scale down toward zero.
            </li>
          </ol>
          <p>
            <em>Plasma vs. Effect-Site Targeting:</em> In plasma targeting, the computer adjusts infusion to step-change <MathTex tex="C_p" />, leaving <MathTex tex="C_e" /> to rise slowly. In effect-site targeting, the computer intentionally delivers an initial plasma spike (overshoot) to drive biophase equilibration, followed by an{' '}
            <strong>&ldquo;infusion pause&rdquo;</strong> to prevent overshooting.
          </p>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Context-Sensitive Half-Time (CSHT)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Rigorous Definition:</strong> The{' '}
              <strong>
                time required for the systemic plasma (or biophase) concentration to fall by 50% following the cessation of an infusion designed to maintain a constant steady-state concentration
              </strong>
              , where the <strong>&ldquo;context&rdquo; is the duration of the infusion</strong>.
            </li>
            <li>
              <em>Why CSHT Replaces Terminal Half-Life:</em> Terminal elimination half-life (<MathTex tex="t_{1/2\beta}" />) assumes complete wash-out equilibrium and has zero utility in predicting emergence after infusions. During recovery, plasma concentrations fall by{' '}
              <strong>redistribution into tissues and metabolic clearance</strong>.
            </li>
            <li>
              <em>Mechanisms Across Anaesthetic Infusion Drugs:</em>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Remifentanil:</strong> CSHT is <strong>3 to 5 minutes</strong>, completely{' '}
                  <strong>context-insensitive</strong> for infusions up to 10 hours. Rapid hydrolysis by non-specific blood and tissue esterases eliminates accumulation in peripheral tissue compartments.
                </li>
                <li>
                  <strong>Propofol:</strong> CSHT remains{' '}
                  <strong>&lt;40 minutes for infusions up to 8 hours</strong> because high systemic metabolic clearance (exceeding liver blood flow) clears returning drug before deep tissues fully saturate.
                </li>
                <li>
                  <strong>Fentanyl vs. Sufentanil vs. Alfentanil:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      For short infusions (&lt;2 hours), fentanyl has a short CSHT driven by rapid distribution into muscle and fat.
                    </li>
                    <li>
                      For prolonged infusions (&gt;4 hours), fentanyl&rsquo;s enormous, highly saturated peripheral fat compartments continuously back-diffuse into plasma, driving its CSHT up past{' '}
                      <strong>300 minutes</strong> (fentanyl <MathTex tex="\gg" /> alfentanil <MathTex tex=">" /> sufentanil).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     CONTEXT-SENSITIVE HALF-TIME PROFILE
     CSHT (min)
      300 ┌─────────────────────────────────────────────── Fentanyl
          │                                  /
      200 │                                 /
          │                                /
      100 │                 ──────────────/               Sufentanil
          │         ───────                               Alfentanil
       50 │   ─────                                       Propofol
          │─────────────────────────────────────────────  Remifentanil (3–5 min)
        0 └──────────────────────────────────────────────► Duration of Infusion (h)
          0        2        4        6        8        10`}</pre>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7: MASTER EXAM PITFALLS */}
      <section id="pk-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Conflating Half-Life with Clearance
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates write:{' '}
              <em>&ldquo;Clearance was reduced because the half-life was prolonged.&rdquo;</em>
            </li>
            <li>
              <strong>The Fact:</strong> Clearance is a <strong>primary physiological parameter</strong>. Half-life is a{' '}
              <strong>secondary derived parameter</strong>. An increased half-life is the mathematical <em>result</em> of decreased clearance or increased volume of distribution (<MathTex tex="t_{1/2} = 0.693 \cdot V_d / CL" />), never the cause.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. The Misleading Definition of Context-Sensitive Half-Time
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Defining CSHT as{' '}
              <em>&ldquo;the time for plasma concentration to halve when an infusion is stopped at steady state.&rdquo;</em>
            </li>
            <li>
              <strong>The Fact:</strong> Steady state <strong>may or may not be reached</strong>. CSHT is applicable to an infusion of <strong>any duration</strong>; the essence of the concept is that the halving time{' '}
              <strong>varies continuously as a function of the infusion duration (the context)</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Misunderstanding Flow-Limited vs. Capacity-Limited Clearance
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Claiming that enzyme inducers (e.g., rifampicin, phenytoin) will accelerate the clearance of high-extraction drugs like propofol or lidocaine.
            </li>
            <li>
              <strong>The Fact:</strong> For high-extraction drugs (<MathTex tex="E_H > 0.7" />), hepatic clearance is{' '}
              <strong>perfusion-limited (<MathTex tex="CL_H \approx Q_H" />)</strong>. Inducing enzyme capacity (<MathTex tex="CL_{\text{int}}" />) has minimal effect on systemic clearance because the liver already extracts all drug delivered to it; clearance changes only if{' '}
              <strong>hepatic blood flow</strong> changes.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Incomplete Bioavailability Definitions
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Defining bioavailability simply as{' '}
              <em>&ldquo;the amount of drug absorbed orally.&rdquo;</em>
            </li>
            <li>
              <strong>The Fact:</strong> Bioavailability is a <strong>fraction or ratio</strong> (often expressed as a percentage) of{' '}
              <strong>unchanged drug reaching the systemic circulation</strong>, and applies to{' '}
              <strong>any route of administration</strong> (rectal, sublingual, IM), not merely oral. Full marks require drawing the <MathTex tex="C_p" />–time curve comparing IV and extravascular routes and stating the equation{' '}
              <MathTex tex="F = \frac{\text{AUC}_{\text{route}} \cdot \text{Dose}_{\text{IV}}}{\text{AUC}_{\text{IV}} \cdot \text{Dose}_{\text{route}}}" />.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Dosing Inaccuracies in Obesity
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Using Total Body Weight (TBW) to calculate loading doses of hydrophilic neuromuscular blockers in morbidly obese patients.
            </li>
            <li>
              <strong>The Fact:</strong> Hydrophilic drugs (e.g., vecuronium, rocuronium) do not partition into excess adipose tissue; calculating doses on TBW causes severe overdose and prolonged paralysis. They must be dosed strictly on{' '}
              <strong>Ideal Body Weight (IBW)</strong> or <strong>Lean Body Mass (LBM)</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <PharmacokineticsPyqSection />
    </div>
  );
}
