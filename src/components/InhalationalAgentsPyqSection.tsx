import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

function MathTex({ tex }: { tex: string }) {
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
    id: 'inh-pyq-apr-2014-q3',
    title: '1. April 2014 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 7 marks, Part b = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the physicochemical properties and side effects of Halothane which makes it non-ideal as an inhalational agent. <em>(7 marks)</em>
        </p>
        <p>
          b) Briefly describe the second gas effect. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>51% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Properties and Clinical Correlation (Part a):
          </strong>{' '}
          Candidates who performed well did not merely recite numbers; they correlated each property to its clinical drawback. For example, quoting a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            blood:gas partition coefficient of 2.4
          </strong>{' '}
          is insufficient without explaining that this high solubility confers a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            slow onset of induction and prolonged emergence/offset
          </strong>
          . Conversely, weak candidates unnecessarily spent time describing the abstract criteria of an &ldquo;ideal&rdquo; agent.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            System-Based Adverse Effect Profiling:
          </strong>{' '}
          High marks required categorizing side effects across organ systems:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cardiovascular:</em> Negative inotropy and direct myocardial depression; blunting of the baroreceptor reflex;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                arrhythmogenicity due to myocardial sensitization to endogenous and exogenous catecholamines
              </strong>
              .
            </li>
            <li>
              <em>Central Nervous System:</em> Significant cerebral vasodilation increasing cerebral blood flow (CBF) and intracranial pressure (ICP).
            </li>
            <li>
              <em>Hepatic:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Halothane hepatitis</strong>, characterized by immune-mediated fulminant hepatic necrosis triggered by oxidative metabolism via CYP2E1 forming trifluoroacetylated (TFA) liver protein neoantigens, as well as reductive metabolism in hypoxic environments.
            </li>
            <li>
              <em>Musculoskeletal:</em> Potent trigger for{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">malignant hyperthermia</strong> in susceptible individuals.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Mechanics of the Second Gas Effect (Part b):
          </strong>{' '}
          Many candidates confused the &ldquo;first gas&rdquo; with the &ldquo;second gas&rdquo;. Full marks required explaining that the second gas effect results directly from:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <strong>Concentration Effect:</strong> Rapid, high-volume alveolar uptake of the first gas (nitrous oxide, <MathTex tex="\text{N}_2\text{O}" />) shrinks residual alveolar volume, thereby concentrating the concurrently administered second gas (volatile agent or oxygen).
            </li>
            <li>
              <strong>Augmented Tracheal Inflow:</strong> The rapid removal of gas volume creates a sub-atmospheric alveolar pressure gradient, drawing in a higher volume of fresh gas mixture into the alveoli.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When defining the second gas effect, clearly state its clinical utility—
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            to accelerate the speed of inhalational induction
          </strong>
          —and accompany the explanation with a properly labeled diagram showing concentrated companion gas.
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2014-q2',
    title: '2. October 2014 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Describe the effects of inhalational agents on the central nervous system. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Extreme discriminator: only 19.7% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Severe Misinterpretation of the Question Stem:
          </strong>{' '}
          Candidates lost nearly all marks by spending pages drawing wash-in and wash-out curves (uptake and distribution pharmacokinetics), which was completely off-track and earned zero marks. The question evaluated{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            central nervous system pharmacodynamics
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comprehensive CNS Pharmacodynamic Architecture Required:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cerebral Metabolic Rate &amp; Flow Coupling:</em> Dose-dependent reduction in cerebral metabolic rate of oxygen consumption (<MathTex tex="\text{CMRO}_2" />). Above 1.0 MAC, direct intrinsic cerebral vasodilation occurs,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                uncoupling cerebral blood flow (CBF) from <MathTex tex="\text{CMRO}_2" />
              </strong>{' '}
              and elevating intracranial pressure (ICP), which blunts or abolishes normal cerebral autoregulation.
            </li>
            <li>
              <em>Cerebral Protection &amp; Conditioning:</em> Postulated neuroprotective mechanisms, including ischemic pre-conditioning and post-conditioning mediated via mitochondrial <MathTex tex="\text{K}_{\text{ATP}}" /> channel activation and reduced excitotoxic glutamate release.
            </li>
            <li>
              <em>Electrophysiology &amp; Epileptogenesis:</em> Dose-dependent progressive EEG slowing transitioning from high-frequency activity to burst suppression and electrical silence at deep planes; specific distinction that{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                enflurane and high-dose sevoflurane (under hypocapnia) can provoke epileptiform spike-and-wave discharges
              </strong>
              .
            </li>
            <li>
              <em>CSF Dynamics &amp; Evoked Potentials:</em> Alterations in cerebrospinal fluid (CSF) production and reabsorption resistance; dose-dependent depression of cortical somatosensory (SSEP) and motor evoked potentials (MEP) with increased latency and reduced amplitude.
            </li>
            <li>
              <em>Brainstem &amp; Autonomic Centered Effects:</em> Depression of central respiratory pacemaker centers in the medulla (blunting hypercapnic and hypoxic drive); reduction in central sympathetic efferent outflow; and stimulation of the chemoreceptor trigger zone predisposing to postoperative nausea and vomiting (PONV).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          Always organize systemic pharmacodynamic questions using functional subheadings: Flow-Metabolism Coupling, Autoregulation, ICP/CSF Dynamics, Electrophysiology/Seizure Threshold, Neuroprotection/Conditioning, and Brainstem Autonomic Centers.
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2015-q5',
    title: '3. April 2015 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the structure activity relationship of desflurane. <em>(4 marks)</em>
        </p>
        <p>
          b) Discuss the adverse effects that may occur with the administration of desflurane. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Poorly answered: only 34% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structure-Activity Relationship (SAR) Specifics (Part a):
          </strong>{' '}
          Candidates struggled with SAR principles. Candidates were expected to contrast desflurane&apos;s chemical structure with that of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">isoflurane</strong>:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Fluorination Substitution:</em> Desflurane is halogenated exclusively with fluorine; it is synthesized by{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                substituting a single chlorine atom on the alpha-ethyl carbon of isoflurane with a fluorine atom
              </strong>
              .
            </li>
            <li>
              <em>Saturated Vapour Pressure (SVP):</em> Total fluorination dramatically increases volatility and saturated vapour pressure (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                664 mmHg / 88.5 kPa at 20&deg;C
              </strong>
              , boiling point 22.8&deg;C), necessitating a specialized heated, pressurized vaporizer (Tec 6) to deliver controlled concentrations.
            </li>
            <li>
              <em>Blood:Gas Solubility:</em> Total fluorination reduces intermolecular attraction in aqueous solutions, conferring an extremely low{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                blood:gas partition coefficient of 0.42
              </strong>{' '}
              (hastening wash-in, wash-out, and rapid emergence).
            </li>
            <li>
              <em>Metabolic Stability vs. Potency:</em> The high strength of the carbon-fluorine bond confers extreme resistance to biodegradation (only{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.02% metabolized</strong> in vivo), but lowers lipid solubility, resulting in a higher MAC and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                lower potency (MAC ~6.0–6.6%)
              </strong>{' '}
              compared to isoflurane (MAC 1.15%).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systematic Adverse Effect Profile (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cardiovascular:</em> Dose-dependent reduction in systemic vascular resistance (SVR) and mean arterial pressure (MAP).{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Sudden rapid increases in inspired desflurane concentration provoke transient neurogenic sympathetic hyperactivity
              </strong>
              , triggering marked tachycardia, hypertension, and activation of the renin-angiotensin-aldosterone axis via irritation of tracheobronchial sensory receptors.
            </li>
            <li>
              <em>Respiratory:</em> Marked pungency and airway irritability; can induce coughing, breath-holding, salivation, and laryngospasm, making it{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                unsuitable for gas induction
              </strong>
              ; increases airway resistance in smokers and asthmatics.
            </li>
            <li>
              <em>Carbon Monoxide (CO) Production:</em> Reacts with desiccated strong-base carbon dioxide absorbents (particularly dry barium hydroxide lime or soda lime) to generate{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                toxic levels of carbon monoxide
              </strong>
              , predisposing to carboxyhaemoglobinemia.
            </li>
            <li>
              <em>Other Toxicities:</em> Uterine smooth muscle relaxation predisposing to postpartum hemorrhage; triggering agent for{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">malignant hyperthermia</strong>; and potent environmental{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                greenhouse warming potential
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2015-q4',
    title: '4. October 2015 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 6 marks, Part c = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define Minimum Alveolar Concentration (MAC). <em>(1 mark)</em>
        </p>
        <p>
          b) Outline the factors that influence it. <em>(6 marks)</em>
        </p>
        <p>
          c) Briefly explain MAC-BAR and MAC awake and the application of these terms. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>66% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Rigorous Definition Criteria (Part a):
          </strong>{' '}
          Candidates lost the opening mark by omitting mandatory standardized conditions. The precise definition requires:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the minimum alveolar concentration of a volatile agent in 100% oxygen at steady state, at 1 atmosphere of pressure, that prevents purposeful movement in 50% of patients exposed to a standard noxious surgical stimulus (skin incision)
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Conflating MAC with Wash-In Kinetics (Part b):
          </strong>{' '}
          A recurring, fundamental error was candidates describing factors that influence the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            rate of rise of alveolar concentration (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" />)
          </strong>{' '}
          instead of factors altering MAC itself (potency/pharmacodynamics).
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Factors Increasing MAC:</em> Hyperthermia; hypernatremia; young age (infants peak at ~6 months); chronic alcohol abuse; central nervous system stimulant drugs (amphetamine, ephedrine, cocaine); acute sympathetic stimulation.
            </li>
            <li>
              <em>Factors Decreasing MAC:</em> Increasing age (declines ~6% per decade above 40 years); hypothermia; hyponatremia; pregnancy and postpartum state; acute alcohol ingestion; co-administered depressant drugs (opioids, benzodiazepines, alpha-2 agonists, local anaesthetics, ketamine); severe hypoxemia (<MathTex tex="\text{PaO}_2 < 30\text{ mmHg}" />); severe hypotension (<MathTex tex="\text{MAP} < 40\text{–}50\text{ mmHg}" />); severe anemia; and metabolic acidosis.
            </li>
            <li>
              <em>Factors Having No Effect on MAC:</em> Duration of anaesthesia, gender, species, thyroid status (unless altered temperature/CO), and hyper- or hypocarbia (within physiological ranges).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            MAC Subtypes and Clinical Applications (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>MAC-Awake:</em> The alveolar concentration at which 50% of patients will open their eyes or respond appropriately to verbal command on emergence; typically represents{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.3 to 0.5 MAC</strong>. Application: used to predict recovery of consciousness, assess extubation readiness, and avoid intraoperative awareness during maintenance.
            </li>
            <li>
              <em>MAC-BAR (Block Autonomic Reflexes):</em> The alveolar concentration that blocks autonomic cardiovascular responses (tachycardia, hypertension, pupillary dilation) to noxious surgical stimulation in 50% of patients; typically represents{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">1.5 to 2.0 MAC</strong>. Application: guides the titration of volatile depth or the required co-administration of opioid analgesics to blunt neurovegetative stress surges.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2017-q4',
    title: '5. April 2017 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Compare and contrast the wash-out curves and recovery from anaesthesia between sevoflurane and isoflurane. <em>(6 marks)</em>
        </p>
        <p>
          b) Explain the mechanism of diffusion hypoxia when nitrous oxide is used and how to overcome it. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Overall pass rate for Question 4 was acceptable; however, many candidates confused induction kinetics with recovery kinetics.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Wash-Out Kinetics and Graphical Plotting (Part a):
          </strong>{' '}
          Candidates lost marks by drawing wash-in curves or discussing factors affecting uptake rather than elimination. Full marks required illustrating an{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            alveolar partial pressure decay curve (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{A}0}" /> vs. time)
          </strong>{' '}
          showing three distinct exponential phases:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Rapid Initial Drop:</em> Dependent on alveolar ventilation and clearing of the functional residual capacity.
            </li>
            <li>
              <em>Intermediate Phase (&ldquo;Knee&rdquo;):</em> Transfer from highly perfused vessel-rich tissues back into venous blood.
            </li>
            <li>
              <em>Terminal Slow Elimination (&ldquo;Tail&rdquo;):</em> Return from vessel-poor and fat compartments.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Determinants of Recovery:
          </strong>{' '}
          Isoflurane has higher blood:gas (1.4 vs. 0.65) and oil:gas (98 vs. 47) partition coefficients compared to sevoflurane. Greater uptake into muscle and fat compartments during maintenance creates a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            tissue reservoir that leaches back into the circulation
          </strong>
          , significantly prolonging the terminal wash-out phase and delaying emergence after prolonged surgeries. In contrast, sevoflurane&apos;s lower tissue and blood solubility ensures an emergence trajectory largely independent of surgical duration.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Diffusion Hypoxia / Fink Effect (Part b):
          </strong>{' '}
          At the cessation of anaesthesia, highly insoluble nitrous oxide diffuses rapidly down its partial pressure gradient from pulmonary capillary blood into the alveoli in{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            massive volumes (~1–2 L/min initially)
          </strong>
          . This massive outward flux exerts two distinct consequences:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Dilution of Alveolar Gases:</em> It dilutes intra-alveolar oxygen, dropping the alveolar partial pressure of oxygen (<MathTex tex="\text{P}_{\text{A}}\text{O}_2" />) and precipitating acute arterial hypoxemia.
            </li>
            <li>
              <em>Hypocapnic Hypoventilation:</em> It simultaneously dilutes alveolar carbon dioxide (<MathTex tex="\text{P}_{\text{A}}\text{CO}_2" />), which lowers arterial <MathTex tex="\text{PaCO}_2" /> and blunts central chemoreceptor respiratory drive.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Management:</strong>{' '}
          Routine administration of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            100% inspired oxygen for at least 5 to 10 minutes
          </strong>{' '}
          upon discontinuation of nitrous oxide.
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2017-q3',
    title: '6. October 2017 — Question 3',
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
          b) Using the log dose-response curve, illustrate and describe the effective dose of an inhaled anaesthetic agent. <em>(5 marks)</em>
        </p>
        <p>
          c) List the factors that decrease the effective dose of an anaesthetic agent. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Only 43.75% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Effective Dose Definition Deficit (Part a):
          </strong>{' '}
          Only one candidate defined effective dose accurately. The{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Effective Dose 50 (<MathTex tex="\text{ED}_{50}" />)
          </strong>{' '}
          is the dose or concentration of a drug that produces a specified quantal therapeutic effect in 50% of the population tested.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graphical Representation of MAC as <MathTex tex="\text{ED}_{50}" /> (Part b):
          </strong>{' '}
          48.75% of candidates recognized that for inhalational agents,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\text{ED}_{50}" /> is synonymous with Minimum Alveolar Concentration (MAC)
          </strong>
          . However, graph construction was heavily penalized:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>X-axis Inaccuracies:</em> The X-axis must represent the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                log alveolar concentration of the volatile agent (expressed as volume percentage, % atm)
              </strong>
              . Only 6.25% of candidates provided the correct unit, and 47.5% failed to denote <MathTex tex="\text{ED}_{50}" /> or MAC on the X-axis.
            </li>
            <li>
              <em>Y-axis Inaccuracies:</em> The Y-axis represents the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                percentage of the population exhibiting immobility (non-movement) in response to a standard skin incision
              </strong>
              ; only 10% labelled this correctly. Only 5 candidates noted that this response is observed at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">1 atmosphere of pressure</strong>.
            </li>
            <li>
              <em>Sigmoidal Curve:</em> Candidates were required to plot a steep quantal sigmoidal curve, noting that <MathTex tex="\text{ED}_{95}" /> (~1.2–1.3 MAC) reflects the surgical anaesthetic threshold for 95% of patients.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Factors Decreasing the Effective Dose (Part c):
          </strong>{' '}
          Candidates who understood that <MathTex tex="\text{ED}_{50} = \text{MAC}" /> correctly identified that factors decreasing the effective dose are identical to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            factors that decrease MAC
          </strong>{' '}
          (e.g., advanced age, hypothermia, co-administered opioids/sedatives, severe anemia, acute alcohol ingestion, and pregnancy).
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2018-q2',
    title: '7. October 2018 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly discuss the pharmacokinetic properties which determine the onset of inhalational agents. <em>(5 marks)</em>
        </p>
        <p>
          b) Write short notes on renal effects of inhalational agents. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 54%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Determinants of Onset (Part a):
          </strong>{' '}
          Candidates were expected to detail factors governing the rate of rise of alveolar to inspired concentration ratio (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" />):
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Inspiratory Gas Delivery:</em> Inspired concentration (<MathTex tex="\text{F}_{\text{I}}" />), fresh gas flow rate, breathing circuit volume, and time constants.
            </li>
            <li>
              <em>Alveolar Ventilation:</em> Increased alveolar ventilation accelerates <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" /> rise. Examiners highlighted that{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                changes in alveolar ventilation have a pronounced accelerating effect on soluble agents (isoflurane, halothane)
              </strong>{' '}
              by rapidly overcoming pulmonary uptake, whereas insoluble agents (desflurane) are minimally affected because their <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" /> rises rapidly regardless.
            </li>
            <li>
              <em>Blood:Gas Solubility:</em> Low blood:gas partition coefficients prevent blood from acting as a massive capacity sink, permitting rapid saturation and swift rise in alveolar and arterial partial pressures.
            </li>
            <li>
              <em>Cardiac Output Divergence:</em> An{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                increase in cardiac output increases pulmonary capillary blood flow, augmenting drug uptake and slowing the rate of rise of <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" />
              </strong>
              , thereby delaying induction. This uptake-retardant effect of high cardiac output is marked in soluble agents, but negligible in poorly soluble agents.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Renal Hemodynamics vs. Nephrotoxicity (Part b):
          </strong>{' '}
          Many candidates failed by discussing only nephrotoxic metabolites. Full marks required covering:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Hemodynamic Alterations:</em> Dose-dependent reductions in mean arterial pressure reduce renal perfusion pressure; increase in renal vascular resistance; and proportional{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                decreases in renal blood flow (RBF), glomerular filtration rate (GFR), and urine output
              </strong>{' '}
              mediated by central sympathetic activation and renin-angiotensin-aldosterone stimulation.
            </li>
            <li>
              <em>Fluoride-Induced Nephrotoxicity:</em> Inorganic fluoride ion (<MathTex tex="\text{F}^-" />) release from hepatic oxidative defluorination. Methoxyflurane causes high-output vasopressin-resistant renal failure at <MathTex tex="\text{F}^- > 50\text{ }\mu\text{mol/L}" />. Sevoflurane defluorination produces peak fluoride levels occasionally exceeding <MathTex tex="50\text{ }\mu\text{mol/L}" />, but does not cause overt clinical nephropathy due to rapid pulmonary clearance and lack of intrarenal metabolism.
            </li>
            <li>
              <em>Compound A Degradation:</em> Degraded by strong-base carbon dioxide absorbents into fluoromethyl-2,2-difluoro-1-(trifluoromethyl)vinyl ether (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Compound A</strong>), which causes dose-dependent proximal tubular necrosis in rat models, necessitating minimum fresh gas flows of 1–2 L/min during sevoflurane delivery.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2019-q2',
    title: '8. April 2019 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Describe how the physico-chemical properties of volatile anaesthetic agents affect their use in anaesthesia. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Pass rate was low at 40.3%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Superficial Lists Penalized:
          </strong>{' '}
          Candidates memorized numbers without explaining their clinical and practical relevance. Nitrous oxide and xenon are anaesthetic gases, not volatile agents; dedicating space to them earned no credit.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Expected Physicochemical Correlates:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Blood:Gas Partition Coefficient:</em> Quantifies relative solubility; governs speed of alveolar partial pressure equilibrium (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" />) and dictates{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                speed of onset and emergence
              </strong>
              .
            </li>
            <li>
              <em>Oil:Gas Partition Coefficient &amp; MAC:</em> Governed by the Meyer-Overton correlation (lipid solubility correlates with hypnotic potency); dictates the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Minimum Alveolar Concentration (MAC)
              </strong>{' '}
              and clinical vaporizer dial settings.
            </li>
            <li>
              <em>Saturated Vapour Pressure (SVP) &amp; Boiling Point:</em> Dictates the volatility and design of delivery systems; volatile liquids with high SVP (isoflurane 238 mmHg, sevoflurane 157 mmHg at 20&deg;C) require agent-specific, temperature-compensated variable-bypass vaporizers. Desflurane&apos;s near-ambient boiling point (22.8&deg;C) and high SVP (664 mmHg) necessitate an electrically heated, pressurized injection vaporizer (Tec 6).
            </li>
            <li>
              <em>Halogenation &amp; Chemical Stability:</em> Incorporating fluorine atoms enhances molecular stability, renders compounds non-flammable, and eliminates hepatic metabolism to toxic free-radical intermediates, while chlorine and bromine increase potency.
            </li>
            <li>
              <em>Airway Irritability / Pungency:</em> Physical property of the vapor; sevoflurane is sweet-smelling and non-pungent (ideal for gas induction), whereas desflurane and isoflurane are pungent and irritate airway mucosa, inducing salivation, coughing, and laryngospasm.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2019-q3',
    title: '9. October 2019 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 4 marks, Part c = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define the term &ldquo;partition coefficient&rdquo; of inhalational anaesthetic agents. <em>(2 marks)</em>
        </p>
        <p>
          b) Account for the clinical effects of blood:gas partition coefficient on the onset and offset of anaesthesia and the underlying mechanism. <em>(4 marks)</em>
        </p>
        <p>
          c) Describe the preferred pharmacodynamic profile of sevoflurane. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>63.9%</strong>; however, less than half showed depth of understanding.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Rigorous Definition of Partition Coefficient (Part a):
          </strong>{' '}
          Only 30% of candidates provided a complete definition. The partition coefficient is defined as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the distribution ratio of an inhalational anaesthetic between two immiscible phases at equilibrium at a specified temperature, where the partial pressures in both phases are equal
          </strong>
          . It reflects relative solubility and the storage capacity of each phase.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The &ldquo;Blood as a Reservoir&rdquo; Concept (Part b):
          </strong>{' '}
          While most candidates noted that low blood:gas solubility accelerates <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" /> rise, less than 30% explained the mechanism:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            blood acts as a pharmacologically inactive reservoir
          </strong>
          . Highly soluble agents dissolve into this blood reservoir in large quantities before exerting a significant partial pressure, delaying alveolar-to-arterial partial pressure equilibrium and slowing clinical onset and offset.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Preferred Pharmacodynamic Profile of Sevoflurane (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Airway / Respiratory:</em> Pleasant odor, non-pungent; low incidence of airway irritation; potent dose-dependent bronchodilation, making it the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                agent of choice for gas induction in pediatrics and patients with reactive airway disease
              </strong>
              .
            </li>
            <li>
              <em>Cardiovascular:</em> Maintains heart rate; causes minimal myocardial depression; non-arrhythmogenic; preserves ischemic preconditioning without inducing coronary steal.
            </li>
            <li>
              <em>Cerebral:</em> Preserves cerebral flow-metabolism coupling up to 1.0 MAC; reduces <MathTex tex="\text{CMRO}_2" />; provides smooth hypnosis without significant emergence excitation in adults.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2020-q2',
    title: '10. October 2020 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Discuss the pharmacological properties of sevoflurane that make it a suitable volatile anaesthetic agent compared to other agents. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Overall pass rate was low; candidates lacked depth in metabolism and cardiovascular comparisons.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical &amp; Engineering Considerations:
          </strong>{' '}
          Non-flammable, non-corrosive, stable liquid delivered via standard unheated variable-bypass vaporizers (unlike desflurane, which requires an electrically heated Tec 6 vaporizer); minimal production of carbon monoxide over dry absorbents.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Superiority:
          </strong>{' '}
          Blood:gas partition coefficient of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.65–0.69</strong> provides rapid wash-in and wash-out; low blood solubility hastens the second gas effect when combined with nitrous oxide.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Hepatic Safety:
          </strong>{' '}
          Sevoflurane undergoes oxidative metabolism (approx. 3–5%) by CYP2E1 to hexafluoroisopropanol (HFIP) and inorganic fluoride ions.{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Crucially, sevoflurane does not undergo biotransformation to an acyl halide intermediate and cannot form trifluoroacetylated (TFA) liver protein adducts
          </strong>
          , completely eliminating the risk of immune-mediated halothane-like hepatitis. Rapid pulmonary elimination ensures short renal tubular exposure to circulating fluoride ions.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular Stability:
          </strong>{' '}
          Produces mild dose-dependent systemic vasodilation with minimal direct negative inotropic depression,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            maintaining stroke volume, heart rate, and cardiac output far better than isoflurane or halothane
          </strong>
          ; does not cause coronary steal; and confers myocardial protection via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ischemic pre-conditioning</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2022-q3',
    title: '11. April 2022 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 7 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly explain the second gas effect of volatile agents with an example. <em>(3 marks)</em>
        </p>
        <p>
          b) Discuss the effects of sevoflurane on the central nervous system. <em>(7 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 46%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Second Gas Effect Precision (Part a):
          </strong>{' '}
          Candidates struggled to define the concept accurately. Full marks required stating that the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            high-volume uptake of a primary gas (nitrous oxide, <MathTex tex="\text{N}_2\text{O}" />) accelerates the rate of increase of alveolar partial pressure (<MathTex tex="\text{P}_{\text{A}}" />) of a concurrently administered companion gas (volatile agent or oxygen)
          </strong>
          . Mechanics required detailing:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Concentrating Effect:</em> Rapid transfer of large <MathTex tex="\text{N}_2\text{O}" /> volumes into blood shrinks total alveolar gas volume, concentrating the second gas in the remaining space.
            </li>
            <li>
              <em>Augmented Tracheal Inflow:</em> The resulting sub-atmospheric alveolar pressure gradient draws in additional fresh gas mixture from the circuit.
            </li>
          </ol>
          <p className="mt-1.5 italic">
            A common candidate misconception was stating that the net effect is to reduce MAC; the correct answer is that it{' '}
            <strong className="text-[#231F20] dark:text-[#E6E2DA] not-italic">
              accelerates the speed of inhalational induction
            </strong>
            . None of the candidates drew a correct second gas effect curve.
          </p>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Sevoflurane Central Nervous System Pharmacodynamics (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cerebral Dynamics:</em> Dose-dependent reduction in <MathTex tex="\text{CMRO}_2" />; at concentrations below 1.0 MAC, cerebral blood flow (CBF) and intracranial pressure (ICP) remain low. At &gt;1.0 MAC, direct intrinsic cerebral vasodilation uncouples flow from metabolism, causing modest increases in CBF and ICP.
            </li>
            <li>
              <em>EEG &amp; Seizure Activity:</em> Produces dose-dependent EEG slowing culminating in isoelectric burst suppression. At high concentrations (<MathTex tex="> 1.5\text{ MAC}" />) during deep anaesthesia, particularly under concurrent hyperventilation/hypocapnia,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                sevoflurane can induce epileptiform spike-and-wave activity
              </strong>
              , though it does not cause clinical seizures in normal patients.
            </li>
            <li>
              <em>Evoked Potentials:</em> Dose-dependent depression of cortical somatosensory (SSEP) and motor evoked potentials (MEP), with minimal effect on brainstem auditory evoked potentials.
            </li>
            <li>
              <em>Emergence Agitation &amp; Delirium:</em> High incidence of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                emergence delirium/agitation in pediatric patients
              </strong>
              , attributed to rapid awakening in an unfamiliar environment without residual analgesia.
            </li>
            <li>
              <em>Brainstem Depression:</em> Dose-dependent depression of the medullary respiratory centers, blunting the ventilatory response to hypercapnia and hypoxemia.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2022-q2',
    title: '12. October 2022 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define Minimum Alveolar Concentration (MAC) of an anaesthetic agent? <em>(2 marks)</em>
        </p>
        <p>
          b) Briefly describe the application of MAC in anaesthetic practice. <em>(8 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was below expectations; candidates gave incomplete definitions and struggled to outline clinical applications systematically.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Standardized Conditions in MAC Definition (Part a):
          </strong>{' '}
          Candidates must include:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            minimum alveolar concentration of a volatile agent at steady state, in 100% oxygen at 1 atmosphere of pressure, that prevents purposeful movement in 50% of subjects exposed to a standard noxious surgical stimulus (skin incision)
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systematic Clinical Applications of MAC (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Standard of Potency Comparison:</em> Serves as the universal yardstick to compare the relative clinical potencies of different inhalational agents (e.g., methoxyflurane 0.16% &gt; halothane 0.75% &gt; isoflurane 1.15% &gt; sevoflurane 1.8–2.0% &gt; desflurane 6.0–6.6% &gt; nitrous oxide 104%).
            </li>
            <li>
              <em>Vaporizer Dial Titration:</em> Guides clinical vaporizer delivery settings, where{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                1.2 to 1.3 MAC corresponds to <MathTex tex="\text{ED}_{95}" />
              </strong>{' '}
              (suppressing movement in 95% of patients).
            </li>
            <li>
              <em>Additivity Principle:</em> The MAC values of concurrently administered inhalational agents are strictly additive (e.g., 0.5 MAC of nitrous oxide + 0.5 MAC of sevoflurane = 1.0 MAC of total anaesthetic depth).
            </li>
            <li>
              <em>Targeting Clinical Endpoints via Subtypes:</em>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>
                  <em>0.3–0.5 MAC:</em> Corresponds to{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">MAC-Awake</strong>, predicting recovery of consciousness and safe airway extubation.
                </li>
                <li>
                  <em>1.5–2.0 MAC:</em> Corresponds to{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">MAC-BAR</strong>, blocking autonomic cardiovascular stress reflexes during intense stimulation.
                </li>
              </ul>
            </li>
            <li>
              <em>Dosing Adjustments Across Demographics:</em> Accounting for physiological shifts that alter MAC: age-related decrease in elderly patients; reduction during hypothermia; reduction by concurrent adjuvant analgesics/hypnotics (opioids, midazolam, dexmedetomidine, ketamine).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2023-q3',
    title: '13. April 2023 — Question 3',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss the factors that affect the time taken for an inhaled anaesthetic agent to achieve steady state. <em>(7 marks)</em>
        </p>
        <p>
          b) Discuss the effects of inhaled anaesthetics on skeletal muscles. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Candidates struggled with uptake concepts, ventilation/perfusion mismatch, and the second gas effect.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Steady State (Part a):
          </strong>{' '}
          Achieving steady state requires equilibrium between delivered, inspired (<MathTex tex="\text{F}_{\text{I}}" />), alveolar (<MathTex tex="\text{F}_{\text{A}}" />), arterial, and tissue partial pressures. Factors must be categorized into:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Delivery Factors &amp; Time Constants (<MathTex tex="\tau" />):</em> Governed by fresh gas flow, breathing circuit volume, dead space, and functional residual capacity (FRC). Time constant <MathTex tex="\tau = \text{Volume} / \text{Flow}" />; reaching 95% equilibrium requires{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                three time constants (<MathTex tex="3\tau" />)
              </strong>
              .
            </li>
            <li>
              <em>Inspired Concentration &amp; Concentration Effect:</em> A higher inspired concentration creates a steep concentration gradient between inspired gas and blood, accelerating alveolar saturation.
            </li>
            <li>
              <em>Alveolar Ventilation:</em> Hyperventilation accelerates <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" /> rise, predominantly for soluble agents.
            </li>
            <li>
              <em>Blood:Gas Solubility:</em> Insoluble agents dissolve minimally in blood, saturating the blood reservoir quickly and driving a rapid rise in alveolar partial pressure toward equilibrium.
            </li>
            <li>
              <em>Cardiac Output:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Increased cardiac output increases pulmonary blood flow and drug uptake from alveoli, slowing the rate of rise of <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" /> and delaying steady state
              </strong>
              .
            </li>
            <li>
              <em>Ventilation-Perfusion (V/Q) Mismatch:</em> Shunt and dead space increase the alveolar-arterial partial pressure difference, retarding arterial equilibration.
            </li>
            <li>
              <em>Second Gas Effect:</em> Co-administration of high-volume nitrous oxide concentrates the volatile agent via shrinkage of alveolar volume and augmented tracheal inflow.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Skeletal Muscle Pharmacodynamics (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Direct Myorelaxation:</em> Volatile agents produce a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                dose-dependent relaxation of skeletal muscle
              </strong>{' '}
              via central depression of spinal motor neurons, inhibition of post-junctional nicotinic acetylcholine receptors, and increased membrane fluidity.
            </li>
            <li>
              <em>Potentiation of Neuromuscular Blockers:</em> Volatiles significantly potentiate the magnitude and duration of non-depolarising neuromuscular blocking agents (NDMRs).
            </li>
            <li>
              <em>Malignant Hyperthermia Trigger:</em> In genetically susceptible individuals possessing mutations in the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                ryanodine receptor 1 (RYR1)
              </strong>{' '}
              or dihydropyridine receptor, volatile agents induce uncontrolled intracellular calcium release from the sarcoplasmic reticulum, triggering sustained hypermetabolic rigidity, hypercapnia, hyperthermia, rhabdomyolysis, and metabolic acidosis.
            </li>
            <li>
              <em>Nitrous Oxide Distinction:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Nitrous oxide lacks intrinsic muscle relaxant properties
              </strong>{' '}
              and does not potentiate NDMRs.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-oct-2023-q2',
    title: '14. October 2023 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 4 marks, Part c = 3 marks, Part d = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define the term partition coefficient of inhaled anaesthetic agent. <em>(1 mark)</em>
        </p>
        <p>
          b) Explain the relationship between blood:gas partition coefficient and the clinical effect of anaesthesia. <em>(4 marks)</em>
        </p>
        <p>
          c) Explain how these factors alter the blood gas partition coefficient: i. Anaemia; ii. Fatty meal; iii. Age. <em>(3 marks)</em>
        </p>
        <p>
          d) Describe the preferred pharmacodynamic profile of sevoflurane compared to other inhalation agents in the cardiovascular system. <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 74.3%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Partition Coefficient &amp; Blood Reservoir Mechanics (Parts a &amp; b):
          </strong>{' '}
          Partition coefficient reflects relative solubility across phases at equilibrium. Inhalational agents dissolve in blood without exerting partial pressure; hence,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            blood acts as an inactive storage reservoir
          </strong>
          . A low blood:gas partition coefficient means a smaller capacity sink, allowing alveolar and arterial partial pressures to equilibrate rapidly, producing faster induction and emergence.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physiological Determinants of Blood:Gas Partition Coefficient (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Anaemia:</em> Red blood cells and plasma proteins dissolve volatile agents; severe reduction in hemoglobin and hematocrit{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                reduces the blood reservoir capacity, lowering the effective blood:gas partition coefficient
              </strong>{' '}
              and hastening induction and emergence.
            </li>
            <li>
              <em>Fatty Meal:</em> Ingestion of a fatty meal causes postprandial lipemia, elevating circulating chylomicrons and triglycerides in plasma. Because volatile agents are lipophilic, this{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                increases their solubility in blood, raising the blood:gas partition coefficient
              </strong>{' '}
              and slowing the rate of induction.
            </li>
            <li>
              <em>Age:</em> Age has no significant effect on the blood:gas partition coefficient of newer fluorinated agents (sevoflurane and desflurane). However, in older agents (halothane, isoflurane), elderly patients exhibit reduced blood solubility due to altered plasma lipid and protein fractions.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular Advantages of Sevoflurane (Part d):
          </strong>{' '}
          Minimal direct myocardial depression; stable cardiac output; lack of reflex tachycardia; non-arrhythmogenic; preserves coronary perfusion without causing coronary steal; and provides cardioprotection via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ischemic pre-conditioning</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2025-q2',
    title: '15. April 2025 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly explain how nitrous oxide accelerates the rate of increase in alveolar partial pressure of concurrently administered sevoflurane. <em>(4 marks)</em>
        </p>
        <p>
          b) Compare and contrast cardiovascular effects of desflurane and sevoflurane. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 42%</strong> (mean score: 4 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Quantitative Mechanics of the Second Gas Effect (Part a):
          </strong>{' '}
          Nitrous oxide has a low blood:gas partition coefficient (0.47), driving{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            rapid and high-volume alveolar uptake into pulmonary capillary blood
          </strong>
          . This high-volume uptake exerts two additive physical effects:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Sub-atmospheric Pressure Gradient &amp; Tracheal Inflow:</em> Generates a pressure gradient that increases fresh gas inflow from the breathing circuit into the alveoli, delivering more sevoflurane molecules per unit time.
            </li>
            <li>
              <em>Concentrating Effect:</em> The removal of large volumes of nitrous oxide reduces total alveolar gas volume, concentrating the remaining sevoflurane within a smaller lung space.
            </li>
          </ol>
          <p className="mt-1.5 italic">
            The combined result is a rapid rise in alveolar partial pressure of sevoflurane, speeding induction.
          </p>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Detailed Cardiovascular Comparison Matrix (Part b):
          </strong>{' '}
          Both agents produce dose-dependent myocardial depression and systemic vasodilation, but differ significantly in hemodynamic stability:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Blood Pressure &amp; SVR:</em> Desflurane causes a greater reduction in systemic vascular resistance and mean arterial pressure than sevoflurane.
            </li>
            <li>
              <em>Heart Rate Dynamics:</em> At concentrations exceeding 1.0–1.5 MAC,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                rapid increases in desflurane concentration provoke sympathetic hyperactivation, causing marked tachycardia and hypertension
              </strong>
              . In contrast, sevoflurane maintains a stable heart rate across routine clinical ranges.
            </li>
            <li>
              <em>Pulmonary Vascular Resistance:</em> Desflurane elevates right atrial pressure and slightly reduces pulmonary vascular resistance (PVR), while sevoflurane preserves baseline PVR and right atrial pressure.
            </li>
            <li>
              <em>Coronary Circulation &amp; HPV:</em> Both agents cause mild coronary vasodilation without significant coronary steal, do not sensitize the myocardium to catecholamines, and blunt hypoxic pulmonary vasoconstriction (HPV).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'inh-pyq-apr-2026-q3',
    title: '16. April 2026 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 5 marks, Part c = 1 mark)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Using a graph, describe the alveolar elimination (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{A}0}" />) of desflurane at the conclusion of general anaesthesia compared to other volatile agents. <em>(4 marks)</em>
        </p>
        <p>
          b) Discuss the factors that determine the rate of elimination of desflurane. <em>(5 marks)</em>
        </p>
        <p>
          c) Outline two (2) specific physicochemical or environmental properties of desflurane that contribute to its potent greenhouse effect. <em>(1 mark)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 50.6%</strong> (mean score: 4.70 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Alveolar Wash-Out Graph Construction (Part a):
          </strong>{' '}
          The graph plots the ratio of alveolar concentration to initial alveolar concentration at time zero (<MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{A}0}" />) on the Y-axis against time on the X-axis. To achieve full marks:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              The curve must begin at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                1.0 on the Y-axis at time 0
              </strong>
              .
            </li>
            <li>
              It must display exponential decay with three distinct phases:{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">steep initial drop</strong>{' '}
              (alveolar ventilation clearing FRC),{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">the &ldquo;knee&rdquo;</strong>{' '}
              (vessel-rich tissue clearance), and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">the &ldquo;tail&rdquo;</strong>{' '}
              (muscle and fat wash-out).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Desflurane must be placed as the lowest curve
              </strong>
              , showing the fastest decline toward zero compared to sevoflurane, isoflurane, and halothane, due to its low blood (0.42) and tissue solubility.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Desflurane Elimination (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Alveolar Ventilation &amp; Circuit Washout:</em> High fresh gas flows and high alveolar ventilation prevent rebreathing and accelerate clearance.
            </li>
            <li>
              <em>Blood and Tissue Solubility:</em> Low blood:gas (0.42) and fat:blood partition coefficients mean tissue depot accumulation is minimal.
            </li>
            <li>
              <em>Independence from Duration:</em> High-scoring answers linked clearance to context-sensitive half-time, emphasizing that{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                recovery from desflurane is largely independent of surgical duration
              </strong>
              .
            </li>
            <li>
              <em>Absence of the Concentration Effect:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                The concentration effect does NOT operate during elimination
              </strong>
              , because the inspired concentration cannot be reduced below zero.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Environmental Impact &amp; Greenhouse Warming (Part c):
          </strong>
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <strong>High Atmospheric Lifetime:</strong> Desflurane resists atmospheric photo-oxidation and degradation, exhibiting a prolonged atmospheric lifespan of approximately{' '}
              <strong>14 years</strong>.
            </li>
            <li>
              <strong>High Global Warming Potential (GWP):</strong> Possesses intense infrared absorption bands in the atmospheric window, conferring a 100-year GWP of approximately{' '}
              <strong>2,500 to 3,700 times that of carbon dioxide (<MathTex tex="\text{CO}_2" />)</strong>, far exceeding sevoflurane and isoflurane.
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'inh-pyq-cross-topic';

export function InhalationalAgentsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [...PYQ_ITEMS.map((item) => item.id), CROSS_TOPIC_ID];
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

  const isCrossTopicOpen = Boolean(openIds[CROSS_TOPIC_ID]);

  return (
    <section id="inh-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Inhalational Agents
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

        {/* High-Yield Cross-Topic Examination Touchpoints */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                High-Yield Cross-Topic Examination Touchpoints on Inhalation Agents
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2013 · Apr 2015 · Oct 2015 · Apr 2018 · Apr 2022 · Oct 2025
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Beyond standalone inhalational pharmacology essays, volatile agents and nitrous oxide are routinely examined within bronchodilator, obstetric, crisis-management, special-population pharmacokinetics, malignant hyperthermia, and neuromuscular interaction questions:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem(CROSS_TOPIC_ID)}
                aria-expanded={isCrossTopicOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isCrossTopicOpen
                    ? 'Hide Cross-Topic Examiner Takeaways'
                    : 'Show Cross-Topic Examiner Takeaways'}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isCrossTopicOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {isCrossTopicOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
              <ul className="list-disc pl-5 space-y-2.5 text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2013 – Question 6:
                  </strong>{' '}
                  In discussing drugs that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    reduce bronchomotor tone
                  </strong>
                  , examiners placed volatile inhalational agents (particularly{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    sevoflurane and isoflurane
                  </strong>
                  ) on the expected list alongside <MathTex tex="\beta_2" />-agonists, citing direct relaxation of bronchial smooth muscle and inhibition of airway neural reflexes.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2015 – Question 1 (Part c):
                  </strong>{' '}
                  In assessing{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    aspiration prophylaxis and tocolytics
                  </strong>
                  , volatile agents were highlighted as potent tocolytics that relax uterine smooth muscle via inhibition of intracellular calcium mobilization, with the adverse consequence of worsening postpartum hemorrhage.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2015 – Question 6:
                  </strong>{' '}
                  In managing an{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    intraoperative hypertensive crisis
                  </strong>
                  , examiners commended candidates who included volatile agents (sevoflurane, isoflurane) as rapid, titratable vasodilators that blunt sympathetic tone.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2018 – Question 1 (Part a):
                  </strong>{' '}
                  In discussing the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacokinetics of pregnancy
                  </strong>
                  , candidates were evaluated on why inhalational induction is accelerated in pregnancy: reduced Functional Residual Capacity (FRC) combined with increased alveolar ventilation (elevated <MathTex tex="\text{V}_{\text{A}}/\text{FRC}" /> ratio) hastens the rise of <MathTex tex="\text{F}_{\text{A}}/\text{F}_{\text{I}}" />.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2018 – Question 6 (Part b):
                  </strong>{' '}
                  In discussing{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">dantrolene</strong>, examiners emphasized that volatile anaesthetics are potent triggers for{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    malignant hyperthermia
                  </strong>
                  , which must be recognized early and treated with hyperventilation with 100% oxygen, cessation of volatile agents, and administration of IV dantrolene (2.5 mg/kg).
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2022 – Question 1 (Part c):
                  </strong>{' '}
                  In discussing the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacokinetics of obesity
                  </strong>
                  , examiners noted that while lipophilic drugs accumulate in fat stores,{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    low-solubility volatile agents (desflurane and sevoflurane) display minimal accumulation in adipose tissue
                  </strong>
                  , maintaining rapid emergence profiles in morbidly obese patients.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2025 – Question 4 (Part c):
                  </strong>{' '}
                  In discussing drugs that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    potentiate non-depolarising neuromuscular blockers
                  </strong>
                  , volatile agents were highlighted for their ability to augment blockade via central depression of spinal motor reflexes, enhanced post-junctional receptor affinity, and increased skeletal muscle blood flow.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
