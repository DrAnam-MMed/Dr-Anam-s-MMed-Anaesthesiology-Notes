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
          1. Electrical Thermometers
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Thermocouple
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Thermocouple_Works_13c3f820.gif`}
              alt="Animated diagram demonstrating the Seebeck effect in a thermocouple thermometer, showing two dissimilar metals joined at a measuring junction and a reference junction generating a temperature-dependent voltage"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a thermocouple demonstrating the Seebeck effect across two dissimilar metal junctions (measuring vs. reference junction) to produce a temperature-proportional voltage.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Resistance_Thermometers_Work_fa8fb28c.gif`}
              alt="Animated diagram demonstrating a platinum resistance temperature detector (RTD), showing electrical resistance increasing linearly with rising temperature inside a bridge measurement circuit"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a platinum resistance thermometer showing linear increase in electrical resistance with rising temperature, measured accurately via a bridge circuit.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Thermistor_Works_bbcaeab1.gif`}
              alt="Animated diagram demonstrating a negative temperature coefficient (NTC) metal-oxide semiconductor thermistor, showing electrical resistance decreasing exponentially as temperature increases and electronic linearisation"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a semiconductor thermistor showing an exponential drop in electrical resistance as temperature rises, requiring electronic linearisation for clinical display.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Infrared_Tympanic_Membrane_Thermometers_Work_26824a7d.gif`}
              alt="Animated diagram demonstrating an infrared tympanic membrane thermometer, showing infrared thermal radiation emitted by the tympanic membrane passing through a probe cover and IR lens onto a thermopile detector"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of an infrared tympanic membrane thermometer focusing thermal radiation from the tympanic membrane through an IR lens onto a thermopile to convert radiant energy into core temperature.
            </figcaption>
          </figure>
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
          2. Non-Electrical Thermometers
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. Liquid Expansion Thermometers
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Liquid_Expansion_Thermometers_Work_b973dce5.gif`}
              alt="Animated diagram demonstrating a liquid expansion thermometer, showing thermal expansion of mercury or alcohol from a glass bulb rising linearly along a calibrated capillary scale"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a liquid expansion thermometer showing linear volumetric expansion of mercury or alcohol along a calibrated glass capillary as temperature increases.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Gas_Expansion_Thermometers_Work_c1fe6ec4.gif`}
              alt="Animated diagram demonstrating a gas expansion thermometer using a gas-filled Bourdon tube that uncoils under rising gas pressure to drive a calibrated temperature dial"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a gas expansion thermometer showing rising gas pressure uncoiling a C-shaped Bourdon tube to deflect the temperature dial.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Bimetallic_Strip_Dial_Thermometer_Works_4c606a68.gif`}
              alt="Animated diagram demonstrating a bimetallic strip dial thermometer, showing two bonded metals with different coefficients of thermal expansion bending and uncoiling as temperature rises to rotate a pointer dial"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a bimetallic strip dial thermometer showing differential thermal expansion between two bonded metals causing the coil to unwind and rotate the dial pointer.
            </figcaption>
          </figure>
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
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Chemical_Thermometer_Works_7229fa7f.gif`}
              alt="Animated diagram demonstrating a liquid crystal chemical thermometer strip, showing thermochromic liquid crystals changing molecular orientation and reflected colour across temperature thresholds on skin"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of a chemical (liquid crystal) forehead thermometer strip showing temperature-dependent crystal orientation shifts and colour changes.
            </figcaption>
          </figure>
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
