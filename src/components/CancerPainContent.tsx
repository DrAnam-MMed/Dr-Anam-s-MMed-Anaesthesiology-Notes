import React from 'react';
import { MathTex } from './MathTex';

export function CancerPainContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">·</span>
          <span>Pain · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Cancer Pain
        </h3>
      </header>

      {/* SECTION 1: EPIDEMIOLOGY, PRINCIPLES & APPROACH */}
      <section id="cp-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Epidemiology, Principles &amp; Approach
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Epidemiology
          </h5>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
              <p className="font-mono tabular-nums text-2xl font-bold text-[#D59F0F]">53%</p>
              <p className="mt-1 text-xs sm:text-sm text-[#5C5852] dark:text-[#A39E93]">
                Patients with cancer of all stages
              </p>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
              <p className="font-mono tabular-nums text-2xl font-bold text-[#D59F0F]">33%</p>
              <p className="mt-1 text-xs sm:text-sm text-[#5C5852] dark:text-[#A39E93]">
                Patients after curative treatment
              </p>
            </div>
            <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
              <p className="font-mono tabular-nums text-2xl font-bold text-[#D59F0F]">64%</p>
              <p className="mt-1 text-xs sm:text-sm text-[#5C5852] dark:text-[#A39E93]">
                Patients with advanced / metastatic cancer
              </p>
            </div>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Principles of Management
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Comprehensive pain assessment</strong> prior to initiating treatment.
            </li>
            <li>
              <strong>Understanding the concept of &lsquo;total pain&rsquo;:</strong> encompassing{' '}
              <strong>physical, psychological, social, emotional, and spiritual</strong> components.
            </li>
            <li>
              <strong>Regular reassessment and adjustment</strong> of treatment whenever clinically indicated.
            </li>
            <li>
              <strong>Inter-professional collaboration</strong> within multidisciplinary teams.
            </li>
            <li>
              <strong>Active participation</strong> of patients alongside their family members and carers.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Therapeutic Approach
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Assessment and <strong>reduction of the noxious stimulus</strong> using anticancer therapy (chemotherapy, radiotherapy, surgical procedures), adjuvant drugs, and nerve-blocking techniques.
            </li>
            <li>
              <strong>Increasing the patient&rsquo;s pain threshold</strong> by relieving pathological anxiety, depression, or existential anguish.
            </li>
            <li>
              Judicious use of <strong>opioid drugs and other analgesics</strong>.
            </li>
            <li>
              Prompt <strong>recognition and targeted treatment of neuropathic pain</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: DIAGNOSIS & ASSESSMENT */}
      <section id="cp-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Diagnosis &amp; Assessment
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Aim of Assessment
            </h5>
            <p>Determine:</p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Nature and pathophysiology of pain</li>
              <li>Severity of pain</li>
              <li>Impact of pain on physical function and quality of life</li>
              <li>Response to interventions</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Classification by Pathophysiology
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Nociceptive:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>Somatic</li>
                  <li>Visceral</li>
                </ul>
              </li>
              <li>
                <strong>Neuropathic</strong>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Clinical Evaluation
          </h5>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>History:</strong> Detailed pain characteristics (onset, site, radiation, character, severity, temporal pattern, aggravating/relieving factors, prior analgesic response, and cancer history).
            </li>
            <li>
              <strong>Physical examination:</strong> To confirm the clinical diagnosis.
            </li>
            <li>
              <strong>Investigations:</strong> To clarify the diagnosis and/or assist clinical decision making.
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pain Assessment Tools
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[28%]">
                    Category
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[72%]">
                    Validated Scales &amp; Clinical Notes
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold align-top">Unidimensional</td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Visual Analogue Scale (VAS)</li>
                      <li>Numerical Rating Scale (NRS)</li>
                      <li>Verbal Rating Scale (VRS)</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Multidimensional</td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Brief Pain Inventory (BPI)</li>
                      <li>EORTC QLQ-C30 Pain Scale</li>
                      <li>SF-36 Bodily Pain Scale</li>
                      <li>Short Form McGill Pain Questionnaire</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">
                    Cognitively Impaired / Non-Verbal Adults
                  </td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        <strong>FLACC scale</strong> for cognitively impaired adults.
                      </li>
                      <li>
                        <strong>Proxy measures of cancer pain</strong> (pain ratings made by someone other than the patient) may be useful when patients are unable to provide self-ratings.
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Psychosocial Assessment
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Pain is an important stressor across all types of cancer, causing functional disability and psychological distress.
            </li>
            <li>
              Psychological factors in cancer patients can compound and amplify the experience of pain.
            </li>
            <li>
              Screening for psychological distress should be administered using validated tools:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li><strong>Distress Thermometer</strong></li>
                <li><strong>Hospital Anxiety and Depression Scale (HADS)</strong></li>
                <li><strong>Brief Symptom Inventory (BSI-18)</strong></li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: PHARMACOLOGICAL TREATMENT */}
      <section id="cp-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Pharmacological Treatment
        </h4>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Core Rule: &ldquo;By the Mouth, By the Clock, By the Ladder&rdquo;
          </h5>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>
              <strong>By the mouth:</strong> The route of administration should be oral as far as possible.
            </li>
            <li>
              <strong>By the clock:</strong> Dosing of analgesics should follow a fixed time schedule rather than solely on demand.
            </li>
            <li>
              <strong>By the ladder:</strong> The choice of analgesic should be guided by the <strong>WHO analgesic ladder</strong>.
            </li>
          </ul>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[22%]">
                  WHO Analgesic Class
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[78%]">
                  Agents, Formulations &amp; Clinical Notes
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Non-Opioid<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">
                    (Mild Pain)
                  </span>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Paracetamol or NSAIDs</strong> are the drugs of choice for mild cancer pain.
                    </li>
                    <li>
                      Addition of <strong>proton pump inhibitors (PPIs)</strong> or{' '}
                      <strong>histamine-2 receptor antagonists (H2RAs)</strong> reduces the incidence of NSAID-induced gastro-duodenal ulcers.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Weak Opioid<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">
                    (Mild-to-Moderate Pain)
                  </span>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Tramadol, dihydrocodeine, and codeine.</strong>
                    </li>
                    <li>
                      <strong>Tramadol caution:</strong> Use cautiously in patients taking drugs that decrease the seizure threshold, especially{' '}
                      <strong>tricyclic antidepressants (TCAs), SSRIs, and SNRIs</strong>.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Strong Opioid<br />
                  <span className="text-xs font-normal text-[#5C5852] dark:text-[#A39E93]">
                    (Moderate-to-Severe Pain)
                  </span>
                </td>
                <td className="p-3.5 align-top space-y-3">
                  <div>
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">Morphine</p>
                    <ul className="list-disc pl-4 mt-1 space-y-1">
                      <li>
                        <strong>Oral morphine</strong> is first-line therapy for moderate to severe cancer pain.
                      </li>
                      <li>
                        Available in <strong>immediate-release (IR)</strong> and{' '}
                        <strong>sustained-release (SR)</strong> preparations.
                      </li>
                      <li>
                        <strong>IV or SC injections</strong> are used for rapid-onset analgesia and in patients unable to tolerate oral morphine.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">Fentanyl</p>
                    <ul className="list-disc pl-4 mt-1 space-y-1">
                      <li>Available as injection and transdermal patch.</li>
                      <li>
                        Transdermal patch should <strong>only be considered when opioid requirements are stable</strong>.
                      </li>
                      <li>
                        Effective alternative to oral morphine in patients with dysphagia or intractable nausea and vomiting whose opioid requirements are stable.
                      </li>
                    </ul>
                  </div>

                  <div>
                    <p className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">Oxycodone</p>
                    <ul className="list-disc pl-4 mt-1 space-y-1">
                      <li>
                        Available in <strong>immediate-release (IR)</strong> and{' '}
                        <strong>controlled-release (CR)</strong> oral formulations.
                      </li>
                      <li>
                        CR oxycodone is absorbed in a <strong>bi-exponential fashion</strong> with a rapid-phase half-life of{' '}
                        <strong>37 minutes</strong> and a slow-phase half-life of <strong>6.2 hours</strong>.
                      </li>
                      <li>
                        Demonstrates <strong>unequal incomplete cross-tolerance</strong> when switching to or from morphine.
                      </li>
                    </ul>
                  </div>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: OPIOID PRESCRIBING, BREAKTHROUGH PAIN & SWITCHING */}
      <section id="cp-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Opioid Prescribing, Breakthrough Pain &amp; Switching
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Morphine Prescription: Initiation &amp; Maintenance
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Initiation:</strong> In opioid-naive patients, opioid therapy should start at the lowest effective level.
            </li>
            <li>
              <strong>Simple 4-Hourly IR Oral Titration:</strong> Administer regular 4-hourly immediate-release (IR) oral morphine with equivalent rescue doses as needed for breakthrough pain:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Opioid-naive patients:</strong> <MathTex tex="5\text{ mg}" /> 4-hourly IR oral morphine
                </li>
                <li>
                  <strong>Patients tolerant to weak opioids:</strong> <MathTex tex="10\text{ mg}" /> 4-hourly IR oral morphine
                </li>
                <li>
                  <strong>Elderly opioid-naive patients:</strong> <MathTex tex="2.5\text{ mg}" /> 4&ndash;6-hourly IR oral morphine
                </li>
              </ul>
            </li>
            <li>
              Adjust the regular dose according to the <strong>total daily dose of morphine required over 24 hours</strong>.
            </li>
            <li>
              <strong>Double dose at bedtime</strong> is recommended for convenience to prevent the patient from waking due to pain at night.
            </li>
            <li>
              The <strong>subcutaneous (SC) route</strong> is useful for patients unable to tolerate oral opioids; in severe cancer pain on presentation, parenteral titration can provide rapid analgesia.
            </li>
            <li>
              <strong>Maintenance:</strong> Regular <strong>&ldquo;around the clock&rdquo; (ATC)</strong> dosing; once the effective 24-hour dose is established, convert to a <strong>12-hourly SR formulation</strong> matching the total equivalent 24-hour dose.
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Breakthrough Pain
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Definition:</strong> A transient exacerbation of pain occurring either spontaneously or in relation to a specific trigger (predictable or unpredictable) despite relatively stable and adequately controlled background pain.
            </li>
            <li>
              <strong>End-of-Dose Failure:</strong> Occurs predictably at a similar time each day shortly before the next regular dose, caused by an inadequate ATC dose. <strong>Increasing the regular ATC dose</strong> resolves this problem.
            </li>
            <li>
              <strong>Clinical Characteristics:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li>Rapid onset (reaching peak severity within <strong>1 to 3 minutes</strong>)</li>
                <li>Short duration (most subsiding within <strong>30 minutes</strong>)</li>
                <li>Severe intensity</li>
              </ul>
            </li>
            <li>
              <strong>Types:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><strong>Spontaneous:</strong> Sudden and unexpected</li>
                <li><strong>Incident pain:</strong> Predictable, precipitated by activity or movement</li>
              </ul>
            </li>
            <li>
              <strong>Rescue Dosing:</strong> Standard breakthrough dose ratio is <strong>1:6 of the total 24-hour ATC dose</strong> (equivalent to the 4-hourly opioid dose). In <strong>renal impairment</strong>, doses as low as <strong>1/12 of the 24-hour dose</strong> can be used. Rescue doses may be given as often as required (up to hourly).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Opioid Switching &amp; Dose Conversion
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Definition:</strong> Changing from one opioid to another to improve the balance between analgesic efficacy and adverse effects.
            </li>
            <li>
              <strong>Indications:</strong> Inadequate pain relief despite appropriate dose titration, intolerable side effects, renal impairment, or practical considerations (patient preference, inability to swallow).
            </li>
            <li>
              <strong>Options Available for Switching in Malaysia:</strong> Oxycodone, fentanyl, and methadone.
            </li>
            <li>
              <strong>Transdermal Fentanyl Patch Lag Time:</strong> Because serum fentanyl rises slowly after patch application, discontinue regular 4-hourly oral opioids <strong>12 hours after applying the patch</strong>.
            </li>
            <li>
              <strong>Step-by-Step Conversion Protocol:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>Sum the current opioid intake to obtain total mg per 24 hours (for fentanyl, note the total hourly rate in mcg).</li>
                <li>Apply the appropriate conversion factor (divide or multiply) to obtain the 24-hour equianalgesic dose of the alternative opioid.</li>
                <li>Reduce for incomplete cross-tolerance when switching and divide according to the target dosing frequency.</li>
              </ol>
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <p className="font-serif font-semibold text-[#D59F0F]">
              Worked Example: Converting Oral Morphine to Oral Oxycodone
            </p>
            <ol className="list-decimal pl-5 space-y-1.5">
              <li>
                Current oral morphine total: <MathTex tex="20\text{ mg 4-hourly} = 120\text{ mg/day}" />
              </li>
              <li>
                Apply conversion factor (divide by <MathTex tex="1.5" />):{' '}
                <MathTex tex="120 \div 1.5 = 80\text{ mg/day}" /> equivalent oxycodone
              </li>
              <li>
                Reduce equivalent dose by <MathTex tex="25\%" /> (due to incomplete cross-tolerance):{' '}
                <MathTex tex="80 \times 0.75 = 60\text{ mg/day}" />
              </li>
              <li>
                <strong>Final prescription:</strong> <strong>SR oxycodone 30 mg twice daily</strong>
              </li>
            </ol>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: ADVERSE EFFECTS, ORGAN IMPAIRMENT, TOLERANCE & ADJUVANTS */}
      <section id="cp-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Adverse Effects, Organ Impairment &amp; Adjuvant Therapies
        </h4>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Opioid Side Effects &amp; Management
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[26%]">
                    Adverse Effect
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[74%]">
                    Clinical Course &amp; Management
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold align-top">Constipation</td>
                  <td className="p-3.5 align-top">
                    Does not resolve with tolerance; prescribe routine <strong>prophylaxis for constipation</strong> whenever starting opioids.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Nausea &amp; Vomiting</td>
                  <td className="p-3.5 align-top">
                    Commonly occurs <strong>5&ndash;10 days</strong> after initiating treatment; treat with <strong>metoclopramide, haloperidol, or prochlorperazine</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Sedation</td>
                  <td className="p-3.5 align-top">
                    Most frequent at initiation and tends to resolve within <strong>1 week</strong>; manage with proper opioid titration using the lowest effective dose.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Confusion &amp; Delirium</td>
                  <td className="p-3.5 align-top">
                    Typically transient and resolves within <strong>1&ndash;2 weeks</strong>.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Respiratory Depression</td>
                  <td className="p-3.5 align-top">
                    Administer very low doses of <strong>naloxone (<MathTex tex="0.04\text{ mg} / 40\ \mu\text{g}" />)</strong> titrated every 1&ndash;3 minutes against respiratory rate. Avoid large naloxone boluses, which reverse analgesia and precipitate acute opioid withdrawal.
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Pruritus</td>
                  <td className="p-3.5 align-top">Antihistamines.</td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Myoclonus</td>
                  <td className="p-3.5 align-top">
                    Dose reduction, opioid switching, or pharmacological relief with <strong>clonazepam, sodium valproate, or baclofen</strong>.
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Renal &amp; Liver Impairment
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Morphine:</strong> Active metabolite <strong>M6G</strong> accumulates in renal impairment; use lower doses at longer intervals and <strong>avoid SR preparations</strong>.
              </li>
              <li>
                <strong>Oxycodone:</strong> Half-life is prolonged and metabolite excretion impaired in renal failure; <strong>avoid SR preparations</strong>.
              </li>
              <li>
                <strong>Fentanyl:</strong> Relatively safe in renal failure (no active renal metabolites).
              </li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Tolerance
            </h5>
            <p>
              True pharmacological tolerance is <strong>rarely observed</strong> in the management of chronic cancer pain (escalating dose requirements usually reflect progressive disease rather than tolerance).
            </p>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Adjuvant Drugs &amp; Disease-Modifying Modalities
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Adjuvant Drugs:</strong> Drugs whose primary indication is other than pain, but which exert analgesic properties in specific painful conditions.
            </li>
            <li>
              <strong>Bisphosphonates:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Commonly used in hypercalcaemia of malignancy and bone metastasis (with or without hypercalcaemia); best analgesic response seen within <strong>12 weeks</strong>.
                </li>
                <li>
                  Consider where analgesics and/or radiotherapy are inadequate for painful bone metastases.
                </li>
                <li>
                  Weigh delayed analgesic benefit (up to 12 weeks) against serious adverse effects including <strong>osteonecrosis of the jaw</strong> and <strong>renal impairment</strong>; monitor renal function and serum calcium routinely.
                </li>
              </ul>
            </li>
            <li>
              <strong>Radiotherapy:</strong> Indicated for painful bone metastasis, thoracic pain from lung cancer, abdominal and pelvic pain from gynaecological, gastrointestinal, and urological cancers, and pain due to locally advanced head and neck cancers.
            </li>
            <li>
              <strong>Other Anti-Neoplastic Analgesic Modalities:</strong> Systemic chemotherapy, hormonal therapy, and radionuclide therapy.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: NON-PHARMACOLOGICAL & INTERVENTIONAL TECHNIQUES */}
      <section id="cp-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Non-Pharmacological &amp; Interventional Management
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Psychosocial Interventions
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Patient and family education</li>
              <li>Cognitive behavioural interventions</li>
              <li>Psychoeducational interventions</li>
              <li>Specific pharmacological treatment of anxiety and depression</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2.5">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Physical &amp; Complementary Therapy
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Exercise:</strong> Maintains muscle strength and endurance while reducing joint stiffness
              </li>
              <li>Massage and aromatherapy</li>
              <li>Acupuncture</li>
            </ul>
          </div>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Interventional Techniques
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Neurolytic Sympathetic Plexus Blocks:</strong>
              <ul className="list-disc pl-5 mt-1 space-y-1">
                <li><strong>Coeliac plexus block:</strong> Pancreatic cancer pain</li>
                <li><strong>Superior hypogastric plexus block:</strong> Pelvic visceral cancer pain and pancreatic pain</li>
                <li><strong>Ganglion impar block:</strong> Perineal cancer pain</li>
              </ul>
            </li>
            <li>
              <strong>Intrathecal Neurolytic Saddle Block</strong>
            </li>
            <li>
              <strong>Neuraxial Opioid Therapy (Epidural &amp; Intrathecal Opioids &plusmn; Local Anaesthetics):</strong> Administered via an intrathecal or epidural catheter using a syringe pump or implantable subcutaneous system; may be combined with local anaesthetic and adjuncts such as clonidine for difficult or diffuse pain in advanced cancer.
            </li>
            <li>
              <strong>Vertebroplasty:</strong> Injection of bone cement directly into cancellous bone of the vertebral body to relieve pain from vertebral collapse caused by osteoporosis or malignant infiltration (vertebral secondaries).
            </li>
            <li>
              <strong>Surgical Interventions:</strong> Internal fixation of pathological fractures, ablative surgery, and palliative procedures (e.g., colostomy, bypass).
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7: EDUCATION (BARRIERS & STRATEGIES) */}
      <section id="cp-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Education: Barriers &amp; Strategies
        </h4>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div className="rounded-xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 p-5 space-y-3">
            <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
              Barriers to Effective Pain Relief
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Fear of addiction to opioids</li>
              <li>Fear of drug tolerance</li>
              <li>Fear of adverse effects from analgesics, including respiratory depression</li>
              <li>Fatalism about the possibility of achieving pain control</li>
              <li>Belief that &ldquo;good&rdquo; patients do not complain about pain</li>
              <li>Fear of distracting the physician from treating the cancer</li>
              <li>Belief that pain inevitably signifies disease progression</li>
              <li>Fear of injections</li>
              <li>Difficulty communicating pain issues</li>
              <li>Inadequate assessment of pain</li>
              <li>Lack of knowledge among healthcare professionals on opioid use</li>
            </ul>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-3">
            <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
              Educational Strategies
            </h5>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>Understanding cancer pain and its mechanisms</li>
              <li>Understanding disease processes and their relation to pain</li>
              <li>Learning how to describe and document pain assessment appropriately</li>
              <li>Understanding overall pain management goals</li>
              <li>Awareness of available analgesics and formulations</li>
              <li>Dispelling fears and misconceptions regarding opioid analgesia</li>
              <li>Accessing help and support (knowing when, where, and whom to contact)</li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
