import React from 'react';
import { EquipTemperaturePyqSection } from './EquipTemperaturePyqSection';

export function EquipTemperatureContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 07
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Temperature
        </h3>
      </header>

      {/* SECTION A: ELECTRICAL THERMOMETERS */}
      <section id="temp-sec-1" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          A. Electrical Thermometers
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Thermocouple
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Relies on the <strong>Seebeck effect</strong>: when two dissimilar metals (e.g., copper and constantan) form a closed circuit with two junctions at different temperatures, a measurable voltage is generated.
            </li>
            <li>
              <strong>Pros:</strong> Cheap, robust, covers a wide temperature range, and allows pinpoint sensor size.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Requires a known reference junction temperature to accurately calibrate the measuring junction.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Resistance Thermometers
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Utilises a metal wire (usually platinum); electrical resistance increases linearly as temperature increases.
            </li>
            <li>
              <strong>Pros:</strong> The most accurate and stable of all temperature sensors.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Slower response time and more expensive to manufacture than thermistors.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Thermistor
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> A semiconductor device (metal oxide) whose electrical resistance <em>decreases exponentially</em> as temperature rises.
            </li>
            <li>
              <strong>Pros:</strong> Extremely sensitive to small temperature changes; fast response time. Very common in pulmonary artery catheters and oesophageal probes.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> The resistance&ndash;temperature curve is non-linear, requiring electronic linearisation. Subject to &ldquo;drift&rdquo; as the semiconductor ages.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Infrared Tympanic Membrane Thermometers
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Detects infrared thermal radiation naturally emitted by the tympanic membrane (which shares blood supply with the hypothalamus).
            </li>
            <li>
              <strong>Components:</strong> Disposable probe cover, IR lens, and a thermopile (a series of thermocouples) to convert radiant energy into an electrical signal.
            </li>
            <li>
              <strong>Pros:</strong> Measures core temperature rapidly (within 3 seconds) and non-invasively.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Inaccurate if the auditory canal is occluded by earwax or if the sensor is aimed at the ear canal wall instead of the membrane.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION B: NON-ELECTRICAL THERMOMETERS */}
      <section id="temp-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          B. Non-Electrical Thermometers
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. Liquid Expansion Thermometers
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Volume of a liquid (mercury or alcohol) expands linearly with temperature rise inside a calibrated glass capillary.
            </li>
            <li>
              <strong>Pros:</strong> Absolute simplicity, requires no power supply.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Fragile glass, slow response time, and mercury poses a severe toxic biohazard if broken.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            6. Gas Expansion Thermometers
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Utilises a Bourdon tube filled with gas. As temperature rises, the gas pressure increases, causing the C-shaped tube to uncoil and move a dial.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            7. Bimetallic Strip Dial Thermometer
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Two different metals bonded together, each with a different coefficient of thermal expansion. Temperature changes cause the strip to bend or uncoil, rotating a dial. Robust but less precise for medical core temperatures.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            8. Chemical Thermometer
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Utilises liquid crystals embedded in adhesive strips that change physical orientation and colour at specific temperatures.
            </li>
            <li>
              <strong>Pros:</strong> Cheap, completely non-invasive (usually applied to the forehead).
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Measures peripheral/skin temperature, which correlates poorly with true core temperature.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <EquipTemperaturePyqSection />
    </div>
  );
}
