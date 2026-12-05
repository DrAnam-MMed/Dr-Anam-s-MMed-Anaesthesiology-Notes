import React, { useState } from 'react';
import { ChevronDown, FileCheck2 } from 'lucide-react';
import { MathTex } from './MathTex';

interface PyqItem {
  id: string;
  title: string;
  marksAllocated: React.ReactNode;
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  reportContent: React.ReactNode;
}

export const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'co-pyq-oct-2022-q6',
    title: '1. October 2022 — Question 6',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 6 marks, (b) 2 marks, (c) 2 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) With the aid of a diagram, describe the principle of cardiac output measurement using pulse contour analysis. <em>(6 marks)</em>
        </p>
        <p>
          (b) Outline the other parameters that can be derived from the above technique. <em>(2 marks)</em>
        </p>
        <p>
          (c) List four (4) other methods of measuring cardiac output. <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Only <strong>19%</strong> of candidates passed; performance was exceptionally poor.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Core principle:</strong>{' '}
          Stroke volume is estimated from the morphology and area under the systolic portion of the arterial pressure waveform. The waveform is transformed into flow via a patient-specific vascular impedance model (incorporating aortic compliance, systemic vascular resistance, and calibration data). Cardiac output is calculated as{' '}
          <MathTex tex="\text{CO} = \text{Stroke Volume} \times \text{Heart Rate}" />.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Derived parameters:</strong>{' '}
          Stroke volume variation (SVV), pulse pressure variation (PPV), systemic vascular resistance (SVR), and cardiac index.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Other measurement methods:</strong>{' '}
          Pulmonary artery thermodilution, Fick principle, transoesophageal Doppler, transthoracic/transoesophageal echocardiography, bioimpedance/bioreactance, or lithium dilution.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Common pitfalls:</strong>{' '}
          Confusing commercial trade names (e.g., PiCCO, FloTrac) with fundamental physical principles; listing devices using pulse contour rather than distinct alternative methods of cardiac output measurement; failing to label the arterial pressure waveform axes.
        </li>
      </ul>
    ),
  },
  {
    id: 'co-pyq-apr-2026-q1',
    title: '2. April 2026 — Question 1',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 4 marks, (b) 3 marks, (c) 3 marks (1.5 marks each for i and ii)]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>A patient&rsquo;s cardiac output is measured using thermodilution technique.</p>
        <p>
          (a) Describe the underlying principles of this technique. <em>(4 marks)</em>
        </p>
        <p>
          (b) Discuss the sources of error in this technique. <em>(3 marks)</em>
        </p>
        <p>(c) Outline the following techniques of cardiac output measurement:</p>
        <p className="pl-4">
          i. Fick principle <em>(1.5 marks)</em>
        </p>
        <p className="pl-4">
          ii. Pulse contour analysis <em>(1.5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Overall passing rate was <strong>32.69%</strong>. Performance was variable, characterized by superficial recall and conceptual confusion between thermodilution, Fick principle, and pulse contour analysis.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Thermodilution principles:</strong>{' '}
          Indicator dilution principle utilizing temperature change as the indicator. Known volume of cold injectate (saline/dextrose at known temperature) injected into right atrium via proximal port of pulmonary artery catheter; distal thermistor in pulmonary artery records change in temperature over time (thermodilution curve). Cardiac output is calculated via the Stewart-Hamilton equation and is inversely proportional to the area under the temperature-time curve.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Sources of error:</strong>{' '}
          Operator errors (incorrect injectate volume or temperature, slow/erratic injection technique); patient/physiological factors (intracardiac shunts, severe tricuspid or pulmonary regurgitation causing delayed clearance, rapid fluid boluses during injection, cyclical respiratory variation with mechanical ventilation).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Comparison methods:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Fick principle:</em>{' '}
              <MathTex tex="\text{Cardiac Output} = \frac{\text{Oxygen Consumption } (\dot{\text{V}}\text{O}_2)}{\text{Arteriovenous Oxygen Content Difference } (\text{C}_\text{a}\text{O}_2 - \text{C}_{\bar{\text{v}}}\text{O}_2)}" />
              .
            </li>
            <li>
              <em>Pulse contour analysis:</em> Estimation of stroke volume by integrating the area under the systolic ejection curve of a calibrated or uncalibrated peripheral arterial pressure waveform.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Critical advice:</strong>{' '}
          Candidates must adopt a structured approach when explaining measurement equipment:{' '}
          <strong>
            Principle &rarr; Process &rarr; Interpretation &rarr; Limitations/Sources of Error
          </strong>
          .
        </li>
      </ul>
    ),
  },
];

export function EquipCardiacOutputPyqSection() {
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
    <section id="co-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Cardiac Output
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
      </div>
    </section>
  );
}
