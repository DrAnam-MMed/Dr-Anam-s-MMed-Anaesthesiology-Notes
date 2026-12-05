import React, { useState } from 'react';
import { MathTex } from './MathTex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

interface PyqItem {
  id: string;
  title: string;
  questionNumber: string;
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  feedbackContent: React.ReactNode;
}

export const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'ards-pyq-apr-2017-saq3',
    title: '1. April 2017 — SAQ 3',
    questionNumber: 'SAQ 3',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 45-year-old man presented to ICU for severe community acquired pneumonia (CAP). He was later ventilated on Airway Pressure Release Ventilation (APRV) after he developed Acute Respiratory Distress Syndrome (ARDS).
        </p>
        <p>a) Outline the differences between AECC and Berlin criteria for definition of ARDS. (3 marks)</p>
        <p>b) State the management of this patient. (3 marks)</p>
        <p>
          c) Discuss the initial setting of APRV technique and the steps you would take to wean this patient from the ventilator. (4 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>89.8% pass rate</strong>.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (a):</strong> Well answered. Candidates enumerated the salient points of both classifications. Berlin was answered in greater depth, demonstrating modern theoretical knowledge.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (b):</strong> Answered very well. High marks were awarded to candidates who detailed general and specific ICU care (broad-spectrum antimicrobials, diagnostic workup, fluid balance).{' '}
          <em>
            Marks were deducted when candidates wrote exclusively about ventilation while ignoring holistic ICU management.
          </em>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (c):</strong>{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">The weakest section</strong>. Candidates knew the broad concept of APRV but{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            failed to enumerate the exact ventilator settings
          </strong>{' '}
          (e.g., <MathTex tex="P_{high}" /> set to plateau pressure{' '}
          <MathTex tex="\le 30\text{ cmH}_2\text{O}" />, <MathTex tex="T_{high}" /> 4–6 seconds,{' '}
          <MathTex tex="P_{low} = 0\text{ cmH}_2\text{O}" />, and <MathTex tex="T_{low}" /> 0.2–0.8 seconds to terminate at 75% of peak expiratory flow). Weaning was poorly understood; candidates described conventional weaning instead of the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            &ldquo;Drop and Grope&rdquo; technique (decreasing <MathTex tex="P_{high}" /> by 1–2{' '}
            <MathTex tex="\text{cmH}_2\text{O}" /> while increasing <MathTex tex="T_{high}" /> by 0.5–1.0 s until transitioning to pure CPAP)
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'ards-pyq-apr-2019-saq2',
    title: '2. April 2019 — SAQ 2',
    questionNumber: 'SAQ 2',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 57-year-old manager has been ventilated since two weeks ago for ARDS due to urosepsis. For the past 3 days she requires FiO2 of 0.4 with a PEEP of 5 cm H2O and pressure support of 8 cmH20. Her spontaneous breathing trials (SBT) has been poor with her tidal volumes between 125 and 150 ml and her respiratory rates at 35 breaths per minute after only 10 minutes of spontaneous breathing.
        </p>
        <p>a. What differential diagnosis should you consider in her who has failed the SBT? (4 marks)</p>
        <p>b. What diagnostic steps can you consider to help you sort through this differentials? (4 marks)</p>
        <p>c. When would you consider placing a tracheostomy tube in this patient? (2 marks)&rdquo;</p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>35.7% pass rate (Significant Fail)</strong>.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (a):</strong> Candidates merely stopped the trial without systematically investigating{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            reversible causes of weaning failure
          </strong>
          . High marks required grouping causes into:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">High Workload / Excessive Demand:</em> Sepsis, fever, increased dead space, high CO₂ production from overfeeding, metabolic acidosis.
            </li>
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">Impaired Respiratory Muscle Capacity:</em> Critical illness polymyoneuropathy, persistent residual neuromuscular blockade, diaphragm fatigue, malnutrition, and electrolyte deficiencies.
            </li>
          </ol>
          <p className="mt-1.5">
            <em>Critical Mistake:</em> Candidates cited Guillain-Barré and Myasthenia Gravis (unrealistic in this scenario) while failing to mention{' '}
            <strong className="text-[#231F20] dark:text-[#E6E2DA]">
              hypomagnesaemia, hypophosphataemia, and hypokalaemia
            </strong>
            .
          </p>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (b):</strong> Candidates jumped to random tests without structured physical examination (checking for fluid overload, abdominal compartment syndrome, muscle weakness). Very few candidates discussed the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            metabolic cart / indirect calorimetry
          </strong>{' '}
          to differentiate excessive CO₂ production from excessive dead space.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (c):</strong> Candidates quoted arbitrary rules like &ldquo;failing SBT 3 times&rdquo;. Examiners clarified that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            tracheostomy timing is individualized
          </strong>
          , indicated for anticipated prolonged weaning, impaired airway protection, neurological deficit, or severe secretion retention.
        </li>
      </ul>
    ),
  },
  {
    id: 'ards-pyq-oct-2015-saq1',
    title: '3. October 2015 — SAQ 1',
    questionNumber: 'SAQ 1',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 65-year-old woman was scheduled for exploratory laparotomy due to intestinal obstruction. At induction of anaesthesia, a large amount of foul smelling fluid was found gushing out of her mouth and nose. Following surgery the patient was sent to ICU for postoperative ventilation as aspiration was suspected. On the 3rd postoperative day the following were noted: FiO2 0.6, PaO2 50 mmHg, PaCO2 48 mmHg, HCO3 28 mmol/L, BE -2, pH 7.32, serum urea 5.5 mmol/L, Na+ 138 mmol/L, K+ 3.5 mmol/L, Ca++ 2.1 mmol/L, Mg++ 0.4mmol/L.
        </p>
        <p>a) How would you optimise oxygenation in this patient? (7 marks)</p>
        <p>
          b) What are the implications of this serum Mg++ value in this critically ill patient? Outline the management of this abnormality. (3 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>53.2% pass rate</strong>.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          The patient had developed{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            severe ARDS secondary to gastric aspiration (<MathTex tex="\text{PaO}_2/\text{FiO}_2 = 50 / 0.6 = 83.3\text{ mmHg}" />)
          </strong>{' '}
          compounded by severe hypomagnesaemia.
        </li>
        <li>
          Most candidates recognized ARDS, but{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            failed to score more than 7 marks because they did not structure their answers according to the ARDS escalation bundle
          </strong>
          :
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Step 1: ARDSNet low tidal volume (6 mL/kg PBW) + Pplat &lt; 30 cmH₂O + PEEP titration.</li>
            <li>Step 2: Early neuromuscular blockade infusion (cisatracurium).</li>
            <li>
              Step 3: Prone positioning for <MathTex tex="\ge 16\text{ hours/day}" />.
            </li>
            <li>Step 4: Conservative fluid protocol.</li>
            <li>Step 5: Rescue therapies (APRV, inhaled prostacyclin/iNO, VV-ECMO referral).</li>
          </ul>
        </li>
        <li>
          Candidates failed part (b) by being unable to identify the clinical consequences of hypomagnesaemia:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            cardiac arrhythmias (Torsades de Pointes), refractory hypokalemia and hypocalcemia, muscle weakness delaying weaning, and altered neuromuscular transmission
          </strong>
          ; treatment requires IV magnesium sulphate replacement with cardiac monitoring.
        </li>
      </ul>
    ),
  },
  {
    id: 'ards-pyq-oct-2012-saq5',
    title: '4. October 2012 — SAQ 5',
    questionNumber: 'SAQ 5',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>&ldquo;A patient with severe pain following chest trauma becomes progressively hypoxic and dyspnoeic.</p>
        <p>b) Differential diagnoses? (2 marks)</p>
        <p>
          c) If he needs ventilator support, how can you reduce the risks of developing acute respiratory distress syndrome? (4 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>61.5% pass rate</strong>.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (b):</strong> Candidates listed general causes (myocardial infarction, fat embolism) while missing immediate trauma-related diagnoses:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            expanding pneumothorax, massive haemothorax, progressive pulmonary contusion, and worsening atelectasis from pain-induced hypoventilation
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Section (c):</strong> Candidates focused exclusively on low tidal volume ventilation and neglected holistic prevention bundles:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">VAP / Infection Prevention:</em> Strict pulmonary toilet, hand hygiene, subglottic suctioning, early mobilization, line care.
            </li>
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">Lung-Protective Mechanical Support:</em> Low <MathTex tex="V_T" /> (6 mL/kg PBW), <MathTex tex="P_{plat} < 30\text{ cmH}_2\text{O}" />, optimal PEEP, permissive hypercapnia, early trial of CPAP/NIV.
            </li>
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">Judicious Fluid Administration:</em> Restrictive fluid management targeting urine output 0.5–1.0 mL/kg/h to avoid fluid extravasation into contused lung parenchyma.
            </li>
            <li>
              <em className="text-[#231F20] dark:text-[#E6E2DA]">Adequate Analgesia:</em> Regional techniques (thoracic epidural, paravertebral, or erector spinae plane block) to facilitate deep breathing and avoid prolonged invasive ventilation.
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
];

export function ArdsPyqSection() {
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
    <section id="ards-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Conjoint Part II SAQs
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
                    Question Number: {item.questionNumber}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1.5">{item.questionContent}</div>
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
                    {item.feedbackContent}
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
