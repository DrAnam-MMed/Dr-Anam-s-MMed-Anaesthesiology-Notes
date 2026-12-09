import React from 'react';
import { MathTex } from './MathTex';
import { EquipCardiacOutputPyqSection } from './EquipCardiacOutputPyqSection';

export function EquipCardiacOutputContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 03
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Cardiac Output
        </h3>
      </header>

      {/* SECTION A: NON-INVASIVE */}
      <section id="co-sec-1" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Non-Invasive
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Bioimpedance &amp; Bioreactance
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Bioimpedance_and_Bioreactance_Works_1074d8da.gif`}
              alt="Animated diagram demonstrating thoracic bioimpedance and bioreactance cardiac output monitoring, showing high-frequency alternating current across chest electrodes and amplitude versus phase-shift detection"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration comparing thoracic bioimpedance (signal amplitude changes) and bioreactance (phase shift / time delay changes) using chest surface electrodes to estimate stroke volume and cardiac output.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Electrodes transmit a high-frequency (<MathTex tex="75\text{ kHz}" />) alternating current across the thorax. As the volume of blood in the aorta changes during systole, the electrical conductivity of the thorax changes. <strong>Bioimpedance</strong> measures the change in the <em>amplitude</em> of the signal. <strong>Bioreactance</strong> (NICOM) measures the change in <em>phase shift</em> (time delay) of the signal.
            </li>
            <li>
              <strong>Components:</strong> Surface electrode pads and RF generator/monitor.
            </li>
            <li>
              <strong>Pros:</strong> Completely non-invasive.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Bioimpedance is heavily distorted by patient movement, body habitus, and mechanical ventilation; however, bioreactance filters these signal-to-noise issues more effectively.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Doppler Ultrasound
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Doppler_Ultrasound_for_Cardiac_Output_Works_68a9cb65.gif`}
              alt="Animated diagram demonstrating oesophageal Doppler ultrasound cardiac output measurement, showing the 45-degree probe directed at the descending aorta, blood flow velocity waveform, and Velocity-Time Integral (VTI) calculation"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of oesophageal Doppler ultrasound cardiac output monitoring showing the <MathTex tex="45^\circ" /> ultrasound beam aimed at descending aortic blood flow and Velocity&ndash;Time Integral (VTI) stroke volume derivation.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Measures the velocity of blood flow in the descending aorta (transoesophageal) or at the suprasternal notch using pulsed or continuous-wave ultrasound. A nomogram based on the patient&rsquo;s age, height, and weight estimates the aortic cross-sectional area:
            </li>
          </ul>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
            <MathTex
              display
              tex="\text{Stroke Volume} = \text{Velocity-Time Integral (VTI)} \times \text{Aortic Cross-Sectional Area}"
            />
          </div>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Components:</strong> Oesophageal probe (CardioQ) equipped with a piezoelectric transducer angled at <MathTex tex="45^\circ" />, monitor, and signal processing software (Fast Fourier Transformation).
            </li>
            <li>
              <strong>Pros:</strong> Minimally invasive, rapid response time, highly effective for dynamic fluid optimization (assessing preload responsiveness).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Requires a sedated/intubated patient. Contraindicated in oesophageal pathology. Unreliable with aortic dissection or intra-aortic balloon pumps.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION B: INVASIVE */}
      <section id="co-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Invasive
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Thermal / Indicator Dilution
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Thermal_Dilution_Works_75e8f888.gif`}
              alt="Animated diagram demonstrating pulmonary artery catheter thermodilution cardiac output measurement, showing cold saline bolus injection via the proximal port, distal thermistor temperature-time curve, and Stewart-Hamilton area calculation"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of pulmonary artery catheter thermodilution showing cold saline injection into the right atrium, downstream temperature washout detected by the distal thermistor, and cardiac output derivation via the Stewart&ndash;Hamilton equation.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Known volume/temperature of an indicator (cold saline or lithium) is injected into the central venous circulation. A downstream sensor (thermistor or lithium sensor) measures the change in concentration/temperature over time. Using the <strong>Stewart&ndash;Hamilton equation</strong>, Cardiac Output is inversely proportional to the area under the thermodilution washout curve.
            </li>
            <li>
              <strong>Components:</strong> Pulmonary Artery (Swan&ndash;Ganz) Catheter (PAC) with proximal injectate port and distal thermistor.
            </li>
            <li>
              <strong>Pros:</strong> Bedside &ldquo;gold standard.&rdquo; Provides CVP, PA pressures, pulmonary capillary wedge pressure (PCWP), and mixed venous oxygen saturation (<MathTex tex="\text{SvO}_2" />).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Highly invasive. Complications include arrhythmias, complete heart block, catheter knotting, PA rupture, and valve damage.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Arterial Pulse Contour Analysis
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Arterial_Pulse_Contour_Analysis_Works_c77cdda1.gif`}
              alt="Animated diagram demonstrating arterial pulse contour analysis, showing the arterial line waveform, integration of the area under the systolic portion of the pressure curve, vascular compliance compensation, and beat-to-beat stroke volume and SVV calculation"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of arterial pulse contour analysis showing continuous stroke volume derivation from the area under the systolic arterial pressure curve and Stroke Volume Variation (SVV) tracking.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Infers Stroke Volume from the area under the systolic portion of an invasive arterial pressure waveform. Devices (e.g., FloTrac, PiCCO, LiDCO) analyse pulse contour morphology or apply &ldquo;pulse power analysis&rdquo; using autocorrelation while compensating for vascular compliance.
            </li>
            <li>
              <strong>Components:</strong> Proprietary transducer (e.g., FloTrac sensor) connected to a standard arterial line and a computational monitor.
            </li>
            <li>
              <strong>Pros:</strong> Uses an already-existing arterial line. Excellent for predicting fluid responsiveness via Stroke Volume Variation (SVV).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Unreliable during spontaneous breathing, severe arrhythmias, aortic regurgitation, or profound vasoplegia. Some models (LiDCOplus, PiCCO) require external calibration via lithium or transpulmonary thermodilution.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION C: PHYSIOLOGIC STANDARD */}
      <section id="co-sec-3" className="scroll-mt-6 space-y-4">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Physiologic Standard: Fick&rsquo;s Principle
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Principle:</strong> States that the total uptake or release of a substance by an organ is the product of the blood flow to that organ and the arterio-venous concentration difference of the substance. Applied to the whole body:
          </li>
        </ul>
        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
          <MathTex
            display
            tex="\text{Cardiac Output} = \frac{\dot{V}\text{O}_2}{C_a\text{O}_2 - C_{\bar{v}}\text{O}_2}"
          />
          <p className="text-xs text-[#5C5852] dark:text-[#A39E93] mt-2">
            Oxygen Consumption (<MathTex tex="\dot{V}\text{O}_2" />) divided by Arterial <MathTex tex="\text{O}_2" /> Content minus Mixed Venous <MathTex tex="\text{O}_2" /> Content.
          </p>
        </div>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Pros:</strong> The most accurate physiologic standard for calculating flow.
          </li>
          <li>
            <strong>Cons / Footnotes:</strong> Extremely invasive (requires a pulmonary artery catheter for mixed venous sampling) and assumes a physiologic steady-state.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <EquipCardiacOutputPyqSection />
    </div>
  );
}
