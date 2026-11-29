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
    id: 'ut-pyq-oct-2020-q6a',
    title: '1. October 2020 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part b evaluated the classification, advantages, and indications of NOACs for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        Describe the pharmacodynamics and side effects of oxytocin. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Extreme discriminator: only 11.8% of candidates passed</strong> Question 6 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Cascades &amp; Intracellular Second Messengers:
          </strong>{' '}
          Candidates lost marks by failing to outline oxytocin&apos;s molecular mechanism of action. Oxytocin binds to specific{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\text{G}_q" />-protein-coupled oxytocin receptors
          </strong>{' '}
          on uterine smooth muscle, activating the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            phosphoinositide–calcium second messenger system
          </strong>{' '}
          (phospholipase C <MathTex tex="\rightarrow" /> <MathTex tex="\text{IP}_3/\text{DAG}" />{' '}
          <MathTex tex="\rightarrow" /> intracellular sarcoplasmic reticulum <MathTex tex="\text{Ca}^{2+}" /> release and extracellular <MathTex tex="\text{Ca}^{2+}" /> influx) to phosphorylate myosin light-chain kinase and drive myometrial contraction.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Decidual Prostaglandin Augmentation:
          </strong>{' '}
          Very few candidates noted that oxytocin binding simultaneously stimulates the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            local synthesis and release of prostaglandins and leukotrienes
          </strong>{' '}
          in the uterine decidua, which further augments myometrial contraction.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dose-Dependent Dynamic Profile:
          </strong>{' '}
          Candidates were expected to distinguish low-dose versus high-dose pharmacodynamics:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Low to moderate concentrations:</em> Augments both the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                frequency and amplitude of rhythmic, coordinated uterine contractions
              </strong>
              , accompanied by normal intervening basal relaxation.
            </li>
            <li>
              <em>High concentrations:</em> Produces{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                sustained, hypertonic, tetanic uterine contractions
              </strong>
              , elevating basal tone and significantly compromising uteroplacental perfusion.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Vasopressin (AVP) Receptor Cross-Reactivity:
          </strong>{' '}
          At high plasma concentrations or prolonged infusions, oxytocin exhibits weak{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            antidiuretic (antidiuresis) and pressor activity via non-specific cross-activation of vasopressin (<MathTex tex="\text{V}_2" /> and <MathTex tex="\text{V}_{1\text{a}}" />) receptors
          </strong>{' '}
          due to their close nonapeptide structural homology.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Haemodynamic Adverse Effects &amp; Desensitisation:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Direct Vascular Relaxation:</em> Oxytocin exerts a direct relaxant effect on vascular smooth muscle, causing{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                transient systemic vasodilation, flushing, acute hypotension, and compensatory reflex tachycardia
              </strong>
              .
            </li>
            <li>
              <em>Vulnerable Patient Populations:</em> In patients with{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                hypovolaemia or blunted autonomic baroreceptor reflexes
              </strong>{' '}
              (e.g., under high spinal anaesthesia or general anaesthesia), oxytocin administration can precipitate sudden, catastrophic cardiovascular collapse.
            </li>
            <li>
              <em>Tachyphylaxis / Receptor Desensitisation:</em> The examiners specifically rewarded candidates who highlighted that the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                haemodynamic and contractile response to a second bolus dose is markedly diminished
              </strong>{' '}
              compared to the initial dose due to rapid internalisation and desensitisation of oxytocin receptors.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Electrolyte &amp; Neurological Complications:
          </strong>{' '}
          Prolonged, high-dose administration triggers its{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            arginine vasopressin (AVP)-like antidiuretic activity
          </strong>
          , predisposing to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            severe water intoxication, acute dilutional hyponatraemia, cerebral oedema, and neurological dysfunction (convulsions, coma)
          </strong>
          , particularly when reconstituted and infused in hypotonic dextrose solutions.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dangerous Misconception:
          </strong>{' '}
          Some candidates confused oxytocin with ergot alkaloids and erroneously described the haemodynamic effects of ergometrine (e.g., profound vasoconstriction and severe hypertension) instead of oxytocin.
        </li>
      </ul>
    ),
  },
  {
    id: 'ut-pyq-apr-2022-q6a',
    title: '2. April 2022 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks{' '}
        <em>
          (out of 10 marks total; Part b evaluated the adverse effects of six tocolytic drug classes for 5 marks)
        </em>
      </span>
    ),
    questionContent: (
      <p>
        Classify uterotonic drugs with examples and describe the mechanism of action of each class. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Poorly answered overall: only 35.7% of candidates passed</strong> Question 5 and candidate performance remained weak in Question 6. Candidates who failed were unable to describe the intracellular mechanisms of uterotonics or lost focus by writing about tocolytics in Part a.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structured Target-Based Classification:
          </strong>{' '}
          Full marks required categorizing uterotonics systematically into the three distinct pharmacological families with generic clinical examples:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Oxytocin and synthetic analogues:</em> Oxytocin, Carbetocin (long-acting synthetic octapeptide analogue).
            </li>
            <li>
              <em>Ergot alkaloids:</em> Ergometrine (methylergometrine / methylergonovine), Syntometrine (fixed combination of oxytocin 5 IU + ergometrine 0.5 mg).
            </li>
            <li>
              <em>Prostaglandin analogues:</em> Carboprost tromethamine (15-methyl <MathTex tex="\text{PGF}_{2\alpha}" />), Misoprostol (synthetic <MathTex tex="\text{PGE}_1" /> analogue), Dinoprostone (<MathTex tex="\text{PGE}_2" />), Gemeprost.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Intracellular Molecular Mechanisms:
          </strong>{' '}
          High-scoring candidates clearly distinguished the specific receptor targets and intracellular signaling pathways for each class:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Oxytocin / Carbetocin:</em> Selective agonists at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="\text{G}_q" />-protein-coupled oxytocin receptors
              </strong>
              . Activation of phospholipase C (PLC) cleaves phosphatidylinositol 4,5-bisphosphate (<MathTex tex="\text{PIP}_2" />) into inositol 1,4,5-trisphosphate (<MathTex tex="\text{IP}_3" />) and diacylglycerol (DAG). <MathTex tex="\text{IP}_3" /> triggers rapid mobilization of <MathTex tex="\text{Ca}^{2+}" /> from the sarcoplasmic reticulum into the cytoplasm, while membrane depolarization opens L-type voltage-gated calcium channels. Free <MathTex tex="\text{Ca}^{2+}" /> binds calmodulin to activate{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                myosin light-chain kinase (MLCK)
              </strong>
              , driving actin-myosin phosphorylation and coordinated uterine contractions.
            </li>
            <li>
              <em>Ergot Alkaloids (Ergometrine):</em> Acts as a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                partial agonist at <MathTex tex="\alpha_1" />-adrenergic, <MathTex tex="5\text{-HT}_2" /> serotonergic, and dopamine receptors
              </strong>{' '}
              on myometrial and vascular smooth muscle. It stimulates prolonged, tetanic contractions with elevated resting basal uterine tone (impeding uterine blood flow to arrest haemorrhage), while simultaneously causing intense peripheral arteriolar vasoconstriction.
            </li>
            <li>
              <em>Prostaglandin Analogues (Carboprost, Misoprostol):</em> Bind directly to prostanoid receptors (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                FP receptors for <MathTex tex="\text{PGF}_{2\alpha}" /> / Carboprost; <MathTex tex="\text{EP}_2/\text{EP}_3" /> receptors for <MathTex tex="\text{PGE}_1" /> / Misoprostol
              </strong>
              ). These receptors are coupled to <MathTex tex="\text{G}_q" /> (elevating intracellular <MathTex tex="\text{Ca}^{2+}" />) and <MathTex tex="\text{G}_i" /> (reducing cAMP), producing strong, synchronous myometrial contractions and promoting the formation of intercellular myometrial gap junctions.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Pitfall:
          </strong>{' '}
          Wasting time detailing obstetric surgical algorithms or third-stage labour protocols without providing the biochemical receptor-enzyme-ion cascades resulted in failing scores.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'ut-pyq-cross-topic';

export function UterotonicsPyqSection() {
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
    <section id="ut-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Uterotonics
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
                High-Yield Cross-Topic Examination Touchpoints on Uterotonics and Uterine Dynamics
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Apr 2017 · Oct 2018 · Oct 2024
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              In addition to dedicated SAQs, examiners frequently test uterine smooth muscle pharmacology, adverse interactions, and obstetric resuscitation across other papers:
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
                    April 2017 – Question 6:
                  </strong>{' '}
                  In evaluating the management of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    hypertension in pregnancy
                  </strong>
                  , candidates were warned to consider drug effects on uterine tone and placental perfusion. Systemic vasodilation must be carefully balanced, as precipitous drops in systemic vascular resistance compromise uteroplacental blood flow.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2018 – Question 5 (Part b):
                  </strong>{' '}
                  When detailing the therapeutic indications of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    calcium channel blockers (specifically nifedipine)
                  </strong>
                  , examiners awarded marks for identifying their role as{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    tocolytic agents in premature labour
                  </strong>
                  , acting as physiological antagonists to uterotonics by blocking voltage-dependent L-type calcium channels on myometrial cells to arrest uterine contractions.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2024 – Question 6 (Part a.iii):
                  </strong>{' '}
                  In discussing the clinical indications of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    tranexamic acid (TXA)
                  </strong>
                  , examiners highlighted its life-saving role in{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    obstetric postpartum haemorrhage (PPH)
                  </strong>
                  —acting synergistically with uterotonics by competitively inhibiting plasminogen activation to preserve formed fibrin clots at the placental bed.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
