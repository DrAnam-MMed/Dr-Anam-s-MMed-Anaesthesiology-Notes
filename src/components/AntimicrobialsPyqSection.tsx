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
    id: 'amc-pyq-oct-2022-q5b',
    title: '1. October 2022 — Question 5 (Part b)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part a evaluated Insulin classification and side effects for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Briefly explain:</p>
        <p>
          I. Time-dependent antibiotic. <em>(2.5 marks)</em>
        </p>
        <p>
          II. Concentration dependent antibiotic. <em>(2.5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        The overall pass rate for Question 5 was <strong>54.72%</strong>. Most candidates performed satisfactorily on Part (b).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graphical Representation as a Core Marking Requirement:
          </strong>{' '}
          Examiners noted that the majority of successful candidates answered this question with the aid of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            plasma concentration versus time graphs
          </strong>
          , which was essential to score full marks. Candidates were required to draw clearly labelled axes (Plasma Concentration on the Y-axis, Time on the X-axis) and explicitly illustrate the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Minimum Inhibitory Concentration (MIC)
          </strong>{' '}
          reference line.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic/Pharmacodynamic (PK/PD) Indices:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Time-Dependent Antibiotics:</em> The key PK/PD index is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="T > \text{MIC}" />
              </strong>{' '}
              (the cumulative percentage of time during the dosing interval that the free, unbound drug concentration remains above the MIC). Once the concentration exceeds approximately 4 to 5 times the MIC, the rate of bacterial killing plateaus. Consequently, dosing strategies focus on{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                short dosing intervals, prolonged infusions, or continuous infusions
              </strong>{' '}
              to maximize the duration of exposure. These agents typically exhibit minimal or short{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                post-antibiotic effects (PAE)
              </strong>
              .
            </li>
            <li>
              <em>Concentration-Dependent Antibiotics:</em> The key PK/PD indices are the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                peak-to-MIC ratio (<MathTex tex="C_{\max} / \text{MIC}" />)
              </strong>{' '}
              and the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                area under the 24-hour concentration-time curve to MIC ratio (<MathTex tex="\text{AUC}_{0\text{–}24} / \text{MIC}" />)
              </strong>
              . The clinical rate and extent of bactericidal activity increase proportionally with higher peak drug concentrations. These agents exhibit a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                prolonged post-antibiotic effect (PAE)
              </strong>
              , during which bacterial regrowth continues to be suppressed even after circulating plasma concentrations fall below the MIC.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Drug Examples Required:
          </strong>{' '}
          Candidates were required to provide accurate, generic clinical antimicrobial examples for each class:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Time-dependent examples:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="\beta" />-lactams
              </strong>{' '}
              (penicillins, cephalosporins, carbapenems, monobactams),{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">glycopeptides</strong>{' '}
              (vancomycin, teicoplanin), and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">lincosamides</strong>{' '}
              (clindamycin).
            </li>
            <li>
              <em>Concentration-dependent examples:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Aminoglycosides</strong>{' '}
              (gentamicin, amikacin, tobramycin),{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">fluoroquinolones</strong>{' '}
              (ciprofloxacin, levofloxacin), and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">metronidazole</strong>.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Significance in Intensive Care &amp; Anaesthesia:
          </strong>{' '}
          In concentration-dependent agents like aminoglycosides, understanding the{' '}
          <MathTex tex="C_{\max} / \text{MIC}" /> target (ideally 8–10:1) provides the pharmacological rationale for{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            extended-interval once-daily dosing regimens
          </strong>{' '}
          (e.g., gentamicin 5–7 mg/kg once daily), which optimizes peak bactericidal efficacy while allowing trough concentrations to clear, reducing the accumulation-driven risk of nephrotoxicity and ototoxicity.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'amc-pyq-cross-topic';

export function AntimicrobialsPyqSection() {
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
    <section id="amc-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Antimicrobials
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
                Important Cross-Topic Touchpoints for Antimicrobial Pharmacology Across the Written Papers
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2014 · Apr 2016 · Oct 2016 · Apr 2017 · Oct 2019 · Apr 2022 · Oct 2025
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              While dedicated essay prompts on antimicrobials are infrequent, examiners regularly evaluate antimicrobial pharmacology, pharmacokinetics, and drug-drug interactions across other compulsory SAQs:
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
                    Potentiation of Neuromuscular Blockers (October 2014 – Q4b, October 2019 – Q2, October 2025 – Q4c):
                  </strong>{' '}
                  Examiners consistently expect candidates to cite{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    antibiotics (specifically aminoglycosides like gentamicin and neomycin, polymyxins, and clindamycin)
                  </strong>{' '}
                  as agents that prolong and potentiate non-depolarising neuromuscular blockade. Candidates must detail the precise mechanisms:
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Aminoglycosides:</em> Inhibit presynaptic voltage-gated calcium channels, competitively blocking calcium influx and attenuating quantal exocytosis of acetylcholine into the synaptic cleft.
                    </li>
                    <li>
                      <em>Polymyxins:</em> Act primarily as post-junctional non-competitive blockers at the motor end-plate.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Hepatic Cytochrome P450 Enzyme Inhibition (October 2016 – Q6b):
                  </strong>{' '}
                  When evaluating drug interactions that enhance the anticoagulant effect of warfarin, examiners specifically credit candidates who cite{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    erythromycin and other macrolides
                  </strong>{' '}
                  as potent microsomal enzyme inhibitors that impair hepatic CYP450 metabolism, reducing warfarin clearance and precipitating coagulopathy and hemorrhage.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Physicochemical Chelation and Impaired Oral Bioavailability (April 2016 – Q1b):
                  </strong>{' '}
                  In questions regarding factors governing gastrointestinal drug absorption,{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">tetracyclines</strong>{' '}
                  are cited as a classic example of physicochemical interaction: they chelate with polyvalent cations (e.g., calcium in dairy milk, magnesium, or aluminium in antacids), forming non-absorbable, insoluble complexes that markedly diminish oral bioavailability.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Tissue Sequestration and High Volume of Distribution (April 2022 – Q1b):
                  </strong>{' '}
                  In evaluating the physicochemical determinants of volume of distribution (<MathTex tex="V_d" />), examiners highlight{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">tetracycline</strong>{' '}
                  as an example of a drug with an exceptionally high <MathTex tex="V_d" /> due to tissue sequestration, specifically its high-affinity deposition in bone and teeth matrix.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Severe Adverse Drug Reactions (April 2017 – Q3b):
                  </strong>{' '}
                  In evaluating non-dose-related (Type B) adverse drug reactions (ADRs), examiners highlight the development of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Stevens-Johnson Syndrome (SJS) and Toxic Epidermal Necrolysis (TEN)
                  </strong>{' '}
                  following exposure to sulfonamide-containing antimicrobials, specifically{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    trimethoprim-sulfamethoxazole (co-trimoxazole)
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
