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
    id: 'asm-pyq-apr-2014-q5',
    title: '1. April 2014 — Question 5',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Classify the drugs commonly used for aspiration prophylaxis. Elaborate on their mechanisms of action and adverse effects. <em>(10 marks)</em>
      </p>
    ),
    candidatePerformance: <span>41% of candidates passed this question.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Classification Scope &amp; Relevant Clinical Agents:</strong> Candidates were expected to focus strictly on drugs commonly used in clinical anaesthetic practice for acid aspiration prophylaxis. The three accepted core classes are:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Gastrointestinal stimulant / prokinetic agent:</em> Metoclopramide.
            </li>
            <li>
              <em>Gastric acid secretion inhibitor:</em> Ranitidine.
            </li>
            <li>
              <em>Non-particulate antacid:</em> 0.3 M Sodium citrate.
            </li>
          </ol>
        </li>
        <li>
          <strong>Gastric Acid Inhibitors (Ranitidine) Mechanics &amp; Pitfalls:</strong> Ranitidine acts as a specific, competitive histamine <MathTex tex="\text{H}_2" /> receptor antagonist on gastric parietal cells, causing a significant reduction in both the volume and hydrogen ion concentration (<MathTex tex="[\text{H}^+]" />) of gastric secretions. It has no effect on lower oesophageal sphincter (LES) tone or gastric emptying rate. Important adverse effects to state include cardiac arrhythmias with rapid intravenous bolus, the need for dosage adjustment in renal impairment, and avoidance in acute porphyria. Rare idiosyncratic reactions include thrombocytopenia, leucopenia, anaphylaxis, and hepatic dysfunction. Marks were strictly withheld for discussing cimetidine, as it is obsolete in modern practice due to extensive cytochrome P450 enzyme inhibition and adverse drug interactions.
        </li>
        <li>
          <strong>Non-Particulate Antacids (Sodium Citrate) vs. Particulate Preparations:</strong> 0.3 M Sodium citrate acts immediately by neutralizing gastric acidity upon mixing. Its effective duration of action is brief and variable depending on ongoing gastric secretion and gastric emptying rate (typically administered <MathTex tex="<10\text{ minutes}" /> before induction). Examiners heavily penalised candidates who included <em>mist magnesium trisilicate</em>; being a particulate antacid suspension, its aspiration induces severe foreign-body reaction and chemical pneumonitis, making it contraindicated for rapid sequence induction. Some candidates erroneously stated that antacids form a gastric mucosal protective barrier, confusing antacids with the cytoprotective mechanism of sucralfate.
        </li>
        <li>
          <strong>Prokinetics (Metoclopramide) Key Facts &amp; Common Misconceptions:</strong> Metoclopramide functions primarily as a dopamine <MathTex tex="\text{D}_2" /> receptor antagonist. Key prokinetic actions include increasing LES tone, accelerating gastric emptying, and coordinating gastropyloric and duodenal motility by augmenting enteric acetylcholine release and sensitising muscarinic receptors. Central anti-emetic action via <MathTex tex="\text{D}_2" /> antagonism at the chemoreceptor trigger zone (CTZ) occurs predominantly at higher doses (25–50 mg). Severe errors noted by examiners included stating that metoclopramide decreases LES tone, prolongs gastric transit time, or reduces gastric acid secretion (it has no antisecretory properties or chemical neutralizing effect on gastric acid). Erythromycin, while possessing prokinetic properties via motilin receptor agonism, was not accepted as an agent for routine acid aspiration prophylaxis.
        </li>
        <li>
          <strong>Irrelevant Padding Penalised:</strong> Marks were not awarded for detailing peptic ulcer therapies (such as sucralfate, bismuth, or prostaglandin analogues like misoprostol) or general anti-emetic classes (5-<MathTex tex="\text{HT}_3" /> receptor antagonists, antihistamines, butyrophenones, phenothiazines, corticosteroids, or intravenous induction agents) because these drugs do not modify gastric pH or volume to protect against pulmonary acid aspiration.
        </li>
      </ul>
    ),
  },
  {
    id: 'asm-pyq-oct-2021-q5a',
    title: '2. October 2021 — Question 5 (Part a)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total; Part b evaluated disadvantages and side effects of metoclopramide as a sole antiemetic for 6 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Acid aspiration prophylaxis. <em>(4 marks)</em>
      </p>
    ),
    candidatePerformance: <span>The overall pass rate for Question 5 was 45.86%.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Confusing Prophylaxis with Antiemesis:</strong> The single most common major error was that many candidates answered this section with general antiemetics instead of acid aspiration prophylaxis agents.
        </li>
        <li>
          <strong>Required Drug Classes:</strong> Candidates were expected to systematically discuss:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Antacids:</em> Specifically non-particulate antacids (0.3 M sodium citrate).
            </li>
            <li>
              <em><MathTex tex="\text{H}_2" /> receptor antagonists:</em> Ranitidine.
            </li>
            <li>
              <em>Proton pump inhibitors (PPIs):</em> Omeprazole, pantoprazole.
            </li>
            <li>
              <em>Drugs influencing gastric motility / prokinetics:</em> Metoclopramide.
            </li>
          </ol>
        </li>
        <li>
          <strong>Detailed Marking Criteria:</strong> Full marks were awarded to candidates who provided:
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Precise generic drug names and standard clinical dosages.</li>
            <li>Detailed molecular and cellular mechanisms of action.</li>
            <li>Clear justification for why non-particulate sodium citrate is used in preference to particulate antacid suspensions.</li>
            <li>Explicit pharmacodynamic advantages of ranitidine over cimetidine (greater potency, longer duration of action, lack of antiandrogenic adverse effects, and lack of significant CYP450 enzyme inhibition).</li>
          </ul>
        </li>
        <li>
          <strong>Common Omissions:</strong> Many candidates failed to include proton pump inhibitors (PPIs) in their classification and omitted the mechanism of action of metoclopramide as a prokinetic agent.
        </li>
      </ul>
    ),
  },
  {
    id: 'asm-pyq-apr-2025-q6a',
    title: '3. April 2025 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        3 marks <em>(out of 10 marks total; Part b evaluated midazolam as a premedication for 4 marks, and Part c covered the disadvantages of glycopyrrolate for 3 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Outline the groups of oral premedication based on their indication with examples. <em>(3 marks)</em>
      </p>
    ),
    candidatePerformance: <span>Only 18.1% of candidates passed Question 6 overall.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Classification by Indication vs. Pharmacological Class:</strong> Many candidates failed to structure their response according to clinical indications—which required identifying <strong>aspiration prophylaxis</strong>, anxiolysis, analgesia, and attenuation of autonomic reflexes.
        </li>
        <li>
          <strong>Grouping Errors:</strong> Instead of structuring by indications, candidates grouped drugs purely by pharmacological class, leading to the omission of key categories. Conversely, some candidates focused exclusively on acid aspiration prophylaxis and completely omitted the other major clinical indications for premedication.
        </li>
        <li>
          <strong>Expected Examples for Aspiration Prophylaxis Premedication:</strong> Candidates were expected to cite oral <MathTex tex="\text{H}_2" /> receptor antagonists (e.g., oral ranitidine 150 mg), proton pump inhibitors (e.g., oral omeprazole 20–40 mg), and oral prokinetics (e.g., oral metoclopramide 10 mg) given the night before and the morning of surgery to optimize the gastric milieu (pH <MathTex tex=">2.5" /> and volume <MathTex tex="<0.4\text{ mL/kg}" />).
        </li>
      </ul>
    ),
  },
];

