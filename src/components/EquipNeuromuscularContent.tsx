import React from 'react';
import { MathTex } from './MathTex';

export function EquipNeuromuscularContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 05
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Neuromuscular Monitoring
        </h3>
      </header>

      {/* SECTION 1: PRINCIPLE & COMPONENTS */}
      <section id="nmm-sec-1" className="scroll-mt-6 space-y-4">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Principle &amp; Components
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Principle:</strong> A peripheral motor nerve (commonly the <strong>ulnar nerve</strong>) is stimulated with a supramaximal electrical current, and the motor response of the innervated muscle (<strong>adductor pollicis</strong>) is quantified. The stimulus is a <MathTex tex="0.2\text{ ms}" /> square wave.
          </li>
          <li>
            <strong>Components:</strong> Surface electrodes, a constant-current nerve stimulator, and a quantitative sensor (<strong>Acceleromyography</strong> measuring mass &times; acceleration, or <strong>Kinemyography</strong> using piezoelectric crystal distortion).
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: MODALITY SUBCLASSIFICATIONS */}
      <section id="nmm-sec-2" className="scroll-mt-6 space-y-4">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Modality Subclassifications
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Single Twitch:</strong> Baseline assessment.
          </li>
          <li>
            <strong>Train-of-Four (TOF):</strong> Four stimuli at <MathTex tex="2\text{ Hz}" />. The ratio of the 4th twitch to the 1st twitch (<MathTex tex="\text{T}_4/\text{T}_1" />) detects &ldquo;fade&rdquo; (non-depolarising block). Extubation is deemed safe at a <strong>TOF ratio &gt; 0.9</strong>.
          </li>
          <li>
            <strong>Double Burst Stimulation (DBS):</strong> Two short bursts of <MathTex tex="50\text{ Hz}" /> tetanic stimulation. Superior for <em>tactile/visual</em> detection of fade compared to TOF.
          </li>
          <li>
            <strong>Tetanic Stimulation:</strong> <MathTex tex="50\text{ Hz}" /> stimulus for <MathTex tex="5\text{ seconds}" />. Highly painful; tests deep neuromuscular reserves.
          </li>
          <li>
            <strong>Post-Tetanic Count (PTC):</strong> Used to quantify profoundly deep blockade when TOF is <MathTex tex="0" />. A tetanic burst mobilises acetylcholine, followed by <MathTex tex="1\text{ Hz}" /> twitches.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: PROS & CONS */}
      <section id="nmm-sec-3" className="scroll-mt-6 space-y-4">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Clinical Benefits &amp; Limitations
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>Pros:</strong> Prevents life-threatening residual postoperative curarisation (weakness). Differentiates between depolarising (Phase I) and non-depolarising (fade) blockade.
          </li>
          <li>
            <strong>Cons / Footnotes:</strong> The adductor pollicis recovers <em>slower</em> than the diaphragm or vocal cords. Misapplication over the muscle belly (direct muscle stimulation) instead of the nerve causes falsely reassuring twitches.
          </li>
        </ul>
      </section>
    </div>
  );
}
