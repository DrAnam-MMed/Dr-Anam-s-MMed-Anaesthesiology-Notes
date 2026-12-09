import React from 'react';
import { MathTex } from './MathTex';

export function EquipDepthOfAnesthesiaContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 06
          </span>
          <span aria-hidden="true">·</span>
          <span>Equipments · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Depth of Anesthesia
        </h3>
      </header>

      {/* SECTION A: CLINICAL MONITORS */}
      <section id="doa-sec-1" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Clinical Monitors
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Isolated Forearm Technique
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Isolated_Forearm_Technique_Works_8ca9e84a.gif`}
              alt="Animated diagram demonstrating the Isolated Forearm Technique (IFT), showing upper-arm pneumatic tourniquet inflation above systolic pressure prior to neuromuscular blocker administration to preserve voluntary hand movement in response to verbal commands"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of the Isolated Forearm Technique showing tourniquet inflation before neuromuscular blockade so the patient can still squeeze the hand in response to verbal commands if intra-operative awareness occurs.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> A pneumatic tourniquet is inflated on one arm above systolic pressure <em>before</em> the administration of neuromuscular blocking agents. This isolates the forearm from paralysis.
            </li>
            <li>
              <strong>Pros:</strong> Allows the patient to physically move their hand in response to verbal commands, proving the ultimate gold standard for detecting intraoperative awareness.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Highly cumbersome; tourniquet time is limited by ischaemic tissue damage constraints.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Lower Oesophageal Contractility
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Lower_Oesophageal_Contractility_Works_efe74e94.gif`}
              alt="Animated diagram demonstrating Lower Oesophageal Contractility (LOC) monitoring, showing an intraluminal oesophageal balloon probe measuring spontaneous and provoked lower oesophageal smooth muscle contractions across different depths of volatile anaesthesia"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of Lower Oesophageal Contractility monitoring showing how a distal oesophageal balloon probe detects spontaneous and provoked smooth muscle contractions as volatile anaesthetic depth varies.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Smooth muscle in the lower oesophagus is largely resistant to neuromuscular blockers but highly sensitive to volatile anaesthetics. A balloon probe measures spontaneous contractions.
            </li>
            <li>
              <strong>Pros:</strong> Simple physiological correlation to anaesthetic depth.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Poor standardisation and highly susceptible to interference from surgical manipulation or anticholinergic drugs.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION B: EEG-BASED MONITORS */}
      <section id="doa-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. EEG-Based Monitors
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. BIS (Bispectral Index) Monitor
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_BIS_Works_eb17acf5.gif`}
              alt="Animated diagram demonstrating Bispectral Index (BIS) monitoring, showing frontal EEG electrode placement, raw EEG acquisition, bispectral phase-coupling analysis, and the 0 to 100 BIS index scale with a target range of 40 to 60 for general anaesthesia"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of the Bispectral Index (BIS) monitor acquiring frontal EEG waveforms and converting bispectral phase-coupling features into a dimensionless <MathTex tex="0\text{–}100" /> index (target <MathTex tex="40\text{–}60" /> during general anaesthesia).
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Acquires raw EEG from frontal electrodes and subjects it to Bispectral analysis (examining phase coupling between different frequencies). An algorithm synthesises this into a dimensionless number from <MathTex tex="0" /> (isoelectric) to <MathTex tex="100" /> (awake). A BIS of <strong>40&ndash;60</strong> implies adequate general anaesthesia.
            </li>
            <li>
              <strong>Pros:</strong> Correlates well with hypnotic depth, reduces drug overdosing, and lowers the incidence of explicit recall.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> A proprietary algorithm (a &ldquo;black box&rdquo;). It is falsely elevated by ketamine and frontalis muscle EMG artefact. It is relatively insensitive to the depth of opioid analgesia and nitrous oxide.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            4. Entropy Monitor
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Entropy_Works_163c4c43.gif`}
              alt="Animated diagram demonstrating Entropy depth-of-anaesthesia monitoring, comparing disordered awake EEG signals with regular anaesthetised waveforms and showing State Entropy (SE) versus Response Entropy (RE) including frontal EMG activity"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of the Entropy monitor applying Shannon entropy to frontal biopotentials to separate cortical State Entropy (SE) from higher-frequency EMG-inclusive Response Entropy (RE).
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Applies Shannon&rsquo;s concept of entropy to EEG signals, calculating the &ldquo;disorder&rdquo; or irregularity of the brainwaves. High disorder = awake; high order (sine-wave-like) = deep unconsciousness. It generates two numbers: <strong>State Entropy (SE)</strong> (evaluates cortical EEG) and <strong>Response Entropy (RE)</strong> (incorporates higher-frequency frontal EMG activity).
            </li>
            <li>
              <strong>Pros:</strong> Objective measurement. The RE&ndash;SE gradient gives rapid warning of impending arousal.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Can be confounded by non-anaesthetic factors (hypoxia, hypoglycaemia) and requires similar sensor placement to BIS.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            5. Power Spectral Analysis
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Power_Spectral_Analysis_Works_4edb27e2.gif`}
              alt="Animated diagram demonstrating EEG Power Spectral Analysis, showing Fast Fourier Transformation of raw time-domain EEG into Delta, Theta, Alpha, and Beta frequency bands displayed as Compressed Spectral Array and Density Spectral Array"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of Power Spectral Analysis using Fast Fourier Transformation (FFT) to decompose raw EEG into frequency bands displayed as a Compressed Spectral Array or Density Spectral Array.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Uses Fast Fourier Transformation (FFT) to convert complex, raw EEG time-domain waveforms into frequency-domain components (Delta, Theta, Alpha, Beta).
            </li>
            <li>
              <strong>Components:</strong> Displayed as a Compressed Spectral Array (3D mountain landscape) or Density Spectral Array (colour-coded heat map).
            </li>
            <li>
              <strong>Pros:</strong> Visually demonstrates the shift from high-frequency/low-amplitude (awake) to low-frequency/high-amplitude (anaesthetised) waves.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            6. Auditory Evoked Potential (AEP)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_Auditory_Evoked_Potential_Works_4e2625da.gif`}
              alt="Animated diagram demonstrating Auditory Evoked Potential (AEP) monitoring, showing auditory click stimuli via earphones, EEG signal averaging to isolate mid-latency cortical waves (10 to 100 ms), and increased latency with decreased amplitude under deeper anaesthesia"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of Auditory Evoked Potential (AEP) monitoring showing auditory click stimulation, signal averaging of the Mid-Latency AEP (<MathTex tex="10\text{–}100\text{ ms}" />), and progressive latency prolongation with amplitude reduction as anaesthetic depth increases.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Auditory clicks are delivered via earphones, and the brain&rsquo;s electrical response is extracted from the background EEG using signal averaging. The Mid-Latency AEP (MLAEP) waves (<MathTex tex="10\text{–}100\text{ ms}" /> post-stimulus) originate in the primary auditory cortex. Increasing anaesthetic depth increases the <em>latency</em> and decreases the <em>amplitude</em> of these waves.
            </li>
            <li>
              <strong>Pros:</strong> Unlike BIS, it reflects depth of anaesthesia accurately during ketamine and nitrous oxide administration.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Requires functional auditory pathways. Earphones can be cumbersome in the operating room.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION C: PHARMACOLOGIC INDICATOR */}
      <section id="doa-sec-3" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Pharmacologic Indicator
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            7. MAC (Minimum Alveolar Concentration)
          </h5>
          <figure className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/How_MAC_for_Depth_of_Anaesthesia_Works_6830c022.gif`}
              alt="Animated diagram demonstrating Minimum Alveolar Concentration (MAC) monitoring, showing infrared end-tidal volatile anaesthetic gas analysis, equilibration between alveolar, arterial, and brain partial pressures, and the 1.0 MAC ED50 movement threshold"
              referrerPolicy="no-referrer"
              className="w-full max-w-lg h-auto object-contain rounded-lg"
            />
            <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
              Animated illustration of Minimum Alveolar Concentration (MAC) monitoring showing end-tidal infrared gas analysis as a surrogate for brain volatile anaesthetic partial pressure, where <MathTex tex="1.0\text{ MAC}" /> abolishes movement to surgical incision in 50% of patients.
            </figcaption>
          </figure>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Principle:</strong> Measures the end-tidal concentration of a volatile anaesthetic using infrared gas analysis. By definition, <MathTex tex="1.0\text{ MAC}" /> prevents movement in response to surgical incision in 50% of patients. It acts as an indirect, population-based surrogate for the partial pressure of anaesthetic in the brain.
            </li>
            <li>
              <strong>Pros:</strong> Universally available on modern gas benches; no additional patient sensors required.
            </li>
            <li>
              <strong>Cons / Footnotes:</strong> Represents a population average, entirely ignoring profound individual pharmacodynamic variability, extreme ages, and synergism with IV opioids and sedatives.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
