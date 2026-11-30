import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

function MathTex({ tex, display = false }: { tex: string; display?: boolean }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: display,
    });
  }, [tex, display]);

  return <span ref={ref} className={display ? 'block overflow-x-auto my-2' : 'inline-block'} />;
}

interface PyqItem {
  id: string;
  title: string;
  marksAllocated: React.ReactNode;
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'pd-pyq-oct-2014-q4a',
    title: '1. October 2014 — Question 4 (Part a)',
    marksAllocated: (
      <span>
        3 marks{' '}
        <em>
          (out of 10 marks total; Part b evaluated Drug interactions affecting neuromuscular blocking agents for 7 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        Briefly describe the pharmacodynamic interactions between two drugs when administered together?{' '}
        <em>(3 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Only around 40% of candidates passed</strong> Question 4 overall. Most candidates performed poorly on Part (a).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Classification of Pharmacodynamic Interactions:
          </strong>{' '}
          Candidates were required to define and distinguish the four primary pharmacological relationships:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Additive effect (Summation):
              </strong>{' '}
              The combined effect of two drugs acting via identical mechanisms or common pathways equals the algebraic sum of their individual effects (<MathTex tex="1 + 1 = 2" />).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Synergy (Synergistic interaction):
              </strong>{' '}
              The combined response is significantly greater than the sum of their individual isolated effects (<MathTex tex="1 + 1 > 2" />), typically arising from actions at different receptor sites or complementary physiological pathways.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Potentiation:</strong> An interactive phenomenon where an agent devoid of intrinsic primary activity enhances or magnifies the biological effect of another active drug (<MathTex tex="0 + 1 > 1" />).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Antagonism:</strong> The interaction where one drug diminishes or abolishes the biological response of another (chemical, physiological, competitive, or non-competitive).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graphical Representation via Isobologram:
          </strong>{' '}
          Examiners specifically looked for candidates to demonstrate synergy and additivity using a correctly constructed{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">isobologram</strong>. An isobologram plots the dose/concentration of Drug A on the Y-axis against Drug B on the X-axis for a fixed quantal biological endpoint (e.g., <MathTex tex="\text{ED}_{50}" />). The straight diagonal line connecting single-agent <MathTex tex="\text{ED}_{50}" /> points defines the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">line of additivity</strong>. Curves bowing below the diagonal (concave) denote{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">synergy</strong>, whereas curves bowing above (convex) denote{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">antagonism</strong>.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Always define terms using pharmacological terminology rather than vague narrative descriptions. Support definitions with clean perioperative examples (e.g., propofol and remifentanil synergy; inhalational agents and non-depolarising muscle relaxant potentiation; neostigmine and rocuronium antagonism) and a labeled isobologram.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-apr-2015-q3',
    title: '2. April 2015 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 8 marks, Part c = 1 mark)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) What is a drug interaction and how common is it? <em>(1 mark)</em>
        </p>
        <p>
          b) How can drug interactions be classified and give examples from perioperative practice for each interaction.{' '}
          <em>(8 marks)</em>
        </p>
        <p>
          c) How would you investigate whether the effects of propofol and remifentanil infused together simply additive or synergistic?{' '}
          <em>(1 mark)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>19.8% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Definition and Incidence (Part a):
          </strong>{' '}
          A drug interaction is defined as a modification of the magnitude or duration of the pharmacokinetics or pharmacodynamics of a drug by the prior or concurrent administration of another substance. Candidates missed the point that approximately{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            1 in 6 drug charts contain a clinically significant drug interaction
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structured Classification (Part b):
          </strong>{' '}
          Weaker candidates confused drug-receptor interactions with drug-drug interactions, or spent excessive time detailing adverse reactions (anaphylaxis, idiosyncrasy) which earned zero marks. Full marks required a three-tier classification:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Physicochemical interactions:
              </strong>{' '}
              Chemical incompatibility outside the biophase, such as precipitation (thiopentone with vecuronium or rocuronium), chelation (tetracyclines with polyvalent cations), or adsorption (nitroglycerin or insulin binding to PVC infusion tubing).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Pharmacokinetic interactions:
              </strong>{' '}
              Alterations in absorption (epinephrine added to lidocaine slowing systemic uptake), distribution/protein binding displacement (phenylbutazone or sulfamethoxazole displacing warfarin from albumin), metabolism (CYP enzyme induction or inhibition, e.g., erythromycin inhibiting CYP3A4-mediated midazolam clearance), and excretion (urinary alkalinization with sodium bicarbonate accelerating salicylic acid elimination via ion trapping).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Pharmacodynamic interactions:
              </strong>{' '}
              Summation, synergism, potentiation, and antagonism at common or disparate physiological target sites.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Isobolographic Investigation of Synergy (Part c):
          </strong>{' '}
          Candidates were expected to identify the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">isobologram</strong> as the definitive analytical tool to investigate propofol and remifentanil co-administration. The response required a diagram illustrating that the experimental curve bows concave towards the origin below the line of additivity, demonstrating{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            supra-additive / synergistic hypnotic and analgesic interactions
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Avoid conflating drug interactions with drug toxicity or adverse drug events. Always differentiate pharmacokinetic interactions (which change the concentration at the biophase) from pharmacodynamic interactions (which alter the physiological response at a given concentration).
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2015-q1',
    title: '3. October 2015 — Question 1',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Discuss how different mechanisms of drug actions and give examples. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>50% of candidates passed</strong> this question (highest mark: 8.5/10). Approximately 15% failed badly by misinterpreting the question and writing on affinity, intrinsic activity, and receptor occupancy theories rather than mechanisms of drug action.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Broad Conceptual Classification:
          </strong>{' '}
          Candidates were required to organize mechanisms systematically into{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">non-receptor-mediated</strong> and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">receptor-mediated</strong> actions:
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Non-Receptor Mechanisms:</strong>
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Physicochemical Actions:</em> Acid-base neutralization (sodium citrate or antacids neutralizing gastric <MathTex tex="\text{HCl}" />); osmotic shifts (mannitol increasing tubular fluid osmolality); chemical chelation (dimercaprol, EDTA, or desferrioxamine binding heavy metals/iron); surfactant properties (simethicone reducing surface tension).
            </li>
            <li>
              <em>Enzyme Inhibition:</em> Reversible competitive inhibition (neostigmine and edrophonium on acetylcholinesterase); irreversible non-competitive inhibition (aspirin acetylating COX-1/COX-2; organophosphates phosphorylating acetylcholinesterase); false substrates (fluorouracil).
            </li>
            <li>
              <em>Voltage-Gated Ion Channels:</em> Direct physical plugging of voltage-sensitive sodium channels from the intracellular side by uncharged/cationic local anaesthetics (lignocaine, bupivacaine); blockade of L-type voltage-gated calcium channels in vascular smooth muscle and cardiac myocytes (diltiazem, verapamil); class I/III antiarrhythmics.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor-Mediated Mechanisms:
          </strong>
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5" start={4}>
            <li>
              <em>Cell Surface Receptors:</em>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <em>Ligand-Gated Ion Channels (Ionotropic):</em> Millisecond-scale opening of central ion pores (e.g., <MathTex tex="\text{GABA}_A" /> receptor chloride channels gated by benzodiazepines and propofol; nicotinic acetylcholine receptor cation channels).
                </li>
                <li>
                  <em>G-Protein Coupled Receptors (Metabotropic, 7-TM):</em> Second-to-minute signaling via <MathTex tex="G_s" /> (adenylyl cyclase <MathTex tex="\rightarrow \uparrow \text{cAMP}" />, <MathTex tex="\beta_1/\beta_2" /> agonists), <MathTex tex="G_i" /> (adenylyl cyclase inhibition, <MathTex tex="\downarrow \text{cAMP}" />, <MathTex tex="\alpha_2" /> agonists and <MathTex tex="\mu" />-opioids), and <MathTex tex="G_q" /> (phospholipase C <MathTex tex="\rightarrow \text{IP}_3/\text{DAG} \rightarrow \uparrow \text{Ca}^{2+}" />, <MathTex tex="\alpha_1" /> agonists and oxytocin).
                </li>
                <li>
                  <em>Kinase-Linked Receptors:</em> Receptors possessing intrinsic catalytic protein kinase activity (insulin receptor tyrosine kinase).
                </li>
                <li>
                  <em>Soluble Guanylyl Cyclase (sGC):</em> Direct activation of cytoplasmic guanylyl cyclase by nitric oxide to generate cyclic GMP (nitrovasodilators).
                </li>
              </ul>
            </li>
            <li>
              <em>Nuclear / Intracellular Receptors:</em> Lipophilic ligands diffusing across membranes to bind cytosolic or intranuclear transcription factors, translocating to DNA hormone response elements to regulate gene transcription and protein synthesis over hours to days (glucocorticoids, thyroid hormones).
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Failing candidates almost universally omitted non-receptor mechanisms, particularly enzyme inhibition. A high-level answer requires classifying drug targets into the classical target categories (Receptors, Ion channels, Enzymes, Transporters) along with physical/chemical mechanisms, accompanied by generic anaesthetic examples.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2017-q3',
    title: '4. October 2017 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 5 marks, Part c = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define effective dose. <em>(2 marks)</em>
        </p>
        <p>
          b) Using the log dose-response curve, illustrate and describe the effective dose of an inhaled anaesthetic agent.{' '}
          <em>(5 marks)</em>
        </p>
        <p>
          c) List the factors that decrease the effective dose of an anaesthetic agent. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Only 43.75% of candidates passed</strong> this question. Only one single candidate defined effective dose correctly.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Effective Dose Definition (Part a):
          </strong>{' '}
          Effective Dose 50 (<MathTex tex="\text{ED}_{50}" />) is defined as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the dose or concentration of a drug that produces a specified, quantal therapeutic endpoint in 50% of the tested population
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Translating MAC to <MathTex tex="\text{ED}_{50}" /> on a Quantal Log Dose-Response Curve (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Conceptual Equivalence:</em> Candidates had to state explicitly that{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                for volatile inhalational anaesthetics, <MathTex tex="\text{ED}_{50}" /> is synonymous with Minimum Alveolar Concentration (MAC)
              </strong>
              .
            </li>
            <li>
              <em>Curve Construction:</em> Graph must display a steep, sigmoidal{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                quantal (population) log dose-response curve
              </strong>
              .
            </li>
            <li>
              <em>X-axis Labeling:</em> Log alveolar concentration of the volatile agent expressed as{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                volume percentage (% atm or kPa) at 1 atmosphere of pressure
              </strong>
              . Over 47% of candidates failed to denote <MathTex tex="\text{ED}_{50}" /> or MAC on the X-axis, and only 6.25% stated the correct concentration unit.
            </li>
            <li>
              <em>Y-axis Labeling:</em> Percentage of the population immobile (non-moving) in response to a standard noxious surgical stimulus (skin incision). Only 10% labeled this correctly.
            </li>
            <li>
              <em>Quantal Metrics:</em> Candidates were expected to mark{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="\text{ED}_{50}" /> (1.0 MAC)
              </strong>
              ,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="\text{ED}_{95}" /> (~1.2–1.3 MAC, the surgical threshold suppressing movement in 95% of patients)
              </strong>
              , and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="\text{ED}_{99}" />
              </strong>{' '}
              on the curve.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Factors Decreasing the Effective Dose (Part c):
          </strong>{' '}
          Factors that decrease the effective dose are identical to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">factors that decrease MAC</strong>:
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Advanced age (declines ~6% per decade above 40 years).</li>
            <li>Hypothermia.</li>
            <li>Hyponatremia.</li>
            <li>Pregnancy and the postpartum period.</li>
            <li>Acute alcohol intoxication.</li>
            <li>
              Co-administered central depressants (opioids, benzodiazepines, <MathTex tex="\alpha_2" />-agonists, ketamine, propofol).
            </li>
            <li>
              Severe physiological derangements: severe arterial hypoxemia (<MathTex tex="\text{PaO}_2 < 30\text{ mmHg}" />), severe hypotension (<MathTex tex="\text{MAP} < 40\text{–}50\text{ mmHg}" />), metabolic acidosis, and severe anemia.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Never conflate a <em>graded</em> dose-response curve (individual tissue response amplitude) with a <em>quantal</em> dose-response curve (population percentage exhibiting all-or-none response). For volatile agents, MAC is an <MathTex tex="\text{ED}_{50}" /> derived from a quantal population curve.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2018-q3a',
    title: '5. October 2018 — Question 3 (Part a)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part b evaluated CC/CNS ratio for local anaesthetics for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        Explain the term therapeutic index and its significance. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>60.9% of candidates passed</strong> Question 3 overall. Part (a) was generally well answered.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mathematical Derivation and Animal Model Origin:
          </strong>{' '}
          The Therapeutic Index (TI) is a measure of drug safety determined from preclinical animal studies comparing quantal log dose-response curves for therapeutic efficacy versus lethality:
          <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
            <MathTex tex="\text{Therapeutic Index } (\text{TI}) = \frac{\text{LD}_{50}}{\text{ED}_{50}}" display />
          </div>
          Where <MathTex tex="\text{LD}_{50}" /> is the median lethal dose in 50% of the animal population, and <MathTex tex="\text{ED}_{50}" /> is the median effective dose in 50% of the population. Candidates lost marks by placing <MathTex tex="\text{LD}_{50}" /> in the denominator, or by stating that 50 represents a &ldquo;50% lethal response in an individual&rdquo; rather than 50% of the studied population.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Human Clinical Equivalent (Certain Safety Factor):
          </strong>{' '}
          Because <MathTex tex="\text{LD}_{50}" /> cannot be determined in humans, clinical safety is expressed via the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Margin of Safety / Certain Safety Factor (CSF)
          </strong>
          :
          <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3 text-center">
            <MathTex tex="\text{Certain Safety Factor } (\text{CSF}) = \frac{\text{TD}_1}{\text{ED}_{99}}" display />
          </div>
          Where <MathTex tex="\text{TD}_1" /> is the toxic dose producing toxicity in 1% of the population, and <MathTex tex="\text{ED}_{99}" /> is the dose producing therapeutic efficacy in 99% of the population. A <MathTex tex="\text{CSF} > 1" /> indicates that the curves do not overlap.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Significance and Inherent Limitations:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>High TI Agents:</em> Wide margin of safety between therapeutic and toxic concentrations (e.g., penicillins, remifentanil).
            </li>
            <li>
              <em>Low TI Agents (Narrow Therapeutic Window):</em> Small margin of safety; therapeutic and toxic concentrations closely overlap, mandating rigorous therapeutic drug monitoring (TDM) and individual dose titration (e.g., digoxin, lithium, theophylline, aminoglycosides, phenytoin, volatile agents).
            </li>
            <li>
              <em>Limitations:</em> TI assumes parallel slopes of the therapeutic and toxic curves; non-parallel curves render <MathTex tex="\text{TI}" /> deceptively unsafe. TI ignores idiosyncratic (Type B) adverse reactions, organ failure, genetic polymorphisms, and drug-drug interactions.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Always draw two parallel quantal sigmoidal curves (Efficacy curve on the left, Toxicity/Lethality curve on the right) plotting % Population on the Y-axis against Log Dose on the X-axis, explicitly demonstrating the distance between <MathTex tex="\text{ED}_{50}" /> and <MathTex tex="\text{LD}_{50}" />.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-apr-2019-q1',
    title: '6. April 2019 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) With the help of diagrams, define agonism and antagonism and their relationship. <em>(5 marks)</em>
        </p>
        <p>
          b) Outline the type of receptors related to the mechanism of action of intravenous anaesthetic agents.{' '}
          <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>74.4% of candidates passed</strong> this question. Candidates performed well on Part (a) but many failed Part (b).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Agonism, Antagonism, and Mathematical Definitions (Part a):
          </strong>{' '}
          Full marks required defining terms using receptor occupancy and operational terminology:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Affinity:</strong> The propensity of a drug molecule to bind to a receptor, inversely proportional to the dissociation equilibrium constant (<MathTex tex="K_d" />).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Efficacy (Intrinsic Activity, <MathTex tex="\alpha" />):
              </strong>{' '}
              The capacity of a drug-receptor complex to initiate an intracellular conformational change eliciting a biological tissue response.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Full Agonist (<MathTex tex="\alpha = 1.0" />):
              </strong>{' '}
              High affinity and maximal intrinsic efficacy, capable of generating <MathTex tex="E_{\max}" />.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Partial Agonist (<MathTex tex="0 < \alpha < 1.0" />):
              </strong>{' '}
              High affinity but intermediate intrinsic efficacy; incapable of eliciting <MathTex tex="E_{\max}" /> even at 100% receptor occupancy. Crucially,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                when administered in the presence of a full agonist, a partial agonist behaves as a competitive antagonist
              </strong>
              , displacing full agonist molecules and reducing total response.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Competitive Reversible Antagonist (<MathTex tex="\alpha = 0" />):
              </strong>{' '}
              Binds reversibly to the orthosteric active site without activating the receptor; causes a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                parallel rightward shift of the agonist log-dose response curve (increasing <MathTex tex="\text{ED}_{50}" /> / decreasing apparent potency) while <MathTex tex="E_{\max}" /> remains achievable
              </strong>{' '}
              at higher agonist concentrations.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Non-Competitive / Irreversible Antagonist:
              </strong>{' '}
              Binds allosterically to a separate site or binds covalently/irreversibly to the orthosteric site;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                depresses <MathTex tex="E_{\max}" /> (reduces efficacy) and flattens the curve downward
              </strong>
              , which cannot be overcome by increasing agonist concentrations.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Inverse Agonist:</strong> Binds constitutively active receptors, stabilizing the inactive <MathTex tex="R" /> state to reduce baseline firing below basal equilibrium.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Families of Intravenous Hypnotics (Part b):
          </strong>{' '}
          Most candidates passed by detailing <MathTex tex="\text{GABA}_A" /> and NMDA, but failed to mention secondary targets:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em><MathTex tex="\text{GABA}_A" /> Receptor Complex (Ligand-Gated Chloride Channel):</em> Pentameric structure (typically <MathTex tex="2\alpha, 2\beta, 1\gamma" />); propofol and etomidate bind allosteric pockets primarily on the <MathTex tex="\beta" />-subunit; barbiturates (thiopentone) bind <MathTex tex="\alpha/\beta" /> interfaces to prolong open duration; benzodiazepines (midazolam) bind the <MathTex tex="\alpha/\gamma" /> interface to increase opening frequency. All enhance chloride influx, producing hyperpolarization.
            </li>
            <li>
              <em>NMDA Receptor (Ligand-Gated Cation Channel):</em> Heterotetramer (GluN1/GluN2); ketamine acts as an uncompetitive / non-competitive open-channel blocker, physically plugging the phencyclidine (PCP) site within the ionophore pore to inhibit <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Na}^+" /> conductance.
            </li>
            <li>
              <em><MathTex tex="\alpha_2" />-Adrenoceptors (G-Protein Coupled):</em> Dexmedetomidine acts as a selective agonist on locus coeruleus <MathTex tex="G_i" />-coupled receptors, inhibiting adenylyl cyclase and opening inwardly rectifying potassium channels.
            </li>
            <li>
              <em>Secondary Targets Often Omitted:</em> Neuronal nicotinic acetylcholine receptors (nAChR), glycine receptors,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                two-pore domain potassium channels (<MathTex tex="\text{K}_{2\text{P}}" />)
              </strong>
              , and hyperpolarization-activated cyclic nucleotide-gated (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">HCN</strong>) channels.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Always support discussions of agonism and antagonism with two labeled log dose-response curves: (1) Full vs. Partial agonist, and (2) Agonist alone vs. Agonist + Competitive Antagonist vs. Agonist + Non-Competitive Antagonist.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2019-q1a',
    title: '7. October 2019 — Question 1 (Part a)',
    marksAllocated: (
      <span>
        4 marks{' '}
        <em>
          (out of 10 marks total; Part b evaluated Stereoisomerism across IV, LA, and NMBA drugs for 6 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        With relevant examples, define and elaborate the term synergistic effect and additive effect.{' '}
        <em>(4 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Pass rate: 78.35%</strong>. Most candidates passed Part (a) satisfactorily.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Precision in Additive vs. Synergistic Definitions:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Additive Effect (Summation):
              </strong>{' '}
              The total pharmacological effect of two drugs given concurrently is equal to the algebraic sum of their separate actions when administered alone. Occurs when drugs act on the same receptor, identical physiological pathways, or have parallel dose-response mechanisms. Clinical examples: combining{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                paracetamol and NSAIDs
              </strong>{' '}
              for mild-to-moderate postoperative pain; co-administration of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                nitrous oxide and sevoflurane
              </strong>{' '}
              where their combined MAC values are strictly additive (0.5 MAC <MathTex tex="\text{N}_2\text{O}" /> + 0.5 MAC sevoflurane = 1.0 MAC).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Synergistic Effect (Supra-additivity):
              </strong>{' '}
              The total combined effect is significantly greater than the simple algebraic sum of the individual effects of each drug administered alone. Typically arises when two agents act at distinct anatomical, biochemical, or receptor targets within a shared physiological reflex arc. Clinical examples: the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                synergistic hypnosis and respiratory depression seen with propofol and remifentanil
              </strong>
              ; co-administration of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                midazolam and propofol
              </strong>{' '}
              for induction; and combining{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                intrathecal opioids with local anaesthetics
              </strong>{' '}
              during spinal anaesthesia.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Master&apos;s Differentiation:</strong> Weaker candidates confused additive with synergistic effects and mismatched clinical examples. High-scoring candidates complemented their definitions by illustrating both concepts on an{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">isobologram</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-apr-2021-q1',
    title: '8. April 2021 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Using morphine, pethidine, buprenorphine, and naloxone as examples, draw a graph to describe potency and efficacy.{' '}
          <em>(5 marks)</em>
        </p>
        <p>b) Draw a graph to describe the effect of adding these drugs to morphine:</p>
        <p className="pl-4">i) Buprenorphine</p>
        <p className="pl-4">
          ii) Naloxone <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>83.8% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graphical Representation of Potency and Efficacy (Part a):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Axes Construction:</em> X-axis must be{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Log Concentration or Log Dose of Opioid
              </strong>
              ; Y-axis must be{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                % Maximal Analgesic Response / Biological Efficacy
              </strong>
              .
            </li>
            <li>
              <em>Efficacy (<MathTex tex="E_{\max}" />):</em> Refers to the maximum achievable biological effect produced by a drug at 100% receptor occupancy, represented by the height/plateau of the curve on the Y-axis.{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Morphine and pethidine are full agonists with identical <MathTex tex="E_{\max}" /> (100%)
              </strong>
              .{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Buprenorphine is a partial <MathTex tex="\mu" />-agonist with lower <MathTex tex="E_{\max}" /> (~60–70%)
              </strong>
              .{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Naloxone is a pure competitive antagonist with zero intrinsic efficacy (<MathTex tex="E_{\max} = 0" />)
              </strong>
              , resting flat along the baseline.
            </li>
            <li>
              <em>Potency (<MathTex tex="\text{ED}_{50}" />):</em> Refers to the drug concentration or dose required to produce 50% of its own maximal response, reflected by the lateral position of the sigmoidal curve along the X-axis. The further the curve is to the left, the higher the potency (smaller <MathTex tex="\text{ED}_{50}" />). Relative potency order:{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Buprenorphine (highest potency, furthest left) &gt; Morphine &gt; Pethidine (lowest potency, furthest right; ~1/10th potency of morphine)
              </strong>
              .
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Interaction Curves When Added to Morphine (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Adding Buprenorphine to Morphine (Part b.i):</em> Buprenorphine has an exceptionally high receptor binding affinity for the <MathTex tex="\mu" />-receptor but low intrinsic activity. When administered to a patient receiving morphine, buprenorphine displaces morphine from <MathTex tex="\mu" />-receptors, acting as a competitive antagonist. The curve starts at the higher response level, shifts rightward, and the maximal ceiling effect is capped at buprenorphine&apos;s lower <MathTex tex="E_{\max}" />, potentially precipitating acute withdrawal in opioid-dependent individuals or ceiling analgesia.
            </li>
            <li>
              <em>Adding Naloxone to Morphine (Part b.ii):</em> Naloxone is a pure competitive antagonist at <MathTex tex="\mu" />, <MathTex tex="\kappa" />, and <MathTex tex="\delta" /> receptors. It causes a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                parallel rightward shift of the morphine log-dose response curve (increasing <MathTex tex="\text{ED}_{50}" />) without reducing <MathTex tex="E_{\max}" />
              </strong>
              , because higher concentrations of morphine can surmount the competitive blockade.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Many candidates failed to include proper units, omitted <MathTex tex="\text{ED}_{50}" /> reference markers, or incorrectly drew additive curves rather than receptor displacement curves.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2022-q1c',
    title: '9. October 2022 — Question 1 (Part c)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>(out of 10 marks total; Parts a &amp; b evaluated Transdermal drug delivery for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Describe the ligand-receptor interaction when an anaesthetic agent binds to its receptors of interest / ligand-gated ion channels producing loss of consciousness after administration of anaesthetic agents.{' '}
        <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>45.9% of candidates passed</strong> Question 1 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Structure and Conformational Dynamics:
          </strong>{' '}
          Candidates were expected to detail the molecular mechanics of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            ligand-gated ion channels (pentameric or tetrameric complexes)
          </strong>
          :
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em><MathTex tex="\text{GABA}_A" /> Receptor Complex (Inhibitory Postsynaptic Channel):</em> Pentameric ligand-gated ion channel surrounding a central chloride pore. General anaesthetics (propofol, etomidate, barbiturates, volatile agents) bind allosteric transmembrane cavity sites (predominantly on <MathTex tex="\beta" /> and <MathTex tex="\alpha" /> subunits). This enhances receptor affinity for GABA, increases channel open probability (frequency by benzodiazepines; duration by barbiturates), and facilitates an inward flux of chloride ions (<MathTex tex="\text{Cl}^-" />) down their electrochemical gradient. The resulting membrane{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                hyperpolarization drives the resting membrane potential away from threshold
              </strong>
              , dampening neuronal firing across the reticular activating system, thalamocortical networks, and cerebral cortex to produce hypnosis.
            </li>
            <li>
              <em>NMDA Receptor Complex (Excitatory Postsynaptic Channel):</em> Tetrameric ligand-gated ion channel permeable to <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Na}^+" />. Ketamine acts as a non-competitive antagonist, binding inside the open channel pore to physically prevent cation influx, producing electrophysiological dissociation between the limbic system and thalamocortical pathways.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Examiner Critique:</strong> Over 90% of candidates focused solely on <MathTex tex="\text{GABA}_A" /> and NMDA. Distinction marks required evaluating other ligand-gated ion channels:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Glycine receptors</strong> (enhanced chloride influx in brainstem and spinal cord mediating immobility);{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Neuronal Nicotinic Acetylcholine Receptors (nAChR)
          </strong>{' '}
          (inhibition of excitatory sodium influx blunting central cholinergic transmission); and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Two-pore domain potassium channels (<MathTex tex="\text{K}_{2\text{P}}" />, TREK/TASK)
          </strong>{' '}
          (activated by volatile agents to induce background potassium leak and baseline hyperpolarization).
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-oct-2025-q3',
    title: '10. October 2025 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 2 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1.5">
        <p>You are investigating the pharmacodynamics of 2 new drugs, Drug A and B.</p>
        <p>a) On one diagram, draw and label the following log dose-response curves for:</p>
        <p className="pl-4">i. Drug A, a pure agonist.</p>
        <p className="pl-4">ii. Drug B, a partial agonist.</p>
        <p className="pl-4">
          iii. Drug A when given with Drug B. <em>(3 marks)</em>
        </p>
        <p>
          b) Explain how Drug B affects the log dose-response curve of Drug A when given together. <em>(2 marks)</em>
        </p>
        <p className="pt-1">
          Another experiment is done to determine the effect of reversal agents after 10 minutes of rocuronium (0.6 mg/kg) administration.
        </p>
        <p>c) Draw and explain the changes to the initial log-dose response curve for rocuronium when given with:</p>
        <p className="pl-4">
          i. Neostigmine 2.5 mg. <em>(2.5 marks)</em>
        </p>
        <p className="pl-4">
          ii. Sugammadex 2 mg/kg. <em>(2.5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>50.0% of candidates passed</strong> this question (mean score: 4.77/10). Candidates performed well on theoretical curves in Part (a), but struggled to apply pharmacodynamic principles to clinical reversal curves in Part (c).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Agonist-Partial Agonist Interactions (Parts a &amp; b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Graph Construction (Part a):</em> Drug A (pure agonist) reaches 100% <MathTex tex="E_{\max}" />. Drug B (partial agonist) plateaus at a lower <MathTex tex="E_{\max}" /> (e.g., 50%). When Drug A is co-administered with a fixed concentration of Drug B, the resulting curve starts at Drug B&apos;s baseline response level at low concentrations of A; as concentration of A increases, the curve shifts to the right because{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Drug B competes for the same orthosteric binding sites, acting as a competitive antagonist
              </strong>
              . At sufficiently high concentrations, Drug A displaces Drug B entirely, achieving 100% <MathTex tex="E_{\max}" />.
            </li>
            <li>
              <em>Mechanism (Part b):</em> Partial agonists possess lower intrinsic efficacy despite high receptor binding affinity. Co-administration with a full agonist reduces the number of receptors freely available to the full agonist, behaving as a reversible competitive antagonist that shifts the curve rightward (increasing <MathTex tex="\text{ED}_{50}" />) while preserving <MathTex tex="E_{\max}" />.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Application to Rocuronium Reversal Pharmacodynamics (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Neostigmine Reversal (Part c.i):</em> Neostigmine inhibits acetylcholinesterase, leading to physiological accumulation of endogenous acetylcholine at the neuromuscular junction. This surge of acetylcholine competitively displaces rocuronium from post-junctional nicotinic receptors. On a log-dose response curve (plotting muscle relaxation on the Y-axis against log rocuronium concentration on the X-axis), neostigmine behaves as an indirect{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                competitive antagonist against rocuronium
              </strong>
              , shifting the curve{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                parallel to the right (increasing <MathTex tex="\text{ED}_{50}" />) while <MathTex tex="E_{\max}" /> remains achievable
              </strong>
              .
            </li>
            <li>
              <em>Sugammadex Reversal (Part c.ii):</em> Sugammadex directly encapsulates, chelates, and inactivates free lipophilic rocuronium in a strict 1:1 molecular complex. This removes rocuronium from circulation and irreversibly reduces the free concentration capable of binding nicotinic receptors, behaving as a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                chemical neutralizer / non-competitive antagonist
              </strong>
              , which{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                depresses maximal efficacy (<MathTex tex="E_{\max}" />) and flattens the curve downward
              </strong>
              .
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Ensure axes are labeled correctly (Log Concentration on X-axis, % Response on Y-axis). Clearly differentiate the competitive rightward parallel shift caused by neostigmine from the non-competitive downward flattening produced by sugammadex.
        </li>
      </ul>
    ),
  },
  {
    id: 'pd-pyq-apr-2026-q2',
    title: '11. April 2026 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) i. Define drug tolerance. Draw and label a log dose-response curve to illustrate this phenomenon.{' '}
          <em>(3 marks)</em>
        </p>
        <p className="pl-4">
          ii. Give two (2) examples of the pharmacodynamic mechanism drug tolerance may develop. <em>(3 marks)</em>
        </p>
        <p>
          b) i. Define tachyphylaxis. Draw and label a log dose-response curve to illustrate this phenomenon.{' '}
          <em>(3 marks)</em>
        </p>
        <p className="pl-4">
          ii. Give one (1) example of the pharmacodynamic mechanism of tachyphylaxis may develop. <em>(1 mark)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>71.8% of candidates passed</strong> this question (mean mark: 5.78/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Drug Tolerance (Part a):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Definition:</em> A progressive, chronic reduction in response to a drug following repeated or prolonged administration, requiring increasingly higher doses to achieve the initial biological effect.
            </li>
            <li>
              <em>Graphical Illustration:</em> A{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                parallel rightward shift of the sigmoidal log dose-response curve
              </strong>
              , explicitly demonstrating an{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                increase in <MathTex tex="\text{ED}_{50}" /> (or <MathTex tex="\text{EC}_{50}" />) reflecting reduced drug potency
              </strong>{' '}
              while maximal efficacy (<MathTex tex="E_{\max}" />) typically remains preserved at higher doses. Examiners noted that very few candidates marked <MathTex tex="\text{ED}_{50}" /> on the X-axis.
            </li>
            <li>
              <em>Mechanisms of Tolerance (a.ii):</em> Candidates were required to detail two cellular pathways:
              <ol className="list-decimal pl-5 mt-1 space-y-1">
                <li>
                  <em>Receptor Desensitization / Uncoupling:</em> Phosphorylation of intracellular receptor loops by G-protein receptor kinases (GRKs), promoting <MathTex tex="\beta" />-arrestin binding which uncouples the receptor from its heterotrimeric G-protein cascade.
                </li>
                <li>
                  <em>Receptor Down-regulation:</em> Chronic <MathTex tex="\beta" />-arrestin binding initiates receptor internalization via clathrin-coated pits, trafficking receptors to lysosomes for enzymatic degradation, decreasing total functional cell-surface receptor density.
                </li>
                <li>
                  <em>Intracellular Post-Receptor Compensatory Adaptation:</em> Chronic <MathTex tex="\mu" />-opioid receptor stimulation uncouples <MathTex tex="G_i" />, followed by compensatory intracellular up-regulation and hypertrophy of the adenylyl cyclase / cAMP / protein kinase A pathway.
                </li>
              </ol>
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Tachyphylaxis (Part b):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Definition:</em> A rapid, acute, concentration-dependent development of tolerance occurring after only a few doses or rapid repeated administration over a short timeframe.
            </li>
            <li>
              <em>Graphical Illustration:</em> Characterized by a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                progressive depression of maximal efficacy (reduced <MathTex tex="E_{\max}" />) and flattening of the curve downward
              </strong>
              , alongside a rightward shift / increased <MathTex tex="\text{ED}_{50}" />. Examiners penalized candidates who drew straight lines instead of sigmoidal curves.
            </li>
            <li>
              <em>Mechanisms of Tachyphylaxis (b.ii):</em> Candidates were required to describe:
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <em>Depletion of Endogenous Neurotransmitter Stores:</em> For indirect-acting sympathomimetics like{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">ephedrine</strong>, repeated dosing depletes the readily releasable pre-synaptic vesicular storage pools of noradrenaline in sympathetic nerve terminals.
                </li>
                <li>
                  <em>Receptor Exhaustion / Sulfhydryl Depletion:</em> For{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">glyceryl trinitrate (GTN)</strong>, intracellular depletion of critical mitochondrial and cytosolic sulfhydryl (<MathTex tex="-\text{SH}" />) groups prevents bioactivation to nitric oxide.
                </li>
              </ul>
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical Takeaways:</strong> Always distinguish tolerance (chronic onset, rightward shift, increased <MathTex tex="\text{ED}_{50}" />, preserved <MathTex tex="E_{\max}" />) from tachyphylaxis (acute onset, downward flattening, reduced <MathTex tex="E_{\max}" />). Never list drug names alone when asked for pharmacodynamic mechanisms; describe the cellular and receptor pathways.
        </li>
      </ul>
    ),
  },
];

export function PharmacodynamicsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = PYQ_ITEMS.map((item) => item.id);
  const allExpanded = allKeys.every((id) => openIds[id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const id of allKeys) {
        next[id] = true;
      }
      setOpenIds(next);
    }
  };

  return (
    <section id="pd-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Pharmacodynamics
          </p>
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
            Past Years Questions
          </h4>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3.5 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse All Reports' : 'Expand All Reports'}
        </button>
      </div>

      <div className="space-y-6">
        {PYQ_ITEMS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden"
            >
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
                  <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                    {item.title}
                  </h5>
                  <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                    Marks allocated: {item.marksAllocated}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1">{item.questionContent}</div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Candidates performance:</strong>{' '}
                    {item.performance}
                  </li>
                </ul>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>
                      {isOpen
                        ? "Hide Examiners' Report Summary & Critical Takeaways"
                        : "Show Examiners' Report Summary & Critical Takeaways"}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
                  <h6 className="font-serif text-base sm:text-lg font-semibold text-[#D59F0F]">
                    Examiners&apos; Report Summary &amp; Critical Takeaways:
                  </h6>
                  <div className="text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    {item.reportContent}
                  </div>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
