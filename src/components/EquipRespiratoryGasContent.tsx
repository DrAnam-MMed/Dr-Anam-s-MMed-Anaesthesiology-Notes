import React from 'react';
import { MathTex } from './MathTex';
import { EquipRespiratoryGasPyqSection } from './EquipRespiratoryGasPyqSection';

export function EquipRespiratoryGasContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Respiratory Gas and Oxygenation
        </h3>
      </header>

      {/* SECTION 1: PULSE OXIMETRY */}
      <section id="rgo-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Pulse Oximetry
        </h4>

        <div className="space-y-4">
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Pulse_Oximeter_Works_1min_985490e7.gif`}
              alt="Animated diagram demonstrating how a pulse oximeter works using red (660 nm) and infrared (940 nm) light transmission through a pulsatile fingertip vascular bed to a photodetector"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of pulse oximetry demonstrating 660 nm red and 940 nm infrared light absorption across a pulsatile arterial bed.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Principle:</strong> Utilizes spectrophotometry (Beer&ndash;Lambert law) and plethysmography to non-invasively estimate arterial haemoglobin saturation (<MathTex tex="\text{SpO}_2" />). It transilluminates a pulsatile tissue bed using two light-emitting diodes (LEDs) at{' '}
              <strong><MathTex tex="660\text{ nm}" /> (red)</strong> and{' '}
              <strong><MathTex tex="940\text{ nm}" /> (near-infrared)</strong>. Deoxyhaemoglobin absorbs more red light, whereas oxyhaemoglobin absorbs more infrared light. The microprocessor calculates the ratio of pulsatile (AC) to non-pulsatile (DC) light absorbance at these two wavelengths to isolate arterial blood from venous blood and tissue, plotting the ratio against an empirical calibration curve.
            </li>
            <li>
              <strong>Components:</strong> Peripheral probe (finger, ear, or nose) housing two LEDs and a sensitive photodetector, and a microprocessor unit.
            </li>
            <li>
              <strong>Pros:</strong> Non-invasive, continuous, rapid detection of arterial hypoxaemia, and requires no user calibration.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Accuracy drops significantly below <strong>70%</strong> saturation.
                </li>
                <li>
                  Highly susceptible to artefacts from patient motion, low perfusion (vasoconstriction, shock, hypothermia), ambient light, and opaque nail polish.
                </li>
                <li>
                  <strong>Dyshemoglobins:</strong> Carboxyhaemoglobin (COHb) is read falsely as oxyhaemoglobin, producing a <strong>false-high <MathTex tex="\text{SpO}_2" /></strong>. Methaemoglobin (MetHb) absorbs both wavelengths equally, driving the absorbance ratio to <MathTex tex="1.0" /> and forcing the <MathTex tex="\text{SpO}_2" /> reading toward a <strong>false 85%</strong>.
                </li>
                <li>
                  Intravenous dyes (such as methylene blue) also cause falsely low readings.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: CAPNOGRAPHY */}
      <section id="rgo-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Capnography
        </h4>

        <div className="space-y-4">
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Capnograph_Works_8ba8b96a.gif`}
              alt="Animated diagram demonstrating how a capnograph works using infrared absorption spectroscopy to measure respiratory CO2 and display the capnogram waveform"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of capnography demonstrating infrared absorption spectroscopy and real-time CO₂ waveform generation.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Principle:</strong> Measures the partial pressure/concentration of carbon dioxide in respiratory gases using{' '}
              <strong>infrared (IR) absorption spectroscopy</strong>. Polyatomic gases like <MathTex tex="\text{CO}_2" /> absorb IR radiation at specific wavelengths (<strong><MathTex tex="4.26\ \mu\text{m}" /></strong> for <MathTex tex="\text{CO}_2" />).
            </li>
            <li>
              <strong>Components:</strong> An IR light source, a sample chamber, optical filters (or a rotating chopper wheel), and a photodetector or microphone (for photoacoustic spectroscopy).
            </li>
            <li>
              <strong>Pros:</strong> The gold standard for confirming endotracheal intubation. Instantly alerts to circuit disconnections, malignant hyperthermia (rising <MathTex tex="\text{ETCO}_2" />), or pulmonary embolism / cardiac arrest (falling <MathTex tex="\text{ETCO}_2" />).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Can be hindered by moisture/condensation (water vapour) and has a slight reporting delay in sidestream setups.
                </li>
                <li>
                  The gradient between arterial <MathTex tex="\text{PaCO}_2" /> and end-tidal <MathTex tex="\text{P}_{\text{ET}}\text{CO}_2" /> widens with increased alveolar dead space.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <EquipRespiratoryGasPyqSection />
    </div>
  );
}
