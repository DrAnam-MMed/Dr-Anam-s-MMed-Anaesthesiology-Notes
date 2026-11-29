import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import paracetamolMetabolismImg from '../assets/images/paracetamol_metabolism_diagram_1795949383794.jpg';

interface MathTexProps {
  tex: string;
}

function MathTex({ tex }: MathTexProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: false,
    });
  }, [tex]);

  return <span ref={ref} className="inline-block" />;
}

export function NonOpioidOtherAgentsSection() {
  return (
    <>
      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2: PARACETAMOL */}
      <section id="noa-sec-paracetamol" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Paracetamol (Acetaminophen)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Introduction
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Aniline / <strong>para-aminophenol derivative</strong>. Distinct from traditional NSAIDs because it possesses{' '}
              <strong>negligible peripheral anti-inflammatory action</strong> and does not inhibit peripheral cyclooxygenase in vitro. Its multimodal central actions involve:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Inhibition of central cyclooxygenase</strong> (historically termed central <strong>COX-3</strong>, a splice variant of COX-1).
                </li>
                <li>
                  <strong>Spinal serotonergic and endocannabinoid modulation:</strong> Active metabolites stimulate cannabinoid <MathTex tex="\text{CB}_1" /> receptors in the rostral ventromedial medulla and modulate TRPA1 / TRPV1 spinal nociceptive terminals.
                </li>
                <li>
                  <strong>Peripheral chemoreceptor desensitization:</strong> Direct inhibition of bradykinin-sensitive primary afferent nociceptors.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> 500 mg oral tablets/capsules; oral syrups (120 mg/5 mL, 250 mg/5 mL); rectal suppositories (60, 125, 250, 500 mg, 1 g); and clear, colourless aqueous solution for IV infusion containing{' '}
              <strong>1 g in 100 mL (10 mg/mL)</strong>.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Adults and Adolescents (&gt;50 kg):</em> <strong>0.5 to 1.0 g orally, rectally, or IV every 4 to 6 hours</strong>. Strict maximum ceiling dose:{' '}
                  <strong>4.0 g/24 hours</strong>.
                </li>
                <li>
                  <em>Pediatrics:</em> <strong>10 to 15 mg/kg every 4 to 6 hours</strong>. Oral loading of 15 to 30 mg/kg may be given, up to a strict maximum daily dose of{' '}
                  <strong>60 to 90 mg/kg/day</strong>.
                </li>
                <li>
                  <em>Neonates:</em> <strong>30 to 60 mg/kg/day in divided doses</strong> adjusted for post-conceptual age.
                </li>
                <li>
                  <em>Renal Impairment:</em> Dosing interval must be extended (to 6–8 hours) if severe renal impairment is present.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pharmacokinetics
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Rapidly absorbed from the upper small intestine; <strong>absorption is rate-limited by gastric emptying</strong>. Oral bioavailability is{' '}
              <strong>63% to 89% (up to 98%)</strong> due to first-pass metabolism. Rectal absorption is erratic and slower, with bioavailability of{' '}
              <strong>24% to 98%</strong> relative to oral. Intravenous administration has an onset within 5 minutes, peaking in cerebrospinal fluid within 40 minutes.
            </li>
            <li>
              <strong>Distribution:</strong> Plasma protein binding is low at therapeutic concentrations (<strong>10% to 25%</strong>, bound to albumin), rising to{' '}
              <strong>8% to 43% in toxic overdose</strong>. Steady-state volume of distribution (<MathTex tex="V_d" />) is{' '}
              <strong>0.7 to 1.0 L/kg in adults</strong> (0.7 to 1.2 L/kg in children), distributing evenly across total body water. Freely crosses the blood-brain barrier and placenta.
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively biotransformed hepatically via three competing pathways:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Phase II Glucuronidation (60% to 80%):</strong> Conjugated via UGT enzymes to non-toxic paracetamol glucuronide.
                </li>
                <li>
                  <strong>Phase II Sulfation (20% to 30%):</strong> Conjugated via sulfotransferases to non-toxic paracetamol sulfate (predominates in neonates and young infants).
                </li>
                <li>
                  <strong>Phase I Cytochrome P450 Oxidation (~5% to 10%):</strong> Mediated by <strong>CYP2E1</strong> (with minor contributions from CYP1A2 and CYP3A4) to the electrophilic intermediate{' '}
                  <strong>
                    <MathTex tex="N" />-acetyl-<MathTex tex="p" />-benzoquinone imine (NAPQI)
                  </strong>
                  .
                </li>
                <li>
                  <em>Physiological Inactivation:</em> Under normal conditions, NAPQI is detoxified by{' '}
                  <strong>conjugation with intracellular reduced glutathione (GSH)</strong> to form non-toxic cysteine and mercapturic acid conjugates.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Total body clearance is <strong>0.27 L/hr/kg (~5 mL/min/kg)</strong>. Conjugates and{' '}
              <strong>1% to 5% unchanged drug</strong> are eliminated by active renal tubular secretion. Elimination half-life (<MathTex tex="t_{1/2}" />) is{' '}
              <strong>2 to 3 hours in adults</strong>, 1.5 to 4.2 hours in children, and <strong>4 to 11 hours in neonates</strong>. Paracetamol is dialyzable and cleared by hemodialysis.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Pharmacodynamics
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Somatic and visceral analgesia with antipyresis. Produces an{' '}
              <strong>opioid-sparing effect of 20% to 30%</strong> without sedation, respiratory depression, or gastric mucosal ulceration.
            </li>
            <li>
              <strong>Side Effects:</strong> Infrequent gastrointestinal upset, skin rashes, and idiosyncratic thrombocytopenia or neutropenia. Approximately{' '}
              <strong>5% of aspirin-sensitive asthmatic patients display cross-sensitivity bronchospasm</strong>. Rapid IV infusion can cause transient hypotension and bradycardia.
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Warfarin:</em> Prolonged high-dose intake (&gt;2 g/day) <strong>increases the INR</strong> by inhibiting functional vitamin K-dependent clotting factor synthesis.
                </li>
                <li>
                  <em>Enzyme Inducers:</em> Chronic ethanol, rifampicin, carbamazepine, and phenytoin induce CYP2E1, accelerating NAPQI generation.
                </li>
                <li>
                  <em>Gastric Motility Modifiers:</em> Metoclopramide hastens gastric emptying, speeding absorption and elevating peak levels; opioids and antimuscarinics delay absorption.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-5 sm:p-6 space-y-4">
          <h5 className="font-serif text-xl font-bold text-[#D59F0F]">
            Paracetamol Toxicity
          </h5>
          <ul className="list-disc pl-5 space-y-3">
            <li>
              <strong>Presentation:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Toxic Doses:</em> Single ingestion <strong>&gt;150 mg/kg in children or &gt;10 to 15 g in adults</strong>; repeated supratherapeutic ingestion of &gt;150 mg/kg/day over 2 days or &gt;100 mg/kg/day over 3 days.
                </li>
                <li>
                  <em>Phase 1 (0.5 to 24 hours):</em> <strong>Asymptomatic or mild anorexia, nausea, vomiting, diaphoresis, pallor, and malaise</strong>. Normal conscious level.
                </li>
                <li>
                  <em>Phase 2 (18 to 72 hours):</em> Latent clinical phase. Nausea subsides; <strong>right upper quadrant abdominal pain and hepatic tenderness</strong> develop. Oliguria, tachycardia, and hypotension may appear. Biochemical AST/ALT elevations begin.
                </li>
                <li>
                  <em>Phase 3 (72 to 96 hours - Hepatic Phase):</em> <strong>Centrilobular hepatic necrosis</strong> manifests clinically with{' '}
                  <strong>jaundice, coagulopathy (marked INR prolongation), hypoglycemia, hepatic encephalopathy, acute renal failure (ATN), and metabolic acidosis</strong>. Death occurs from multiorgan failure.
                </li>
                <li>
                  <em>Phase 4 (4 days to 3 weeks - Recovery Phase):</em> In survivors, complete histological and clinical recovery ensues without residual chronic cirrhosis.
                </li>
              </ul>
            </li>
            <li>
              <strong>Mechanism of Toxicity:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>Supratherapeutic doses saturate Phase II glucuronidation and sulfation.</li>
                <li>
                  Excessive drug is diverted to <strong>CYP2E1</strong>, producing mass quantities of <strong>NAPQI</strong>.
                </li>
                <li>
                  Once <strong>hepatic glutathione stores are depleted by &gt;70%</strong>, NAPQI binds covalently to nucleophilic sulfhydryl groups on hepatocyte membrane proteins, disrupting mitochondrial respiration and initiating{' '}
                  <strong>centrilobular hepatic necrosis</strong>.
                </li>
              </ul>
              <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                <img
                  src={paracetamolMetabolismImg}
                  alt="Metabolism of paracetamol in normal therapeutic state versus overdose or starvation showing Phase II conjugation saturation, glutathione depletion, and NAPQI-mediated hepatotoxicity"
                  referrerPolicy="no-referrer"
                  className="w-full max-w-md h-auto object-contain rounded-lg"
                />
                <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
                  <strong>A:</strong> In a healthy individual, ~95% of paracetamol is conjugated with glucuronide and sulfate and excreted in the urine, while the remainder (NAPQI) is detoxified by glutathione.{' '}
                  <strong>B:</strong> In overdose or starvation, impaired conjugation and glutathione depletion result in accumulation of hepatotoxic N-acetyl-p-benzoquinone imine (NAPQI).
                </figcaption>
              </figure>
            </li>
            <li>
              <strong>Diagnosis:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Plasma Paracetamol Concentration:</em> Measured accurately from <strong>4 hours post-ingestion up to 24 hours</strong>; plotted on the{' '}
                  <strong>Rumack-Matthew Nomogram</strong>. Samples taken earlier than 4 hours are uninterpretable due to ongoing absorption.
                </li>
                <li>
                  <em>The &ldquo;Treatment Line&rdquo;:</em> Plotted <strong>25% below the probable toxicity line</strong> (starting at 150 mg/L or 1000 <MathTex tex="\mu\text{mol/L}" /> at 4 hours) to incorporate a safety buffer for estimation errors and high-risk patients.
                  <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
                    <img
                      src={`${import.meta.env.BASE_URL}assets/aistudio/image_3fea0540.png`}
                      alt="Paracetamol Treatment Nomogram (adapted from Rumack and Matthew) showing blood paracetamol concentration in µmol/L and mg/L versus time from 4 to 24 hours post-ingestion"
                      referrerPolicy="no-referrer"
                      className="w-full max-w-xl h-auto object-contain rounded-lg"
                    />
                    <figcaption className="mt-3 text-xs text-[#5C5852] text-center leading-relaxed">
                      Paracetamol Treatment Nomogram (adapted from Rumack &amp; Matthew): single treatment line lowered by 25%, starting at 1000 <MathTex tex="\mu\text{mol/L}" /> (150 mg/L) at 4 hours post-ingestion.
                    </figcaption>
                  </figure>
                </li>
                <li>
                  <em>Laboratory Workup:</em> Serial LFTs (ALT/AST &gt;1000 IU/L defines hepatotoxicity), PT/INR, serum creatinine, urea, electrolytes, blood glucose, venous/arterial blood gas, and serum lactate.
                </li>
              </ul>
            </li>
            <li>
              <strong>Treatment:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Gastrointestinal Decontamination:</em> <strong>Activated charcoal 50 g (1 g/kg in children)</strong> if presenting within{' '}
                  <strong>1 hour of ingestion</strong> and airway reflexes are intact.
                </li>
                <li>
                  <em>
                    Antidote Therapy (<MathTex tex="N" />-Acetylcysteine - NAC):
                  </em>{' '}
                  Hydrolyzed in vivo to <strong>cysteine, an essential precursor for intracellular glutathione synthesis</strong>, and acts as a direct free-radical scavenger.
                </li>
                <li>
                  <em>Efficacy Window:</em> <strong>Nearly 100% hepatoprotective if completed within 8 to 10 hours</strong> of ingestion. May still confer survival benefit up to 24 to 36 hours.
                </li>
                <li>
                  <em>Alternative Antidote:</em> <strong>Oral DL-methionine</strong> enhances glutathione synthesis; useful in rural settings if IV access is unavailable, but ineffective if vomiting occurs.
                </li>
                <li>
                  <em>Specialist Liver Centre Referral Criteria:</em> Encephalopathy; INR &gt;3.0 on day 2 or &gt;4.5 on day 3; serum creatinine &gt;200 <MathTex tex="\mu\text{mol/L}" /> or oliguria; arterial pH &lt;7.3; hypoglycemia.
                </li>
                <li>
                  <em>King&apos;s College Criteria for Emergency Liver Transplantation:</em>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Arterial pH &lt;7.3</strong> (or &lt;7.25 if NAC given) after resuscitation, <strong>OR</strong>
                    </li>
                    <li>
                      All three concurrent factors: <strong>Prothrombin time &gt;100 seconds (INR &gt;6.5)</strong>, <strong>serum creatinine &gt;300 <MathTex tex="\mu\text{mol/L}" /></strong>, and{' '}
                      <strong>Grade III or IV hepatic encephalopathy</strong>.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3: GABAPENTINOIDS */}
      <section id="noa-sec-gabapentinoids" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Gabapentinoids (Gabapentin and Pregabalin)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Synthetic <strong>alkylated structural analogues of gamma-aminobutyric acid (GABA)</strong>.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>The Receptor Reality:</em> Despite their GABA-derived structure, <strong>they do NOT bind to <MathTex tex="\text{GABA}_A" /> or <MathTex tex="\text{GABA}_B" /> receptors</strong>, do not inhibit GABA reuptake, and have no direct GABA-mimetic activity.
                </li>
                <li>
                  <em>Mechanism:</em> They selectively bind the <strong><MathTex tex="\alpha_2\delta-1" /> auxiliary glycoprotein subunit of voltage-gated calcium channels (VGCCs)</strong> on presynaptic excitatory terminals, reducing calcium influx and blocking vesicle exocytosis of{' '}
                  <strong>glutamate, substance P, and CGRP</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commercial Preparation:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Gabapentin:</em> Hard capsules (100, 300, 400 mg) and film-coated tablets (600, 800 mg).
                </li>
                <li>
                  <em>Pregabalin:</em> Oral capsules (25, 50, 75, 100, 150, 200, 300 mg).
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Gabapentin:</em> Neuropathic pain (diabetic neuropathy, post-herpetic neuralgia) and perioperative opioid sparing. Titrated from{' '}
                  <strong>300 mg once on Day 1</strong>, 300 mg BD on Day 2, up to <strong>1800 to 2400 mg/day in three divided doses</strong> (maximum 3600 mg/day). Preoperative dose: 600 to 1200 mg.
                </li>
                <li>
                  <em>Pregabalin:</em> Neuropathic pain and fibromyalgia. Starting dose <strong>75 mg BD (150 mg/day)</strong>, titrated up to{' '}
                  <strong>150 to 300 mg BD (maximum 600 mg/day)</strong>. Preoperative dose: 75 to 150 mg.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Gabapentin:</em> Absorbed via the <strong>low-capacity, saturable L-type amino acid transporter-1 (LAT-1)</strong> in the small bowel. Demonstrates{' '}
                  <strong>saturable, capacity-limited kinetics</strong>: bioavailability drops from <strong>60% at 900 mg/day down to &lt;35% at 2400 mg/day</strong>.
                </li>
                <li>
                  <em>Pregabalin:</em> Linear, dose-independent absorption with <strong>&gt;90% oral bioavailability</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Distribution:</strong> <strong>Zero plasma protein binding (0%)</strong> for both drugs. Volume of distribution: gabapentin ~0.8 L/kg; pregabalin ~0.56 L/kg. Both cross the blood-brain barrier.
            </li>
            <li>
              <strong>Metabolism:</strong> <strong>Neither drug undergoes hepatic cytochrome P450 metabolism</strong>. Gabapentin undergoes 0% metabolism; pregabalin undergoes &lt;1% methylation.
            </li>
            <li>
              <strong>Elimination:</strong> <strong>100% eliminated unchanged in the urine via glomerular filtration</strong>. Elimination half-life is{' '}
              <strong>5 to 7 hours</strong>. Clearance is directly proportional to creatinine clearance; dose reduction is mandatory in renal failure. Both are cleared by hemodialysis.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Attenuation of spinal central sensitization, allodynia, and hyperalgesia;{' '}
              <strong>20% to 40% reduction in perioperative opioid requirements</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong> <strong>Dizziness, somnolence, sedation, ataxia, peripheral edema, weight gain, diplopia, and tremor</strong>. Abrupt cessation triggers withdrawal anxiety, autonomic instability, and seizures.
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Opioids:</em> Co-administration produces additive central nervous system and ventilatory depression.
                </li>
                <li>
                  <em>Antacids:</em> Aluminum and magnesium antacids reduce gabapentin bioavailability by ~20%.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: KETAMINE */}
      <section id="noa-sec-ketamine" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Ketamine (At Subanesthetic Analgesic Doses)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Synthetic <strong>cyclohexanone / phencyclidine derivative</strong> administered as a racemic mixture or the enantiopure{' '}
              <strong>
                <MathTex tex="S\text{-(+)-ketamine}" /> (esketamine)
              </strong>
              .{' '}
              <strong>
                <MathTex tex="S\text{-(+)-ketamine}" /> has 3- to 4-fold higher affinity for the NMDA receptor and is twice as potent as the racemate
              </strong>
              .
            </li>
            <li>
              <strong>Receptor Actions:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>NMDA Receptor Blockade:</strong> <strong>Non-competitive, open-channel pore blockade</strong> of the NMDA receptor calcium channel in the brain and spinal cord, preventing calcium influx and blocking central wind-up.
                </li>
                <li>
                  <strong>Presynaptic Glutamate Reduction:</strong> Inhibits glutamate exocytosis.
                </li>
                <li>
                  <strong>Monoaminergic Reuptake Inhibition:</strong> Blocks neuronal reuptake of noradrenaline, dopamine, and serotonin.
                </li>
                <li>
                  <strong>Secondary Targets:</strong> Weak agonist at <MathTex tex="\mu" />-, <MathTex tex="\kappa" />-, and <MathTex tex="\delta" />-opioid receptors; antagonist at neuronal nicotinic and muscarinic receptors; and local anesthetic-like sodium channel blockade at high doses.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Acidic aqueous solutions (pH 3.5 to 5.5) containing <strong>10, 50, or 100 mg/mL</strong> ketamine hydrochloride preserved with benzethonium chloride. Preservative-free solutions are used for neuraxial delivery.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Subanesthetic IV Bolus:</em> <strong>0.2 to 0.5 mg/kg IV</strong>.
                </li>
                <li>
                  <em>Continuous IV Analgesic Infusion:</em> <strong>0.1 to 0.2 mg/kg/hour (1 to 2 <MathTex tex="\mu\text{g/kg/min}" />)</strong>.
                </li>
                <li>
                  <em>Opioid-Induced Hyperalgesia (OIH) Prevention:</em> Infusions of 0.1 to 0.3 mg/kg/hour blunt remifentanil-induced hyperalgesia and reduce opioid consumption.
                </li>
                <li>
                  <em>Neuraxial Route:</em> Epidural 0.25 to 0.5 mg/kg; intrathecal use is largely discouraged due to neurotoxicity concerns.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Low oral bioavailability (<strong>20% to 25%</strong>) due to hepatic first-pass extraction; IM bioavailability is <strong>93%</strong>.
            </li>
            <li>
              <strong>Distribution:</strong> Highly lipophilic; <strong><MathTex tex="\text{p}K_a" /> of 7.5 leaves 44% unionized at pH 7.4</strong>. Rapidly crosses the blood-brain barrier. Plasma protein binding is{' '}
              <strong>20% to 50%</strong>. <MathTex tex="V_d" /> is large (<strong>3.0 L/kg</strong>). Offset of a bolus occurs via{' '}
              <strong>
                rapid redistribution (<MathTex tex="t_{1/2}\alpha = 10\text{ to }15\text{ minutes}" />)
              </strong>
              .
            </li>
            <li>
              <strong>Metabolism:</strong> Hepatic biotransformation via <strong>CYP3A4 and CYP2B6 <MathTex tex="N" />-demethylation to norketamine</strong>.{' '}
              <strong>Norketamine has 30% of parent analgesic potency</strong> and an extended half-life, contributing to analgesia lasting up to 24 to 48 hours.
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is high (<strong>12 to 17 mL/kg/min</strong>; flow-dependent). Renal excretion of unchanged drug is &lt;4%. Elimination half-life (<MathTex tex="t_{1/2}\beta" />) is{' '}
              <strong>2.0 to 3.0 hours</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Dense somatic analgesia, attenuation of central sensitization/wind-up, reversal of opioid tolerance, and bronchodilation.
            </li>
            <li>
              <strong>Side Effects:</strong>{' '}
              <strong>Emergence delirium, floating sensations, vivid hallucinations, hypersalivation/bronchorrhea, and elevated intraocular and intracranial pressure</strong>. Elevates heart rate and blood pressure via sympathetic stimulation; however, in catecholamine-depleted shock, it can reveal{' '}
              <strong>direct myocardial depression</strong>.
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Benzodiazepines:</em> Midazolam prolongs ketamine&apos;s elimination half-life while suppressing psychotomimetic side effects.
                </li>
                <li>
                  <em>Volatile Agents:</em> Synergistically decreases volatile MAC.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: ALPHA-2 AGONISTS */}
      <section id="noa-sec-alpha2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Alpha-2 Adrenoceptor Agonists: Clonidine and Dexmedetomidine
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Selective <strong><MathTex tex="\alpha_2" />-adrenoceptor agonists</strong>. Clonidine is an <strong>imidazoline derivative</strong>, whereas dexmedetomidine is an{' '}
              <strong>imidazole derivative</strong> (the active dextro-enantiomer of medetomidine).
            </li>
            <li>
              <strong>Selectivity &amp; Receptor Cascade:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Selectivity Ratio:</em> <strong>Clonidine has an <MathTex tex="\alpha_2:\alpha_1" /> ratio of 200:1 to 220:1</strong>;{' '}
                  <strong>dexmedetomidine has an <MathTex tex="\alpha_2:\alpha_1" /> ratio of 1600:1 (8 times more selective than clonidine)</strong>.
                </li>
                <li>
                  <em>Signaling:</em> Both couple to inhibitory <strong><MathTex tex="\text{G}\alpha_i" /> proteins</strong>, inhibiting adenylyl cyclase (<MathTex tex="\downarrow \text{cAMP}" />) and activating postsynaptic{' '}
                  <strong>inwardly rectifying potassium (GIRK) channels</strong>, causing <strong>hyperpolarization in the locus coeruleus (sedation)</strong> and the{' '}
                  <strong>substantia gelatinosa of the dorsal horn (analgesia)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commercial Preparation:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Clonidine:</em> Oral tablets (25, 100, 300 <MathTex tex="\mu\text{g}" />); transdermal patches; and ampoules for injection containing <strong>150 <MathTex tex="\mu\text{g/mL}" /></strong>.
                </li>
                <li>
                  <em>Dexmedetomidine:</em> Preservative-free aqueous solution containing <strong>100 <MathTex tex="\mu\text{g/mL}" /></strong> in 2 mL vials (diluted to 4 <MathTex tex="\mu\text{g/mL}" />).
                </li>
              </ul>
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Clonidine:</em> <strong>1 to 2 <MathTex tex="\mu\text{g/kg}" /> IV/PO 8-hourly</strong>; epidural 75 to 150 <MathTex tex="\mu\text{g}" />; intrathecal 15 to 40 <MathTex tex="\mu\text{g}" />.
                </li>
                <li>
                  <em>Dexmedetomidine:</em> <strong>IV loading dose of 1.0 <MathTex tex="\mu\text{g/kg}" /> over 10 to 20 minutes</strong>, followed by maintenance infusion of{' '}
                  <strong>0.2 to 0.7 <MathTex tex="\mu\text{g/kg/hour}" /></strong> (titrated up to 1.4 <MathTex tex="\mu\text{g/kg/hour}" />). Intrathecal dose: 3 to 5 <MathTex tex="\mu\text{g}" />.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Clonidine oral bioavailability is <strong>100%</strong>. Dexmedetomidine oral bioavailability is poor (&lt;20%), but intranasal/buccal bioavailability is <strong>&gt;75%</strong>.
            </li>
            <li>
              <strong>Distribution:</strong> Clonidine protein binding is <strong>20%</strong>; <MathTex tex="V_d" /> is 2.0 L/kg. Dexmedetomidine is{' '}
              <strong>94% to 95% protein-bound</strong>; <MathTex tex="V_d" /> is <strong>1.33 L/kg (118 L)</strong> with a distribution half-life (<MathTex tex="t_{1/2}\alpha" />) of{' '}
              <strong>6 minutes</strong>. Both cross the placenta.
            </li>
            <li>
              <strong>Metabolism:</strong> Clonidine is ~50% metabolized hepatically. Dexmedetomidine undergoes{' '}
              <strong>extensive hepatic Phase II glucuronidation and CYP2A6 hydroxylation</strong> to inactive metabolites.
            </li>
            <li>
              <strong>Elimination:</strong> Clonidine is <strong>65% excreted unchanged in urine</strong>; <MathTex tex="t_{1/2}\beta = 9\text{ to }18\text{ hours}" /> (accumulates in renal failure). Dexmedetomidine inactive metabolites are excreted renally (95%); systemic clearance is high (<strong>39 L/hour</strong>);{' '}
              <strong>elimination half-life is 2.0 hours</strong> (unaltered by renal failure, reduced in liver disease).
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> <strong>Rousable, cooperative sedation resembling natural N3 non-REM sleep</strong> without respiratory depression; spinal and supraspinal analgesia;{' '}
              <strong>reduction of volatile MAC by up to 50% to 90%</strong>; and blunting of perioperative sympathetic surges.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Cardiovascular:</em> <strong>Biphasic hemodynamic response</strong>: rapid loading causes peripheral vasoconstriction via vascular{' '}
                  <strong><MathTex tex="\alpha_{2B}" /> receptors</strong> (transient hypertension and reflex bradycardia), followed by{' '}
                  <strong>sustained hypotension and bradycardia</strong> via central sympatholysis. Asystole has been reported with rapid boluses.
                </li>
                <li>
                  <em>Dry mouth (xerostomia)</em> and rebound hypertension upon abrupt cessation.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>AV Nodal Blockers:</em> Severe additive bradycardia and sinus arrest when co-administered with beta-blockers or digoxin.
                </li>
                <li>
                  <em>Antidote:</em> Rapidly reversed by the selective <MathTex tex="\alpha_2" />-antagonist <strong>atipamezole</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: CORTICOSTEROIDS */}
      <section id="noa-sec-dexamethasone" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Corticosteroids (Dexamethasone)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Synthetic <strong>fluorinated glucocorticosteroid</strong>. Possesses{' '}
              <strong>pure glucocorticoid activity with zero mineralocorticoid effect</strong> (does not promote sodium or water retention). Anti-inflammatory potency is{' '}
              <strong>25 to 30 times that of hydrocortisone</strong> and 7 times that of prednisolone.
            </li>
            <li>
              <strong>Mechanism of Analgesic Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  Passes through cell membranes and binds intracellular <strong>cytoplasmic glucocorticoid receptors</strong>.
                </li>
                <li>
                  Translocates to the nucleus to regulate gene transcription: upregulates <strong>annexin A1 (lipocortin-1)</strong>, which{' '}
                  <strong>inhibits phospholipase <MathTex tex="\text{A}_2" /></strong>, blocking the release of arachidonic acid and stopping synthesis of all prostaglandins and leukotrienes.
                </li>
                <li>
                  Suppresses pro-inflammatory cytokines (IL-1, IL-6, TNF-<MathTex tex="\alpha" />) and stabilizes lysosomal membranes.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Oral tablets (0.5, 2 mg); oral elixir; and vials for injection containing{' '}
              <strong>dexamethasone sodium phosphate 3.8 to 4.0 mg/mL</strong> (free base equivalent).
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Perioperative Analgesia and PONV Prophylaxis:</em> <strong>4 to 8 mg IV bolus</strong> administered at the induction of anesthesia.
                </li>
                <li>
                  <em>Airway Edema / Extubation Stridor:</em> <strong>8 to 12 mg IV</strong>.
                </li>
                <li>
                  <em>Perineural Regional Block Adjunct:</em> <strong>2 to 4 mg</strong> co-administered with local anesthetics; prolongs peripheral nerve block duration by up to 6 to 8 hours.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Dexamethasone sodium phosphate is rapidly cleaved in vivo by tissue esterases to free dexamethasone within 5 minutes. Oral bioavailability is{' '}
              <strong>80% to 90%</strong>.
            </li>
            <li>
              <strong>Distribution:</strong> Plasma protein binding is <strong>up to 77%</strong> (primarily to albumin; minimal binding to transcortin). Steady-state <MathTex tex="V_d" /> is{' '}
              <strong>0.7 to 1.0 L/kg</strong>. High uptake occurs in liver, kidneys, and adrenal tissue.
            </li>
            <li>
              <strong>Metabolism:</strong> Biotransformed slowly in the liver via <strong>CYP3A4 hydroxylation</strong> to 6-hydroxy-dexamethasone.
            </li>
            <li>
              <strong>Elimination:</strong> Inactive metabolites and unconjugated steroid are excreted in the urine.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>The Kinetic Paradox:</em> <strong>Plasma elimination half-life is short (3.5 to 4.5 hours)</strong>, but because it acts through nuclear gene transcription and protein synthesis, its{' '}
                  <strong>biological duration of effect is 36 to 54 hours</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Opioid-sparing analgesia, reduction of post-surgical tissue edema, prevention of PONV, and suppression of systemic inflammatory markers.
            </li>
            <li>
              <strong>Side Effects:</strong> Single perioperative doses are well tolerated. <strong>Transient mild hyperglycemia</strong> occurs 6 to 12 hours post-administration (requires monitoring in brittle diabetics). Rapid IV push can provoke{' '}
              <strong>transient perineal / genital burning or pruritus</strong>. Chronic administration causes Cushingoid features, immunosuppression, osteoporosis, peptic ulceration, and adrenal axis suppression.
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>NSAIDs:</em> Concomitant chronic therapy increases the incidence of peptic ulcer disease.
                </li>
                <li>
                  <em>CYP3A4 Inducers:</em> Phenytoin, carbamazepine, and rifampicin accelerate dexamethasone clearance.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7: MAGNESIUM SULFATE */}
      <section id="noa-sec-magnesium" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Magnesium Sulfate
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Essential divalent intracellular cation formulated as <strong>magnesium sulfate heptahydrate</strong> (<MathTex tex="\text{MgSO}_4 \cdot 7\text{H}_2\text{O}" />; MW 246 Da). Acts as a{' '}
              <strong>physiological calcium antagonist</strong> and non-opioid analgesic adjuvant.
            </li>
            <li>
              <strong>Mechanism of Analgesic Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>NMDA Receptor Antagonism:</strong> Voltage-dependent open-channel blocker of the NMDA receptor pore; binds the internal magnesium binding site, preventing calcium influx and central wind-up.
                </li>
                <li>
                  <strong>Presynaptic Voltage-Gated Calcium Channel Inhibition:</strong> Blocks P/Q- and N-type calcium channels, suppressing acetylcholine release at the motor endplate and decreasing substance P exocytosis in the dorsal horn.
                </li>
                <li>
                  <strong>Inhibition of Sympathetic Outflow:</strong> Blunts preganglionic catecholamine release.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Ampoules of <strong>10% (0.4 mmol/mL), 20% (0.8 mmol/mL), and 50% (2 mmol/mL or 246 mg/mL)</strong> <MathTex tex="\text{MgSO}_4" />.{' '}
              <em>
                Conversion: <MathTex tex="1\text{ g MgSO}_4 \approx 4\text{ mmol} \approx 8\text{ mEq} \approx 98\text{ mg elemental Mg}" />
              </em>
              .
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Perioperative Analgesic Infusion:</em> <strong>IV bolus of 30 to 50 mg/kg (10 to 20 mmol) over 15 minutes</strong>, followed by an infusion of{' '}
                  <strong>10 to 15 mg/kg/hour (2 to 4 mmol/hour)</strong>.
                </li>
                <li>
                  <em>Pre-eclampsia / Eclampsia:</em> Loading dose of <strong>4 g IV over 10 to 20 minutes</strong>, followed by a maintenance infusion of{' '}
                  <strong>1 g/hour for 24 hours</strong>.
                </li>
                <li>
                  <em>Torsades de Pointes:</em> 2 g IV over 10 minutes.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Distribution:</strong> Intravascular and extracellular distribution. Plasma protein binding is <strong>30%</strong> (bound to albumin). Baseline normal serum concentration is{' '}
              <strong>0.75 to 1.05 mmol/L</strong>. Crosses the placenta freely.
            </li>
            <li>
              <strong>Elimination:</strong> <strong>&gt;90% excreted unchanged in urine</strong> via glomerular filtration and proximal tubular reabsorption. Clearance depends on GFR.{' '}
              <strong>Accumulates rapidly in renal impairment</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Reduces perioperative opioid consumption, blunts sympathetic responses to intubation, and provides tocolytic and anticonvulsant actions.
            </li>
            <li>
              <strong>Side Effects and Progressive Hypermagnesemia:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Normal Level:</em> <strong>0.75 to 1.05 mmol/L</strong>.
                </li>
                <li>
                  <em>Therapeutic Range (Pre-eclampsia/Analgesia):</em> <strong>2.0 to 4.0 mmol/L</strong>.
                </li>
                <li>
                  <em>&gt;4.0 mmol/L:</em> Nausea, flushing, slurred speech, and <strong>loss of deep tendon reflexes (patellar hyporeflexia)</strong>.
                </li>
                <li>
                  <em>&gt;6.0 mmol/L:</em> <strong>Severe skeletal muscle weakness, hypoventilation, respiratory arrest, and marked bradycardia</strong>.
                </li>
                <li>
                  <em>&gt;10.0 mmol/L:</em> <strong>Complete AV dissociation and asystolic cardiac arrest</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Non-Depolarizing Muscle Relaxants (NDMRs):</em> Markedly potentiates neuromuscular blockade;{' '}
                  <strong>reduce initial NDMR intubating and maintenance doses by 30% to 50%</strong>.
                </li>
                <li>
                  <em>Suxamethonium:</em> Attenuates fasciculations and post-suxamethonium myalgia, preventing hyperkalemic surges.
                </li>
                <li>
                  <em>Antidote:</em> Hypermagnesemia is treated with <strong>IV Calcium Gluconate (10 mL of 10% solution over 5–10 minutes)</strong> or Calcium Chloride, which physiologically antagonizes magnesium at motor endplates and myocardium.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8: SYSTEMIC IV LIDOCAINE */}
      <section id="noa-sec-lidocaine" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Systemic Intravenous Lidocaine (Lignocaine)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> <strong>Amino-ethylamide local anesthetic</strong> and <strong>Class 1b antiarrhythmic</strong>. Administered systemically at low subtoxic plasma levels (1.5 to 3.5 <MathTex tex="\mu\text{g/mL}" />) to serve as a{' '}
              <strong>multimodal analgesic, antihyperalgesic, and anti-inflammatory agent</strong>.
            </li>
            <li>
              <strong>Analgesic Mechanisms:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Use-Dependent Sodium Channel Blockade:</strong> Reversibly binds the internal pore of voltage-gated sodium channels (<MathTex tex="\text{Na}_v1.7, \text{Na}_v1.8" />), blocking ectopic discharges from injured primary nociceptive neurons and dampening wide dynamic range (WDR) neuron hyperexcitability.
                </li>
                <li>
                  <strong>Suppression of Central Sensitization:</strong> Inhibits post-synaptic NMDA receptor signaling.
                </li>
                <li>
                  <strong>Anti-Inflammatory Action:</strong> Decreases circulating pro-inflammatory cytokines (IL-1, IL-6, TNF-<MathTex tex="\alpha" />) and neutrophil priming.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Preservative-free aqueous solutions of <strong>1% (10 mg/mL) or 2% (20 mg/mL)</strong> lidocaine hydrochloride. Formulations with epinephrine or methylparabens are contraindicated for systemic infusion.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Perioperative IV Infusion:</em> <strong>IV bolus of 1.0 to 1.5 mg/kg over 10 to 15 minutes</strong>, followed by continuous infusion of{' '}
                  <strong>1.0 to 2.0 mg/kg/hour (20 to 50 <MathTex tex="\mu\text{g/kg/min}" />)</strong> throughout surgery, continued for 24 to 48 hours postoperatively.
                </li>
                <li>
                  <em>Dosing Rule in Obesity:</em> <strong>Must be dosed to Adjusted Body Weight (ABW = IBW + 0.4[Actual - IBW])</strong> to prevent toxic drug accumulation.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Oral bioavailability is poor (<strong>20% to 35%</strong>) due to extensive first-pass hepatic extraction (<MathTex tex="E_H \approx 0.7" />).
            </li>
            <li>
              <strong>Distribution:</strong> Lipophilic weak base (<MathTex tex="\text{p}K_a = 7.9" />; <strong>25% unionized at pH 7.4</strong>). Rapid initial tissue distribution occurs (<MathTex tex="t_{1/2}\alpha = 8\text{ minutes}" />). Plasma protein binding is{' '}
              <strong>65% to 70%</strong> (bound primarily to <strong><MathTex tex="\alpha_1" />-acid glycoprotein [AAG]</strong> with high affinity, and albumin with low affinity). <MathTex tex="V_d" /> is{' '}
              <strong>1.3 to 1.5 L/kg</strong>.
            </li>
            <li>
              <strong>Metabolism:</strong> Biotransformed hepatically (&gt;90%) by <strong>CYP1A2 and CYP3A4 via oxidative <MathTex tex="N" />-deethylation</strong> to two active metabolites:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Monoethylglycinexylidide (MEGX):</strong> Retains 80% of lidocaine&apos;s antiarrhythmic and convulsant potency; accumulates during prolonged infusions.
                </li>
                <li>
                  <strong>Glycylxylidide (GX):</strong> 10% activity; excreted renally.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is high (<strong>9 to 11 mL/kg/min</strong>; flow-dependent). Elimination half-life is{' '}
              <strong>1.5 to 2.0 hours (90 to 110 minutes)</strong>. Prolonged to <strong>&gt;5 to 10 hours</strong> in hepatic cirrhosis or severe congestive heart failure.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Reduces visceral pain, blunts postoperative opioid consumption, shortens postoperative ileus, and accelerates recovery following major colorectal surgery.
            </li>
            <li>
              <strong>Side Effects and Local Anesthetic Systemic Toxicity (LAST):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Therapeutic Range:</em> <strong>1.5 to 3.5 <MathTex tex="\mu\text{g/mL}" /></strong>.
                </li>
                <li>
                  <em>CNS Toxicity (&gt;5.0 <MathTex tex="\mu\text{g/mL}" />):</em> Light-headedness,{' '}
                  <strong>metallic taste, perioral numbness, tinnitus, dysarthria, and visual disturbances progressing to generalized grand mal seizures and coma</strong>.
                </li>
                <li>
                  <em>Cardiovascular Collapse (&gt;10 <MathTex tex="\mu\text{g/mL}" />):</em> Bradycardia, AV conduction blocks, refractory vasodilation, ventricular dysrhythmias, and asystole.
                </li>
                <li>
                  <em>CC:CNS Ratio:</em> Lidocaine has a <strong>high CC:CNS ratio of 7.1</strong>, meaning neurological warning symptoms reliably precede cardiovascular collapse.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Acidosis and Hypercarbia:</em> <strong>Hypercarbia and acidosis reduce plasma protein binding to AAG</strong>, elevating the unbound active free drug fraction and dilating cerebral vessels to accelerate CNS toxicity.
                </li>
                <li>
                  <em>Hepatic Clearance Inhibitors:</em> Cimetidine and propranolol decrease hepatic blood flow, precipitating systemic accumulation.
                </li>
                <li>
                  <em>LAST Rescue:</em> Severe systemic toxicity is treated with <strong>IV 20% Lipid Emulsion (Intralipid)</strong>: 1.5 mL/kg bolus over 1 minute, followed by an infusion of 15 mL/kg/hour.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 9: NEFOPAM */}
      <section id="noa-sec-nefopam" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Nefopam
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Centrally acting, non-opioid, non-NSAID, non-sedating analgesic. Chemically a <strong>benzoxazocine derivative</strong>, which is a rigid{' '}
              <strong>cyclic analogue of diphenhydramine</strong>. Administered as a <strong>racemic mixture</strong>; the{' '}
              <strong><MathTex tex="(+)" />-enantiomer possesses the primary antinociceptive activity</strong>.
            </li>
            <li>
              <strong>Mechanism of Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Triple Monoamine Reuptake Inhibition:</strong> Centrally inhibits the synaptic reuptake of <strong>serotonin (5-HT), noradrenaline, and dopamine</strong>, potentiating descending inhibitory pathways.
                </li>
                <li>
                  <strong>Inhibition of Voltage-Gated Sodium Channels and NMDA Modulation:</strong> Attenuates dorsal horn hyperexcitability.
                </li>
                <li>
                  <em>Receptor Absences:</em> <strong>Zero affinity for opioid receptors, does not inhibit cyclooxygenase, does not modulate GABA receptors, and causes no respiratory depression</strong>.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> 30 mg oral tablets and glass ampoules for injection containing <strong>20 mg in 1 mL (or 20 mg/2 mL)</strong> nefopam hydrochloride.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Oral:</em> <strong>30 to 60 mg orally three times daily</strong> (starting at 30 mg TDS; maximum <strong>180 mg/day</strong>).
                </li>
                <li>
                  <em>Parenteral:</em> <strong>20 mg slow IV infusion over 15 to 30 minutes</strong> (to avoid acute nausea and sweating) or 20 mg deep IM every 4 to 6 hours (maximum <strong>120 mg/day</strong>).
                </li>
                <li>
                  <em>Equianalgesic Potency:</em> <strong>20 mg nefopam is equianalgesic to 12 mg morphine</strong>; reduces postoperative morphine requirements by <strong>~30%</strong>.
                </li>
                <li>
                  <em>Postoperative Shivering:</em> Highly effective off-label at <strong>20 mg IV</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Rapidly absorbed orally but undergoes substantial first-pass hepatic extraction. Oral bioavailability is <strong>35% to 40%</strong>. Peak plasma concentrations occur within{' '}
              <strong>1.5 to 2 hours</strong>.
            </li>
            <li>
              <strong>Distribution:</strong> Moderately lipophilic; plasma protein binding is <strong>71% to 76%</strong> (to albumin). <MathTex tex="V_d" /> is large (<strong>8.0 to 10.0 L/kg</strong>), reflecting extensive tissue distribution. Crosses the blood-brain barrier.
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively biotransformed in the liver via CYP3A4 and CYP2D6 <MathTex tex="N" />-demethylation to{' '}
              <strong>desmethylnefopam</strong> and nefopam <MathTex tex="N" />-oxide.
            </li>
            <li>
              <strong>Elimination:</strong> Inactive metabolites excreted in urine (75%) and feces (8%). <strong>Only 5% is excreted unchanged in the urine</strong>. Systemic clearance is 8 to 12 mL/min/kg. Elimination half-life is{' '}
              <strong>3 to 5 hours</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Effective somatic and visceral analgesia without ventilatory depression, sedation, or gastric mucosal injury.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Characteristic Side Effect:</em> <strong>Profuse sweating (diaphoresis)</strong> occurs in up to 30% of patients.
                </li>
                <li>
                  <em>Anticholinergic Profile:</em> Dry mouth, tachycardia, blurred vision, and urinary retention.
                </li>
                <li>
                  <em>Gastrointestinal:</em> <strong>Nausea and vomiting</strong>, especially following rapid IV push. Lowers the seizure threshold at high doses.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Monoamine Oxidase Inhibitors (MAOIs):</em> <strong>Contraindicated with MAOIs</strong> due to the danger of fatal hyperpyrexic{' '}
                  <strong>Serotonin Toxicity (Serotonin Syndrome)</strong> and adrenergic crises.
                </li>
                <li>
                  <em>Tricyclic Antidepressants:</em> Exaggerates atropine-like anticholinergic toxicity.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 10: ANTIDEPRESSANTS IN PAIN MANAGEMENT */}
      <section id="noa-sec-antidepressants" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          10. Antidepressants in Pain Management: TCAs, SNRIs, and SSRIs
        </h4>

        {/* Comparison Table */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold w-36">Feature</th>
                <th className="p-3.5 font-semibold">
                  Tricyclic Antidepressants (TCAs)
                  <span className="block text-[11px] font-normal text-[#E5B83B]/80">(e.g., Amitriptyline)</span>
                </th>
                <th className="p-3.5 font-semibold">
                  Serotonin-Noradrenaline Reuptake Inhibitors (SNRIs)
                  <span className="block text-[11px] font-normal text-[#E5B83B]/80">(e.g., Duloxetine)</span>
                </th>
                <th className="p-3.5 font-semibold">
                  Selective Serotonin Reuptake Inhibitors (SSRIs)
                  <span className="block text-[11px] font-normal text-[#E5B83B]/80">(e.g., Fluoxetine, Paroxetine)</span>
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/50 dark:bg-[#171310]/60">
              <tr>
                <td className="p-3.5 font-semibold align-top">Class &amp; Selectivity</td>
                <td className="p-3.5 align-top">
                  Dibenzocycloheptene derivative; non-selective balanced inhibition of NET and SERT; also blocks <MathTex tex="\text{H}_1" />, <MathTex tex="\alpha_1" />, mAChR, and fast sodium channels.
                </td>
                <td className="p-3.5 align-top">
                  Thiophene derivative; balanced dual 5-HT and NA reuptake inhibition (SERT:NET ratio ~10:1); minimal affinity for off-target autonomic receptors.
                </td>
                <td className="p-3.5 align-top">
                  Phenoxyphenylpropylamine or bicyclic; highly selective inhibition of SERT with negligible affinity for NET or autonomic receptors.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Analgesic Efficacy</td>
                <td className="p-3.5 align-top">
                  High efficacy; established first-line for peripheral and central neuropathic pain (NNT ~3.6). Analgesic action is independent of its antidepressant effect.
                </td>
                <td className="p-3.5 align-top">
                  High efficacy; first-line for diabetic neuropathy, fibromyalgia, and central pain (NNT ~6.4). Analgesia is independent of mood action.
                </td>
                <td className="p-3.5 align-top">
                  <strong>Weak to negligible analgesic efficacy</strong>; primarily used for mood modulation, not primary neuropathic pain.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Common Adverse Effects</td>
                <td className="p-3.5 align-top">
                  <strong>
                    Sedation, orthostatic hypotension, weight gain, dry mouth, blurred vision, urinary retention, and QTc/QRS widening (cardiotoxicity).
                  </strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>
                    Nausea, dry mouth, insomnia, dizziness, somnolence, constipation, and mild blood pressure elevations.
                  </strong>{' '}
                  Minimal cardiotoxicity.
                </td>
                <td className="p-3.5 align-top">
                  <strong>
                    Nausea, sexual dysfunction, insomnia, agitation, and mild antiplatelet effect
                  </strong>{' '}
                  (blocks platelet serotonin uptake).
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* 10A */}
        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Tricyclic Antidepressants (Amitriptyline)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Dibenzocycloheptene <strong>tertiary amine tricyclic antidepressant</strong>. First-line agent for neuropathic pain.
            </li>
            <li>
              <strong>Mechanism of Analgesic Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  Inhibits presynaptic reuptake of both <strong>serotonin (SERT)</strong> and <strong>noradrenaline (NET)</strong>, enhancing descending inhibitory pain pathways in the spinal dorsal horn.
                </li>
                <li>
                  Secondary actions include blockade of voltage-gated sodium channels (local anesthetic-like), NMDA receptor antagonism, and central adenosine receptor upregulation.
                </li>
                <li>
                  <em>Note:</em> Analgesic onset is <strong>faster (3 to 7 days)</strong> and occurs at <strong>substantially lower doses (10 to 50 mg/day)</strong> than required for antidepressant effects (75 to 150 mg/day).
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation &amp; Dose:</strong> 10, 25, 50 mg oral tablets. Dosed <strong>10 to 25 mg orally at night</strong>, titrated by 10–25 mg weekly to a maintenance of{' '}
              <strong>25 to 75 mg nocte</strong> (taken at night due to prominent sedation).
            </li>
            <li>
              <strong>Pharmacokinetics:</strong> Oral bioavailability is <strong>30% to 60%</strong> due to extensive first-pass metabolism. Plasma protein binding is{' '}
              <strong>&gt;95%</strong> (to albumin and AAG). Volume of distribution is large (<strong>15 to 25 L/kg</strong>). Extensively metabolized in the liver via{' '}
              <strong>CYP2D6 and CYP2C19</strong> by demethylation to <strong>nortriptyline</strong> (an active secondary amine with predominant NET selectivity) followed by hydroxylation. Elimination half-life is{' '}
              <strong>16 to 36 hours</strong>.
            </li>
            <li>
              <strong>Pharmacodynamics &amp; Toxicity:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Adverse Effects:</em> <strong>Sedation (antihistaminic <MathTex tex="\text{H}_1" /> blockade)</strong>,{' '}
                  <strong>orthostatic hypotension (peripheral <MathTex tex="\alpha_1" />-adrenergic blockade)</strong>, and{' '}
                  <strong>anticholinergic effects (dry mouth, blurred vision, constipation, urinary retention)</strong>.
                </li>
                <li>
                  <em>Lethal Overdose Triad:</em> In overdose, it blocks cardiac <strong>fast sodium channels and delayed rectifier potassium channels (<MathTex tex="I_{Kr}" />)</strong>, causing{' '}
                  <strong>QRS widening (&gt;100 ms predicts seizures; &gt;160 ms predicts ventricular dysrhythmias)</strong>, rightward terminal axis shift, refractory hypotension, and coma.
                </li>
                <li>
                  <em>Overdose Antidote:</em> <strong>Intravenous Sodium Bicarbonate (1 to 2 mmol/kg)</strong>; increases extracellular sodium to overcome channel blockade and alkalinizes plasma to increase protein binding and lower free drug levels.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 10B */}
        <div className="space-y-3 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Serotonin-Noradrenaline Reuptake Inhibitors (Duloxetine and Venlafaxine)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Non-tricyclic, dual <strong>serotonin-noradrenaline reuptake inhibitors (SNRIs)</strong>. First-line alternatives for diabetic peripheral neuropathy, chronic musculoskeletal pain, and fibromyalgia.
            </li>
            <li>
              <strong>Mechanism of Analgesic Action:</strong> Selectively inhibits <strong>SERT and NET</strong>, amplifying descending endogenous inhibition in the spinal cord without blocking muscarinic, histaminergic, or <MathTex tex="\alpha_1" />-adrenergic receptors.
            </li>
            <li>
              <strong>Commercial Preparation &amp; Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Duloxetine:</em> Enteric-coated capsules (30, 60 mg). Dosed <strong>30 to 60 mg orally once daily</strong> (maximum 120 mg/day).
                </li>
                <li>
                  <em>Venlafaxine:</em> Modified-release capsules (37.5, 75, 150 mg). Dosed <strong>75 to 225 mg/day</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacokinetics:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Duloxetine:</em> Bioavailability ~50%; highly protein-bound (<strong>&gt;95%</strong>). Metabolized in the liver via <strong>CYP1A2 and CYP2D6</strong> to inactive metabolites. Elimination half-life is <strong>12 hours</strong>.
                </li>
                <li>
                  <em>Venlafaxine:</em> Bioavailability ~45%; metabolized by <strong>CYP2D6</strong> to its active metabolite <strong><MathTex tex="O" />-desmethylvenlafaxine</strong>. Elimination half-life is{' '}
                  <strong>5 hours (parent)</strong> and <strong>11 hours (metabolite)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Pharmacodynamics:</strong>
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Adverse Effects:</em> <strong>Nausea (most common), insomnia, dizziness, dry mouth, constipation, and mild dose-dependent increases in blood pressure</strong>. Far safer in overdose than TCAs.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 10C */}
        <div className="space-y-3 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Selective Serotonin Reuptake Inhibitors (SSRIs: Fluoxetine, Paroxetine, Sertraline)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Highly selective inhibitors of the serotonin transporter (SERT).
            </li>
            <li>
              <strong>Analgesic Action:</strong>{' '}
              <strong>SSRIs display weak, inconsistent, and clinically inferior analgesic efficacy for neuropathic pain compared to TCAs and SNRIs</strong>. Analgesic descending pain modulation requires activation of both spinal{' '}
              <strong>noradrenergic and serotonergic pathways</strong>; isolated SERT inhibition is generally insufficient for dense antinociception.
            </li>
            <li>
              <strong>Side Effects:</strong> Nausea, headache, sexual dysfunction, and agitation.
            </li>
            <li>
              <strong>Major Drug Interaction Across All Classes: Serotonin Toxicity (Serotonin Syndrome):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Co-administration of SSRIs, SNRIs, or TCAs with <strong>tramadol, pethidine, fentanyl, or MAOIs</strong> can precipitate life-threatening{' '}
                  <strong>Serotonin Syndrome</strong>.
                </li>
                <li>
                  Features include <strong>spontaneous clonus, hyperreflexia, autonomic instability (hyperpyrexia, diaphoresis, tachycardia), and agitation</strong> (diagnosed using the Hunter Serotonin Toxicity Criteria).
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 11: NITROUS OXIDE */}
      <section id="noa-sec-n2o" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          11. Nitrous Oxide (<MathTex tex="\text{N}_2\text{O}" />)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Introduction</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Group and Classification:</strong> Inorganic, non-flammable inhalation anesthetic and analgesic gas (MW 44 Da). Sweet-smelling and non-irritating to the respiratory tract.
            </li>
            <li>
              <strong>Mechanism of Analgesic Action:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Non-Competitive NMDA Antagonism:</strong> Inhibits the NMDA subtype of glutamate receptors in the dorsal horn and brain.
                </li>
                <li>
                  <strong>Endogenous Opioid Release:</strong> Promotes the release of endogenous opioids (dynorphins, endorphins) in the periaqueductal gray and stimulates opioid receptors.
                </li>
                <li>
                  <strong>Spinal Descending Modulation:</strong> Endogenous opioid release in the midbrain activates descending noradrenergic pathways via <MathTex tex="\alpha_2" />-adrenoceptors in the dorsal horn.
                </li>
                <li>
                  <strong>Two-Pore Domain Potassium Channels:</strong> Stimulates TREK-1 potassium channels, promoting neuronal hyperpolarization. Has minimal effect at <MathTex tex="\text{GABA}_A" /> receptors.
                </li>
              </ol>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Stored in liquefied form in French-blue cylinders at its saturated vapor pressure of{' '}
              <strong>44 to 52 bar at 15°C</strong> (critical temperature 36.5°C; filling ratio 0.75 in temperate zones). Formulated as{' '}
              <strong>
                Entonox: an equimolar compressed gaseous mixture of 50% <MathTex tex="\text{N}_2\text{O}" /> and 50% <MathTex tex="\text{O}_2" />
              </strong>{' '}
              in blue cylinders with white and blue quartered shoulders, maintained at 137 bar.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Entonox (50% <MathTex tex="\text{N}_2\text{O}" /> / 50% <MathTex tex="\text{O}_2" />):</em> Self-administered via demand valve for{' '}
                  <strong>labor analgesia, procedural sedation, painful dressing changes, and emergency fracture reduction</strong>.
                </li>
                <li>
                  <em>Adjuvant in General Anesthesia:</em> Inhaled in concentrations of <strong>50% to 70%</strong>; significantly reduces volatile MAC (MAC is <strong>105%</strong>).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacokinetics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption &amp; Alveolar Kinetics:</strong> Very low blood:gas partition coefficient (<strong>0.47</strong>). Rapid equilibration between alveolar gas and pulmonary arterial blood ensures{' '}
              <strong>rapid onset and offset of clinical effects</strong>.
            </li>
            <li>
              <strong>The Concentration and Second Gas Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Concentration Effect:</em> Inhaling high concentrations of <MathTex tex="\text{N}_2\text{O}" /> (e.g., 70%) results in massive uptake of gas into the pulmonary blood, shrinking alveolar volume and concentrating remaining alveolar gas.
                </li>
                <li>
                  <em>Second Gas Effect:</em> This massive uptake creates an inward pressure gradient that increases tracheal inflow of fresh gas,{' '}
                  <strong>accelerating the alveolar rise and induction rate of a concurrently administered volatile agent (e.g., sevoflurane) or oxygen</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Distribution:</strong> High volume of distribution; low tissue solubility (oil:gas partition coefficient 1.4). Readily diffuses into closed gas-filled body compartments.
            </li>
            <li>
              <strong>Metabolism:</strong> <strong>&lt;0.01% is metabolized</strong> by anaerobic intestinal bacteria via reductive cleavage.
            </li>
            <li>
              <strong>Elimination:</strong> Excreted virtually 100% unchanged via the lungs.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Diffusion Hypoxia (The Fink Effect):</em> Upon cessation, massive volumes of low-solubility <MathTex tex="\text{N}_2\text{O}" /> rapidly flood out of blood into the alveoli,{' '}
                  <strong>diluting alveolar oxygen and carbon dioxide</strong>. This triggers <strong>acute hypoxemia and reduces ventilatory drive</strong>. It is prevented by{' '}
                  <strong>administering 100% <MathTex tex="\text{O}_2" /> for 5 to 10 minutes</strong> at the end of the anesthetic.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">Pharmacodynamics</h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Intended Effects:</strong> Rapid-onset, self-titratable analgesia, amnesia, and volatile-sparing anesthesia.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Closed Gas Space Expansion:</em> <strong><MathTex tex="\text{N}_2\text{O}" /> is 34 times more soluble in blood than nitrogen</strong>. It enters closed air-containing cavities far faster than nitrogen can leave, causing{' '}
                  <strong>rapid expansion of non-rigid cavities (pneumothorax, air embolism, bowel gas, endotracheal cuff pressure) or massive pressure increases in rigid spaces (middle ear, pneumocephalus)</strong>. Contraindicated in bowel obstruction, pneumothorax, and following vitrectomy eye surgery using intraocular gas bubbles.
                </li>
                <li>
                  <em>PONV:</em> Increases postoperative nausea and vomiting (1.4-fold higher risk).
                </li>
                <li>
                  <em>Cardiovascular:</em> Direct myocardial depressant effect balanced by sympathetic stimulation; can increase pulmonary vascular resistance (caution in pulmonary hypertension).
                </li>
                <li>
                  <em>Vitamin <MathTex tex="\text{B}_{12}" /> Oxidation and Megaloblastic Anemia:</em>{' '}
                  <strong>Irreversibly oxidizes the cobalt atom of Vitamin <MathTex tex="\text{B}_{12}" /> (cobalamin)</strong> from <MathTex tex="\text{Co}^+" /> to <MathTex tex="\text{Co}^{2+}/\text{Co}^{3+}" />. This{' '}
                  <strong>inactivates methionine synthase</strong>, disrupting folate recycling, homocysteine conversion to methionine, and thymidine DNA synthesis. Prolonged exposure causes{' '}
                  <strong>megaloblastic bone marrow depression, agranulocytosis, peripheral neuropathy, and subacute combined degeneration of the spinal cord (SCD)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Volatile Anesthetics:</em> Synergistically decreases volatile MAC.
                </li>
                <li>
                  <em>Methotrexate:</em> Exaggerates antifolate toxicity, leading to stomatitis and severe myelosuppression.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="noa-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          Master Exam Pitfalls &amp; Feedback
        </h4>
        <h5 className="font-serif text-xl font-semibold text-[#D59F0F]">
          Examiner Traps &amp; Common Failures
        </h5>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Paracetamol Metabolism &amp; Overdose Errors
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates frequently misspell or misidentify the toxic metabolite. It is{' '}
              <strong>
                <MathTex tex="N" />-acetyl-<MathTex tex="p" />-benzoquinone imine (NAPQI)
              </strong>
              .
            </li>
            <li>
              <strong>The Critical Mechanism:</strong> Clearly explain that therapeutic doses undergo Phase II glucuronidation and sulfation, while only 5% to 10% is oxidized by{' '}
              <strong>CYP2E1 to NAPQI</strong>. Emphasize that <strong>hepatotoxicity occurs when hepatic glutathione is depleted by &gt;70%</strong>, allowing free NAPQI to covalently bind hepatocyte membrane macromolecules and cause centrilobular necrosis.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Misrepresenting Gabapentinoid Targets
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Fatal Mistake:</strong> Stating that gabapentin or pregabalin binds to <MathTex tex="\text{GABA}_A" /> or <MathTex tex="\text{GABA}_B" /> receptors.
            </li>
            <li>
              <strong>The Examiner Fact:</strong> State explicitly that they{' '}
              <strong>bind exclusively to the presynaptic <MathTex tex="\alpha_2\delta-1" /> auxiliary subunit of voltage-gated calcium channels</strong>, blocking neurotransmitter exocytosis.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h6 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Ketamine Mechanisms: The Missing Non-NMDA Actions
          </h6>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates focused solely on NMDA blockade and failed to mention secondary targets, losing easy marks.
            </li>
            <li>
              <strong>The Model Fact:</strong> Detail that ketamine acts via{' '}
              <strong>uncompetitive open-channel NMDA pore blockade</strong>, <strong>presynaptic glutamate inhibition</strong>,{' '}
              <strong>monoaminergic reuptake inhibition (noradrenaline, dopamine, 5-HT)</strong>, weak opioid agonism, and voltage-gated sodium channel inhibition.
            </li>
          </ul>
        </div>
      </section>
    </>
  );
}
