import React, { useState } from 'react';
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
    id: 'dm-pyq-oct-2023-saq1',
    title: '1. October 2023 — SAQ 1',
    questionNumber: 'SAQ 1',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        &ldquo;A 56-year-old diabetic man underwent an elective laparoscopic right hemicolectomy for colonic carcinoma. Induction of anaesthesia was followed by IV rocuronium after bag-mask ventilation was possible. Direct laryngoscopy was attempted multiple times with difficulty, and he was intubated using fibreoptic technique through a supraglottic airway device.&rdquo;
      </blockquote>
    ),
    performance: (
      <span>
        Moderately answered; candidates recognized the technical steps of rescue airway management through a supraglottic airway (SGA), but frequently missed the{' '}
        <strong>
          underlying pathophysiological etiology linking long-standing diabetes to unexpected difficult laryngoscopy
        </strong>
        .
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          Candidates failed to highlight{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            diabetic stiff joint syndrome (cheiroarthropathy)
          </strong>{' '}
          resulting from non-enzymatic glycosylation of collagen, which causes atlanto-occipital immobility and restricted subglottic soft-tissue compliance.
        </li>
        <li>
          Candidates frequently overlooked the risk of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            gastroparesis and pulmonary aspiration
          </strong>{' '}
          during repeated direct laryngoscopy attempts.
        </li>
        <li>
          In difficult intubation scenarios, examiners expect candidates to follow structured cognitive aids (DAS 2015 / Vortex) and highlight the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Aintree Intubation Catheter (AIC) over a flexible fiberoptic bronchoscope through a second-generation SGA
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'dm-pyq-apr-2021-saq2',
    title: '2. April 2021 — SAQ 2',
    questionNumber: 'SAQ 2',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 70-year-man with diabetes mellitus and hypertension is due for emergency laparotomy for intestinal obstruction secondary to colon adenocarcinoma. His BP is 95/67 mmHg, HR 110 bpm and investigations showed serum urea of 15 mmol/L, creatinine 145 &micro;mol/L and Hb 8 g/dL.
        </p>
        <p>
          a. Discuss the factors that contribute to the development of acute kidney injury in this patient? (4 marks)
        </p>
        <p>
          b. Describe the strategies to prevent acute kidney injury in this patient. (6 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>94% pass rate</strong> (average score 5.8/10). Candidates answered the general clinical components and dehydration well, but performance was uneven on surgical/pathological nuances.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          While candidates recognized dehydration and septic hypoperfusion,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            only 25% of candidates discussed the surgical and physiological risk factors related to the type of surgery (emergency major intra-abdominal laparotomy, raised intra-abdominal pressure, and aortic manipulation)
          </strong>
          .
        </li>
        <li>
          Marks were lost when candidates failed to discuss the underlying microvascular vulnerability of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">diabetic nephropathy</strong>, where baseline glomerulosclerosis impairs autoregulation and amplifies ischemic tubular necrosis during modest hypotension.
        </li>
        <li>
          In prevention strategies, candidates who wrote generic statements like &ldquo;give fluids&rdquo; lost marks; examiners demanded specific targets:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            restoring intravascular volume with balanced crystalloids, optimizing mean arterial pressure (MAP) to maintain renal perfusion, avoiding nephrotoxic drugs (NSAIDs, aminoglycosides, contrast), and monitoring urine output via a urinary catheter
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'dm-pyq-oct-2021-saq1',
    title: '3. October 2021 — SAQ 1',
    questionNumber: 'SAQ 1',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 56-year-old man is undergoing open cholecystectomy for ruptured gallbladder empyema. He has poorly controlled diabetes and presented in compensated shock. Preoperatively he was stabilised to undergo this procedure. The induction of general anaesthesia was uneventful. Forty-five minutes following skin incision, the patient&rsquo;s heart rate gradually rose from baseline range of 70 to 80 beats per minute to 120 to 130 beats per minute persistently, despite adequate analgesia, depth of anaesthesia and neuromuscular blockade.
        </p>
        <p>
          Describe five (5) most likely causes of tachycardia in this patient and their management. (10 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        <strong>28.57% pass rate (Significant Fail)</strong>; mean mark 4.15/10.
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          Many candidates answered using a generic ABCD approach instead of categorizing the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            5 most likely causes relevant to the intraoperative context of this specific case
          </strong>
          .
        </li>
        <li>
          Candidates failed to prioritize{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            life-threatening causes specific to poorly controlled diabetics in surgical sepsis
          </strong>
          :
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Hypovolemia / Occult Surgical Bleeding:
              </strong>{' '}
              (Must state target volume, crystalloid boluses, and blood transfusion thresholds).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Septic Shock / Distributive Collapse:
              </strong>{' '}
              (Vasodilation requiring direct-acting vasopressors like noradrenaline, rather than assuming hypovolemic shock).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Silent Myocardial Ischaemia / Infarction:
              </strong>{' '}
              (Triggered by stress and tachycardia; requires 12-lead ECG, troponin, maintaining coronary perfusion pressure, cautious rate control).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Acute Intraoperative Hypoglycemia:
              </strong>{' '}
              (Masked by general anaesthesia; must check immediate blood glucose and administer 10–20% dextrose).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Acute Metabolic Acidosis / DKA:
              </strong>{' '}
              (Insulin insufficiency and stress response; requires ABG, blood ketones, and continuous insulin infusion).
            </li>
          </ol>
        </li>
        <li>
          Examiners heavily penalized vague management statements: candidates who merely wrote{' '}
          <em>&ldquo;give fluids&rdquo;</em>, <em>&ldquo;give inotropes&rdquo;</em>, or{' '}
          <em>&ldquo;transfuse&rdquo;</em> without specifying the drug, dose, or clinical endpoint failed the question.
        </li>
      </ul>
    ),
  },
  {
    id: 'dm-pyq-oct-2018-saq2',
    title: '4. October 2018 — SAQ 2',
    questionNumber: 'SAQ 2',
    questionContent: (
      <blockquote className="border-l-2 border-[#D59F0F]/60 pl-3.5 space-y-1.5 italic text-[#231F20] dark:text-[#E6E2DA]">
        <p>
          &ldquo;A 76-year-old lady with non-insulin dependent diabetes mellitus and hypertension slipped and fell in the bathroom 2 hours ago. She was admitted to Emergency Department, and diagnosed with fracture neck of her right hip. On examination, she was noted to have a systolic murmur at the left sternal edge. The rest of the physical examination was unremarkable. Her Hb was 9.0 g/dl and RBS was 12 mmol/l. Other blood investigations were within normal range.
        </p>
        <p>
          Critically evaluate your perioperative management of this elderly patient in the context of EARLY hip fixation strategies. (10 marks)&rdquo;
        </p>
      </blockquote>
    ),
    performance: (
      <span>
        Moderately answered, but candidates struggled to balance{' '}
        <strong>
          rapid surgical fixation within 24–48 hours against medical optimization of diabetes, anemia, and an uncharacterized systolic murmur
        </strong>
        .
      </span>
    ),
    feedbackContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          High marks were awarded for recognizing that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            early surgical fixation (&lt; 24–36 hours) improves 30-day and 1-year mortality, but surgery must not proceed before excluding severe aortic stenosis (AS)
          </strong>
          .
        </li>
        <li>
          In diabetics with asymptomatic murmurs,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            focused transthoracic echocardiography (TTE)
          </strong>{' '}
          is mandatory to differentiate flow murmurs from severe AS or diabetic cardiomyopathy, as uncorrected severe AS carries a catastrophic risk of arrest under spinal anaesthesia.
        </li>
        <li>
          Candidates lost marks by advocating arbitrary cancellation of surgery for an RBS of 12 mmol/L; the correct approach is to proceed with early fixation while administering small corrective doses of rapid-acting insulin and monitoring glucose hourly.
        </li>
        <li>
          The role of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            regional analgesia (e.g., PENG block, Femoral Nerve Block, or Supra-inguinal Fascia Iliaca Block)
          </strong>{' '}
          was essential to provide dynamic analgesia, avoid opioid-induced delirium, and facilitate positioning for neuraxial anaesthesia.
        </li>
      </ul>
    ),
  },
];

export function DiabetesMellitusPyqSection() {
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
    <section id="dm-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Conjoint Part II SAQs
          </p>
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
            5. Past Years Questions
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
