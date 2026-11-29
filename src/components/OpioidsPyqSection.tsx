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
    id: 'op-pyq-oct-2014-q6a',
    title: '1. October 2014 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b evaluated Parecoxib for 5 marks)</em>
      </span>
    ),
    questionContent: <p>Write short notes on: a) Oxycodone</p>,
    performance: (
      <span>
        The pass rate for Question 6 was <strong>68%</strong> (highest mark 6.5/10; lowest mark 2/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Superficial Knowledge &amp; Fundamental Misconceptions:
          </strong>{' '}
          Candidates only knew oxycodone superficially. Widespread misconceptions included asserting that oxycodone is a prodrug, a partial{' '}
          <MathTex tex="\mu" />-agonist, an aqueous preparation of morphine, or an agent reserved exclusively for chronic pain management.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacodynamics &amp; Receptor Mechanics:
          </strong>{' '}
          Oxycodone is a semisynthetic thebaine derivative acting as a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            full agonist at <MathTex tex="\mu" /> (MOP) and <MathTex tex="\kappa" /> (KOP) opioid receptors
          </strong>
          , with no active prodrug conversion required to elicit analgesia.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetics &amp; Bioavailability:
          </strong>{' '}
          Candidates answered the pharmacokinetics and mechanisms of action poorly. Examiners highlighted that candidates frequently failed to describe its high{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            oral bioavailability (60–87%)
          </strong>
          —which is significantly superior to oral morphine (20–40%) due to reduced first-pass hepatic metabolism—and its hepatic metabolism via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">CYP3A4</strong> (to noroxycodone) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">CYP2D6</strong> (to oxymorphone).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Formulations &amp; Clinical Advantages Over Morphine:
          </strong>{' '}
          Few candidates mentioned{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            controlled-release / sustained-release formulations
          </strong>{' '}
          or outlined its clinical advantages over morphine, which include more predictable oral dosing, a lower incidence of histamine-mediated pruritus, and less accumulation of neurotoxic metabolites in mild-to-moderate renal impairment.
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-apr-2017-q5b',
    title: '2. April 2017 — Question 5 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Paracetamol toxicity for 5 marks)</em>
      </span>
    ),
    questionContent: <p>Write short notes on: b) Intrathecal morphine</p>,
    performance: (
      <span>
        A total of <strong>82.2% of candidates passed</strong> Question 5 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Properties Governing Neuraxial Spread:
          </strong>{' '}
          The question specifically assessed candidates&apos; understanding of morphine&apos;s{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            relative hydrophilicity / low lipid solubility
          </strong>{' '}
          (octanol:water partition coefficient <MathTex tex="\approx 1.4" />) compared to lipophilic opioids like fentanyl.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cephalad Bulk Flow &amp; Kinetics in CSF:
          </strong>{' '}
          Candidates were required to explain that because hydrophilic morphine does not rapidly penetrate spinal cord lipid or epidural fat, it remains in the cerebrospinal fluid (CSF) for prolonged periods. This permits{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            slow rostral / cephalad migration via CSF bulk flow
          </strong>
          , reaching the dorsal horn at distant thoracic levels to provide extended analgesia (up to 12–24 hours), while simultaneously predisposing to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            delayed / late respiratory depression (occurring 6–24 hours post-injection)
          </strong>{' '}
          due to interaction with the respiratory centre in the floor of the fourth ventricle.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dosing and Indications:
          </strong>{' '}
          Candidates earned marks for providing standard clinical intrathecal dosages (
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            100–200 mcg / 0.1–0.2 mg preservative-free morphine
          </strong>
          ) for major thoracic, abdominal, or orthopaedic surgery.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Time Management Trap:
          </strong>{' '}
          Examiners noted that writing excessive clinical management algorithms for intrathecal administration or side-effect management wasted time and gained no marks.
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-oct-2017-q2d',
    title: '3. October 2017 — Question 2 (Part d)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Parts a, b, and c evaluated other drug interactions for 2 marks each)</em>
      </span>
    ),
    questionContent: (
      <p>
        Describe the pharmacological interaction(s) between a monoamine oxidase inhibitor (MAOI) and pethidine.
      </p>
    ),
    performance: (
      <span>
        Only <strong>37.5% of candidates passed</strong> Question 2 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Omission of the Dual Classification:
          </strong>{' '}
          Candidate knowledge regarding this classic interaction was inadequate. Candidates were expected to classify and explain the interaction into its{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">two distinct forms</strong>:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Type 1 (Excitatory form):</em> Pethidine acts as a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                neuronal serotonin (5-HT) reuptake inhibitor
              </strong>
              . Co-administration with MAOIs (which block oxidative deamination of serotonin) precipitates massive intrasynaptic accumulation of 5-HT, resulting in{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Serotonin Syndrome</strong>{' '}
              (hyperpyrexia, muscular rigidity, clonus, autonomic instability, ventricular arrhythmias, convulsions, and death). Very few candidates explicitly named or detailed serotonin syndrome.
            </li>
            <li>
              <em>Type 2 (Depressive form):</em> MAOIs exert non-specific inhibition on hepatic microsomal CYP450 enzymes, impairing the hepatic metabolism and clearance of pethidine, which precipitates profound respiratory depression, prolonged coma, severe bradycardia, and refractory hypotension.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Distinction from Other Opioids:
          </strong>{' '}
          Morphine does not inhibit serotonin reuptake and therefore does not cause the fatal Type 1 excitatory reaction; other serotonergic opioids that must be avoided with MAOIs include tramadol, methadone, and dextromethorphan.
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-apr-2018-q1c',
    title: '4. April 2018 — Question 1 (Part c)',
    marksAllocated: (
      <span>
        2 marks <em>(out of 10 marks total; Part a evaluated pregnancy physiological changes for 4 marks, and Part b covered placental drug transfer for 4 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        How do these factors explain the adverse effects of pethidine and local anaesthetics on the foetus when administered during labour?
      </p>
    ),
    performance: (
      <span>
        Question 1 had an overall pass rate of <strong>60.9%</strong>, but Part (c) was answered poorly.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The &ldquo;Ion Trapping&rdquo; Generalization Error:
          </strong>{' '}
          Most candidates grouped pethidine and local anaesthetics together, assuming ion trapping explained all adverse fetal outcomes.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pethidine Physicochemical Dynamics:
          </strong>{' '}
          Pethidine possesses moderate-to-high lipid solubility and low molecular weight, allowing extensive, rapid passive transfer across the syncytiotrophoblast into the fetal circulation.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolite Toxicity &amp; Fetal Accumulation:
          </strong>{' '}
          Only a few candidates explained that the fetal liver has immature hepatic{' '}
          <MathTex tex="N" />-demethylation capacity and renal clearance; consequently, active{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            norpethidine accumulates in the fetus
          </strong>
          . Norpethidine has a prolonged half-life in the neonate (up to 60–70 hours), causing{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            prolonged neonatal neurobehavioural depression, hypoventilation, and attenuated suckling reflexes
          </strong>
          , which are poorly reversed by naloxone.
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-apr-2019-q5',
    title: '5. April 2019 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 3 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) What is the current classification of opioid receptors? <em>(2 marks)</em>
        </p>
        <p>
          b) Explain how opioids act at the molecular level. <em>(3 marks)</em>
        </p>
        <p>
          c) Describe the effects of opioids on the respiratory system. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The pass rate was <strong>22.2%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            IUPHAR Receptor Terminology (Part a):
          </strong>{' '}
          Candidates were expected to provide the official{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            International Union of Basic and Clinical Pharmacology (IUPHAR)
          </strong>{' '}
          classification: <strong className="text-[#231F20] dark:text-[#E6E2DA]">MOP</strong> (<MathTex tex="\mu" /> / mu),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">KOP</strong> (<MathTex tex="\kappa" /> / kappa),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">DOP</strong> (<MathTex tex="\delta" /> / delta), and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">NOP</strong> (nociceptin/orphanin FQ). Candidates failed to cite IUPHAR, misspelled receptors, or failed to identify what NOP stands for. Crucially, candidates were expected to state that the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            sigma (<MathTex tex="\sigma" />) receptor is no longer classified as an opioid receptor
          </strong>{' '}
          because its actions are not antagonised by naloxone. Wasting time classifying opioid drugs (agonists, partial agonists, synthetic derivatives) instead of opioid receptors scored zero.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Molecular Intracellular Cascade (Part b):
          </strong>{' '}
          Opioid receptors are{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            inhibitory G-protein-coupled receptors (<MathTex tex="G_i/G_o" />)
          </strong>
          . Activation triggers three coupled events:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Closing of voltage-gated <MathTex tex="Ca^{2+}" /> channels
              </strong>{' '}
              on presynaptic nerve terminals (reducing calcium entry and inhibiting release of excitatory neurotransmitters like glutamate, substance P, and CGRP).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Opening of inwardly rectifying <MathTex tex="K^+" /> channels
              </strong>{' '}
              on postsynaptic neurons (promoting potassium efflux, leading to cell hyperpolarization and reduced neuronal excitability).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Inhibition of adenylyl cyclase
              </strong>
              , suppressing cyclic AMP (cAMP) production and reducing Protein Kinase A activity.
            </li>
          </ol>
          <p className="mt-1.5">
            <em>
              Examiners noted candidates were heavily confused between inhibition vs. stimulation, channel opening vs. closing, and ion influx vs. efflux.
            </em>
          </p>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Respiratory System Effects (Part c):
          </strong>{' '}
          Candidates provided simplistic answers (e.g., stating only &ldquo;causes hypoxia and hypercarbia&rdquo;). Master&apos;s candidates were expected to explain:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Direct depression of brainstem medullary respiratory centres, shifting the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                carbon dioxide response curve downward and to the right
              </strong>{' '}
              and flattening its slope (raising the apnoeic threshold).
            </li>
            <li>
              Dose-dependent reduction in{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">respiratory rate</strong>{' '}
              disproportionately greater than tidal volume reduction.
            </li>
            <li>
              Depression of peripheral chemoreceptor responsiveness to hypoxia.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Chest wall rigidity (&ldquo;wooden chest&rdquo;)
              </strong>{' '}
              mediated via central <MathTex tex="\mu" />-receptors and dopaminergic pathways at high doses or rapid intravenous administration, causing marked reduction in chest compliance and resistance to bag-mask ventilation.
            </li>
            <li>
              Suppression of airway reflexes (cough reflex suppression via medullary cough centre).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-oct-2020-q5',
    title: '6. October 2020 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) With the help of a graph and using opioid as an example, explain the term minimum effective analgesic concentration. <em>(4 marks)</em>
        </p>
        <p>
          b) Describe intravenous patient controlled analgesia prescription in terms of dosing, patient and drug selection. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Extremely poor discriminator question; the pass rate was <strong>11.8%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graph &amp; MEAC Definition Errors (Part a):
          </strong>{' '}
          Many candidates incorrectly drew a log dose-response curve instead of a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            plasma concentration versus time curve
          </strong>
          . MEAC is defined as the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            minimum plasma concentration of an opioid at which effective pain relief is achieved
          </strong>
          . Candidates were expected to plot the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            therapeutic window / analgesic corridor
          </strong>{' '}
          bounded by the MEAC at the lower limit and the maximum tolerated concentration (above which side effects such as respiratory depression, sedation, and nausea escalate) at the upper limit. No marks were awarded for discussing pain pathways or receptor types.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            PCA Clinical Pharmacology &amp; Prescription (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Dosing Parameters:</em> Candidates were expected to outline standard PCA regimens for morphine (bolus 1 mg, lockout interval 5–10 minutes, zero background infusion in opioid-naïve patients) and fentanyl (bolus 10–20 mcg, lockout 5 minutes).
            </li>
            <li>
              <em>Drug Selection Rationale:</em> Explaining the pharmacokinetic suitability of morphine and fentanyl (rapid blood-brain barrier equilibration, short{' '}
              <MathTex tex="t_{1/2}k_{e0}" />); the unsuitability of pethidine (toxic norpethidine accumulation causing seizures); the emerging role of oxycodone; and remifentanil in labour analgesia.
            </li>
            <li>
              <em>Multimodal Synergy:</em> Candidates failed to highlight the incorporation of multimodal analgesics (paracetamol, NSAIDs/COX-2 inhibitors) to achieve an{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                opioid-sparing effect
              </strong>{' '}
              and reduce PCA opioid consumption.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-apr-2021-q1',
    title: '7. April 2021 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Using morphine, pethidine, buprenorphine, and naloxone as examples, draw a graph to describe potency and efficacy. <em>(5 marks)</em>
        </p>
        <p>
          b) Draw a graph to describe the effect of adding these drugs to morphine:
        </p>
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
            Plotting Log Dose-Response Curves (Part a):
          </strong>{' '}
          Candidates were required to draw a sigmoid log-dose response curve with correctly labelled axes (X-axis: Log Dose or Log Concentration with appropriate units; Y-axis: Percentage Response / Analgesic Effect from 0 to 100%).
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Efficacy (<MathTex tex="\text{E}_{\text{max}}" />):</em> Full agonists{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                morphine and pethidine reach 100% maximal efficacy
              </strong>
              ;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                buprenorphine is a partial agonist
              </strong>{' '}
              and plateaus at a lower <MathTex tex="\text{E}_{\text{max}}" />;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                naloxone is a pure competitive antagonist
              </strong>{' '}
              with zero intrinsic efficacy (flat line along the X-axis).
            </li>
            <li>
              <em>Potency (<MathTex tex="\text{ED}_{50}" />):</em> Candidates were required to define potency as the dose or concentration required to produce 50% of maximal effect (<MathTex tex="\text{ED}_{50}" />). Relative positions along the X-axis must reflect clinical potencies: buprenorphine (highest potency, leftmost curve) <MathTex tex=">" /> morphine <MathTex tex=">" /> pethidine (lowest potency, rightmost curve).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Antagonism Dynamics (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Morphine + Naloxone:</em> Naloxone acts as a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                competitive antagonist
              </strong>
              ; it causes a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                parallel rightward shift
              </strong>{' '}
              of the morphine log dose-response curve with an increased <MathTex tex="\text{ED}_{50}" /> while the original <MathTex tex="\text{E}_{\text{max}}" /> remains attainable at higher morphine doses.
            </li>
            <li>
              <em>Morphine + Buprenorphine:</em> Buprenorphine binds the <MathTex tex="\mu" />-receptor with very high affinity and slow dissociation, acting as a competitive antagonist in the presence of a full agonist; it{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                depresses the maximal response (<MathTex tex="\text{E}_{\text{max}}" />) down to the level of buprenorphine&apos;s intrinsic activity
              </strong>
              , producing a curve that shifts rightward with flattened maximal efficacy.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-oct-2021-q3',
    title: '8. October 2021 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss the pharmacokinetic properties of remifentanil that makes it suitable as a sedative agent in the intensive care unit. <em>(6 marks)</em>
        </p>
        <p>
          b) Discuss the desired effects of remifentanil when used in critically ill patients. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Only <strong>38.85% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Basis in ICU Sedation (Part a):
          </strong>{' '}
          Candidates were expected to detail:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Metabolism: Rapidly hydrolysed by{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                non-specific blood and tissue esterases
              </strong>{' '}
              (not plasma butyrylcholinesterase) to a carboxylic acid metabolite (GI-90291) which is 300–1,000 times less potent and excreted by the kidneys.
            </li>
            <li>
              Clearance &amp; Half-Life: Non-organ-dependent clearance that exceeds hepatic blood flow (<MathTex tex="\approx 40\text{ mL/kg/min}" />), resulting in an{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                ultrashort elimination half-life (<MathTex tex="t_{1/2\beta} \approx 8\text{–}10\text{ minutes}" />)
              </strong>
              .
            </li>
            <li>
              Context-Sensitive Half-Time (CSHT): Remains uniquely flat at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                3 to 4 minutes regardless of infusion duration
              </strong>
              .
            </li>
            <li>
              Volume of Distribution: Small <MathTex tex="V_d" /> (<MathTex tex="0.3\text{–}0.4\text{ L/kg}" />) and rapid blood-brain equilibration (<MathTex tex="t_{1/2}k_{e0} \approx 1\text{–}1.5\text{ minutes}" />).
            </li>
            <li>
              Bolus Contraindication: Examiners noted that rapid intravenous boluses are strictly avoided in critically ill patients due to severe bradycardia, hypotension, and chest wall rigidity.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Desired Pharmacodynamics &amp; Analgosedation (Part b):
          </strong>{' '}
          Candidates lost marks by repeating pharmacokinetic facts in Part b. Expected pharmacodynamic features included:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              &ldquo;Analgosedation&rdquo; paradigm (treating pain as the primary driver of ICU agitation, reducing concurrent hypnotic requirements).
            </li>
            <li>
              Rapid neurological wake-up and clinical evaluation within minutes of cessation (&ldquo;daily sedation interruption&rdquo;).
            </li>
            <li>
              Predictable, rapid extubation without cumulative drug hang-over.
            </li>
            <li>
              Facilitation of painful ICU procedures (e.g., endotracheal suctioning, bronchoscopy, dressing changes).
            </li>
            <li>
              Lack of pharmacokinetic tolerance or accumulation compared to long infusions of fentanyl or midazolam, and reduction in the incidence of ICU delirium.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-oct-2024-q4',
    title: '9. October 2024 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>a) Briefly describe the morphine metabolites:</p>
        <p className="pl-4">
          i) Morphine-3-glucuronide. <em>(2 marks)</em>
        </p>
        <p className="pl-4">
          ii) Morphine-6-glucuronide. <em>(2 marks)</em>
        </p>
        <p>
          b) Discuss the effects of morphine on the central nervous system. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The pass rate was <strong>38.8%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Morphine Glucuronide Precision (Part a):
          </strong>{' '}
          Morphine undergoes hepatic Phase 2 glucuronidation via UDP-glucuronosyltransferase-2B7 (UGT2B7) into two major metabolites:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Morphine-3-glucuronide (M3G):</em> Represents approximately{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                45–55% of morphine metabolism
              </strong>
              . It has{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                no affinity for <MathTex tex="\mu" /> or <MathTex tex="\delta" /> opioid receptors and possesses no analgesic activity
              </strong>
              ; however, it causes neuroexcitation, allodynia, hyperalgesia, and myoclonus via non-opioid mechanisms.
            </li>
            <li>
              <em>Morphine-6-glucuronide (M6G):</em> Represents approximately{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                10% of morphine metabolism
              </strong>
              . It is a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                potent agonist at <MathTex tex="\mu" />-opioid receptors
              </strong>
              , possessing{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                two-fold higher analgesic potency than parent morphine
              </strong>{' '}
              systemically (and up to 100-fold higher centrally). M6G mediates significant analgesia, respiratory depression, sedation, nausea, and blunts the ventilatory response to hypercarbia.
            </li>
            <li>
              <em>Clinical Implication in Renal Impairment:</em> Both M3G and M6G are highly polar and dependent on renal clearance; in renal failure, massive metabolite accumulation precipitates refractory narcosis, life-threatening respiratory depression, and neurotoxicity.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CNS Pharmacodynamics (Part b):
          </strong>{' '}
          Examiners required 12 distinct central nervous system effects with their underlying mechanisms. Many candidates focused solely on analgesia. Expected points included:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>Supraspinal analgesia (periaqueductal grey and thalamus).</li>
            <li>Spinal analgesia (substantia gelatinosa of the dorsal horn).</li>
            <li>Sedation and hypnosis (suppression of the ascending reticular activating system).</li>
            <li>Respiratory depression (medullary respiratory centre depression).</li>
            <li>Cough suppression (inhibition of the medullary cough centre).</li>
            <li>Euphoria and dysphoria (mesolimbic dopaminergic pathway modulation).</li>
            <li>
              Nausea and vomiting (direct stimulation of dopamine <MathTex tex="D_2" /> and <MathTex tex="\mu" /> receptors in the chemoreceptor trigger zone in the area postrema).
            </li>
            <li>
              Miosis (stimulation of the parasympathetic nucleus of the oculomotor nerve / Edinger-Westphal nucleus).
            </li>
            <li>Alteration of thermoregulation (hypothalamic action causing hypothermia).</li>
            <li>Neuroendocrine effects (suppression of GnRH, CRH, and LH; stimulation of prolactin and ADH).</li>
            <li>
              Physical dependence and tolerance (uncoupling of receptor from <MathTex tex="G_i" /> proteins and upregulation of adenylyl cyclase).
            </li>
            <li>Muscle rigidity and myoclonus (striatal and spinal interneuron modulation).</li>
          </ol>
        </li>
      </ul>
    ),
  },
  {
    id: 'op-pyq-oct-2025-q5',
    title: '10. October 2025 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 5 marks, Part c = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Remifentanil is widely used in anaesthetic practice.</p>
        <p>
          a) Briefly describe remifentanil based on its mechanism of action. <em>(2 marks)</em>
        </p>
        <p>
          b) Describe the pharmacokinetic characteristics of remifentanil that make it suitable for total intravenous anaesthesia. <em>(5 marks)</em>
        </p>
        <p>
          c) Outline the pharmacodynamic disadvantages of remifentanil use in anaesthetic practice. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The pass rate was <strong>38.8%</strong> (mean score: 4.64 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Molecular Action (Part a):
          </strong>{' '}
          Well answered; selective, high-affinity{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\mu" /> (MOP) opioid receptor full agonist
          </strong>
          . Binding activates <MathTex tex="G_i/G_o" /> proteins, inhibiting adenylyl cyclase, closing N-type voltage-gated calcium channels, and opening inwardly rectifying potassium channels, suppressing ascending nociceptive transmission.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            TIVA Pharmacokinetic Profile (Part b):
          </strong>{' '}
          More than 50% failed this section. Candidates were expected to state:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Ester linkage in its chemical structure permitting rapid hydrolysis by{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                non-specific tissue and blood esterases
              </strong>
              .
            </li>
            <li>
              Physicochemical factors: Moderate lipid solubility, high un-ionised fraction at physiological pH due to{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                low pKa (approx. 7.26)
              </strong>
              , facilitating rapid blood-brain barrier penetration and effect-site equilibration (<MathTex tex="t_{1/2}k_{e0} \approx 1\text{–}1.5\text{ minutes}" />).
            </li>
            <li>
              Small volume of distribution at steady state (<MathTex tex="V_{ss} \approx 0.3\text{–}0.4\text{ L/kg}" />) and high clearance (<MathTex tex="40\text{ mL/kg/min}" />).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Context-insensitive half-time
              </strong>
              : Stable at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                3 to 4 minutes
              </strong>{' '}
              regardless of infusion duration.
            </li>
            <li>
              Rapid recovery independent of hepatic or renal function, with low inter-patient pharmacokinetic variability.
            </li>
            <li>
              <em>Pitfall:</em> Drawing CSHT graphs or listing pure physicochemical values without pharmacokinetic explanation scored zero.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacodynamic Disadvantages (Part c):
          </strong>{' '}
          Candidates were expected to structure disadvantages by organ systems:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Central Nervous System:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Opioid-induced hyperalgesia (OIH)
              </strong>{' '}
              and rapid acute tolerance; lack of residual postoperative analgesia upon cessation (necessitating proactive transition to longer-acting analgesics).
            </li>
            <li>
              <em>Cardiovascular:</em> Severe dose-dependent{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                bradycardia and hypotension
              </strong>{' '}
              via central vagal stimulation and sympathetic withdrawal.
            </li>
            <li>
              <em>Respiratory:</em> Profound dose-dependent hypoventilation, apnoea, and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                chest wall rigidity
              </strong>{' '}
              interfering with ventilation.
            </li>
            <li>
              <em>Gastrointestinal:</em> Postoperative nausea, vomiting, and delayed gastric emptying.
            </li>
            <li>
              <em>Fatal Error:</em> Stating that remifentanil causes histamine-mediated hypotension was heavily penalised;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                remifentanil does not stimulate histamine release
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'op-pyq-cross-topic';

export function OpioidsPyqSection() {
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
    <section id="op-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Opioids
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

        {/* Cross-Topic Touchpoints */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                Important Cross-Topic Opioid Touchpoints in Other SAQs
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Apr 2014 · Apr 2015 · Oct 2015 · Apr 2026
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Examiners regularly evaluate opioid pharmacology and receptor interactions across other essay questions:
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
                    April 2014 – Question 1:
                  </strong>{' '}
                  Ketamine was evaluated as a perioperative analgesic vs. general anaesthetic; candidates were expected to highlight ketamine&apos;s secondary{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    interaction with <MathTex tex="\mu" /> and <MathTex tex="\kappa" /> opioid receptors
                  </strong>{' '}
                  and its{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    synergistic opioid-sparing effect
                  </strong>{' '}
                  that prevents chronic post-surgical pain.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2015 – Question 3 (Part c):
                  </strong>{' '}
                  Candidates were required to explain the use of an{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">isobologram</strong> to demonstrate the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacodynamic supra-additive / synergistic interaction
                  </strong>{' '}
                  between propofol and remifentanil during intravenous anaesthesia.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2015 – Question 6:
                  </strong>{' '}
                  In managing an{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    intraoperative hypertensive crisis
                  </strong>
                  , examiners criticized candidates who omitted rapid, titratable intravenous opioids (
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    remifentanil and fentanyl
                  </strong>
                  ) as vital agents to blunt surgical sympathetic surges.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2026 – Question 2 (Part a):
                  </strong>{' '}
                  When defining{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">drug tolerance</strong>, candidates were expected to cite opioid <MathTex tex="\mu" />-receptor desensitization (internalization via <MathTex tex="\beta" />-arrestin uncoupling) and the compensatory intracellular upregulation of the adenylyl cyclase–cAMP cascade.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
