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
    id: 'ap-pyq-apr-2018-q5a',
    title: '1. April 2018 — Question 5 (Part a)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Part b evaluated Protamine for 6 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Classify anti-platelet drugs with examples. For each classification, describe its mechanism of action.{' '}
        <em>(4 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>51% of candidates passed</strong> Question 5 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Classification Completeness:
          </strong>{' '}
          Most passing candidates were able to mention all four main classical antiplatelet drug classes. Full marks required providing at least one clinically relevant generic drug example for each class.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanistic Precision vs. Generic Descriptions:
          </strong>{' '}
          Examiners penalized vague, broad statements. Describing an agent simply as &ldquo;reducing platelet aggregation&rdquo; or &ldquo;inhibiting platelet adhesion&rdquo; is generic and does not earn full marks. Candidates were required to explain the specific enzymatic or receptor pathway for each class. For example, while suppression of thromboxane{' '}
          <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />) generation characterizes cyclooxygenase (COX) inhibitors, distinct biochemical cascades govern purinergic{' '}
          <MathTex tex="\text{P2Y}_{12}" /> antagonists, phosphodiesterase inhibitors, and glycoprotein IIb/IIIa blockers.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Anticoagulant Confusion:
          </strong>{' '}
          A concerning number of candidates failed to read the prompt carefully and confused antiplatelets with anticoagulants, for which{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">zero marks were awarded</strong>. Candidates must remember that antiplatelet agents target primary haemostasis (platelet adhesion, activation, and aggregation), whereas anticoagulants target secondary haemostasis (soluble enzymatic coagulation cascade factors).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Use of Illustrative Diagrams:
          </strong>{' '}
          The examiners noted that candidates who integrated a well-labelled schematic diagram illustrating the platelet intracellular signalling pathways (e.g., arachidonic acid cascade, intracellular cyclic AMP regulation, and glycoprotein IIb/IIIa activation) were able to present a clear, comprehensive answer within the allocated time.
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-oct-2024-q6b',
    title: '2. October 2024 — Question 6 (Part b)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Part a evaluated Tranexamic Acid for 6 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Classify antiplatelet drugs with examples and describe the mechanism of action of each class.{' '}
        <em>(4 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>43.1% of candidates passed</strong> Question 6 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Identification of the Four Core Classes:
          </strong>{' '}
          Most successful candidates structured their answer around the four recognized classical groups with appropriate drug examples and exact mechanisms of action.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Distinction Marks for Novel Classes:
          </strong>{' '}
          Examiners awarded bonus distinction marks to high-scoring candidates who went beyond the classical classes to include the newer group of antiplatelets:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Protease-Activated Receptor-1 (PAR-1) antagonists
          </strong>{' '}
          (e.g., Vorapaxar).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fatal Misclassifications:
          </strong>{' '}
          Weaker candidates failed to provide four valid groups and erroneously classified anticoagulants—specifically{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            rivaroxaban, dabigatran, and low-molecular-weight heparins (LMWH)
          </strong>
          —or plasma volume expanders (<strong className="text-[#231F20] dark:text-[#E6E2DA]">dextran</strong>) as antiplatelet agents. While dextrans can alter platelet stickiness and von Willebrand factor, they are primarily colloid volume expanders; rivaroxaban and dabigatran are direct oral anticoagulants (DOACs) that inhibit clotting factors Xa and IIa respectively.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Required Answer Structure:
          </strong>{' '}
          Candidates were expected to classify antiplatelet medications by their primary molecular pharmacological targets:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cyclooxygenase (COX-1) Inhibitors:</em> Aspirin (acetylsalicylic acid).
            </li>
            <li>
              <em>
                Adenosine Diphosphate (ADP) / <MathTex tex="\text{P2Y}_{12}" /> Receptor Antagonists:
              </em>{' '}
              Thienopyridines (Clopidogrel, Prasugrel) and non-thienopyridines (Ticagrelor, Cangrelor).
            </li>
            <li>
              <em>Phosphodiesterase (PDE) Inhibitors / Adenosine Reuptake Inhibitors:</em> Dipyridamole, Cilostazol.
            </li>
            <li>
              <em>Glycoprotein (GP) IIb/IIIa Receptor Antagonists:</em> Abciximab, Eptifibatide, Tirofiban.
            </li>
            <li>
              <em>PAR-1 Thrombin Receptor Antagonists:</em> Vorapaxar.
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'ap-pyq-cross-topic';

export function AntiplateletsPyqSection() {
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
    <section id="ap-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Antiplatelets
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
                Important Cross-Topic Touchpoints for Antiplatelets in the Written Papers
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2016 · Oct 2022 · Apr 2024
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Examiners regularly evaluate antiplatelet pharmacology and platelet physiology across other essay questions:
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
                    October 2016 – Question 3 (Part b):
                  </strong>{' '}
                  When candidates were asked to explain the clinical effects of NSAIDs, the examiners noted that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    many candidates failed to mention the unique irreversibility of{' '}
                    <MathTex tex="\text{TXA}_2" /> inhibition by aspirin
                  </strong>
                  , which forms the specific pharmacological basis for its clinical utility in preventing arterial thromboembolism. Reversible non-selective NSAIDs (e.g., ibuprofen, diclofenac) transiently inhibit platelet COX-1, whereas aspirin causes permanent, lifetime inactivation of platelet COX-1.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2022 – Question 4 (Part b):
                  </strong>{' '}
                  When discussing the systemic effects of prostaglandins and NSAIDs, examiners noted that several candidates demonstrated confusion regarding the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    thromboxane <MathTex tex="\text{A}_2" /> (<MathTex tex="\text{TXA}_2" />) versus prostacyclin (<MathTex tex="\text{PGI}_2" />) balance
                  </strong>
                  . Platelet COX-1 generates <MathTex tex="\text{TXA}_2" /> (a potent vasoconstrictor and platelet aggregation promoter), whereas vascular endothelial COX-2 synthesizes{' '}
                  <MathTex tex="\text{PGI}_2" /> (a vasodilator and inhibitor of platelet aggregation). Selective COX-2 inhibitors unbalance this equilibrium by suppressing endothelial{' '}
                  <MathTex tex="\text{PGI}_2" /> while leaving platelet <MathTex tex="\text{TXA}_2" /> intact, precipitating a prothrombotic state that increases myocardial infarction and stroke risks.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2024 – Question 6 (Part a):
                  </strong>{' '}
                  In an essay evaluating oral anticoagulants, examiners cautioned candidates that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    no marks were awarded for discussing antiplatelet drugs
                  </strong>
                  , emphasizing the strict academic division between antiplatelets (primary haemostasis) and oral anticoagulants (secondary haemostasis).
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