export function AcidSecretionModulatorsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [...PYQ_ITEMS.map((item) => item.id), 'asm-pyq-cross-topic'];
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

  const isCrossTopicOpen = Boolean(openIds['asm-pyq-cross-topic']);

  return (
    <section id="asm-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Acid &amp; Secretion Modulators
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

        {/* High-Yield Cross-Topic Touchpoints in the Examinations */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                High-Yield Cross-Topic Touchpoints in the Examinations
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Apr 2015 · Apr 2016 · Oct 2017
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              While the above SAQs represent direct questions on acid and secretion modulators, examiners frequently evaluate concepts relating to gastric acid and antisecretory agents across other examination questions:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem('asm-pyq-cross-topic')}
                aria-expanded={isCrossTopicOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isCrossTopicOpen
                    ? 'Hide Cross-Topic Questions & Critical Feedback'
                    : 'Show Cross-Topic Questions & Critical Feedback'}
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
                      April 2015 – Question 6 (Part b):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Write short notes on Ondansetron <em>(5 marks)</em>.
                      </li>
                      <li>
                        <em>Critical Feedback:</em> The examiners noted that several candidates confused ondansetron with the proton pump inhibitor <strong>omeprazole</strong>, erroneously attributing gastric acid suppression, anti-ulcer actions, and gastric motility changes to ondansetron. Ondansetron has <strong>zero effect on gastric acid secretion, gastric volume, or gastrointestinal motility</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2017 – Question 2 (Part c):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Describe the pharmacological interaction between aspirin and sodium bicarbonate <em>(2 marks)</em>.
                      </li>
                      <li>
                        <em>Critical Feedback:</em> Most candidates failed to explain that systemically absorbed sodium bicarbonate causes <strong>alkalinisation of the urine</strong> (increasing the ionised fraction of weak acids like salicylate, promoting renal excretion via ion trapping). A surprising number of candidates incorrectly focused solely on local chemical neutralisation or alkalinisation of the gut lumen.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      April 2016 – Question 1 (Part b):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Factors that determine the drug fraction reaching systemic circulation following oral administration <em>(7 marks)</em>.
                      </li>
                      <li>
                        <em>Critical Feedback:</em> Examiners emphasized that gastric acidity dictates the degree of drug ionisation according to the Henderson-Hasselbalch equation. Weakly acidic drugs (e.g., aspirin) remain predominantly un-ionised in the acidic gastric environment (pH 1.5–2.0), facilitating passive lipid diffusion across gastric mucosal membranes, whereas weakly basic drugs become protonated and ionised, delaying significant absorption until reaching the duodenum.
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
