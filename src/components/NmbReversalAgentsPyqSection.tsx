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
    id: 'nmb-rev-pyq-apr-2015-q1',
    title: '1. April 2015 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 4 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the mechanism of spontaneous recovery from neuromuscular blockade following the administration of rocuronium.{' '}
          <em>(1 mark)</em>
        </p>
        <p>
          b) Which classes of drugs can be used to antagonise the action of rocuronium and briefly describe their mechanism of actions.{' '}
          <em>(4 marks)</em>
        </p>
        <p>
          c) What are the advantages and disadvantages of these antagonist drugs. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>87% of candidates passed</strong> this question, with the highest score at 8.0/10 and the lowest at 3.0/10.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Spontaneous Recovery Kinetics (Part a):
          </strong>{' '}
          Many candidates spent valuable time describing rocuronium and its neuromuscular junction receptor blockade—which earned zero marks—rather than explaining spontaneous recovery. Candidates were expected to state that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            recovery occurs as rocuronium diffuses down its concentration gradient away from post-junctional nicotinic receptors into the perijunctional extracellular fluid and plasma
          </strong>
          , followed by redistribution and hepatic/biliary excretion.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Antagonist Mechanisms (Part b):
          </strong>{' '}
          Generally answered well.
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Anticholinesterases (Neostigmine):</em> Candidates correctly described the reversible inhibition of acetylcholinesterase,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                formation of a carbamylated intermediate enzyme complex
              </strong>
              , and the resulting accumulation of acetylcholine that competitively displaces rocuronium from post-junctional nicotinic receptors. Examiners noted that several candidates wasted time elaborating on organophosphates and other non-clinical agents.
            </li>
            <li>
              <em>Selective Relaxant Binding Agents (Sugammadex):</em> Candidates described its structure as a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                modified <MathTex tex="\gamma" />-cyclodextrin lipophilic core containing 8 oligosaccharide units
              </strong>{' '}
              that encapsulates and chelates lipophilic aminosteroid molecules in a strict 1:1 ratio. Only one candidate identified the thermodynamic intermolecular forces involved (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                hydrophobic interactions, Van der Waals forces, and hydrogen bonding
              </strong>
              ).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comparative Evaluation (Part c):
          </strong>{' '}
          High-scoring candidates systematically contrasted:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Neostigmine:</em> Muscarinic side effects (bradycardia, bronchospasm, hypersecretion) requiring co-administration of an antimuscarinic; presence of a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                ceiling effect preventing reversal of profound/deep blocks
              </strong>
              ; delayed onset; and the potential for paradoxical muscle weakness if given in excess.
            </li>
            <li>
              <em>Sugammadex:</em> Ability to achieve rapid reversal of deep and immediate neuromuscular blockade (including &ldquo;cannot intubate, cannot oxygenate&rdquo; emergencies); lack of autonomic/cholinergic disturbances; complete inactivity against benzylisoquinoliniums; high acquisition cost; risk of hypersensitivity/anaphylaxis; and binding/inactivation of oral progestogen contraceptives.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When addressing spontaneous recovery, do not re-explain drug-receptor blockade; state the concentration gradient-driven diffusion away from the biophase. For sugammadex, always specify the 1:1 host-guest inclusion complex, the non-covalent thermodynamic forces, and its selectivity for aminosteroids over benzylisoquinoliniums.
        </li>
      </ul>
    ),
  },
  {
    id: 'nmb-rev-pyq-oct-2017-q4b',
    title: '2. October 2017 — Question 4 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Suxamethonium Apnoea for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Write short notes on: b) Characteristics of neuromuscular blockade reversal of neostigmine and sugammadex.{' '}
        <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>61.25% of candidates passed</strong> Question 4 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Pharmacology vs. Pure Molecular Theory:
          </strong>{' '}
          Weaker candidates focused almost exclusively on molecular mechanisms of action without detailing the clinical characteristics, timing, and practical conduct of reversal.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Depth of Block and Timing of Administration:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Neostigmine:</em> Must be administered only when{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                spontaneous recovery is objectively confirmed (at least 2 twitches on train-of-four [TOF] stimulation, indicating{' '}
                <MathTex tex="\le 85\%" /> receptor blockade)
              </strong>
              ; giving it during profound or deep block (TOF count 0 or post-tetanic count &lt; 2) is ineffective due to its ceiling effect and risks depolarising desensitisation weakness.
            </li>
            <li>
              <em>Sugammadex:</em> Can be titrated at any depth of steroidal blockade: routine moderate block reversal at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">2 mg/kg</strong> (TOF count 2), deep block reversal at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">4 mg/kg</strong> (post-tetanic count 1–2), and immediate rescue reversal at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">16 mg/kg</strong> following high-dose rocuronium (1.2 mg/kg).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Target Specificity &amp; Dosing:
          </strong>{' '}
          Candidates were expected to state standard doses (neostigmine 0.05 mg/kg or 2.5–5.0 mg paired with glycopyrrolate 0.5 mg; sugammadex 2–16 mg/kg) and specify that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            neostigmine reverses all competitive non-depolarising blockers
          </strong>
          , whereas{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            sugammadex reverses only aminosteroids
          </strong>{' '}
          (rocuronium &gt; vecuronium &gt;&gt; pancuronium) and is completely ineffective against benzylisoquinoliniums (atracurium, cisatracurium).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          Structure short notes on reversal agents into: Drug Class &amp; Target Specificity, Quantitative Dosing by Block Depth (TOF/PTC), Speed of Onset, Ceiling Effect Limitations, and Key Adverse Reactions.
        </li>
      </ul>
    ),
  },
  {
    id: 'nmb-rev-pyq-oct-2020-q3',
    title: '3. October 2020 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Describe the advantages and the disadvantages of the following drugs to reverse neuromuscular blockade:</p>
        <p className="pl-4">
          a. Neostigmine <em>(5 marks)</em>
        </p>
        <p className="pl-4">
          b. Sugammadex <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>64.3% of candidates passed</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Question Scope Misinterpretation:
          </strong>{' '}
          The prompt explicitly assessed clinical advantages and disadvantages related to clinical application, not basic physicochemical properties or detailed molecular mechanisms; reciting unlinked factual lists did not earn marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Terminology Inaccuracies:
          </strong>{' '}
          Candidates repeatedly wrote &ldquo;depth of anaesthesia&rdquo; when they meant{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">depth of neuromuscular blockade</strong>. Furthermore, candidates displayed significant confusion between{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">TOF count</strong> (number of palpable/visible twitches, 0–4) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">TOF ratio</strong> (amplitude of fourth twitch divided by first twitch). Candidates also used imprecise phrases, such as &ldquo;neostigmine reverses neuromuscular blockade,&rdquo; rather than specifying{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">non-depolarising neuromuscular block</strong>.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Disadvantages of Neostigmine:
          </strong>{' '}
          The ceiling effect (inability to reverse deep block); muscarinic parasympathetic stimulation causing severe sinus bradycardia, nodal rhythms, bronchospasm, and hypersecretion (requiring co-administration with glycopyrrolate); delayed onset (peak effect requires 7–10 minutes); and risk of paradoxical muscle weakness and upper airway collapse if administered after complete spontaneous recovery has occurred.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Advantages of Sugammadex:
          </strong>{' '}
          Reversal of any depth of rocuronium blockade within 2–3 minutes; absence of cholinergic/muscarinic side effects, eliminating the need for antimuscarinics; prevention of postoperative residual curarisation (PORC); and immediate rescue reversal of high-dose rocuronium during RSI emergencies.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When comparing clinical profiles, always use clear comparative headings (Onset, Depth of Block Reversible, Side Effects / Antimuscarinic Need, Residual Weakness Risk, Cost / Contraceptive Warnings). Never conflate TOF count with TOF ratio.
        </li>
      </ul>
    ),
  },
  {
    id: 'nmb-rev-pyq-apr-2021-q5c',
    title: '4. April 2021 — Question 5 (Part c) (Cross-Topic: Anticholinergic Co-Reversal Pharmacology)',
    marksAllocated: (
      <span>
        2 marks <em>(out of 10 marks total; Parts a &amp; b evaluated other autonomic agents)</em>
      </span>
    ),
    questionContent: (
      <p>
        Explain the clinical advantages of glycopyrrolate over atropine during the reversal of neuromuscular blockade.{' '}
        <em>(2 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Extremely poor discriminator: <strong>only 5.71% passed Part a</strong>, and overall performance on the entire question was poor.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dosing Errors:
          </strong>{' '}
          Many candidates either omitted the dose of glycopyrrolate or stated incorrect clinical dosages.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Matching with Neostigmine:
          </strong>{' '}
          Examiners highlighted that very few candidates recognized that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            glycopyrrolate&apos;s onset of action (2–3 minutes, peak 5–10 minutes) closely matches the onset of neostigmine (peak 7–10 minutes)
          </strong>
          . Atropine has an immediate onset (1 minute), which causes early, pronounced tachycardia followed by subsequent bradycardia as atropine wears off while neostigmine is still active.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systemic Advantages:
          </strong>{' '}
          Glycopyrrolate is a synthetic quaternary ammonium compound that does not cross the blood-brain barrier, preventing central anticholinergic syndrome. It produces significantly less tachycardia (making it safer in elderly patients and those with ischemic heart disease) and has superior antisialogogue properties.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          Always highlight the pharmacokinetic onset-matching between neostigmine and glycopyrrolate, and explain why quaternary ammonium structures lack central penetration compared to tertiary amines like atropine.
        </li>
      </ul>
    ),
  },
  {
    id: 'nmb-rev-pyq-apr-2022-q4',
    title: '5. April 2022 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the mechanism of action of anticholinesterase in antagonism of neuromuscular blockade.{' '}
          <em>(2 marks)</em>
        </p>
        <p>
          b) Describe the adverse effects of administering an intravenous dose of neostigmine postoperatively.{' '}
          <em>(8 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>32.8% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Enzyme Kinetics vs. Receptor Blockade (Part a):
          </strong>{' '}
          A common conceptual error was stating that neostigmine directly inhibits a receptor. Neostigmine competitively binds to the esteratic and anionic sites of acetylcholinesterase, forming a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            carbamylated intermediate enzyme complex
          </strong>{' '}
          that is hydrolysed much more slowly than the acetylated complex formed with acetylcholine. This inhibits the breakdown of endogenous acetylcholine, causing it to accumulate at the neuromuscular junction and competitively displace non-depolarising muscle relaxants from post-junctional nicotinic receptors.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Omission of Nicotinic and Systemic Effects (Part b):
          </strong>{' '}
          While candidates recalled common muscarinic side effects, they failed to describe nicotinic effects or structure their answer across physiological systems:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Muscarinic manifestations:</em> Cardiovascular (profound sinus bradycardia, nodal rhythms, AV conduction blocks, QT prolongation, asystole); Respiratory (bronchoconstriction, increased bronchial and salivary secretions); Gastrointestinal (hyperperistalsis, abdominal cramps, nausea, vomiting, increased risk of anastomotic breakdown); Ocular (miosis); Genitourinary (bladder detrusor contraction).
            </li>
            <li>
              <em>Nicotinic manifestations:</em> Skeletal muscle fasciculations, muscle cramping, and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                paradoxical depolarisation/desensitisation muscle weakness
              </strong>{' '}
              when given in excess or in the absence of residual neuromuscular block.
            </li>
            <li>
              <em>Protective Antimuscarinic Co-administration:</em> Examiners awarded marks for highlighting the mandatory co-administration of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">glycopyrrolate</strong> to mitigate muscarinic effects during reversal.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When detailing neostigmine adverse effects, categorize them strictly into{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Muscarinic (organ by organ)</strong> and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Nicotinic (motor end-plate/autonomic ganglia)</strong>, explicitly noting that neostigmine without residual block triggers depolarising muscle weakness.
        </li>
      </ul>
    ),
  },
  {
    id: 'nmb-rev-pyq-oct-2025-q3c',
    title: '6. October 2025 — Question 3 (Part c)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Parts a &amp; b covered general agonist/partial agonist log-dose response curves for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          An experiment is done to determine the effect of reversal agents after 10 minutes of rocuronium (0.6 mg/kg) administration. Draw and explain the changes to the initial log-dose response curve for rocuronium when given with:
        </p>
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
        <strong>50.0% of candidates passed</strong> this question, with a mean score of 4.77 out of 10.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Translating Theory to Clinical Reversal Curves:
          </strong>{' '}
          While candidates successfully drew theoretical agonist/partial agonist curves in Part a, they struggled to apply these pharmacodynamic principles to rocuronium reversal curves.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Neostigmine Curve Changes (Part c.i):
          </strong>{' '}
          Neostigmine acts indirectly by elevating endogenous acetylcholine concentrations at the motor end-plate, which competitively displaces rocuronium from nicotinic receptors. On a log-dose response curve (plotting muscle relaxation on the Y-axis against log concentration of rocuronium on the X-axis), neostigmine behaves as a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            competitive antagonist against rocuronium
          </strong>
          , shifting the curve{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            parallel to the right (increasing <MathTex tex="\text{ED}_{50}" />) while maximal efficacy (<MathTex tex="\text{E}_{\text{max}}" />) remains achievable
          </strong>{' '}
          at higher rocuronium concentrations.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Sugammadex Curve Changes (Part c.ii):
          </strong>{' '}
          Sugammadex directly binds, chelates, and inactivates rocuronium molecules in a 1:1 complex, removing free rocuronium from the plasma and neuromuscular junction. This reduces the effective concentration capable of interacting with the receptor, acting as a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            chemical neutralizer / non-competitive antagonist
          </strong>
          , which{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            depresses maximal efficacy (<MathTex tex="\text{E}_{\text{max}}" />) and flattens the curve downward
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When sketching pharmacodynamic curves for reversal agents, clearly label axes (Log [Rocuronium] on X-axis, % Twitch Depression on Y-axis). Show a parallel rightward shift with preserved <MathTex tex="\text{E}_{\text{max}}" /> for neostigmine (competitive displacement by ACh), and a downward flattened curve with depressed <MathTex tex="\text{E}_{\text{max}}" /> for sugammadex (irreversible chemical encapsulation/neutralization).
        </li>
      </ul>
    ),
  },
];

export function NmbReversalAgentsPyqSection() {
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
    <section id="nmb-rev-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · NMB Reversal Agents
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
