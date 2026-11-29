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
    id: 'sym-pyq-apr-2014-q4',
    title: '1. April 2014 — Question 4',
    marksAllocated: '10 marks',
    questionContent: (
      <p>
        Compare and contrast the cardiovascular effects of noradrenaline, dobutamine and milrinone.{' '}
        <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        A total of 110 candidates sat for the paper (3 candidates did not attempt this question);{' '}
        <strong>54.5% of candidates passed</strong>. The examiners noted that the question was poorly answered by the majority.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Failure to Synthesize a Comparison:</strong> Most candidates did not truly compare and contrast the three agents. Tabulating the drugs and filling columns with directional arrows or symbols (such as <MathTex tex="\uparrow" />, <MathTex tex="\downarrow" />, <MathTex tex="\pm" />, <MathTex tex="+" />, <MathTex tex="-" />) without descriptive explanation or mechanistic discussion did not earn passing marks. Most candidates merely wrote fragmented short notes on individual agents.
        </li>
        <li>
          <strong>Factual Inaccuracies &amp; Superficiality:</strong> Candidate knowledge was critiqued as alarmingly shallow. Glaring inaccuracies included asserting that <strong>noradrenaline causes marked tachycardia</strong> (overlooking baroreceptor reflex buffering), that <strong>dobutamine causes vasoconstriction</strong>, or that <strong>milrinone increases systemic vascular resistance</strong>.
        </li>
        <li>
          <strong>Deficit in Inodilator Pharmacology:</strong> Candidates exhibited very poor knowledge regarding <strong>milrinone</strong>; many either omitted it entirely or provided conflicting facts.
        </li>
        <li>
          <strong>Receptor and Hemodynamic Misalignment:</strong> Mechanisms of action were poorly explained, incorrect receptors were cited, and candidates failed to integrate the physiological relationships among <strong>contractility, stroke volume, cardiac output, heart rate, and systemic blood pressure</strong> across the three drugs.
        </li>
        <li>
          <strong>Omission of Vascular Parameters:</strong> While candidates mentioned vasoconstriction and vasodilation, they failed to relate these changes to <strong>systemic vascular resistance (SVR)</strong> and <strong>pulmonary vascular resistance (PVR)</strong>. Crucial pharmacological descriptors such as <strong>vasopressor, inotrope, and inodilator</strong> were omitted, and standard cardiovascular abbreviations (e.g., SVR, PVR, CO, CI) were frequently misused.
        </li>
        <li>
          <strong>Master&apos;s Exam Strategy:</strong> Structure comparisons around physiological parameters: Inotropy (contractility), Chronotropy (heart rate), Lusitropy (diastolic relaxation), SVR (afterload), PVR, and Myocardial Oxygen Demand (<MathTex tex="\text{MVO}_2" />). Emphasize that noradrenaline is a potent <MathTex tex="\alpha_1" />-vasopressor with modest <MathTex tex="\beta_1" />-inotropic action that elicits baroreceptor-mediated reflex bradycardia; dobutamine is a synthetic <MathTex tex="\beta_1" />-inodilator with mild <MathTex tex="\beta_2" />-vasodilation and <MathTex tex="\alpha_1" />-activity; and milrinone is a non-catecholamine PDE-3 inhibitor functioning as a balanced systemic and pulmonary inodilator.
        </li>
      </ul>
    ),
  },
  {
    id: 'sym-pyq-apr-2015-q6a',
    title: '2. April 2015 — Question 6 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b evaluated Ondansetron for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Write short notes on the following: a) Ephedrine <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        The overall pass rate for Question 6 was <strong>25.6%</strong>. The examiners highlighted a widespread lack of in-depth postgraduate knowledge on this core drug.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Chemical and Structural Classification:</strong> Candidates were uncertain whether ephedrine is a catecholamine or a non-catecholamine (it is a synthetic non-catecholamine sympathomimetic). None of the candidates mentioned its <strong>stereoisomers</strong>.
        </li>
        <li>
          <strong>Functional Misidentification:</strong> Many candidates erroneously identified ephedrine strictly as an inotrope rather than recognizing its primary clinical role as a <strong>vasopressor</strong>.
        </li>
        <li>
          <strong>Mechanism of Action Pitfalls:</strong> Surprisingly few candidates identified that ephedrine has <strong>both direct and indirect actions</strong>. Many were confused about the definition of indirect action, mistakenly describing it as a &ldquo;<MathTex tex="\beta" />-receptor effect&rdquo; rather than the <strong>displacement and release of stored endogenous noradrenaline from presynaptic vesicles</strong>. None mentioned its action at <strong><MathTex tex="\beta_3" />-adrenoceptors</strong> in adipose tissue.
        </li>
        <li>
          <strong>Pharmacodynamic Errors:</strong> While tachyphylaxis was widely recalled, several candidates incorrectly stated that ephedrine causes <strong>reflex bradycardia</strong> (ephedrine causes direct and indirect <MathTex tex="\beta_1" />-mediated tachycardia).
        </li>
        <li>
          <strong>Pharmacokinetics and Metabolism:</strong> Very few candidates noted that ephedrine possesses <strong>good oral bioavailability</strong>, can be given intranasally, and is combined with antihistamines as a decongestant; many incorrectly assumed 100% bioavailability or that it can only be administered intravenously. Crucially, candidates failed to state that <strong>ephedrine is resistant to metabolism by monoamine oxidase (MAO) and catechol-O-methyltransferase (COMT)</strong>, which explains its prolonged duration of action.
        </li>
        <li>
          <strong>Clinical Indications and Obstetric Context:</strong> Clinical uses were under-reported, particularly its role in treating <strong>hypotension following subarachnoid block</strong>. Candidates failed to explain that ephedrine produces a <strong>less favorable fetal blood gas profile (lower umbilical arterial pH / fetal acidosis)</strong> compared to pure <MathTex tex="\alpha_1" />-agonists like phenylephrine. Additionally, several candidates inaccurately identified ephedrine as an emergency drug for cardiac arrest resuscitation.
        </li>
      </ul>
    ),
  },
  {
    id: 'sym-pyq-apr-2021-q4',
    title: '3. April 2021 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Classify sympathomimetics correctly with appropriate examples.
        </li>
        <li>
          <strong>b)</strong> Compare and contrast the use of phenylephrine and ephedrine in obstetric practice.
        </li>
      </ul>
    ),
    performance: (
      <span>
        This question was an extreme discriminator: <strong>only 6 out of 105 candidates (5.71%) passed Part a</strong>. Overall candidate performance on the question was exceptionally poor.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Classification Architecture (Part a):</strong> The expected standard was to classify sympathomimetics mechanistically by how they act on adrenergic receptors: <strong>direct-acting, indirect-acting, or mixed-acting</strong>, accompanied by appropriate clinical examples.
        </li>
        <li>
          <strong>The &ldquo;Mixed&rdquo; Misconception:</strong> Multiple candidates demonstrated a fundamental misunderstanding of &ldquo;mixed-acting,&rdquo; mistakenly describing it as an agent acting on a combination of <em>both <MathTex tex="\alpha" /> and <MathTex tex="\beta" /> receptors</em>, rather than combining <strong>direct receptor agonism with indirect vesicular release</strong>.
        </li>
        <li>
          <strong>Gross Classification Errors:</strong> A major mistake was restricting the classification of sympathomimetics purely to inotropic drugs. Alarmingly, some candidates included <strong>adrenoceptor antagonists (such as <MathTex tex="\beta" />-blockers or <MathTex tex="\alpha" />-blockers)</strong> within the sympathomimetic classification.
        </li>
        <li>
          <strong>Inadequate Definitions:</strong> Candidates who defined sympathomimetics tautologically using the root words (&ldquo;mimic&rdquo; or &ldquo;sympathetic system&rdquo;) scored zero. Vague statements such as &ldquo;drugs affecting the sympathetic nervous system&rdquo; were rejected because they failed to specify whether the drug functions as an agonist or antagonist.
        </li>
        <li>
          <strong>Obstetric Comparison Pitfalls (Part b):</strong> Candidates wasted significant examination time rewriting the prompt to explain why maternal hypotension develops following subarachnoid block, which was completely unrewarded.
        </li>
        <li>
          <strong>Dosing vs. Dilution Omissions:</strong> While 45.7% described drug dilutions and concentrations, they failed to specify the <strong>actual clinical bolus doses administered</strong>.
        </li>
        <li>
          <strong>Metabolic Pathways:</strong> Pharmacokinetic details lacked metabolic specifics; very few mentioned the role of <strong>monoamine oxidase (MAO)</strong> in metabolizing phenylephrine versus ephedrine&apos;s resistance to MAO/COMT.
        </li>
        <li>
          <strong>Systemic Pharmacodynamics:</strong> Only 4 candidates noted the <strong>arrhythmogenic potential</strong> of ephedrine. One-third failed to describe <strong>tachyphylaxis</strong> with ephedrine, and of those who did, only a third correctly explained its mechanism (depletion of presynaptic vesicular noradrenaline stores).
        </li>
        <li>
          <strong>Fetal Acid-Base Dynamics:</strong> <strong>37% of candidates completely omitted the effects on umbilical cord blood gases</strong>, failing to explain that ephedrine crosses the placenta to stimulate fetal metabolism via <MathTex tex="\beta" />-adrenoceptors, driving fetal acidosis.
        </li>
      </ul>
    ),
  },
  {
    id: 'sym-pyq-apr-2023-q5',
    title: '4. April 2023 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 2 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> List the different mechanisms on how inotropic drugs exert their effect. <em>(3 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Explain the metabolism of noradrenaline. <em>(2 marks)</em>
        </li>
        <li>
          <strong>c)</strong> Compare and contrast the cardiovascular effects of milrinone and Dobutamine. <em>(5 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        Only <strong>23% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Inotropic Signaling Pathways (Part a):</strong> This section was poorly answered. Candidates spent time listing adrenergic receptor subclasses (<MathTex tex="\alpha" /> and <MathTex tex="\beta" />), which did not address the question. Others explained the mechanism of vasoconstriction rather than <strong>cardiac inotropy</strong>. Merely elaborating on actin-myosin cross-bridge cycling with increased intracellular calcium was insufficient to gain marks. Expected answers required detailing the distinct molecular pharmacological pathways:
          <ol className="list-decimal pl-5 mt-2 space-y-1.5">
            <li>
              <strong><MathTex tex="\beta_1" />-adrenoceptor / <MathTex tex="G_s" /> protein / Adenylyl cyclase activation</strong>, elevating cyclic AMP (cAMP) and activating Protein Kinase A (PKA) to augment L-type calcium channel influx (e.g., adrenaline, dobutamine, dopamine).
            </li>
            <li>
              <strong>Phosphodiesterase-3 (PDE-3) inhibition</strong>, preventing intracellular cAMP breakdown (e.g., <strong>milrinone</strong>).
            </li>
            <li>
              <strong>Myocardial cell-membrane <MathTex tex="\text{Na}^+/\text{K}^+" />-ATPase inhibition</strong>, elevating intracellular sodium and reversing the <MathTex tex="\text{Na}^+/\text{Ca}^{2+}" /> exchanger to raise cytosolic calcium (e.g., digoxin).
            </li>
            <li>
              <strong>Direct calcium sensitization of troponin C</strong> (e.g., <strong>levosimendan</strong>).
            </li>
          </ol>
        </li>
        <li>
          <strong>Noradrenaline Metabolism (Part b):</strong> Generally answered well, but examiners noted that candidates who only cited MAO and COMT received average marks; higher marks required detailing the sequential metabolic degradation into <strong>normetanephrine, 3,4-dihydroxymandelic acid (DOMA), and final urinary excretion as vanillylmandelic acid (VMA / 4-hydroxy-3-methoxymandelic acid)</strong>.
        </li>
        <li>
          <strong>Cardiovascular Comparison (Part c):</strong> Answered poorly. Candidates struggled with the systemic cardiovascular profile of <strong>milrinone</strong>. While most correctly noted that both drugs augment contractility and cardiac output, they consistently failed to compare their vascular effects—specifically, that <strong>milrinone is a balanced arterial and venous inodilator that significantly reduces both systemic vascular resistance (SVR) and pulmonary vascular resistance (PVR)</strong>, whereas dobutamine&apos;s net vascular effect depends on dose-dependent balances between <MathTex tex="\beta_2" />-vasodilation and <MathTex tex="\alpha_1" />-vasoconstriction.
        </li>
      </ul>
    ),
  },
  {
    id: 'sym-pyq-apr-2025-q5',
    title: '5. April 2025 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 3 marks, Part c = 3 marks, Part d = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Explain the terms direct and indirect acting sympathomimetics. <em>(2 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Briefly discuss how ephedrine works as a sympathomimetic agent. <em>(3 marks)</em>
        </li>
        <li>
          <strong>c)</strong> Briefly describe the potential cardiovascular side effects of phenylephrine. <em>(3 marks)</em>
        </li>
        <li>
          <strong>d)</strong> Outline why phenylephrine is preferred to ephedrine in maternal hypotension. <em>(2 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        A total of <strong>75% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Direct vs. Indirect Definitions (Part a):</strong> Candidates performed well, explaining that direct agents bind and activate adrenoceptors (<MathTex tex="\alpha" />, <MathTex tex="\beta" />) directly, whereas indirect agents increase synaptic catecholamine concentrations by promoting presynaptic release or inhibiting reuptake. However, <strong>dopamine receptors were frequently omitted</strong> from the classification of direct receptors.
        </li>
        <li>
          <strong>Mechanism of Ephedrine (Part b):</strong> Candidates frequently overlooked that <strong>ephedrine&apos;s primary action is indirect</strong>—inhibiting neuronal norepinephrine reuptake and displacing norepinephrine from storage vesicles into the synaptic cleft to bind postsynaptic <MathTex tex="\alpha" /> and <MathTex tex="\beta" /> receptors, sustaining or increasing heart rate. For its direct effects, candidates described vascular <MathTex tex="\alpha_1" />-mediated vasoconstriction (elevating SVR and blood pressure) and cardiac <MathTex tex="\beta_1" />-mediated inotropy and chronotropy, but <strong>frequently missed bronchial <MathTex tex="\beta_2" />-receptor stimulation producing bronchodilation</strong>.
        </li>
        <li>
          <strong>Phenylephrine Cardiovascular Toxicity (Part c):</strong> This was the <strong>poorest performing section of the question</strong>. Candidates were expected to explain that intense vascular <MathTex tex="\alpha_1" />-adrenoceptor stimulation causes rapid elevations in systemic vascular resistance (SVR) and blood pressure, triggering <strong>baroreceptor-mediated reflex bradycardia</strong>. In patients with hypovolemia, sepsis, or baseline cardiac dysfunction, <strong>phenylephrine abruptly increases afterload disproportionately to preload, leading to reduced stroke volume and cardiac output</strong>, which can precipitate acute heart failure, myocardial ischemia/angina, or exacerbate pulmonary hypertension.
        </li>
        <li>
          <strong>Obstetric Preference Mechanism (Part d):</strong> Candidates correctly identified that phenylephrine is associated with <strong>higher umbilical arterial pH (lower incidence of fetal acidosis)</strong> in elective Cesarean section compared to ephedrine. Mechanistically, ephedrine has high lipid solubility, readily crosses the placenta, and <strong>directly activates fetal <MathTex tex="\beta" />-adrenoceptors to stimulate fetal metabolic rate and oxygen consumption</strong>, driving anaerobic metabolism and acidosis.
        </li>
        <li>
          <strong>Critical Obstetric Pitfall:</strong> The examiners strongly warned that many candidates erroneously attributed fetal acidosis from ephedrine to <strong>&ldquo;ion trapping&rdquo;</strong>. Ion trapping occurs with weak bases (such as local anesthetics); it does not explain ephedrine-induced fetal hypermetabolic acidosis.
        </li>
      </ul>
    ),
  },
];

export function SympathomimeticsPyqSection() {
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
    <section id="sym-sec-10" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Sympathomimetics
          </p>
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
            10. Past Years Questions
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

      <div className="space-y-5">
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
                    <div className="mt-1.5 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Candidates performance:</strong>{' '}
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
      </div>
    </section>
  );
}
