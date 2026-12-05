import React from 'react';

const WPI_REGIONS = [
  { group: 'Upper Limb & Girdle', areas: ['Shoulder girdle (L / R)', 'Upper arm (L / R)', 'Lower arm (L / R)'] },
  { group: 'Lower Limb & Hip', areas: ['Hip / buttock / trochanter (L / R)', 'Upper leg (L / R)', 'Lower leg (L / R)'] },
  { group: 'Axial & Craniofacial', areas: ['Jaw (L / R)', 'Chest & Abdomen', 'Upper back, Lower back & Neck'] },
];

export function FibromyalgiaContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 04
          </span>
          <span aria-hidden="true">·</span>
          <span>Pain · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Fibromyalgia
        </h3>
      </header>

      {/* SECTION 1: EPIDEMIOLOGY, ASSOCIATIONS & PATHOPHYSIOLOGY */}
      <section id="fm-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Epidemiology, Associations &amp; Pathophysiology
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Demographic Profile
            </h5>
            <p className="text-sm">
              Prevalence <strong>increases with age</strong>, peaking in the{' '}
              <strong>fifth to seventh decade</strong> of life.
            </p>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
            <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
              Associated Conditions
            </h5>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li>Other rheumatic disorders</li>
              <li>Inflammatory bowel disease (IBD)</li>
              <li>Thyroid disease</li>
              <li>Systemic lupus erythematosus (SLE)</li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pathophysiology
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm sm:text-[15px]">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Neurobiological Findings (Not Fully Understood)
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                Elevated levels of pain biomarkers, especially <strong>glutamate</strong> and{' '}
                <strong>substance P</strong>
              </li>
              <li>
                Elevated levels of <strong>endogenous opioids</strong>
              </li>
            </ul>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                Genetic Polymorphisms
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Serotonin 5-HT2A receptor polymorphism</li>
                <li>T/T phenotype</li>
                <li>Serotonin transporter</li>
                <li>Dopamine-4 receptor</li>
                <li>COMT (catechol-O-methyltransferase)</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                Mechanical &amp; Lifestyle Factors
              </p>
              <p className="font-semibold text-xs uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93]">
                Mechanical
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Uncomfortable posture at work</li>
                <li>Monotonous work</li>
              </ul>
              <p className="font-semibold text-xs uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93] pt-1">
                Lifestyle
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Smoking</li>
                <li>Overweight</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                Psychological Factors
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Complaints and illness behaviour</li>
                <li>Low physical activity</li>
                <li>Sleep disorders</li>
                <li>Permanent threat to life</li>
                <li>Physical abuse in childhood and adulthood</li>
                <li>Sexual abuse in childhood and adulthood</li>
                <li>Stress at workplace</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-serif text-base font-semibold text-[#D59F0F]">
                Childhood &amp; Socioeconomic Factors
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Hospitalization after traffic accident</li>
                <li>Institutionalization</li>
                <li>Maternal death</li>
                <li>Financial need</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: CLINICAL FEATURES */}
      <section id="fm-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Clinical Features
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-5">
          <ul className="list-disc pl-5 space-y-2.5 text-sm sm:text-[15px]">
            <li>
              <strong>Widespread Pain:</strong> Pain present in at least <strong>7 of 19</strong> body areas where the diagnosis can be made.
            </li>
            <li>
              <strong>Stiffness:</strong> Morning stiffness lasting from <strong>45 minutes to 4 hours</strong>.
            </li>
            <li>
              <strong>Fatigue:</strong> Present in approximately <strong>80% of patients</strong>.
            </li>
            <li>
              <strong>Cognitive Dysfunction:</strong> Difficulty with memory and concentration (&ldquo;fibro fog&rdquo;).
            </li>
            <li>
              <strong>Affective Disorder:</strong> Associated mood disorders including depression, anxiety, and insomnia.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: DIAGNOSIS (2010 ACR CRITERIA) & INVESTIGATIONS */}
      <section id="fm-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Diagnosis (2010 ACR Criteria) &amp; Investigations
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-4">
          <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
            The 2010 American College of Rheumatology (ACR) Diagnostic Criteria
          </h5>
          <p className="text-sm font-medium">
            A patient satisfies diagnostic criteria for fibromyalgia if <strong>all 3 conditions</strong> are met:
          </p>
          <ol className="list-decimal pl-5 space-y-1.5 text-sm">
            <li>
              <strong>Widespread Pain Index (WPI) &ge; 7</strong> and{' '}
              <strong>Symptom Severity (SS) scale score &ge; 5</strong>, <strong>OR</strong>{' '}
              <strong>WPI 3&ndash;6</strong> and <strong>SS scale score &ge; 9</strong>.
            </li>
            <li>
              Symptoms have been present at a similar level for <strong>at least 3 months</strong>.
            </li>
            <li>
              The patient <strong>does not have a disorder</strong> that would otherwise explain the pain.
            </li>
          </ol>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {/* WPI Ascertainment */}
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
                1. Widespread Pain Index (WPI)
              </h5>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#D59F0F]">
                Score: 0&ndash;19
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#5C5852] dark:text-[#A39E93]">
              Count the number of areas (out of 19) in which the patient has experienced pain over the past week:
            </p>
            <div className="space-y-2.5 text-sm">
              {WPI_REGIONS.map((item) => (
                <div key={item.group}>
                  <p className="font-semibold text-xs uppercase tracking-wider text-[#D59F0F]">
                    {item.group}
                  </p>
                  <ul className="list-disc pl-5 mt-0.5 space-y-0.5 text-xs sm:text-sm">
                    {item.areas.map((a) => (
                      <li key={a}>{a}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>

          {/* SS Scale Score Ascertainment */}
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-3">
            <div className="flex items-baseline justify-between gap-2">
              <h5 className="font-serif text-lg font-semibold text-[#D59F0F]">
                2. Symptom Severity (SS) Scale Score
              </h5>
              <span className="font-mono tabular-nums text-xs font-semibold text-[#D59F0F]">
                Score: 0&ndash;12
              </span>
            </div>
            <div className="space-y-2 text-xs sm:text-sm">
              <p className="font-semibold">
                Core Symptom Domains (score 0&ndash;3 each over the past week):
              </p>
              <ul className="list-disc pl-5 space-y-0.5">
                <li>Fatigue</li>
                <li>Waking unrefreshed</li>
                <li>Cognitive symptoms</li>
              </ul>
              <div className="rounded-lg border border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804] p-2.5 space-y-1 text-xs">
                <p><strong>0</strong> = No problem</p>
                <p><strong>1</strong> = Slight or mild problems, generally mild or intermittent</p>
                <p><strong>2</strong> = Moderate, considerable problems, often present and/or at a moderate level</p>
                <p><strong>3</strong> = Severe: pervasive, continuous, life-disturbing problems</p>
              </div>

              <p className="font-semibold pt-1">
                Extent of Somatic Symptoms in General (score 0&ndash;3):
              </p>
              <div className="rounded-lg border border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804] p-2.5 space-y-1 text-xs">
                <p><strong>0</strong> = No symptoms &nbsp;|&nbsp; <strong>1</strong> = A few symptoms</p>
                <p><strong>2</strong> = Moderate number &nbsp;|&nbsp; <strong>3</strong> = A great deal of symptoms</p>
              </div>

              <p className="text-xs text-[#5C5852] dark:text-[#A39E93] pt-1">
                <strong>Final SS score (0&ndash;12):</strong> Sum of the 3 core symptom scores (0&ndash;9) + somatic symptom extent score (0&ndash;3).
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-2.5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Investigations
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4">
            <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-[15px]">
              <li>
                <strong>No specific diagnostic test</strong> &mdash; fibromyalgia is a{' '}
                <strong>diagnosis of exclusion</strong>.
              </li>
              <li>Investigations are performed solely to <strong>rule out other causes of widespread pain</strong>.</li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MANAGEMENT */}
      <section id="fm-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Management
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-3">
            <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
              Non-Pharmacological Management
            </h5>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
              <li>
                <strong>Patient education</strong>
              </li>
              <li>
                <strong>Exercise therapy:</strong> Graduated exercise programme; encourage a normal daily life pattern
              </li>
              <li>
                <strong>Psychological interventions:</strong> Targeting depression, anxiety, and sleep disturbance
              </li>
              <li>
                <strong>Heat therapy</strong>
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-3">
            <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
              Pharmacological Management
            </h5>
            <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
              <li>
                <strong>Anticonvulsants:</strong> Pregabalin, Gabapentin
              </li>
              <li>
                <strong>SNRIs:</strong> Duloxetine, Milnacipran
              </li>
              <li>
                <strong>TCAs:</strong> Amitriptyline, Nortriptyline
              </li>
              <li>
                <strong>SSRIs:</strong> Fluoxetine, Fluvoxamine, Sertraline, Citalopram
              </li>
              <li>
                <strong>Tramadol:</strong> High level of evidence;{' '}
                <strong>other strong opioids are not recommended</strong>
              </li>
              <li>
                <strong>Paracetamol</strong>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
