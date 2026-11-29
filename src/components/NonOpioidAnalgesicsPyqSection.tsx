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
    id: 'noa-pyq-oct-2013-q3',
    title: '1. October 2013 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Describe the mechanism of action of non-steroidal anti-inflammatory drugs (NSAIDs) and their side effects.
      </p>
    ),
    performance: (
      <span>
        A significant number of candidates failed to classify NSAIDs properly into traditional non-selective COX-1/COX-2 inhibitors and COX-2 specific inhibitors.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Understanding the Cyclooxygenase Enzyme:
          </strong>{' '}
          Candidates were expected to demonstrate a thorough understanding of the cyclooxygenase pathway and the distinction between constitutive COX-1 and inducible COX-2 isoenzymes.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systemic Side Effects Required:
          </strong>{' '}
          The major adverse effects that were mandatory to cover included gastrointestinal disturbances/ulceration, platelet dysfunction and bleeding risks, impairment of renal function, bronchospasm, and vascular risks (myocardial infarction and stroke), particularly with COX-2 inhibitors.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Renal Autoregulation Failure:
          </strong>{' '}
          The effect of NSAIDs on renal hemodynamics was poorly understood. Most candidates failed to explain that in states of hypovolemia or reduced effective circulating volume, renal prostaglandins are critical to maintain afferent arteriolar dilatation; blocking this causes an acute reduction in glomerular filtration rate (GFR) and renal impairment.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular &amp; Cerebrovascular Risks:
          </strong>{' '}
          Candidates frequently neglected to discuss the increased thrombotic risks (myocardial infarction and ischemic stroke) associated with the long-term use of NSAIDs and coxibs.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-apr-2014-q1',
    title: '2. April 2014 — Question 1',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Outline why ketamine may be more useful as a perioperative analgesic than as an agent for general anaesthesia.
      </p>
    ),
    performance: (
      <span>
        <strong>62.4% of candidates passed</strong> this question (12 candidates scored &gt;7/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Question Scope Misinterpretation:
          </strong>{' '}
          Rather than answering precisely what was asked, candidates wrote extensive, disorganized, multi-page dissertations on general pharmacokinetics and mechanism of action. Many inappropriately compared ketamine to other intravenous induction agents (e.g., slower onset, absence of clear loss-of-consciousness endpoint, prolonged context-sensitive half-time making it unsuitable for TIVA) instead of directly contrasting its use as an analgesic versus as a general anaesthetic.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Points Against Anaesthetic Doses (1–2 mg/kg IV):
          </strong>{' '}
          Adverse effects at general anaesthetic doses include hallucinations and emergence delirium, increased sympathetic tone contrasting with direct unmasked myocardial depression, increased cerebral blood flow (CBF) and potential rise in intracranial pressure (ICP), elevated intraocular pressure, and airway hypersecretion (salivation and respiratory secretions).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Points For Analgesic Doses (0.1–0.5 mg/kg IV):
          </strong>{' '}
          Subanaesthetic doses provide intense somatic analgesia lasting up to 48 hours. Key attributes include: active metabolite norketamine providing supplemental analgesia (30% potency of parent compound); NMDA receptor non-competitive antagonism in the brain and spinal cord modulating nociceptive input; activity at opioid receptors; synergistic opioid-sparing effects; prevention of central sensitization/hyperalgesia and progression to chronic post-surgical pain; and preservation of airway reflexes and minimal respiratory depression at these lower doses.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-oct-2014-q6b',
    title: '3. October 2014 — Question 6 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Oxycodone for 5 marks)</em>
      </span>
    ),
    questionContent: <p>Write short notes on: b) Parecoxib</p>,
    performance: (
      <span>
        The overall pass rate for Question 6 was <strong>68%</strong> (marks ranged from 2/10 to 6.5/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Prodrug Conversion &amp; Pharmacokinetics:
          </strong>{' '}
          Candidates generally performed well on parecoxib, recognizing that it is an inactive water-soluble prodrug enzymatically converted in the liver to the active moiety{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">valdecoxib</strong>, as well as stating its formulation and intravenous/intramuscular dosing.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            COX Selectivity Ratio:
          </strong>{' '}
          Few candidates accurately specified its high COX-2 selectivity ratio compared to non-selective agents.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Severe Cutaneous Hypersensitivity:
          </strong>{' '}
          While general NSAID side effects (renal, gastrointestinal, prothrombotic risks) were noted, very few candidates mentioned that parecoxib carries a sulfonamide structure capable of precipitating severe, potentially fatal cutaneous hypersensitivity reactions such as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Stevens-Johnson syndrome (SJS)</strong> and toxic epidermal necrolysis.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-oct-2016-q3',
    title: '4. October 2016 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 5 marks, Part c = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the mechanisms of action of Non-Steroidal Anti-Inflammatory Drugs (NSAIDs). <em>(2 marks)</em>
        </p>
        <p>
          b) Explain the clinical effects of NSAIDs? <em>(5 marks)</em>
        </p>
        <p>
          c) Outline the advantages and disadvantages of using COX-2 selective agents. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        A total of 115 candidates sat for the paper; <strong>76.5% passed</strong> (88 candidates) and 23.5% failed.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Drawing the Arachidonic Acid Pathway (Part a):
          </strong>{' '}
          Although most described the inhibition of cyclooxygenase reducing prostaglandin synthesis and distinguished constitutive COX-1 from inducible COX-2, many failed to draw the biochemical pathway. Bonus marks were strictly reserved for candidates who illustrated the cascade, including membrane phospholipids, arachidonic acid, thromboxanes, prostaglandins, prostacyclins in the cyclooxygenase arm, and the diversion into leukotrienes via the 5-lipoxygenase pathway.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Incomplete Spectrum of Clinical Effects (Part b):
          </strong>{' '}
          Candidates gave brief answers that were not exhaustive. A major omission was the failure to highlight the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            irreversible inhibition of platelet COX-1 and thromboxane <MathTex tex="\text{TXA}_2" /> synthesis by aspirin
          </strong>
          , which is unique among NSAIDs and forms the basis for its antiplatelet prevention of arterial thromboembolism.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            COX-2 Selective Risk-Benefit Profile (Part c):
          </strong>{' '}
          Candidates provided a fair account of the gastrointestinal-sparing benefits versus cardiovascular thrombotic risks, but responses were frequently rushed due to time constraints. Only two candidates identified the negative effect of COX-2 inhibitors on{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">bone healing and osteogenesis</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-apr-2017-q5a',
    title: '5. April 2017 — Question 5 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b evaluated Intrathecal Morphine for 5 marks)</em>
      </span>
    ),
    questionContent: <p>Write short notes on: a) Paracetamol toxicity</p>,
    performance: (
      <span>
        A total of <strong>82.2% of candidates passed</strong> Question 5 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Saturation:
          </strong>{' '}
          Candidates were required to explain normal hepatic paracetamol biotransformation (predominantly glucuronide and sulfate conjugation) and the pathological shift that occurs during overdose.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Reactive Toxic Metabolite:
          </strong>{' '}
          Full marks required identifying the reactive electrophilic intermediate{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            N-acetyl-p-benzoquinone imine (NAPQI)
          </strong>
          , its hepatic cytotoxicity, and the saturation of physiological conjugation pathways. Common mistakes included misspelling or incorrectly naming NAPQI and quoting incorrect toxic ingestion thresholds.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Specific Antidote Therapy:
          </strong>{' '}
          Candidates were expected to detail clinical features of hepatic necrosis and the pharmacological mechanisms of specific antidotal therapies, namely{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">N-acetylcysteine (NAC)</strong> and methionine, which replenish depleted hepatic glutathione stores and scavenge NAPQI.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Irrelevant Preamble Penalized:
          </strong>{' '}
          Candidates who wrote extensively on the general analgesic and antipyretic pharmacology of paracetamol received marks only for the sections directly addressing toxicity and its management.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-oct-2019-q4a',
    title: '6. October 2019 — Question 4 (Part a)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Part b evaluated groups of cardiovascular/renal drugs for 6 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        With the aid of a diagram, explain the mechanisms of action of diclofenac and parecoxib. <em>(4 marks)</em>
      </p>
    ),
    performance: (
      <span>
        The pass rate for Question 4 was acceptable, but candidates struggled with precise diagrams.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Visualizing the Pathway:
          </strong>{' '}
          Candidates were expected to draw the arachidonic acid cascade originating from cell membrane phospholipids via phospholipase{' '}
          <MathTex tex="\text{A}_2" /> and show the branching into the cyclooxygenase and lipoxygenase pathways.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Differentiating Target Sites:
          </strong>{' '}
          The diagram needed to illustrate that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            diclofenac is a traditional, non-selective NSAID
          </strong>{' '}
          that competitively inhibits both COX-1 and COX-2 enzymes, suppressing physiological prostaglandins (mucosal{' '}
          <MathTex tex="\text{PGE}_2" />, renal prostacyclin) and inflammatory prostanoids. In contrast,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            parecoxib is an injectable prodrug rapidly converted to valdecoxib
          </strong>
          , which selectively binds and inhibits the inducible{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">COX-2</strong> enzyme pocket, leaving baseline platelet COX-1 activity unaffected.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-apr-2021-q3',
    title: '7. April 2021 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>a) Discuss ketamine as an analgesic with regards to:</p>
        <p className="pl-4">i. Physicochemical properties</p>
        <p className="pl-4">ii. Mechanisms of actions</p>
        <p className="pl-4">
          iii. Pharmacokinetics <em>(5 marks)</em>
        </p>
        <p>
          b) Describe the pharmacodynamic advantages of ketamine. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The pass rate was <strong>41.9%</strong> (overall average mark was low).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Properties &amp; Chirality (Part a.i):
          </strong>{' '}
          Wasting time on long historical introductory statements was penalized. Marks were awarded for commercial vial concentrations (10 mg/mL, 50 mg/mL, 100 mg/mL) and isomerism. The{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="S(+)" />-enantiomer has twice the analgesic potency of the racemic mixture and four times the potency of the <MathTex tex="R(-)" />-isomer
          </strong>
          , with greater affinity for the NMDA receptor and a lower incidence of psychomimetic emergence reactions.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Multiple Analgesic Mechanisms (Part a.ii):
          </strong>{' '}
          Candidates failed to realize that at subanaesthetic analgesic doses, ketamine binds to the closed NMDA channel, reducing opening frequency via allosteric modulation, whereas anaesthetic doses cause open-channel blockade. Additional analgesic pathways that had to be outlined included: activity at thalamic and limbic sensory interpretation centers; antagonism at{' '}
          <MathTex tex="\mu" /> opioid receptors and agonism at <MathTex tex="\kappa" /> opioid receptors; anti-inflammatory effects by suppressing neutrophil activation, reducing pro-inflammatory cytokines (<MathTex tex="\text{TNF}-\alpha" />, IL-6, IL-8), and inhibiting{' '}
          <MathTex tex="\text{NF}-\kappa\text{B}" /> expression; neuronal sodium channel blockade (sharing local anaesthetic binding sites); inhibition of catecholamine/monoamine neuronal reuptake; and activation of descending inhibitory monoaminergic pain pathways.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Routes and Analgesic Dosing (Part a.iii):
          </strong>{' '}
          While multiple routes were listed, candidates failed to provide exact clinical analgesic dosages. Expected values: IV bolus{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.2–0.5 mg/kg</strong>; IM{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.5–1.0 mg/kg</strong>; continuous analgesic infusion{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.1–0.2 mg/kg/hr</strong> (or 0.06–0.12 mg/kg/hr). Candidates were expected to state that active metabolite{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            norketamine possesses 20–30% (one-third to one-fifth) of the parent drug&apos;s potency
          </strong>{' '}
          and contributes to prolonged analgesia.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Analgesic Pharmacodynamic Advantages (Part b):
          </strong>{' '}
          Candidates failed to emphasize the analgesic advantages, with some irrelevantly writing down disadvantages. High-scoring points included: reversal of opioid tolerance; opioid-sparing reduction in opioid consumption; suppression of central sensitization and prevention of hyperalgesia/allodynia; superior efficacy against somatic versus visceral pain; preservation of spontaneous ventilation and airway/laryngeal reflexes; bronchodilation; and maintenance of mean arterial pressure and cardiac output in hemodynamically unstable patients.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-oct-2022-q4b',
    title: '8. October 2022 — Question 4 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Intravenous Anesthetic Potency &amp; Induction Mechanisms for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Discuss the systemic effects of non-steroidal anti-inflammatory drugs (NSAIDs) with reference to prostaglandins.
      </p>
    ),
    performance: (
      <span>
        Candidates generally identified prostaglandins, but demonstrated poor understanding of vascular homeostasis.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Prothrombogenic State &amp; Vasogenic Imbalance:
          </strong>{' '}
          Examiners emphasized that candidates must explain the vasogenic imbalance between{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />)
          </strong>{' '}
          and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            prostacyclin (<MathTex tex="\text{PGI}_2" />)
          </strong>
          . Platelet COX-1 generates <MathTex tex="\text{TXA}_2" /> (vasoconstriction and platelet aggregation), while vascular endothelial COX-2 produces{' '}
          <MathTex tex="\text{PGI}_2" /> (vasodilation and anti-aggregation). Selective COX-2 inhibitors unbalance this ratio, increasing the risk of myocardial infarction and ischemic stroke.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Renal Perfusion Disruption:
          </strong>{' '}
          Candidates were required to correlate the inhibition of vasodilatory <MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" /> at the afferent arteriole with acute decreases in renal plasma flow, blunted sodium/water excretion, hypertension, and acute kidney injury.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Aspirin-Exacerbated Respiratory Disease (AERD):
          </strong>{' '}
          While candidates mentioned that NSAIDs provoke bronchospasm in asthmatics, they failed to explain the biochemical mechanism: diversion of arachidonic acid substrate away from the blocked cyclooxygenase pathway toward the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">5-lipoxygenase (5-LOX) pathway</strong>, generating excess cysteinyl-leukotrienes (<MathTex tex="\text{LTC}_4, \text{LTD}_4, \text{LTE}_4" />).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Gastrointestinal Cytoprotection:
          </strong>{' '}
          Candidates successfully described the suppression of mucosal <MathTex tex="\text{PGE}_2" /> and <MathTex tex="\text{PGI}_2" />, leading to decreased bicarbonate and mucus secretion, increased acid secretion, and mucosal ulceration.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-apr-2023-q4',
    title: '9. April 2023 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the mechanism of action of gabapentin and explain its role in perioperative pain management. <em>(5 marks)</em>
        </p>
        <p>
          b) i. Describe the metabolism of paracetamol. <em>(3 marks)</em>
        </p>
        <p className="pl-4">
          ii. What is the mechanism of toxicity in paracetamol overdose? <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The overall pass rate for Question 4 was <strong>57.1%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Gabapentinoid Mechanism of Action (Part a):
          </strong>{' '}
          A common, severe conceptual error was candidates asserting that gabapentin acts directly as an agonist at GABA receptors (<MathTex tex="\text{GABA}_A" /> or <MathTex tex="\text{GABA}_B" />) or alters GABA uptake/metabolism. Examiners explicitly reiterated that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            gabapentin has no direct action on GABA receptors
          </strong>
          . It is a structural analogue of GABA that binds selectively and with high affinity to the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_2\delta\text{-}1" /> auxiliary subunit of presynaptic voltage-gated calcium channels (VGCC)
          </strong>{' '}
          in the dorsal horn of the spinal cord and brain. This binding inhibits forward trafficking and membrane expression of calcium channels, decreasing calcium influx into presynaptic terminals upon membrane depolarization, which in turn{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            attenuates the exocytotic release of excitatory neurotransmitters (glutamate, substance P, and calcitonin gene-related peptide [CGRP])
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Perioperative Role of Gabapentin (Part a):
          </strong>{' '}
          Candidates were expected to detail its role as a preventive multimodal analgesic: attenuation of central sensitization, wind-up, and hyperalgesia; significant{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">opioid-sparing effect</strong> reducing postoperative opioid requirements and opioid-related adverse events; efficacy in neuropathic pain states; and reduction in the incidence of persistent chronic postsurgical pain (CPSP). Side effects that must be anticipated include dose-dependent sedation, dizziness, ataxia, visual disturbances, and potential synergistic respiratory depression when combined with opioids.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physiological Metabolism of Paracetamol (Part b.i):
          </strong>{' '}
          Candidates demonstrated good foundational knowledge of normal metabolic pathways: primary Phase II conjugation forming inactive{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">paracetamol-glucuronide (55–60%)</strong> and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">paracetamol-sulfate (30–35%)</strong>; minor Phase I oxidation via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">CYP2E1 (5–10%)</strong> producing electrophilic NAPQI; and rapid detoxification of NAPQI by conjugation with endogenous hepatic{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">glutathione (GSH)</strong> to form non-toxic mercapturic acid and cysteine conjugates excreted in urine.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanism of Hepatotoxicity (Part b.ii):
          </strong>{' '}
          High marks required specifying the toxic ingestion dose (<MathTex tex=">150\text{ mg/kg}" /> or <MathTex tex=">7.5\text{–}10\text{ g}" /> in adults) and explaining the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            saturation of the physiological glucuronidation and sulfation pathways
          </strong>
          . Excess drug is shunted through CYP2E1, producing supraphysiological amounts of NAPQI that rapidly{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            deplete hepatic glutathione stores by <MathTex tex=">70\text{–}80\%" />
          </strong>
          . Free, unconjugated NAPQI covalently binds to nucleophilic sulfhydryl groups on hepatocyte mitochondrial proteins and cellular macromolecules, precipitating acute{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">centrilobular (Zone 3) hepatic necrosis</strong>.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Time Management Error:
          </strong>{' '}
          Wasting time describing clinical stages, Rumack-Matthew nomograms, risk factors, or treatment protocols earned zero marks, as the prompt strictly evaluated the biochemical mechanism of toxicity.
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-apr-2025-q4',
    title: '10. April 2025 — Question 4',
    marksAllocated: (
      <span>
        7 marks <em>(out of 10 marks total; Part a = 1 mark, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define the term prodrug. <em>(1 mark)</em>
        </p>
        <p>
          b) Explain the reason(s) of administering acetylsalicylic acid and parecoxib as prodrugs. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was moderate; candidates struggled to differentiate the chemical and pharmacokinetic rationale behind the two prodrug formulations.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Definition of Prodrug (Part a):
          </strong>{' '}
          A pharmacologically inactive (or significantly less active) compound that undergoes in vivo biotransformation (enzymatic or chemical) to release the active parent drug that exerts the desired therapeutic effect.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Reasons for Administering Parecoxib as a Prodrug (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Aqueous Solubility &amp; Formulation:</em> Valdecoxib (the active drug) is highly lipophilic with poor water solubility, making parenteral administration impractical. Parecoxib is a water-soluble sulfonamide prodrug formulated as a lyophilized powder that can be dissolved in saline at physiological pH for intravenous or intramuscular injection without precipitating or causing severe local vascular irritation.
            </li>
            <li>
              <em>Rapid In Vivo Cleavage:</em> Following IV or IM injection, parecoxib is rapidly and completely converted by hepatic carboxylesterases to valdecoxib, providing a rapid onset of selective COX-2 inhibition for acute postoperative analgesia.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Reasons for Administering Acetylsalicylic Acid (Aspirin) as a Prodrug (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Irreversible Covalent Target Modification:</em> Aspirin functions as a prodrug donor of an acetyl group; it permanently and irreversibly transfers its acetyl group to the serine-529 residue of platelet COX-1, leaving salicylate (which is a weaker, reversible anti-inflammatory agent).
            </li>
            <li>
              <em>Preservation of Antiplatelet Selectivity:</em> Pre-systemic acetylation of platelet COX-1 occurs in the portal circulation before extensive first-pass hepatic de-acetylation to salicylate, allowing sustained antiplatelet efficacy without requiring high systemic concentrations of active acetylated drug.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'noa-pyq-oct-2025-q1',
    title: '11. October 2025 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 2 marks, Part c = 3 marks, Part d = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) State the mechanism by which ketamine produces dissociative anaesthesia with two key clinical features. <em>(1 mark)</em>
        </p>
        <p>
          b) Ketamine exerts its analgesic effect via multiple pathways. Outline two of these pathways. <em>(2 marks)</em>
        </p>
        <p>
          c) Outline the metabolism of ketamine and its clinical significance. <em>(3 marks)</em>
        </p>
        <p>
          d) Discuss with justifications the clinical indications of ketamine. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>88.8% of candidates passed</strong> this question (mean score: 6.02 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dissociative Mechanism &amp; Terminology Error (Part a):
          </strong>{' '}
          The primary mechanism is non-competitive antagonism at the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            phencyclidine (PCP) site within the open channel of the NMDA receptor
          </strong>
          . A common conceptual error was describing the antagonism as &ldquo;competitive&rdquo;. Dissociative anaesthesia involves functional and electrophysiological dissociation between the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">thalamocortical and limbic systems</strong>; two clinical features required were: the patient appearing cataleptic/awake with open eyes displaying slow nystagmus, while remaining amnesic, non-communicative, and unresponsive to painful stimuli, with preservation of protective airway reflexes.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dual Analgesic Pathways Beyond NMDA (Part b):
          </strong>{' '}
          Candidates who merely described the NMDA receptor scored partially. Full marks required outlining two distinct pathways:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              Opioid receptor interaction: Agonism at <MathTex tex="\kappa" /> opioid receptors and interaction with <MathTex tex="\mu" /> opioid receptors.
            </li>
            <li>
              Descending monoaminergic pain pathway activation: Inhibition of neuronal reuptake of noradrenaline, serotonin, and dopamine.
            </li>
            <li>
              Anti-inflammatory cytokine modulation or local anaesthetic-like neuronal sodium channel blockade.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Potency Fallacy (Part c):
          </strong>{' '}
          Candidates correctly identified hepatic <MathTex tex="N" />-demethylation via CYP3A4 and CYP2B6 to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">norketamine</strong>. However, a frequent misconception was stating that norketamine is more potent than ketamine;{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            norketamine is less potent (approx. 20–30% or one-third to one-fifth of the parent drug&apos;s potency)
          </strong>
          , although its slower clearance contributes to prolonged secondary analgesia. Candidates missed distinction marks by omitting hepatic enzyme auto-induction with chronic use and tolerance.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Indications &amp; Contraindications (Part d):
          </strong>{' '}
          Candidates scored highest in this section. Accepted indications with justifications included: subanaesthetic analgesia in multimodal acute pain (opioid-sparing, anti-hyperalgesia); induction of anaesthesia in septic or hypovolemic shock (sympathetic stimulation supporting blood pressure); severe acute bronchospasm/asthma (bronchodilation via smooth muscle relaxation and sympathomimetic actions); and procedural sedation/burn dressing changes. Penalties were applied for suggesting ketamine for induction in patients with severe ischemic heart disease or uncontrolled intracranial hypertension.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'noa-pyq-cross-topic';

export function NonOpioidAnalgesicsPyqSection() {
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
    <section id="noa-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Non-Opioid Analgesics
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
                Important Cross-Topic Touchpoints for Non-Opioid Analgesics in Other Papers
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2013 · Apr 2016 · Oct 2017 · Apr 2025
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Examiners regularly evaluate non-opioid analgesic pharmacokinetics, acid-base interactions, and multimodal premedication principles across other SAQs:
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
                    October 2013 – Question 1 (Part b):
                  </strong>{' '}
                  In rectal drug pharmacokinetics, candidates were expected to cite{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    paracetamol and diclofenac suppositories
                  </strong>
                  , noting variable bioavailability (approx. 50% first-pass hepatic bypass via middle and inferior rectal veins).
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2016 – Question 1 (Part b):
                  </strong>{' '}
                  In factors determining oral drug absorption,{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">aspirin</strong> was cited as a weakly acidic drug (<MathTex tex="\text{p}K_a \approx 3.5" />) that remains predominantly un-ionized in the acidic gastric environment, facilitating passive mucosal absorption.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2017 – Question 2 (Part c):
                  </strong>{' '}
                  Evaluated the pharmacological interaction between{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    aspirin and sodium bicarbonate
                  </strong>{' '}
                  (2 marks; pass rate 37.5%); systemic absorption of sodium bicarbonate alkalinizes the urine, increasing the ionized fraction of salicylate and accelerating renal elimination via{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">ion trapping</strong>.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2025 – Question 6:
                  </strong>{' '}
                  Evaluated oral premedications; candidates were expected to discuss the preoperative administration of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    gabapentinoids (gabapentin and pregabalin)
                  </strong>{' '}
                  as preventive analgesia to blunt central sensitization and decrease acute postoperative opioid requirements.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
