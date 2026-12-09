import React, { useState } from 'react';
import { ChevronDown, FileCheck2 } from 'lucide-react';
import { MathTex } from './MathTex';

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
    id: 'dp-pyq-oct-2024-q1',
    title: '1. October 2024 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the various methods that allow a drug to cross the cell membrane. Give one example for each method.{' '}
          <em>(5 marks)</em>
        </p>
        <p>
          b) Discuss the factors that influence the rate of diffusion of a molecule.{' '}
          <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>56.9% of candidates passed</strong> this question (mean score: 5.40/10; median: 5.70/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Core Misinterpretation in Part (a):
          </strong>{' '}
          Although most candidates demonstrated adequate recall and structured their answers well using numbered or bulleted lists, some candidates misread the prompt and described{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            receptor-mediated mechanisms of drug action
          </strong>{' '}
          rather than the physical methods by which drugs cross the cell membrane.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Value of Schematic Diagrams:
          </strong>{' '}
          Examiners specifically noted that drawing a simple, clearly labeled diagram illustrating{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            active and passive transport
          </strong>{' '}
          helps display the salient components and secure higher marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Fick&rsquo;s vs. Graham&rsquo;s Law Gap in Part (b):
          </strong>{' '}
          Part (b) was generally well answered and rescued the overall score for candidates who misunderstood Part (a). However, while most candidates cited either{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Fick&rsquo;s law</strong> or{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Graham&rsquo;s law</strong>,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            not a single candidate mentioned both
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&rsquo;s Exam Strategy:
          </strong>{' '}
          This is a pure foundational recall question drawn directly from Chapter 1 of{' '}
          <em>Pharmacology for Anaesthesia and Intensive Care</em> (Peck &amp; Harris). To score full marks, systematically list every transport mechanism (passive diffusion, facilitated diffusion, active transport, filtration, and pinocytosis/endocytosis) with one concrete anaesthetic example each, and explicitly integrate both Fick&rsquo;s law of diffusion and Graham&rsquo;s law of effusion when discussing diffusion rates.
        </li>
      </ul>
    ),
  },
];

const RELATED_PYQ_ITEMS: PyqItem[] = [
  {
    id: 'dp-pyq-oct-2014-q1',
    title: '2. October 2014 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline, with examples the physicochemical factors affecting drug distribution.{' '}
          <em>(6 marks)</em>
        </p>
        <p>
          b) Discuss the distribution of drugs across the blood brain barrier.{' '}
          <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>75% of candidates passed</strong> this question (highest mark: 7.5/10; lowest mark: 3/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Strict Scope in Part (a):
          </strong>{' '}
          Candidates covered physicochemical properties well with good examples, but those who included{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&rsquo;s Law of Diffusion
          </strong>
          , drug formulation, or regional blood flow earned{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">no marks</strong> because the question strictly asked for physicochemical properties of the drug.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Membrane Transport Across the Blood-Brain Barrier (Part b):
          </strong>{' '}
          Candidates performed worse on Part (b). Very few mentioned{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            active transport and facilitated diffusion
          </strong>{' '}
          as prominent mechanisms of molecular transfer across the blood-brain barrier (BBB), even though many recognized the impact of a disrupted BBB.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Critical Omissions &amp; Misconceptions:
          </strong>{' '}
          No candidate identified that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            cerebral blood flow is the limiting factor for the transfer of lipid-soluble drugs
          </strong>
          , nor did any mention that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            increasing the dose of hydrophilic drugs can improve their transport across the BBB
          </strong>
          . Additionally, a few candidates erroneously implied that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            mannitol requires a disrupted BBB
          </strong>{' '}
          to exert its osmotic effect.
        </li>
      </ul>
    ),
  },
  {
    id: 'dp-pyq-apr-2016-q1b',
    title: '3. April 2016 — Question 1 (Part b)',
    marksAllocated: (
      <span>
        7 marks{' '}
        <em>
          (out of 10 marks total; Part a defined bioavailability and its measurement for 3 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        b) With regards to the oral route, describe factors that determine the drug fraction reaching systemic circulation.{' '}
        <em>(7 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>47% of candidates passed</strong> Question 1 overall (highest mark: 8.25/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Gastric Mucosal Diffusion &amp; Ionization:
          </strong>{' '}
          Uptake across the gastrointestinal mucosa follows{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&rsquo;s law of diffusion
          </strong>{' '}
          (surface area, drug solubility, barrier thickness, concentration gradient, and molecular weight, with MW &lt; 1000 Da favoring diffusion). Crucially,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            only un-ionized drugs cross lipid membranes readily
          </strong>
          : weak acids (e.g., aspirin) remain un-ionized in acidic gastric juice and are absorbed rapidly in the stomach, whereas weak bases (e.g., propranolol) are ionized in the stomach (reduced uptake) and become relatively un-ionized in the duodenum (increased uptake).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Missing Elements:
          </strong>{' '}
          Many candidates described gastrointestinal absorption via Fick&rsquo;s law but omitted{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">first-pass metabolism</strong>{' '}
          (at both the gut wall and via the portal vein in the liver) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">patient characteristics</strong>{' '}
          (mucosal blood flow, vomiting, malabsorption syndromes, and gastric stasis, which carry 2 marks).
        </li>
      </ul>
    ),
  },
  {
    id: 'dp-pyq-apr-2018-q1bc',
    title: '4. April 2018 — Question 1 (Parts b & c)',
    marksAllocated: (
      <span>
        6 marks{' '}
        <em>
          (Part b = 4 marks, Part c = 2 marks; out of 10 marks total; Part a evaluated physiological changes in pregnancy affecting ADME for 4 marks)
        </em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          b) What factors determine the transfer of drugs across the placenta?{' '}
          <em>(4 marks)</em>
        </p>
        <p>
          c) How do these factors explain the adverse effects of pethidine and local anaesthetics on the foetus when administered during labour?{' '}
          <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>60.9% of candidates passed</strong> Question 1 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Beyond Listing Fick&rsquo;s Law Variables (Part b):
          </strong>{' '}
          While Part (b) was generally well answered, some candidates merely listed the variables in{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&rsquo;s law of diffusion
          </strong>{' '}
          without explaining <em>how</em> each variable influences the rate of placental drug transfer.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Placental Ion Trapping vs. Lipid Solubility (Part c):
          </strong>{' '}
          Part (c) was poorly answered. Most candidates grouped pethidine and local anaesthetics together under{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ion trapping</strong>; only a few specifically noted that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            pethidine&rsquo;s high lipid solubility
          </strong>{' '}
          permits significant transfer across the placenta and leads to fetal accumulation of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">norpethidine</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'dp-pyq-oct-2022-q1b',
    title: '5. October 2022 — Question 1 (Part b)',
    marksAllocated: (
      <span>
        2 marks{' '}
        <em>
          (out of 10 marks total; Part a compared transdermal vs. oral routes for 3 marks; Part c covered ligand-gated ion channels for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        b) Outline the factors affecting transdermal drug absorption.{' '}
        <em>(2 marks)</em>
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
            Stratum Corneum Penetration vs. Equation Recitation:
          </strong>{' '}
          Most candidates stated{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&rsquo;s law of diffusion
          </strong>{' '}
          and discussed ways to improve absorption by modifying variables in the equation, which was not required by the prompt.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Missed Mechanisms:
          </strong>{' '}
          Only a few candidates explained how the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            concentration gradient between the skin and systemic circulation
          </strong>{' '}
          drives penetration across the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">stratum corneum</strong>, and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            none mentioned the &ldquo;diffusion shunt&rdquo;
          </strong>{' '}
          (drug absorption along sweat ducts and hair follicles).
        </li>
      </ul>
    ),
  },
  {
    id: 'dp-pyq-apr-2025-q1a',
    title: '6. April 2025 — Question 1 (Part a)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part b covered advantages and disadvantages of transdermal delivery for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        a) Discuss the factors determining the absorption of drugs via the transdermal route.{' '}
        <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Most candidates achieved only <strong>borderline passing marks</strong> around the 81.3% threshold, lacking postgraduate depth.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Superficial Use of Fick&rsquo;s Law:
          </strong>{' '}
          Although most candidates successfully stated{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&rsquo;s law of diffusion
          </strong>
          , they gave superficial lists (e.g., surface area, concentration gradient) without explaining the mechanistic relationships or clinical implications.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Ionization &amp; Enhancement Gaps:
          </strong>{' '}
          Explanations of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            lipid solubility, <MathTex tex="\text{p}K_a" />, ionization state, tissue pH, local blood supply, and pharmaceutical additives
          </strong>{' '}
          (such as adrenaline or sodium bicarbonate) were particularly weak. Modern transdermal enhancement techniques&mdash;such as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            microneedles, iontophoresis, and electroporation
          </strong>
          &mdash;were rarely mentioned.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'dp-pyq-cross-topic';

export function DrugPassagesPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [
    ...PYQ_ITEMS.map((item) => item.id),
    ...RELATED_PYQ_ITEMS.map((item) => item.id),
    CROSS_TOPIC_ID,
  ];
  const allExpanded = allKeys.every((id) => openIds[id]);
  const isCrossTopicOpen = Boolean(openIds[CROSS_TOPIC_ID]);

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

  const renderPyqCard = (item: PyqItem) => {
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
  };

  return (
    <section id="dp-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive &middot; Drug Passages Across Cell Membrane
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

      {/* Primary Question */}
      <div className="space-y-6">{PYQ_ITEMS.map(renderPyqCard)}</div>

      {/* Related Past-Year Questions */}
      <div className="space-y-4 pt-2">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          Related Past-Year Questions on Drug Passage Across Biological Membranes &amp; Barriers
        </h5>
        <div className="space-y-6">{RELATED_PYQ_ITEMS.map(renderPyqCard)}</div>
      </div>

      {/* High-Yield Cross-Topic Touchpoints */}
      <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
        <div className="p-5 sm:p-6 space-y-4">
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
            <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
              High-Yield Cross-Topic Examination Touchpoints on Membrane Passage
            </h5>
            <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
              Oct 2016 &middot; Oct 2020 &middot; Apr 2022 &middot; Apr 2025 &middot; Oct 2025
            </span>
          </div>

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
                  Lipid Diffusion of Intracellular Drugs (October 2016 &ndash; Question 5a):
                </strong>{' '}
                Only 3.4% of candidates passed this question on steroids. Examiners required candidates to state explicitly that{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  steroid molecules diffuse directly across the cell membrane
                </strong>{' '}
                of target cells to bind cytoplasmic receptors before translocating to the nucleus.
              </li>
              <li>
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  Fick&rsquo;s Law in Local Anaesthetic Onset (October 2020 &ndash; Question 4a):
                </strong>{' '}
                When explaining the speed of onset and potency of ropivacaine, examiners required candidates to explain{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  Fick&rsquo;s law of diffusion
                </strong>{' '}
                and compare ropivacaine&rsquo;s physicochemical properties against lignocaine.
              </li>
              <li>
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  Ion Trapping Across Membranes (April 2022 &ndash; Question 5a &amp; 5b; April 2025 &ndash; Question 3c):
                </strong>{' '}
                Examiners repeatedly test{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  <MathTex tex="\text{p}K_a" /> and ionization-dependent membrane trapping
                </strong>
                . In April 2022, candidates had to explain how a lower fetal pH causes local anaesthetics crossing the placenta to ionize and become{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  trapped in the fetal circulation
                </strong>
                . In April 2025, candidates had to explain how{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  acidosis promotes ion trapping of bupivacaine within cardiac myocytes
                </strong>{' '}
                during local anaesthetic systemic toxicity (LAST).
              </li>
              <li>
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  Diffusion-Limited vs. Perfusion-Limited Onset (October 2025 &ndash; Question 4b):
                </strong>{' '}
                When asked about factors determining the onset of non-depolarising muscle relaxants (NDMRs), examiners noted that invoking{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  Fick&rsquo;s law of diffusion
                </strong>{' '}
                is only partly relevant because highly ionized quaternary ammonium compounds are{' '}
                <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                  perfusion-limited rather than diffusion-limited
                </strong>
                , making dose, potency, cardiac output, and muscle blood flow the primary determinants.
              </li>
            </ul>
          </div>
        )}
      </article>
    </section>
  );
}
