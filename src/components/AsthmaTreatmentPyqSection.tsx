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
    id: 'at-pyq-oct-2013-q6',
    title: '1. October 2013 — Question 6',
    marksAllocated: <span>10 marks.</span>,
    questionContent: (
      <p>
        List agents that can reduce bronchomotor tone and explain their mechanisms of action. <em>(10 marks)</em>
      </p>
    ),
    candidatePerformance: <span>84% of candidates passed this question.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Precision Regarding Bronchomotor Tone vs. General Asthma Therapy:</strong> The examiners emphasized that this question strictly evaluated drugs that{' '}
          <strong>directly reduce bronchomotor tone (bronchodilators)</strong>, rather than all pharmacological agents used in the comprehensive management of bronchial asthma or acute bronchospasm.
        </li>
        <li>
          <strong>Core Expected Drug Classes and Mechanisms:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong>
                Selective <MathTex tex="\beta_2" />-agonists
              </strong>{' '}
              (e.g., salbutamol): Stimulation of <MathTex tex="\beta_2" />-adrenergic receptors coupled to{' '}
              <MathTex tex="G_s" /> proteins, activating adenylyl cyclase, increasing intracellular cyclic adenosine monophosphate (cAMP), activating protein kinase A (PKA), and decreasing intracellular free calcium, causing smooth muscle relaxation.
            </li>
            <li>
              <strong>Phosphodiesterase (PDE) inhibitors</strong> (e.g., aminophylline): Non-selective inhibition of PDE III and IV enzymes, preventing the degradation of cAMP and cGMP, leading to sustained smooth muscle relaxation.
            </li>
            <li>
              <strong>Anticholinergics / Antimuscarinics</strong> (e.g., ipratropium bromide): Competitive antagonism of postganglionic muscarinic <MathTex tex="M_3" /> receptors in airway smooth muscle, blocking acetylcholine-mediated bronchoconstriction via the{' '}
              <MathTex tex="G_q" />–phospholipase C (PLC)–inositol trisphosphate (<MathTex tex="\text{IP}_3" />) pathway.
            </li>
            <li>
              <strong>Other Anesthetic and Adjunctive Agents:</strong> Candidates were expected to include <strong>ketamine</strong> (sympathomimetic actions, inhibition of catecholamine reuptake, and direct smooth muscle relaxation),{' '}
              <strong>volatile inhalational agents</strong> (e.g., sevoflurane, isoflurane; direct smooth muscle relaxation and blunting of vagal airway reflexes), and{' '}
              <strong>magnesium sulphate</strong> (competitive antagonism of voltage-gated calcium channels reducing calcium entry into smooth muscle).
            </li>
          </ul>
        </li>
        <li>
          <strong>Major Pitfalls and Fatal Errors:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong>The Steroid Fallacy:</strong> Many candidates incorrectly included corticosteroids in their answers. The examiners highlighted that{' '}
              <strong>steroids do not cause direct bronchodilatation</strong>; while they possess potent anti-inflammatory effects and reduce mucosal edema, they have{' '}
              <strong>no direct action on bronchial smooth muscle tone</strong>.
            </li>
            <li>
              <strong>Leukotriene Receptor Antagonists &amp; Mast Cell Stabilizers:</strong> Similarly, leukotriene receptor antagonists (e.g., <strong>montelukast</strong>) and mast cell stabilizers have{' '}
              <strong>no direct action on bronchomotor tone</strong> and should not be listed as agents that reduce bronchomotor tone.
            </li>
            <li>
              <strong>Gross Conceptual Failure:</strong> The examiners noted with alarm that one candidate included <strong>suxamethonium</strong> as an agent used to reduce bronchomotor tone.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'at-pyq-oct-2017-q6a',
    title: '2. October 2017 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b evaluated the sites and mechanisms of diuretics on the nephron for 5 marks)</em>.
      </span>
    ),
    questionContent: (
      <p>
        Classify with examples the drugs commonly used to treat acute exacerbation of bronchial asthma (AEBA), and list their common side effects. <em>(5 marks)</em>
      </p>
    ),
    candidatePerformance: <span>77.50% of candidates passed Question 6 overall.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>The Fundamental Dual-Pillar Classification:</strong> While most candidates could list drugs, the examiners specifically sought a structured conceptual classification into the{' '}
          <strong>two core pathological pillars of asthma pharmacotherapy: bronchodilators and anti-inflammatories</strong>. Failing to categorize along these lines demonstrated a lack of underlying pharmacological structure.
        </li>
        <li>
          <strong>Omission of Systemic Corticosteroids:</strong> Despite corticosteroids forming the cornerstone of therapy to reverse airway inflammation and prevent relapse in acute exacerbations, a notable number of candidates completely omitted them from their lists.
        </li>
        <li>
          <strong>Clinical Relevance to &ldquo;Common&rdquo; Drugs:</strong> Candidates frequently listed obscure medications or agents reserved strictly for critical care or rescue ventilation rather than commonly used clinical therapies. The examiners cautioned candidates to adhere strictly to the bolded terms in the prompt (<strong>commonly used to treat AEBA</strong>).
        </li>
        <li>
          <strong>Wasted Effort on Unrequested Details:</strong> Several candidates spent valuable examination time writing extensive dissertations on the molecular mechanisms of action of the drugs. The examiners explicitly noted that{' '}
          <strong>mechanisms of action garnered zero marks</strong>, as the prompt requested only classification, clinical examples, and common side effects.
        </li>
      </ul>
    ),
  },
  {
    id: 'at-pyq-oct-2023-q6',
    title: '3. October 2023 — Question 6',
    marksAllocated: (
      <span>
        10 marks <em>(Part a: 5 marks, Part b: 5 marks)</em>.
      </span>
    ),
    questionContent: (
      <p>
        Briefly explain the clinical indications and mechanism of action of these inhaled drugs and list their unwanted effects: a) Salbutamol (5 marks) b) Budesonide (5 marks).
      </p>
    ),
    candidatePerformance: <span>Only 48.5% of candidates passed this question.</span>,
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Question Constraints:</strong> Marks were strictly restricted to answers directly applicable to <strong>inhaled formulations</strong>. Unwanted effects only required an accurate list; no marks were awarded for describing the pathophysiology or treatment of side effects.
        </li>
        <li>
          <strong>Part a: Inhaled Salbutamol:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Clinical Indications:</em> Relief and prophylaxis of bronchospasm secondary to bronchial asthma, chronic obstructive airway disease (COAD), and anaphylaxis. Temporary acute management of hyperkalaemia was also credited.
            </li>
            <li>
              <em>Mechanism of Action:</em> Candidates were required to explain{' '}
              <strong>
                selective <MathTex tex="\beta_2" />-adrenoceptor agonism
              </strong>{' '}
              and the intracellular cascade. The examiners highlighted that while almost all candidates stated <MathTex tex="\beta" />-agonism, a substantial proportion could not explain the G-protein pathway, frequently displaying confusion between{' '}
              <strong>
                <MathTex tex="G_s" />, <MathTex tex="G_i" />, and <MathTex tex="G_q" />
              </strong>{' '}
              mechanisms. Full credit required outlining: <MathTex tex="\beta_2" />-receptor binding <MathTex tex="\rightarrow" /> stimulation of the{' '}
              <strong>
                <MathTex tex="G_s" />-protein <MathTex tex="\alpha" />-subunit
              </strong>{' '}
              <MathTex tex="\rightarrow" /> activation of adenylyl cyclase <MathTex tex="\rightarrow" /> conversion of ATP to cAMP <MathTex tex="\rightarrow" /> activation of PKA <MathTex tex="\rightarrow" /> phosphorylation of target proteins leading to reduced intracellular <MathTex tex="\text{Ca}^{2+}" />, potassium channel opening (hyperpolarization), and smooth muscle relaxation. Additional marks were awarded for mast cell membrane stabilization and the mechanism of cellular potassium uptake via stimulation of membrane-bound{' '}
              <strong>
                <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase
              </strong>
              .
            </li>
            <li>
              <em>Unwanted Effects:</em> Tachycardia/palpitations (via <MathTex tex="\beta_1" /> cross-reactivity and reflex response to peripheral vasodilation), skeletal muscle tremor (direct <MathTex tex="\beta_2" /> effect on muscle spindles), hypokalaemia, lactic acidosis, and tolerance/tachyphylaxis.
            </li>
          </ul>
        </li>
        <li>
          <strong>Part b: Inhaled Budesonide:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Clinical Indications:</em> Long-term maintenance and prophylactic control of persistent bronchial asthma and COAD, treatment of acute croup (laryngotracheobronchitis), as well as COVID-19 lung disease, prevention of bronchopulmonary dysplasia, and early sarcoidosis.
            </li>
            <li>
              <em>Mechanism of Action:</em> Passive diffusion across the cell membrane <MathTex tex="\rightarrow" /> high-affinity binding to cytoplasmic glucocorticoid receptors (GR) <MathTex tex="\rightarrow" /> dissociation of heat shock proteins <MathTex tex="\rightarrow" /> translocation of the drug-receptor complex into the nucleus. In the nucleus, it alters gene transcription: transactivation of anti-inflammatory proteins (notably{' '}
              <strong>
                lipocortin-1 / annexin A1
              </strong>
              , which directly inhibits phospholipase <MathTex tex="A_2" /> to halt the arachidonic acid cascade) and transrepression of pro-inflammatory transcription factors (NF-<MathTex tex="\kappa\text{B}" /> and AP-1), inhibiting cytokines, chemokines, and inflammatory enzymes. Candidates were also expected to mention the{' '}
              <strong>
                upregulation and restoration of responsiveness of down-regulated cell-surface <MathTex tex="\beta_2" />-adrenergic receptors
              </strong>
              .
            </li>
            <li>
              <em>Unwanted Effects:</em> Examiners rewarded a structured division between <strong>local adverse effects</strong> (which carried higher mark weightage: oropharyngeal candidiasis, dysphonia/hoarseness due to laryngeal muscle myopathy, coughing, and paradoxical bronchospasm) and <strong>systemic adverse effects</strong> resulting from swallowed or systemically absorbed drug (hypothalamic-pituitary-adrenal axis suppression, impaired glucose tolerance, skin thinning, and minor reduction in bone mineral density).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

