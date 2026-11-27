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
    id: 'ap-pyq-apr-2014-q5',
    title: 'April 2014 – Question 5',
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
          <strong>Classification Scope:</strong> Candidates were expected to focus specifically on agents used in clinical anaesthesia practice for acid aspiration prophylaxis rather than regurgitating the entirety of gastrointestinal pharmacology. The three accepted core classes are:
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
          <strong>Metoclopramide Mechanics &amp; Errors:</strong> It acts primarily as a dopamine <MathTex tex="\text{D}_2" /> receptor antagonist. Expected points included its actions as a prokinetic (accelerating gastric emptying and motility), increasing lower oesophageal sphincter (LES) tone, coordinating gastropyloric-duodenal motor activity, augmenting acetylcholine release, and sensitising intestinal muscarinic receptors. Central anti-emetic action via <MathTex tex="\text{D}_2" /> inhibition in the chemoreceptor trigger zone (CTZ) occurs at higher doses (25–50 mg). Severe pitfalls included writing that it decreases LES tone, increases gastric transit time, or reduces gastric acid secretion (it has zero effect on gastric acid or pH). Erythromycin was noted as a prokinetic, but not an agent for acid aspiration prophylaxis. Adverse effects expected: extrapyramidal symptoms (acute dystonia, oculogyric crisis) and neuroleptic malignant syndrome.
        </li>
        <li>
          <strong>Ranitidine Mechanics &amp; Errors:</strong> Acts as a specific, competitive histamine <MathTex tex="\text{H}_2" /> receptor antagonist on gastric parietal cells, reducing both the acidity (<MathTex tex="[\text{H}^+]" />) and volume of gastric secretions, without altering gastric emptying time or LES tone. Adverse effects include cardiac arrhythmias upon rapid IV bolus, the need for dosage reduction in renal impairment, and avoidance in acute porphyria. Cimetidine was penalised as an answer because it is obsolete in modern practice due to adverse drug interactions and CYP450 inhibition.
        </li>
        <li>
          <strong>Sodium Citrate Mechanics &amp; Contraindicated Particulate Antacids:</strong> A non-particulate antacid that rapidly neutralises gastric acidity before induction (effective for <MathTex tex="<10\text{ minutes}" /> depending on gastric contents). Examiners heavily penalised the inclusion of <em>mist magnesium trisilicate</em>; being a particulate antacid, it causes severe foreign-body chemical pneumonitis if aspirated and is contraindicated. Zero marks were awarded for peptic ulcer drugs (sucralfate, misoprostol, bismuth) or general antiemetics (5-<MathTex tex="\text{HT}_3" /> antagonists, dexamethasone, antihistamines, butyrophenones, or propofol) because they do not modify gastric pH or volume to protect against pulmonary acid aspiration.
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-apr-2015-q6b',
    title: 'April 2015 – Question 6 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a was on Ephedrine for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Write short notes on: b) Ondansetron <em>(5 marks)</em>
      </p>
    ),
    candidatePerformance: (
      <span>
        25.6% of candidates passed Question 6 overall. The examiners noted a widespread lack of in-depth postgraduate knowledge.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>The Omeprazole Confusion:</strong> Several candidates confused ondansetron with omeprazole, writing about proton pump inhibition, or erroneously stated that ondansetron treats gastritis and alters gastric motility. Ondansetron has zero effect on gastric motility, volume, or pH.
        </li>
        <li>
          <strong>Receptor Specificity:</strong> While most identified it as a selective 5-<MathTex tex="\text{HT}_3" /> receptor antagonist, candidates frequently lost marks by erroneously attributing its actions to <MathTex tex="\text{H}_2" />, cholinergic, or antidopaminergic receptors.
        </li>
        <li>
          <strong>Pharmacokinetics:</strong> Simple statements like <em>&ldquo;metabolised in liver, excreted in urine&rdquo;</em> did not meet postgraduate standards. Candidates were expected to detail its extensive hepatic microsomal metabolism (CYP3A4, CYP2D6, CYP1A2) and the prolongation of clearance in elderly or hepatically impaired patients.
        </li>
        <li>
          <strong>Clinical Discriminators:</strong> Candidates were expected to highlight that ondansetron does not produce extrapyramidal side effects (unlike antidopaminergic agents). Furthermore, candidates failed to appreciate that while ondansetron is highly effective for PONV and chemotherapy/radiation-induced emesis, it is completely ineffective against motion sickness (which is mediated by vestibular <MathTex tex="\text{H}_1" /> and <MathTex tex="\text{M}_1" /> pathways).
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-oct-2015-q3',
    title: 'October 2015 – Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a: 6 marks, Part b: 4 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          a) Classify antiemetic drugs used for post-operative nausea vomiting (PONV) and briefly discuss their mechanisms of actions. <em>(6 marks)</em>
        </li>
        <li>
          b) List the adverse effects associated with these drugs. <em>(4 marks)</em>
        </li>
      </ul>
    ),
    candidatePerformance: <span>40.4% of candidates achieved a pass in this question.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Irrelevant Padding:</strong> Candidates lost substantial time and marks by describing clinical PONV risk scoring (Apfel score), anaesthetic techniques that reduce PONV, acid aspiration prophylaxis, and the neurophysiology of vomiting instead of focusing on drug pharmacology.
        </li>
        <li>
          <strong>Receptor Misnomers:</strong> Many candidates misidentified receptor subtypes, confusing <MathTex tex="\text{D}_1" /> with <MathTex tex="\text{D}_2" />, <MathTex tex="\text{H}_1" /> with <MathTex tex="\text{H}_2" />, or confusing serotonin with histamine, leading to incorrect drug-receptor pairings.
        </li>
        <li>
          <strong>Anatomical Specificity:</strong> Candidates failed to specify the precise anatomical sites of action (chemoreceptor trigger zone [CTZ] in the area postrema, nucleus tractus solitarius [NTS] / vomiting centre, vestibular nuclei, and gastrointestinal vagal afferents).
        </li>
        <li>
          <strong>Adverse Effects Profiling:</strong> Class-specific adverse effects were required. Zero marks were awarded for minor artifacts like pain on injection. Serotonin syndrome was not accepted as a primary adverse effect because it represents a drug-drug interaction.
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-apr-2018-q6a',
    title: 'April 2018 – Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b was on Dantrolene for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Write short notes on: a) Metoclopramide <em>(5 marks)</em>
      </p>
    ),
    candidatePerformance: <span>Only 32.5% of candidates passed Question 6 overall.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Unidimensional Knowledge:</strong> Most candidates only remembered metoclopramide as an antiemetic, forgetting its prokinetic action, which forms the pharmacodynamic rationale for acid aspiration prophylaxis.
        </li>
        <li>
          <strong>Receptor Specifics:</strong> Candidates were required to explicitly outline its multi-receptor profile: central and peripheral <MathTex tex="\text{D}_2" /> receptor antagonism, 5-<MathTex tex="\text{HT}_4" /> receptor agonism (promoting enteric acetylcholine release), and weak 5-<MathTex tex="\text{HT}_3" /> antagonism at high doses.
        </li>
        <li>
          <strong>Gastrointestinal Mechanics:</strong> Very few candidates noted that it increases lower oesophageal sphincter (LES) tone and coordinates gastropyloric emptying. A concerning number of candidates stated that it reduces gastric acid secretions or decreases gastric motility. Doses for antiemetic use (10 mg IV) versus high-dose prokinetic/oncology regimens were rarely differentiated.
        </li>
        <li>
          <strong>Systemic Complications:</strong> Candidates listed extrapyramidal symptoms (acute dystonic reactions, oculogyric crisis, akathisia) but failed to state that these occur more frequently in young patients (<MathTex tex="<20\text{ years}" />), the elderly, at high doses, or in renal failure. Candidates frequently missed neuroleptic malignant syndrome, acute hypotension, and cardiac dysrhythmias / conduction blocks following rapid IV bolus. Inhibition of plasma butyrylcholinesterase (prolonging suxamethonium apnoea) and contraindication in acute porphyria were universally omitted.
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-apr-2019-q6',
    title: 'April 2019 – Question 6',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Classify anti-emetics with examples and elaborate on their mechanisms of actions and side effects. <em>(10 marks)</em>
      </p>
    ),
    candidatePerformance: (
      <span>Pass rate was 73.3%, but fewer than 20% of candidates achieved an excellent score.</span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Receptor-Based Classification:</strong> Candidates were expected to classify antiemetics systematically by the specific receptor populations governing emesis:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Anticholinergic / Antimuscarinic:</em> Hyoscine (central <MathTex tex="\text{M}_1" /> blockade).
            </li>
            <li>
              <em>Antihistamines:</em> Cyclizine, Promethazine (<MathTex tex="\text{H}_1" /> blockade in vestibular nuclei and NTS).
            </li>
            <li>
              <em>Serotonin Antagonists:</em> Ondansetron, Granisetron (5-<MathTex tex="\text{HT}_3" /> blockade on vagal afferents and CTZ).
            </li>
            <li>
              <em>Dopamine Antagonists:</em> Metoclopramide, Droperidol (<MathTex tex="\text{D}_2" /> blockade in CTZ).
            </li>
            <li>
              <em>Neurokinin-1 (<MathTex tex="\text{NK}_1" />) Antagonists:</em> Aprepitant (Substance P blockade in CTZ and NTS).
            </li>
            <li>
              <em>Corticosteroids:</em> Dexamethasone (central prostaglandin synthesis inhibition and anti-inflammatory action).
            </li>
            <li>
              <em>Adjuvants / Others:</em> Propofol (subhypnotic <MathTex tex="\text{GABA}_\text{A}" /> facilitation suppressing CTZ), cannabinoids.
            </li>
          </ol>
        </li>
        <li>
          <strong>Superficiality Penalty:</strong> The examiners noted that candidates relied on superficial, generic statements such as <em>&ldquo;antagonises receptors in the vomiting centre&rdquo;</em>. Marks were heavily skewed toward candidates who specified the exact anatomical receptor location (CTZ vs. NTS vs. vestibular nucleus vs. enteric vagal afferents) and matched each class to its systemic side-effect profile.
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-oct-2021-q5',
    title: 'October 2021 – Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a: 4 marks, Part b: 6 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          a) Acid aspiration prophylaxis. <em>(4 marks)</em>
        </li>
        <li>
          b) Discuss the disadvantages / side effects of metoclopramide as a sole antiemetic to prevent post-operative nausea and vomiting. <em>(6 marks)</em>
        </li>
      </ul>
    ),
    candidatePerformance: <span>45.86% pass rate.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Part a (Aspiration Prophylaxis):</strong> The primary error was candidates confusing aspiration prophylaxis with general antiemetics. Candidates were expected to detail:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Non-particulate antacids:</em> 0.3 M Sodium citrate (explaining why non-particulate antacids are preferred over particulate preparations like magnesium trisilicate).
            </li>
            <li>
              <em><MathTex tex="\text{H}_2" />-receptor antagonists:</em> Ranitidine (highlighting its advantages over cimetidine, including lack of CYP450 inhibition and longer duration).
            </li>
            <li>
              <em>Proton pump inhibitors (PPIs):</em> Omeprazole, pantoprazole (frequently omitted by candidates).
            </li>
            <li>
              <em>Prokinetics:</em> Metoclopramide (requiring explicit detail on its mechanism in enhancing gastric emptying and LES tone).
            </li>
          </ol>
        </li>
        <li>
          <strong>Part b (Metoclopramide Disadvantages as Sole PONV Agent):</strong> No marks were awarded for writing the neurophysiology of nausea and vomiting. Candidates were expected to discuss its pharmacodynamic and pharmacokinetic limitations:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Weak efficacy as monotherapy:</em> Ineffective against non-dopaminergic emetogenic pathways (vestibular, vagal, cortical).
            </li>
            <li>
              <em>Central toxicity:</em> High lipid solubility allows rapid blood-brain barrier penetration, causing sedation, dysphoria, restlessness, acute dystonias/extrapyramidal symptoms, and neuroleptic malignant syndrome.
            </li>
            <li>
              <em>Haemodynamic instability:</em> Rapid IV injection precipitates transient hypotension, reflex tachycardia, bradyarrhythmias, and heart block.
            </li>
            <li>
              <em>Endocrine derangements:</em> Central <MathTex tex="\text{D}_2" /> blockade removes tonic inhibition on anterior pituitary lactotrophs, precipitating hyperprolactinaemia (galactorrhoea, gynaecomastia, amenorrhoea).
            </li>
            <li>
              <em>Enzyme inhibition:</em> Inhibits plasma butyrylcholinesterase (prolonging suxamethonium and mivacurium blockade).
            </li>
            <li>
              <em>Gastrointestinal &amp; metabolic risks:</em> Abdominal cramping, theoretical disruption of fresh intestinal anastomoses due to hyperperistalsis, precipitation of acute intermittent porphyria, hypokalaemia, and drug interactions with psychotropic medications.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'ap-pyq-apr-2026-q6',
    title: 'April 2026 – Question 6',
    marksAllocated: (
      <span>
        10 marks <em>(Part a: 6 marks, Part b: 4 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          a) Outline the classification of anti-emetics with one (1) example for each. <em>(6 marks)</em>
        </li>
        <li>
          b) Compare and contrast the side-effects of metoclopramide and ondansetron. <em>(4 marks)</em>
        </li>
      </ul>
    ),
    candidatePerformance: (
      <span>
        The overall paper pass rate was 52.56%. For Question 6, Part a was answered well, but Part b showed poor performance with most candidates achieving borderline or failing marks.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Part a (Classification):</strong> Well handled; candidates successfully structured antiemetics into 5-<MathTex tex="\text{HT}_3" /> antagonists (ondansetron), <MathTex tex="\text{D}_2" /> antagonists (metoclopramide, droperidol), <MathTex tex="\text{H}_1" /> antagonists (cyclizine, promethazine), antimuscarinics (hyoscine), <MathTex tex="\text{NK}_1" /> antagonists (aprepitant), corticosteroids (dexamethasone), and adjuvant GABAergic agents (propofol).
        </li>
        <li>
          <strong>Part b (Comparative Side-Effect Analysis):</strong> Candidates struggled significantly with the <em>&ldquo;compare and contrast&rdquo;</em> requirement, providing fragmented, isolated lists rather than a direct comparative analysis.
        </li>
        <li>
          <strong>Critical Comparative Discriminators Expected:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Extrapyramidal Symptoms (EPS):</em> High risk with metoclopramide (acute dystonia, akathisia, parkinsonism, oculogyric crisis) due to striatal <MathTex tex="\text{D}_2" /> blockade; completely absent with ondansetron (which lacks dopaminergic activity).
            </li>
            <li>
              <em>Endocrine Effects:</em> Metoclopramide causes hyperprolactinaemia (galactorrhoea, gynaecomastia, menstrual irregularities) via tuberoinfundibular <MathTex tex="\text{D}_2" /> antagonism; ondansetron has zero endocrine effects.
            </li>
            <li>
              <em>Cardiovascular Effects:</em> Both agents cause dose-dependent QTc prolongation, but metoclopramide carries unique risks of severe AV conduction blocks, reflex tachycardia, or sudden hypotension when administered as a rapid IV bolus.
            </li>
            <li>
              <em>Gastrointestinal Effects:</em> Metoclopramide stimulates motility, causing abdominal cramping and diarrhoea; ondansetron delays colonic transit, frequently causing constipation.
            </li>
            <li>
              <em>Neuro-metabolic Toxicity:</em> Metoclopramide can precipitate neuroleptic malignant syndrome and inhibit plasma cholinesterase; ondansetron carries a risk of serotonin syndrome when combined with other serotonergic agents.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

export function AntiemeticsProkineticsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allExpanded = PYQ_ITEMS.every((item) => Boolean(openIds[item.id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const item of PYQ_ITEMS) {
        next[item.id] = true;
      }
      setOpenIds(next);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
          Past Year Conjoint Examination Questions on Antiemetics &amp; Prokinetics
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
