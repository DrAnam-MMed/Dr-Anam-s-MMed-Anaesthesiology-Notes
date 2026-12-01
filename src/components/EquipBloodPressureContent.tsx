import React from 'react';
import { MathTex } from './MathTex';
import { EquipBloodPressurePyqSection } from './EquipBloodPressurePyqSection';

export function EquipBloodPressureContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 02
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Blood Pressure
        </h3>
      </header>

      {/* SECTION A: NON-INVASIVE CONTINUOUS BP */}
      <section id="bp-sec-1" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          A. Non-Invasive Continuous BP
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Penaz Technique (Volume Clamp Method)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_5c4d1362.png`}
              alt="CNAP continuous non-invasive arterial pressure setup showing upper arm calibration cuff, wrist controller, and dual finger volume-clamp cuff"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              CNAP volume-clamp system with dual finger cuffs for continuous beat-to-beat plethysmographic pressure tracking and an upper arm oscillometric cuff for periodic calibration.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Applies the principle of &ldquo;volume clamping&rdquo; via a small cuff around the middle phalanx of a finger. An infrared photoplethysmograph inside the cuff detects arterial blood volume changes. A high-speed servo-loop rapidly alters cuff pressure to keep the finger&rsquo;s blood volume constant throughout the cardiac cycle. The resulting cuff pressure mirrors the instantaneous intra-arterial pressure (e.g., Finapres, CNAP).
            </li>
            <li>
              <strong>Components:</strong> Finger cuff, IR LED, photodetector, rapid proportional servo valve, and microprocessor.
            </li>
            <li>
              <strong>Pros:</strong> Provides a continuous, real-time, non-invasive beat-to-beat pressure waveform.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Extremely sensitive to peripheral vasoconstriction, hypothermia, or low-perfusion states. Prolonged use causes finger cyanosis and discomfort.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Doppler Ultrasound (for Blood Pressure)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_e2b0b25e.png`}
              alt="Doppler ultrasound systolic blood pressure measurement over the brachial, dorsalis pedis, and posterior tibial arteries using an occlusive cuff"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Handheld Doppler ultrasound probe detecting the return of arterial blood flow during blood pressure cuff deflation to determine systolic pressure.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Exploits the Doppler effect. An ultrasonic beam is directed at a vessel; sound waves bouncing off moving red blood cells undergo a frequency shift directly proportional to blood velocity. Using a standard BP cuff, the return of flow during deflation is identified ultrasonically.
            </li>
            <li>
              <strong>Components:</strong> Piezoelectric crystal transducer, amplifier, and audio speaker.
            </li>
            <li>
              <strong>Pros:</strong> Highly useful in profound hypotension, shock, or in infants where Korotkoff sounds are absent. Does not require a regular heart rate.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Only provides a systolic pressure. The probe must be held at an optimal angle (<MathTex tex="< 90^\circ" />) to the artery.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION B: NON-INVASIVE DISCONTINUOUS BP */}
      <section id="bp-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          B. Non-Invasive Discontinuous BP
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Manual Occlusive Cuff (Riva-Rocci)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_e81b6908.png`}
              alt="Manual blood pressure cuff placement with stethoscope diaphragm positioned over the brachial artery in the antecubital fossa"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Manual occlusive cuff (Riva-Rocci) technique: stethoscope diaphragm placed over the brachial artery in the antecubital fossa just distal to the cuff to auscultate Korotkoff sounds.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> A cuff occludes the brachial artery. As pressure is slowly released, turbulent flow creates Korotkoff sounds (Phase I = systolic, Phase V = diastolic).
            </li>
            <li>
              <strong>Components:</strong> Inflatable cuff, inflation bulb, bleed valve, stethoscope, and manometer (mercury or aneroid).
            </li>
            <li>
              <strong>Pros:</strong> Rugged, cheap, lacks electrical dependency.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Highly subjective. It overestimates low blood pressure and underestimates high blood pressure, and often fails entirely during shock. A cuff that is too narrow over-reads BP; one too wide under-reads it.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Von Recklinghausen Oscillotonometer
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_9d135ee0.png`}
              alt="Von Recklinghausen oscillotonometer with dual-tubing cuff, inflation bulb, bleed valve, control lever, and aneroid dial"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Von Recklinghausen oscillotonometer featuring dual overlapping cuffs, inflation bulb with adjustable bleed valve, control lever, and mechanical aneroid dial.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> An early mechanical analogue to modern oscillometry that dramatically amplifies arterial pulsations.
            </li>
            <li>
              <strong>Components:</strong> Two overlapping cuffs (an upper occluding cuff and lower sensing cuff), two aneroid barometers (one measures absolute pressure, the other detects tiny oscillations), a control lever, and an adjustable bleed valve.
            </li>
            <li>
              <strong>Pros:</strong> Reliable trend monitoring; functions well at low pressures.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Manual intensive operation; diastolic pressure determination is notoriously inaccurate. Obsolete in modern practice.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. DINAMAP (Automated Oscillometry)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_1e674822.png`}
              alt="DINAMAP Pro automated oscillometric blood pressure monitor with pneumatic cuff and connecting tubing"
              referrerPolicy="no-referrer"
              className="w-full max-w-md h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              DINAMAP automated oscillometry monitor with single occluding/sensing cuff and pneumatic tubing.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> A single cuff acts as both occluder and sensor. The cuff inflates above systolic pressure and deflates in increments. A transducer measures pressure oscillations generated by the arterial wall. The point of maximum oscillation corresponds to the <strong>Mean Arterial Pressure (MAP)</strong>. Systolic and diastolic values are mathematically derived using proprietary algorithms.
            </li>
            <li>
              <strong>Components:</strong> Cuff, pneumatic pump, solenoid valve, pressure transducer, microprocessor.
            </li>
            <li>
              <strong>Pros:</strong> Eliminates observer bias, offers excellent reproducibility, and runs autonomously.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Cycle time takes ~30 seconds (not beat-to-beat). Highly inaccurate during cardiac arrhythmias (e.g., atrial fibrillation) or severe vasoconstriction.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION C: INVASIVE BP */}
      <section id="bp-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          C. Invasive BP
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            6. Arterial Line
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/image_c905df30.png`}
              alt="Invasive arterial line circuit showing pressurized saline bag, flush system, non-compressible tubing, radial catheter, pressure transducer levelled at the phlebostatic axis, and monitor waveform"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Invasive arterial line assembly: radial catheter connected via non-compliant saline-filled tubing to a pressure transducer and pressurized flush system zeroed at the phlebostatic axis (4th intercostal space, mid-axillary line).
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Direct intravascular measurement. The arterial pressure wave displaces a fluid column, acting on a flexible diaphragm.
            </li>
            <li>
              <strong>Components:</strong> Indwelling catheter (typically radial), non-compliant saline-filled tubing, continuous flush device (3&ndash;4 mL/hr), and a solid-state pressure transducer. The transducer contains strain gauges arranged in a <strong>Wheatstone bridge circuit</strong>, which converts mechanical strain into a measurable electrical voltage.
            </li>
            <li>
              <strong>Pros:</strong> The clinical gold standard. Provides continuous beat-to-beat monitoring, allows frequent arterial blood sampling, and visually demonstrates contractility and volume status (via pulse pressure variation).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Invasive risks include thrombosis, arterial damage, and distal ischaemia.
                </li>
                <li>
                  <strong>Overdamping</strong> (from air bubbles or clots) falsely lowers systolic and raises diastolic readings.
                </li>
                <li>
                  <strong>Underdamping / Resonance</strong> (from long, compliant tubing) falsely elevates systolic pressure and lowers diastolic pressure.
                </li>
                <li>
                  <strong>Hydrostatic Zeroing:</strong> The transducer must be properly &ldquo;zeroed&rdquo; to atmospheric pressure at the level of the right atrium to eliminate hydrostatic errors (<MathTex tex="10\text{ cm}" /> height error <MathTex tex="\approx 7.5\text{ mmHg}" /> error).
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <EquipBloodPressurePyqSection />
    </div>
  );
}
