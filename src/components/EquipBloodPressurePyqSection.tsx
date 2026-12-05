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
    id: 'bp-pyq-apr-2016-saq4',
    title: '1. April 2016 — SAQ 4',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 6 marks, (b) 4 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) Describe the principle of measurement of systemic arterial blood pressure using the auscultation method. <em>(6 marks)</em>
        </p>
        <p>
          (b) Outline the sources of error in this method. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>93%</strong> (120 out of 129) candidates passed; performance was very good overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Mechanism &amp; principles:</strong>{' '}
          The inflatable pneumatic cuff occludes arterial flow when inflated above systolic pressure. Gradual deflation restores flow when arterial pressure exceeds cuff pressure, generating Korotkoff sounds due to intermittent turbulent blood flow transitioning to laminar flow. Candidates must explicitly mention the 5 Korotkoff phases (Phase I = systolic, Phase V disappearance = diastolic in adults).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Equipment components:</strong>{' '}
          Candidates must name the basic instrument components (mercury or aneroid manometer, pneumatic cuff and bladder, inflating bulb, release control valve, stethoscope).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Sources of error:</strong>{' '}
          Must be categorized methodically into cuff-related errors (too narrow/small falsely elevates BP; too wide falsely depresses BP), observer errors (deflation rate too fast, terminal digit bias, hearing acuity), equipment/calibration errors (zero-offset, leaky bladder), and patient factors (arrhythmias, calcified/rigid arteries, shock).
        </li>
      </ul>
    ),
  },
  {
    id: 'bp-pyq-apr-2021-q6',
    title: '2. April 2021 — Question 6',
    marksAllocated: (
      <span>
        10 marks total <em>[(a) 7 marks (1.5 definition + 5.5 diagram/explanation), (b) 3 marks]</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          (a) Define damping. With the aid of a clearly-labelled diagram, explain the response of a measurement system when exposed to different damping coefficient values. <em>(1.5 marks + 5.5 marks)</em>
        </p>
        <p>
          (b) In relation to damping, list the ideal conditions for an invasive blood pressure monitoring system. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>35.4%</strong> passed (mean and median score <strong>4.3/10</strong>). The definition of damping was poorly handled by most candidates.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Definition:</strong>{' '}
          Damping is the frictional force/resistance opposing oscillation within a dynamic system, dissipating energy stored in the system.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Damping coefficients &amp; system response:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>
                Underdamped (<MathTex tex="D < 0.7" />, or <MathTex tex="D = 0" />):
              </em>{' '}
              Rapid response time but excessive resonant overshoot and prolonged oscillations.
            </li>
            <li>
              <em>
                Critically damped (<MathTex tex="D = 1.0" />):
              </em>{' '}
              System returns to equilibrium in the fastest possible time without overshoot.
            </li>
            <li>
              <em>
                Overdamped (<MathTex tex="D > 1.0" />):
              </em>{' '}
              Sluggish, slow rise time, no overshoot, falsely blunts high-frequency components.
            </li>
            <li>
              <em>
                Optimally damped (<MathTex tex="D = 0.64\text{–}0.7" />):
              </em>{' '}
              Ideal compromise offering rapid frequency response with minimal (&lt;7%) overshoot.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Ideal invasive monitoring conditions:
          </strong>{' '}
          Short, wide-bore, non-compliant (stiff) cannula; short, rigid fluid-filled pressure tubing; pressurized heparinized fluid bag (<MathTex tex="300\text{ mmHg}" />); continuous flush device; minimal stopcocks/3-way taps; strict elimination of all air bubbles, compliance, and blood clots.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Common errors:</strong>{' '}
          Confusing damping with natural frequency; mixing up overdamped and underdamped waveforms; listing clinical indications for arterial lines or generic traits (cheap, easy to use) instead of physical conditions that optimize damping.
        </li>
      </ul>
    ),
  },
];

export function EquipBloodPressurePyqSection() {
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
    <section id="bp-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Blood Pressure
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
