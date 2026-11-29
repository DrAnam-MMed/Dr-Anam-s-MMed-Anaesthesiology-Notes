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
    id: 'am-pyq-apr-2018-q3',
    title: '1. April 2018 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 5 marks, Part c = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) How do antimuscarinic drugs work? List eight examples of their clinical use. <em>(3 marks)</em>
        </p>
        <p>
          b) Using a table, compare and contrast atropine and glycopyrrolate. <em>(5 marks)</em>
        </p>
        <p>
          c) What is anticholinergic syndrome and what pharmacological agents can be used to treat it?{' '}
          <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>72.2% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanism &amp; Anatomical Location (Part a):
          </strong>{' '}
          Candidates were required to explicitly state that antimuscarinic drugs act as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            competitive antagonists of acetylcholine at muscarinic acetylcholine receptors (mAChR)
          </strong>
          . Many candidates wasted time detailing receptor subtypes (<MathTex tex="\text{M}_1" /> to{' '}
          <MathTex tex="\text{M}_5" />) and intracellular G-protein cascades without ever stating that they are competitive antagonists. Almost no candidates described the anatomical distribution of muscarinic receptors: located in{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            postganglionic effector tissues innervated by the parasympathetic nervous system
          </strong>
          , as well as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            sympathetically innervated sweat glands
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Indications (Part a):
          </strong>{' '}
          Clinical uses were generally well listed, but only a few candidates recalled their role as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">anti-parkinsonian agents</strong> (e.g., benztropine, benzhexol) to treat drug-induced extrapyramidal symptoms. Alarmingly, a few candidates confused antimuscarinics with anticholinesterases and listed neostigmine indications.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic vs. Pharmacodynamic Comparison (Part b):
          </strong>{' '}
          While most candidates compared major pharmacodynamic differences (antisialogogue, heart rate / tachycardia, and sedation), very few compared{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            mydriatic/cycloplegic, antiemetic, or bronchodilatory effects
          </strong>
          . Most candidates struggled with the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">pharmacokinetic comparison</strong>, frequently omitting or misquoting{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            bioavailability, volume of distribution, clearance, elimination half-life, and placental transfer
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Anticholinergic Syndrome &amp; Blood-Brain Barrier Penetration (Part c):
          </strong>{' '}
          Candidates were expected to distinguish central features (delirium, hallucinations, agitation, restlessness, coma) from peripheral features (mydriasis, dry flushed skin, hyperthermia, tachycardia, urinary retention, ileus). Full marks required identifying the causative tertiary amine agents (
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">atropine and hyoscine</strong>, as quaternary glycopyrrolate does not cross the blood-brain barrier) and the definitive antidote:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">physostigmine</strong> (a tertiary amine anticholinesterase capable of crossing the blood-brain barrier to restore central acetylcholine concentrations) alongside benzodiazepines for seizure control. Weaker candidates confused central anticholinergic syndrome with cholinergic crisis or extrapyramidal reactions.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          When defining antimuscarinics, state the competitive antagonism at mAChRs and their anatomical sites first. When comparing atropine and glycopyrrolate, always link their chemical structure (tertiary amine natural alkaloid vs. synthetic quaternary ammonium compound) directly to lipid solubility, blood-brain barrier permeability, and transplacental transfer.
        </li>
      </ul>
    ),
  },
  {
    id: 'am-pyq-apr-2021-q5c',
    title: '2. April 2021 — Question 5 (Part c) (Evaluated within Autonomic / Sympathomimetic Pharmacology)',
    marksAllocated: (
      <span>
        2 marks <em>(out of 10 marks total; Part a evaluated Sympathomimetic classification for 5 marks, Part b compared Phenylephrine and Ephedrine in obstetrics for 3 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Explain the clinical advantages of glycopyrrolate over atropine (clinical application) during the reversal of neuromuscular blockade.{' '}
        <em>(2 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Extreme discriminator: <strong>only 5.71% passed Part a</strong>, and overall performance across the entire question was exceptionally poor.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dosing Precision:
          </strong>{' '}
          Many candidates failed to state the correct clinical dose of glycopyrrolate (0.01 mg/kg or 0.2–0.5 mg IV per 2.5 mg of neostigmine) or omitted dosages entirely.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Matching with Neostigmine:
          </strong>{' '}
          The primary pharmacological reason for pairing glycopyrrolate with neostigmine was missed by almost all candidates:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            glycopyrrolate&apos;s onset of action (2–3 minutes, peak 5–10 minutes) closely mirrors the onset and peak effect of neostigmine (peak 7–10 minutes)
          </strong>
          . Atropine has an immediate onset (within 1 minute), which causes early, pronounced tachycardia followed by subsequent bradycardia as atropine&apos;s vagolytic effect wanes while neostigmine is still actively inhibiting acetylcholinesterase.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systemic Safety Profile:
          </strong>{' '}
          Candidates were expected to highlight that glycopyrrolate is preferred in{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            elderly patients and those with ischemic heart disease
          </strong>{' '}
          because it avoids the marked chronotropic surge and excessive myocardial oxygen demand induced by atropine. Furthermore, its quaternary ammonium structure prevents entry into the central nervous system, avoiding central anticholinergic sedation and confusion, while providing a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">superior antisialogogue profile</strong> to clear airway secretions.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Master&apos;s Exam Strategy:
          </strong>{' '}
          In questions concerning neuromuscular reversal, never view antimuscarinics in isolation; structure your answer around{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            pharmacokinetic onset matching, cardiac chronotropy versus myocardial oxygen supply/demand balance, and central nervous system exclusion
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'am-pyq-apr-2025-q6c',
    title: '3. April 2025 — Question 6 (Part c) (Evaluated within Premedication Pharmacology)',
    marksAllocated: (
      <span>
        3 marks <em>(out of 10 marks total; Part a evaluated Oral Premedication groups for 3 marks, Part b evaluated Midazolam for 4 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Briefly describe the pharmacodynamic disadvantages of glycopyrrolate as a premedication. <em>(3 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>18.1% of candidates passed</strong> Question 6 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            System-Based Structuring Deficit:
          </strong>{' '}
          Candidates produced disorganized or minimal bullet points, failing to evaluate disadvantages systematically across organ systems (Cardiovascular, Ocular, Gastrointestinal, Genitourinary, Thermoregulatory).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The &ldquo;Absence of Sedation&rdquo; Fallacy:
          </strong>{' '}
          Examiners pointed out a major clinical misconception: many candidates listed the lack of sedation as a disadvantage. Glycopyrrolate is a quaternary ammonium compound that does not cross the blood-brain barrier; hence, it does not cause central sedation or confusion. The examiners clarified that in many premedication scenarios—such as preparing a patient for{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">awake fibreoptic intubation (AFOI)</strong>—the absence of sedation is a distinct{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">advantage</strong>, as preserving patient cooperation, phonation, and protective airway reflexes is essential.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Autonomic &amp; Reflex Blunting:
          </strong>{' '}
          Candidates consistently missed the fact that glycopyrrolate blunts physiological{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">autonomic and baroreceptor reflexes</strong>, impairing compensatory circulatory responses to hypovolemia or postural changes.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systemic Disadvantages Expected:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cardiovascular:</em> Tachycardia, palpitations, potential induction of arrhythmias, and worsening of myocardial ischemia in patients with coronary artery disease.
            </li>
            <li>
              <em>Thermoregulation / Secretions:</em> Severe dry mouth (excessive xerostomia causing patient distress) and suppression of sweat gland activity, which can precipitate hyperthermia, particularly in pediatric patients.
            </li>
            <li>
              <em>Ocular &amp; Visceral Smooth Muscle:</em> Mydriasis, cycloplegia (blurring of vision), relaxation of the lower esophageal sphincter predisposing to gastroesophageal reflux, delayed gastric emptying, and urinary retention.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Factual Error Regarding CNS Effects:
          </strong>{' '}
          Several candidates incorrectly claimed that glycopyrrolate causes central anticholinergic syndrome. The examiners emphasized that glycopyrrolate acts{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">strictly on peripheral muscarinic receptors</strong> and cannot cause central anticholinergic syndrome.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'am-pyq-cross-topic';

export function AntimuscarinicsPyqSection() {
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
    <section id="am-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Antimuscarinics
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
                High-Yield Cross-Topic Examination Touchpoints on Antimuscarinics
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2013 · Apr 2015 · Apr 2019 · Apr 2022 · Apr 2026
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Examiners regularly incorporate antimuscarinics into marking keys across other pharmacology topics:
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
                    October 2013 – Question 6:
                  </strong>{' '}
                  When candidates were asked to classify agents that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">reduce bronchomotor tone</strong>, examiners placed{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    anticholinergics (specifically ipratropium bromide)
                  </strong>{' '}
                  at the top of the expected list alongside <MathTex tex="\beta_2" />-agonists. Candidates were expected to detail its mechanism: competitive antagonism at{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    muscarinic <MathTex tex="\text{M}_3" /> receptors
                  </strong>{' '}
                  on bronchial smooth muscle, preventing acetylcholine-mediated activation of the{' '}
                  <MathTex tex="G_q\text{-}\text{PLC}\text{-}\text{IP}_3/\text{DAG}" /> pathway and blocking intracellular calcium mobilization to induce bronchodilation without drying bronchial secretions or crossing into the systemic circulation.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2015 – Question 1 (Part c) &amp; April 2022 – Question 4 (Part b):
                  </strong>{' '}
                  In questions evaluating the clinical use of neostigmine for neuromuscular blockade reversal, examiners awarded dedicated marks for discussing the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    mandatory co-administration of an antimuscarinic
                  </strong>
                  . Neostigmine causes non-selective accumulation of acetylcholine at both nicotinic and muscarinic receptors; without an antimuscarinic agent, unopposed muscarinic stimulation precipitates profound sinus bradycardia, complete heart block, asystole, bronchospasm, and copious salivary and tracheobronchial secretions.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2019 – Question 6 &amp; April 2026 – Question 6 (Part a):
                  </strong>{' '}
                  In classifying <strong className="text-[#231F20] dark:text-[#E6E2DA]">antiemetics</strong>, examiners awarded core marks for including{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    anticholinergics / antimuscarinics
                  </strong>{' '}
                  (e.g., <strong className="text-[#231F20] dark:text-[#E6E2DA]">hyoscine / scopolamine</strong>). Candidates were expected to specify their site of action: blocking{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    muscarinic <MathTex tex="\text{M}_1" /> receptors
                  </strong>{' '}
                  in the vestibular nuclei and the vomiting center in the medulla, explaining their unique clinical efficacy in motion sickness and middle ear surgery.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
