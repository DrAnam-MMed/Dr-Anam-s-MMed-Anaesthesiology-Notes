import React from 'react';
import { MathTex } from './MathTex';
import { PharmacokineticsPyqSection } from './PharmacokineticsPyqSection';
import pkParametersDiagramImg from '../assets/images/pk_parameters_diagram_1796205074485.jpg';
import bioavailabilityAucImg from '../assets/images/bioavailability_auc_blue_1796208588378.jpg';
import cmaxTmaxCurveImg from '../assets/images/cmax_tmax_curve_clean_1796209785539.jpg';
import volumeOfDistributionImg from '../assets/images/volume_of_distribution_cropped_1796265000000.jpg';
import wellStirredModelImg from '../assets/images/well_stirred_hepatic_model_1796210931584.jpg';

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
          1. Definition
        </h4>

        <div className="space-y-4">
          <p>
            <strong>Pharmacokinetics (PK)</strong> is the quantitative study of the time course of drug absorption, distribution, metabolism, and excretion (ADME), describing mathematically{' '}
            <strong>&ldquo;what the body does to the drug&rdquo;</strong>. It characterizes the relationship between the administered dose, the resulting drug concentrations in physiological fluids (predominantly plasma/blood), and time.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="pk-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Parameters
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
          <img
            loading="lazy"
            decoding="async"
            src={pkParametersDiagramImg}
            alt="Pharmacokinetic parameters schematic categorized across Absorption, Distribution, Metabolism, and Elimination (ADME)"
            referrerPolicy="no-referrer"
            className="w-full max-w-3xl h-auto object-contain rounded-lg"
          />
          <p className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
            Classification of core pharmacokinetic parameters across Absorption, Distribution, Metabolism, and Elimination (ADME).
          </p>
        </div>

        {/* I. ABSORPTION */}
        <div id="pk-sec-2-absorption" className="scroll-mt-6 space-y-6">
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
                <strong>Mathematical Calculation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-3">
                  <li>
                    <em>From Plasma Data (Single Dose):</em>
                    <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
                      <img
                        loading="lazy"
                        decoding="async"
                        src={bioavailabilityAucImg}
                        alt="Plasma concentration versus time curves comparing AUC of an intravenous dose and an oral dose intersecting at Cmax/tmax"
                        referrerPolicy="no-referrer"
                        className="w-full max-w-lg h-auto object-contain rounded-lg"
                      />
                      <figcaption className="mt-3 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed">
                        Comparison of area under the plasma concentration&ndash;time curve (AUC) following IV versus oral dosing; the two curves intersect at oral <MathTex tex="C_{\max} / t_{\max}" />.
                      </figcaption>
                    </figure>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                      <MathTex tex="F = \frac{AUC_{(oral)}}{AUC_{(iv)}}" display />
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
              <li>
                <strong>Factors Which Influence Bioavailability:</strong>
                <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30 mt-2.5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[32%]">
                          Factor Category
                        </th>
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[68%]">
                          Mechanisms &amp; Clinical Relevance
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D59F0F]/15">
                      <tr>
                        <td className="p-3.5 font-semibold align-top">Route of Administration</td>
                        <td className="p-3.5 align-top">
                          Intravenous administration provides <MathTex tex="100\%" /> bioavailability (<MathTex tex="F = 1.0" />) by definition; extravascular routes (oral, sublingual, buccal, rectal, intramuscular, subcutaneous, transdermal, inhalational) depend on membrane permeation and variable pre-systemic loss.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Pharmaceutical &amp; Formulation Factors
                        </td>
                        <td className="p-3.5 align-top">
                          Dosage form (aqueous solution &gt; suspension &gt; capsule &gt; tablet), particle size, crystal polymorphism, excipients/binders, and rate of disintegration and dissolution (often the rate-limiting step for solid oral preparations).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Physicochemical Properties of the Drug
                        </td>
                        <td className="p-3.5 align-top">
                          Molecular size, lipophilicity (lipid solubility), aqueous solubility, chemical stability in gastric acid/luminal enzymes, and <MathTex tex="\text{p}K_a" /> relative to local <MathTex tex="\text{pH}" /> governing the unionized fraction available for passive diffusion.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Gastrointestinal &amp; Physiological Factors
                        </td>
                        <td className="p-3.5 align-top">
                          Gastric emptying rate, intestinal motility and transit time, mucosal surface area, splanchnic blood flow, gut wall integrity, and presence of food (chelation/binding, delayed gastric emptying, or enhanced bile-mediated solubilisation of lipophilic drugs).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Pre-Systemic (First-Pass) Extraction &amp; Efflux
                        </td>
                        <td className="p-3.5 align-top">
                          Luminal enzymatic or bacterial degradation, enterocyte active counter-transport via <strong>P-glycoprotein (ABCB1)</strong>, gut-wall metabolism (e.g., intestinal CYP3A4), and hepatic extraction (<MathTex tex="F = 1 - E_H" />; high-extraction drugs such as lidocaine, propranolol, morphine, and GTN exhibit very low oral bioavailability).
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Patient &amp; Disease Factors
                        </td>
                        <td className="p-3.5 align-top">
                          Age, pharmacogenomic enzyme variation, hepatic dysfunction or portosystemic shunting (which reduces first-pass extraction and markedly increases <MathTex tex="F" /> of high-extraction drugs), and circulatory shock.
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </li>
              <li>
                <strong>Effect of Shock on Bioavailability:</strong>
                <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30 mt-2.5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[32%]">
                          Route / Mechanism
                        </th>
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[68%]">
                          Pathophysiological Impact &amp; Clinical Implications
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D59F0F]/15">
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Oral / Gastrointestinal Route
                        </td>
                        <td className="p-3.5 align-top">
                          <strong>Markedly reduced &amp; erratic:</strong> Sympathetic redistribution of cardiac output away from the splanchnic bed causes gut mucosal hypoperfusion, ischaemia, and bowel wall oedema, reducing transmembrane concentration gradients and absorption. Concurrent gastric stasis and ileus delay gastric emptying (blunting <MathTex tex="C_{\max}" /> and delaying <MathTex tex="T_{\max}" />), making oral therapy unreliable.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          First-Pass Hepatic Extraction
                        </td>
                        <td className="p-3.5 align-top">
                          <strong>Paradoxical increase in systemic bioavailability:</strong> Reduced portal and hepatic blood flow (<MathTex tex="Q_H" />) impairs first-pass clearance of high-extraction drugs; whatever fraction crosses the gut may achieve unexpectedly higher systemic bioavailability or accumulate upon resuscitation and reperfusion.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Intramuscular (IM) &amp; Subcutaneous (SC) Routes
                        </td>
                        <td className="p-3.5 align-top">
                          <strong>Severely impaired:</strong> Peripheral sympathetic vasoconstriction shunts blood away from skin and skeletal muscle, causing sluggish, incomplete absorption and local tissue drug pooling (which may wash unpredictably into the circulation once perfusion is restored). <strong>Key Exception:</strong> In <em>anaphylactic shock</em>, profound systemic vasodilation permits rapid initial absorption of IM adrenaline.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Mucosal &amp; Transdermal Routes
                        </td>
                        <td className="p-3.5 align-top">
                          <strong>Erratic &amp; reduced:</strong> Buccal, sublingual, rectal, and transdermal absorption similarly fail due to cutaneous and mucosal microvascular vasoconstriction.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Clinical Implication
                        </td>
                        <td className="p-3.5 align-top">
                          In shocked patients, avoid extravascular routes and administer critical medications <strong>intravenously</strong> (or intraosseously) to guarantee predictable, complete bioavailability (<MathTex tex="F = 1.0" />).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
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
                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
                  <img
                    loading="lazy"
                    decoding="async"
                    src={cmaxTmaxCurveImg}
                    alt="Plasma drug concentration versus time curve highlighting peak plasma concentration Cmax, time to peak Tmax, therapeutic range between MEC and MSC, onset time, duration of action, and area under the curve"
                    referrerPolicy="no-referrer"
                    className="w-full max-w-lg h-auto object-contain rounded-lg"
                  />
                  <figcaption className="mt-3 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed">
                    Single-dose extravascular plasma concentration&ndash;time profile highlighting <MathTex tex="C_{\max}" /> (where absorption rate equals elimination rate), <MathTex tex="T_{\max}" />, minimum effective concentration (MEC), maximum safe concentration (MSC), and therapeutic range.
                  </figcaption>
                </figure>
              </li>
              <li>
                <em>The &ldquo;Flip-Flop&rdquo; Kinetic Phenomenon:</em> Under typical conditions, <MathTex tex="k_a \gg k_e" />. However, when a drug is formulated as a sustained-release or depot preparation, or when extravascular absorption is slow (e.g., subcutaneous injections in shock),{' '}
                <strong><MathTex tex="k_a < k_e" /></strong>. In this scenario,{' '}
                <strong>the terminal elimination slope reflects the absorption rate constant (<MathTex tex="k_a" />)</strong>, while the initial upstroke is dictated by elimination (<MathTex tex="k_e" />).
              </li>
            </ul>
          </div>

          <div className="space-y-5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Routes of Administration &amp; Factors Affecting Drug Absorption
            </h6>

            {/* A. Classification */}
            <div className="space-y-3">
              <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                A. Classification of Routes of Administration
              </p>
              <p>
                Routes of administration are classified functionally by whether drug enters the systemic circulation directly or must traverse biological membranes:
              </p>

              <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-4">
                <p className="text-center font-serif text-sm font-bold tracking-wide uppercase text-[#D59F0F]">
                  Administration Routes
                </p>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-3 text-sm">
                  <div className="rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3.5 space-y-2">
                    <p className="font-serif font-bold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/20 pb-1.5">
                      Intravascular / Direct Systemic
                    </p>
                    <p className="text-xs italic text-center text-[#5C5852] dark:text-[#A39E93]">
                      Bypasses absorption entirely (<MathTex tex="F = 1.0" />)
                    </p>
                    <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                      <li>Intravenous (IV)</li>
                      <li>Intra-arterial</li>
                    </ul>
                  </div>

                  <div className="lg:col-span-3 rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF]/60 dark:bg-[#1E1A16]/60 p-3.5 space-y-3">
                    <div className="text-center border-b border-[#D59F0F]/20 pb-1.5">
                      <p className="font-serif font-bold text-[#1E3A8A] dark:text-[#93C5FD]">
                        Extravascular Routes
                      </p>
                      <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                        Requires an absorption process (<MathTex tex="F \le 1.0" />)
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      <div className="rounded-lg border border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3 space-y-1.5">
                        <p className="font-serif font-semibold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/15 pb-1">
                          Enteral / Alimentary
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                          <li>Oral (PO)</li>
                          <li>Sublingual (SL)</li>
                          <li>Buccal</li>
                          <li>Rectal (PR)</li>
                        </ul>
                      </div>

                      <div className="rounded-lg border border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3 space-y-1.5">
                        <p className="font-serif font-semibold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/15 pb-1">
                          Parenteral Injections
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                          <li>Intramuscular (IM)</li>
                          <li>Subcutaneous (SC)</li>
                          <li>Intradermal</li>
                        </ul>
                      </div>

                      <div className="rounded-lg border border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3 space-y-1.5">
                        <p className="font-serif font-semibold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/15 pb-1">
                          Transmucosal &amp; Topical
                        </p>
                        <ul className="list-disc pl-4 space-y-1 text-xs sm:text-sm">
                          <li>Inhalation (Pulmonary)</li>
                          <li>Transdermal</li>
                          <li>Intranasal</li>
                          <li>Neuraxial (Epidural / Intrathecal)</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* B. Route-specific factors */}
            <div className="space-y-5">
              <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                B. Factors Affecting Drug Absorption Across Specific Routes
              </p>

              {/* 1. Oral */}
              <div className="space-y-2.5">
                <p className="font-semibold text-[#D59F0F]">
                  1. Oral Administration (PO)
                </p>
                <p>
                  Oral systemic bioavailability is governed sequentially by three fractional factors:
                </p>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                  <MathTex tex="F = F_a \times F_g \times F_h" display />
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="F" /> is total oral bioavailability, <MathTex tex="F_a" /> is the fraction absorbed across the luminal enterocyte membrane, <MathTex tex="F_g" /> is the fraction escaping gut-wall metabolism, and <MathTex tex="F_h" /> is the fraction escaping hepatic first-pass extraction.
                  </p>
                </div>

                <ul className="list-disc pl-5 space-y-2">
                  <li>
                    <strong><MathTex tex="F_a" /> (Fraction Crossing Gut Wall into Enterocytes):</strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-2">
                      <li>
                        <strong>Disintegration &amp; Dissolution:</strong> Solid dosage forms must disintegrate and dissolve into aqueous gastrointestinal fluids before permeation. Dissolution is governed by the <strong>Noyes&ndash;Whitney equation</strong>. Small drug particle size, amorphous salts, and liquid formulations accelerate dissolution and shorten absorption lag time.
                      </li>
                      <li>
                        <strong>Surface Area &amp; Intestinal Perfusion:</strong> Although acidic drugs are predominantly un-ionized in the acidic stomach, <strong>the vast majority of all drugs (acids, bases, and neutrals) are absorbed in the small intestine</strong>. The small intestine&rsquo;s microvilli provide an absorptive surface area of <MathTex tex="\sim 200\text{ m}^2" /> (perfused by <MathTex tex="\sim 1\text{ L/min}" /> capillary blood flow), compared to only <MathTex tex="\sim 1\text{ m}^2" /> and <MathTex tex="150\text{ mL/min}" /> for the stomach.
                      </li>
                      <li>
                        <strong>Gastric Emptying Rate:</strong> Because the small intestine is the primary absorptive site, <strong>gastric emptying is the primary rate-limiting physiological step for rapid oral absorption</strong>. Food (especially fat), trauma, and opioids delay gastric emptying, delaying the time to peak concentration (<MathTex tex="T_{\max}" />).
                      </li>
                      <li>
                        <strong>Transporters:</strong> Efflux pumps such as <strong>P-glycoprotein (ABCB1)</strong> on the apical enterocyte membrane actively pump lipophilic drugs back into the intestinal lumen, limiting absorption.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong><MathTex tex="F_g" /> (Fraction Escaping Gut Enterocyte Metabolism):</strong> Enterocyte <strong>CYP3A4</strong> and glucuronosyltransferases metabolize susceptible drugs (e.g., midazolam, buspirone, simvastatin) during transepithelial transit. Grapefruit juice inhibits enterocyte CYP3A4, substantially increasing oral <MathTex tex="F" />.
                  </li>
                  <li>
                    <strong><MathTex tex="F_h" /> (Fraction Escaping First-Pass Hepatic Extraction):</strong>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="F_h = 1 - E_H = 1 - \frac{CL_{\text{liver}}}{Q_H}" display />
                      <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                        where <MathTex tex="F_h" /> is hepatic availability, <MathTex tex="E_H" /> is hepatic extraction ratio, <MathTex tex="CL_{\text{liver}}" /> is hepatic clearance, and <MathTex tex="Q_H" /> is hepatic blood flow.
                      </p>
                    </div>
                    High hepatic extraction ratio drugs (<MathTex tex="E_H > 0.7" />, e.g., propranolol, morphine, lidocaine) undergo extensive hepatic clearance on first pass, reducing oral bioavailability.
                  </li>
                </ul>

                <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-sm space-y-1.5">
                  <p className="font-serif font-semibold text-[#D59F0F]">
                    Oral Bioavailability Steps: &ldquo;F-A-G-H&rdquo;
                  </p>
                  <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                    <MathTex tex="F = F_a \times F_g \times F_h" />
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>F</strong> &ndash; Total <strong>F</strong>raction bioavailable</li>
                    <li><strong>A</strong> &ndash; Fraction <strong>A</strong>bsorbed across the luminal enterocyte membrane</li>
                    <li><strong>G</strong> &ndash; Fraction escaping <strong>G</strong>ut enterocyte metabolism (CYP3A4)</li>
                    <li><strong>H</strong> &ndash; Fraction escaping <strong>H</strong>epatic first-pass extraction (<MathTex tex="1 - E_H" />)</li>
                  </ul>
                </div>
              </div>

              {/* 2. Sublingual & Buccal */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#D59F0F]">
                  2. Sublingual (SL) &amp; Buccal Administration
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Mechanisms:</strong> Drugs diffuse across non-keratinized oral mucosa into the lingual and sublingual venous plexus, which <strong>drains directly into the superior vena cava (SVC)</strong>.
                  </li>
                  <li>
                    <strong>Key Factors:</strong> Completely <strong>bypasses hepatic first-pass metabolism</strong> and gastrointestinal degradation. High lipid solubility and neutral charge at salivary <MathTex tex="\text{pH}" /> accelerate absorption (e.g., sublingual nitroglycerin acts within 1&ndash;2 minutes, whereas swallowed oral nitroglycerin is almost completely inactivated by hepatic extraction).
                  </li>
                </ul>
              </div>

              {/* 3. Rectal */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#D59F0F]">
                  3. Rectal Administration (PR)
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Dual Venous Drainage Architecture:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Distal Rectum:</em> Drains via inferior and middle rectal veins into the internal iliac system and inferior vena cava, <strong>bypassing the liver</strong>.
                      </li>
                      <li>
                        <em>Proximal Rectum:</em> Drains via the superior rectal vein into the inferior mesenteric and portal veins, <strong>subjecting drug to hepatic first-pass metabolism</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Physiological Limitations:</strong> Rectal absorption is erratic and incomplete due to a small absorptive surface area, absence of villi, presence of feces (which binds and sequesters drug), and active degradation by colonic microflora.
                  </li>
                </ul>
              </div>

              {/* 4. IM & SC */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#D59F0F]">
                  4. Intramuscular (IM) &amp; Subcutaneous (SC) Administration
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Membrane Permeability Advantage:</strong> Unlike the tightly joined gastrointestinal epithelium, subcutaneous and skeletal muscle capillary beds feature loose inter-endothelial junctions (fenestrations). Polar, ionized, and water-soluble molecules up to <strong><MathTex tex="\sim 5,000\text{ Da}" /></strong> penetrate into capillaries rapidly and completely (bioavailability <MathTex tex="F \approx 1.0" />).
                  </li>
                  <li>
                    <strong>Macromolecular Lymphatic Transit:</strong> Large macromolecules and proteins (<MathTex tex=">15,000\text{–}20,000\text{ Da}" />) cannot penetrate capillary pores and depend on slow lymphatic drainage, yielding prolonged <MathTex tex="T_{\max}" /> (hours to days).
                  </li>
                  <li>
                    <strong>Perfusion Rate-Limitation:</strong> Absorption is directly proportional to regional vascular perfusion.
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Vascular hierarchy:</em> Deltoid &gt; Quadriceps / Vastus lateralis &gt; Gluteus &gt; Subcutaneous fat.
                      </li>
                      <li>
                        <em>Vasodilation vs. Vasoconstriction:</em> Local heat, exercise, or massage increases blood flow and accelerates absorption. Co-administration of adrenaline causes local vasoconstriction, delaying systemic absorption (used to prolong local anaesthetic blockade).
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>

              {/* 5. Pulmonary */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#D59F0F]">
                  5. Pulmonary (Inhalation) Administration
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Mechanisms:</strong> The alveolar-capillary membrane provides an absorptive surface area of <MathTex tex="\sim 100\text{ m}^2" />, separated from rich pulmonary blood flow by an ultrathin barrier (<MathTex tex="0.2\text{–}0.5\ \mu\text{m}" />).
                  </li>
                  <li>
                    <strong>Volatile Agents:</strong> Absorption is driven by partial pressure gradients and the <strong>blood:gas partition coefficient (<MathTex tex="\lambda_{\text{b:g}}" />)</strong>; poorly soluble agents (desflurane, sevoflurane) saturate blood rapidly, producing fast wash-in and onset.
                  </li>
                  <li>
                    <strong>Aerosols &amp; Suspensions:</strong> Systemic absorption depends on aerodynamic particle diameter: particles <MathTex tex=">5\text{–}10\ \mu\text{m}" /> impact the oropharynx, particles <MathTex tex="1\text{–}5\ \mu\text{m}" /> deposit in terminal bronchioles, and particles <strong><MathTex tex="<1\ \mu\text{m}" /></strong> reach alveoli for systemic uptake.
                  </li>
                </ul>
              </div>

              {/* 6. Transdermal */}
              <div className="space-y-2">
                <p className="font-semibold text-[#D59F0F]">
                  6. Transdermal Administration
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Rate-Limiting Barrier:</strong> Passive diffusion across the keratinized, lipophilic <strong>stratum corneum</strong> of the epidermis.
                  </li>
                  <li>
                    <strong>Drug Physicochemical Prerequisites:</strong>
                    <ol className="list-decimal pl-5 mt-1 space-y-1">
                      <li>Low daily dose requirement (potency <MathTex tex="<10\text{ mg/day}" />).</li>
                      <li>Low molecular weight (<MathTex tex="<1,000\text{ Da}" />, ideally <MathTex tex="<400\text{–}500\text{ Da}" />).</li>
                      <li>Balanced octanol:water partition coefficient (combined lipid and aqueous solubility to traverse both lipid corneum and aqueous viable dermis).</li>
                      <li>Un-ionized at skin physiological <MathTex tex="\text{pH}" /> (5&ndash;9).</li>
                    </ol>
                  </li>
                  <li>
                    <strong>Physiological Determinants:</strong> Skin thickness (postauricular <MathTex tex="10\text{–}20\ \mu\text{m}" /> vs. palm <MathTex tex="400\ \mu\text{m}" />), local skin temperature, and hydration.
                  </li>
                </ul>

                <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-sm space-y-1.5">
                  <p className="font-serif font-semibold text-[#D59F0F]">
                    Ideal Transdermal Characteristics: &ldquo;P-O-T-E-N-T&rdquo;
                  </p>
                  <ul className="list-disc pl-5 space-y-1">
                    <li><strong>P</strong> &ndash; <strong>P</strong>otent (daily dose requirement <MathTex tex="<10\text{ mg/day}" />)</li>
                    <li><strong>O</strong> &ndash; <strong>O</strong>ctanol:water balance (combined lipid and aqueous solubility)</li>
                    <li><strong>T</strong> &ndash; <strong>T</strong>iny molecular weight (<MathTex tex="<1,000\text{ Da}" />, ideally <MathTex tex="<400\text{–}500\text{ Da}" />)</li>
                    <li><strong>E</strong> &ndash; <strong>E</strong>pidermal tolerance (non-irritating, no contact dermatitis)</li>
                    <li><strong>N</strong> &ndash; <strong>N</strong>eutral / un-ionized at skin physiological <MathTex tex="\text{pH}" /> (5&ndash;9)</li>
                    <li><strong>T</strong> &ndash; <strong>T</strong>issue target systemic (sustained, steady maintenance, e.g., fentanyl, nitroglycerin)</li>
                  </ul>
                </div>
              </div>

              {/* 7. Neuraxial */}
              <div className="space-y-1.5">
                <p className="font-semibold text-[#D59F0F]">
                  7. Neuraxial (Intrathecal &amp; Epidural) Administration
                </p>
                <ul className="list-disc pl-5 space-y-1.5">
                  <li>
                    <strong>Determinants:</strong> Spread and absorption are governed by drug lipophilicity, solution baricity, and molecular ionization (<MathTex tex="\text{p}K_a" />).
                  </li>
                  <li>
                    <em>Lipid Solubility Divergence:</em> Highly lipophilic opioids (fentanyl, diamorphine) rapidly cross meningeal membranes and bind spinal cord white matter, producing rapid segmental analgesia. Hydrophilic <strong>morphine</strong> remains dissolved in cerebrospinal fluid, undergoing rostral bulk CSF flow, creating a risk of <strong>delayed respiratory depression (up to 12&ndash;24 hours post-administration)</strong>.
                  </li>
                </ul>
              </div>

              <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                <div className="w-full max-w-3xl">
                  <p className="font-serif text-base sm:text-lg font-bold text-[#231F20] text-center mb-2">
                    Mode of Administration and Time Course of Drug Concentration
                  </p>
                  <svg
                    viewBox="0 0 760 390"
                    className="w-full h-auto block font-sans"
                    role="img"
                    aria-label="Graph comparing blood drug concentration versus time across Intravenous, Intramuscular, Subcutaneous, and Oral modes of administration"
                  >
                    <defs>
                      <marker
                        id="pk-route-arrow"
                        viewBox="0 0 10 10"
                        refX="8"
                        refY="5"
                        markerWidth="6"
                        markerHeight="6"
                        orient="auto-start-reverse"
                      >
                        <path d="M 0 1 L 10 5 L 0 9 z" fill="#231F20" />
                      </marker>
                    </defs>

                    {/* Subtle horizontal guide lines */}
                    <line x1="78" y1="271" x2="710" y2="271" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="78" y1="202" x2="710" y2="202" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="78" y1="134" x2="710" y2="134" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />
                    <line x1="78" y1="65" x2="710" y2="65" stroke="#E5E7EB" strokeWidth="1" strokeDasharray="4 4" />

                    {/* Axes */}
                    <line
                      x1="78"
                      y1="340"
                      x2="78"
                      y2="34"
                      stroke="#231F20"
                      strokeWidth="2"
                      markerEnd="url(#pk-route-arrow)"
                    />
                    <line
                      x1="78"
                      y1="340"
                      x2="728"
                      y2="340"
                      stroke="#231F20"
                      strokeWidth="2"
                      markerEnd="url(#pk-route-arrow)"
                    />

                    {/* X-axis tick marks */}
                    <line x1="183.3" y1="340" x2="183.3" y2="346" stroke="#5C5852" strokeWidth="1.5" />
                    <line x1="288.7" y1="340" x2="288.7" y2="346" stroke="#5C5852" strokeWidth="1.5" />
                    <line x1="394.0" y1="340" x2="394.0" y2="346" stroke="#5C5852" strokeWidth="1.5" />
                    <line x1="499.3" y1="340" x2="499.3" y2="346" stroke="#5C5852" strokeWidth="1.5" />
                    <line x1="604.7" y1="340" x2="604.7" y2="346" stroke="#5C5852" strokeWidth="1.5" />
                    <line x1="710.0" y1="340" x2="710.0" y2="346" stroke="#5C5852" strokeWidth="1.5" />

                    {/* Axis titles */}
                    <text
                      x="30"
                      y="192"
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="600"
                      fill="#231F20"
                      transform="rotate(-90 30 192)"
                    >
                      Drug concentration in blood (c)
                    </text>
                    <text
                      x="712"
                      y="368"
                      textAnchor="end"
                      fontSize="13.5"
                      fontWeight="600"
                      fill="#231F20"
                    >
                      Time (t)
                    </text>

                    {/* Curves in distinct shades of blue */}
                    {/* 1. Intravenous (Deep Navy Blue) */}
                    <path
                      d="M78.0,81.5 L88.5,103.3 L99.1,123.2 L109.6,141.5 L120.1,158.2 L130.7,173.5 L141.2,187.5 L151.7,200.4 L162.3,212.1 L172.8,222.9 L183.3,232.8 L193.9,241.8 L204.4,250.1 L214.9,257.7 L225.5,264.6 L236.0,270.9 L246.5,276.8 L257.1,282.1 L267.6,287.0 L278.1,291.4 L288.7,295.5 L299.2,299.3 L309.7,302.7 L320.3,305.8 L330.8,308.7 L341.3,311.4 L351.9,313.8 L362.4,316.0 L372.9,318.0 L383.5,319.9 L394.0,321.6 L404.5,323.1 L415.1,324.5 L425.6,325.8 L436.1,327.0 L446.7,328.1 L457.2,329.1 L467.7,330.0 L478.3,330.9 L488.8,331.6 L499.3,332.3 L509.9,333.0 L520.4,333.6 L530.9,334.1 L541.5,334.6 L552.0,335.1 L562.5,335.5 L573.1,335.9 L583.6,336.2 L594.1,336.5 L604.7,336.8 L615.2,337.1 L625.7,337.3 L636.3,337.6 L646.8,337.8 L657.3,338.0 L667.9,338.1 L678.4,338.3 L688.9,338.4 L699.5,338.6 L710.0,338.7"
                      fill="none"
                      stroke="#1E3A8A"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* 2. Intramuscular (Royal Blue) */}
                    <path
                      d="M78.0,340.0 L88.5,253.7 L99.1,199.1 L109.6,166.4 L120.1,148.5 L130.7,140.6 L141.2,139.5 L151.7,142.7 L162.3,148.7 L172.8,156.4 L183.3,165.1 L193.9,174.3 L204.4,183.5 L214.9,192.7 L225.5,201.5 L236.0,210.1 L246.5,218.2 L257.1,226.0 L267.6,233.3 L278.1,240.2 L288.7,246.6 L299.2,252.7 L309.7,258.4 L320.3,263.7 L330.8,268.7 L341.3,273.4 L351.9,277.8 L362.4,281.8 L372.9,285.7 L383.5,289.2 L394.0,292.6 L404.5,295.7 L415.1,298.6 L425.6,301.3 L436.1,303.9 L446.7,306.2 L457.2,308.5 L467.7,310.5 L478.3,312.5 L488.8,314.3 L499.3,316.0 L509.9,317.5 L520.4,319.0 L530.9,320.4 L541.5,321.7 L552.0,322.9 L562.5,324.0 L573.1,325.1 L583.6,326.0 L594.1,327.0 L604.7,327.8 L615.2,328.6 L625.7,329.4 L636.3,330.1 L646.8,330.7 L657.3,331.3 L667.9,331.9 L678.4,332.4 L688.9,332.9 L699.5,333.4 L710.0,333.8"
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* 3. Subcutaneous (Cerulean Blue) */}
                    <path
                      d="M78.0,340.0 L88.5,300.1 L99.1,268.5 L109.6,243.8 L120.1,224.9 L130.7,210.7 L141.2,200.4 L151.7,193.3 L162.3,188.9 L172.8,186.6 L183.3,186.0 L193.9,186.8 L204.4,188.7 L214.9,191.5 L225.5,194.9 L236.0,198.8 L246.5,203.1 L257.1,207.7 L267.6,212.4 L278.1,217.3 L288.7,222.1 L299.2,227.0 L309.7,231.8 L320.3,236.5 L330.8,241.2 L341.3,245.7 L351.9,250.1 L362.4,254.3 L372.9,258.4 L383.5,262.4 L394.0,266.2 L404.5,269.8 L415.1,273.3 L425.6,276.6 L436.1,279.8 L446.7,282.9 L457.2,285.8 L467.7,288.5 L478.3,291.1 L488.8,293.7 L499.3,296.0 L509.9,298.3 L520.4,300.5 L530.9,302.5 L541.5,304.5 L552.0,306.3 L562.5,308.0 L573.1,309.7 L583.6,311.3 L594.1,312.8 L604.7,314.2 L615.2,315.6 L625.7,316.8 L636.3,318.0 L646.8,319.2 L657.3,320.3 L667.9,321.3 L678.4,322.3 L688.9,323.2 L699.5,324.1 L710.0,324.9"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* 4. Oral (Sky Blue) */}
                    <path
                      d="M78.0,340.0 L88.5,325.2 L99.1,312.0 L109.6,300.2 L120.1,289.8 L130.7,280.5 L141.2,272.4 L151.7,265.3 L162.3,259.1 L172.8,253.7 L183.3,249.1 L193.9,245.3 L204.4,242.0 L214.9,239.4 L225.5,237.2 L236.0,235.5 L246.5,234.3 L257.1,233.4 L267.6,232.9 L278.1,232.8 L288.7,232.8 L299.2,233.2 L309.7,233.8 L320.3,234.5 L330.8,235.5 L341.3,236.6 L351.9,237.8 L362.4,239.2 L372.9,240.7 L383.5,242.2 L394.0,243.9 L404.5,245.6 L415.1,247.3 L425.6,249.1 L436.1,250.9 L446.7,252.8 L457.2,254.7 L467.7,256.6 L478.3,258.5 L488.8,260.4 L499.3,262.3 L509.9,264.2 L520.4,266.0 L530.9,267.9 L541.5,269.8 L552.0,271.6 L562.5,273.4 L573.1,275.2 L583.6,276.9 L594.1,278.6 L604.7,280.3 L615.2,282.0 L625.7,283.6 L636.3,285.2 L646.8,286.8 L657.3,288.3 L667.9,289.8 L678.4,291.3 L688.9,292.7 L699.5,294.1 L710.0,295.5"
                      fill="none"
                      stroke="#38BDF8"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Direct callout lines & clean text labels (no inset pictures) */}
                    {/* Intravenous */}
                    <circle cx="88.5" cy="103.3" r="4" fill="#1E3A8A" />
                    <polyline
                      points="88.5,103.3 122,74 146,74"
                      fill="none"
                      stroke="#1E3A8A"
                      strokeWidth="1.5"
                    />
                    <text x="152" y="78" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                      Intravenous (IV)
                    </text>

                    {/* Intramuscular */}
                    <circle cx="172.8" cy="156.4" r="4" fill="#1D4ED8" />
                    <polyline
                      points="172.8,156.4 205,124 230,124"
                      fill="none"
                      stroke="#1D4ED8"
                      strokeWidth="1.5"
                    />
                    <text x="236" y="128" fontSize="13.5" fontWeight="700" fill="#1D4ED8">
                      Intramuscular (IM)
                    </text>

                    {/* Subcutaneous */}
                    <circle cx="267.6" cy="212.4" r="4" fill="#0284C7" />
                    <polyline
                      points="267.6,212.4 302,174 328,174"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="1.5"
                    />
                    <text x="334" y="178" fontSize="13.5" fontWeight="700" fill="#0284C7">
                      Subcutaneous (SC)
                    </text>

                    {/* Oral */}
                    <circle cx="467.7" cy="256.6" r="4" fill="#38BDF8" />
                    <polyline
                      points="467.7,256.6 502,222 528,222"
                      fill="none"
                      stroke="#0284C7"
                      strokeWidth="1.5"
                    />
                    <text x="534" y="226" fontSize="13.5" fontWeight="700" fill="#0369A1">
                      Oral (PO)
                    </text>

                    {/* Compact legend */}
                    <rect
                      x="530"
                      y="46"
                      width="176"
                      height="96"
                      rx="8"
                      fill="#F8F7F4"
                      stroke="#E5E7EB"
                      strokeWidth="1.2"
                    />
                    <line x1="544" y1="65" x2="566" y2="65" stroke="#1E3A8A" strokeWidth="3" strokeLinecap="round" />
                    <text x="574" y="69" fontSize="12" fontWeight="600" fill="#231F20">Intravenous (IV)</text>

                    <line x1="544" y1="86" x2="566" y2="86" stroke="#1D4ED8" strokeWidth="3" strokeLinecap="round" />
                    <text x="574" y="90" fontSize="12" fontWeight="600" fill="#231F20">Intramuscular (IM)</text>

                    <line x1="544" y1="107" x2="566" y2="107" stroke="#0284C7" strokeWidth="3" strokeLinecap="round" />
                    <text x="574" y="111" fontSize="12" fontWeight="600" fill="#231F20">Subcutaneous (SC)</text>

                    <line x1="544" y1="128" x2="566" y2="128" stroke="#38BDF8" strokeWidth="3" strokeLinecap="round" />
                    <text x="574" y="132" fontSize="12" fontWeight="600" fill="#231F20">Oral (PO)</text>
                  </svg>
                </div>
                <figcaption className="mt-3 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed max-w-3xl">
                  Comparative blood drug concentration&ndash;time profiles by mode of administration: intravenous dosing yields immediate peak concentration (<MathTex tex="F = 1.0" />), whereas intramuscular, subcutaneous, and oral administration produce progressively lower <MathTex tex="C_{\max}" /> and longer <MathTex tex="T_{\max}" /> due to absorption and first-pass barriers.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* II. DISTRIBUTION */}
        <div id="pk-sec-2-distribution" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            II. Distribution Parameters
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={volumeOfDistributionImg}
              alt="Volume of distribution diagram contrasting plasma binding (albumin, alpha-1-acid glycoprotein, unbound fraction fu) which restricts Vd and tissue binding (adipose lipid partitioning, intracellular protein and cellular binding) which expands Vd"
              referrerPolicy="no-referrer"
              className="w-full max-w-3xl h-auto object-contain rounded-lg"
            />
            <p className="mt-2.5 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed max-w-3xl">
              <strong>Factors affecting volume of distribution (<MathTex tex="V_d" />):</strong> plasma protein binding (albumin for acidic drugs; <MathTex tex="\alpha_1" />-acid glycoprotein for basic drugs — only the unbound fraction <MathTex tex="f_u" /> crosses capillary endothelium, restricting <MathTex tex="V_d" />), tissue binding and adipose lipid partitioning (which expand <MathTex tex="V_d" />), drug physicochemical properties (molecular size, lipophilicity, and ionization), and patient physiology (total body water, body composition, age, and fluid shifts).
            </p>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Volume of Distribution (<MathTex tex="V_d" />)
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
                <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30 mt-2.5">
                  <table className="w-full text-left border-collapse text-sm">
                    <thead>
                      <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[32%]">
                          Determinant
                        </th>
                        <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[68%]">
                          Mechanism &amp; Effect on <MathTex tex="V_d" />
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#D59F0F]/15">
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Physicochemical Properties
                        </td>
                        <td className="p-3.5 align-top">
                          Molecular size, lipophilicity (octanol:water partition coefficient), and ionization fraction at physiological <MathTex tex="\text{pH } 7.4" />.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Plasma Protein Binding (<MathTex tex="f_u" />)
                        </td>
                        <td className="p-3.5 align-top">
                          Free fraction in plasma. Acidic drugs bind <strong>albumin</strong>; basic drugs bind{' '}
                          <strong><MathTex tex="\alpha_1" />-acid glycoprotein (AAG)</strong>. High plasma binding lowers <MathTex tex="f_u" /> and restricts <MathTex tex="V_d" />.
                        </td>
                      </tr>
                      <tr>
                        <td className="p-3.5 font-semibold align-top">
                          Tissue Binding (<MathTex tex="f_{ut}" />)
                        </td>
                        <td className="p-3.5 align-top">
                          Free fraction in tissues. High tissue binding or extensive lipid storage lowers <MathTex tex="f_{ut}" /> and causes <MathTex tex="V_d" /> to far exceed total physiological body water (e.g., propofol <MathTex tex="V_{\text{ss}} \approx 4\text{ L/kg}" />, digoxin <MathTex tex="V_d \approx 7\text{ L/kg}" />).
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </li>
              <li>
                <strong>Multi-Compartment Volumes of Distribution:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-2.5">
                  <li>
                    <strong>Volume of the Central Compartment (<MathTex tex="V_1" />):</strong> Represents the initial dilutional space immediately following an IV bolus (plasma plus vessel-rich organs):
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_1 = \frac{\text{IV Bolus Dose}}{C_p(0)}" display />
                      <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                        where <MathTex tex="V_1" /> is the central compartment volume, <MathTex tex="\text{IV Bolus Dose}" /> is the administered intravenous bolus dose, and <MathTex tex="C_p(0)" /> is the back-extrapolated plasma drug concentration at time zero (<MathTex tex="t = 0" />).
                      </p>
                    </div>
                  </li>
                  <li>
                    <strong>Steady-State Volume of Distribution (<MathTex tex="V_{\text{ss}}" />):</strong> The true anatomical measure of drug distribution when kinetic equilibrium exists between plasma and all tissue compartments (independent of clearance):
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_{\text{ss}} = V_1 + V_2 + V_3 = \text{Dose}_{\text{IV}} \cdot \frac{\text{AUMC}}{(\text{AUC})^2}" display />
                      <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                        where <MathTex tex="V_{\text{ss}}" /> is steady-state volume of distribution, <MathTex tex="V_1" /> is central volume, <MathTex tex="V_2" /> is fast/shallow peripheral compartment volume (e.g., muscle/lean tissue), <MathTex tex="V_3" /> is slow/deep peripheral compartment volume (e.g., adipose tissue), <MathTex tex="\text{Dose}_{\text{IV}}" /> is the IV dose, <MathTex tex="\text{AUMC}" /> is Area Under the First Moment Curve (<MathTex tex="\int_0^\infty t \cdot C_p \, dt" />), and <MathTex tex="\text{AUC}" /> is Area Under the Concentration&ndash;Time Curve (<MathTex tex="\int_0^\infty C_p \, dt" />).
                      </p>
                    </div>
                  </li>
                  <li>
                    <strong>Volume during the Elimination Phase (<MathTex tex="V_\beta" /> or <MathTex tex="V_{\text{area}}" />):</strong> Calculated from terminal slope kinetics:
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="V_\beta = \frac{CL}{\beta} = \frac{\text{Dose}_{\text{IV}}}{\beta \cdot \text{AUC}}" display />
                      <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                        where <MathTex tex="V_\beta" /> is volume of distribution during the terminal elimination phase, <MathTex tex="CL" /> is total systemic clearance, <MathTex tex="\beta" /> is the terminal elimination rate constant (log-linear terminal slope), <MathTex tex="\text{Dose}_{\text{IV}}" /> is the IV dose, and <MathTex tex="\text{AUC}" /> is total Area Under the Concentration&ndash;Time Curve (<MathTex tex="\text{AUC}_{0 \rightarrow \infty}" />).
                      </p>
                    </div>
                    <p>
                      <em>Crucial distinction:</em> <strong><MathTex tex="V_\beta > V_{\text{ss}} > V_1" /></strong>. <MathTex tex="V_\beta" /> is an overestimation because drug continues to clear irreversibly from the central compartment during the terminal elimination phase.
                    </p>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Clinical Implications of Drug Distribution:</strong>
                <div className="mt-2.5 space-y-4">
                  <div className="space-y-2">
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                      A. Loading Dose Determination (<MathTex tex="LD \propto V_d" />)
                    </p>
                    <p>
                      <em>The Principle:</em> The initial loading dose is designed to immediately achieve a target biophase concentration (<MathTex tex="C_{\text{target}}" />) and depends solely on the volume of distribution (<MathTex tex="V_d" />):
                    </p>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                      <MathTex tex="LD = \frac{C_{\text{target}} \cdot V_d}{F}" display />
                      <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                        where <MathTex tex="LD" /> is the loading dose, <MathTex tex="C_{\text{target}}" /> is the target biophase/plasma concentration, <MathTex tex="V_d" /> is the volume of distribution, and <MathTex tex="F" /> is bioavailability (<MathTex tex="1.0" /> for IV administration).
                      </p>
                    </div>
                    <p className="text-sm italic text-[#5C5852] dark:text-[#A39E93]">
                      <strong>Examiner note:</strong> Clearance does not influence the loading dose.
                    </p>
                    <p className="font-semibold pt-1">Clinical Examples:</p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        <strong>Sepsis, Critical Illness &amp; Burns:</strong> Capillary leak and aggressive fluid resuscitation expand extracellular water and total body water, substantially increasing the <MathTex tex="V_d" /> of hydrophilic drugs (e.g., aminoglycosides, <MathTex tex="\beta" />-lactam antibiotics). Standard loading doses lead to subtherapeutic plasma levels; larger initial loading doses are required to attain the target peak concentration (<MathTex tex="C_{\max}" />) or <MathTex tex="\text{AUC/MIC}" />.
                      </li>
                      <li>
                        <strong>Neonates &amp; Premature Infants:</strong> Total body water represents 80&ndash;90% of body weight (vs. 60% in adults). Hydrophilic drugs (e.g., gentamicin, suxamethonium) distribute into a much larger physiological water volume, demanding higher mg/kg loading doses to produce the same initial target concentration.
                      </li>
                      <li>
                        <strong>Central Compartment Overdosing (<MathTex tex="V_1" /> vs. <MathTex tex="V_{\text{ss}}" />):</strong> In multi-compartmental drugs like lidocaine, administering a loading dose calculated on steady-state <MathTex tex="V_{\text{ss}}" /> (1.3 L/kg) rather than central volume <MathTex tex="V_1" /> (0.5 L/kg) causes transient toxic plasma concentrations; hence, loading doses must be given slowly or split into divided increments.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                      B. Redistribution Governing Emergence vs. Context-Sensitive Half-Time
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        <strong>Single-Bolus Emergence:</strong> For highly lipophilic intravenous anaesthetics (e.g., thiopental, propofol), awakening occurs within 5&ndash;10 minutes. Termination of effect is mediated entirely by rapid redistribution from vessel-rich organs (brain, heart) into intermediate muscle and poorly perfused fat compartments, not by hepatic clearance or elimination.
                      </li>
                      <li>
                        <strong>Prolonged Infusion Accumulation:</strong> During long continuous infusions, peripheral compartments (muscle and adipose tissue) become progressively saturated. Once the infusion ceases, back-diffusion from fat into plasma sustains blood levels, markedly prolonging recovery (reflected by an increasing Context-Sensitive Half-Time [CSHT]).
                      </li>
                      <li>
                        <strong>Contrast:</strong> Thiopental accumulates extensively (elimination <MathTex tex="t_{1/2} = 3.4\text{–}22\text{ hr}" />), resulting in prolonged sedation and hangover after infusions. Conversely, remifentanil undergoes rapid organ-independent blood/tissue esterase hydrolysis (CSHT remains 3&ndash;5 minutes regardless of duration), and propofol maintains a relatively short CSHT due to high clearance exceeding liver blood flow.
                      </li>
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                      C. Alterations in Plasma Protein Binding (<MathTex tex="f_u" />)
                    </p>
                    <p>
                      <em>The Principle:</em> Only free, unbound drug (<MathTex tex="f_u" />) is active at receptor sites, filtered at the glomerulus, or available for non-restricted enzymatic clearance.
                    </p>
                    <p className="font-semibold pt-1">Clinical Examples:</p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        <strong>Hypoalbuminemia &amp; Acidosis:</strong> In liver cirrhosis, nephrotic syndrome, or critical illness, serum albumin synthesis declines. Acidic drugs with high protein binding (e.g., thiopental 80% bound, warfarin 99% bound, phenytoin 90% bound) exhibit a substantial rise in free active drug fraction. In acidosis, the unionized fraction of thiopental increases further, precipitating profound cardiovascular collapse or prolonged hypnosis at standard clinical doses.
                      </li>
                      <li>
                        <strong>Displacement Interactions:</strong> When ceftriaxone or sulfonamides displace unconjugated bilirubin from albumin in neonates, free bilirubin crosses the immature blood&ndash;brain barrier, precipitating kernicterus.
                      </li>
                    </ul>
                  </div>
                </div>
              </li>
            </ul>
          </div>
        </div>

        {/* III. METABOLISM & CLEARANCE */}
        <div id="pk-sec-2-metabolism" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            III. Metabolism Parameters
          </h5>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={wellStirredModelImg}
              alt="The Well-Stirred (Venous Equilibrium) Model of hepatic clearance illustrating arterial inflow Qh·Ca, liver compartment (Qh, CLint, fu), venous outflow Qh·Cv, and hepatic clearance equations"
              referrerPolicy="no-referrer"
              className="w-full max-w-3xl h-auto object-contain rounded-lg"
            />
            <p className="mt-3 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed max-w-3xl">
              The Well-Stirred (Venous Equilibrium) Model of hepatic clearance, where{' '}
              <MathTex tex="Q_h" /> (<MathTex tex="Q_H" />) is hepatic blood flow (~1.5 L/min),{' '}
              <MathTex tex="C_a" /> is arterial (inflow) drug concentration,{' '}
              <MathTex tex="C_v" /> is venous (outflow) drug concentration,{' '}
              <MathTex tex="f_u" /> is the unbound (free) drug fraction in blood,{' '}
              <MathTex tex="C_{\text{lint}}" /> (<MathTex tex="CL_{\text{int}}" />) is intrinsic hepatic clearance (inherent hepatocyte enzymatic metabolizing capacity),{' '}
              <MathTex tex="EH" /> (<MathTex tex="E_H" />) is the hepatic extraction ratio (<MathTex tex="(C_a - C_v)/C_a" />), and{' '}
              <MathTex tex="CL_H" /> is total hepatic clearance (<MathTex tex="Q_h \cdot E_H" />).
            </p>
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
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="CL" /> is total systemic clearance, <MathTex tex="\text{Dose}_{\text{IV}}" /> is the administered intravenous dose, and <MathTex tex="\text{AUC}_{0 \rightarrow \infty}" /> is the cumulative Area Under the Plasma Concentration&ndash;Time Curve from time zero to infinity (derived via the linear-log trapezoidal integration method).
                  </p>
                </div>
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
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="E_H" /> is the hepatic extraction ratio (<MathTex tex="0 \text{ to } 1" />), <MathTex tex="C_{\text{arterial}}" /> is the inflow drug concentration entering the liver (portal venous plus hepatic arterial), <MathTex tex="C_{\text{venous}}" /> is the hepatic venous outflow drug concentration leaving the liver, <MathTex tex="CL_H" /> is hepatic clearance, and <MathTex tex="Q_H" /> is total hepatic blood flow (~1.5 L/min or 90 L/hour).
                  </p>
                </div>
              </li>
              <li>
                <strong>The Well-Stirred Mathematical Model of Organ Clearance:</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="CL_H = Q_H \cdot E_H = Q_H \cdot \left[\frac{f_u \cdot CL_{\text{int}}}{Q_H + f_u \cdot CL_{\text{int}}}\right]" display />
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="CL_H" /> is hepatic clearance, <MathTex tex="Q_H" /> is total hepatic blood flow (~1.5 L/min or 90 L/hour), <MathTex tex="E_H" /> is the hepatic extraction ratio, <MathTex tex="f_u" /> is the unbound (free) fraction of drug in blood, and <MathTex tex="CL_{\text{int}}" /> is intrinsic hepatic clearance (inherent hepatocyte enzymatic metabolizing capacity).
                  </p>
                </div>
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
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Clinical Implications</td>
                    <td className="p-3.5 align-top">
                      <ul className="list-disc pl-4 space-y-2">
                        <li>
                          <strong>Shock &amp; Heart Failure:</strong> Reduced cardiac output (e.g., cardiogenic shock, congestive cardiac failure) causes proportional reductions in <MathTex tex="Q_H" />, resulting in steep declines in clearance and severe toxicity from drugs like lidocaine, propofol, or morphine.
                        </li>
                        <li>
                          <strong>First-Pass Metabolism &amp; Portosystemic Shunting:</strong> High <MathTex tex="E_H" /> dictates low oral bioavailability (<MathTex tex="F = 1 - E_H" />; e.g., oral morphine <MathTex tex="F \approx 15\text{–}30\%" />, propranolol <MathTex tex="F \approx 20\text{–}30\%" />). In cirrhotic patients with portacaval shunts, blood bypasses hepatic parenchyma directly into the vena cava; first-pass extraction is lost, causing a 200% to 400% surge in systemic exposure from standard oral doses (e.g., verapamil, meptazinol, propranolol).
                        </li>
                      </ul>
                    </td>
                    <td className="p-3.5 align-top">
                      <ul className="list-disc pl-4 space-y-2">
                        <li>
                          <strong>Enzyme Induction &amp; Inhibition:</strong> Co-administration of CYP enzyme inducers (e.g., rifampicin, carbamazepine, chronic ethanol) markedly increases <MathTex tex="CL_{\text{int}}" />, accelerating the clearance of warfarin, theophylline, and phenytoin, causing subtherapeutic failure. Conversely, CYP inhibitors (e.g., cimetidine, ketoconazole, amiodarone) dramatically reduce clearance and precipitate clinical toxicity.
                        </li>
                      </ul>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Phase I &amp; Phase II Metabolism
            </h6>

            <div className="space-y-3">
              <p>
                <strong>Phase I Metabolism (Functionalisation Reactions):</strong> Phase I reactions alter molecular lipophilicity by exposing or inserting chemically reactive polar groups.
              </p>

              <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-3">
                <p className="text-center font-serif text-sm font-bold tracking-wide uppercase text-[#D59F0F]">
                  Phase I Metabolic Pathways
                </p>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-sm">
                  <div className="rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3.5 space-y-2">
                    <p className="font-serif font-bold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/20 pb-1.5">
                      Oxidation
                    </p>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      <li>
                        CYP450 monooxygenases (CYP3A4, CYP2D6, CYP2C9, CYP2E1).
                      </li>
                      <li>
                        Hydroxylation, dealkylation, deamination, and desulfuration.
                      </li>
                      <li>
                        Forms reactive intermediates (e.g., CYP2E1 generates NAPQI from paracetamol).
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3.5 space-y-2">
                    <p className="font-serif font-bold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/20 pb-1.5">
                      Reduction
                    </p>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      <li>
                        CYP450-mediated under low tissue oxygen tensions (<MathTex tex="PO_2 < 35\text{ mmHg}" />).
                      </li>
                      <li>
                        Nitro- and azo-reduction; reductive dehalogenation (e.g., halothane <MathTex tex="\rightarrow" /> free radicals).
                      </li>
                    </ul>
                  </div>

                  <div className="rounded-lg border border-[#D59F0F]/25 bg-[#FFFFFF] dark:bg-[#1E1A16] p-3.5 space-y-2">
                    <p className="font-serif font-bold text-center text-[#1E3A8A] dark:text-[#93C5FD] border-b border-[#D59F0F]/20 pb-1.5">
                      Hydrolysis
                    </p>
                    <ul className="list-disc pl-4 space-y-1.5 text-xs sm:text-sm leading-relaxed">
                      <li>
                        Cleavage of ester or amide bonds by water addition.
                      </li>
                      <li>
                        Organ-independent plasma &amp; tissue esterases:
                        <ul className="list-disc pl-4 mt-1 space-y-1">
                          <li>Suxamethonium (butyrylcholinesterase).</li>
                          <li>Remifentanil, esmolol (non-specific esterases).</li>
                        </ul>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-3 pt-1">
              <p>
                <strong>Phase II Metabolism (Conjugation Reactions):</strong> Phase II reactions are synthetic processes in which an endogenous, highly polar, water-soluble substrate is covalently attached to an existing functional group on the parent drug or Phase I metabolite. This shields lipid-soluble domains, rendering the conjugate ionized at physiological <MathTex tex="\text{pH}" /> and preventing tubular reabsorption in the kidney.
              </p>

              <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                      <th colSpan={3} className="p-3 text-center font-serif font-bold uppercase tracking-wide text-[#D59F0F] border-b border-[#D59F0F]/20">
                        Phase II Conjugation Pathways
                      </th>
                    </tr>
                    <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[25%]">
                        Pathway
                      </th>
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[35%]">
                        Co-Substrate
                      </th>
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[40%]">
                        Examples &amp; Clinical Relevance
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D59F0F]/15">
                    <tr>
                      <td className="p-3.5 font-semibold align-top">Glucuronidation</td>
                      <td className="p-3.5 align-top">UDP-glucuronic acid (UDPGA)</td>
                      <td className="p-3.5 align-top">
                        Morphine (M3G, M6G), propofol, lorazepam.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">Sulfation</td>
                      <td className="p-3.5 align-top">PAPS (3&prime;-phosphoadenosine-5&prime;-phosphosulfate)</td>
                      <td className="p-3.5 align-top">
                        Quinol metabolite of propofol; acetaminophen (paracetamol) at normal therapeutic doses.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">Acetylation</td>
                      <td className="p-3.5 align-top">Acetyl-CoA</td>
                      <td className="p-3.5 align-top">
                        Isoniazid, hydralazine, sulfonamides.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">Methylation</td>
                      <td className="p-3.5 align-top">SAMe (S-adenosylmethionine)</td>
                      <td className="p-3.5 align-top">
                        6-mercaptopurine (TPMT); catecholamines (COMT).
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">Glutathione Conjugation</td>
                      <td className="p-3.5 align-top">Glutathione (GSH)</td>
                      <td className="p-3.5 align-top">
                        Essential for detoxifying reactive electrophiles (e.g., NAPQI).
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* IV. ELIMINATION */}
        <div id="pk-sec-2-elimination" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-bold text-[#D59F0F]">
            IV. Elimination Parameters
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
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="CL_R" /> is renal clearance, <MathTex tex="C_p" /> is plasma drug concentration, <MathTex tex="Ae_{\Delta t}" /> is the amount of unchanged drug excreted in urine over collection interval <MathTex tex="\Delta t" />, <MathTex tex="C_{p,\text{midpoint}}" /> is plasma concentration at the midpoint of <MathTex tex="\Delta t" />, <MathTex tex="Ae_\infty" /> is total cumulative amount excreted unchanged in urine, and <MathTex tex="\text{AUC}_{0 \rightarrow \infty}" /> is total area under the plasma concentration&ndash;time curve.
                  </p>
                </div>
              </li>
              <li>
                <strong>The Net Physiological Equation:</strong>
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="\mathbf{CL_R = (f_u \cdot \text{GFR}) + CL_{\text{tubular secretion}} - CL_{\text{tubular reabsorption}}}" display />
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="CL_R" /> is net renal clearance, <MathTex tex="f_u" /> is unbound (free) fraction of drug in plasma, <MathTex tex="\text{GFR}" /> is glomerular filtration rate, <MathTex tex="CL_{\text{tubular secretion}}" /> is active proximal tubular secretion clearance, and <MathTex tex="CL_{\text{tubular reabsorption}}" /> is passive or active tubular reabsorption clearance.
                  </p>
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
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="k_e" /> is the first-order elimination rate constant (<MathTex tex="\text{time}^{-1}" />), <MathTex tex="CL" /> is total systemic clearance, and <MathTex tex="V_d" /> is apparent volume of distribution.
                  </p>
                </div>
              </li>
              <li>
                <strong>Elimination Half-Life (<MathTex tex="t_{1/2}" />):</strong> The time required for the systemic plasma concentration to decline by <strong>50%</strong>:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="t_{1/2} = \frac{\ln(2)}{k_e} = \frac{0.693}{k_e} = \frac{0.693 \cdot V_d}{CL}" display />
                  <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    where <MathTex tex="t_{1/2}" /> is elimination half-life, <MathTex tex="\ln(2) \approx 0.693" /> is the natural logarithm of 2, <MathTex tex="k_e" /> is the elimination rate constant, <MathTex tex="V_d" /> is volume of distribution, and <MathTex tex="CL" /> is total systemic clearance.
                  </p>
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

      {/* SECTION 3 */}
      <section id="pk-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Pharmacokinetic Changes in Special Populations
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-36">
                  Special Population
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Physiological Alterations
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Pharmacokinetic Consequences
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

      {/* SECTION 4 */}
      <section id="pk-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Pharmacokinetic Modelling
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
                  <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <div className="w-full max-w-lg">
                      <svg
                        viewBox="0 0 540 385"
                        className="w-full h-auto block font-sans not-italic"
                        style={{ fontStyle: 'normal' }}
                        role="img"
                        aria-label="Semilogarithmic graph of plasma drug concentration in micrograms per milliliter versus time in hours demonstrating a single straight line and determination of elimination half-life t1/2 from 4 to 2 micrograms per milliliter between 8 and 12 hours"
                      >
                        <defs>
                          <marker
                            id="pk-onecomp-arrow"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#231F20" />
                          </marker>
                        </defs>

                        {/* Y-axis & X-axis */}
                        <line x1="115" y1="325" x2="115" y2="35" stroke="#231F20" strokeWidth="2.2" />
                        <line x1="115" y1="325" x2="495" y2="325" stroke="#231F20" strokeWidth="2.2" />

                        {/* Y-axis logarithmic (powers of 2) ticks & labels */}
                        {[
                          { label: '32', y: 35 },
                          { label: '16', y: 93 },
                          { label: '8', y: 151 },
                          { label: '4', y: 209 },
                          { label: '2', y: 267 },
                          { label: '1', y: 325 },
                        ].map((tick) => (
                          <g key={tick.label}>
                            <line
                              x1="107"
                              y1={tick.y}
                              x2="115"
                              y2={tick.y}
                              stroke="#231F20"
                              strokeWidth="2"
                            />
                            <text
                              x="99"
                              y={tick.y + 4.5}
                              textAnchor="end"
                              fontSize="13.5"
                              fontWeight="600"
                              fill="#231F20"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}

                        {/* X-axis linear time ticks & labels */}
                        {[
                          { label: '0', x: 115 },
                          { label: '2', x: 175 },
                          { label: '4', x: 235 },
                          { label: '6', x: 295 },
                          { label: '8', x: 355 },
                          { label: '10', x: 415 },
                          { label: '12', x: 475 },
                        ].map((tick) => (
                          <g key={tick.label}>
                            <line
                              x1={tick.x}
                              y1="325"
                              x2={tick.x}
                              y2="332"
                              stroke="#231F20"
                              strokeWidth="2"
                            />
                            <text
                              x={tick.x}
                              y="349"
                              textAnchor="middle"
                              fontSize="13.5"
                              fontWeight="600"
                              fill="#231F20"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}

                        {/* Y-axis title (upright, no italics) */}
                        <text
                          x="32"
                          y="180"
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="700"
                          letterSpacing="0.03em"
                          fill="#231F20"
                          transform="rotate(-90 32 180)"
                        >
                          PLASMA DRUG CONCENTRATION
                        </text>
                        <text
                          x="51"
                          y="180"
                          textAnchor="middle"
                          fontSize="12.5"
                          fontWeight="600"
                          fill="#231F20"
                          transform="rotate(-90 51 180)"
                        >
                          (&mu;g/ml)
                        </text>

                        {/* X-axis title */}
                        <text
                          x="305"
                          y="374"
                          textAnchor="middle"
                          fontSize="13.5"
                          fontWeight="700"
                          letterSpacing="0.03em"
                          fill="#231F20"
                        >
                          TIME (hours)
                        </text>

                        {/* Blue dashed drop-lines illustrating t1/2 from C = 4 (8 h) to C = 2 (12 h) */}
                        <polyline
                          points="115,209 355,209 355,325"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="1.75"
                          strokeDasharray="6 4"
                        />
                        <polyline
                          points="115,267 475,267 475,325"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="1.75"
                          strokeDasharray="6 4"
                        />

                        {/* Half-life double-headed arrow */}
                        <line
                          x1="359"
                          y1="300"
                          x2="471"
                          y2="300"
                          stroke="#231F20"
                          strokeWidth="1.6"
                          markerStart="url(#pk-onecomp-arrow)"
                          markerEnd="url(#pk-onecomp-arrow)"
                        />
                        <text
                          x="415"
                          y="290"
                          textAnchor="middle"
                          fontSize="14.5"
                          fontWeight="700"
                          fill="#231F20"
                        >
                          t
                          <tspan dy="3" fontSize="10.5" fontWeight="700">
                            1/2
                          </tspan>
                        </text>

                        {/* Back-extrapolated dashed segment (t = 0 to t = 4) and solid elimination line (t = 4 to t = 13) */}
                        <line
                          x1="115"
                          y1="93"
                          x2="235"
                          y2="151"
                          stroke="#231F20"
                          strokeWidth="2.1"
                          strokeDasharray="7 5"
                        />
                        <line
                          x1="235"
                          y1="151"
                          x2="505"
                          y2="281.5"
                          stroke="#231F20"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                        />

                        {/* Y-intercept back-extrapolation marker at (0, 16) */}
                        <path
                          d="M111,89 L119,97 M119,89 L111,97"
                          stroke="#231F20"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                        />

                        {/* Measured plasma concentration points */}
                        {[
                          { x: 175, y: 122 },
                          { x: 235, y: 151 },
                          { x: 295, y: 180 },
                          { x: 355, y: 209 },
                          { x: 475, y: 267 },
                        ].map((pt, idx) => (
                          <circle
                            key={idx}
                            cx={pt.x}
                            cy={pt.y}
                            r="3.8"
                            fill="#60A5FA"
                            stroke="#231F20"
                            strokeWidth="1.6"
                          />
                        ))}
                      </svg>
                    </div>
                  </figure>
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
                  <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <div className="w-full max-w-lg">
                      <svg
                        viewBox="0 0 540 385"
                        className="w-full h-auto block font-sans not-italic"
                        style={{ fontStyle: 'normal' }}
                        role="img"
                        aria-label="Semilogarithmic graph of plasma drug concentration versus time for a two-compartment model showing a rapid initial distribution phase followed by a linear terminal elimination phase with half-life t1/2 between 8 and 12 hours"
                      >
                        <defs>
                          <marker
                            id="pk-twocomp-arrow"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#231F20" />
                          </marker>
                        </defs>

                        {/* Y-axis & X-axis */}
                        <line x1="115" y1="325" x2="115" y2="35" stroke="#231F20" strokeWidth="2.2" />
                        <line x1="115" y1="325" x2="495" y2="325" stroke="#231F20" strokeWidth="2.2" />

                        {/* Y-axis logarithmic (powers of 2) ticks & labels */}
                        {[
                          { label: '32', y: 35 },
                          { label: '16', y: 93 },
                          { label: '8', y: 151 },
                          { label: '4', y: 209 },
                          { label: '2', y: 267 },
                          { label: '1', y: 325 },
                        ].map((tick) => (
                          <g key={tick.label}>
                            <line
                              x1="107"
                              y1={tick.y}
                              x2="115"
                              y2={tick.y}
                              stroke="#231F20"
                              strokeWidth="2"
                            />
                            <text
                              x="99"
                              y={tick.y + 4.5}
                              textAnchor="end"
                              fontSize="13.5"
                              fontWeight="600"
                              fill="#231F20"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}

                        {/* X-axis linear time ticks & labels */}
                        {[
                          { label: '0', x: 115 },
                          { label: '2', x: 175 },
                          { label: '4', x: 235 },
                          { label: '6', x: 295 },
                          { label: '8', x: 355 },
                          { label: '10', x: 415 },
                          { label: '12', x: 475 },
                        ].map((tick) => (
                          <g key={tick.label}>
                            <line
                              x1={tick.x}
                              y1="325"
                              x2={tick.x}
                              y2="332"
                              stroke="#231F20"
                              strokeWidth="2"
                            />
                            <text
                              x={tick.x}
                              y="349"
                              textAnchor="middle"
                              fontSize="13.5"
                              fontWeight="600"
                              fill="#231F20"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}

                        {/* Y-axis title (upright, no italics) */}
                        <text
                          x="32"
                          y="180"
                          textAnchor="middle"
                          fontSize="13"
                          fontWeight="700"
                          letterSpacing="0.03em"
                          fill="#231F20"
                          transform="rotate(-90 32 180)"
                        >
                          PLASMA DRUG CONCENTRATION
                        </text>
                        <text
                          x="51"
                          y="180"
                          textAnchor="middle"
                          fontSize="12.5"
                          fontWeight="600"
                          fill="#231F20"
                          transform="rotate(-90 51 180)"
                        >
                          (&mu;g/ml)
                        </text>

                        {/* X-axis title */}
                        <text
                          x="305"
                          y="374"
                          textAnchor="middle"
                          fontSize="13.5"
                          fontWeight="700"
                          letterSpacing="0.03em"
                          fill="#231F20"
                        >
                          TIME (hours)
                        </text>

                        {/* Blue vertical dashed drop-lines illustrating t1/2 from t = 8 h to t = 12 h */}
                        <line
                          x1="355"
                          y1="209"
                          x2="355"
                          y2="325"
                          stroke="#1D4ED8"
                          strokeWidth="1.75"
                          strokeDasharray="6 4"
                        />
                        <line
                          x1="475"
                          y1="267"
                          x2="475"
                          y2="325"
                          stroke="#1D4ED8"
                          strokeWidth="1.75"
                          strokeDasharray="6 4"
                        />

                        {/* Half-life double-headed arrow */}
                        <line
                          x1="359"
                          y1="300"
                          x2="471"
                          y2="300"
                          stroke="#231F20"
                          strokeWidth="1.6"
                          markerStart="url(#pk-twocomp-arrow)"
                          markerEnd="url(#pk-twocomp-arrow)"
                        />
                        <text
                          x="415"
                          y="290"
                          textAnchor="middle"
                          fontSize="14.5"
                          fontWeight="700"
                          fill="#231F20"
                        >
                          t
                          <tspan dy="3" fontSize="10.5" fontWeight="700">
                            1/2
                          </tspan>
                        </text>

                        {/* Biexponential curve */}
                        <path
                          d="M115.0,43.2 L118.0,48.6 L121.0,53.7 L125.5,61.0 L130.0,67.8 L137.5,78.0 L145.0,87.1 L152.5,95.1 L160.0,102.2 L175.0,114.5 L190.0,124.8 L205.0,133.9 L220.0,142.2 L235.0,150.1 L265.0,165.2 L295.0,179.9 L325.0,194.5 L355.0,209.0 L385.0,223.5 L415.0,238.0 L445.0,252.5 L475.0,267.0 L499.0,278.6"
                          fill="none"
                          stroke="#231F20"
                          strokeWidth="2.1"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Measured plasma concentration points */}
                        {[
                          { x: 121, y: 53.7 },
                          { x: 128.5, y: 65.6 },
                          { x: 145, y: 87.1 },
                          { x: 160, y: 102.2 },
                          { x: 175, y: 114.5 },
                          { x: 235, y: 150.1 },
                          { x: 295, y: 179.9 },
                          { x: 355, y: 209 },
                          { x: 415, y: 238 },
                          { x: 475, y: 267 },
                        ].map((pt, idx) => (
                          <circle
                            key={idx}
                            cx={pt.x}
                            cy={pt.y}
                            r="3.8"
                            fill="#60A5FA"
                            stroke="#231F20"
                            strokeWidth="1.6"
                          />
                        ))}
                      </svg>
                    </div>
                  </figure>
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
                <li className="space-y-3">
                  <p>
                    The <strong>three-compartment model</strong> is a mathematical <strong>mammillary model</strong> (a central compartment connected to peripheral compartments, with no direct links between peripheral compartments) used to predict plasma drug concentrations over time—especially for intravenous anaesthetic agents.
                  </p>

                  <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <div className="w-full max-w-3xl">
                      <svg
                        viewBox="0 0 770 440"
                        className="w-full h-auto block font-sans not-italic"
                        style={{ fontStyle: 'normal' }}
                        role="img"
                        aria-label="Hydraulic three-compartment pharmacokinetic model illustrating 3 volumes of distribution (V3 slow, V1 central plasma concentration, V2 fast) and 3 clearances (Cl3 narrow pipe into larger V3 container, Cl2 wide pipe into smaller V2 container, and Cl1 elimination outflow from V1) with intravenous infusion into V1"
                      >
                        <defs>
                          <marker
                            id="pk-3comp-cyl-arrow-royal"
                            viewBox="0 0 10 10"
                            refX="8.5"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563EB" />
                          </marker>
                          <marker
                            id="pk-3comp-cyl-arrow-cerulean"
                            viewBox="0 0 10 10"
                            refX="8.5"
                            refY="5"
                            markerWidth="6"
                            markerHeight="6"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284C7" />
                          </marker>
                        </defs>

                        {/* Top-left summary labels */}
                        <text
                          x="14"
                          y="114"
                          fontSize="16.5"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          3 volumes of distribution
                        </text>
                        <text
                          x="14"
                          y="162"
                          fontSize="16.5"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          3 clearances
                        </text>

                        {/* V3 Cylinder (Left, Largest, SLOW) */}
                        <path
                          d="M 237 104 A 78 17 0 0 0 393 104 L 393 304 A 78 18 0 0 1 237 304 Z"
                          fill="#EFF6FF"
                        />
                        <ellipse
                          cx="315"
                          cy="104"
                          rx="78"
                          ry="17"
                          fill="#DBEAFE"
                          fillOpacity="0.65"
                          stroke="#2563EB"
                          strokeWidth="1.6"
                          strokeDasharray="5 4"
                        />
                        <path
                          d="M 237 34 L 237 304 A 78 18 0 0 0 393 304 L 393 34"
                          fill="none"
                          stroke="#2563EB"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx="315"
                          cy="34"
                          rx="78"
                          ry="18"
                          fill="#FFFFFF"
                          fillOpacity="0.45"
                          stroke="#2563EB"
                          strokeWidth="2"
                        />
                        <text
                          x="315"
                          y="262"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          SLOW
                        </text>
                        <text
                          x="355"
                          y="340"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          V
                          <tspan dy="4" fontSize="11.5" fontWeight="700">
                            3
                          </tspan>
                        </text>

                        {/* V2 Cylinder (Right, Medium-Small, FAST) */}
                        <path
                          d="M 640 132 A 34 8.5 0 0 0 708 132 L 708 342 A 34 9 0 0 1 640 342 Z"
                          fill="#E0F2FE"
                        />
                        <ellipse
                          cx="674"
                          cy="132"
                          rx="34"
                          ry="8.5"
                          fill="#BAE6FD"
                          fillOpacity="0.7"
                          stroke="#0284C7"
                          strokeWidth="1.6"
                          strokeDasharray="4.5 3.5"
                        />
                        <path
                          d="M 640 78 L 640 342 A 34 9 0 0 0 708 342 L 708 78"
                          fill="none"
                          stroke="#0284C7"
                          strokeWidth="2"
                        />
                        <ellipse
                          cx="674"
                          cy="78"
                          rx="34"
                          ry="9"
                          fill="#FFFFFF"
                          fillOpacity="0.45"
                          stroke="#0284C7"
                          strokeWidth="2"
                        />
                        <text
                          x="674"
                          y="230"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="700"
                          fill="#0369A1"
                        >
                          FAST
                        </text>
                        <text
                          x="694"
                          y="374"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="700"
                          fill="#0369A1"
                        >
                          V
                          <tspan dy="4" fontSize="11.5" fontWeight="700">
                            2
                          </tspan>
                        </text>

                        {/* Connecting Pipe Cl3 (Narrower pipe: V3 <-> V1) */}
                        <path
                          d="M 393 286 L 506 298 L 506 306 L 393 294 Z"
                          fill="#EFF6FF"
                          stroke="#2563EB"
                          strokeWidth="1.7"
                          strokeLinejoin="round"
                        />
                        <text
                          x="435"
                          y="322"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          Cl
                          <tspan dy="3.5" fontSize="11" fontWeight="700">
                            3
                          </tspan>
                        </text>

                        {/* Connecting Pipe Cl2 (Wider pipe: V1 <-> V2) */}
                        <path
                          d="M 538 296 L 640 310 L 640 328 L 538 314 Z"
                          fill="#E0F2FE"
                          stroke="#0284C7"
                          strokeWidth="1.8"
                          strokeLinejoin="round"
                        />
                        <text
                          x="588"
                          y="344"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fill="#0369A1"
                        >
                          Cl
                          <tspan dy="3.5" fontSize="11" fontWeight="700">
                            2
                          </tspan>
                        </text>

                        {/* V1 Cylinder (Central, Narrowest, Plasma concentration) */}
                        <path
                          d="M 506 114 A 16 5 0 0 0 538 114 L 538 328 A 16 5.5 0 0 1 506 328 Z"
                          fill="#DBEAFE"
                        />
                        <ellipse
                          cx="522"
                          cy="114"
                          rx="16"
                          ry="5"
                          fill="#93C5FD"
                          fillOpacity="0.65"
                          stroke="#1E3A8A"
                          strokeWidth="1.5"
                          strokeDasharray="3.5 3"
                        />
                        <path
                          d="M 506 68 L 506 328 A 16 5.5 0 0 0 538 328 L 538 68"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="2.1"
                        />
                        <ellipse
                          cx="522"
                          cy="68"
                          rx="16"
                          ry="5.5"
                          fill="#FFFFFF"
                          fillOpacity="0.5"
                          stroke="#1E3A8A"
                          strokeWidth="2.1"
                        />
                        <text
                          x="488"
                          y="204"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fill="#1E3A8A"
                          transform="rotate(-90 488 204)"
                        >
                          Plasma concentration
                        </text>
                        <text
                          x="522"
                          y="355"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          V
                          <tspan dy="4" fontSize="11.5" fontWeight="700">
                            1
                          </tspan>
                        </text>

                        {/* Cl1 Elimination Pipe from V1 */}
                        <path
                          d="M 518 309 L 408 344 L 408 352 L 518 317 Z"
                          fill="#DBEAFE"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeLinejoin="round"
                        />
                        <ellipse
                          cx="408"
                          cy="348"
                          rx="2.2"
                          ry="4"
                          fill="#BFDBFE"
                          stroke="#1E3A8A"
                          strokeWidth="1.5"
                        />
                        <line
                          x1="404"
                          y1="346"
                          x2="372"
                          y2="356"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeDasharray="2.5 3"
                        />
                        <line
                          x1="404"
                          y1="350"
                          x2="372"
                          y2="360"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeDasharray="2.5 3"
                        />
                        <text
                          x="456"
                          y="358"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          Cl
                          <tspan dy="3.5" fontSize="11" fontWeight="700">
                            1
                          </tspan>
                        </text>
                        <text
                          x="364"
                          y="364"
                          textAnchor="end"
                          fontSize="15.5"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          Metabolism and elimination
                        </text>

                        {/* Top-right Intravenous infusion spout & dotted stream */}
                        <path
                          d="M 566 17 L 522 33 L 525 40 L 569 24 Z"
                          fill="#DBEAFE"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeLinejoin="round"
                        />
                        <line
                          x1="521"
                          y1="37"
                          x2="521"
                          y2="112"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeDasharray="2.5 3"
                        />
                        <line
                          x1="525"
                          y1="39"
                          x2="525"
                          y2="112"
                          stroke="#1E3A8A"
                          strokeWidth="1.7"
                          strokeDasharray="2.5 3"
                        />
                        <text
                          x="580"
                          y="26"
                          fontSize="16"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          Intravenous infusion
                        </text>

                        {/* Left callout: Larger container but smaller entrance pipe */}
                        <text
                          x="14"
                          y="256"
                          fontSize="15.5"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          Larger container but
                        </text>
                        <text
                          x="14"
                          y="277"
                          fontSize="15.5"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          smaller entrance pipe
                        </text>
                        <line
                          x1="196"
                          y1="266"
                          x2="386"
                          y2="288"
                          stroke="#2563EB"
                          strokeWidth="3.2"
                          markerEnd="url(#pk-3comp-cyl-arrow-royal)"
                        />

                        {/* Bottom callout: Smaller container but larger entrance pipe */}
                        <text
                          x="348"
                          y="420"
                          textAnchor="middle"
                          fontSize="15.5"
                          fontWeight="700"
                          fill="#0369A1"
                        >
                          Smaller container but larger entrance pipe
                        </text>
                        <line
                          x1="518"
                          y1="406"
                          x2="634"
                          y2="328"
                          stroke="#0284C7"
                          strokeWidth="3.2"
                          markerEnd="url(#pk-3comp-cyl-arrow-cerulean)"
                        />
                      </svg>
                    </div>
                  </figure>
                  <ul className="list-disc pl-5 space-y-1.5">
                    <li>
                      <strong>Key Concept:</strong> Compartments are <strong>virtual mathematical volumes</strong>, not true anatomical spaces, even though they are conceptually grouped by tissue perfusion.
                    </li>
                    <li>
                      <strong><MathTex tex="V_1" /> (Central Compartment):</strong> Plasma plus instantaneously equilibrating, vessel-rich tissues. Drugs are injected into and sampled from <MathTex tex="V_1" />, and elimination (<MathTex tex="k_{10}" />) occurs exclusively from <MathTex tex="V_1" />.
                    </li>
                    <li>
                      <strong><MathTex tex="V_2" /> (Rapidly Equilibrating Peripheral Compartment):</strong> Well-perfused tissues with slower uptake than <MathTex tex="V_1" /> (e.g., muscle). Linked to <MathTex tex="V_1" /> via micro-rate constants <MathTex tex="k_{12}" /> and <MathTex tex="k_{21}" />.
                    </li>
                    <li>
                      <strong><MathTex tex="V_3" /> (Slowly Equilibrating / Deep Compartment):</strong> Poorly perfused tissues with very slow uptake (e.g., adipose tissue). Linked to <MathTex tex="V_1" /> via <MathTex tex="k_{13}" /> and <MathTex tex="k_{31}" />.
                    </li>
                    <li>
                      <strong>Effect-Site Compartment (<MathTex tex="C_e" />):</strong> In Target-Controlled Infusion (TCI), a virtual compartment of negligible volume is attached to <MathTex tex="V_1" /> with an equilibration rate constant <MathTex tex="k_{e0}" /> (and equilibration half-life <MathTex tex="t_{1/2}k_{e0}" />) to account for the lag between plasma concentration and brain effect.
                    </li>
                    <li>
                      <strong>Steady-State Volume (<MathTex tex="V_{\text{dss}}" />):</strong> The sum of all compartment volumes (<MathTex tex="V_1 + V_2 + V_3" />).
                    </li>
                  </ul>

                  <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <div className="w-full max-w-2xl">
                      <svg
                        viewBox="0 0 720 344"
                        className="w-full h-auto block font-sans not-italic"
                        style={{ fontStyle: 'normal' }}
                        role="img"
                        aria-label="Three-compartment pharmacokinetic model with Effect Site showing Drug Delivery into central compartment V1, bidirectional transfer with peripheral compartments V3 (k13, k31) and V2 (k12, k21), elimination via k10, and transfer to the Effect Site compartment (k1e, ke0)"
                      >
                        <defs>
                          <marker
                            id="pk-3comp-es-navy"
                            viewBox="0 0 10 10"
                            refX="9"
                            refY="5"
                            markerWidth="6.5"
                            markerHeight="6.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                          </marker>
                          <marker
                            id="pk-3comp-es-royal"
                            viewBox="0 0 10 10"
                            refX="9"
                            refY="5"
                            markerWidth="6.5"
                            markerHeight="6.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563EB" />
                          </marker>
                          <marker
                            id="pk-3comp-es-cerulean"
                            viewBox="0 0 10 10"
                            refX="9"
                            refY="5"
                            markerWidth="6.5"
                            markerHeight="6.5"
                            orient="auto-start-reverse"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284C7" />
                          </marker>
                        </defs>

                        {/* Top Input: Drug Delivery -> V1 */}
                        <text
                          x="410"
                          y="28"
                          textAnchor="middle"
                          fontSize="16"
                          fontWeight="600"
                          fill="#1E3A8A"
                        >
                          Drug Delivery
                        </text>
                        <line
                          x1="410"
                          y1="38"
                          x2="410"
                          y2="86"
                          stroke="#1E3A8A"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-navy)"
                        />

                        {/* V3 Box (Slow / Deep Compartment) */}
                        <rect
                          x="24"
                          y="88"
                          width="210"
                          height="122"
                          rx="4"
                          fill="#EFF6FF"
                          stroke="#2563EB"
                          strokeWidth="2"
                        />
                        <text
                          x="129"
                          y="155"
                          textAnchor="middle"
                          fontSize="18"
                          fontWeight="700"
                          fill="#1D4ED8"
                        >
                          V
                          <tspan dy="4" fontSize="13" fontWeight="700">
                            3
                          </tspan>
                        </text>

                        {/* V1 Box (Central Compartment) */}
                        <rect
                          x="344"
                          y="88"
                          width="132"
                          height="122"
                          rx="4"
                          fill="#DBEAFE"
                          stroke="#1E3A8A"
                          strokeWidth="2.2"
                        />
                        <text
                          x="410"
                          y="155"
                          textAnchor="middle"
                          fontSize="18"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          V
                          <tspan dy="4" fontSize="13" fontWeight="700">
                            1
                          </tspan>
                        </text>

                        {/* V2 Box (Rapidly Equilibrating Compartment) */}
                        <rect
                          x="586"
                          y="88"
                          width="106"
                          height="122"
                          rx="4"
                          fill="#E0F2FE"
                          stroke="#0284C7"
                          strokeWidth="2"
                        />
                        <text
                          x="639"
                          y="155"
                          textAnchor="middle"
                          fontSize="18"
                          fontWeight="700"
                          fill="#0369A1"
                        >
                          V
                          <tspan dy="4" fontSize="13" fontWeight="700">
                            2
                          </tspan>
                        </text>

                        {/* Transfer Arrows: V3 <-> V1 */}
                        {/* k31: V3 -> V1 */}
                        <line
                          x1="234"
                          y1="120"
                          x2="342"
                          y2="120"
                          stroke="#2563EB"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-royal)"
                        />
                        <text
                          x="289"
                          y="110"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill="#1D4ED8"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            31
                          </tspan>
                        </text>

                        {/* k13: V1 -> V3 */}
                        <line
                          x1="344"
                          y1="176"
                          x2="236"
                          y2="176"
                          stroke="#2563EB"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-royal)"
                        />
                        <text
                          x="289"
                          y="166"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill="#1D4ED8"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            13
                          </tspan>
                        </text>

                        {/* Transfer Arrows: V1 <-> V2 */}
                        {/* k21: V2 -> V1 */}
                        <line
                          x1="586"
                          y1="120"
                          x2="478"
                          y2="120"
                          stroke="#0284C7"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-cerulean)"
                        />
                        <text
                          x="531"
                          y="110"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill="#0369A1"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            21
                          </tspan>
                        </text>

                        {/* k12: V1 -> V2 */}
                        <line
                          x1="476"
                          y1="176"
                          x2="584"
                          y2="176"
                          stroke="#0284C7"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-cerulean)"
                        />
                        <text
                          x="531"
                          y="166"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill="#0369A1"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            12
                          </tspan>
                        </text>

                        {/* Elimination: k10 downward from V1 */}
                        <line
                          x1="378"
                          y1="210"
                          x2="378"
                          y2="262"
                          stroke="#1E3A8A"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-navy)"
                        />
                        <text
                          x="366"
                          y="243"
                          textAnchor="end"
                          fontSize="15"
                          fontWeight="600"
                          fill="#1E3A8A"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            10
                          </tspan>
                        </text>

                        {/* Transfer to Effect Site: k1e diagonal from V1 */}
                        <line
                          x1="434"
                          y1="210"
                          x2="503"
                          y2="258"
                          stroke="#0284C7"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-cerulean)"
                        />
                        <text
                          x="482"
                          y="231"
                          textAnchor="start"
                          fontSize="15"
                          fontWeight="600"
                          fill="#0369A1"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            1e
                          </tspan>
                        </text>

                        {/* Effect Site Circle */}
                        <circle
                          cx="542"
                          cy="285"
                          r="46"
                          fill="#F0F9FF"
                          stroke="#0369A1"
                          strokeWidth="2"
                        />
                        <text
                          x="542"
                          y="290"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="700"
                          fill="#0C4A6E"
                        >
                          Effect Site
                        </text>

                        {/* ke0 arrow exiting left from Effect Site */}
                        <line
                          x1="496"
                          y1="285"
                          x2="408"
                          y2="285"
                          stroke="#0284C7"
                          strokeWidth="1.9"
                          markerEnd="url(#pk-3comp-es-cerulean)"
                        />
                        <text
                          x="452"
                          y="275"
                          textAnchor="middle"
                          fontSize="15"
                          fontWeight="600"
                          fill="#0369A1"
                        >
                          k
                          <tspan dy="3.5" fontSize="11" fontWeight="600">
                            e0
                          </tspan>
                        </text>
                      </svg>
                    </div>
                  </div>

                  <div className="space-y-2 pt-1">
                    <p>
                      <strong>Mathematical Behavior &amp; The Three Phases:</strong> After an IV bolus, drug movement is governed by differential equations for each compartment, which integrate into a tri-exponential equation:
                    </p>
                    <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                      <MathTex tex="C(t) = A e^{-\alpha t} + B e^{-\beta t} + C e^{-\gamma t}" display />
                    </div>
                    <p>
                      Plotting <MathTex tex="\ln(C_p)" /> against time reveals three distinct phases:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        <strong>Phase 1 — Rapid Distribution (<MathTex tex="\alpha" />):</strong> A steep initial fall in plasma concentration as drug distributes rapidly from <MathTex tex="V_1" /> into <MathTex tex="V_2" /> (and <MathTex tex="V_3" />). This drives rapid awakening after a single bolus of lipophilic drugs like propofol.
                      </li>
                      <li>
                        <strong>Phase 2 — Slow Distribution (<MathTex tex="\beta" />):</strong> A slower decline as <MathTex tex="V_2" /> equilibrates and drug continues moving into <MathTex tex="V_3" /> while simultaneous elimination occurs from <MathTex tex="V_1" />.
                      </li>
                      <li>
                        <strong>Phase 3 — Terminal Elimination (<MathTex tex="\gamma" />):</strong> A steady, linear terminal decline (on a semi-log plot) as drug returns down concentration gradients from <MathTex tex="V_3" /> (and <MathTex tex="V_2" />) into <MathTex tex="V_1" /> to be permanently cleared (<MathTex tex="k_{10}" />).
                      </li>
                    </ul>

                    <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                      <div className="w-full max-w-lg">
                        <svg
                          viewBox="0 0 540 355"
                          className="w-full h-auto block font-sans not-italic"
                          style={{ fontStyle: 'normal' }}
                          role="img"
                          aria-label="Log concentration versus time graph of a three-compartment model showing the tri-exponential curve with Phase 1, Phase 2, and Phase 3 alongside the three extrapolated dashed exponential components A, C, and B"
                        >
                          <defs>
                            <marker
                              id="pk-3comp-curve-arrow"
                              viewBox="0 0 10 10"
                              refX="8"
                              refY="5"
                              markerWidth="6.5"
                              markerHeight="6.5"
                              orient="auto-start-reverse"
                            >
                              <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                            </marker>
                          </defs>

                          {/* Title */}
                          <text
                            x="290"
                            y="34"
                            textAnchor="middle"
                            fontSize="16"
                            fontWeight="700"
                            fill="#1E3A8A"
                          >
                            Three-compartment model
                          </text>

                          {/* Axes */}
                          <line
                            x1="88"
                            y1="305"
                            x2="88"
                            y2="30"
                            stroke="#1E3A8A"
                            strokeWidth="2.2"
                          />
                          <line
                            x1="88"
                            y1="305"
                            x2="485"
                            y2="305"
                            stroke="#1E3A8A"
                            strokeWidth="2.2"
                            markerEnd="url(#pk-3comp-curve-arrow)"
                          />

                          {/* Axis Titles (upright, no italics) */}
                          <text
                            x="54"
                            y="170"
                            textAnchor="middle"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#1E3A8A"
                            transform="rotate(-90 54 170)"
                          >
                            Log concentration
                          </text>
                          <text
                            x="286"
                            y="336"
                            textAnchor="middle"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#1E3A8A"
                          >
                            Time
                          </text>

                          {/* Extrapolated dashed exponential component lines */}
                          {/* Line A (rapid distribution - Sky Blue) */}
                          <line
                            x1="88"
                            y1="57"
                            x2="195.7"
                            y2="300"
                            stroke="#38BDF8"
                            strokeWidth="1.9"
                            strokeDasharray="8 7"
                          />
                          <text
                            x="208"
                            y="296"
                            fontSize="15"
                            fontWeight="700"
                            fill="#0284C7"
                          >
                            A
                          </text>

                          {/* Line C (intermediate / slow distribution - Cerulean Blue) */}
                          <line
                            x1="88"
                            y1="129.6"
                            x2="299"
                            y2="284.4"
                            stroke="#0284C7"
                            strokeWidth="1.9"
                            strokeDasharray="8 7"
                          />
                          <text
                            x="312"
                            y="287"
                            fontSize="15"
                            fontWeight="700"
                            fill="#0369A1"
                          >
                            C
                          </text>

                          {/* Line B (terminal elimination - Royal Blue) */}
                          <line
                            x1="88"
                            y1="205.8"
                            x2="404"
                            y2="246"
                            stroke="#2563EB"
                            strokeWidth="1.9"
                            strokeDasharray="8 7"
                          />
                          <text
                            x="394"
                            y="266"
                            textAnchor="middle"
                            fontSize="15"
                            fontWeight="700"
                            fill="#1D4ED8"
                          >
                            B
                          </text>

                          {/* Tri-exponential log concentration-time curve (Deep Navy Blue) */}
                          <path
                            d="M88.0,45.7 L94.8,58.5 L101.6,70.8 L108.4,82.6 L115.2,93.7 L122.0,104.2 L128.8,114.0 L139.0,127.3 L149.2,139.1 L162.8,152.5 L176.4,163.7 L190.0,173.1 L207.0,183.1 L224.0,191.5 L251.2,202.9 L285.2,214.4 L326.0,225.6 L377.0,236.8 L428.0,245.9"
                            fill="none"
                            stroke="#1E3A8A"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {/* Phase 1 Label */}
                          <text
                            x="152"
                            y="78"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#0284C7"
                          >
                            Phase
                          </text>
                          <circle
                            cx="207"
                            cy="73"
                            r="9.5"
                            fill="#E0F2FE"
                            stroke="#0284C7"
                            strokeWidth="1.5"
                          />
                          <text
                            x="207"
                            y="77.5"
                            textAnchor="middle"
                            fontSize="12.5"
                            fontWeight="700"
                            fill="#0369A1"
                          >
                            1
                          </text>

                          {/* Phase 2 Label */}
                          <text
                            x="212"
                            y="156"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#2563EB"
                          >
                            Phase
                          </text>
                          <circle
                            cx="267"
                            cy="151"
                            r="9.5"
                            fill="#DBEAFE"
                            stroke="#2563EB"
                            strokeWidth="1.5"
                          />
                          <text
                            x="267"
                            y="155.5"
                            textAnchor="middle"
                            fontSize="12.5"
                            fontWeight="700"
                            fill="#1D4ED8"
                          >
                            2
                          </text>

                          {/* Phase 3 Label */}
                          <text
                            x="352"
                            y="206"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#1E3A8A"
                          >
                            Phase
                          </text>
                          <circle
                            cx="407"
                            cy="201"
                            r="9.5"
                            fill="#EFF6FF"
                            stroke="#1E3A8A"
                            strokeWidth="1.5"
                          />
                          <text
                            x="407"
                            y="205.5"
                            textAnchor="middle"
                            fontSize="12.5"
                            fontWeight="700"
                            fill="#1E3A8A"
                          >
                            3
                          </text>
                        </svg>
                      </div>
                    </figure>
                  </div>

                  <div className="space-y-2 pt-1">
                    <p>
                      <strong>Clinical Application: Target-Controlled Infusion (TCI):</strong> Three-compartment models (e.g., Marsh and Schnider for propofol) use patient covariates (age, weight, height, sex) to run infusions via the BET principle:
                    </p>
                    <ul className="list-disc pl-5 space-y-1.5">
                      <li>
                        <strong>B (Bolus):</strong> Rapid initial dose to fill <MathTex tex="V_1" /> to the target concentration.
                      </li>
                      <li>
                        <strong>E (Elimination):</strong> Constant infusion rate matching irreversible clearance (<MathTex tex="k_{10}" />) from <MathTex tex="V_1" />.
                      </li>
                      <li>
                        <strong>T (Transfer):</strong> Exponentially decreasing infusion rate compensating for distribution into <MathTex tex="V_2" /> and <MathTex tex="V_3" /> until all compartments reach steady state.
                      </li>
                    </ul>
                    <p>
                      This model also explains Context-Sensitive Half-Time (CSHT)—the time for plasma concentration to halve after stopping an infusion depends on infusion duration (&ldquo;context&rdquo;) because <MathTex tex="V_2" /> and <MathTex tex="V_3" /> progressively saturate over time.
                    </p>
                  </div>
                </li>
              </ul>
            </li>
          </ol>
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
          </ul>

          <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
            <div className="w-full max-w-lg">
              <svg
                viewBox="0 0 540 380"
                className="w-full h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Concentration versus time graph illustrating hysteresis between plasma concentration and effector site concentration, showing concentration C reached at t1 on the rising plasma curve (effector site concentration E1) and at t2 on the falling plasma curve (peak effector site concentration E2)"
              >
                <defs>
                  <marker
                    id="pk-hysteresis-arrow-navy"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                  </marker>
                  <marker
                    id="pk-hysteresis-arrow-cerulean"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284C7" />
                  </marker>
                </defs>

                {/* Shaded hysteresis region 1: Plasma > Effector site (Ice Blue) */}
                <path
                  d="M 86 315 C 98 265, 111 215, 124 172 C 138 126, 152 72, 168 72 C 182 72, 190 98, 198 122 C 186 130, 174 152, 164 196 C 152 248, 142 286, 124 304 C 119 309, 113 313, 106 315 L 86 315 Z"
                  fill="#DBEAFE"
                />

                {/* Shaded hysteresis region 2: Effector site > Plasma (Sky Blue tint) */}
                <path
                  d="M 198 122 C 206 116.7, 212 114, 218 114 C 234 114, 246 138, 264 176 C 282 214, 302 232, 330 247 C 366 266, 420 296, 486 315 L 405 315 C 368 313, 332 306, 290 278 C 248 250, 232 200, 218 172 C 212 160, 206 146, 198 122 Z"
                  fill="#93C5FD"
                  fillOpacity="0.6"
                />

                {/* Dotted reference lines for C, t1, and t2 (Royal Blue) */}
                <line
                  x1="86"
                  y1="172"
                  x2="218"
                  y2="172"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeDasharray="2.5 3.5"
                />
                <line
                  x1="124"
                  y1="172"
                  x2="124"
                  y2="315"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeDasharray="2.5 3.5"
                />
                <line
                  x1="218"
                  y1="114"
                  x2="218"
                  y2="315"
                  stroke="#2563EB"
                  strokeWidth="1.5"
                  strokeDasharray="2.5 3.5"
                />

                {/* Plasma curve (Deep Navy Blue) */}
                <path
                  d="M 86 315 C 98 265, 111 215, 124 172 C 138 126, 152 72, 168 72 C 182 72, 190 98, 198 122 C 206 146, 212 160, 218 172 C 232 200, 248 250, 290 278 C 332 306, 368 313, 405 315"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Effector site curve (Cerulean Blue) */}
                <path
                  d="M 106 315 C 113 313, 119 309, 124 304 C 142 286, 152 248, 164 196 C 174 152, 186 130, 198 122 C 206 116.7, 212 114, 218 114 C 234 114, 246 138, 264 176 C 282 214, 302 232, 330 247 C 366 266, 420 296, 486 315"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Axes (Deep Navy Blue) */}
                <line
                  x1="86"
                  y1="315"
                  x2="86"
                  y2="24"
                  stroke="#1E3A8A"
                  strokeWidth="2.4"
                  markerEnd="url(#pk-hysteresis-arrow-navy)"
                />
                <line
                  x1="86"
                  y1="315"
                  x2="506"
                  y2="315"
                  stroke="#1E3A8A"
                  strokeWidth="2.4"
                  markerEnd="url(#pk-hysteresis-arrow-navy)"
                />

                {/* Marker points (Sky Blue fill with Navy stroke) */}
                <circle cx="124" cy="172" r="4.4" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.6" />
                <circle cx="124" cy="304" r="4.4" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
                <circle cx="218" cy="114" r="4.4" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.6" />
                <circle cx="218" cy="172" r="4.4" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.6" />

                {/* Plasma label and arrow */}
                <text
                  x="168"
                  y="27"
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  Plasma
                </text>
                <line
                  x1="168"
                  y1="34"
                  x2="168"
                  y2="61"
                  stroke="#1E3A8A"
                  strokeWidth="2"
                  markerEnd="url(#pk-hysteresis-arrow-navy)"
                />

                {/* Effector site label and arrow */}
                <text
                  x="336"
                  y="194"
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight="700"
                  fill="#0369A1"
                >
                  Effector site
                </text>
                <line
                  x1="336"
                  y1="203"
                  x2="336"
                  y2="236"
                  stroke="#0284C7"
                  strokeWidth="2"
                  markerEnd="url(#pk-hysteresis-arrow-cerulean)"
                />

                {/* Point labels E1, E2, C, t1, t2 (no italics) */}
                <text
                  x="105"
                  y="294"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill="#0369A1"
                >
                  E
                  <tspan dy="3.5" fontSize="11" fontWeight="600">
                    1
                  </tspan>
                </text>
                <text
                  x="228"
                  y="101"
                  fontSize="15"
                  fontWeight="600"
                  fill="#0369A1"
                >
                  E
                  <tspan dy="3.5" fontSize="11" fontWeight="600">
                    2
                  </tspan>
                </text>
                <text
                  x="70"
                  y="177"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  C
                </text>
                <text
                  x="124"
                  y="338"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  t
                  <tspan dy="3.5" fontSize="11" fontWeight="600">
                    1
                  </tspan>
                </text>
                <text
                  x="218"
                  y="338"
                  textAnchor="middle"
                  fontSize="15"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  t
                  <tspan dy="3.5" fontSize="11" fontWeight="600">
                    2
                  </tspan>
                </text>

                {/* Axis Titles (no italics) */}
                <text
                  x="34"
                  y="172"
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight="600"
                  fill="#1E3A8A"
                  transform="rotate(-90 34 172)"
                >
                  Concentration [C]
                </text>
                <text
                  x="295"
                  y="366"
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  Time (t)
                </text>
              </svg>
            </div>
          </figure>

          <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
            <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Panel A: Counter-clockwise hysteresis loop */}
              <svg
                viewBox="0 0 440 320"
                className="w-full h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Panel A: Drug effect versus drug concentration showing a counter-clockwise hysteresis loop with two distinct effect levels at the same drug concentration"
              >
                <defs>
                  <marker
                    id="pk-hyst-loop-arrow-a"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284C7" />
                  </marker>
                </defs>

                {/* Panel label */}
                <text
                  x="20"
                  y="30"
                  fontSize="18"
                  fontWeight="700"
                  fill="#231F20"
                >
                  A
                </text>

                {/* Axes with outer end ticks */}
                <line x1="64" y1="26" x2="64" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="59" y1="26" x2="64" y2="26" stroke="#231F20" strokeWidth="1.8" />
                <line x1="59" y1="272" x2="64" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="64" y1="272" x2="418" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="64" y1="272" x2="64" y2="277" stroke="#231F20" strokeWidth="1.8" />
                <line x1="418" y1="272" x2="418" y2="277" stroke="#231F20" strokeWidth="1.8" />

                {/* Axis Titles (no italics) */}
                <text
                  x="28"
                  y="150"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#231F20"
                  transform="rotate(-90 28 150)"
                >
                  Drug effect
                </text>
                <text
                  x="241"
                  y="304"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#231F20"
                >
                  Drug concentration
                </text>

                {/* Vertical dash-dot reference line (Royal Blue) */}
                <line
                  x1="200"
                  y1="26"
                  x2="200"
                  y2="272"
                  stroke="#2563EB"
                  strokeWidth="1.8"
                  strokeDasharray="10 3 2.5 3"
                />

                {/* Counter-clockwise hysteresis curve (Deep Navy Blue) */}
                <path
                  d="M 82 256 C 122 256, 162 252, 200 240 C 238 228, 274 206, 304 178 C 334 150, 362 110, 358 92 C 354 74, 336 74, 290 80 C 254 85, 224 94, 200 102 C 162 115, 124 146, 94 194"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Intersection dots (Sky Blue fill with Navy stroke) */}
                <circle cx="200" cy="240" r="4.6" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.6" />
                <circle cx="200" cy="102" r="4.6" fill="#38BDF8" stroke="#1E3A8A" strokeWidth="1.6" />

                {/* Directional arrows indicating counter-clockwise trajectory (Cerulean Blue) */}
                <line x1="212" y1="254" x2="242" y2="243" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="280" y1="220" x2="306" y2="198" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="335" y1="164" x2="353" y2="136" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="342" y1="62" x2="310" y2="65" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="262" y1="71" x2="230" y2="80" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="176" y1="98" x2="146" y2="115" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
                <line x1="120" y1="138" x2="96" y2="164" stroke="#0284C7" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-a)" />
              </svg>

              {/* Panel B: Clockwise hysteresis loop */}
              <svg
                viewBox="0 0 440 320"
                className="w-full h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Panel B: Drug effect versus drug concentration showing a clockwise hysteresis loop with two distinct effect levels at the same drug concentration"
              >
                <defs>
                  <marker
                    id="pk-hyst-loop-arrow-b"
                    viewBox="0 0 10 10"
                    refX="8"
                    refY="5"
                    markerWidth="6.5"
                    markerHeight="6.5"
                    orient="auto-start-reverse"
                  >
                    <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#2563EB" />
                  </marker>
                </defs>

                {/* Panel label */}
                <text
                  x="20"
                  y="30"
                  fontSize="18"
                  fontWeight="700"
                  fill="#231F20"
                >
                  B
                </text>

                {/* Axes with outer end ticks */}
                <line x1="64" y1="26" x2="64" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="59" y1="26" x2="64" y2="26" stroke="#231F20" strokeWidth="1.8" />
                <line x1="59" y1="272" x2="64" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="64" y1="272" x2="418" y2="272" stroke="#231F20" strokeWidth="1.8" />
                <line x1="64" y1="272" x2="64" y2="277" stroke="#231F20" strokeWidth="1.8" />
                <line x1="418" y1="272" x2="418" y2="277" stroke="#231F20" strokeWidth="1.8" />

                {/* Axis Titles (no italics) */}
                <text
                  x="28"
                  y="150"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#231F20"
                  transform="rotate(-90 28 150)"
                >
                  Drug effect
                </text>
                <text
                  x="241"
                  y="304"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#231F20"
                >
                  Drug concentration
                </text>

                {/* Vertical dash-dot reference line (Deep Ocean Blue) */}
                <line
                  x1="200"
                  y1="26"
                  x2="200"
                  y2="272"
                  stroke="#0369A1"
                  strokeWidth="1.8"
                  strokeDasharray="10 3 2.5 3"
                />

                {/* Clockwise hysteresis curve (Cobalt / Royal Blue) */}
                <path
                  d="M 76 248 C 96 190, 138 140, 200 114 C 248 94, 296 76, 332 74 C 356 73, 358 84, 350 110 C 338 148, 318 182, 294 198 C 266 216, 232 222, 200 226 C 164 231, 130 242, 102 254"
                  fill="none"
                  stroke="#1D4ED8"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Intersection dots (Light Blue fill with Navy stroke) */}
                <circle cx="200" cy="114" r="4.6" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1.6" />
                <circle cx="200" cy="226" r="4.6" fill="#60A5FA" stroke="#1E3A8A" strokeWidth="1.6" />

                {/* Directional arrows indicating clockwise trajectory (Royal Blue) */}
                <line x1="74" y1="210" x2="88" y2="180" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="128" y1="138" x2="156" y2="122" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="224" y1="90" x2="254" y2="79" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="302" y1="64" x2="334" y2="62" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="364" y1="120" x2="351" y2="152" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="312" y1="204" x2="284" y2="220" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="248" y1="234" x2="216" y2="240" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
                <line x1="176" y1="246" x2="144" y2="255" stroke="#2563EB" strokeWidth="1.9" markerEnd="url(#pk-hyst-loop-arrow-b)" />
              </svg>
            </div>
          </figure>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="pk-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Pharmacokinetic Reaction Orders
        </h4>

        <div className="space-y-4">
          <p>
            In pharmacokinetics, the order of a rate process reflects the number of participants (concentration or amount terms) controlling the rate of the reaction. Almost all pharmacokinetic processes (ADME) are described by zero-order or first-order kinetics, whereas second-order kinetics rarely governs systemic elimination and appears mainly in bimolecular drug&ndash;target interactions.
          </p>

          <div className="space-y-3">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              A. Core Definitions &amp; Rate Laws
            </h5>
            <ul className="list-disc pl-5 space-y-3">
              <li>
                <strong>Zero-Order Kinetics (Saturation / Non-Linear Kinetics):</strong> The rate of drug input or elimination is constant and completely independent of drug concentration (<MathTex tex="C^0 = 1" />):
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="-\frac{dC}{dt} = k_0 \quad \Longrightarrow \quad C(t) = C_0 - k_0 t" display />
                </div>
                (Units of <MathTex tex="k_0" />: <MathTex tex="\text{amount/time}" /> or <MathTex tex="\text{concentration/time}" />). It occurs when elimination enzymes, transporters, or cofactors become saturated.

                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                  <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Panel 1: Rate vs Concentration (Zero Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Zero-order kinetics graph of Rate versus Concentration showing a constant horizontal rate line"
                    >
                      {/* Axes */}
                      <line
                        x1="88"
                        y1="26"
                        x2="88"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="88"
                        y1="234"
                        x2="338"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Constant Horizontal Rate Line (Cerulean Blue) */}
                      <line
                        x1="88"
                        y1="118"
                        x2="322"
                        y2="118"
                        stroke="#0284C7"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="74"
                        y="123"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Rate
                      </text>
                      <text
                        x="213"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Concentration
                      </text>
                    </svg>

                    {/* Panel 2: Concentration vs Time (Zero Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Zero-order kinetics graph of Concentration versus Time showing a straight downward-sloping line"
                    >
                      {/* Axes */}
                      <line
                        x1="128"
                        y1="26"
                        x2="128"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="128"
                        y1="234"
                        x2="342"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Linear Decay Line (Royal Blue) */}
                      <line
                        x1="128"
                        y1="64"
                        x2="318"
                        y2="234"
                        stroke="#2563EB"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="116"
                        y="135"
                        textAnchor="end"
                        fontSize="16"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Concentration
                      </text>
                      <text
                        x="235"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time
                      </text>
                    </svg>

                    {/* Panel 3: Natural Log Concentration ln[C] vs Time (Zero Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Zero-order kinetics graph of natural logarithm of concentration ln[C] versus Time showing a curve dropping steeply along the vertical axis and crossing below the time axis"
                    >
                      {/* Axes */}
                      <line
                        x1="88"
                        y1="26"
                        x2="88"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="88"
                        y1="234"
                        x2="338"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Zero-Order ln[C] Curve Matching Reference (Deep Ocean Blue) */}
                      <path
                        d="M 88 42 C 89 138 104 176 146 202 C 180 223 225 236 276 248"
                        fill="none"
                        stroke="#0369A1"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="74"
                        y="135"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        ln[C]
                      </text>
                      <text
                        x="213"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time
                      </text>
                    </svg>
                  </div>
                </figure>
              </li>
              <li>
                <strong>First-Order Kinetics (Linear Kinetics):</strong> The rate of the process is directly proportional to the amount or concentration of drug present (<MathTex tex="C^1" />):
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="-\frac{dC}{dt} = k \cdot C \quad \Longrightarrow \quad C(t) = C_0 \cdot e^{-kt}" display />
                </div>
                (Units of <MathTex tex="k" />: <MathTex tex="\text{time}^{-1}" />). A constant proportion (fraction) of drug is eliminated per unit time because enzyme capacity exceeds drug concentration. Doubling the dose doubles the plasma concentration (principle of superposition).

                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                  <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-3 gap-5">
                    {/* Panel 1: Rate vs Concentration (First Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="First-order kinetics graph of Rate versus Concentration showing a straight upward-sloping line through the origin"
                    >
                      {/* Axes */}
                      <line
                        x1="88"
                        y1="26"
                        x2="88"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="88"
                        y1="234"
                        x2="338"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Linear Proportional Rate Line from Origin (Cerulean Blue) */}
                      <line
                        x1="88"
                        y1="234"
                        x2="318"
                        y2="36"
                        stroke="#0284C7"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="74"
                        y="135"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Rate
                      </text>
                      <text
                        x="213"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Concentration
                      </text>
                    </svg>

                    {/* Panel 2: Concentration vs Time (First Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="First-order kinetics graph of Concentration versus Time showing an exponential decay curve"
                    >
                      {/* Axes */}
                      <line
                        x1="128"
                        y1="26"
                        x2="128"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="128"
                        y1="234"
                        x2="342"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Exponential Decay Curve (Royal Blue) */}
                      <path
                        d="M 142.0 42.0 L 151.1 77.5 L 160.2 106.1 L 169.3 129.0 L 178.4 147.3 L 196.6 173.9 L 214.8 191.0 L 233.0 202.1 L 251.2 209.1 L 269.4 213.7 L 287.6 216.7 L 305.8 218.6 L 324.0 219.8"
                        fill="none"
                        stroke="#2563EB"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="116"
                        y="135"
                        textAnchor="end"
                        fontSize="16"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Concentration
                      </text>
                      <text
                        x="235"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time
                      </text>
                    </svg>

                    {/* Panel 3: Natural Log Concentration ln[C] vs Time (First Order) */}
                    <svg
                      viewBox="0 0 360 280"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="First-order kinetics graph of natural logarithm of concentration ln[C] versus Time showing a straight downward-sloping line"
                    >
                      {/* Axes */}
                      <line
                        x1="88"
                        y1="26"
                        x2="88"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />
                      <line
                        x1="88"
                        y1="234"
                        x2="338"
                        y2="234"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="square"
                      />

                      {/* Linear Semilog Decay Line (Deep Ocean Blue) */}
                      <line
                        x1="96"
                        y1="36"
                        x2="324"
                        y2="224"
                        stroke="#0369A1"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                      />

                      {/* Axis Labels (upright, site font) */}
                      <text
                        x="74"
                        y="135"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        ln[C]
                      </text>
                      <text
                        x="213"
                        y="264"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time
                      </text>
                    </svg>
                  </div>
                </figure>
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              B. Head-to-Head Comparison
            </h5>
            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[26%]">
                      Feature
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37%]">
                      Zero-Order Kinetics
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[37%]">
                      First-Order Kinetics
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D59F0F]/15">
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Synonym</td>
                    <td className="p-3.5 align-top">Saturation / Non-linear kinetics</td>
                    <td className="p-3.5 align-top">Linear kinetics</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Differential Equation</td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="-\frac{dC}{dt} = k_0" />
                    </td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="-\frac{dC}{dt} = k \cdot C" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Integrated Decay</td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="C(t) = C_0 - k_0 t" />
                    </td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="C(t) = C_0 \cdot e^{-kt}" />
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">
                      Linear Plot (<MathTex tex="C" /> vs. <MathTex tex="t" />)
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Straight line</strong> (slope <MathTex tex="= -k_0" />)
                    </td>
                    <td className="p-3.5 align-top">Exponential decay curve</td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">
                      Semilog Plot (<MathTex tex="\ln C" /> vs. <MathTex tex="t" />)
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Curved</strong> (steepening downward slope)
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Straight line</strong> (slope <MathTex tex="= -k" />)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Amount vs. Proportion</td>
                    <td className="p-3.5 align-top">
                      <strong>Constant</strong> amount eliminated per unit time
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Constant</strong> proportion (%) eliminated per unit time
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">
                      Half-Life (<MathTex tex="t_{1/2}" />)
                    </td>
                    <td className="p-3.5 align-top">
                      Variable; depends on <MathTex tex="C_0" /> (<MathTex tex="t_{1/2} = \frac{C_0}{2k_0}" />)
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Constant</strong>; independent of dose (<MathTex tex="t_{1/2} = \frac{0.693}{k} = \frac{0.693 \cdot V_d}{CL}" />)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">
                      Clearance (<MathTex tex="CL" />)
                    </td>
                    <td className="p-3.5 align-top">
                      Variable; inversely proportional to <MathTex tex="C" />
                    </td>
                    <td className="p-3.5 align-top">
                      <strong>Constant</strong> (<MathTex tex="CL = k \cdot V_d" />)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Time to Completion</td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="C_0 / k_0" />
                    </td>
                    <td className="p-3.5 align-top">
                      4&ndash;5 half-lives (96.9% at <MathTex tex="5\,t_{1/2}" />)
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Clinical Examples</td>
                    <td className="p-3.5 align-top">
                      Ethanol, phenytoin (high therapeutic doses), salicylates (overdose), thiopental (prolonged infusion), theophylline, <strong>constant</strong>-rate IV infusions
                    </td>
                    <td className="p-3.5 align-top">
                      Most drugs at therapeutic doses (e.g., propofol, morphine, gentamicin)
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              C. The Michaelis&ndash;Menten Bridge (First-Order <MathTex tex="\rightarrow" /> Zero-Order)
            </h5>
            <p>
              Drugs do not inherently &ldquo;belong&rdquo; to only one order; rather, metabolic capacity follows Michaelis&ndash;Menten kinetics:
            </p>
            <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
              <svg
                viewBox="0 0 720 400"
                className="w-full max-w-2xl h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Michaelis-Menten kinetics graph showing initial rate of reaction versus substrate concentration, linear at low concentrations and plateauing asymptotically at Vmax with half-maximal rate at Km"
              >
                {/* Y-axis & Arrowhead */}
                <line
                  x1="135"
                  y1="345"
                  x2="135"
                  y2="38"
                  stroke="#1E3A8A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 128 49 L 135 36 L 142 49"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* X-axis & Arrowhead */}
                <line
                  x1="135"
                  y1="345"
                  x2="655"
                  y2="345"
                  stroke="#1E3A8A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />
                <path
                  d="M 644 338 L 657 345 L 644 352"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Dashed Vmax Asymptote */}
                <line
                  x1="125"
                  y1="115"
                  x2="135"
                  y2="115"
                  stroke="#1E3A8A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <line
                  x1="135"
                  y1="115"
                  x2="635"
                  y2="115"
                  stroke="#1E3A8A"
                  strokeWidth="2.8"
                  strokeDasharray="10 7"
                  strokeLinecap="round"
                />

                {/* ½ Vmax & Km Orthogonal Guide Lines (Royal Blue) */}
                <line
                  x1="125"
                  y1="230"
                  x2="135"
                  y2="230"
                  stroke="#1E3A8A"
                  strokeWidth="2.8"
                  strokeLinecap="round"
                />
                <polyline
                  points="135,230 193,230 193,345"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Michaelis-Menten Hyperbolic Saturation Curve (Cerulean Blue) */}
                <path
                  d="M 135.0 345.0 L 150.0 307.3 L 165.0 275.7 L 180.0 249.3 L 193.0 230.0 L 210.0 208.8 L 230.0 188.9 L 255.0 169.8 L 285.0 153.3 L 320.0 140.2 L 360.0 130.6 L 405.0 124.1 L 455.0 120.0 L 515.0 117.4 L 580.0 116.1 L 635.0 115.6"
                  fill="none"
                  stroke="#0284C7"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Y-axis Top Title */}
                <text
                  x="122"
                  y="36"
                  textAnchor="end"
                  fontSize="14"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  <tspan x="122" dy="0">INITIAL</tspan>
                  <tspan x="122" dy="18">RATE OF</tspan>
                  <tspan x="122" dy="18">REACTION</tspan>
                </text>

                {/* Vmax and ½ Vmax Tick Labels */}
                <text
                  x="118"
                  y="121"
                  textAnchor="end"
                  fontSize="22"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  V<tspan fontSize="14" dy="5">max</tspan>
                </text>
                <text
                  x="118"
                  y="236"
                  textAnchor="end"
                  fontSize="20"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  &frac12; V<tspan fontSize="13.5" dy="5">max</tspan>
                </text>

                {/* Km and Substrate Concentration Labels */}
                <text
                  x="193"
                  y="376"
                  textAnchor="middle"
                  fontSize="22"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  K<tspan fontSize="14" dy="5">m</tspan>
                </text>
                <text
                  x="435"
                  y="376"
                  textAnchor="middle"
                  fontSize="15.5"
                  fontWeight="700"
                  letterSpacing="0.04em"
                  fill="#1E3A8A"
                >
                  SUBSTRATE CONCENTRATION
                </text>

                {/* Curved Callout Arrow to Linear Region (Sky Blue) */}
                <path
                  d="M 232 290 Q 202 296 172 292"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                />
                <path
                  d="M 182 286 L 170 292 L 180 299"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="2.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Annotation 1: Low Substrate Concentration */}
                <text
                  x="244"
                  y="286"
                  textAnchor="start"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  <tspan x="244" dy="0">At low substrate concentration, the</tspan>
                  <tspan x="244" dy="21">reaction velocity is linear</tspan>
                </text>

                {/* Annotation 2: Plateau / Saturation Region */}
                <text
                  x="485"
                  y="156"
                  textAnchor="middle"
                  fontSize="14.5"
                  fontWeight="600"
                  fill="#1E3A8A"
                >
                  <tspan x="485" dy="0">Any addition of substrate at this point</tspan>
                  <tspan x="485" dy="21">will not increase the reaction velocity</tspan>
                </text>
              </svg>
            </figure>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
              <MathTex tex="V = \frac{V_{\max} \cdot [S]}{K_m + [S]}" display />
            </div>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>When <MathTex tex="[S] \ll K_m" /> (Low/Therapeutic Concentrations):</strong>{' '}
                <MathTex tex="V \approx \left(\frac{V_{\max}}{K_m}\right)[S] \rightarrow" /> First-order kinetics.
              </li>
              <li>
                <strong>When <MathTex tex="[S] \gg K_m" /> (High/Saturating Concentrations):</strong> Enzymes are saturated,{' '}
                <MathTex tex="V \approx V_{\max} \rightarrow" /> Zero-order kinetics. Once plasma levels drop back below <MathTex tex="K_m" />, elimination reverts to first-order.
              </li>
            </ul>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                Why Zero-Order Kinetics Is Clinically Dangerous:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Disproportionate Toxicity:</strong> A small increase in dose produces a disproportionately large spike in plasma concentration (e.g., phenytoin near the top of its narrow therapeutic window).
                </li>
                <li>
                  <strong>No True Steady State:</strong> If the rate of drug input exceeds <MathTex tex="V_{\max}" />, plasma concentrations rise inexorably until input stops or fatal toxicity occurs.
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="pk-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Infusion Kinetics
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Designing Rational Dosing Regimens (Loading vs. Maintenance)
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Loading Dose (<MathTex tex="LD" />):</strong> Required to attain immediate therapeutic plasma levels without waiting for 4–5 elimination half-lives:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\mathbf{LD = \frac{C_{\text{target}} \cdot V_d}{F}}" display />
                <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                  where <MathTex tex="LD" /> is the loading dose (mass, e.g., mg), <MathTex tex="C_{\text{target}}" /> is the desired target plasma concentration (e.g., mg/L), <MathTex tex="V_d" /> is the apparent volume of distribution (L), and <MathTex tex="F" /> is bioavailability (fraction of administered dose reaching systemic circulation; <MathTex tex="F = 1" /> for IV administration).
                </p>
              </div>
              <p className="text-xs italic text-[#5C5852] dark:text-[#A39E93]">
                (Note: For rapid-acting IV drugs behaving in multi-compartment systems, <MathTex tex="LD" /> is initially calculated using the central volume <MathTex tex="V_1" /> to avoid lethal overshooting of biophase concentrations).
              </p>
            </li>
            <li>
              <strong>Maintenance Dose Rate (<MathTex tex="MD" />):</strong> Replaces drug lost strictly via irreversible clearance:
              <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                <MathTex tex="\mathbf{MD = \frac{C_{\text{target}} \cdot CL}{F}}" display />
                <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                  where <MathTex tex="MD" /> is the maintenance dose rate (mass per unit time, e.g., mg/h), <MathTex tex="C_{\text{target}}" /> is the desired target steady-state plasma concentration (e.g., mg/L), <MathTex tex="CL" /> is total systemic clearance (e.g., L/h), and <MathTex tex="F" /> is bioavailability (fraction reaching systemic circulation; <MathTex tex="F = 1" /> for IV administration).
                </p>
              </div>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Target-Controlled Infusions (TCI)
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
            C. Context-Sensitive Half-Time (CSHT)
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
