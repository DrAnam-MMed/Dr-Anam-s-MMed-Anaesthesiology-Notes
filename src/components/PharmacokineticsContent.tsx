import React from 'react';
import { MathTex } from './MathTex';
import { PharmacokineticsPyqSection } from './PharmacokineticsPyqSection';
import pkParametersDiagramImg from '../assets/images/pk_parameters_diagram_1796205074485.jpg';
import bioavailabilityAucImg from '../assets/images/bioavailability_auc_blue_1796208588378.jpg';
import cmaxTmaxCurveImg from '../assets/images/cmax_tmax_curve_clean_1796209785539.jpg';
import volumeOfDistributionImg from '../assets/images/volume_of_distribution_cropped_1796265000000.jpg';
import wellStirredModelImg from '../assets/images/well_stirred_hepatic_model_1796210931584.jpg';
import routeConcentrationCurvesImg from '../assets/images/route_concentration_curves_blue_1796381190575.jpg';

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
                        <strong>Disintegration &amp; Dissolution:</strong> Solid dosage forms must disintegrate and dissolve into aqueous gastrointestinal fluids before permeation. Dissolution is governed by the <strong>Noyes&ndash;Whitney equation</strong>:
                        <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
                          <MathTex tex="\frac{dC}{dt} = \frac{D \cdot S}{V \cdot h} \cdot (C_s - C)" display />
                          <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                            where <MathTex tex="dC/dt" /> is dissolution rate, <MathTex tex="D" /> is the diffusion coefficient, <MathTex tex="S" /> is solid surface area, <MathTex tex="V" /> is volume of dissolution fluid, <MathTex tex="h" /> is diffusion boundary layer thickness, <MathTex tex="C_s" /> is saturation solubility, and <MathTex tex="C" /> is bulk solution concentration.
                          </p>
                        </div>
                        Small drug particle size, amorphous salts, and liquid formulations accelerate dissolution and shorten absorption lag time.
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

              <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
                <img
                  loading="lazy"
                  decoding="async"
                  src={routeConcentrationCurvesImg}
                  alt="Graph comparing blood drug concentration versus time across Intravenous, Intramuscular, Subcutaneous, and Oral modes of administration"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-3xl h-auto object-contain rounded-lg"
                />
                <figcaption className="mt-3 text-xs text-[#5C5852] [&_.katex]:!text-[#231F20] text-center leading-relaxed max-w-3xl">
                  Comparative blood drug concentration&ndash;time profiles by mode of administration: intravenous dosing yields immediate peak concentration (<MathTex tex="F = 1.0" />), whereas intramuscular, subcutaneous, and oral administration produce progressively lower <MathTex tex="C_{\max}" /> and longer <MathTex tex="T_{\max}" /> due to absorption and first-pass barriers.
                </figcaption>
              </figure>
            </div>
          </div>
        </div>

        {/* II. DISTRIBUTION */}
        <div className="space-y-6">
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
        <div className="space-y-6">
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

      {/* SECTION 5 */}
      <section id="pk-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Infusion Kinetics, TCI &amp; Context-Sensitive Half-Time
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

      {/* SECTION 6: MASTER EXAM PITFALLS */}
      <section id="pk-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Exam Pitfalls &amp; Tips Summary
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