export function AsthmaTreatmentPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [...PYQ_ITEMS.map((item) => item.id), 'at-pyq-cross-topic'];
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

  const isCrossTopicOpen = Boolean(openIds['at-pyq-cross-topic']);

  return (
    <section id="at-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Asthma Treatment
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

        {/* Related Cross-Topic Examination Questions on Asthma Pharmacotherapy */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                Related Cross-Topic Examination Questions on Asthma Pharmacotherapy
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2016 · Oct 2017 · Apr 2018 · Oct 2018
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Examiners regularly test medications used in asthma across broader clinical scenarios:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem('at-pyq-cross-topic')}
                aria-expanded={isCrossTopicOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isCrossTopicOpen
                    ? 'Hide Cross-Topic Questions & Examiners’ Reports'
                    : 'Show Cross-Topic Questions & Examiners’ Reports'}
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
                      October 2017 – Question 2 (Part a):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Describe the pharmacological interaction between chronic cigarette smoking and theophylline <em>(2 marks)</em>.
                      </li>
                      <li>
                        <em>Examiners&apos; Report Summary:</em> Pass rate for Question 2 was 37.5%. Candidates failed to explain that polycyclic aromatic hydrocarbons in tobacco smoke induce hepatic <strong>CYP1A2</strong> enzymes, significantly accelerating the hepatic metabolism and clearance of theophylline (a non-selective phosphodiesterase inhibitor and adenosine receptor antagonist), which necessitates higher maintenance doses in chronic smokers.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2018 – Question 6:
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Explain the potential uses of magnesium sulphate in anaesthesia and critical care <em>(10 marks)</em>.
                      </li>
                      <li>
                        <em>Examiners&apos; Report Summary:</em> Pass rate was 22.9%. Candidates could list severe asthma as an indication for <MathTex tex="\text{MgSO}_4" /> but failed to detail its mechanism: competitive inhibition of voltage-gated calcium entry into bronchial smooth muscle, inhibition of acetylcholine release from motor nerve terminals, and inhibition of histamine release from mast cells.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      October 2016 – Question 5 (Part b):
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> List and briefly describe the clinical use of glucocorticoids in your daily anaesthesia practice <em>(8 marks)</em>.
                      </li>
                      <li>
                        <em>Examiners&apos; Report Summary:</em> Only 3.4% passed. The examiners noted that candidates failed to provide clinical rationales or dosages for corticosteroids in treating <strong>bronchospasm and hyper-reactive airway conditions</strong> during the perioperative period.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong className="text-[#231F20] dark:text-[#FFFFFF]">
                      April 2018 – Question 4:
                    </strong>
                    <ul className="list-disc pl-5 mt-1.5 space-y-1">
                      <li>
                        <em>Question:</em> Compare and contrast atracurium and rocuronium <em>(10 marks)</em>.
                      </li>
                      <li>
                        <em>Examiners&apos; Report Summary:</em> Only 9.3% passed. Examiners noted that candidates failed to highlight that <strong>rocuronium is preferred in asthmatic patients</strong> because benzylisoquinolines (atracurium) provoke dose- and rate-dependent non-immunological histamine release, potentially triggering severe bronchospasm in patients with hyper-reactive airways.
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
