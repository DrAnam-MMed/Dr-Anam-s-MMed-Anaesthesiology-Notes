import React, { useState } from 'react';
import { MathTex } from './MathTex';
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
    id: 'ivf-pyq-oct-2023-q5b',
    title: '1. October 2023 — Question 5 (Part b)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part a evaluated the sites and mechanisms of action of five diuretic classes for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        List the indications of intravenous mannitol. Describe the pharmacodynamic effects of administering 500mls of mannitol 20% intravenously and potential problems.{' '}
        <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        The overall passing rate for Question 5 was <strong>70.2%</strong>, but candidate performance was notably weak in Part (b).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Failure to Use a System-Based Approach:
          </strong>{' '}
          Candidates performed poorly in explaining the systemic pharmacodynamics of rapid, large-volume infusion (500 mL of 20% mannitol = 100 g of mannitol). The examiners explicitly stated that candidates must organize their answers by organ systems:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular, Renal, Central Nervous System, and Metabolic/Electrolytes
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Intravascular Fluid Shift &amp; Circulatory Overload:
          </strong>{' '}
          Candidates frequently failed to describe the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            acute hyperosmolar expansion of the intravascular fluid compartment
          </strong>
          . Mannitol draws water rapidly along osmotic gradients from the intracellular and interstitial compartments into the vascular space, producing transient hypervolemia, increased cardiac preload, and acute left ventricular strain that can precipitate{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            acute pulmonary edema and cardiac failure
          </strong>{' '}
          in patients with borderline myocardial reserve.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Biphasic Electrolyte and Fluid Disturbances:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Initial phase:</em> Rapid fluid shift into the plasma causes{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                acute dilutional hyponatraemia
              </strong>{' '}
              and shifts water out of cells, causing cell shrinkage; this intracellular dehydration drives potassium out of cells, potentially precipitating{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                transient hyperkalaemia
              </strong>
              .
            </li>
            <li>
              <em>Secondary phase:</em> As mannitol is freely filtered at the glomerulus and causes profound osmotic diuresis in the proximal tubule and loop of Henle, water is excreted in excess of sodium, resulting in{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                hypovolaemia, hypernatraemia, hypokalaemia, and metabolic dehydration
              </strong>
              .
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Local and Renal Problems:
          </strong>{' '}
          Candidates failed to note that hypertonic mannitol (approx.{' '}
          <MathTex tex="1100\text{ mOsm/L}" />) acts as a severe{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            chemical tissue irritant
          </strong>
          , causing thrombophlebitis and severe soft tissue necrosis upon extravasation. In high doses or in dehydrated patients, intrarenal vasoconstriction and hyperosmolar tubular swelling can precipitate{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            acute renal failure
          </strong>
          . Rebound intracranial hypertension can also occur if the blood-brain barrier is disrupted.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'ivf-pyq-cross-vd';

export function IntravenousFluidsPyqSection() {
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
    <section id="ivf-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Intravenous Fluids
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
                  <strong className="text-[#D59F0F]">Question:</strong>{' '}
                  {item.questionContent}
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

      {/* Cross-Topic Examination Questions Involving Intravenous Fluid */}
      <div className="space-y-4 pt-2">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          Cross-Topic Examination Questions Involving Intravenous Fluid
        </h5>

        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                1. Low vs. High Volume of Distribution &amp; Colloid Sequestration
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                April 2022, Question 1 (Part b){' '}
                <em>(4 marks; pass rate 73%)</em>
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
                    ? 'Hide Examiner Feedback & Warning'
                    : 'Show Examiner Feedback & Warning'}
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
                    Diet &amp; Question:
                  </strong>{' '}
                  April 2022, Question 1 (Part b) <em>(4 marks; pass rate 73%)</em>
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Examiner Feedback:
                  </strong>{' '}
                  When candidates were asked to explain the physicochemical factors affecting drugs with a{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    low volume of distribution (<MathTex tex="V_d" />)
                  </strong>
                  , the examiners cited{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">Dextran</strong> as the classical model. Dextran represents large, bulky, polar, poorly lipid-soluble macromolecules that cannot cross the intact vascular endothelial barrier, thereby remaining{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    strictly confined to the intravascular plasma fluid compartment
                  </strong>
                  .
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Examiner Warning:
                  </strong>{' '}
                  In October 2024 Question 6(b), examiners cautioned candidates against listing Dextran under antiplatelet drugs without qualification, noting that while dextrans impair platelet aggregation and reduce von Willebrand factor, they are primarily{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    colloid plasma volume expanders
                  </strong>
                  .
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
