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
  candidatePerformance: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'antithy-pyq-apr-2014-q6',
    title: 'April 2014 – Question 6',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Outline the potential advantages and disadvantages of perioperative beta-blockade. <em>(10 marks)</em>
      </p>
    ),
    candidatePerformance: (
      <span>
        The passing rate for this question was only <strong>39%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Thyroid Application Omission:</strong> While candidates generally identified classic cardiovascular indications (antihypertensive and antiarrhythmic effects), examiners specifically noted that{' '}
          <strong>bonus marks were awarded for citing the anti-hyperthyroidism / thyrotoxicosis effects of beta-blockers</strong>. Almost no candidates covered this comprehensively.
        </li>
        <li>
          <strong>Required Mechanistic Detail:</strong> In thyrotoxicosis and impending thyroid storm, non-selective <MathTex tex="\beta" />-blockers (particularly <strong>propranolol</strong>) antagonize peripheral adrenoceptors to control hyperadrenergic symptoms (tachycardia, tremor, dysrhythmias) and partially inhibit the peripheral monodeiodination of thyroxine (<MathTex tex="\text{T}_4" />) to active triiodothyronine (<MathTex tex="\text{T}_3" />).
        </li>
        <li>
          <strong>General Pitfalls:</strong> Candidates wrote lengthy pharmacokinetic descriptions rather than balancing clinical advantages against disadvantages, and answered in a superficial final-exam style with insufficient primary pharmacological depth.
        </li>
      </ul>
    ),
  },
  {
    id: 'antithy-pyq-oct-2016-q5',
    title: 'October 2016 – Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a: 2 marks, Part b: 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1.5">
        <p>
          a) Describe the mechanisms of action of steroids. <em>(2 marks)</em>
        </p>
        <p>
          b) List and briefly describe the clinical use of glucocorticoids, with appropriate examples, in your daily anaesthesia practice. <em>(8 marks)</em>
        </p>
      </div>
    ),
    candidatePerformance: (
      <span>
        Extremely poor, with an overall pass rate of only <strong>3.4%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Indication in Thyrotoxic Crisis:</strong> When listing clinical indications and justifications for perioperative glucocorticoids,{' '}
          <strong>bonus marks were given for citing the use of glucocorticoids in thyrotoxicosis / thyroid storm</strong>.
        </li>
        <li>
          <strong>Pharmacological Mechanism in Thyroid Disease:</strong> High-dose glucocorticoids (e.g., IV hydrocortisone or dexamethasone) acutely inhibit thyroid hormone synthesis, block colloid hormone release, and, like propranolol, inhibit peripheral conversion of <MathTex tex="\text{T}_4" /> to active <MathTex tex="\text{T}_3" />, while treating relative adrenal insufficiency provoked by severe thyrotoxicosis.
        </li>
        <li>
          <strong>General Pitfalls:</strong> Most candidates failed to explain standard drug dosages and clinical indications, focusing instead on inappropriate indications, general adverse effects, or physiological background rather than clinical anaesthetic practice.
        </li>
      </ul>
    ),
  },
  {
    id: 'antithy-pyq-oct-2013-q4b',
    title: 'October 2013 – Question 4 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a covered antiarrhythmic classification for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Discuss the effect of Amiodarone. <em>(5 marks)</em>
      </p>
    ),
    candidatePerformance: <span>68% of candidates passed this question.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Systematic Adverse Effect Profiling:</strong> Examiners awarded the highest marks to candidates who organized their discussion of amiodarone’s adverse effects systematically by organ system: cardiovascular, pulmonary, hepatic, ocular, skin, and <strong>thyroid</strong>.
        </li>
        <li>
          <strong>Thyroid Endocrine Pathophysiology:</strong> Amiodarone is structurally related to thyroxine and contains approximately 37% iodine by weight. Candidates were expected to understand its dual endocrine toxicity:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Amiodarone-induced hypothyroidism (AIH):</em> Secondary to the Wolff-Chaikoff effect (inhibition of thyroid organification and hormone synthesis due to a large iodine load) in patients unable to escape the autoregulatory block.
            </li>
            <li>
              <em>Amiodarone-induced thyrotoxicosis (AIT):</em> Type 1 (iodine-induced hyperthyroidism / Jod-Basedow phenomenon in subclinical autonomous goitre) versus Type 2 (destructive drug-induced thyroiditis causing unregulated release of stored thyroid hormones into the circulation).
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
  {
    id: 'antithy-pyq-apr-2022-q1b',
    title: 'April 2022 – Question 1 (Part b)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Part a evaluated the definition of <MathTex tex="V_d" /> for 1 mark, and Part c covered obesity pharmacokinetics for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Briefly explain the physicochemical factors that affect the distribution of drugs with: i. low volume of distribution. ii. high volume of distribution. Provide examples for your explanation. <em>(4 marks)</em>
      </p>
    ),
    candidatePerformance: <span>73% of candidates passed this question overall.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Tissue Sequestration Mechanics:</strong> For drugs with an exceptionally high volume of distribution (<MathTex tex="V_d" />), examiners expected candidates to highlight that extensive tissue sequestration drives plasma concentrations to very low levels.
        </li>
        <li>
          <strong>The Thyroid Reservoir:</strong> Alongside amiodarone sequestration in adipose tissue and tetracyclines in bone,{' '}
          <strong>iodine sequestration and active transport into the thyroid gland</strong> was explicitly cited as an expected clinical example of tissue trapping that expands apparent volume of distribution.
        </li>
      </ul>
    ),
  },
];

export function AntithyroidsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = PYQ_ITEMS.map((item) => item.id);
  const allExpanded = allKeys.every((id) => Boolean(openIds[id]));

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
    <div className="space-y-6">
      <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA] space-y-2">
        <p>
          A thorough review of all past year examination papers from October 2013 through April 2026 confirms that{' '}
          <strong>there has never been a dedicated Short Answer Question (SAQ) set specifically on conventional antithyroid drugs</strong>
        </p>
        <p>
          However, examiners have repeatedly tested pharmacological agents that modify thyroid physiology or are indicated in the perioperative management of thyrotoxicosis and thyroid storm within broader questions.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
          Past Year Conjoint Examination Touchpoints on Thyroid Pharmacotherapy
        </h5>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3.5 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse All Reports' : 'Expand All Reports'}
        </button>
      </div>

      <div className="space-y-5">
        {PYQ_ITEMS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden"
            >
              {/* Question Header & Stem */}
              <div className="p-5 sm:p-6 space-y-4">
                <h6 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/20 pb-2.5">
                  {item.title}
                </h6>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Marks allocated:</strong>{' '}
                    <span className="text-[#231F20] dark:text-[#E6E2DA]">{item.marksAllocated}</span>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1.5 pl-4 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Candidate Performance:</strong>{' '}
                    <span className="text-[#231F20] dark:text-[#E6E2DA]">{item.candidatePerformance}</span>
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

              {/* Collapsible Examiners' Report Summary & Critical Takeaways */}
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
    </div>
  );
}
