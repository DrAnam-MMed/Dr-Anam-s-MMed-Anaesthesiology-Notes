import React, { useState } from 'react';
import { ChevronDown, FileCheck2 } from 'lucide-react';

interface PyqItem {
  id: string;
  title: string;
  marksAllocated: React.ReactNode;
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  reportContent: React.ReactNode;
}

export const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'ad-pyq-oct-2017-q2d',
    title: '1. October 2017 — Question 2 (Part d)',
    marksAllocated: (
      <span>
        <strong>4 marks</strong>{' '}
        <em>
          (Question 2 carried 10 marks total: Part a = 2 marks, Part b = 2 marks, Part c = 2 marks, Part d = 4 marks)
        </em>
        .
      </span>
    ),
    questionContent: (
      <p>
        <em>
          Describe the pharmacological interaction(s) between a monoamine oxidase inhibitor (MAOI) and pethidine.
        </em>
      </p>
    ),
    performance: (
      <span>
        Only <strong>37.5% of candidates passed</strong> this question overall. The examiners specifically noted that candidate knowledge regarding pharmacological interactions was inadequate and contributed to poor performance.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Widespread Sub-standard Performance:</strong> Despite the interaction between MAOIs and pethidine being a classic, frequently asked examination topic, candidate performance on Part (d) was poor.
        </li>
        <li>
          <strong>The Two Distinct Interaction Types:</strong> The examiners emphasized that candidates were expected to classify and explain the interaction into its <strong>two distinct pathophysiological forms</strong>:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <strong>Type 1 (Excitatory form):</strong> Driven by central serotonin excess, manifesting as <strong>Serotonin Syndrome</strong>.
            </li>
            <li>
              <strong>Type 2 (Depressive form):</strong> Driven by hepatic microsomal enzyme inhibition.
            </li>
          </ol>
        </li>
        <li>
          <strong>Omission of Serotonin Syndrome:</strong> Very few candidates explicitly identified or described <strong>serotonin syndrome</strong> in their answers.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'ad-pyq-other-touchpoints';

export function AntidepressantsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const itemIds = [...PYQ_ITEMS.map((item) => item.id), CROSS_TOPIC_ID];
  const allExpanded = itemIds.every((id) => Boolean(openIds[id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const id of itemIds) {
        next[id] = true;
      }
      setOpenIds(next);
    }
  };

  const isTouchpointsOpen = Boolean(openIds[CROSS_TOPIC_ID]);

  return (
    <section id="ad-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Antidepressants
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

        {/* Important Antidepressant Touchpoints in Other Conjoint SAQs */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                Important Antidepressant Touchpoints in Other Conjoint SAQs
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Apr 2015 · Oct 2017 · Apr 2021 · Oct 2021
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              While no other dedicated essay has been set purely on antidepressants, examiners expect candidates to cite antidepressant pharmacology across other core SAQs:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem(CROSS_TOPIC_ID)}
                aria-expanded={isTouchpointsOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isTouchpointsOpen
                    ? 'Hide Cross-Topic SAQ Answers & Examiners’ Expectations'
                    : 'Show Cross-Topic SAQ Answers & Examiners’ Expectations'}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isTouchpointsOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {isTouchpointsOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
              <div className="text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                <ol className="list-decimal pl-5 space-y-4">
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      Suxamethonium Apnoea (October 2017, Question 4a):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        When listing acquired causes of prolonged neuromuscular blockade, candidates must identify that <strong>MAOIs (e.g., phenelzine) inhibit plasma butyrylcholinesterase (pseudocholinesterase)</strong> activity, decreasing the metabolic rate of suxamethonium and precipitating prolonged apnoea.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      Sympathomimetic Selection &amp; Vasopressor Management (April 2015, Question 6a; April 2021, Question 4a):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                      <li>
                        Patients taking <strong>MAOIs</strong> or <strong>TCAs</strong> exhibit heightened sensitivity to sympathomimetics due to the accumulation of presynaptic noradrenaline stores.
                      </li>
                      <li>
                        <strong>Indirect-acting sympathomimetics (e.g., ephedrine)</strong> stimulate the release of these expanded vesicular stores, potentially precipitating a hyperadrenergic hypertensive crisis, tachyarrhythmias, or intracranial haemorrhage.
                      </li>
                      <li>
                        <strong>Direct-acting sympathomimetics (e.g., phenylephrine, noradrenaline)</strong> must be titrated with extreme caution at lower initial doses due to denervation-type receptor upregulation and the loss of physiological reuptake mechanisms.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      Complex Anti-emetic Interactions (October 2021, Question 5b):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        Antidepressants (such as SSRIs or TCAs) interact significantly with <strong>metoclopramide</strong>. Co-administration can increase extrapyramidal symptoms or trigger neuroleptic malignant syndrome / serotonergic toxicity via multi-receptor pathway interference.
                      </li>
                    </ul>
                  </li>
                </ol>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
