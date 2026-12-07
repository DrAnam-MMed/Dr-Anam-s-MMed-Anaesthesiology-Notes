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
            Subsection 02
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

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Core Principles &amp; Elimination Pathways
            </h6>

            <div className="space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                A. Key Equations
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Clearance (<MathTex tex="CL" />):</strong> The volume of blood or plasma completely cleared of drug per unit time:
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                    <MathTex tex="CL = \frac{\text{Rate of Elimination}}{C_p} = \frac{\text{Dose}_{\text{IV}}}{\text{AUC}_{0 \rightarrow \infty}} = V_d \cdot k_e" display />
                    <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                      where <MathTex tex="CL" /> is total systemic clearance (<MathTex tex="\text{mL/min}" /> or <MathTex tex="\text{L/h}" />),{' '}
                      <MathTex tex="\text{Rate of Elimination}" /> is the mass of drug removed per unit time,{' '}
                      <MathTex tex="C_p" /> is plasma drug concentration,{' '}
                      <MathTex tex="\text{Dose}_{\text{IV}}" /> is the administered intravenous dose,{' '}
                      <MathTex tex="\text{AUC}_{0 \rightarrow \infty}" /> is total area under the plasma concentration&ndash;time curve from time zero to infinity,{' '}
                      <MathTex tex="V_d" /> is apparent volume of distribution, and{' '}
                      <MathTex tex="k_e" /> is the first-order elimination rate constant (<MathTex tex="\text{time}^{-1}" />).
                    </p>
                  </div>
                  Because major eliminating organs (kidneys and liver) operate in parallel, total body clearance is additive:{' '}
                  <MathTex tex="CL_{\text{total}} = CL_R + CL_H + CL_{\text{other}}" />.
                </li>
                <li className="space-y-3">
                  <div>
                    <strong>Elimination Half-Life (<MathTex tex="t_{1/2}" />):</strong> Elimination half-life (<MathTex tex="t_{1/2}" />) is the time required for the plasma drug concentration (or amount of drug in the body) to fall by 50% (one-half).
                  </div>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>
                      <strong>A Secondary (Derived) Parameter:</strong> In first-order (linear) kinetics, <MathTex tex="t_{1/2}" /> is governed entirely by two primary parameters&mdash;Volume of Distribution (<MathTex tex="V_d" />) and Clearance (<MathTex tex="CL" />)&mdash;and not vice versa:
                      <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                        <MathTex tex="t_{1/2} = \frac{\ln 2}{k} = \frac{0.693}{k} = \frac{0.693 \cdot V_d}{CL}" display />
                        <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                          where <MathTex tex="t_{1/2}" /> is elimination half-life (time for plasma concentration to fall by 50%),{' '}
                          <MathTex tex="\ln 2 \approx 0.693" /> is the natural logarithm of 2,{' '}
                          <MathTex tex="k = CL / V_d" /> is the first-order elimination rate constant (<MathTex tex="\text{time}^{-1}" />),{' '}
                          <MathTex tex="V_d" /> is apparent volume of distribution (<MathTex tex="\text{L}" /> or <MathTex tex="\text{L/kg}" />), and{' '}
                          <MathTex tex="CL" /> is total systemic clearance (<MathTex tex="\text{mL/min}" /> or <MathTex tex="\text{L/h}" />).
                        </p>
                      </div>
                    </li>
                    <li>
                      <strong>Relation to Time Constant (<MathTex tex="\tau" />):</strong> <MathTex tex="t_{1/2} = 0.693 \cdot \tau" />. Because <MathTex tex="\tau = 1/k" /> and <MathTex tex="e > 2" />, one half-life is always shorter than one time constant.
                    </li>
                    <li>
                      <strong>First-Order vs. Zero-Order:</strong>
                      <ul className="list-disc pl-5 mt-1 space-y-1">
                        <li>
                          <strong>First-order:</strong> <MathTex tex="t_{1/2}" /> is constant and independent of dose.
                        </li>
                        <li>
                          <strong>Zero-order (saturation):</strong> <MathTex tex="t_{1/2}" /> is variable and proportional to initial concentration (<MathTex tex="t_{1/2} = \frac{Y_0}{2k_0}" />), lengthening as concentration rises.
                        </li>
                      </ul>
                    </li>
                  </ul>

                  <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <svg
                      viewBox="0 0 460 320"
                      className="w-full max-w-md h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="First-order exponential decay graph showing plasma concentration falling from initial concentration C0 to half its value (C0/2) at elimination half-life t1/2 over time"
                    >
                      {/* Y-axis & X-axis */}
                      <line
                        x1="96"
                        y1="275"
                        x2="96"
                        y2="24"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="96"
                        y1="275"
                        x2="424"
                        y2="275"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />

                      {/* Dash-Dot Reference Lines to (t1/2, C0/2) */}
                      <line
                        x1="96"
                        y1="156.5"
                        x2="152"
                        y2="156.5"
                        stroke="#0284C7"
                        strokeWidth="1.8"
                        strokeDasharray="7 3.5 2 3.5"
                      />
                      <line
                        x1="152"
                        y1="156.5"
                        x2="152"
                        y2="275"
                        stroke="#0284C7"
                        strokeWidth="1.8"
                        strokeDasharray="7 3.5 2 3.5"
                      />

                      {/* First-Order Exponential Decay Curve C(t) = C0 * 2^(-t/t1/2) */}
                      <path
                        d="M 96 38 L 110 75.7 L 124 107.4 L 138 134.1 L 152 156.5 L 180 191.2 L 208 215.8 L 236 233.1 L 264 245.4 L 292 254 L 320 260.2 L 348 264.5 L 376 267.6"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Point marker at (t1/2, C0/2) */}
                      <circle cx="152" cy="156.5" r="3.6" fill="#1E3A8A" />

                      {/* Y-axis Intercept Labels: C0 and C0/2 */}
                      <text
                        x="84"
                        y="44"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        C<tspan dy="4" fontSize="12">0</tspan>
                      </text>
                      <text
                        x="72"
                        y="148"
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        C<tspan dy="3.5" fontSize="11.5">0</tspan>
                      </text>
                      <line
                        x1="60"
                        y1="156.5"
                        x2="84"
                        y2="156.5"
                        stroke="#1E3A8A"
                        strokeWidth="1.8"
                      />
                      <text
                        x="72"
                        y="175"
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        2
                      </text>

                      {/* Axis Titles & X-axis Half-Life Label (upright, site font) */}
                      <text
                        x="32"
                        y="96"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 32 96)"
                      >
                        Conc
                      </text>
                      <text
                        x="152"
                        y="299"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        t<tspan dy="4" fontSize="12">1/2</tspan>
                      </text>
                      <text
                        x="372"
                        y="299"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time
                      </text>
                    </svg>
                  </figure>

                  <p>
                    Because <MathTex tex="t_{1/2} = \frac{0.693 \cdot V_d}{CL}" />, half-life changes only when <MathTex tex="V_d" /> or <MathTex tex="CL" /> changes:
                  </p>

                  <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
                    <table className="w-full text-left border-collapse text-sm">
                      <thead>
                        <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                          <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[24%]">
                            Determinant
                          </th>
                          <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[24%]">
                            Effect on <MathTex tex="t_{1/2}" />
                          </th>
                          <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                            Clinical Examples &amp; Mechanisms
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#231F20]/10 dark:divide-[#FFFFFF]/10">
                        <tr>
                          <td className="p-3.5 font-medium align-top">
                            <MathTex tex="\uparrow" /> Volume of Distribution (<MathTex tex="V_d" />)
                          </td>
                          <td className="p-3.5 align-top">
                            <MathTex tex="\uparrow t_{1/2}" /> (directly proportional)
                          </td>
                          <td className="p-3.5 align-top">
                            Large <MathTex tex="V_d" /> sequesters drug in tissues away from clearing organs. Felodipine and diltiazem have similar <MathTex tex="CL" /> (~800 mL/min), but felodipine&rsquo;s <MathTex tex="t_{1/2}" /> is ~4&times; longer due to a ~4&times; larger <MathTex tex="V_d" />. Amiodarone and chloroquine have month-long <MathTex tex="t_{1/2}" /> due to huge <MathTex tex="V_d" />. Fluid overload, ascites, burns, or increased body fat (elderly) expand <MathTex tex="V_d" />.
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium align-top">
                            <MathTex tex="\downarrow" /> Clearance (<MathTex tex="CL" />)
                          </td>
                          <td className="p-3.5 align-top">
                            <MathTex tex="\uparrow t_{1/2}" /> (inversely proportional)
                          </td>
                          <td className="p-3.5 align-top">
                            Renal impairment (e.g., ganciclovir), hepatic disease, low cardiac output, or CYP enzyme inhibition (for low-extraction drugs) reduce <MathTex tex="CL" /> and prolong <MathTex tex="t_{1/2}" />.
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium align-top">
                            <MathTex tex="\uparrow" /> Clearance (<MathTex tex="CL" />)
                          </td>
                          <td className="p-3.5 align-top">
                            <MathTex tex="\downarrow t_{1/2}" />
                          </td>
                          <td className="p-3.5 align-top">
                            CYP enzyme induction accelerates <MathTex tex="CL" /> and shortens <MathTex tex="t_{1/2}" /> for low hepatic extraction drugs (<MathTex tex="E_H < 0.3" />). High hepatic extraction drugs (<MathTex tex="E_H > 0.7" />) are flow-limited (<MathTex tex="CL \approx Q_H" />), so enzyme induction barely alters <MathTex tex="CL" /> or <MathTex tex="t_{1/2}" />.
                          </td>
                        </tr>
                        <tr>
                          <td className="p-3.5 font-medium align-top">
                            Enzyme Saturation (Zero-Order)
                          </td>
                          <td className="p-3.5 align-top">
                            <MathTex tex="\uparrow t_{1/2}" /> at high concentrations
                          </td>
                          <td className="p-3.5 align-top">
                            Saturating metabolic pathways reduces <MathTex tex="CL" />. Salicylates have a <MathTex tex="t_{1/2}" /> of 2&ndash;3 h at low doses (300 mg) but ~24 h in overdose.
                          </td>
                        </tr>
                      </tbody>
                    </table>
                  </div>

                  <p>
                    <strong>Important Nuance:</strong> In renal or hepatic failure, <MathTex tex="V_d" /> and <MathTex tex="CL" /> can change in the same direction, exerting opposing effects so <MathTex tex="t_{1/2}" /> may appear unchanged even when clearance is impaired.
                  </p>
                </li>
                <li>
                  <strong>Time Constant (<MathTex tex="\tau" />):</strong> The time constant (<MathTex tex="\tau" />) of a first-order exponential process is the time it would take for the process to reach completion (e.g., plasma concentration to fall to zero) if it continued at its initial rate of change.
                  <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                    <svg
                      viewBox="0 0 460 355"
                      className="w-full max-w-md h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="First-order exponential washout graph showing concentration C decreasing over time t to 0.368 (1/e) of its initial value at one time constant tau, alongside the dash-dot initial rate tangent intersecting the time axis at tau"
                    >
                      {/* Y-axis & X-axis */}
                      <line
                        x1="90"
                        y1="310"
                        x2="90"
                        y2="24"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />
                      <line
                        x1="90"
                        y1="310"
                        x2="430"
                        y2="310"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        strokeLinecap="round"
                      />

                      {/* Reference lines marking (tau, 0.368) */}
                      <line
                        x1="90"
                        y1="212.9"
                        x2="190"
                        y2="212.9"
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                      />
                      <line
                        x1="190"
                        y1="212.9"
                        x2="190"
                        y2="310"
                        stroke="#60A5FA"
                        strokeWidth="1.5"
                      />

                      {/* Initial Rate Tangent Line (Dash-Dot) */}
                      <line
                        x1="90"
                        y1="46"
                        x2="190"
                        y2="310"
                        stroke="#0284C7"
                        strokeWidth="2"
                        strokeDasharray="8 4 2 4"
                        strokeLinecap="round"
                      />

                      {/* Exponential Decay Curve C(t) = C0 * e^(-t/tau) */}
                      <path
                        d="M 90 46 L 115 104.4 L 140 149.9 L 165 185.3 L 190 212.9 L 220 238.1 L 250 256.7 L 290 274.3 L 340 288.3 L 390 296.9 L 415 299.8"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Point marker at (tau, 1/e) */}
                      <circle cx="190" cy="212.9" r="3.5" fill="#1E3A8A" />

                      {/* Axis & Value Labels (upright, site font) */}
                      <text
                        x="76"
                        y="56"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        c
                      </text>
                      <text
                        x="80"
                        y="217"
                        textAnchor="end"
                        fontSize="16"
                        fontWeight="600"
                        fill="#1E3A8A"
                      >
                        0.368
                      </text>
                      <text
                        x="80"
                        y="241"
                        textAnchor="end"
                        fontSize="16"
                        fontWeight="600"
                        fill="#2563EB"
                      >
                        (1/e)
                      </text>
                      <text
                        x="190"
                        y="334"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        &tau;
                      </text>
                      <text
                        x="398"
                        y="334"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        t
                      </text>
                    </svg>
                  </figure>
                  <p className="mt-1">
                    Mathematically, it is the reciprocal of the first-order rate constant (<MathTex tex="k" />):
                  </p>
                  <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                    <MathTex tex="\tau = \frac{1}{k} = \frac{V_d}{CL}" display />
                  </div>
                  <p>
                    <strong>Rule of Thumb:</strong> Both wash-in (approaching steady state) and wash-out (elimination) are considered virtually complete after 3 time constants (<MathTex tex="\approx 95\%" />) or 5 half-lives (<MathTex tex="\approx 96.9\%" />).
                  </p>
                </li>
              </ul>
            </div>

            <div className="space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                B. Major Routes of Elimination
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Renal Excretion</strong> (dominant for polar drugs and Phase II metabolites): Net result of three nephron processes:
                  <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <strong>Glomerular Filtration:</strong> Passive filtration of unbound (free) drug (<MathTex tex="CL_f = f_u \cdot \text{GFR}" />, normal <MathTex tex="\text{GFR} \approx 120\text{ mL/min}" />). Molecules <MathTex tex="<7{,}000\text{ Da}" /> filter freely, whereas large molecules (<MathTex tex=">60{,}000\text{–}70{,}000\text{ Da}" />, e.g., heparin) are impermeable.
                    </li>
                    <li>
                      <strong>Active Proximal Tubular Secretion:</strong> Energy-dependent, saturable carrier transport against concentration gradients via separate acidic (<strong>OAT1/OAT3</strong>) (e.g., penicillins, furosemide, NSAIDs, glucuronides) and basic (<strong>OCT2/MATE</strong>) (e.g., dopamine, histamine) systems. It efficiently clears even highly protein-bound drugs.
                    </li>
                    <li>
                      <strong>Passive Distal Tubular Reabsorption:</strong> As ~80–99% of filtered water is reabsorbed, lipid-soluble, non-ionized drugs diffuse back into peritubular blood along a concentration gradient. Polar Phase II conjugates are poorly reabsorbed and readily excreted.
                    </li>
                  </ol>
                </li>
                <li>
                  <strong>Hepatic &amp; Biliary Elimination:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <strong>Metabolism:</strong> Phase I (oxidation, reduction, hydrolysis) and Phase II (conjugation) biotransformation.
                    </li>
                    <li>
                      <strong>Biliary Excretion &amp; Enterohepatic Cycling:</strong> Active secretion into bile occurs for large (<MathTex tex=">350\text{ g/mol}" /> or <MathTex tex=">30{,}000\text{ Da}" />), polar/lipophilic compounds (e.g., glucuronide conjugates, pravastatin). Gut bacterial <MathTex tex="\beta" />-glucuronidases can cleave conjugates back into active drug for portal reabsorption (enterohepatic circulation), delaying final fecal excretion.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Other Routes:</strong> Lungs (chief route for volatile anaesthetic agents), plasma/tissue esterases (remifentanil, suxamethonium, esmolol), and minor excretion in sweat, tears, and breast milk.
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Factors Affecting Elimination
            </h6>
            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[16%]">
                      Category
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[26%]">
                      Factor
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[58%]">
                      Effect on Elimination
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D59F0F]/15">
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Renal</td>
                    <td className="p-3.5 font-semibold align-top">GFR &amp; Renal Blood Flow</td>
                    <td className="p-3.5 align-top">
                      Decreased in AKI, CKD, low cardiac output, and aging (<MathTex tex="\text{CrCl}" /> falls ~1%/yr after age 40). Augmented Renal Clearance (ARC) in critical illness causes glomerular hyperfiltration, accelerating clearance (e.g., vancomycin, levetiracetam).
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Renal</td>
                    <td className="p-3.5 font-semibold align-top">
                      Plasma Protein Binding (<MathTex tex="f_u" />)
                    </td>
                    <td className="p-3.5 align-top">
                      Only free drug undergoes glomerular filtration (<MathTex tex="f_u \cdot \text{GFR}" />); high binding (e.g., propofol 98%) limits filtration, though active tubular secretion can still strip bound drug.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Renal</td>
                    <td className="p-3.5 font-semibold align-top">Urine pH &amp; Flow</td>
                    <td className="p-3.5 align-top">
                      Alkaline urine ionizes weak acids (reduces reabsorption, &uarr; <MathTex tex="CL_R" />); acidic urine ionizes weak bases (&uarr; <MathTex tex="CL_R" />). High urine flow (diuretics, hydration) reduces time/gradient for passive reabsorption.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Renal</td>
                    <td className="p-3.5 font-semibold align-top">Transporter Competition</td>
                    <td className="p-3.5 align-top">
                      Drugs sharing proximal tubular carriers compete and reduce each other&rsquo;s <MathTex tex="CL_R" /> (e.g., probenecid blocks penicillin; cimetidine blocks procainamide).
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Hepatic</td>
                    <td className="p-3.5 font-semibold align-top">
                      High Extraction Ratio (<MathTex tex="E_H > 0.7" />)
                    </td>
                    <td className="p-3.5 align-top">
                      Flow-limited (<MathTex tex="CL_H \approx Q_H" />): sensitive to hepatic blood flow (reduced in shock, heart failure, cirrhosis); largely insensitive to enzyme induction or protein binding.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Hepatic</td>
                    <td className="p-3.5 font-semibold align-top">
                      Low Extraction Ratio (<MathTex tex="E_H < 0.3" />)
                    </td>
                    <td className="p-3.5 align-top">
                      Capacity-limited (<MathTex tex="CL_H \approx f_u \cdot CL_{\text{int}}" />): sensitive to CYP enzyme inducers (rifampicin, phenytoin, carbamazepine), inhibitors (cimetidine, amiodarone, grapefruit juice), and protein binding.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Hepatic</td>
                    <td className="p-3.5 font-semibold align-top">Liver Disease &amp; Age</td>
                    <td className="p-3.5 align-top">
                      Cirrhosis and aging depress hepatic blood flow, Phase I CYP activity (Phase II glucuronidation is relatively spared), and albumin synthesis.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Kinetics</td>
                    <td className="p-3.5 font-semibold align-top">Enzyme/Transporter Saturation</td>
                    <td className="p-3.5 align-top">
                      Above saturation (<MathTex tex="[S] \gg K_m" />), elimination shifts from first-order (constant <MathTex tex="CL" />) to zero-order (constant rate; <MathTex tex="CL" /> falls as concentration rises, e.g., phenytoin).
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Clinical Applications
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Maintenance Dosing Regimens (<MathTex tex="MD" />):</strong> Clearance alone determines the steady-state plasma concentration (<MathTex tex="C_{\text{ss}}" />), so maintenance dosing scales directly with <MathTex tex="CL" />:
                <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
                  <MathTex tex="MD = \frac{C_{\text{target}} \cdot CL}{F}" display />
                </div>
                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                  <div className="w-full max-w-2xl">
                    <svg
                      viewBox="0 0 740 475"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Graph of drug concentration versus time in multiples of elimination half-time comparing continuous mean accumulation toward Css with fluctuating multiple-dose peaks and troughs, highlighting steady state at approximately four half-times, steady-state concentrations, and fluctuations"
                    >
                      <defs>
                        <marker
                          id="pk-ss-arrow"
                          viewBox="0 0 10 10"
                          refX="8.5"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                        </marker>
                      </defs>

                      {/* Y-axis & X-axis */}
                      <line
                        x1="105"
                        y1="35"
                        x2="105"
                        y2="405"
                        stroke="#1E3A8A"
                        strokeWidth="2.4"
                        strokeLinecap="square"
                      />
                      <line
                        x1="105"
                        y1="405"
                        x2="690"
                        y2="405"
                        stroke="#1E3A8A"
                        strokeWidth="2.4"
                        strokeLinecap="square"
                      />

                      {/* Y-axis Ticks & Labels (0, 0.5, 1, 1.5, 2) */}
                      {[
                        { y: 55, label: '2' },
                        { y: 142.5, label: '' },
                        { y: 230, label: '1' },
                        { y: 317.5, label: '' },
                        { y: 405, label: '0' },
                      ].map((tick) => (
                        <g key={tick.y}>
                          <line
                            x1="95"
                            y1={tick.y}
                            x2="105"
                            y2={tick.y}
                            stroke="#1E3A8A"
                            strokeWidth="2"
                          />
                          {tick.label && (
                            <text
                              x="87"
                              y={tick.y + 6}
                              textAnchor="end"
                              fontSize="17"
                              fontWeight="600"
                              fill="#1E3A8A"
                            >
                              {tick.label}
                            </text>
                          )}
                        </g>
                      ))}

                      {/* X-axis Ticks & Labels (0 to 6 half-times) */}
                      {[0, 1, 2, 3, 4, 5, 6].map((t) => {
                        const x = 105 + 88 * t;
                        return (
                          <g key={t}>
                            <line
                              x1={x}
                              y1="405"
                              x2={x}
                              y2="415"
                              stroke="#1E3A8A"
                              strokeWidth="2"
                            />
                            <text
                              x={x}
                              y="436"
                              textAnchor="middle"
                              fontSize="17"
                              fontWeight="600"
                              fill="#1E3A8A"
                            >
                              {t}
                            </text>
                          </g>
                        );
                      })}

                      {/* Axis Titles (upright, site font) */}
                      <text
                        x="42"
                        y="220"
                        textAnchor="middle"
                        fontSize="16.5"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 42 220)"
                      >
                        CONCENTRATION
                      </text>
                      <text
                        x="395"
                        y="464"
                        textAnchor="middle"
                        fontSize="16.5"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        TIME (multiples of elimination half-time)
                      </text>

                      {/* Smooth Continuous Accumulation Curve Toward Mean Css (Royal Blue) */}
                      <path
                        d="M 105.0 405.0 L 149.0 322.0 L 193.0 265.2 L 237.0 226.5 L 281.0 199.9 L 325.0 181.7 L 369.0 169.3 L 413.0 160.9 L 457.0 155.1 L 501.0 151.1 L 545.0 148.4 L 615.4 145.6"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="3.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Intermittent Extravascular Multiple-Dose Curve (Sky Blue) */}
                      <path
                        d="M 105.0 405.0 C 107.0 318.0 117.0 282.5 131.4 282.5 C 148.0 282.5 168.0 301.0 188.6 321.0 C 191.0 245.0 201.0 198.5 215.0 198.5 C 232.0 198.5 255.0 227.0 276.6 256.3 C 279.0 195.0 291.0 149.5 305.6 149.5 C 323.0 149.5 344.0 184.0 364.6 217.8 C 368.0 164.0 378.0 123.3 391.9 123.3 C 410.0 123.3 431.0 165.0 450.8 205.5 C 454.0 150.0 465.0 111.0 479.0 111.0 C 497.0 111.0 519.0 158.0 538.8 202.0 C 542.0 150.0 553.0 111.0 567.0 111.0 C 585.0 111.0 607.0 158.0 628.6 202.0"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Mean Steady-State Label C̄ss (upright, Royal Blue) */}
                      <line
                        x1="622"
                        y1="133"
                        x2="635"
                        y2="133"
                        stroke="#1D4ED8"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                      />
                      <text
                        x="622"
                        y="151"
                        fontSize="18"
                        fontWeight="700"
                        fill="#1D4ED8"
                      >
                        C
                        <tspan dy="4" fontSize="13" fontWeight="700">
                          ss
                        </tspan>
                      </text>

                      {/* Annotation 1: Steady State */}
                      <text
                        x="198"
                        y="52"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Steady State
                      </text>
                      <text
                        x="208"
                        y="75"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Attained after approximately four half-times
                      </text>
                      <text
                        x="208"
                        y="96"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Time to steady state independent of dosage
                      </text>
                      <line
                        x1="416"
                        y1="104"
                        x2="436"
                        y2="148"
                        stroke="#1E3A8A"
                        strokeWidth="1.8"
                        markerEnd="url(#pk-ss-arrow)"
                      />

                      {/* Horizontal Curly Brace under Steady-State Cycles 5 & 6 */}
                      <path
                        d="M 451 215 Q 451 224 462 224 L 529 224 Q 540 224 540 233 Q 540 224 551 224 L 618 224 Q 629 224 629 215"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <polyline
                        points="540,233 540,276 462,276"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Annotation 2: Steady-State Concentrations */}
                      <text
                        x="216"
                        y="282"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Steady-State Concentrations
                      </text>
                      <text
                        x="226"
                        y="304"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Proportional to dose/dosage interval
                      </text>
                      <text
                        x="226"
                        y="324"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Proportional to F/CL
                      </text>

                      {/* Vertical Curly Brace for Steady-State Fluctuation Amplitude */}
                      <path
                        d="M 656 111 Q 664 111 664 121 L 664 147 Q 664 156.5 673 156.5 Q 664 156.5 664 166 L 664 192 Q 664 202 656 202"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="1.6"
                        strokeLinecap="round"
                      />
                      <polyline
                        points="673,156.5 692,156.5 692,346 330,346"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="1.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Annotation 3: Fluctuations */}
                      <text
                        x="216"
                        y="352"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Fluctuations
                      </text>
                      <text
                        x="226"
                        y="374"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Proportional to dose interval/half-time
                      </text>
                      <text
                        x="226"
                        y="394"
                        fontSize="14.5"
                        fontWeight="500"
                        fill="#1E3A8A"
                      >
                        &bull; Blunted by slow absorption
                      </text>
                    </svg>
                  </div>
                </figure>
                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                  <div className="w-full max-w-2xl">
                    {(() => {
                      const ke = 0.0603;
                      const ka = 0.28;
                      const x0 = 96;
                      const y0 = 372;
                      const scaleX = 38 / 6;
                      const scaleY = 220;

                      const evalRegimen = (tau: number, doseScale: number, tEnd: number, singleOnly = false) => {
                        const pts: string[] = [];
                        const numSteps = Math.round(tEnd / 0.5);
                        for (let s = 0; s <= numSteps; s++) {
                          const t = s * 0.5;
                          let c = 0;
                          const maxK = singleOnly ? 0 : Math.floor((t - 1e-9) / tau);
                          for (let k = 0; k <= Math.max(0, maxK); k++) {
                            const dt = t - k * tau;
                            if (dt > 0) {
                              c += doseScale * (Math.exp(-ke * dt) - Math.exp(-ka * dt));
                            }
                          }
                          const px = (x0 + t * scaleX).toFixed(1);
                          const py = (y0 - c * scaleY).toFixed(1);
                          pts.push(`${s === 0 ? 'M' : 'L'} ${px} ${py}`);
                        }
                        return pts.join(' ');
                      };

                      const singlePath = evalRegimen(24, 0.42, 48, true);
                      const q6hPath = evalRegimen(6, 0.42, 84);
                      const q12hPath = evalRegimen(12, 0.84, 84);
                      const q24hPath = evalRegimen(24, 1.68, 84);

                      const xTicks = [
                        { t: 6, label: '6' },
                        { t: 12, label: '12' },
                        { t: 18, label: '18' },
                        { t: 24, label: '24' },
                        { t: 30, label: '6' },
                        { t: 36, label: '12' },
                        { t: 42, label: '18' },
                        { t: 48, label: '24' },
                        { t: 54, label: '6' },
                        { t: 60, label: '12' },
                        { t: 66, label: '18' },
                        { t: 72, label: '24' },
                        { t: 78, label: '6' },
                        { t: 84, label: '12' },
                      ];

                      return (
                        <svg
                          viewBox="0 0 760 475"
                          className="w-full h-auto block font-sans not-italic"
                          style={{ fontStyle: 'normal' }}
                          role="img"
                          aria-label="Plateau and Dosing Interval graph comparing drug concentration in blood over 84 hours for 4 times daily 50 mg, 2 times daily 100 mg, 1 time daily 200 mg, and a single 50 mg dose relative to the desired plasma level"
                        >
                          <defs>
                            <linearGradient id="pk-desired-blue-grad" x1="0" y1="0" x2="0" y2="1">
                              <stop offset="0%" stopColor="#93C5FD" stopOpacity="0.65" />
                              <stop offset="65%" stopColor="#BFDBFE" stopOpacity="0.35" />
                              <stop offset="100%" stopColor="#EFF6FF" stopOpacity="0" />
                            </linearGradient>
                          </defs>

                          {/* Upper Supra-Therapeutic Band (Light Sky Blue) */}
                          <rect
                            x="77"
                            y="42"
                            width="571"
                            height="100"
                            fill="#BAE6FD"
                            fillOpacity="0.7"
                          />

                          {/* Desired Plasma Level Band (Blue Vertical Gradient) */}
                          <rect
                            x="77"
                            y="150"
                            width="571"
                            height="98"
                            fill="url(#pk-desired-blue-grad)"
                          />

                          {/* Y-axis & Arrowhead */}
                          <line
                            x1="76"
                            y1="372"
                            x2="76"
                            y2="18"
                            stroke="#1E3A8A"
                            strokeWidth="2.2"
                            strokeLinecap="round"
                          />
                          <path
                            d="M 70 28 L 76 15 L 82 28"
                            fill="#1E3A8A"
                          />

                          {/* X-axis */}
                          <line
                            x1="76"
                            y1="372"
                            x2="688"
                            y2="372"
                            stroke="#1E3A8A"
                            strokeWidth="2.2"
                            strokeLinecap="square"
                          />

                          {/* Origin Tick & 6-Hourly Ticks */}
                          <line x1="96" y1="372" x2="96" y2="380" stroke="#1E3A8A" strokeWidth="1.8" />
                          {xTicks.map((tick) => {
                            const x = x0 + tick.t * scaleX;
                            return (
                              <g key={tick.t}>
                                <line
                                  x1={x}
                                  y1="372"
                                  x2={x}
                                  y2="380"
                                  stroke="#1E3A8A"
                                  strokeWidth="1.8"
                                />
                                <text
                                  x={x}
                                  y="398"
                                  textAnchor="middle"
                                  fontSize="14.5"
                                  fontWeight="600"
                                  fill="#1E3A8A"
                                >
                                  {tick.label}
                                </text>
                              </g>
                            );
                          })}
                          <text
                            x="662"
                            y="398"
                            textAnchor="middle"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#1E3A8A"
                          >
                            h
                          </text>

                          {/* Y-axis Title (upright, site font) */}
                          <text
                            x="48"
                            y="198"
                            textAnchor="middle"
                            fontSize="16"
                            fontWeight="700"
                            fill="#1E3A8A"
                            transform="rotate(-90 48 198)"
                          >
                            Drug concentration in blood
                          </text>

                          {/* Desired Plasma Level Right Callout */}
                          <polyline
                            points="648,150 676,184 676,204"
                            fill="none"
                            stroke="#1E3A8A"
                            strokeWidth="1.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          <text
                            x="681"
                            y="276"
                            textAnchor="middle"
                            fontSize="14.5"
                            fontWeight="600"
                            fill="#1E3A8A"
                            transform="rotate(-90 681 276)"
                          >
                            Desired plasma level
                          </text>

                          {/* Four Dosing Curves in Distinct Shades of Blue */}
                          {/* Single 50 mg (Soft Cornflower Blue) */}
                          <path
                            d={singlePath}
                            fill="none"
                            stroke="#60A5FA"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* 4 x daily 50 mg (Deep Ocean Blue) */}
                          <path
                            d={q6hPath}
                            fill="none"
                            stroke="#0369A1"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* 2 x daily 100 mg (Bright Sky Blue) */}
                          <path
                            d={q12hPath}
                            fill="none"
                            stroke="#38BDF8"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                          {/* 1 x daily 200 mg (Vibrant Royal Blue) */}
                          <path
                            d={q24hPath}
                            fill="none"
                            stroke="#1D4ED8"
                            strokeWidth="2.7"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />

                          {/* Legend */}
                          {[
                            { y: 268, color: '#0369A1', freq: '4 x daily', dose: '50 mg' },
                            { y: 288, color: '#38BDF8', freq: '2 x daily', dose: '100 mg' },
                            { y: 308, color: '#1D4ED8', freq: '1 x daily', dose: '200 mg' },
                            { y: 334, color: '#60A5FA', freq: 'Single', dose: '50 mg' },
                          ].map((item) => (
                            <g key={item.freq}>
                              <line
                                x1="414"
                                y1={item.y - 5}
                                x2="446"
                                y2={item.y - 5}
                                stroke={item.color}
                                strokeWidth="2.8"
                                strokeLinecap="round"
                              />
                              <text
                                x="454"
                                y={item.y}
                                fontSize="14.5"
                                fontWeight="600"
                                fill="#1E3A8A"
                              >
                                {item.freq}
                              </text>
                              <text
                                x="580"
                                y={item.y}
                                textAnchor="end"
                                fontSize="14.5"
                                fontWeight="600"
                                fill="#1E3A8A"
                              >
                                {item.dose}
                              </text>
                            </g>
                          ))}

                          {/* Title & Upright Note (No Italics) */}
                          <text
                            x="380"
                            y="432"
                            textAnchor="middle"
                            fontSize="18"
                            fontWeight="700"
                            fill="#1E3A8A"
                          >
                            Plateau and Dosing Interval
                          </text>
                          <text
                            x="380"
                            y="458"
                            textAnchor="middle"
                            fontSize="14.5"
                            fontWeight="500"
                            fill="#1E3A8A"
                          >
                            *Greater dosing interval produces greater peaks and valleys around the plateau.
                          </text>
                        </svg>
                      );
                    })()}
                  </div>
                </figure>
              </li>
              <li>
                <strong>Dose Adjustment in Renal Impairment:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Reduce the maintenance dose or extend the dosing interval (<MathTex tex="\tau" />) in proportion to <MathTex tex="\text{CrCl}" /> and the fraction excreted unchanged (<MathTex tex="f_e" />).
                  </li>
                  <li>
                    Loading dose depends on <MathTex tex="V_d" />, not <MathTex tex="CL" />, so it remains unchanged—or may even increase if fluid retention expands <MathTex tex="V_d" />.
                  </li>
                  <li>
                    Avoid drugs with active renally cleared metabolites (e.g., morphine <MathTex tex="\rightarrow" /> M6G causes prolonged CNS/respiratory depression; allopurinol <MathTex tex="\rightarrow" /> oxypurinol increases hypersensitivity risk).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Urinary pH Manipulation (Ion Trapping) in Overdose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Administering IV sodium bicarbonate (<MathTex tex="\text{NaHCO}_3" />) alkalinizes urine, ionizing weak acids (aspirin/salicylates, phenobarbital) so they cannot diffuse back across distal tubules, accelerating excretion.
                  </li>
                  <li>
                    Acidifying urine (e.g., ammonium chloride) accelerates excretion of weak bases (amphetamine, methadone).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Renal Replacement Therapy (Dialysis):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Drugs are clinically dialyzable only if they have low molecular weight, low protein binding (high <MathTex tex="f_u" />), high water solubility, and a small <MathTex tex="V_d" /> (<MathTex tex="<120\text{ L}" /> unbound <MathTex tex="V_d" />, e.g., tobramycin, vancomycin, aminoglycosides, lithium, barbiturates).
                  </li>
                  <li>
                    Highly protein-bound or large-<MathTex tex="V_d" /> drugs (e.g., digoxin, verapamil, phenytoin, warfarin) are poorly cleared by dialysis.
                  </li>
                  <li>
                    Dialyzable drugs require supplemental post-dialysis dosing (e.g., gentamicin, vancomycin), and drugs with slow intracellular diffusion (e.g., lithium) exhibit post-dialysis plasma rebound.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Therapeutic Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Intentional:</strong> Probenecid is co-administered with penicillin to competitively block renal tubular secretion and prolong antibiotic levels.
                  </li>
                  <li>
                    <strong>Unintended:</strong> Broad-spectrum antibiotics can eliminate gut flora, disrupting enterohepatic circulation of estrogen/progesterone and causing oral contraceptive failure.
                  </li>
                </ul>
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
                    <svg
                      viewBox="0 0 460 385"
                      className="w-full max-w-md h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Semi-logarithmic plasma concentration versus time curve for a two-compartment model showing Phase 1 rapid distribution and Phase 2 slower elimination, with intercepts C0, A, and B and extrapolated lines a and b"
                    >
                      <defs>
                        <marker
                          id="pk-2comp-semilog-axis"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                        </marker>
                      </defs>

                      {/* Y-axis & X-axis */}
                      <line
                        x1="86"
                        y1="330"
                        x2="86"
                        y2="22"
                        stroke="#1E3A8A"
                        strokeWidth="2.4"
                        markerEnd="url(#pk-2comp-semilog-axis)"
                      />
                      <line
                        x1="86"
                        y1="330"
                        x2="424"
                        y2="330"
                        stroke="#1E3A8A"
                        strokeWidth="2.4"
                        markerEnd="url(#pk-2comp-semilog-axis)"
                      />

                      {/* Y-axis Intercept Labels: C₀, A, B */}
                      <text
                        x="76"
                        y="48"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        C&#8320;
                      </text>
                      <text
                        x="76"
                        y="73"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#0284C7"
                      >
                        A
                      </text>
                      <text
                        x="76"
                        y="202"
                        textAnchor="end"
                        fontSize="17"
                        fontWeight="700"
                        fill="#2563EB"
                      >
                        B
                      </text>

                      {/* Line b: Dotted Terminal Elimination Extrapolation from B */}
                      <line
                        x1="86"
                        y1="196.9"
                        x2="352"
                        y2="282"
                        stroke="#3B82F6"
                        strokeWidth="2.1"
                        strokeDasharray="2.5 3.5"
                        strokeLinecap="round"
                      />
                      <text
                        x="126"
                        y="194"
                        textAnchor="middle"
                        fontSize="17"
                        fontWeight="700"
                        fill="#2563EB"
                      >
                        b
                      </text>

                      {/* Line a: Dashed Residual Distribution Line from A to X-axis */}
                      <line
                        x1="86"
                        y1="65.2"
                        x2="212"
                        y2="330"
                        stroke="#0284C7"
                        strokeWidth="2.1"
                        strokeDasharray="7 5"
                        strokeLinecap="round"
                      />
                      <text
                        x="189"
                        y="252"
                        textAnchor="start"
                        fontSize="17"
                        fontWeight="700"
                        fill="#0284C7"
                      >
                        a
                      </text>

                      {/* Solid Biexponential Concentration Curve (C₀ -> Phase 1 -> Phase 2) */}
                      <path
                        d="M 86 44 L 111 85.8 L 136 123.4 L 161 156 L 186 183.5 L 211 206 L 236 224.5 L 266 242.4 L 296 256.9 L 336 273.5 L 366 284.7"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Phase 1 Curly Brace & Label */}
                      <g transform="translate(132, 92) rotate(54)">
                        <path
                          d="M -38 0 C -38 -7 -32 -9 -24 -9 L -8 -9 C -3 -9 0 -12 0 -16 C 0 -12 3 -9 8 -9 L 24 -9 C 32 -9 38 -7 38 0"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <text
                        x="156"
                        y="86"
                        textAnchor="start"
                        fontSize="17"
                        fontWeight="600"
                        fill="#1E3A8A"
                      >
                        Phase 1
                      </text>

                      {/* Phase 2 Curly Brace & Label */}
                      <g transform="translate(310, 248) rotate(22)">
                        <path
                          d="M -46 0 C -46 -7 -40 -9 -32 -9 L -8 -9 C -3 -9 0 -12 0 -16 C 0 -12 3 -9 8 -9 L 32 -9 C 40 -9 46 -7 46 0"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </g>
                      <text
                        x="315"
                        y="224"
                        textAnchor="start"
                        fontSize="17"
                        fontWeight="600"
                        fill="#1E3A8A"
                      >
                        Phase 2
                      </text>

                      {/* Axis Titles (upright, site font) */}
                      <text
                        x="32"
                        y="182"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 32 182)"
                      >
                        Concentration (ln)
                      </text>
                      <text
                        x="254"
                        y="366"
                        textAnchor="middle"
                        fontSize="18"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time (t)
                      </text>
                    </svg>
                  </figure>
                </li>
                <li>
                  <em>Biexponential Integrated Solution:</em>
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
                        viewBox="0 0 760 475"
                        className="w-full h-auto block font-sans not-italic"
                        style={{ fontStyle: 'normal' }}
                        role="img"
                        aria-label="Semilogarithmic graph of plasma concentration versus minutes since bolus injection showing the tri-exponential curve divided into Rapid, Intermediate, and Slow phases with corresponding three-compartment hydraulic models"
                      >
                        <defs>
                          <marker
                            id="pk-tri-arrow-deep"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="5.2"
                            markerHeight="5.2"
                            orient="auto"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0369A1" />
                          </marker>
                          <marker
                            id="pk-tri-arrow-cerulean"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="5.2"
                            markerHeight="5.2"
                            orient="auto"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#0284C7" />
                          </marker>
                          <marker
                            id="pk-tri-arrow-royal"
                            viewBox="0 0 10 10"
                            refX="8"
                            refY="5"
                            markerWidth="5.2"
                            markerHeight="5.2"
                            orient="auto"
                          >
                            <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1D4ED8" />
                          </marker>
                        </defs>

                        {/* Y-axis & X-axis */}
                        <line
                          x1="108"
                          y1="80"
                          x2="108"
                          y2="393"
                          stroke="#1E3A8A"
                          strokeWidth="2.4"
                          strokeLinecap="square"
                        />
                        <line
                          x1="108"
                          y1="393"
                          x2="708"
                          y2="393"
                          stroke="#1E3A8A"
                          strokeWidth="2.4"
                          strokeLinecap="square"
                        />

                        {/* Y-axis Major Ticks & Labels (1, 10, 100) */}
                        {[
                          { label: '100', y: 80 },
                          { label: '10', y: 216 },
                          { label: '1', y: 352 },
                        ].map((tick) => (
                          <g key={tick.label}>
                            <line
                              x1="96"
                              y1={tick.y}
                              x2="108"
                              y2={tick.y}
                              stroke="#1E3A8A"
                              strokeWidth="2"
                            />
                            <text
                              x="90"
                              y={tick.y + 5.5}
                              textAnchor="end"
                              fontSize="16"
                              fontWeight="600"
                              fill="#1E3A8A"
                            >
                              {tick.label}
                            </text>
                          </g>
                        ))}

                        {/* Y-axis Minor Logarithmic Ticks */}
                        {[
                          90, 80, 70, 60, 50, 40, 30, 20,
                          9, 8, 7, 6, 5, 4, 3, 2,
                          0.9, 0.8, 0.7, 0.6,
                        ].map((val) => {
                          const y = 352 - 136 * Math.log10(val);
                          return (
                            <line
                              key={val}
                              x1="99"
                              y1={y}
                              x2="108"
                              y2={y}
                              stroke="#1E3A8A"
                              strokeWidth="1.4"
                            />
                          );
                        })}

                        {/* X-axis Ticks & Labels (0 to 600 min) */}
                        {[0, 120, 240, 360, 480, 600].map((t) => {
                          const x = 108 + t;
                          return (
                            <g key={t}>
                              <line
                                x1={x}
                                y1="393"
                                x2={x}
                                y2="403"
                                stroke="#1E3A8A"
                                strokeWidth="2"
                              />
                              <text
                                x={x}
                                y="424"
                                textAnchor="middle"
                                fontSize="16"
                                fontWeight="600"
                                fill="#1E3A8A"
                              >
                                {t}
                              </text>
                            </g>
                          );
                        })}

                        {/* Axis Titles (upright, site font) */}
                        <text
                          x="44"
                          y="236"
                          textAnchor="middle"
                          fontSize="17"
                          fontWeight="700"
                          fill="#1E3A8A"
                          transform="rotate(-90 44 236)"
                        >
                          Concentration
                        </text>
                        <text
                          x="408"
                          y="456"
                          textAnchor="middle"
                          fontSize="17"
                          fontWeight="700"
                          fill="#1E3A8A"
                        >
                          Minutes since bolus injection
                        </text>

                        {/* Tri-Exponential Plasma Concentration Curve in Three Shades of Blue */}
                        {/* Phase 1: Rapid (Deep Royal Blue) */}
                        <path
                          d="M 116.0 94.1 L 118.0 118.5 L 120.0 141.7 L 122.0 163.3 L 124.0 182.7 L 127.0 207.4 L 130.0 226.1 L 134.0 242.9"
                          fill="none"
                          stroke="#1D4ED8"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Phase 2: Intermediate (Bright Sky Blue) */}
                        <path
                          d="M 134.0 242.9 L 140.0 257.1 L 148.0 267.4 L 163.0 280.4 L 183.0 294.2 L 198.0 302.3 L 223.0 312.6 L 248.0 319.6"
                          fill="none"
                          stroke="#38BDF8"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {/* Phase 3: Slow (Deep Ocean Blue) */}
                        <path
                          d="M 248.0 319.6 L 288.0 327.3 L 348.0 335.2 L 468.0 347.5 L 588.0 359.5 L 708.0 371.4"
                          fill="none"
                          stroke="#0369A1"
                          strokeWidth="4.2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Leader Lines to Hydraulic Diagrams */}
                        <polyline
                          points="124,182.7 190,124 204,124"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points="198,302.3 274,238 288,238"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        <polyline
                          points="493,350 534,298 548,298"
                          fill="none"
                          stroke="#1E3A8A"
                          strokeWidth="1.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Mini Three-Compartment Hydraulic Diagrams (Rapid, Intermediate, Slow) */}
                        {[
                          {
                            key: 'Rapid',
                            tx: 132,
                            ty: 34,
                            v3FluidY: 64,
                            v1FluidY: 36,
                            v2FluidY: 68,
                            leftArrow: 'left' as const,
                            rightArrow: 'right' as const,
                            label: 'Rapid',
                            labelX: 196,
                            labelY: 56,
                            labelAnchor: 'start' as const,
                          },
                          {
                            key: 'Intermediate',
                            tx: 216,
                            ty: 146,
                            v3FluidY: 61,
                            v1FluidY: 70,
                            v2FluidY: 54,
                            leftArrow: 'left' as const,
                            rightArrow: 'left' as const,
                            label: 'Intermediate',
                            labelX: 122,
                            labelY: 112,
                            labelAnchor: 'middle' as const,
                          },
                          {
                            key: 'Slow',
                            tx: 476,
                            ty: 206,
                            v3FluidY: 58,
                            v1FluidY: 79,
                            v2FluidY: 74,
                            leftArrow: 'right' as const,
                            rightArrow: 'left' as const,
                            label: 'Slow',
                            labelX: 122,
                            labelY: 112,
                            labelAnchor: 'middle' as const,
                          },
                        ].map((diag) => (
                          <g
                            key={diag.key}
                            transform={`translate(${diag.tx}, ${diag.ty})`}
                          >
                            {/* V3 Cylinder (Left, Wide) */}
                            <path
                              d={`M 2 ${diag.v3FluidY} A 42 8.5 0 0 0 86 ${diag.v3FluidY} L 86 82 A 42 9 0 0 1 2 82 Z`}
                              fill="#DBEAFE"
                            />
                            <ellipse
                              cx="44"
                              cy={diag.v3FluidY}
                              rx="42"
                              ry="8.5"
                              fill="#93C5FD"
                              fillOpacity="0.7"
                              stroke="#2563EB"
                              strokeWidth="1"
                            />
                            <path
                              d="M 2 14 L 2 82 A 42 9 0 0 0 86 82 L 86 14"
                              fill="none"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />
                            <ellipse
                              cx="44"
                              cy="14"
                              rx="42"
                              ry="9"
                              fill="#FFFFFF"
                              fillOpacity="0.35"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />

                            {/* V2 Cylinder (Right, Medium) */}
                            <path
                              d={`M 148 ${diag.v2FluidY} A 18 5 0 0 0 184 ${diag.v2FluidY} L 184 86 A 18 5.2 0 0 1 148 86 Z`}
                              fill="#E0F2FE"
                            />
                            <ellipse
                              cx="166"
                              cy={diag.v2FluidY}
                              rx="18"
                              ry="5"
                              fill="#7DD3FC"
                              fillOpacity="0.75"
                              stroke="#0284C7"
                              strokeWidth="1"
                            />
                            <path
                              d="M 148 18 L 148 86 A 18 5.2 0 0 0 184 86 L 184 18"
                              fill="none"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />
                            <ellipse
                              cx="166"
                              cy="18"
                              rx="18"
                              ry="5"
                              fill="#FFFFFF"
                              fillOpacity="0.35"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />

                            {/* Left Pipe (V3 <-> V1) */}
                            <path
                              d="M 86 77 L 113 81 L 113 86.5 L 86 82.5 Z"
                              fill="#BFDBFE"
                              stroke="#1E3A8A"
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />

                            {/* Right Pipe (V1 <-> V2) */}
                            <path
                              d="M 131 82 L 148 79 L 148 84.5 L 131 87.5 Z"
                              fill="#BAE6FD"
                              stroke="#1E3A8A"
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />

                            {/* V1 Cylinder (Center, Narrow & Tall) */}
                            <path
                              d={`M 113 ${diag.v1FluidY} A 9 2.8 0 0 0 131 ${diag.v1FluidY} L 131 88 A 9 3 0 0 1 113 88 Z`}
                              fill="#93C5FD"
                            />
                            <ellipse
                              cx="122"
                              cy={diag.v1FluidY}
                              rx="9"
                              ry="2.8"
                              fill="#60A5FA"
                              stroke="#1D4ED8"
                              strokeWidth="1"
                            />
                            <path
                              d="M 113 24 L 113 88 A 9 3 0 0 0 131 88 L 131 24"
                              fill="none"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />
                            <ellipse
                              cx="122"
                              cy="24"
                              rx="9"
                              ry="3"
                              fill="#FFFFFF"
                              fillOpacity="0.4"
                              stroke="#1E3A8A"
                              strokeWidth="1.3"
                            />

                            {/* Front Elimination Spout from V1 */}
                            <path
                              d="M 117 85 L 76 93.5 L 78 98.5 L 119 90 Z"
                              fill="#BFDBFE"
                              stroke="#1E3A8A"
                              strokeWidth="1.1"
                              strokeLinejoin="round"
                            />
                            <ellipse
                              cx="77"
                              cy="96"
                              rx="1.6"
                              ry="2.5"
                              fill="#93C5FD"
                              stroke="#1E3A8A"
                              strokeWidth="1"
                            />

                            {/* Left Pipe Flow Arrow */}
                            {diag.leftArrow === 'left' ? (
                              <line
                                x1="109"
                                y1="73"
                                x2="90"
                                y2="70.5"
                                stroke="#0369A1"
                                strokeWidth="2.1"
                                markerEnd="url(#pk-tri-arrow-deep)"
                              />
                            ) : (
                              <line
                                x1="90"
                                y1="70.5"
                                x2="109"
                                y2="73"
                                stroke="#0369A1"
                                strokeWidth="2.1"
                                markerEnd="url(#pk-tri-arrow-deep)"
                              />
                            )}

                            {/* Right Pipe Flow Arrow */}
                            {diag.rightArrow === 'right' ? (
                              <line
                                x1="133"
                                y1="92.5"
                                x2="147"
                                y2="89.5"
                                stroke="#0284C7"
                                strokeWidth="2.1"
                                markerEnd="url(#pk-tri-arrow-cerulean)"
                              />
                            ) : (
                              <line
                                x1="147"
                                y1="89.5"
                                x2="133"
                                y2="92.5"
                                stroke="#0284C7"
                                strokeWidth="2.1"
                                markerEnd="url(#pk-tri-arrow-cerulean)"
                              />
                            )}

                            {/* Elimination Outflow Arrow */}
                            <line
                              x1="115"
                              y1="94.5"
                              x2="94"
                              y2="99"
                              stroke="#1D4ED8"
                              strokeWidth="2.1"
                              markerEnd="url(#pk-tri-arrow-royal)"
                            />

                            {/* Phase Label */}
                            <text
                              x={diag.labelX}
                              y={diag.labelY}
                              textAnchor={diag.labelAnchor}
                              fontSize="16"
                              fontWeight="700"
                              fill="#1E3A8A"
                            >
                              {diag.label}
                            </text>
                          </g>
                        ))}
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

        <div className="space-y-5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Target-Controlled Infusions (TCI)
          </h5>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Definition
            </h6>
            <p>
              Target-Controlled Infusion (TCI) uses a microprocessor-controlled infusion pump programmed with a three-compartment pharmacokinetic model to achieve and maintain a user-selected drug concentration in either plasma (<MathTex tex="C_p" />) or the effect site (<MathTex tex="C_e" />).
            </p>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>The BET Principle:</strong> To hold a target concentration steady, the pump continuously calculates infusion rates using three steps:
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>B (Bolus):</strong> A rapid initial loading dose fills the central compartment (<MathTex tex="V_1" />) to the target concentration.
                  </li>
                  <li>
                    <strong>E (Elimination):</strong> A constant baseline rate replaces drug irreversibly cleared from <MathTex tex="V_1" />.
                  </li>
                  <li>
                    <strong>T (Transfer):</strong> An exponentially declining rate replaces drug distributing into peripheral compartments (<MathTex tex="V_2, V_3" />) until tissues equilibrate.
                  </li>
                </ul>
                <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
                  <div className="w-full max-w-xl space-y-5">
                    {/* Panel 1: Loading Dose vs Maintenance Dose */}
                    <svg
                      viewBox="0 0 540 305"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Graph 1 comparing an isolated loading dose spike and decay with a rising maintenance dose infusion approaching steady state above the therapeutic level"
                    >
                      <defs>
                        <marker
                          id="pk-bet-axis-1"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="5.5"
                          markerHeight="5.5"
                          orient="auto"
                        >
                          <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                        </marker>
                      </defs>

                      {/* Y-axis & X-axis */}
                      <line
                        x1="76"
                        y1="264"
                        x2="76"
                        y2="16"
                        stroke="#1E3A8A"
                        strokeWidth="2.2"
                        markerEnd="url(#pk-bet-axis-1)"
                      />
                      <line
                        x1="76"
                        y1="264"
                        x2="508"
                        y2="264"
                        stroke="#1E3A8A"
                        strokeWidth="2.2"
                        markerEnd="url(#pk-bet-axis-1)"
                      />

                      {/* Therapeutic Level Dotted Reference Line */}
                      <line
                        x1="76"
                        y1="128"
                        x2="500"
                        y2="128"
                        stroke="#60A5FA"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="496"
                        y="144"
                        textAnchor="end"
                        fontSize="13"
                        fontWeight="600"
                        fill="#1E3A8A"
                      >
                        therapeutic level
                      </text>

                      {/* Loading Dose Curve (Bright Sky Blue) */}
                      <path
                        d="M 78 264 C 82 140 90 26 102 26 C 115 26 125 140 156 196 C 194 242 275 256 485 260"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      />
                      <text
                        x="120"
                        y="24"
                        textAnchor="start"
                        fontSize="15"
                        fontWeight="700"
                        fill="#0284C7"
                      >
                        loading dose
                      </text>
                      {/* Curved Arrow Pointing to Loading Dose Peak */}
                      <path
                        d="M 138 33 Q 152 46 122 44"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 129 39 L 120 44 L 128 49"
                        fill="none"
                        stroke="#0EA5E9"
                        strokeWidth="2.4"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />

                      {/* Maintenance Dose Curve (Vibrant Royal Blue) */}
                      <path
                        d="M 78 264 C 98 184 134 114 235 104 C 310 100 400 100 485 100"
                        fill="none"
                        stroke="#1D4ED8"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      />
                      <text
                        x="404"
                        y="84"
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill="#1D4ED8"
                      >
                        maintenance dose
                      </text>

                      {/* Axis Titles (upright, site font) */}
                      <text
                        x="46"
                        y="142"
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 46 142)"
                      >
                        Plasma Concentration (&mu;g/mL)
                      </text>
                      <text
                        x="290"
                        y="290"
                        textAnchor="middle"
                        fontSize="14.5"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        Time (min)
                      </text>
                    </svg>

                    <div className="border-t border-[#D59F0F]/20" />

                    {/* Panel 2: Combining Loading Dose and Maintenance Dose (Valley of No Effect) */}
                    <svg
                      viewBox="0 0 540 305"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Graph 2 showing that simply combining a loading dose and maintenance dose creates a subtherapeutic dip called the valley of no effect below the therapeutic level"
                    >
                      <defs>
                        <marker
                          id="pk-bet-axis-2"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                        </marker>
                      </defs>

                      {/* Y-axis & X-axis */}
                      <line
                        x1="76"
                        y1="264"
                        x2="76"
                        y2="18"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        markerEnd="url(#pk-bet-axis-2)"
                      />
                      <line
                        x1="76"
                        y1="264"
                        x2="508"
                        y2="264"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        markerEnd="url(#pk-bet-axis-2)"
                      />

                      {/* Banner */}
                      <rect
                        x="136"
                        y="38"
                        width="362"
                        height="34"
                        rx="4"
                        fill="#EFF6FF"
                        stroke="#BFDBFE"
                        strokeWidth="1.2"
                      />
                      <text
                        x="317"
                        y="60"
                        textAnchor="middle"
                        fontSize="14.5"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        combining loading dose and maintenance dose
                      </text>

                      {/* Therapeutic Level Line */}
                      <line
                        x1="76"
                        y1="146"
                        x2="500"
                        y2="146"
                        stroke="#93C5FD"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="472"
                        y="164"
                        textAnchor="end"
                        fontSize="13.5"
                        fontWeight="600"
                        fill="#2563EB"
                      >
                        therapeutic level
                      </text>

                      {/* Combined Curve with Valley of No Effect (Deep Royal Blue) */}
                      <path
                        d="M 76 264 C 82 140 92 48 106 48 C 122 48 128 168 152 168 C 176 168 188 122 222 122 L 485 122"
                        fill="none"
                        stroke="#1E40AF"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      />

                      {/* Callout Arrow & Label: Valley of No Effect (Cerulean Blue) */}
                      <line
                        x1="205"
                        y1="234"
                        x2="162"
                        y2="182"
                        stroke="#0284C7"
                        strokeWidth="4"
                        strokeLinecap="round"
                      />
                      <path
                        d="M 160 192 L 158 177 L 171 183"
                        fill="#0284C7"
                      />
                      <text
                        x="248"
                        y="254"
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill="#0284C7"
                      >
                        valley of no effect
                      </text>

                      {/* Axis Titles (upright, site font) */}
                      <text
                        x="46"
                        y="142"
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 46 142)"
                      >
                        Plasma Concentration (mcg/ml)
                      </text>
                      <text
                        x="456"
                        y="290"
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        time
                      </text>
                    </svg>

                    <div className="border-t border-[#D59F0F]/20" />

                    {/* Panel 3: BET Regime (Transfer Dose) */}
                    <svg
                      viewBox="0 0 540 305"
                      className="w-full h-auto block font-sans not-italic"
                      style={{ fontStyle: 'normal' }}
                      role="img"
                      aria-label="Graph 3 illustrating the BET Regime where a transfer dose bridges the post-bolus valley between the loading dose and maintenance dose to sustain therapeutic plasma levels"
                    >
                      <defs>
                        <marker
                          id="pk-bet-axis-3"
                          viewBox="0 0 10 10"
                          refX="8"
                          refY="5"
                          markerWidth="6"
                          markerHeight="6"
                          orient="auto"
                        >
                          <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                        </marker>
                      </defs>

                      {/* Shaded Transfer Dose Zone */}
                      <rect
                        x="112"
                        y="102"
                        width="88"
                        height="162"
                        rx="4"
                        fill="#BAE6FD"
                        fillOpacity="0.45"
                        stroke="#7DD3FC"
                        strokeWidth="1"
                      />

                      {/* Y-axis & X-axis */}
                      <line
                        x1="76"
                        y1="264"
                        x2="76"
                        y2="18"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        markerEnd="url(#pk-bet-axis-3)"
                      />
                      <line
                        x1="76"
                        y1="264"
                        x2="508"
                        y2="264"
                        stroke="#1E3A8A"
                        strokeWidth="2.6"
                        markerEnd="url(#pk-bet-axis-3)"
                      />

                      {/* BET Regime Banner */}
                      <rect
                        x="264"
                        y="24"
                        width="166"
                        height="34"
                        rx="6"
                        fill="#DBEAFE"
                        stroke="#93C5FD"
                        strokeWidth="1.3"
                      />
                      <text
                        x="347"
                        y="46"
                        textAnchor="middle"
                        fontSize="16"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        BET Regime
                      </text>

                      {/* Therapeutic Level Line */}
                      <line
                        x1="76"
                        y1="152"
                        x2="500"
                        y2="152"
                        stroke="#93C5FD"
                        strokeWidth="1.4"
                        strokeDasharray="3 3"
                      />
                      <text
                        x="472"
                        y="168"
                        textAnchor="end"
                        fontSize="13.5"
                        fontWeight="600"
                        fill="#2563EB"
                      >
                        therapeutic level
                      </text>

                      {/* BET Regime Curve (Deep Navy Blue) */}
                      <path
                        d="M 76 264 C 82 140 90 48 104 48 C 120 48 128 168 152 168 C 176 168 188 128 218 128 L 485 128"
                        fill="none"
                        stroke="#1E3A8A"
                        strokeWidth="3.4"
                        strokeLinecap="round"
                      />

                      {/* Component Labels */}
                      <text
                        x="140"
                        y="42"
                        textAnchor="middle"
                        fontSize="14.5"
                        fontWeight="700"
                        fill="#2563EB"
                      >
                        <tspan x="140" dy="0">loading</tspan>
                        <tspan x="140" dy="18">dose</tspan>
                      </text>
                      <text
                        x="156"
                        y="224"
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill="#0369A1"
                      >
                        <tspan x="156" dy="0">transfer</tspan>
                        <tspan x="156" dy="20">dose</tspan>
                      </text>
                      <text
                        x="408"
                        y="116"
                        textAnchor="middle"
                        fontSize="14.5"
                        fontWeight="700"
                        fill="#0284C7"
                      >
                        maintenance dose
                      </text>

                      {/* Axis Titles (upright, site font) */}
                      <text
                        x="46"
                        y="142"
                        textAnchor="middle"
                        fontSize="14"
                        fontWeight="700"
                        fill="#1E3A8A"
                        transform="rotate(-90 46 142)"
                      >
                        Plasma Concentration (mcg/ml)
                      </text>
                      <text
                        x="456"
                        y="290"
                        textAnchor="middle"
                        fontSize="15"
                        fontWeight="700"
                        fill="#1E3A8A"
                      >
                        time
                      </text>
                    </svg>
                  </div>
                </figure>
              </li>
              <li>
                <strong>Dynamic Titration:</strong> Raising the target triggers a small bolus and a higher infusion rate; lowering the target pauses the infusion until the predicted concentration drops to the new target, then resumes at a lower rate.
              </li>
              <li>
                <strong>Open-Loop System:</strong> Unlike volatile anaesthesia (closed-loop via end-tidal gas monitoring), TCI pumps do not measure real-time <em>in vivo</em> concentrations. Displayed values are mathematical predictions&mdash;typically within ~25% of true blood levels&mdash;so pumps must still be titrated to clinical effect.
              </li>
              <li>
                <strong>Advantages &amp; Common Agents:</strong> Compared with manual regimens, TCI reduces total propofol dose, improves haemodynamic stability, and speeds awakening. Primary TCI agents are propofol (Marsh, Schnider, Eleveld, Paedfusor models), remifentanil (Minto, Eleveld, Kim models), and alfentanil.
              </li>
            </ul>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Plasma-Site vs. Effect-Site Targeting
            </h6>
            <p>
              Because the brain (effect site, <MathTex tex="C_e" />) is separated from plasma (<MathTex tex="C_p" />) by a blood&ndash;brain equilibration lag (hysteresis), models attach a negligible-volume virtual effect compartment to <MathTex tex="V_1" /> governed by the equilibration rate constant <MathTex tex="k_{e0}" /> (and equilibration half-life <MathTex tex="t_{1/2}k_{e0} = 0.693 / k_{e0}" />).
            </p>

            <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
              <div className="w-full max-w-3xl grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Left Panel: Plasma-Site Targeting */}
                <svg
                  viewBox="0 0 380 260"
                  className="w-full h-auto block font-sans not-italic"
                  style={{ fontStyle: 'normal' }}
                  role="img"
                  aria-label="Plasma-Site Targeting graph showing Cp reaching target Ct rapidly with no overshoot while effect-site Ce rises slowly via exponential wash-in"
                >
                  <defs>
                    <marker
                      id="pk-tci-arrow-l"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                    </marker>
                  </defs>

                  <text
                    x="198"
                    y="24"
                    textAnchor="middle"
                    fontSize="14.5"
                    fontWeight="700"
                    letterSpacing="0.03em"
                    fill="#1E3A8A"
                  >
                    PLASMA-SITE TARGETING
                  </text>

                  {/* Y-axis & X-axis with Arrowheads */}
                  <line
                    x1="62"
                    y1="220"
                    x2="62"
                    y2="46"
                    stroke="#1E3A8A"
                    strokeWidth="2.2"
                    markerEnd="url(#pk-tci-arrow-l)"
                  />
                  <line
                    x1="62"
                    y1="220"
                    x2="338"
                    y2="220"
                    stroke="#1E3A8A"
                    strokeWidth="2.2"
                    markerEnd="url(#pk-tci-arrow-l)"
                  />

                  {/* Target Ct Tick & Dashed Reference Line */}
                  <line x1="56" y1="126" x2="62" y2="126" stroke="#1E3A8A" strokeWidth="2" />
                  <line
                    x1="62"
                    y1="126"
                    x2="328"
                    y2="126"
                    stroke="#93C5FD"
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />

                  {/* Axis Labels */}
                  <text x="52" y="48" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Conc.
                  </text>
                  <text x="52" y="131" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Ct
                  </text>
                  <text x="342" y="242" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Time
                  </text>

                  {/* Cp Curve (No Overshoot — Royal Blue) */}
                  <polyline
                    points="62,220 84,126 324,126"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Ce Curve (Slow Wash-In — Sky Blue Dashed) */}
                  <path
                    d="M 62 220 C 92 216 142 152 218 134 C 258 128 292 126.5 324 126.2"
                    fill="none"
                    stroke="#0EA5E9"
                    strokeWidth="3"
                    strokeDasharray="7 4"
                    strokeLinecap="round"
                  />

                  {/* Inline Curve Labels */}
                  <text
                    x="204"
                    y="112"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill="#1D4ED8"
                  >
                    Cp (No overshoot)
                  </text>
                  <text
                    x="232"
                    y="168"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill="#0284C7"
                  >
                    Ce (Slow wash-in)
                  </text>
                </svg>

                {/* Right Panel: Effect-Site Targeting */}
                <svg
                  viewBox="0 0 380 260"
                  className="w-full h-auto block font-sans not-italic"
                  style={{ fontStyle: 'normal' }}
                  role="img"
                  aria-label="Effect-Site Targeting graph showing an intentional Cp plasma overshoot followed by an infusion pause until Cp and rising Ce meet at target Ct"
                >
                  <defs>
                    <marker
                      id="pk-tci-arrow-r"
                      viewBox="0 0 10 10"
                      refX="8"
                      refY="5"
                      markerWidth="5.5"
                      markerHeight="5.5"
                      orient="auto"
                    >
                      <path d="M 0 1.2 L 10 5 L 0 8.8 z" fill="#1E3A8A" />
                    </marker>
                  </defs>

                  <text
                    x="198"
                    y="24"
                    textAnchor="middle"
                    fontSize="14.5"
                    fontWeight="700"
                    letterSpacing="0.03em"
                    fill="#1E3A8A"
                  >
                    EFFECT-SITE TARGETING
                  </text>

                  {/* Y-axis & X-axis with Arrowheads */}
                  <line
                    x1="62"
                    y1="220"
                    x2="62"
                    y2="46"
                    stroke="#1E3A8A"
                    strokeWidth="2.2"
                    markerEnd="url(#pk-tci-arrow-r)"
                  />
                  <line
                    x1="62"
                    y1="220"
                    x2="338"
                    y2="220"
                    stroke="#1E3A8A"
                    strokeWidth="2.2"
                    markerEnd="url(#pk-tci-arrow-r)"
                  />

                  {/* Target Ct Tick & Dashed Reference Line */}
                  <line x1="56" y1="126" x2="62" y2="126" stroke="#1E3A8A" strokeWidth="2" />
                  <line
                    x1="62"
                    y1="126"
                    x2="328"
                    y2="126"
                    stroke="#93C5FD"
                    strokeWidth="1.5"
                    strokeDasharray="5 4"
                  />

                  {/* Axis Labels */}
                  <text x="52" y="48" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Conc.
                  </text>
                  <text x="52" y="131" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Ct
                  </text>
                  <text x="342" y="242" textAnchor="end" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    Time
                  </text>

                  {/* Cp Curve (Intentional Plasma Overshoot + Infusion Pause — Royal Blue) */}
                  <path
                    d="M 62 220 L 80 62 C 102 62 134 94 174 126 L 324 126"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="3.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Ce Curve (Rapid Rise Meeting Cp at Ct — Sky Blue Dashed) */}
                  <path
                    d="M 62 220 C 84 202 122 140 174 126 L 324 126"
                    fill="none"
                    stroke="#0EA5E9"
                    strokeWidth="3"
                    strokeDasharray="7 4"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />

                  {/* Meeting Point Marker */}
                  <circle cx="174" cy="126" r="4.5" fill="#1E3A8A" />

                  {/* Inline Curve Labels */}
                  <text
                    x="92"
                    y="58"
                    textAnchor="start"
                    fontSize="13.5"
                    fontWeight="700"
                    fill="#1D4ED8"
                  >
                    Plasma overshoot
                  </text>
                  <text
                    x="146"
                    y="92"
                    textAnchor="start"
                    fontSize="12.5"
                    fontWeight="600"
                    fill="#1E3A8A"
                  >
                    (Infusion pause)
                  </text>
                  <line
                    x1="210"
                    y1="148"
                    x2="180"
                    y2="130"
                    stroke="#0284C7"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                  <text
                    x="252"
                    y="158"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill="#0284C7"
                  >
                    Cp &amp; Ce meet
                  </text>
                </svg>
              </div>
            </figure>

            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
              <table className="w-full text-left border-collapse text-sm">
                <thead>
                  <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[20%]">
                      Feature
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[40%]">
                      Plasma-Site (<MathTex tex="C_p" />) Targeting
                    </th>
                    <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[40%]">
                      Effect-Site (<MathTex tex="C_e" />) Targeting
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[#D59F0F]/15">
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Pump Strategy</td>
                    <td className="p-3.5 align-top">
                      Delivers a bolus to hit the set <MathTex tex="C_p" /> as fast as possible without plasma overshoot, then infuses to hold <MathTex tex="C_p" /> steady.
                    </td>
                    <td className="p-3.5 align-top">
                      Intentionally gives a larger bolus to create a plasma overshoot, then pauses the infusion.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Equilibration</td>
                    <td className="p-3.5 align-top">
                      <MathTex tex="C_e" /> lags behind <MathTex tex="C_p" /> and rises via a slower exponential wash-in curve.
                    </td>
                    <td className="p-3.5 align-top">
                      High <MathTex tex="C_p" /> drives rapid drug entry into the brain; <MathTex tex="C_p" /> falls to meet rising <MathTex tex="C_e" /> at the exact target (no <MathTex tex="C_e" /> overshoot), then infusion restarts.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Clinical Impact</td>
                    <td className="p-3.5 align-top">
                      Slower induction unless the clinician manually sets a higher initial <MathTex tex="C_p" /> target (&ldquo;over-pressure&rdquo;).
                    </td>
                    <td className="p-3.5 align-top">
                      Automatic &ldquo;over-pressure&rdquo; gives faster induction, but the transient <MathTex tex="C_p" /> spike increases the risk of hypotension/haemodynamic instability.
                    </td>
                  </tr>
                  <tr>
                    <td className="p-3.5 font-semibold align-top">Model Nuances</td>
                    <td className="p-3.5 align-top">
                      Standard Marsh typically targets <MathTex tex="C_p" />. Schnider in <MathTex tex="C_p" /> mode gives identical boluses regardless of patient covariates because <MathTex tex="V_1" /> is fixed (<MathTex tex="4.27\text{ L}" />).
                    </td>
                    <td className="p-3.5 align-top">
                      Modified Marsh (<MathTex tex="k_{e0} = 1.2\text{ min}^{-1}" />) gives mild <MathTex tex="C_p" /> overshoot. Schnider (<MathTex tex="V_1 = 4.27\text{ L}" />, <MathTex tex="k_{e0} = 0.45\text{ min}^{-1}" />) and Eleveld (<MathTex tex="k_{e0} = 0.146\text{ min}^{-1}" />) generate high initial <MathTex tex="C_p" /> peaks.
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Information to Input into a TCI Pump
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Drug &amp; Hardware Details:</strong> Drug identity, concentration (e.g., 1% vs. 2% propofol), and syringe type/brand.
              </li>
              <li>
                <strong>Targeting Mode &amp; Concentration:</strong> Select <MathTex tex="C_p" /> or <MathTex tex="C_e" /> mode and set the target (typical maintenance targets when combined: propofol <MathTex tex="2.5\text{–}4\ \mu\text{g/mL}" />, remifentanil <MathTex tex="3\text{–}6\text{ ng/mL}" />).
              </li>
              <li>
                <strong>Patient Covariates (Model-Specific):</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Marsh (Propofol):</strong> Total Body Weight (TBW) only. Age is entered as a safety lock (adult use) but is not used in calculations. Because <MathTex tex="V_1 = 0.228\text{ L/kg}" />, entering TBW in obesity overestimates <MathTex tex="V_1" /> and risks induction overdose.
                  </li>
                  <li>
                    <strong>Schnider (Propofol):</strong> Age, Height, Sex, and TBW (used to compute Lean Body Mass [LBM]; <MathTex tex="V_1" /> and <MathTex tex="V_3" /> are fixed while <MathTex tex="V_2" /> and clearance vary). Enforces BMI limits (<MathTex tex="<42" /> males, <MathTex tex="<35" /> females) to prevent absurd LBM-derived compartment sizes.
                  </li>
                  <li>
                    <strong>Minto (Remifentanil):</strong> Age, Height, Sex, and Weight (incorporates covariates for age and LBM).
                  </li>
                  <li>
                    <strong>Eleveld (Propofol):</strong> Incorporates covariates across the widest spectrum&mdash;from neonates to elderly and morbidly obese patients.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Obesity Dosing Rule:</strong> Use Lean Body Weight for TCI induction of propofol and for remifentanil TCI, and Total Body Weight (or adjusted body weight) for propofol TCI maintenance.
              </li>
            </ul>
          </div>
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

          <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
            <div className="w-full max-w-2xl">
              <svg
                viewBox="0 0 740 430"
                className="w-full h-auto block font-sans not-italic"
                style={{ fontStyle: 'normal' }}
                role="img"
                aria-label="Context-sensitive half-time graph versus duration of constant infusion in hours comparing Remifentanil, Alfentanil, Sufentanil, Fentanyl, and Propofol"
              >
                {/* Y-axis & X-axis */}
                <line
                  x1="104"
                  y1="32"
                  x2="104"
                  y2="362"
                  stroke="#1E3A8A"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />
                <line
                  x1="104"
                  y1="362"
                  x2="588"
                  y2="362"
                  stroke="#1E3A8A"
                  strokeWidth="1.8"
                  strokeLinecap="square"
                />

                {/* Y-axis Labels (0 to 200 min) */}
                {[0, 20, 40, 60, 80, 100, 120, 140, 160, 180, 200].map((val) => {
                  const y = 362 - val * 1.65;
                  return (
                    <text
                      key={val}
                      x="96"
                      y={y + 4.5}
                      textAnchor="end"
                      fontSize="13.5"
                      fontWeight="500"
                      fill="#1E3A8A"
                    >
                      {val}
                    </text>
                  );
                })}

                {/* X-axis Labels (0 to 9 hours) */}
                {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((hr) => {
                  const x = 104 + hr * 52;
                  return (
                    <text
                      key={hr}
                      x={x}
                      y="381"
                      textAnchor="middle"
                      fontSize="13.5"
                      fontWeight="500"
                      fill="#1E3A8A"
                    >
                      {hr}
                    </text>
                  );
                })}

                {/* Axis Titles (upright, site font) */}
                <text
                  x="38"
                  y="197"
                  textAnchor="middle"
                  fontSize="16.5"
                  fontWeight="700"
                  fill="#1E3A8A"
                  transform="rotate(-90 38 197)"
                >
                  Context sensitive half times (minutes)
                </text>
                <text
                  x="346"
                  y="412"
                  textAnchor="middle"
                  fontSize="16.5"
                  fontWeight="700"
                  fill="#1E3A8A"
                >
                  Duration of constant infusion (hours)
                </text>

                {/* Drug Curves in Distinct Shades of Blue */}
                {/* Remifentanil (Soft Cornflower Blue) */}
                <path
                  d="M 114.4 354.6 L 582.4 351.8"
                  fill="none"
                  stroke="#60A5FA"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                />

                {/* Fentanyl (Vibrant Royal Blue) */}
                <path
                  d="M 114.4 347.2 C 150.0 330.0 178.0 308.0 205.0 258.0 C 236.0 198.0 266.0 112.0 304.2 41.9"
                  fill="none"
                  stroke="#2563EB"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Sufentanil (Bright Sky Blue) */}
                <path
                  d="M 122.2 346.3 C 165.0 329.0 235.0 316.0 312.0 303.4 C 400.0 289.0 490.0 277.5 579.8 268.0"
                  fill="none"
                  stroke="#38BDF8"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Propofol (Deep Ocean Blue) */}
                <path
                  d="M 117.0 345.5 C 134.0 315.0 170.0 301.0 220.0 295.0 C 280.0 286.0 350.0 281.5 430.0 280.0 C 495.0 279.0 540.0 279.5 579.8 276.2"
                  fill="none"
                  stroke="#0369A1"
                  strokeWidth="3.2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Alfentanil (Deep Navy Blue) */}
                <path
                  d="M 114.4 348.8 C 130.0 302.0 165.0 278.0 220.0 269.0 C 275.0 258.0 330.0 254.8 390.0 254.8 C 460.0 254.8 525.0 258.5 582.4 253.9"
                  fill="none"
                  stroke="#1E3A8A"
                  strokeWidth="3.4"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />

                {/* Right-Side Color-Matched Legend */}
                {[
                  { label: 'Remifentanil', color: '#60A5FA', y: 150 },
                  { label: 'Alfentanil', color: '#1E3A8A', y: 184 },
                  { label: 'Sufentanil', color: '#38BDF8', y: 218 },
                  { label: 'Fentanyl', color: '#2563EB', y: 252 },
                  { label: 'Propofol', color: '#0369A1', y: 286 },
                ].map((item) => (
                  <g key={item.label}>
                    <line
                      x1="600"
                      y1={item.y - 5}
                      x2="620"
                      y2={item.y - 5}
                      stroke={item.color}
                      strokeWidth="2.6"
                      strokeLinecap="round"
                    />
                    <text
                      x="625"
                      y={item.y}
                      fontSize="16"
                      fontWeight="600"
                      fill={item.color}
                    >
                      {item.label}
                    </text>
                  </g>
                ))}
              </svg>
            </div>
          </figure>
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
