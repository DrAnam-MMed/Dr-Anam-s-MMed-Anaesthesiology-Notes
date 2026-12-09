import React, { useState } from 'react';
import { MathTex } from './MathTex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

interface PyqItem {
  id: string;
  title: string;
  marksAllocated: React.ReactNode;
  questionContent: React.ReactNode;
  candidatePerformance: React.ReactNode;
  reportContent: React.ReactNode;
}

export const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'diu-pyq-oct-2017-q6b',
    title: '1. October 2017 — Question 6 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated drugs commonly used to treat acute exacerbations of bronchial asthma for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Draw the nephron and:</p>
        <ul className="list-none pl-4 space-y-1">
          <li>i. label the site(s) of action of drugs that induce diuresis.</li>
          <li>
            ii. indicates on the drawing, the mechanism of action for each of the diuretics. <em>(5 marks)</em>
          </li>
        </ul>
      </div>
    ),
    candidatePerformance: <span>77.50% of candidates passed Question 6 overall.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Nephron Localization Errors:</strong> While this section was answered well by the majority of candidates, several candidates made the fundamental anatomical and pharmacological mistake of stating that the{' '}
          <strong>site of action of osmotic diuretics is at the glomerulus</strong>. In clinical pharmacology, osmotic diuretics (such as mannitol) are freely filtered at the glomerulus and exert their primary action within the tubular lumen—predominantly at the proximal convoluted tubule and the descending limb of the loop of Henle—where they extract water along osmotic gradients.
        </li>
        <li>
          <strong>Imprecise Molecular Mechanisms:</strong> Marks were lost when candidates failed to state the precise ion co-transporters, channels, or biochemical cascades:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Carbonic Anhydrase Inhibitors (e.g., Acetazolamide):</em> Candidates failed to explain the inhibition of luminal and intracellular carbonic anhydrase enzyme leading to impaired{' '}
              <strong>
                bicarbonate (<MathTex tex="\text{HCO}_3^-" /> and <MathTex tex="\text{H}^+" />) reabsorption
              </strong>{' '}
              in the proximal convoluted tubule.
            </li>
            <li>
              <em>Loop Diuretics (e.g., Furosemide):</em> Candidates were unable to name the exact co-transporter—the{' '}
              <strong>
                <MathTex tex="\text{Na}^+\text{-}\text{K}^+\text{-}2\text{Cl}^-" /> cotransporter (NKCC2)
              </strong>{' '}
              on the apical membrane of the thick ascending limb of the loop of Henle.
            </li>
            <li>
              <em>Thiazide Diuretics (e.g., Hydrochlorothiazide, Indapamide):</em> Candidates failed to correctly name the{' '}
              <strong>
                <MathTex tex="\text{Na}^+\text{-}\text{Cl}^-" /> cotransporter (NCC)
              </strong>{' '}
              located in the early distal convoluted tubule.
            </li>
            <li>
              <em>Potassium-Sparing Diuretics:</em> Candidates showed confusion regarding their distinct mechanisms, failing to separate{' '}
              <strong>direct epithelial sodium channel (ENaC) blockers</strong> (amiloride, triamterene) from{' '}
              <strong>competitive intracellular aldosterone receptor antagonists</strong> (spironolactone, eplerenone) in the late distal tubule and cortical collecting duct.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'diu-pyq-oct-2023-q5',
    title: '2. October 2023 — Question 5',
    marksAllocated: (
      <span>
        Part a: 5 marks · Part b: 5 marks <em>(Total: 10 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1.5">
        <p>
          a) Describe the site and mechanism of action of five different classes of diuretics. Provide one example in each class. <em>(5 marks)</em>
        </p>
        <p>
          b) List the indications of intravenous mannitol. Describe the pharmacodynamic effects of administering 500mls of mannitol 20% intravenously and potential problems. <em>(5 marks)</em>
        </p>
      </div>
    ),
    candidatePerformance: (
      <span>
        The passing rate for this question was <strong>70.2%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Part a (Classes, Sites &amp; Mechanisms of Diuretics):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Candidates generally demonstrated adequate basic recall. The six recognized classes cited were:{' '}
              <strong>
                loop diuretics, thiazides, osmotic diuretics, potassium-sparing diuretics (ENaC blockers), aldosterone antagonists, and carbonic anhydrase inhibitors
              </strong>
              .
            </li>
            <li>
              Candidates lost marks due to poor precision and confusion between the{' '}
              <strong>drug group classification and its corresponding molecular mechanism of action</strong>.
            </li>
            <li>
              <em>Examiners&apos; Strategic Recommendation:</em> The examiners explicitly recommended that candidates structure this question using a clearly defined layout (or an annotated nephron diagram) detailing four components for each class: (1) Drug Class, (2) Representative Clinical Example, (3) Exact Anatomical Site on the Nephron, and (4) Molecular Mechanism of Action.
            </li>
          </ul>
        </li>
        <li>
          <strong>Part b (Intravenous Mannitol Pharmacology &amp; Toxicity):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Candidates performed poorly in explaining the{' '}
              <strong>pharmacodynamic effects of administering a large volume (500 mL of 20% mannitol)</strong>.
            </li>
            <li>
              <em>System-Based Structuring Missing:</em> The examiners emphasized that candidates must organize the systemic consequences by organ systems (Cardiovascular, Renal, Central Nervous System, and Metabolic/Electrolytes).
            </li>
            <li>
              <em>Critical High-Yield Omissions:</em>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Cardiovascular &amp; Volume Overload:</strong> Candidates failed to clearly describe the{' '}
                  <strong>biphasic volume profile</strong>: the initial rapid hyperosmolar expansion of intravascular volume causing acute circulatory overload, left ventricular strain, and pulmonary edema in patients with borderline cardiac function, followed by hypovolemia as diuresis progresses.
                </li>
                <li>
                  <strong>Electrolyte Disturbances:</strong> Initial transient dilutional hyponatremia and hyperkalemia (extracellular fluid expansion and cell shrinkage driving intracellular <MathTex tex="\text{K}^+" /> outward), followed by hypokalemia, hypernatremia, and dehydration secondary to free water excretion.
                </li>
                <li>
                  <strong>Adverse Problems:</strong> Severe tissue necrosis and irritation upon extravasation, acute renal failure (from intrarenal vasoconstriction or volume depletion), and rebound intracranial hypertension.
                </li>
              </ul>
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

export function DiureticsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [...PYQ_ITEMS.map((item) => item.id), 'diu-pyq-cross-topic'];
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

  const isCrossTopicOpen = Boolean(openIds['diu-pyq-cross-topic']);

  return (
    <section id="diu-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Diuretics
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
              {/* Question Header & Stem */}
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
                    {item.candidatePerformance}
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

        {/* High-Yield Cross-Topic Touchpoints for Diuretics in Conjoint SAQs */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                High-Yield Cross-Topic Touchpoints for Diuretics in Conjoint SAQs
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2015 · Apr 2017 · Oct 2019 · Oct 2024 · Oct 2025
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              In addition to dedicated questions on renal diuretics, the examiners frequently test diuretic pharmacology across other written examination topics:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem('diu-pyq-cross-topic')}
                aria-expanded={isCrossTopicOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isCrossTopicOpen
                    ? 'Hide Cross-Topic Touchpoints & Critical Feedback'
                    : 'Show Cross-Topic Touchpoints & Critical Feedback'}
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
              <div className="text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                <ul className="list-disc pl-5 space-y-4">
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2024 – Question 5 (Part a):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Clinical Management of Intraoperative Hypertensive Crisis:</em> Candidates were evaluated on classes of drugs used in acute hypertensive crises. The examiners highlighted that{' '}
                        <strong>
                          diuretics like furosemide are not indicated for the primary management of an acute intraoperative hypertensive crisis
                        </strong>
                        , as their clinical role is directed toward controlling intravascular fluid volume and fluid balance rather than acute arterial vasodilation.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      April 2017 – Question 6:
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Acute Management of Hypertension in Pregnancy:</em> Candidates were asked to evaluate drugs used for severe hypertension in pregnancy. Examiners noted that{' '}
                        <strong>
                          furosemide is unsuitable for routine blood pressure reduction in pre-eclampsia
                        </strong>{' '}
                        because it further depletes the already contracted intravascular volume and compromises uteroplacental blood flow; its use is strictly reserved for pre-eclamptic patients who develop{' '}
                        <strong>acute pulmonary edema</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2015 – Question 5 (Part B) &amp; October 2019 – Question 2:
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Interactions Prolonging Neuromuscular Blockade:</em> When evaluating drug interactions that potentiate or prolong non-depolarizing neuromuscular blocking agents (NDMBAs), candidates are expected to identify{' '}
                        <strong>diuretics</strong>. The mechanism involves diuretic-induced{' '}
                        <strong>hypokalemia and hypomagnesemia</strong>, which hyperpolarizes the resting motor end-plate membrane and decreases acetylcholine release, enhancing neuromuscular blockade.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2025 – Question 6:
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Novel Glucose-Regulating Drugs (SGLT2 Inhibitors):</em> Candidates were examined on the pharmacodynamics of SGLT2 inhibitors (empagliflozin, dapagliflozin). Examiners required candidates to explain their secondary action as{' '}
                        <strong>osmotic diuretics</strong>—by inhibiting sodium and glucose reabsorption in the S1 segment of the proximal convoluted tubule, they induce osmotic diuresis and natriuresis, lowering blood pressure and providing cardiovascular and renal protection.
                      </li>
                    </ul>
                  </li>
                </ul>
              </div>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
