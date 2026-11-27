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
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'aa-pyq-oct-2013-q4',
    title: 'A. October 2013 — Question 4',
    questionContent: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          (a) Classify anti-arrhythmic drugs according to their mode of action and give examples. <em>(5 marks)</em>
        </li>
        <li>
          (b) Discuss the effect of Amiodarone. <em>(5 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        Pass rate: <strong>68%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Most candidates who passed utilized the <strong>Singh Vaughan-Williams classification</strong>.
        </li>
        <li>
          Candidates who classified drugs purely by clinical indications (e.g., supraventricular tachycardias vs. ventricular tachycardias) were accepted, but frequently <strong>omitted major groups, particularly Class 1 agents</strong>.
        </li>
        <li>
          Bonus marks were awarded for discussing <strong>miscellaneous agents excluded from the original classification (e.g., digoxin, adenosine, magnesium)</strong>.
        </li>
        <li>
          High-scoring candidates addressed the adverse effect profile of amiodarone <strong>systematically by organ systems</strong>: cardiovascular, pulmonary, hepatic, ocular, thyroid, dermatological, and critical drug interactions.
        </li>
      </ul>
    ),
  },
  {
    id: 'aa-pyq-oct-2016-q4',
    title: 'B. October 2016 — Question 4',
    questionContent: (
      <ul className="list-disc pl-5 space-y-1">
        <li>(a) Describe the Vaughan-Williams classification of anti-arrhythmic drugs giving examples.</li>
        <li>(b) Outline the limitations of the Vaughan-Williams classification.</li>
        <li>(c) List anti-arrhythmic drugs not included in the original Vaughan-Williams classification.</li>
      </ul>
    ),
    performance: (
      <span>
        Candidate cohort <MathTex tex="n = 115" />.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Common candidate errors included <strong>misclassifying drugs into incorrect groups, spelling errors</strong>, and providing superficial explanations of mechanisms.
        </li>
        <li>
          High marks were awarded for identifying key <strong>limitations of the classification</strong>:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              Multiple electrophysiological actions spanning several classes within a single molecule (e.g., amiodarone exhibits Classes I, II, III, and IV actions; sotalol exhibits Classes II and III).
            </li>
            <li>
              Marked heterogeneity within a single class (e.g., Class Ia, Ib, and Ic exert drastically different effects on action potential duration and binding kinetics).
            </li>
            <li>Failure to link to anatomical origins or acute clinical utility.</li>
          </ol>
        </li>
        <li>
          Most candidates successfully listed the <strong>unclassified drugs</strong>: adenosine, digoxin, and magnesium sulphate.
        </li>
      </ul>
    ),
  },
  {
    id: 'aa-pyq-oct-2019-q6',
    title: 'C. October 2019 — Question 6',
    questionContent: (
      <ul className="list-disc pl-5 space-y-1">
        <li>
          (a) Describe the mechanisms of action and side effects of these drugs: acetylcholine at cardiac muscarinic receptors, digoxin, amiodarone.
        </li>
        <li>(b) List other antiarrhythmics.</li>
      </ul>
    ),
    performance: (
      <span>
        Overall pass rate: <strong>77.32%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Full marks required explicitly correlating the drug&apos;s molecular action with its <strong>effects on cardiac action potentials and macroscopic cardiac pump/conduction function</strong>.
        </li>
        <li>
          Elaborations on digoxin toxicity or drug interactions were rejected when specific adverse effects were demanded.
        </li>
        <li>
          A critical conceptual failure: candidates asserted that digoxin causes hypokalaemia; <strong>digoxin inhibits the <MathTex tex="\text{Na}^+/\text{K}^+" />-ATPase pump, resulting in hyperkalaemia, whereas pre-existing hypokalaemia sensitizes the myocardium to digoxin toxicity</strong>.
        </li>
        <li>
          In part (b), candidates forfeited marks by redundantly re-listing amiodarone or digoxin despite the prompt stating &ldquo;other&rdquo; antiarrhythmics, or inappropriately suggesting lignocaine for supraventricular arrhythmias (lignocaine is indicated exclusively for ventricular arrhythmias).
        </li>
      </ul>
    ),
  },
  {
    id: 'aa-pyq-apr-2026-q5',
    title: 'D. April 2026 — Question 5',
    questionContent: (
      <div className="space-y-1.5">
        <p>
          Compare and contrast the pharmacological mechanisms by which intravenous adenosine and amiodarone terminate tachyarrhythmias with respect to:
        </p>
        <ul className="list-disc pl-5 space-y-1">
          <li>
            (a) Primary site of action in the heart <em>(1 mark)</em>.
          </li>
          <li>
            (b) Mechanism of action and ion channel effects <em>(3 marks)</em>.
          </li>
          <li>
            (c) Cardiac electrophysiological consequences and ECG changes <em>(4 marks)</em>.
          </li>
          <li>
            (d) Outline the differences in the onset and duration of antiarrhythmic action of both drugs <em>(2 marks)</em>.
          </li>
        </ul>
      </div>
    ),
    performance: (
      <span>
        Pass rate: <strong>38.5%</strong>; Mean mark: <strong>4.54 / 10</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          This was an exacting discriminator question. Weaker candidates focused purely on differences, completely omitting <strong>pharmacodynamic similarities (e.g., both depress AV nodal conduction and slow SA nodal automaticity)</strong>.
        </li>
        <li>
          Severe mechanistic imprecision: candidates failed to distinguish <strong>ion influx from efflux</strong>, <strong>receptor agonism from antagonism</strong>, and <strong>voltage-gated ion channel blockade from G-protein receptor-mediated downstream channel modulation</strong>.
        </li>
        <li>
          Candidates interchanged <strong>depolarization and repolarization</strong>, or wrote vague statements like &ldquo;acts on potassium channels&rdquo; without stating channel blockade, or referenced non-existent &ldquo;calcium receptors&rdquo;.
        </li>
        <li>
          On ECG manifestations, candidates failed to emphasize the <strong>transient nature of adenosine-induced conduction blocks and sinus arrest (<MathTex tex="<30\text{ seconds}" />)</strong> versus the <strong>prolonged, structural ECG changes of amiodarone (QTc prolongation, T-wave flattening)</strong>.
        </li>
      </ul>
    ),
  },
];

export function AntiarrhythmicsPyqSection() {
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
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
          Past Year Conjoint Examination Questions on Antiarrhythmics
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
              <div className="p-5 sm:p-6 space-y-4">
                <h6 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/20 pb-2.5">
                  {item.title}
                </h6>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1.5 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Performance:</strong>{' '}
                    <span className="text-[#231F20] dark:text-[#E6E2DA]">{item.performance}</span>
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
                        ? 'Hide Examiner Feedback & Performance Analysis'
                        : 'Show Examiner Feedback & Performance Analysis'}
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
                    Examiner Feedback &amp; Performance Analysis:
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
