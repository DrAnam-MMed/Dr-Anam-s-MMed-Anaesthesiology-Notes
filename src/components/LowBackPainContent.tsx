import React from 'react';

export function LowBackPainContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 02
          </span>
          <span aria-hidden="true">·</span>
          <span>Pain · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Low back pain
        </h3>
      </header>

      {/* SECTION 1: DEFINITIONS & CLASSIFICATION */}
      <section id="lbp-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definitions &amp; Classification
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Definitions
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                Back Pain
              </p>
              <p className="text-sm leading-relaxed">
                Pain in the <strong>lumbosacral region, buttocks, and/or thighs</strong>, which varies with physical activity.
              </p>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                Nerve Root Pain / Sciatica
              </p>
              <p className="text-sm leading-relaxed">
                Pain in the back associated with <strong>leg pain</strong>, which radiates to the{' '}
                <strong>calf, foot, or toes</strong> and may be associated with numbness and/or muscle weakness.
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Classification
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4">
            <p className="text-sm">
              <strong className="text-[#D59F0F]">1. Non-specific back pain</strong> &mdash; mechanical musculoskeletal low back pain without an identifiable serious spinal pathology or radicular syndrome.
            </p>
          </div>

          <div className="space-y-2.5">
            <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Vertebral Causes (by Anatomical Structure)
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
                <p className="font-serif text-base font-semibold text-[#D59F0F]">Disc</p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Degeneration</li>
                  <li>Prolapse</li>
                  <li>Tear</li>
                  <li>Infection</li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
                <p className="font-serif text-base font-semibold text-[#D59F0F]">
                  Bone &amp; Joints
                </p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Traumatic fracture</li>
                  <li>Pathological fracture</li>
                  <li>Infection</li>
                  <li>Metastasis</li>
                  <li>Degenerative disease</li>
                </ul>
              </div>

              <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
                <p className="font-serif text-base font-semibold text-[#D59F0F]">Soft Tissue</p>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  <li>Ligaments</li>
                  <li>Muscle</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: PATHOLOGICAL CAUSES & NON-VERTEBRAL DIFFERENTIALS */}
      <section id="lbp-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Pathological Causes &amp; Non-Vertebral Differentials
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pathological Conditions Causing Pain in Anatomical Structures
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[34%]">
                    Pathological Condition &amp; Examples
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[66%]">
                    Mechanism &amp; Clinical Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 align-top">
                    <strong className="block mb-1">Infection</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-sm">
                      <li>Pyogenic</li>
                      <li>Tuberculosis</li>
                      <li>Fungal</li>
                    </ul>
                  </td>
                  <td className="p-3.5 align-top">
                    Infection whether with the presence or absence of pus causes pain.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong className="block mb-1">Inflammatory</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-sm">
                      <li>Rheumatoid arthritis</li>
                      <li>Systemic lupus erythematosus (SLE)</li>
                      <li>Ankylosing spondylitis</li>
                    </ul>
                  </td>
                  <td className="p-3.5 align-top">
                    Inflammatory conditions, auto-immune diseases, and vasculitis may cause pain.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong className="block mb-1">Malignancy</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-sm">
                      <li>Nerve (tumour)</li>
                      <li>Bone metastasis</li>
                    </ul>
                  </td>
                  <td className="p-3.5 align-top">
                    Bone tumours can be secondary or primary. Spread of tumour into the epidural space can cause neuropathic pain in the affected dermatomes.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong className="block mb-1">Degenerative Disease</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs sm:text-sm">
                      <li>Osteoarthritis / spondylosis</li>
                      <li>Osteoporosis</li>
                    </ul>
                  </td>
                  <td className="p-3.5 align-top">
                    Facet joints and sacroiliac joints can be affected by degenerative disease (osteoarthritis) and cause pain.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong>Trauma</strong>
                  </td>
                  <td className="p-3.5 align-top">
                    Trauma to any of the bones or soft tissues may cause pain.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong>Instability</strong>
                  </td>
                  <td className="p-3.5 align-top">
                    Spondylolisthesis, spondylolysis.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Non-Vertebral Causes (Referred Visceral &amp; Vascular Pain)
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif font-semibold text-[#D59F0F]">GIT</p>
              <ul className="list-disc pl-5 text-sm">
                <li>Posterior stomach ulcer</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif font-semibold text-[#D59F0F]">Pancreas</p>
              <ul className="list-disc pl-5 text-sm space-y-0.5">
                <li>Tumour</li>
                <li>Pancreatitis</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif font-semibold text-[#D59F0F]">Renal</p>
              <ul className="list-disc pl-5 text-sm">
                <li>Renal and ureteric stones</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5">
              <p className="font-serif font-semibold text-[#D59F0F]">Vascular</p>
              <ul className="list-disc pl-5 text-sm space-y-0.5">
                <li>Abdominal aortic aneurysm (AAA)</li>
                <li>Thrombus, embolus</li>
              </ul>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-1.5 sm:col-span-2 lg:col-span-2">
              <p className="font-serif font-semibold text-[#D59F0F]">Gynaecological</p>
              <ul className="list-disc pl-5 text-sm space-y-0.5">
                <li>Ovarian / pelvic tumours</li>
                <li>Normal ovulation</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: CLINICAL EVALUATION — HISTORY & EXAMINATION */}
      <section id="lbp-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Clinical Evaluation: History &amp; Examination
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
          <p className="font-serif font-semibold text-[#D59F0F]">
            Primary Aim of Evaluation
          </p>
          <p className="text-sm">
            The main aim is to <strong>differentiate Red Flags from benign musculoskeletal pain</strong> while assessing:
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Degree of disability</li>
            <li>Patient&rsquo;s expectation</li>
            <li>Response to treatment</li>
            <li>
              <strong>Yellow Flags</strong> that may interfere with diagnosis or recovery
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            History
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif font-semibold text-[#D59F0F]">Pain &amp; Mechanical Profile</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li><strong>Age</strong> &amp; <strong>Pain History:</strong> Duration and location</li>
                <li>
                  <strong>Character &amp; Radiation:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    <li>Buttock, thigh</li>
                    <li>Calf, foot (<strong>sciatica*</strong>)</li>
                  </ul>
                </li>
                <li><strong>Precipitating, aggravating &amp; relieving factors</strong></li>
                <li>
                  <strong>Strain or impulse pain*:</strong> Sneezing, coughing, straining
                </li>
                <li><strong>Spinal claudication*</strong></li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif font-semibold text-[#D59F0F]">
                Neurological, Constitutional &amp; Background
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Neurological symptoms:</strong> Numbness (including distribution), weakness, and bladder/bowel dysfunction (retention or incontinence)
                </li>
                <li>
                  <strong>Constitutional symptoms:</strong> Fever, weight loss, night sweats
                </li>
                <li>
                  <strong>Past history:</strong> Previous low back pain, previous back surgery, medical illness
                </li>
                <li>
                  <strong>Work &amp; lifestyle history:</strong> Social and psychological issues
                </li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Physical Examination (by Patient Position)
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">Standing</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Inspect the back for deformities (e.g., stooping)</li>
                <li>Palpate for muscle guarding and trigger points</li>
                <li>Lumbar excursion* and range of motion</li>
                <li>Gait assessment</li>
                <li>
                  <strong>Heel and toe walking:</strong> Inability to walk on heels alone or toes alone signifies significant muscle weakness
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">Supine</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Hip joint range of motion</li>
                <li>
                  <strong>FABER* test</strong> (Flexion, Abduction, and External Rotation) of the hip
                </li>
                <li><strong>Straight Leg Raising Test* (SLR)</strong></li>
                <li><strong>Cross SLR*</strong></li>
                <li>
                  <strong>Neurological examination:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    <li>Muscle atrophy</li>
                    <li>Muscle strength</li>
                    <li>Deep tendon reflexes (knee and ankle)</li>
                    <li>Sensation to light touch and pin prick</li>
                  </ul>
                </li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">Prone</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Palpate for muscle guarding and trigger points</li>
                <li><strong>Femoral Extension Test</strong></li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">Sitting</p>
              <ul className="list-disc pl-5 space-y-1">
                <li><strong>Straight Leg Raising Test* (SLR)</strong> (seated distraction check)</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: RED FLAGS & YELLOW FLAGS */}
      <section id="lbp-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Red Flags &amp; Yellow Flags
        </h4>

        <div className="space-y-4">
          <div className="rounded-xl border border-red-500/35 bg-red-500/[0.04] dark:bg-red-500/[0.08] p-4 space-y-2">
            <h5 className="font-serif text-xl font-bold text-red-700 dark:text-red-400">
              Red Flags (Serious Spinal Pathology)
            </h5>
            <p className="text-sm">
              Indicates <strong>possible serious spinal pathology</strong> requiring{' '}
              <strong>early referral to a specialist</strong>. Core categories include:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-sm">
              <li><strong>Cauda equina syndrome</strong></li>
              <li><strong>Possible serious spinal pathology &mdash; trauma or tumour</strong></li>
              <li><strong>Infection</strong></li>
            </ul>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <div className="rounded-xl border border-red-500/35 bg-red-500/[0.03] dark:bg-red-500/[0.06] p-4 space-y-2.5">
              <h6 className="font-serif text-base font-bold text-red-700 dark:text-red-400">
                Red Flag Criteria &mdash; History
              </h6>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                <li>
                  History of trauma, cancer (present or past), osteoporosis, significant loss of weight, use of systemic steroids, HIV infection, drug or alcohol abuse
                </li>
                <li>Onset of pain at age &lt; 20 years or &gt; 55 years</li>
                <li>Thoracic pain</li>
                <li>Unrelenting night pain or pain at rest</li>
                <li>Fever &ge; 38&deg;C for 48 hours</li>
                <li>
                  Sudden onset or unexplained changes in bowel or bladder control (incontinence or retention)
                </li>
                <li>
                  Sudden onset or otherwise unexplained bilateral leg weakness, or progressive motor weakness in the legs with gait disturbances
                </li>
                <li>Saddle numbness or anaesthesia (anus, perineum, or genitals)</li>
              </ol>
            </div>

            <div className="rounded-xl border border-red-500/35 bg-red-500/[0.03] dark:bg-red-500/[0.06] p-4 space-y-2.5">
              <h6 className="font-serif text-base font-bold text-red-700 dark:text-red-400">
                Red Flag Criteria &mdash; Physical Examination
              </h6>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                <li>Fever &ge; 38&deg;C</li>
                <li>Structural spinal deformity</li>
                <li>Severe restriction of lumbar flexion</li>
                <li>Widespread neurological deficit</li>
                <li>Saddle anaesthesia</li>
              </ol>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-xl border border-amber-500/40 bg-amber-500/[0.05] dark:bg-amber-500/[0.09] p-4 space-y-2">
            <h5 className="font-serif text-xl font-bold text-amber-700 dark:text-amber-300">
              Yellow Flags (Psychosocial Risk Factors)
            </h5>
            <p className="text-sm">
              Psychosocial factors that increase the risk of individuals with acute back pain developing{' '}
              <strong>long-term disability and work loss</strong>.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
            <div className="lg:col-span-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
              <h6 className="font-serif text-base font-bold text-[#D59F0F]">
                Psychosocial Factors Predicting Poor Outcomes
              </h6>
              <ol className="list-decimal pl-5 space-y-1.5 text-sm">
                <li>A belief that back pain is harmful or potentially disabling</li>
                <li>Fear avoidance behaviour and reduced activity levels</li>
                <li>Tendency to low mood and withdrawal from social interaction</li>
                <li>
                  An expectation of passive treatments rather than a belief that active participation will help
                </li>
                <li>Problems with claims and compensation</li>
                <li>Past history of back pain, time-off, and other claims</li>
                <li>Problems at work, poor job satisfaction</li>
                <li>Heavy work, unsociable hours</li>
                <li>Overprotective family or lack of support</li>
              </ol>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
              <h6 className="font-serif text-base font-bold text-[#D59F0F]">
                Action on Yellow Flags
              </h6>
              <ul className="list-disc pl-5 space-y-2 text-sm">
                <li>Decision on detailed assessment need</li>
                <li>Identify factors that can be addressed by specific interventions</li>
                <li>Secondary prevention of chronic back pain</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: MANAGEMENT ALGORITHM, ACUTE & CHRONIC CARE */}
      <section id="lbp-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Management Algorithm, Acute &amp; Chronic Care
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
          <p className="font-serif font-semibold text-[#D59F0F]">
            Management Goals
          </p>
          <ul className="list-disc pl-5 space-y-1 text-sm">
            <li>Aims to provide the best possible relief of pain</li>
            <li>Prevent or minimize disability</li>
            <li>
              <strong>Total pain relief is not essential</strong> for reduction in the level of disability
            </li>
          </ul>
        </div>

        {/* Recreated Clinical Algorithm Flowchart (Page 6) */}
        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 sm:p-5 space-y-3">
          <div className="space-y-1">
            <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
              Clinical Assessment &amp; Referral Algorithm
            </h5>
            <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
              Structured decision pathway integrating Red Flag screening, conservative management, Yellow Flag identification, and specialist referral.
            </p>
          </div>

          <div className="overflow-x-auto">
            <svg
              viewBox="0 0 920 770"
              className="w-full min-w-[680px] h-auto block text-[#231F20] dark:text-[#E6E2DA]"
              role="img"
              aria-label="Low back pain diagnostic and management flowchart"
            >
              <defs>
                <marker
                  id="lbp-arrow-slate"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#475569" />
                </marker>
                <marker
                  id="lbp-arrow-red"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#dc2626" />
                </marker>
                <marker
                  id="lbp-arrow-teal"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#0d9488" />
                </marker>
                <marker
                  id="lbp-arrow-blue"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 10 5 L 0 9 z" fill="#1d4ed8" />
                </marker>
              </defs>

              {/* Top Right: History Details */}
              <rect
                x="560"
                y="16"
                width="335"
                height="168"
                rx="8"
                className="fill-[#eff6ff] dark:fill-[#1e293b]"
                stroke="#3b82f6"
                strokeWidth="1.5"
              />
              <text x="574" y="37" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Pain: onset, location, duration, distribution,
              </text>
              <text x="584" y="52" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                nocturnal, aggravated by cough
              </text>
              <text x="574" y="72" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Neurologic history: numbness, weakness,
              </text>
              <text x="584" y="87" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                sphincter disturbance
              </text>
              <text x="574" y="107" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Constitutional: fever, weight loss
              </text>
              <text x="574" y="127" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Psychosocial factors
              </text>
              <text x="574" y="147" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Directed medical history
              </text>

              {/* Top Left: Physical Exam Details */}
              <rect
                x="24"
                y="40"
                width="260"
                height="166"
                rx="8"
                className="fill-[#eff6ff] dark:fill-[#1e293b]"
                stroke="#3b82f6"
                strokeWidth="1.5"
              />
              <text x="38" y="63" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Inspection: posture, gait
              </text>
              <text x="38" y="84" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Function / ROM
              </text>
              <text x="38" y="105" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Neurological Exam:
              </text>
              <text x="48" y="121" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                Sensation, power, reflexes
              </text>
              <text x="38" y="142" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Specific test: straight leg raising
              </text>
              <text x="38" y="163" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Directed medical examination
              </text>
              <text x="38" y="184" fontSize="11.5" fontWeight="700" className="fill-[#1e3a8a] dark:fill-[#93c5fd]">
                • Others
              </text>

              {/* Center Spine: Significant History -> Physical Exam -> Investigations */}
              <rect
                x="335"
                y="40"
                width="175"
                height="36"
                rx="6"
                className="fill-[#dbeafe] dark:fill-[#1e3a8a]/50"
                stroke="#2563eb"
                strokeWidth="1.5"
              />
              <text x="422.5" y="62" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Significant History
              </text>

              <rect
                x="335"
                y="102"
                width="175"
                height="44"
                rx="6"
                className="fill-[#dbeafe] dark:fill-[#1e3a8a]/50"
                stroke="#2563eb"
                strokeWidth="1.5"
              />
              <text x="422.5" y="121" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Significant Physical
              </text>
              <text x="422.5" y="137" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Examination
              </text>

              <rect
                x="335"
                y="170"
                width="175"
                height="48"
                rx="6"
                className="fill-[#dbeafe] dark:fill-[#1e3a8a]/50"
                stroke="#2563eb"
                strokeWidth="1.5"
              />
              <text x="422.5" y="191" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Investigations based on
              </text>
              <text x="422.5" y="207" textAnchor="middle" fontSize="11.5" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                clinical indication
              </text>

              {/* Connecting lines top */}
              <line x1="510" y1="58" x2="554" y2="58" stroke="#475569" strokeWidth="2" markerEnd="url(#lbp-arrow-slate)" />
              <line x1="335" y1="124" x2="290" y2="124" stroke="#475569" strokeWidth="2" markerEnd="url(#lbp-arrow-slate)" />
              <line x1="422.5" y1="76" x2="422.5" y2="96" stroke="#475569" strokeWidth="2" markerEnd="url(#lbp-arrow-slate)" />
              <line x1="422.5" y1="146" x2="422.5" y2="164" stroke="#475569" strokeWidth="2" markerEnd="url(#lbp-arrow-slate)" />
              <line x1="422.5" y1="218" x2="422.5" y2="248" stroke="#475569" strokeWidth="2" markerEnd="url(#lbp-arrow-slate)" />

              {/* Red Flags Octagon */}
              <polygon
                points="375,254 470,254 495,274 495,296 470,316 375,316 350,296 350,274"
                fill="#dc2626"
                stroke="#991b1b"
                strokeWidth="2"
              />
              <text x="422.5" y="290" textAnchor="middle" fontSize="15" fontWeight="700" fill="#ffffff">
                Red Flags
              </text>

              {/* Middle Right: Red Flags Serious Pathology List */}
              <rect
                x="560"
                y="206"
                width="335"
                height="136"
                rx="8"
                className="fill-[#fef2f2] dark:fill-[#450a0a]/55"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text x="574" y="227" fontSize="12" fontWeight="700" className="fill-[#991b1b] dark:fill-[#fca5a5]">
                Red flags (serious pathology):
              </text>
              <text x="574" y="246" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                - Onset age &lt; 20 or &gt; 55
              </text>
              <text x="574" y="264" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                - Neurological deficit / cauda equina syndrome
              </text>
              <text x="574" y="282" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                - Trauma / fracture
              </text>
              <text x="574" y="300" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                - Infection / inflammation
              </text>
              <text x="574" y="318" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                - Neoplasm &amp; Structural deformity
              </text>

              <line x1="495" y1="285" x2="554" y2="285" stroke="#dc2626" strokeWidth="1.75" strokeDasharray="4 3" markerEnd="url(#lbp-arrow-red)" />

              {/* NO Branch -> Common causes */}
              <line x1="358" y1="305" x2="225" y2="372" stroke="#0d9488" strokeWidth="3" markerEnd="url(#lbp-arrow-teal)" />
              <text x="255" y="338" fontSize="14" fontWeight="800" className="fill-[#0f766e] dark:fill-[#5eead4]">
                NO
              </text>

              <rect
                x="56"
                y="378"
                width="265"
                height="148"
                rx="8"
                className="fill-[#f0fdfa] dark:fill-[#134e4a]/40"
                stroke="#0d9488"
                strokeWidth="1.5"
              />
              <text x="72" y="400" fontSize="12.5" fontWeight="700" className="fill-[#0f766e] dark:fill-[#5eead4]">
                Common causes
              </text>
              <text x="72" y="419" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Non-specific low back pain
              </text>
              <text x="72" y="436" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Herniated disc
              </text>
              <text x="72" y="453" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Osteoarthritis
              </text>
              <text x="72" y="470" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Spondylolysis / Spondylolisthesis
              </text>
              <text x="72" y="487" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Spinal stenosis
              </text>
              <text x="72" y="504" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Others
              </text>

              {/* Common causes -> Treatment */}
              <line x1="188" y1="526" x2="188" y2="554" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#lbp-arrow-teal)" />

              <rect
                x="56"
                y="560"
                width="265"
                height="136"
                rx="8"
                className="fill-[#ccfbf1] dark:fill-[#115e59]/50"
                stroke="#0d9488"
                strokeWidth="1.5"
              />
              <text x="72" y="582" fontSize="12.5" fontWeight="700" className="fill-[#0f766e] dark:fill-[#5eead4]">
                Treatment :
              </text>
              <text x="72" y="601" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Activity modification
              </text>
              <text x="72" y="618" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Patient education
              </text>
              <text x="72" y="635" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Pharmacotherapy
              </text>
              <text x="72" y="652" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Physiotherapy
              </text>
              <text x="72" y="669" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                • Address psychosocial factors (yellow flags)
              </text>

              {/* YES Branch -> Refer to specialist (Ortho/spine) */}
              <line x1="478" y1="306" x2="646" y2="380" stroke="#dc2626" strokeWidth="3" markerEnd="url(#lbp-arrow-red)" />
              <text x="524" y="346" fontSize="14" fontWeight="800" className="fill-[#dc2626] dark:fill-[#f87171]">
                YES
              </text>

              <rect
                x="590"
                y="384"
                width="245"
                height="48"
                rx="8"
                className="fill-[#fee2e2] dark:fill-[#7f1d1d]/50"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text x="712.5" y="405" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-[#991b1b] dark:fill-[#fecaca]">
                Refer to specialist
              </text>
              <text x="712.5" y="422" textAnchor="middle" fontSize="12" fontWeight="600" className="fill-[#991b1b] dark:fill-[#fecaca]">
                (Ortho / spine)
              </text>

              {/* Unresolved pain @ 12 weeks bridge from Treatment to Ortho/spine */}
              <line x1="321" y1="575" x2="584" y2="416" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#lbp-arrow-blue)" />
              <ellipse cx="458" cy="492" rx="76" ry="25" fill="#facc15" stroke="#ca8a04" strokeWidth="1.5" />
              <text x="458" y="489" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                Unresolved pain
              </text>
              <text x="458" y="504" textAnchor="middle" fontSize="11.5" fontWeight="700" fill="#1e293b">
                @ 12 weeks
              </text>

              {/* Ortho/spine -> Appropriate investigations / Specialised treatment */}
              <line x1="712.5" y1="432" x2="712.5" y2="458" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#lbp-arrow-red)" />

              <rect
                x="610"
                y="464"
                width="205"
                height="136"
                rx="8"
                className="fill-[#fef2f2] dark:fill-[#450a0a]/55"
                stroke="#dc2626"
                strokeWidth="1.5"
              />
              <text x="626" y="488" fontSize="11.5" fontWeight="700" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                • Appropriate
              </text>
              <text x="636" y="503" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                investigations
              </text>
              <text x="626" y="527" fontSize="11.5" fontWeight="700" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                • Specialised
              </text>
              <text x="636" y="542" fontSize="11.5" className="fill-[#1e293b] dark:fill-[#f1f5f9]">
                treatment
              </text>
              <text x="646" y="562" fontSize="11" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                – Appropriate
              </text>
              <text x="656" y="576" fontSize="11" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                Intervention
              </text>
              <text x="646" y="592" fontSize="11" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                – Surgery
              </text>

              {/* Bottom Middle: Unresolved Yellow Flags & Responding to treatment */}
              <line x1="321" y1="600" x2="386" y2="600" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#lbp-arrow-blue)" />
              <rect
                x="392"
                y="574"
                width="162"
                height="52"
                rx="8"
                className="fill-[#dbeafe] dark:fill-[#1e3a8a]/50"
                stroke="#2563eb"
                strokeWidth="1.5"
              />
              <text x="473" y="597" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Unresolved
              </text>
              <text x="473" y="614" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Yellow Flags
              </text>

              {/* Treatment -> Resolved -> Discharge */}
              <line x1="321" y1="664" x2="386" y2="664" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#lbp-arrow-teal)" />
              <text x="353" y="646" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-[#0f766e] dark:fill-[#5eead4]">
                Responding
              </text>
              <text x="353" y="658" textAnchor="middle" fontSize="10.5" fontWeight="600" className="fill-[#0f766e] dark:fill-[#5eead4]">
                to treatment
              </text>

              <rect
                x="392"
                y="642"
                width="162"
                height="48"
                rx="8"
                className="fill-[#ccfbf1] dark:fill-[#115e59]/50"
                stroke="#0d9488"
                strokeWidth="1.5"
              />
              <text x="473" y="662" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#0f766e] dark:fill-[#5eead4]">
                Resolved
              </text>
              <text x="473" y="679" textAnchor="middle" fontSize="11" className="fill-[#1e293b] dark:fill-[#e2e8f0]">
                Symptom / function improvement
              </text>

              <line x1="473" y1="690" x2="473" y2="714" stroke="#0d9488" strokeWidth="2.5" markerEnd="url(#lbp-arrow-teal)" />
              <rect
                x="392"
                y="720"
                width="162"
                height="36"
                rx="8"
                className="fill-[#ccfbf1] dark:fill-[#115e59]/50"
                stroke="#0d9488"
                strokeWidth="1.5"
              />
              <text x="473" y="742" textAnchor="middle" fontSize="12.5" fontWeight="700" className="fill-[#0f766e] dark:fill-[#5eead4]">
                Discharge
              </text>

              {/* Refer to pain specialist */}
              <rect
                x="610"
                y="710"
                width="205"
                height="46"
                rx="8"
                className="fill-[#dbeafe] dark:fill-[#1e3a8a]/50"
                stroke="#2563eb"
                strokeWidth="1.5"
              />
              <text x="712.5" y="730" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                Refer to
              </text>
              <text x="712.5" y="746" textAnchor="middle" fontSize="12" fontWeight="700" className="fill-[#1e293b] dark:fill-[#ffffff]">
                pain specialist
              </text>

              {/* Arrows into Refer to pain specialist */}
              <line x1="554" y1="608" x2="646" y2="704" stroke="#1d4ed8" strokeWidth="2.5" markerEnd="url(#lbp-arrow-blue)" />
              <line x1="762" y1="600" x2="762" y2="704" stroke="#dc2626" strokeWidth="2.5" markerEnd="url(#lbp-arrow-red)" />
              <text x="772" y="656" fontSize="11.5" fontWeight="600" className="fill-[#dc2626] dark:fill-[#fca5a5]">
                Unresolved
              </text>
            </svg>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
            <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
              Acute Low Back Pain
            </h5>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>Rule out Red Flags</li>
              <li>Reassurance</li>
              <li>Symptomatic pain relief</li>
              <li>Advice to continue ordinary activities</li>
              <li>Early return to work</li>
              <li><strong>Bed rest is not effective</strong></li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
            <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
              Chronic Low Back Pain &mdash; Multidisciplinary
            </h5>
            <div className="grid grid-cols-2 gap-x-3 text-sm">
              <ul className="list-disc pl-5 space-y-1">
                <li>Activity modification</li>
                <li>Medication</li>
                <li>Physiotherapy</li>
                <li>Occupational therapy</li>
                <li>Patient education</li>
              </ul>
              <ul className="list-disc pl-5 space-y-1">
                <li>Prevention programme</li>
                <li>Psychological approaches</li>
                <li>Smoking cessation</li>
                <li>Weight loss programme</li>
                <li>Assistive devices / orthosis</li>
              </ul>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Preventing Chronicity
          </h5>
          <ul className="list-disc pl-5 space-y-2 text-sm sm:text-[15px]">
            <li>Identify and address specifically the patient&rsquo;s worries and anxieties</li>
            <li>Give clear explanations about why exercise and activity are both safe and necessary</li>
            <li>Reinforce and support patients&rsquo; efforts for self-care</li>
            <li>
              Provide <strong>realistic information</strong> about their back pain:
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Pain may take a while to settle, perhaps up to a couple of months</li>
                <li>Possibility of flare-ups</li>
                <li>
                  It is OK to try to do activities despite the pain, rather than waiting for the pain to completely settle
                </li>
              </ul>
            </li>
            <li>Provide a patient information leaflet</li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: PHARMACOTHERAPY, REHABILITATION, SURGERY & INTERVENTIONS */}
      <section id="lbp-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Pharmacotherapy, Rehab, Surgery &amp; Interventions
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pharmacotherapy
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[28%]">
                    Type of Pain
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[34%]">
                    Drug Class
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[38%]">
                    Drug Group / Options
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td rowSpan={5} className="p-3.5 align-top border-r border-[#D59F0F]/15">
                    <strong className="block mb-1">Nociceptive / Somatic</strong>
                    <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                      • Back pain with or without referred pain
                    </span>
                  </td>
                  <td className="p-3.5 align-top font-medium">Simple analgesics</td>
                  <td className="p-3.5 align-top">Paracetamol</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Compound analgesics</td>
                  <td className="p-3.5 align-top">Paracetamol + codeine</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">NSAIDs</td>
                  <td className="p-3.5 align-top">Diclofenac</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">COXIBs</td>
                  <td className="p-3.5 align-top">Celecoxib, Etoricoxib</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Opioids</td>
                  <td className="p-3.5 align-top">Tramadol</td>
                </tr>

                <tr className="border-t-2 border-[#D59F0F]/25">
                  <td rowSpan={4} className="p-3.5 align-top border-r border-[#D59F0F]/15">
                    <strong className="block mb-1">Neuropathic / Radicular Pain</strong>
                    <ul className="list-disc pl-4 space-y-0.5 text-xs text-[#5C5852] dark:text-[#A39E93]">
                      <li>Burning back pain</li>
                      <li>Radicular leg pain</li>
                    </ul>
                  </td>
                  <td className="p-3.5 align-top font-medium">Anticonvulsants</td>
                  <td className="p-3.5 align-top">Gabapentin, Pregabalin</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">
                    Antidepressants &mdash; TCAs
                    <span className="block text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">
                      (Tricyclic antidepressants)
                    </span>
                  </td>
                  <td className="p-3.5 align-top">Amitriptyline, Prothiaden</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">
                    Antidepressants &mdash; SNRIs
                    <span className="block text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">
                      (Serotonin and norepinephrine reuptake inhibitors)
                    </span>
                  </td>
                  <td className="p-3.5 align-top">Venlafaxine, Duloxetine</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Opioids</td>
                  <td className="p-3.5 align-top">Tramadol, Oxycodone</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Physical Therapy &amp; Rehabilitation
          </h5>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif font-semibold text-[#D59F0F]">Goals &amp; Modalities</p>
              <p className="font-semibold">Goals of rehabilitation:</p>
              <ul className="list-disc pl-5 space-y-1">
                <li>Return to normal functional activity</li>
                <li>Prevention of further injury</li>
                <li>Optimal strength, endurance, coordination</li>
                <li>Improve range of movement</li>
              </ul>
              <p className="font-semibold pt-1">Types:</p>
              <ul className="list-disc pl-5 space-y-0.5">
                <li>Passive</li>
                <li>Active</li>
              </ul>
            </div>

            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
              <p className="font-serif font-semibold text-[#D59F0F]">Acute Back Pain Phases</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <strong>Acute phase:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    <li>Passive physiotherapy</li>
                    <li>Heat, cold, electrotherapy</li>
                    <li>Superficial heat (e.g., heat packs)</li>
                    <li>Deep heat (e.g., ultrasound)</li>
                    <li>Electrotherapy (e.g., TENS, iontophoresis, interferential)</li>
                    <li>Stimulation &amp; Traction</li>
                  </ul>
                </li>
                <li>
                  <strong>Recovery phase:</strong>
                  <ul className="list-disc pl-5 mt-1 space-y-0.5">
                    <li>Begins as soon as the initial pain is under control</li>
                    <li>Active physiotherapy</li>
                    <li>Occupational therapy: backcare education &amp; activity modification</li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2 text-sm">
            <p className="font-serif font-semibold text-[#D59F0F]">Chronic Back Pain Rehabilitation</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Active physiotherapy to aim for functional restoration</li>
              <li>
                <strong>Exercises:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-0.5">
                  <li><strong>Stretching:</strong> improve flexibility</li>
                  <li><strong>Strengthening:</strong> improve muscle strength and stabilization of joints</li>
                  <li><strong>Aerobic:</strong> improve endurance</li>
                </ul>
              </li>
              <li>Consistent daily exercise routine (benefits may only be seen after weeks to months)</li>
              <li>
                <strong>Pacing:</strong> Do not overdo on days with less pain; use a planned gradual increase in exercise and activity levels
              </li>
              <li>Modify activities</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Indications for Surgery
          </h5>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4">
            <ul className="list-disc pl-5 grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-sm">
              <li><strong>Cauda equina syndrome</strong></li>
              <li><strong>Spinal and/or lateral canal stenosis</strong></li>
              <li><strong>Spine infections</strong></li>
              <li><strong>Spine tumours</strong></li>
              <li><strong>Instability pain</strong></li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Interventional Therapy
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[46%]">
                    Common Techniques
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[54%]">
                    Indications
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 align-top font-medium">Trigger point injection*</td>
                  <td className="p-3.5 align-top">Myofascial pain</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Epidural steroid injection*</td>
                  <td className="p-3.5 align-top">Disc prolapse and nerve root pain (neuropathic pain)</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">
                    Medial branch blocks* / Radiofrequency neurotomy* / Facet joint injections*
                  </td>
                  <td className="p-3.5 align-top">Pain from facet joints</td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Intra-articular sacroiliac joint injections</td>
                  <td className="p-3.5 align-top">SI joint pain</td>
                </tr>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-y border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Less Common Techniques
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Indications
                  </th>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">
                    Adhesiolysis / Epiduroscopy / spinal endoscopy
                  </td>
                  <td className="p-3.5 align-top">
                    Epidural scarring; Failed back surgery syndrome
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">Spinal cord stimulation*</td>
                  <td className="p-3.5 align-top">
                    Neuropathic pain; Failed back surgery syndrome
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top font-medium">
                    Intrathecal pump* using opioids and adjuvants
                  </td>
                  <td className="p-3.5 align-top">
                    Failed back surgery syndrome; Severe back pain due to advanced cancer not responding to conventional treatment
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>
    </div>
  );
}
