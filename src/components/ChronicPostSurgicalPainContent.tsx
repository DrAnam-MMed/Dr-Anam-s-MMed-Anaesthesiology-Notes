import React from 'react';

const EPIDEMIOLOGY_ROWS = [
  { procedure: 'Amputation', incidence: '59–79%', followUp: '1–2 years' },
  { procedure: 'Arthroplasty', incidence: '13–65%', followUp: '12 months' },
  { procedure: 'Breast surgery', incidence: '13–33%', followUp: '12 months' },
  { procedure: 'Herniotomy', incidence: '19–57%', followUp: '1–5 years' },
  { procedure: 'Hysterectomy', incidence: '21–28%', followUp: '12 months' },
  { procedure: 'Spinal surgery', incidence: '56%', followUp: '12 months' },
  { procedure: 'Thoracic surgery', incidence: '41–51%', followUp: '1–1.5 years' },
];

export function ChronicPostSurgicalPainContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 03
          </span>
          <span aria-hidden="true">·</span>
          <span>Pain · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Chronic post surgical pain
        </h3>
      </header>

      {/* SECTION 1: DEFINITION & EPIDEMIOLOGY */}
      <section id="cpsp-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Epidemiology
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Definition (ICD-11)
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-2.5">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              According to ICD-11, chronic post-surgical pain (CPSP) is pain that:
            </p>
            <ol className="list-decimal pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>Develops or increases in intensity after a surgical procedure</li>
              <li>Has been present for <strong>at least 3 months</strong></li>
              <li>
                Is localized to the surgical field or projected/referred to a dermatome or deeper structures subserved by involved nerves
              </li>
              <li>Is not caused by other factors (e.g., infection, malignancy recurrence, or pre-existing pain condition)</li>
            </ol>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Epidemiology by Surgical Procedure
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Surgical Procedure
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Incidence of CPSP
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Follow-up Time after Surgery
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                {EPIDEMIOLOGY_ROWS.map((row) => (
                  <tr key={row.procedure}>
                    <td className="p-3.5 font-medium">{row.procedure}</td>
                    <td className="p-3.5 font-mono tabular-nums font-semibold text-[#D59F0F]">
                      {row.incidence}
                    </td>
                    <td className="p-3.5 font-mono tabular-nums text-[#5C5852] dark:text-[#A39E93]">
                      {row.followUp}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: RISK FACTORS & EVIDENCE OVERVIEW */}
      <section id="cpsp-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Risk Factors &amp; Evidence Overview
        </h4>

        {/* Structured Risk Factors Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Surgical Factors
            </h5>
            <ul className="list-disc pl-5 space-y-1">
              <li>Increased duration of surgery</li>
              <li>Low (vs high) volume surgical unit</li>
              <li>Open (vs laparoscopic) approach</li>
              <li>Peri-costal (vs intracostal) stitches for thoracotomy</li>
              <li>Conventional hernia repair</li>
              <li>Intraoperative nerve damage</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Psychosocial Factors
            </h5>
            <ul className="list-disc pl-5 space-y-1">
              <li>Preoperative state anxiety</li>
              <li>Preoperative trait anxiety</li>
              <li>Preoperative pain catastrophizing</li>
              <li>Fear of surgery</li>
              <li>Introverted personality</li>
              <li>Psychic vulnerability</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Social &amp; Environmental Factors
            </h5>
            <ul className="list-disc pl-5 space-y-1">
              <li>Solicitous responses</li>
              <li>Social support</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Patient-Related Factors
            </h5>
            <ul className="list-disc pl-5 space-y-1">
              <li>Concurrent or past pain</li>
              <li>Presence, intensity, or duration of preoperative pain</li>
              <li>Younger age</li>
              <li>Female sex</li>
            </ul>
          </div>
        </div>

        {/* Recreated Radial Risk Factors & Evidence Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-3">
          <div className="space-y-1">
            <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
              Risk Factor Domains &amp; Consistency of Evidence
            </h5>
            <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
              Four clinical domains contributing to CPSP &mdash; darker bands denote consistent evidence, lighter bands denote mixed evidence or limited data, and highlighted risk-score variables indicate factors included in predictive risk scores.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            {/* Patients Domain */}
            <div className="rounded-xl border border-amber-500/35 bg-amber-500/[0.05] dark:bg-amber-500/[0.08] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-base font-bold text-amber-700 dark:text-amber-300">
                  Patients
                </p>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-amber-500/30 bg-[#FFFFFF]/70 dark:bg-[#0D0804]/60 text-amber-700 dark:text-amber-300">
                  Demographic &amp; Psychological
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-amber-800 dark:text-amber-200">Consistent evidence:</strong>{' '}
                  Higher BMI, <span className="font-semibold text-blue-600 dark:text-blue-400">Young age (adults)*</span>, Female sex, Comorbidities (previous disability, addiction),{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Psychological factors*</span> (fear/anxiety, depression, pain catastrophising)
                </li>
                <li>
                  <strong className="text-amber-700 dark:text-amber-300">Mixed evidence:</strong>{' '}
                  Single / living alone, Lower education level, Smoking
                </li>
                <li>
                  <strong className="text-[#5C5852] dark:text-[#A39E93]">Limited data:</strong>{' '}
                  Unemployed, Genetics (candidate gene mutations)
                </li>
              </ul>
            </div>

            {/* Anaesthesia Domain */}
            <div className="rounded-xl border border-sky-500/35 bg-sky-500/[0.05] dark:bg-sky-500/[0.08] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-base font-bold text-sky-700 dark:text-sky-300">
                  Anaesthesia
                </p>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-sky-500/30 bg-[#FFFFFF]/70 dark:bg-[#0D0804]/60 text-sky-700 dark:text-sky-300">
                  Perioperative Technique
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-sky-700 dark:text-sky-300">Mixed / emerging evidence:</strong>{' '}
                  Systemic reactive vs spinal preventive analgesia, General vs regional anaesthesia, Perioperative opioid dose
                </li>
              </ul>
            </div>

            {/* Surgery Domain */}
            <div className="rounded-xl border border-emerald-500/35 bg-emerald-500/[0.05] dark:bg-emerald-500/[0.08] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-base font-bold text-emerald-700 dark:text-emerald-300">
                  Surgery
                </p>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-emerald-500/30 bg-[#FFFFFF]/70 dark:bg-[#0D0804]/60 text-emerald-700 dark:text-emerald-300">
                  Operative Profile
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-emerald-800 dark:text-emerald-200">Consistent evidence:</strong>{' '}
                  Longer duration, Complications,{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Surgical procedure*</span>, Nerve injury, Open vs laparoscopic approach
                </li>
                <li>
                  <strong className="text-emerald-700 dark:text-emerald-300">Mixed evidence:</strong>{' '}
                  Repeated surgery
                </li>
                <li>
                  <strong className="text-[#5C5852] dark:text-[#A39E93]">Limited data:</strong>{' '}
                  Adjuvant treatment (radiotherapy / chemotherapy)
                </li>
              </ul>
            </div>

            {/* Pain Domain */}
            <div className="rounded-xl border border-rose-500/35 bg-rose-500/[0.05] dark:bg-rose-500/[0.08] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <p className="font-serif text-base font-bold text-rose-700 dark:text-rose-300">
                  Pain
                </p>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-md border border-rose-500/30 bg-[#FFFFFF]/70 dark:bg-[#0D0804]/60 text-rose-700 dark:text-rose-300">
                  Nociceptive Phenotype
                </span>
              </div>
              <ul className="space-y-1.5 text-xs sm:text-sm">
                <li>
                  <strong className="text-rose-800 dark:text-rose-200">Consistent evidence:</strong>{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Preoperative pain*</span> (intensity, duration, multiple painful sites),{' '}
                  <span className="font-semibold text-blue-600 dark:text-blue-400">Acute postoperative pain*</span> (intensity, duration), Type of pain
                </li>
                <li>
                  <strong className="text-rose-700 dark:text-rose-300">Mixed evidence:</strong>{' '}
                  Altered pain processing (increased pain sensitivity, reduced endogenous inhibition, pain trajectories)
                </li>
              </ul>
            </div>
          </div>

          <p className="text-xs text-[#5C5852] dark:text-[#A39E93] pt-1">
            <span className="font-semibold text-blue-600 dark:text-blue-400">*Blue highlighted factors</span> represent variables commonly incorporated into validated CPSP predictive risk scores.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: PATHOPHYSIOLOGICAL PROCESSES */}
      <section id="cpsp-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Pathophysiological &amp; Psychosocial Processes
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-3">
          <ol className="list-decimal pl-5 space-y-2.5 text-sm sm:text-[15px]">
            <li>
              <strong>Intraoperative nerve damage</strong>
            </li>
            <li>
              <strong>Sensitization of nociceptors</strong>
            </li>
            <li>
              <strong>Early postoperative ectopic activity</strong> of injured afferent fibers
            </li>
            <li>
              <strong>Collateral sprouting</strong> from intact nociceptive A-delta afferents that are proximal to the field innervated by injured afferents
            </li>
            <li>
              <strong>Central sensitization</strong>
            </li>
            <li>
              <strong>Structural changes in the CNS</strong> induced by perioperative nociceptive activity (e.g., loss of anti-nociceptive inhibitory interneurons in the spinal dorsal horn, centralization of pain, and somatosensory pain &lsquo;memories&rsquo;)
            </li>
            <li>
              <strong>Consistent response bias</strong> over time
            </li>
            <li>
              <strong>Psychosocial factors</strong>
            </li>
            <li>
              <strong>Social environmental factors</strong>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MULTIMODAL PREVENTIVE APPROACHES & TPS */}
      <section id="cpsp-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Multimodal Preventive Approaches &amp; Transitional Pain Service
        </h4>

        <div className="space-y-4">
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Proactive identification &amp; prevention:</strong> A preventive approach that aims to proactively identify and manage patients at high risk of developing CPSP.
            </li>
            <li>
              <strong>Preoperative psychoeducation</strong>
            </li>
            <li>
              <strong>Perioperative clinical intervention</strong>
            </li>
            <li>
              <strong>Preventive analgesia</strong>
            </li>
            <li>
              <strong>Multimodal &amp; regional analgesia:</strong> Implement multimodal analgesic and regional/neuraxial techniques throughout the hospital stay.
            </li>
          </ul>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-3">
          <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
            Transitional Pain Service (TPS)
          </h5>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
            <li>
              <strong>Aim:</strong> To offer timely and effective treatment for high-risk patients scheduled for surgical procedures.
            </li>
            <li>
              <strong>Continuity of Care:</strong> Treatment is extended in-hospital after surgery and is maintained for <strong>up to 6 months after surgery</strong>.
            </li>
            <li>
              <strong>Multidisciplinary Team:</strong> Comprises anaesthesiologists, psychologists, nurse practitioners, physical therapists, and other healthcare professionals.
            </li>
            <li>
              <strong>Core Stewardship:</strong> Structured <strong>opioid tapering and weaning</strong>.
            </li>
          </ul>
        </div>
      </section>
    </div>
  );
}
