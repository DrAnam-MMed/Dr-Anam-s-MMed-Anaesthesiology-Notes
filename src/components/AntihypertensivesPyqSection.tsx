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
  questionLabel: string;
  questionContent: React.ReactNode;
  passingRate?: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'ah-pyq-oct-2024-q5',
    title: '1. October 2024 — Question 5',
    questionLabel: 'Question Text',
    questionContent: (
      <div className="space-y-1.5">
        <p>
          <strong>a)</strong> Classify drugs that can be used in the management of intraoperative hypertensive crisis according to their mechanism of action. Give one example for each class. <em>(3 marks)</em>
        </p>
        <div>
          <p>
            <strong>b)</strong> Regarding <strong>esmolol</strong>:
          </p>
          <ul className="list-none pl-4 mt-1 space-y-1">
            <li>
              <strong>i)</strong> Briefly describe its mechanism of action <em>(1 mark)</em> and its effects on the cardiovascular system <em>(2 marks)</em>. <em>(3 marks)</em>
            </li>
            <li>
              <strong>ii)</strong> Outline its side effects. <em>(2.5 marks)</em>
            </li>
            <li>
              <strong>iii)</strong> List its clinical indications. <em>(1.5 marks)</em>
            </li>
          </ul>
        </div>
      </div>
    ),
    passingRate: (
      <span>
        <strong>45.7%</strong> (Mean: 4.73, Median: 4.77)
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Over-answering &amp; structural failure in Part (a):</strong> Candidates wrote long paragraphs on mechanisms of action when the stem explicitly asked <strong>only to classify and provide one example</strong>.
        </li>
        <li>
          <strong>Unsuitable drug routes:</strong> Listing oral antihypertensives or oral vasodilators. Oral agents are <strong>completely unacceptable</strong> for intraoperative hypertensive crises due to unpredictable absorption and slow onset.
        </li>
        <li>
          <strong>Misunderstanding diuretics:</strong> Listing furosemide as an acute antihypertensive agent. The examiners noted furosemide&apos;s primary intraoperative indication is fluid balance, <strong>not acute crisis management</strong>.
        </li>
        <li>
          <strong>Omitting anaesthetic agents:</strong> Candidates routinely forgot that <strong>volatile inhalational agents, IV opioids (e.g., remifentanil), and magnesium sulphate</strong> are acceptable and core intraoperative antihypertensive classes.
        </li>
        <li>
          <strong>Receptor &amp; intracellular signalling errors in Esmolol:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Candidates confused agonism and antagonism, with some describing esmolol as a <MathTex tex="\beta" />-agonist.
            </li>
            <li>
              Misidentified the GPCR: Esmolol blocks{' '}
              <strong>
                <MathTex tex="\beta_1" />-receptors coupled to <MathTex tex="G_s" />
              </strong>
              , inhibiting adenylyl cyclase, reducing intracellular cyclic AMP (cAMP), and decreasing protein kinase A (PKA)-mediated phosphorylation of L-type <MathTex tex="Ca^{2+}" /> channels.
            </li>
          </ul>
        </li>
        <li>
          <strong>Missed renal-cardiovascular axis:</strong> While most cited negative inotropy, chronotropy, and dromotropy, <strong>almost all failed to mention the juxtaglomerular effect</strong>:{' '}
          <MathTex tex="\beta_1" />-blockade in the juxtaglomerular apparatus inhibits renin release, subsequently attenuating angiotensin II-mediated vasoconstriction and aldosterone-mediated sodium/water retention.
        </li>
        <li>
          <strong>Loss of selectivity at high doses:</strong> Most candidates failed to highlight that cardioselectivity is <strong>dose-dependent</strong>; higher doses produce <MathTex tex="\beta_2" />-blockade (e.g., bronchospasm, peripheral vasoconstriction).
        </li>
        <li>
          <strong>Narrow clinical scope:</strong> Restricting esmolol&apos;s indications purely to intraoperative hypertension, omitting <strong>blunting of sympathetic responses during induction, laryngoscopy, intubation, and emergence</strong>, as well as the management of <strong>supraventricular tachycardia (SVT)</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'ah-pyq-oct-2018-q5',
    title: '2. October 2018 — Question 5',
    questionLabel: 'Question Text',
    questionContent: (
      <div className="space-y-1.5">
        <p>Describe the mechanisms of action and therapeutic uses of the following drugs:</p>
        <ul className="list-none pl-4 space-y-1">
          <li>
            <strong>a)</strong> Angiotensin converting enzyme (ACE) inhibitors <em>(5 marks)</em>
          </li>
          <li>
            <strong>b)</strong> Calcium channel blockers (CCBs) <em>(5 marks)</em>
          </li>
        </ul>
      </div>
    ),
    passingRate: (
      <span>
        <strong>41.3%</strong>
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>ACE Inhibitors — MOA omissions:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Candidates fixated on bradykinin-induced dry cough (an adverse effect not asked for) but <strong>failed to explain the vascular mechanics</strong>: ACE inhibitors dilate <strong>both systemic arterial resistance vessels and capacitance veins</strong> via dual mechanisms: blocking Angiotensin II production and preventing bradykinin degradation.
            </li>
            <li>
              Missed <strong>sympathetic down-regulation</strong>: Blocking Ang II-mediated presynaptic release and reuptake of noradrenaline.
            </li>
            <li>
              Missed <strong>renal haemodynamics</strong>: Blocking Ang II actions on efferent arterioles and aldosterone synthesis, thereby promoting natriuresis and diuresis.
            </li>
            <li>
              Missed <strong>reverse remodelling</strong>: Direct inhibition of cardiac and vascular wall hypertrophy and remodelling.
            </li>
          </ul>
        </li>
        <li>
          <strong>ACE Inhibitors — Therapeutic uses:</strong> Failed to cite survival benefits in <strong>left ventricular dysfunction / congestive heart failure</strong>, post-myocardial infarction remodelling prevention, and delaying <strong>diabetic nephropathy</strong> progression.
        </li>
        <li>
          <strong>CCBs — Superficial MOA:</strong> Simply stating &ldquo;blocks calcium channels&rdquo; earned zero marks. Candidates must specify binding to <strong>voltage-gated L-type calcium channels</strong>, stabilizing the channel in its <strong>closed, inactive conformation</strong>.
        </li>
        <li>
          <strong>CCBs — Lack of electrophysiological depth:</strong> Failed to explain both vascular smooth muscle relaxation and distinct cardiac tissue effects: negative chronotropy/dromotropy (slowing Phase 0 and Phase 4 depolarization in SA and AV nodes) and negative inotropy (reducing Phase 2 plateau influx in working myocytes).
        </li>
        <li>
          <strong>Confusing indications with toxicities:</strong> Many listed &ldquo;prolongation of neuromuscular blockade&rdquo; under therapeutic indications rather than adverse drug interactions. Missed extra-cardiovascular indications: <strong>tocolysis</strong> (e.g., nifedipine), <strong>subarachnoid haemorrhage vasospasm prophylaxis</strong> (nimodipine), and <strong>Raynaud’s phenomenon</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'ah-pyq-oct-2015-q6',
    title: '3. October 2015 — Question 6',
    questionLabel: 'Question Text',
    questionContent: (
      <p>
        List classes of drugs that may be used to manage an intraoperative hypertensive crisis and briefly outline their mechanisms of action. <em>(10 marks)</em>
      </p>
    ),
    passingRate: (
      <span>
        <strong>29.0%</strong>
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>The &ldquo;Clinical Management&rdquo; trap:</strong> Candidates spent time writing about clinical algorithms (checking depth of anaesthesia, recalibrating arterial lines, checking surgical stimulation), which <strong>carried zero marks in a basic pharmacology paper</strong>.
        </li>
        <li>
          <strong>Outpatient vs. Intraoperative dissociation:</strong> Regurgitating oral regimens (e.g., ACE inhibitors, oral diuretics, methyldopa) instead of <strong>rapid, titratable, intravenous or inhalational agents</strong>.
        </li>
        <li>
          <strong>
            <MathTex tex="\beta" />-Blocker misconception:
          </strong>{' '}
          Candidates commonly claimed <MathTex tex="\beta" />-blockers lower blood pressure through direct vasodilation, rather than <strong>negative inotropy and negative chronotropy</strong> reducing cardiac output.
        </li>
        <li>
          <strong>Receptor confusion:</strong> Confusing <MathTex tex="\alpha_1" />-agonists with <MathTex tex="\alpha_2" />-antagonists.
        </li>
        <li>
          <strong>Misclassifying hydralazine:</strong> Describing hydralazine as a calcium channel blocker instead of a direct arteriolar smooth muscle vasodilator.
        </li>
        <li>
          <strong>Morphine fallacy:</strong> Claiming morphine lowers blood pressure through histamine release as an intended therapeutic mechanism.
        </li>
      </ul>
    ),
  },
  {
    id: 'ah-pyq-apr-2017-q6',
    title: '4. April 2017 — Question 6',
    questionLabel: 'Question Text',
    questionContent: (
      <p>
        Discuss the agents used in the acute management of hypertension in pregnancy. <em>(10 marks)</em>
      </p>
    ),
    passingRate: (
      <span>
        <strong>21.5%</strong>
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Failure to state pharmacological prerequisites:</strong> Candidates failed to define what an ideal acute obstetric antihypertensive requires: safety for mother and fetus, high oral bioavailability if enteral, or preferably intravenous with <strong>rapid onset, titratability, and maintenance of uteroplacental perfusion</strong>.
        </li>
        <li>
          <strong>Incomplete drug profiles:</strong> Omitting exact maternal and fetal dosages, precise receptor MOA, and dual maternal-fetal adverse effect profiles.
        </li>
        <li>
          <strong>Magnesium sulphate role confusion:</strong> Citing <MathTex tex="MgSO_4" /> as a primary antihypertensive agent rather than specifically identifying its role as <strong>seizure prophylaxis and treatment in severe pre-eclampsia/eclampsia</strong> (with secondary mild peripheral vasodilatory effects).
        </li>
        <li>
          <strong>Methyldopa misplacement:</strong> Describing methyldopa as a first-line acute drug, failing to clarify that it is predominantly a <strong>chronic agent</strong> (due to central active metabolite synthesis taking hours to act), though continued acutely alongside parenteral vasodilators like hydralazine.
        </li>
        <li>
          <strong>Omitting contraindicated classes:</strong> High-scoring answers explicitly discuss why specific classes are <strong>contraindicated</strong> in pregnancy (e.g., <strong>ACE inhibitors/ARBs</strong> causing fetal renal dysgenesis, oligohydramnios, and neonatal anuria; <strong>diuretics</strong> causing maternal intravascular volume depletion in an already volume-contracted pre-eclamptic state, unless pulmonary edema supervenes).
        </li>
      </ul>
    ),
  },
  {
    id: 'ah-pyq-apr-2014-q6',
    title: '5. April 2014 — Question 6',
    questionLabel: 'Question Text',
    questionContent: (
      <p>
        Outline the potential advantages and disadvantages of perioperative beta-blockade. <em>(10 marks)</em>
      </p>
    ),
    passingRate: (
      <span>
        <strong>39.0%</strong>
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Final Exam clinical style vs. Primary Pharmacology depth:</strong> Candidates answered from a general clinical overview perspective without basic pharmacological rigor (receptor kinetics, downstream signalling, exact supply/demand balance mechanisms).
        </li>
        <li>
          <strong>
            Superficial myocardial <MathTex tex="O_2" /> mechanics:
          </strong>{' '}
          Simply stating &ldquo;reduces ischemia&rdquo; was inadequate. Candidates must detail:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong>Demand reduction:</strong> Decreased heart rate and contractility reduce myocardial workload (<MathTex tex="MVO_2" />).
            </li>
            <li>
              <strong>Supply augmentation:</strong> Prolongation of diastole directly maximizes coronary perfusion time.
            </li>
          </ul>
        </li>
        <li>
          <strong>Omission of key non-cardiac benefits:</strong> Failing to mention thyroid storm / anti-hyperthyroid sympathetic attenuation and perioperative long-term cardioprotection in high-risk vascular patients.
        </li>
        <li>
          <strong>Incomplete adverse profile:</strong> Mentioning bradycardia but omitting <strong>vasopressor-resistant hypotension</strong>, severe bronchospasm in reactive airways, metabolic dysregulation, and the <strong>masking of hypoglycemia and signs of light anaesthesia</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'ah-pyq-oct-2019-q5',
    title: '6. October 2019 — Question 5',
    questionLabel: 'Question Context',
    questionContent: (
      <p>
        Classified under groups of cardiovascular/renal drugs (antihypertensives/diuretics) requiring candidates to classify <strong>five distinct classes of drugs</strong>, outline exact receptors, and define downstream intracellular cascades.
      </p>
    ),
    reportContent: (
      <p>
        Candidates failed to provide 5 distinct groups, gave incorrect drug examples, and failed to link specific receptors to cellular effectors.
      </p>
    ),
  },
];

export function AntihypertensivesPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = PYQ_ITEMS.map((item) => item.id);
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

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
          Past Year Conjoint Examination Questions on Antihypertensives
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
                    <strong className="text-[#D59F0F]">{item.questionLabel}:</strong>
                    <div className="mt-1.5 pl-4 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  {item.passingRate && (
                    <li>
                      <strong className="text-[#D59F0F]">Passing Rate:</strong>{' '}
                      <span className="text-[#231F20] dark:text-[#E6E2DA]">{item.passingRate}</span>
                    </li>
                  )}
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
                        ? 'Hide Key Examiner Critiques & Traps'
                        : 'Show Key Examiner Critiques & Traps'}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {/* Collapsible Key Examiner Critiques & Traps */}
              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
                  <h6 className="font-serif text-base sm:text-lg font-semibold text-[#D59F0F]">
                    Key Examiner Critiques &amp; Traps:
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
