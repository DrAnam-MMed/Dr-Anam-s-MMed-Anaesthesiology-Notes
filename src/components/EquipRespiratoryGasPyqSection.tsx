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
    id: 'rgo-pyq-nov-2013-q1',
    title: '1. November 2013 — Question 1',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 2 marks, (b) 2 marks, (c) 3 marks, (d) 3 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) Define end-tidal carbon dioxide (<MathTex tex="\text{ETCO}_2" />). How is it measured?
        </p>
        <p>(b) Draw and label a capnogram.</p>
        <p>
          (c) List the causes of increased <MathTex tex="\text{ETCO}_2" />.
        </p>
        <p>(d) What are the physiological effects of hypercarbia?</p>
      </div>
    ),
    performance: (
      <span>
        Overall pass rate for the SAQ paper was <strong>60.95%</strong>. For part (a), many candidates did not understand the definition of <MathTex tex="\text{ETCO}_2" />. Part (b) was compromised by improper labeling of axes and phases.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Measurement principle:</strong>{' '}
          <MathTex tex="\text{CO}_2" /> in respiratory gases is measured by infrared spectroscopy utilizing a narrow band of infrared light (<MathTex tex="4.2\text{–}4.3\ \mu\text{m}" />, peak absorption at <MathTex tex="4.26\ \mu\text{m}" />) based on Beer&rsquo;s law. The energy absorbed is proportional to the concentration of <MathTex tex="\text{CO}_2" /> compared against a known standard.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Capnogram essentials:</strong>{' '}
          Must correctly label axes (time vs. partial pressure/concentration) and the 4 phases: Phase I (anatomical dead space gas), Phase II (mixing of dead space and alveolar gas), Phase III (alveolar plateau), and Phase IV (rapid inspiratory downstroke to baseline).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Causes of increased <MathTex tex="\text{ETCO}_2" />:
          </strong>{' '}
          Increased production/administration (metabolism, laparoscopy insufflation, bicarbonate, stored blood) vs. reduced elimination (hypoventilation, increased dead space, exhausted <MathTex tex="\text{CO}_2" /> absorber).
        </li>
      </ul>
    ),
  },
  {
    id: 'rgo-pyq-may-2015-q3',
    title: '2. May 2015 — Question 3',
    marksAllocated: (
      <span>
        10 marks total <em>[First part 5 marks, Second part 5 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          Describe how a capnometer measures carbon dioxide concentration. <em>(5 marks)</em>
        </p>
        <p>
          Outline the clinical information obtainable from a capnogram. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>56%</strong> of candidates passed overall. The first part was answered poorly, with only about <strong>35%</strong> achieving a pass mark.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Physical principles:</strong>{' '}
          Requires a clear description of the infrared gas analyser (broadband IR source, optical filter selecting <MathTex tex="4.26\ \mu\text{m}" />, sample vs. reference chamber, detector/photodiode, and application of the Beer-Lambert law).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Irrelevant information:</strong>{' '}
          No marks were awarded for describing mass spectrometry, Raman scattering, or chemical colourimetry, as the question focused on operating room capnometer technology.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Clinical information:</strong>{' '}
          Candidates often failed to state normal reference values (<MathTex tex="35\text{–}45\text{ mmHg}" /> or <MathTex tex="4.5\text{–}5.5\%" />) or discuss the normal arterial-to-end-tidal <MathTex tex="\text{CO}_2" /> gradient (<MathTex tex="\text{PaCO}_2 - \text{ETCO}_2 \approx 2\text{–}5\text{ mmHg}" />) and its alterations in ventilation/perfusion mismatch.
        </li>
      </ul>
    ),
  },
  {
    id: 'rgo-pyq-oct-2016-q6',
    title: '3. October 2016 — Question 6',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 4 marks, (b) 2 marks, (c) 4 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) Outline the principles of measurement of <MathTex tex="\text{CO}_2" /> in anaesthetic breathing system. <em>(4 marks)</em>
        </p>
        <p>
          (b) List the types of capnography available and compare between them. <em>(2 marks)</em>
        </p>
        <p>
          (c) Describe the role of capnography in anaesthetic practice. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>46.9%</strong> (31 out of 66) passed. Most candidates failed to produce the basic physical mechanism behind <MathTex tex="\text{CO}_2" /> measurement.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Unfocused answers:</strong>{' '}
          Candidates wasted time writing about endogenous <MathTex tex="\text{CO}_2" /> production, bicarbonate buffering, and blood transport, which scored zero marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Core mechanism:</strong>{' '}
          Infrared absorption spectroscopy matching the asymmetric stretching absorption band of <MathTex tex="\text{CO}_2" />. Non-clinical techniques (gas chromatography, Raman spectrometry) were penalized as irrelevant.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Types comparison:</strong>{' '}
          Mainstream (sensor in breathing circuit: rapid response, no gas scavenging required, but adds dead space, heavy, risk of facial burns) vs. Sidestream (aspirates gas via capillary tube: lightweight, works in non-intubated patients, but transit delay, tube occlusion by moisture).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Clinical roles:</strong>{' '}
          Candidates alarmingly omitted the primary safety role of capnography: immediate verification of correct endotracheal tube placement and exclusion of esophageal intubation.
        </li>
      </ul>
    ),
  },
  {
    id: 'rgo-pyq-oct-2022-q2d',
    title: '4. October 2022 — Question 2(d)',
    marksAllocated: (
      <span>
        2 marks <em>(within a 10-mark question on CO poisoning)</em>
      </span>
    ),
    questionContent: (
      <p>
        Explain the oxygen saturation reading seen on the pulse oximeter in a patient with carbon monoxide poisoning and state one method for obtaining a better measurement. <em>(2 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>52.8%</strong> passed Question 2 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Pulse oximeter reading:</strong>{' '}
          Falsely elevated / near-normal saturation (<MathTex tex="\text{SpO}_2" />). Carboxyhaemoglobin (<MathTex tex="\text{COHb}" />) and oxyhaemoglobin (<MathTex tex="\text{O}_2\text{Hb}" />) have nearly identical light absorption at the <MathTex tex="660\text{ nm}" /> red wavelength, so standard two-wavelength pulse oximeters misread <MathTex tex="\text{COHb}" /> as <MathTex tex="\text{O}_2\text{Hb}" />.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Better measurement:</strong>{' '}
          Multi-wavelength co-oximetry (blood gas co-oximeter measuring fractional oxygen saturation across <MathTex tex="\ge 4" /> wavelengths).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Common error:</strong>{' '}
          Confusing the spectral impact of methaemoglobin (which absorbs equally at <MathTex tex="660\text{ nm}" /> and <MathTex tex="940\text{ nm}" />, driving <MathTex tex="\text{SpO}_2" /> toward 85%) with carboxyhaemoglobin.
        </li>
      </ul>
    ),
  },
  {
    id: 'rgo-pyq-oct-2023-q6',
    title: '5. October 2023 — Question 6',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 6 marks, (b) 4 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) Describe the principles of pulse oximetry in determining oxygen saturation in the blood. <em>(6 marks)</em>
        </p>
        <p>
          (b) Explain the sources of errors that can influence pulse oximeter reading. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>68.4%</strong> pass rate.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Principles:</strong>{' '}
          Spectrophotometry and photoplethysmography. Red light (<MathTex tex="660\text{ nm}" />) and infrared light (<MathTex tex="940\text{ nm}" />) emitted alternately across vascular tissue. Oxyhaemoglobin absorbs more infrared; deoxyhaemoglobin absorbs more red light. Photodiode distinguishes pulsatile arterial blood (AC component) from non-pulsatile baseline tissues/venous blood (DC component). The ratio of normalized absorbances (<MathTex tex="\text{Ratio of Ratios} = \frac{(AC/DC)_{660}}{(AC/DC)_{940}}" />) is calibrated empirically against volunteer data to display functional saturation.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Sources of error:</strong>{' '}
          Dyshaemoglobins (carboxyhaemoglobin, methaemoglobin), low perfusion/hypotension/vasoconstriction, patient motion, ambient light interference, intravenous dyes (methylene blue, indocyanine green), optical shunting, and venous pulsations.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Major pitfalls:</strong>{' '}
          Failure to formulate or explain the Beer-Lambert law; omitting explanation of the AC/DC ratio; discussing irrelevant topics like the oxygen-haemoglobin dissociation curve.
        </li>
      </ul>
    ),
  },
];

export function EquipRespiratoryGasPyqSection() {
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
    <section id="rgo-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Respiratory Gas &amp; Oxygenation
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
