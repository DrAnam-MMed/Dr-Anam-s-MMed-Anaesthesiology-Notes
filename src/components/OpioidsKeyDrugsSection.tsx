import React, { useEffect, useRef } from 'react';
import katex from 'katex';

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

export function OpioidsKeyDrugsSection() {
  return (
    <section id="op-sec-8" className="scroll-mt-6 space-y-10">
      <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
        8. Key Opioid Drugs
      </h4>

      {/* 1. Morphine */}
      <div id="op-drug-1" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          1. Morphine
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> Morphine is a naturally occurring phenanthrene alkaloid extracted from the opium poppy (<em>Papaver somniferum</em>). Its complex pentacyclic morphinan core consists of 14 carbon atoms arranged into a phenolic ring (A), two cyclohexane rings (B and C), a furan bridge (D), and a piperidine ring (E) featuring a basic <strong>tertiary amine nitrogen at Carbon-17 (C17)</strong>. It possesses two critical hydroxyl groups: a <strong>phenolic hydroxyl at Carbon-3 (C3)</strong> (essential for high-affinity opioid receptor binding) and an <strong>alcoholic hydroxyl at Carbon-6 (C6)</strong>. At physiological pH 7.4, the basic tertiary amine is heavily protonated, conferring high water solubility.
            </li>
            <li>
              <strong>Receptor Activity:</strong> Morphine acts as a <strong>pure full agonist primarily at the <MathTex tex="\mu" />-opioid (MOP) receptor</strong>, with secondary affinity and partial agonist activity at the <strong><MathTex tex="\kappa" />-opioid (KOP)</strong> and <strong><MathTex tex="\delta" />-opioid (DOP)</strong> receptors. It possesses no affinity for NOP receptors.
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Available as morphine sulfate or hydrochloride salts. Formulations include oral immediate-release tablets (5, 10, 20, 30 mg), modified-release tablets/capsules (10, 30, 60, 100, 200 mg), oral solution (2, 10, 20 mg/mL), rectal suppositories (15, 30 mg), and clear, colourless solutions for parenteral injection (10, 15, 30 mg/mL). <strong>Preservative-free preparations are strictly mandatory for epidural and intrathecal administration</strong>.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Systemic Dosing:</em> Oral dose is <strong>5 to 20 mg every 4 hours</strong>; IV or SC titrated boluses are <strong>0.1 to 0.2 mg/kg</strong> (typically 1–2 mg increments every few minutes to effect).
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> Standard starting demand bolus is <strong>1 to 2 mg</strong>, lockout interval of <strong>5 to 10 minutes</strong> (typically 6–8 minutes), with <strong>zero background basal infusion in opioid-naive patients</strong>.
                </li>
                <li>
                  <em>Neuraxial Dosing:</em>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Intrathecal (Spinal):</strong> <strong>100 to 300 <MathTex tex="\mu\text{g}" /> (0.1 to 0.3 mg)</strong> of preservative-free morphine provides prolonged spinal analgesia lasting 12 to 24 hours.
                    </li>
                    <li>
                      <strong>Epidural:</strong> <strong>1 to 5 mg</strong> (typically 2–3 mg diluted in 10 mL normal saline).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Oral absorption occurs primarily in the small bowel. Morphine undergoes extensive hepatic and gut-wall first-pass extraction (hepatic extraction ratio ~0.7), resulting in an <strong>oral bioavailability of only 15% to 30%</strong>. Intramuscular and subcutaneous absorption is reliable but delayed compared to IV.
            </li>
            <li>
              <strong>Distribution:</strong> Low lipid solubility (octanol:water partition coefficient <MathTex tex="\approx 1.0" />) results in slow penetration across the blood-brain barrier. Time to peak effect following an IV bolus is <strong>10 to 30 minutes</strong>. Plasma protein binding is <strong>20% to 35%</strong> (predominantly to albumin). Steady-state volume of distribution (<MathTex tex="V_d" />) is <strong>3.0 to 4.7 L/kg</strong>.
            </li>
            <li>
              <strong>Metabolism:</strong> Primarily metabolised in the liver via <strong>uridine diphosphate glucuronosyltransferase (UGT2B7)</strong> into two major glucuronide conjugates:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Morphine-3-Glucuronide (M3G, ~60–70%):</strong> Pharmacologically inactive at opioid receptors; acts as an antagonist and neurotoxin causing <strong>allodynia, hyperalgesia, and myoclonus</strong>.
                </li>
                <li>
                  <strong>Morphine-6-Glucuronide (M6G, ~10%):</strong> Highly active; possesses <strong>13 to 20 times greater analgesic and ventilatory depressant potency than parent morphine</strong> in the CNS.
                </li>
                <li>
                  Minor pathways include <MathTex tex="N" />-demethylation to normorphine (~5%).
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is high (<strong>15 to 20 mL/kg/min</strong>), approximating hepatic blood flow. <strong>M6G, M3G, and unchanged drug (&lt;10%) are eliminated renally</strong>. Elimination half-life is <strong>1.7 to 3.3 hours</strong>. In renal failure, M6G and M3G accumulate severely, precipitating refractory narcosis, prolonged respiratory arrest, and neurotoxicity. <strong>Not cleared effectively by haemodialysis or peritoneal dialysis</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Respiratory:</em> Dose-dependent depression of medullary respiratory rhythm generators (<MathTex tex="\downarrow \text{RR} > \downarrow V_T" />), shifting the carbon dioxide response curve to the right and attenuating hypoxic drive.
                </li>
                <li>
                  <em>Neuraxial Biphasic Respiratory Depression:</em> Highly hydrophilic, morphine remains in CSF, undergoing rostral cephalad migration via bulk flow to reach brainstem centers, risking <strong>delayed life-threatening respiratory depression up to 12 to 24 hours post-intrathecal injection</strong>.
                </li>
                <li>
                  <em>Cardiovascular:</em> Minimal direct myocardial depression; induces <strong>peripheral arteriolar and venous vasodilation via non-immunological mast cell histamine release</strong>, causing hypotension and reflex/vagal bradycardia.
                </li>
                <li>
                  <em>CNS / Ocular:</em> Sedation, euphoria, dysphoria, suppression of cough reflex, and <strong>intense miosis</strong> via parasympathetic stimulation of the Edinger-Westphal nucleus.
                </li>
                <li>
                  <em>GI / GU:</em> Nausea and vomiting (stimulation of chemoreceptor trigger zone via <MathTex tex="\text{D}_2" /> and 5-HT₃ receptors); severe constipation and biliary colic (sphincter of Oddi spasm); urinary retention via increased detrusor and vesical sphincter tone.
                </li>
                <li>
                  <em>Endocrine:</em> Suppresses ACTH, LH, and FSH; stimulates ADH (vasopressin) release, causing water retention.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Inhalational Anesthetics:</em> Potently reduces the Minimum Alveolar Concentration (MAC) of volatile agents by up to 50%.
                </li>
                <li>
                  <em>Sedatives:</em> Co-administration with benzodiazepines, barbiturates, or propofol causes synergistic central nervous and respiratory depression.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 2. Fentanyl */}
      <div id="op-drug-2" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          2. Fentanyl
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic 4-anilidopiperidine derivative (tertiary amine; MW 286 Da) chemically related to pethidine. It lacks the morphinan ring core, containing a central piperidine ring substituted with a propionanilide moiety and an <MathTex tex="N" />-phenylethyl side chain.
            </li>
            <li>
              <strong>Receptor Activity:</strong> High-affinity, <strong>selective pure full agonist at the <MathTex tex="\mu" />-opioid (MOP) receptor</strong>. Potency is <strong>75 to 125 times that of morphine</strong> (clinically quoted as ~100x).
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Presented as fentanyl citrate clear solution for injection (<strong>50 <MathTex tex="\mu\text{g/mL}" /></strong>); transdermal matrix/reservoir patches delivering <strong>12, 25, 50, 75, and 100 <MathTex tex="\mu\text{g/hour}" /></strong> over a 72-hour period; sublingual tablets (100–800 <MathTex tex="\mu\text{g}" />); transmucosal buccal lozenges (200–1600 <MathTex tex="\mu\text{g}" />); and iontophoretic transdermal delivery systems.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Intravenous Analgesia &amp; Anesthesia:</em> Low-dose bolus of <strong>1 to 2 <MathTex tex="\mu\text{g/kg}" /></strong> for minor procedures / analgesia; <strong>2 to 5 <MathTex tex="\mu\text{g/kg}" /></strong> to attenuate the sympathetic response to laryngoscopy and intubation; high doses (<strong>50 to 100 <MathTex tex="\mu\text{g/kg}" /></strong>) as the primary opioid component in cardiac anesthesia.
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> Demand bolus of <strong>20 to 50 <MathTex tex="\mu\text{g}" /></strong>, lockout interval of <strong>5 to 10 minutes</strong>, with no basal infusion in opioid-naive patients.
                </li>
                <li>
                  <em>Neuraxial Dosing:</em>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Intrathecal (Spinal):</strong> <strong>10 to 25 <MathTex tex="\mu\text{g}" /></strong> (typically 15 <MathTex tex="\mu\text{g}" />) co-administered with local anesthetics for surgical/labor analgesia (rapid onset within 5 min, duration 2–4 hours).
                    </li>
                    <li>
                      <strong>Epidural:</strong> <strong>25 to 100 <MathTex tex="\mu\text{g}" /></strong> bolus or continuous infusion (1–2 <MathTex tex="\mu\text{g/mL}" /> in dilute bupivacaine/ropivacaine).
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Highly lipophilic; absorbed rapidly across transmucosal membranes (bioavailability ~50%). Oral gastrointestinal bioavailability is only ~30% due to substantial hepatic first-pass metabolism. Transdermal patches create a cutaneous depot, achieving steady-state plasma concentrations after 12 to 24 hours.
            </li>
            <li>
              <strong>Distribution:</strong> Extremely lipophilic (octanol:water partition coefficient of <strong>717 to 955</strong>, ~600 to 1,000 times that of morphine). Its <MathTex tex="\text{p}K_a" /> is 8.4; at physiological pH 7.4, <strong>only 8.5% to 9% is unionized</strong>. Plasma protein binding is <strong>81% to 84%</strong> (to albumin and <MathTex tex="\alpha_1" />-acid glycoprotein). Steady-state volume of distribution (<MathTex tex="V_d" />) is large (<strong>3.0 to 4.0 L/kg; ~335 L</strong>) due to extensive sequestration in adipose and skeletal muscle tissue. Time to peak effect-site concentration is <strong>3.6 to 6.8 minutes</strong>.
            </li>
            <li>
              <strong>Metabolism:</strong> Rapidly and extensively biotransformed in the liver via <strong>CYP3A4-mediated <MathTex tex="N" />-dealkylation</strong> to <strong>norfentanyl</strong> (inactive), followed by hydroxylation and amide hydrolysis to inactive hydroxypropionyl derivatives. Does not form active or toxic metabolites.
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is high (<strong>13 to 15 mL/kg/min; ~1,530 mL/min</strong>). Inactive metabolites are excreted in the urine (&gt;70%). Terminal elimination half-life is <strong>3.1 to 6.6 hours</strong>.
            </li>
            <li>
              <em>Context-Sensitive Half-Time (CSHT):</em> Because of deep peripheral compartment storage, <strong>fentanyl&apos;s CSHT rises exponentially with infusion duration</strong> (~48 minutes after a 2-hour infusion, but exceeding <strong>260 to 282 minutes after a 4- to 8-hour infusion</strong>), leading to marked drug accumulation and prolonged postoperative sedation.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Respiratory:</em> Dose-dependent respiratory depression; unlike morphine, intrathecal fentanyl causes early (within 2 hours) rather than delayed respiratory depression due to its rapid vascular clearance and minimal rostral CSF spread.
                </li>
                <li>
                  <em>Cardiovascular:</em> Vagally mediated bradycardia (responsive to atropine); does <strong>not</strong> trigger mast cell histamine release, preserving hemodynamic stability.
                </li>
                <li>
                  <em>Musculoskeletal:</em> <strong>Acute chest wall and glottic rigidity (&ldquo;wooden chest&rdquo;)</strong>, predominantly seen with rapid, large-dose IV boluses; mediated by central striatal dopaminergic and GABAergic interneuron inhibition, treated via neuromuscular blockade (succinylcholine) or naloxone.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>CYP3A4 Inhibitors:</em> Co-administration with strong CYP3A4 inhibitors (clarithromycin, ketoconazole, ritonavir) blunts fentanyl clearance, markedly elevating plasma levels and precipitating delayed respiratory arrest.
                </li>
                <li>
                  <em>Benzodiazepines:</em> Produce severe synergistic hemodynamic depression (hypotension and decreased systemic vascular resistance).
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 3. Tramadol */}
      <div id="op-drug-3" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          3. Tramadol
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic cyclohexanol derivative (<em>trans</em>-2-[(dimethylamino)methyl]-1-(3-methoxyphenyl)cyclohexanol; MW 263 Da). Structurally distinct from the morphinan core, it is manufactured and administered as an equimolar racemic mixture of two enantiomers: <MathTex tex="(+)\text{-tramadol}" /> and <MathTex tex="(-)\text{-tramadol}" />, each conferring distinct and complementary pharmacological actions.
            </li>
            <li>
              <strong>Receptor Activity:</strong> Tramadol is a multimodal centrally acting analgesic with a dual mechanism of action:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Opioid Pathway:</em> Weak agonist at all opioid receptors, with preferential affinity for the <MathTex tex="\mu" />-opioid (MOP) receptor. The parent compound has low affinity; its analgesic potency resides predominantly in its active <MathTex tex="O" />-demethylated metabolite (<MathTex tex="M_1" /> / <MathTex tex="O" />-desmethyltramadol), which displays up to 200-fold higher affinity for MOP receptors than parent tramadol. Overall analgesic potency is <strong>1/10th to 1/5th that of morphine</strong>.
                </li>
                <li>
                  <em>Non-Opioid Monoaminergic Pathway:</em> Enhances the spinal descending inhibitory pain pathways. The <MathTex tex="(+)\text{-enantiomer}" /> selectively inhibits neuronal serotonin (<MathTex tex="5\text{-HT}" />) reuptake and stimulates presynaptic serotonin release, whereas the <MathTex tex="(-)\text{-enantiomer}" /> selectively inhibits neuronal noradrenaline reuptake.
                </li>
                <li>
                  <em>The Naloxone Resistance:</em> Naloxone reverses only approximately 30% of tramadol&apos;s analgesic action, demonstrating the clinical dominance of its monoaminergic spinal descending mechanisms.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Available as standard immediate-release capsules/tablets (50 mg), modified-release tablets/capsules (50, 100, 150, 200, 300, 400 mg), oral drops/liquid (100 mg/mL), and aqueous solutions for intravenous or intramuscular injection (100 mg in 2 mL ampoules; 50 mg/mL).
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Oral / Parenteral Analgesia:</em> Standard adult dose is <strong>50 to 100 mg orally, IM, or slow IV every 4 to 6 hours</strong> (maximum daily ceiling dose: <strong>400 mg/day</strong>). Paediatric dosing is <strong>1 to 2 mg/kg 4- to 6-hourly</strong>.
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> Demand bolus of <strong>10 to 20 mg</strong>, lockout interval of <strong>5 to 10 minutes</strong>; generally reserved as a second-line PCA agent due to a high incidence of postoperative nausea and vomiting.
                </li>
                <li>
                  <em>Post-Anaesthetic Shivering:</em> Highly effective off-label agent at <strong>1 to 2 mg/kg IV</strong>, acting via spinal serotonergic/noradrenergic reuptake inhibition.
                </li>
                <li>
                  <em>Intraoperative Restriction:</em> Not licensed for intraoperative maintenance of anaesthesia, as its light anaesthetic depth and monoaminergic activation have been associated with intraoperative recall under nitrous oxide/enflurane anaesthesia.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Rapidly and near-completely absorbed from the gastrointestinal tract. Oral bioavailability is <strong>68% to 70%</strong> following a single dose, increasing to <strong>&gt;90%</strong> with chronic repeated dosing due to saturation of first-pass hepatic metabolism. Peak plasma concentrations occur within <strong>1 to 2 hours</strong> post-oral ingestion.
            </li>
            <li>
              <strong>Distribution:</strong> Tramadol is lipophilic; plasma protein binding is low (<strong>~20%</strong>, binding non-specifically to albumin). Steady-state volume of distribution (<MathTex tex="V_d" />) is large (<strong>2.9 to 4.4 L/kg; ~300 L</strong>). It readily crosses the blood-brain barrier and placenta (umbilical cord blood concentration is 80% of maternal venous concentration).
            </li>
            <li>
              <strong>Metabolism:</strong> Approximately 85% of an administered dose undergoes extensive hepatic metabolism via two major cytochrome P450 pathways:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>CYP2D6 (Phase I <MathTex tex="O" />-demethylation):</strong> Produces the active metabolite <MathTex tex="M_1" /> (<MathTex tex="O" />-desmethyltramadol).
                </li>
                <li>
                  <strong>CYP3A4 and CYP2B6 (Phase I <MathTex tex="N" />-demethylation):</strong> Produces the inactive metabolite <MathTex tex="M_2" /> (<MathTex tex="N" />-desmethyltramadol).
                </li>
                <li>
                  Phase I metabolites subsequently undergo Phase II glucuronidation and sulfation.
                </li>
                <li>
                  <em>CYP2D6 Pharmacogenomics:</em> Poor metabolizers (5–10% of Caucasians, up to 30% of East Asians) fail to generate <MathTex tex="M_1" />, experiencing negligible analgesia. Ultra-rapid metabolizers (carrying CYP2D6 gene duplications, present in up to 29% of North/East Africans and Ethiopians vs. 3.5–6.5% of Caucasians) produce sudden, massive spikes in <MathTex tex="M_1" /> plasma levels, risking unexpected respiratory depression and coma from standard therapeutic doses.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is <strong>6.7 to 10.1 mL/kg/min</strong>. 90% is excreted in the urine (30% unchanged drug, 60% as metabolites) and 10% in the faeces. The terminal elimination half-life is <strong>5 to 6 hours (270 to 450 minutes)</strong> for parent tramadol and <strong>7 to 9 hours</strong> for the active <MathTex tex="M_1" /> metabolite.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Renal &amp; Hepatic Impairment:</em> The elimination half-life doubles in patients with renal or hepatic failure. Tramadol is <strong>contraindicated in end-stage renal disease (ESRD)</strong>; in moderate impairment, the dosing interval must be lengthened to 12 hours. It is only slowly and poorly cleared by haemodialysis.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Central Nervous System:</em> Dizziness, sedation, headache, and confusion. Crucially, tramadol lowers the seizure threshold and can trigger convulsions, particularly in patients with pre-existing epilepsy or structural brain lesions.
                </li>
                <li>
                  <em>Gastrointestinal:</em> Very high incidence of nausea, vomiting, and retching (up to 30–40%), limiting its postoperative utility. In contrast to morphine, it has minimal inhibitory effects on gastrointestinal motility, causing substantially less constipation and zero increase in common bile duct sphincter pressure.
                </li>
                <li>
                  <em>Respiratory:</em> At equianalgesic therapeutic doses, tramadol causes significantly less respiratory depression than morphine, with minimal alteration in minute volume or <MathTex tex="\text{PaCO}_2" />.
                </li>
                <li>
                  <em>Cardiovascular:</em> Clinically insignificant hemodynamic alterations at normal doses; massive overdose induces orthostatic hypotension, tachycardia, or severe conduction blocks.
                </li>
                <li>
                  <em>Autonomic:</em> Diaphoresis (flushing and profuse sweating). Abuse liability and physical dependence potential are considerably lower than pure phenanthrenes.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Lethal Serotonin Toxicity (Serotonin Syndrome):</em> Co-administration with Selective Serotonin Reuptake Inhibitors (SSRIs e.g., fluoxetine, paroxetine), Serotonin-Noradrenaline Reuptake Inhibitors (SNRIs e.g., venlafaxine), Tricyclic Antidepressants (TCAs), or MAO Inhibitors causes central serotonergic hyperactivation. Features include tremor, spontaneous clonus, hyperreflexia, autonomic instability, hyperpyrexia, and convulsions.
                </li>
                <li>
                  <em>CYP2D6 Competitive Inhibition:</em> SSRIs like fluoxetine and paroxetine potently inhibit CYP2D6, blocking the metabolic bioactivation of tramadol to its active <MathTex tex="M_1" /> form while simultaneously driving up parent drug levels and seizure risk.
                </li>
                <li>
                  <em>Anticonvulsants:</em> Carbamazepine induces CYP3A4, dramatically increasing tramadol clearance and halving its analgesic efficacy.
                </li>
                <li>
                  <em>Physical Incompatibility:</em> Precipitates immediately into an insoluble white salt when mixed in the same line or syringe with diazepam or midazolam.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 4. Alfentanil */}
      <div id="op-drug-4" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          4. Alfentanil
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic 4-anilidopiperidine derivative; chemically a tetrazole-substituted analogue of fentanyl (containing a tetrazole ring and an ester group attached to the piperidine core).
            </li>
            <li>
              <strong>Receptor Activity:</strong> <strong>Highly selective pure full agonist at the <MathTex tex="\mu" />-opioid (MOP) receptor</strong>. Analgesic potency is <strong>10 to 20 times that of morphine</strong> (approximately 1/5th to 1/10th the potency of fentanyl).
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Supplied as a clear, colourless solution for injection containing <strong>0.5 mg/mL (500 <MathTex tex="\mu\text{g/mL}" />)</strong> or concentrated <strong>5.0 mg/mL</strong> alfentanil hydrochloride.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Intravenous Bolus &amp; Anesthesia Induction:</em> <strong>5 to 25 <MathTex tex="\mu\text{g/kg}" /></strong> administered IV 60 to 90 seconds prior to laryngoscopy to suppress the pressor/tachycardic response to endotracheal intubation.
                </li>
                <li>
                  <em>Continuous Infusion:</em> Maintenance during balanced general anesthesia at <strong>0.5 to 2.0 <MathTex tex="\mu\text{g/kg/min}" /></strong>.
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> Demand bolus of <strong>100 to 250 <MathTex tex="\mu\text{g}" /></strong>, lockout interval of <strong>3 to 5 minutes</strong> (infrequently chosen due to narrow therapeutic corridor).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Exclusively administered intravenously in clinical anesthesia; oral bioavailability is negligible due to extensive first-pass hepatic extraction.
            </li>
            <li>
              <strong>Distribution &amp; The Onset Paradox:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Alfentanil possesses moderate lipid solubility (octanol:water partition coefficient of <strong>128 to 129</strong>, considerably lower than fentanyl&apos;s 717–955).
                </li>
                <li>
                  <em>The Kinetic Mechanism of Ultra-Fast Onset:</em> Alfentanil has a low <strong><MathTex tex="\text{p}K_a" /> of 6.5</strong>. At physiological pH 7.4, <strong>89% to 90% of the drug exists in the uncharged, unionized lipid-diffusible base form</strong> (compared to only 9% for fentanyl).
                </li>
                <li>
                  This massive unionized fraction generates an immense concentration gradient driving diffusion across the blood-brain barrier, conferring an <strong>effect-site equilibration time (<MathTex tex="t_{1/2}k_{e0}" />) of only 1.4 minutes</strong> (vs. 6.8 min for fentanyl), with clinical peak effect occurring within 90 seconds.
                </li>
                <li>
                  Plasma protein binding is <strong>85% to 92%</strong>, binding selectively with high affinity to <strong><MathTex tex="\alpha_1" />-acid glycoprotein (AAG)</strong>.
                </li>
                <li>
                  Steady-state volume of distribution (<MathTex tex="V_d" />) is markedly small (<strong>0.6 to 0.8 L/kg; ~27 L</strong>) due to high AAG binding and lower tissue lipid uptake.
                </li>
              </ul>
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively metabolised in the liver via <strong>CYP3A4- and CYP3A3-mediated oxidative <MathTex tex="N" />-dealkylation and <MathTex tex="O" />-demethylation</strong> to inactive noralfentanil and <MathTex tex="N" />-phenylpropionamide.
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is intermediate (<strong>4 to 6 mL/kg/min; ~238 mL/min</strong>). Inactive metabolites are excreted in the urine (99%), with &lt;1% unchanged drug. Terminal elimination half-life is <strong>1.4 to 1.6 hours (80 to 100 minutes)</strong>. Because of its small <MathTex tex="V_d" />, a single IV bolus has a shorter clinical duration of action than fentanyl.
            </li>
            <li>
              <em>Context-Sensitive Half-Time (CSHT):</em> Invariant (~50 to 60 minutes) for infusions up to 2 hours, rising gradually to <strong>64 minutes after an 8-hour infusion</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Respiratory:</em> Potent, rapid-onset dose-dependent ventilatory depression.
                </li>
                <li>
                  <em>Cardiovascular:</em> Vagally mediated bradycardia and mild reduction in systemic vascular resistance; does not cause histamine release.
                </li>
                <li>
                  <em>Ocular &amp; Musculoskeletal:</em> Reduces intraocular pressure by ~45%; induces acute thoracic and abdominal muscle rigidity if bolused rapidly.
                </li>
                <li>
                  <em>Gastrointestinal:</em> Decreases motility, delays gastric emptying, and doubles common bile duct pressure via sphincter of Oddi spasm.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Competitive CYP3A4 Substrate Inhibition with Midazolam:</em> Both alfentanil and midazolam are cleared competitively by hepatic <strong>CYP3A4</strong>. Concurrent administration leads to mutual metabolic inhibition, substantially prolonging the elimination half-lives and clinical sedative/respiratory depressant actions of both drugs.
                </li>
                <li>
                  <em>Erythromycin / Cimetidine:</em> Inhibit CYP3A4, reducing alfentanil clearance by up to 50% and causing delayed emergence.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 5. Remifentanil */}
      <div id="op-drug-5" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          5. Remifentanil
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic 4-anilidopiperidine derivative (MW 376 Da) chemically related to fentanyl. Its unique chemical feature is the incorporation of a <strong>carbomethoxy methyl ester linkage</strong> onto the piperidine ring.
            </li>
            <li>
              <strong>Receptor Activity:</strong> <strong>Pure, highly selective full agonist at the <MathTex tex="\mu" />-opioid (MOP) receptor</strong>. Equipotent to slightly more potent than fentanyl (<strong>~100 to 200 times the potency of morphine</strong>).
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Formulated as a sterile, white lyophilized powder in vials containing <strong>1 mg, 2 mg, or 5 mg</strong> remifentanil hydrochloride reconstituted in a <strong>glycine buffer</strong> (pH 2.5–3.5). <strong>Must be reconstituted with 0.9% normal saline or 5% dextrose and diluted to 20–50 <MathTex tex="\mu\text{g/mL}" /></strong> prior to infusion.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Maintenance of General Anesthesia (TIVA with Propofol):</em> Continuous intravenous infusion of <strong>0.05 to 0.5 <MathTex tex="\mu\text{g/kg/min}" /></strong> (titrated to surgical stimulation).
                </li>
                <li>
                  <em>Awake Fiberoptic Intubation / ICU Sedation:</em> Low-dose infusion of <strong>0.025 to 0.1 <MathTex tex="\mu\text{g/kg/min}" /></strong>.
                </li>
                <li>
                  <em>Induction Bolus:</em> <strong>0.5 to 1.0 <MathTex tex="\mu\text{g/kg}" /></strong> administered slowly over at least 30 to 60 seconds.
                </li>
                <li>
                  <em>Labor Analgesia (IV-PCA):</em> Used where neuraxial blocks are contraindicated; demand bolus of <strong>20 to 40 <MathTex tex="\mu\text{g}" /></strong> (or 0.25–0.5 <MathTex tex="\mu\text{g/kg}" />), lockout interval of <strong>2 to 3 minutes</strong>, <strong>strictly with continuous 1:1 midwifery and capnographic monitoring</strong>.
                </li>
                <li>
                  <em>Neuraxial Route:</em> <strong>ABSOLUTELY CONTRAINDICATED FOR INTRATHECAL / EPIDURAL USE</strong>. The commercial formulation contains <strong>glycine</strong>, an inhibitory neurotransmitter that exerts neurotoxic motor block and spinal cord injury.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Exclusively administered by the intravenous route; inactive orally due to immediate gastrointestinal and plasma esterase degradation.
            </li>
            <li>
              <strong>Distribution:</strong> Its <MathTex tex="\text{p}K_a" /> is 7.1; at physiological pH 7.4, <strong>58% to 68% exists in the unionized form</strong>. Plasma protein binding is <strong>70%</strong> (primarily to <MathTex tex="\alpha_1" />-acid glycoprotein). Steady-state volume of distribution (<MathTex tex="V_d" />) is remarkably small (<strong>0.3 to 0.4 L/kg; ~30 L</strong>). Rapid blood-brain equilibration occurs with a <MathTex tex="t_{1/2}k_{e0}" /> of <strong>1.1 minutes</strong>.
            </li>
            <li>
              <strong>Metabolism (The Esterase Mechanism):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Remifentanil&apos;s methyl ester bond undergoes rapid hydrolysis by <strong>non-specific esterases in circulating red blood cells and tissue beds (predominantly skeletal muscle)</strong>.
                </li>
                <li>
                  Yields <strong>remifentanil acid (GI-90291)</strong>, which possesses <strong>1/4600th the analgesic potency</strong> of the parent compound.
                </li>
                <li>
                  <em>The Pseudocholinesterase Distinction:</em> It is <strong>NOT metabolised by plasma pseudocholinesterase (butyrylcholinesterase)</strong>; thus, patients with atypical pseudocholinesterase variants clear remifentanil normally.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Systemic clearance is ultra-rapid (<strong>40 mL/kg/min; ~3,000 mL/min</strong>), far exceeding hepatic blood flow. The inactive carboxylic acid metabolite is excreted renally (elimination half-life ~2 hours).
            </li>
            <li>
              <em>Context-Sensitive Half-Time (CSHT):</em> Invariant, flat <strong>CSHT of 3 to 5 minutes</strong> (rising to only 9 minutes after an 8-hour continuous infusion).
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Respiratory:</em> Profound, rapid dose-dependent ventilatory depression; offset is equally rapid, with spontaneous ventilation returning within 5 to 10 minutes of infusion cessation.
                </li>
                <li>
                  <em>Cardiovascular:</em> Centrally mediated vagal bradycardia (can reduce heart rate by 20%) and hypotension; does not stimulate histamine release.
                </li>
                <li>
                  <em>Musculoskeletal:</em> High incidence of <strong>chest wall rigidity</strong> with rapid bolus dosing (&gt;1 <MathTex tex="\mu\text{g/kg}" />).
                </li>
                <li>
                  <em>Postoperative Hyperalgesia &amp; Withdrawal:</em> Due to rapid clearance, it provides <strong>zero residual postoperative analgesia</strong>. High intraoperative infusion rates (&gt;0.2 <MathTex tex="\mu\text{g/kg/min}" />) trigger acute <strong>Opioid-Induced Hyperalgesia (OIH)</strong> and acute tolerance within hours, mediated by NMDA receptor activation.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Anticholinesterases:</em> Neostigmine and pyridostigmine inhibit acetylcholinesterase but <strong>do not inhibit non-specific tissue esterases</strong>, leaving remifentanil metabolism entirely unaltered.
                </li>
                <li>
                  <em>Ketamine Co-administration:</em> Subanesthetic ketamine infusions (0.15–0.25 mg/kg) block NMDA activation, effectively preventing remifentanil-induced postoperative hyperalgesia and acute tolerance.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 6. Oxycodone */}
      <div id="op-drug-6" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          6. Oxycodone
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A semisynthetic phenanthrene alkaloid derived from the opium alkaloid thebaine. Structurally known as 14-hydroxy-7,8-dihydrocodeinone, it features a morphinan core with a <strong>3-methoxy group, a 6-keto group, and a 14-hydroxyl group</strong>.
            </li>
            <li>
              <strong>Receptor Activity:</strong> Pure agonist with high affinity for <strong><MathTex tex="\mu" />-opioid (MOP) receptors</strong>, with low affinity for <MathTex tex="\kappa" />- (KOP) and <MathTex tex="\delta" />- (DOP) receptors. Clinical oral potency is <strong>1.5 to 2.0 times that of oral morphine</strong> (10 mg oral oxycodone <MathTex tex="\approx" /> 15 to 20 mg oral morphine).
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Available as immediate-release (IR) capsules/tablets (5, 10, 20 mg), controlled-release (CR) tablets (OxyContin: 5, 10, 15, 20, 30, 40, 60, 80, 120 mg), oral solution (1 mg/mL and 10 mg/mL), parenteral solution for injection (10 mg/mL and 50 mg/mL), and fixed-dose combinations with naloxone (<strong>Targinact</strong>: prolonged-release oxycodone/naloxone 5/2.5 mg, 10/5 mg, 20/10 mg, 40/20 mg).
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Oral Analgesia:</em> Immediate-release starting dose of <strong>5 to 10 mg orally every 4 to 6 hours</strong>. Controlled-release starting dose of <strong>10 to 20 mg every 12 hours</strong>.
                </li>
                <li>
                  <em>Intravenous Dosing:</em> <strong>1 to 10 mg slow IV bolus</strong> (2 mg oral oxycodone <MathTex tex="\approx" /> 1 mg IV oxycodone).
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> Demand bolus of <strong>1 mg</strong>, lockout interval of <strong>5 to 6 minutes</strong>, no basal infusion.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> The 3-methoxy group protects the molecule from extensive intestinal and hepatic first-pass glucuronidation, conferring an <strong>exceptionally high oral bioavailability of 60% to 87%</strong>. Immediate-release formulations achieve peak plasma concentrations within <strong>30 to 60 minutes</strong> (duration 3–6 hours); controlled-release formulations demonstrate a biphasic release profile peaking at 3 hours and lasting 12 hours.
            </li>
            <li>
              <strong>Distribution:</strong> Plasma protein binding is <strong>40% to 45%</strong> (to albumin). Steady-state volume of distribution (<MathTex tex="V_d" />) is <strong>2.0 to 5.0 L/kg</strong>. Readily crosses the blood-brain barrier, placenta, and enters breast milk.
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively metabolised in the liver via two primary cytochrome P450 pathways:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>CYP3A4 (Major pathway, ~80%):</strong> Mediates <MathTex tex="N" />-demethylation to <strong>noroxycodone</strong> (weak analgesic activity).
                </li>
                <li>
                  <strong>CYP2D6 (Minor pathway, ~10–15%):</strong> Mediates <MathTex tex="O" />-demethylation to <strong>oxymorphone</strong>, an active opioid with high <MathTex tex="\mu" />-receptor affinity (10x morphine potency).
                </li>
                <li>
                  Metabolites subsequently undergo glucuronidation to noroxymorphone and glucuronide conjugates.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Excreted renally: up to <strong>19% free unchanged drug</strong>, 50% conjugated oxycodone, and 14% conjugated oxymorphone. Systemic clearance is approximately <strong>800 mL/min (11 to 13 mL/kg/min)</strong>. Elimination half-life is <strong>3.0 hours (immediate-release) to 4.5 hours (controlled-release)</strong>. Dose reductions are required in renal and hepatic impairment.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>CNS &amp; Respiratory:</em> Sedation, drowsiness, miosis, suppression of cough reflex, and dose-dependent respiratory depression. High doses can provoke muscle tone increases and myoclonus.
                </li>
                <li>
                  <em>Gastrointestinal:</em> Decreased peristalsis, delayed gastric emptying, nausea, and vomiting. Constipation is significantly reduced when administered as the fixed oral combination with naloxone (Targinact), as oral naloxone undergoes &gt;98% first-pass hepatic extraction, neutralizing gut-wall <MathTex tex="\mu" />-receptors locally without entering systemic circulation.
                </li>
                <li>
                  <em>Genitourinary:</em> Increases ureteric, detrusor, and sphincter tone, precipitating urinary retention.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>CYP3A4 Inhibitors (Ketoconazole, Clarithromycin):</em> Block noroxycodone formation, shunting metabolism through CYP2D6 to form elevated concentrations of potent active oxymorphone, increasing sedation and respiratory depression.
                </li>
                <li>
                  <em>Chemical Incompatibility:</em> Prochlorperazine is physically and chemically incompatible with injectable oxycodone in solution. Compatible with midazolam, haloperidol, hyoscine, and metoclopramide.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 7. Methadone */}
      <div id="op-drug-7" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          7. Methadone
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic diphenylpropylamine (diphenylheptylamine) derivative: <MathTex tex="d,l" />-6-dimethylamino-4,4-diphenylheptan-3-one hydrochloride (MW 309 Da). It lacks a ring-fused morphinan nucleus, possessing an acyclic branched aliphatic backbone flanked by two aromatic benzene rings. Administered as a <strong>racemic (50:50) mixture of <MathTex tex="R" />- and <MathTex tex="S" />-enantiomers</strong>.
            </li>
            <li>
              <strong>Receptor Activity:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong><MathTex tex="R" />-methadone (laevorotatory):</strong> Pure, potent <strong><MathTex tex="\mu" />-opioid (MOP) agonist</strong> with <strong>10 to 50 times the analgesic potency of <MathTex tex="S" />-methadone</strong>.
                </li>
                <li>
                  <strong><MathTex tex="S" />-methadone (dextrorotatory):</strong> Exhibits negligible opioid activity but acts as a <strong>non-competitive antagonist at the NMDA receptor</strong> and inhibits presynaptic reuptake of serotonin (5-HT) and noradrenaline.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Available as oral tablets (5 mg, contains lactose excipient), oral solution (1 mg/mL, 5 mg/mL, 10 mg/mL, 20 mg/mL sugar-free or flavored), and parenteral solution for injection (10 mg/mL and 50 mg/mL, preserved with <strong>chlorobutanol</strong>).
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Maintenance in Opioid Dependence:</em> Initial oral dose of <strong>20 to 30 mg once daily</strong>, titrated upward cautiously by 5–10 mg increments every few days to a typical maintenance of <strong>60 to 120 mg daily</strong>.
                </li>
                <li>
                  <em>Chronic &amp; Neuropathic Pain:</em> Initial dose in opioid-naive patients is <strong>2.5 mg orally every 8 to 12 hours</strong>.
                </li>
                <li>
                  <em>The &apos;Ad Libitum&apos; Rotation Protocol:</em> When converting from high-dose opioids, the prior opioid is stopped on day 1 and replaced with methadone <strong>10% of 24-hour Oral Morphine Equivalent (OME) prescribed 3-hourly PRN</strong> (maximum 30 mg/dose); on day 6, average consumption over days 4 and 5 is halved to establish the 12-hourly maintenance dose.
                </li>
                <li>
                  <em>Intravenous Dosing:</em> Indicated only when enteral absorption is unavailable; dose is calculated at a <strong>5:1 conversion from OME</strong>.
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> <strong>NOT RECOMMENDED</strong> due to erratic tissue accumulation and life-threatening delayed toxicity.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Highly efficient oral absorption with low first-pass hepatic clearance, conferring a <strong>high oral bioavailability of 75% to 80% (range 35–100%)</strong>. Peak plasma concentrations occur between <strong>1 and 5 hours</strong>.
            </li>
            <li>
              <strong>Distribution:</strong> High lipophilicity and large volume of distribution (<strong><MathTex tex="V_d = 4.0\text{ to }5.0\text{ L/kg}" /></strong>). Extensively bound (<strong>89% to 90%</strong>) to plasma proteins, predominantly <strong><MathTex tex="\alpha_1" />-acid glycoprotein (AAG)</strong> and albumin. Accumulates extensively in tissue reservoirs (liver, lungs, muscle, adipose), slowly leeching back into plasma to sustain steady-state levels.
            </li>
            <li>
              <strong>Metabolism:</strong> Biotransformed hepatically via <strong>CYP3A4, CYP2B6, and CYP2D6-mediated <MathTex tex="N" />-demethylation</strong> to inactive pyrrolidine metabolites: <strong>EDDP</strong> (2-ethylidene-1,5-dimethyl-3,3-diphenylpyrrolidine) and <strong>EMDP</strong> (2-ethyl-5-methyl-3,3-diphenyl-1-pyrroline).
            </li>
            <li>
              <strong>Elimination:</strong> Biliary/faecal excretion accounts for 20% to 50%; renal excretion accounts for <strong>15% to 40% (as unchanged drug and EDDP)</strong>. Renal clearance of free methadone increases substantially in acidic urine (pH &lt;6.0) due to ion trapping.
            </li>
            <li>
              <em>Half-Life &amp; Safety in Renal Disease:</em> Elimination half-life is remarkably prolonged and variable: <strong>18 to 36 hours (range 15 to 120 hours)</strong>. Because biliary clearance compensates in renal impairment, <strong>methadone is one of the safest opioids in end-stage renal disease (ESRD)</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Cardiovascular (hERG Channel Blockade):</em> <strong>Dose-dependent QTc interval prolongation and Torsades de Pointes (TdP)</strong>, mediated by blocking cardiac <strong>human ether-à-go-go-related gene (hERG)</strong> voltage-gated potassium channels. Risk is elevated at doses &gt;100 mg/day and augmented by the parenteral preservative <strong>chlorobutanol</strong>.
                </li>
                <li>
                  <em>Respiratory:</em> Severe, insidious ventilatory depression; because analgesia lasts 6–8 hours but elimination half-life exceeds 24–36 hours, repeated dosing causes drug accumulation and fatal nocturnal apnea.
                </li>
                <li>
                  <em>CNS:</em> Produces less euphoria and sedation than morphine, making it suitable for ambulatory weaning.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>CYP Inducers (Rifampicin, Carbamazepine, Phenytoin):</em> Accelerate clearance, precipitating acute withdrawal.
                </li>
                <li>
                  <em>CYP Inhibitors (Azole antifungals, Macrolides):</em> Impair clearance, precipitating fatal overdose.
                </li>
                <li>
                  <em>QT-Prolonging Drugs:</em> Co-administration with amiodarone, sotalol, haloperidol, or ondansetron synergistically triggers Torsades de Pointes.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 8. Naloxone */}
      <div id="op-drug-8" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          8. Naloxone
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A semisynthetic morphinan derivative; chemically an <strong><MathTex tex="N" />-allyl-substituted derivative of oxymorphone</strong> (17-allyl-4,5<MathTex tex="\alpha" />-epoxy-3,14-dihydroxymorphinan-6-one; MW 327 Da). Substituting the C17 methyl group with an allyl side chain converts the agonist into a competitive antagonist.
            </li>
            <li>
              <strong>Receptor Activity:</strong> <strong>Pure, non-selective competitive antagonist across all classical opioid receptors (<MathTex tex="\mu, \kappa, \delta" />)</strong>, exhibiting highest affinity for the <strong><MathTex tex="\mu" />-MOP receptor</strong>. It possesses <strong>zero intrinsic efficacy (<MathTex tex="\alpha = 0" />)</strong>.
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Available as clear, colourless solutions for injection containing <strong>0.4 mg/mL (400 <MathTex tex="\mu\text{g/mL}" />)</strong> or 0.04 mg/mL ampoules, and concentrated needleless <strong>intranasal sprays (2 to 4 mg)</strong> for community emergency resuscitation.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Postoperative Opioid-Induced Respiratory Depression:</em> Dilute 400 <MathTex tex="\mu\text{g}" /> to 10 mL (40 <MathTex tex="\mu\text{g/mL}" />); titrate <strong>40 to 80 <MathTex tex="\mu\text{g}" /> IV every 2 minutes</strong> until spontaneous ventilation recovers (respiratory rate &gt;10–12/min) without unmasking surgical pain.
                </li>
                <li>
                  <em>Emergency Opioid Overdose:</em> Administer <strong>0.4 to 2.0 mg IV, IM, or SC</strong>, repeated every 2 to 3 minutes up to 10 mg. Alternatively, deliver <strong>2 to 4 mg intranasally</strong>.
                </li>
                <li>
                  <em>Continuous Infusion (To Prevent &ldquo;Re-Narcotization&rdquo;):</em> Calculate two-thirds of the initial effective bolus dose administered per hour (typically <strong>2 to 5 <MathTex tex="\mu\text{g/kg/hour}" /></strong>).
                </li>
                <li>
                  <em>Treatment of Neuraxial Opioid Pruritus:</em> Low-dose IV infusion of <strong>0.25 to 1.0 <MathTex tex="\mu\text{g/kg/hour}" /></strong> alleviates pruritus, nausea, and hypoventilation without reversing spinal analgesia.
                </li>
                <li>
                  <em>Reversal of Clonidine Overdose:</em> High doses (up to 2–4 mg) successfully antagonize clonidine toxicity due to shared central pathways.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Well absorbed across the gastrointestinal tract (~90%), but undergoes massive hepatic first-pass glucuronidation (extraction ratio &gt;0.95), leaving an <strong>oral bioavailability of only ~2%</strong>. Parenteral and intranasal absorption is rapid and complete.
            </li>
            <li>
              <strong>Distribution:</strong> High lipophilicity ensures rapid transit across the blood-brain barrier. Onset of action is <strong>within 1 to 2 minutes intravenously</strong> (and within 3–5 min IM/intranasally). Plasma protein binding is <strong>~50%</strong> (predominantly to albumin). Volume of distribution is <strong>2.0 to 3.0 L/kg</strong>.
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively and rapidly cleared by hepatic <strong>glucuronide conjugation via UGT2B7</strong> to <strong>naloxone-3-glucuronide</strong> (inactive).
            </li>
            <li>
              <strong>Elimination:</strong> Glucuronide metabolites and unchanged drug (&lt;5%) are excreted renally. Systemic clearance is very high (<strong>20 to 30 mL/kg/min</strong>).
            </li>
            <li>
              <em>The &ldquo;Re-Narcotization&rdquo; Danger:</em> The elimination half-life is <strong>60 to 90 minutes</strong>, but its <strong>effective clinical duration of action is only 20 to 40 minutes</strong>. Because long-acting agonists (morphine, methadone, fentanyl patches) persist far longer, patients revived with naloxone can relapse into fatal secondary respiratory arrest.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Catastrophic Adrenergic Surge:</em> Abrupt antagonism of central opioid receptors unleashes massive sympathetic outflow, triggering <strong>severe arterial hypertension, tachycardia, ventricular arrhythmias, myocardial ischemia, and fatal ventricular fibrillation</strong>.
                </li>
                <li>
                  <em>Non-Cardiogenic Pulmonary Edema:</em> Driven by acute adrenergic vasoconstriction shifting systemic blood into the pulmonary circulation, combined with severe negative intrathoracic pressures generated against an obstructed glottis.
                </li>
                <li>
                  <em>Antanalgesia &amp; Acute Withdrawal:</em> Immediately reverses analgesia, precipitating severe pain and violent abstinence syndrome in dependent individuals (agitation, vomiting, abdominal cramps, piloerection).
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Buprenorphine Reversal Resistance:</em> Buprenorphine binds to the MOP receptor with immense affinity and dissociates very slowly; standard naloxone doses fail to reverse buprenorphine toxicity, requiring <strong>massive doses (2 to 10 mg)</strong> or continuous infusions.
                </li>
                <li>
                  <em>Oral Combinations (Suboxone, Targinact, Talwin):</em> Co-formulated orally with buprenorphine, oxycodone, or pentazocine to prevent intravenous abuse; taken orally, naloxone is destroyed by first-pass metabolism, but if crushed and injected, it blocks the opioid effect.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 9. Buprenorphine */}
      <div id="op-drug-9" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          9. Buprenorphine
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A semisynthetic, highly lipophilic thebaine-derived opioid (MW 467 Da) featuring a complex <strong>bridged cyclomorphan/morphinan nucleus with a C17 cyclopropylmethyl group and a tertiary butyl side chain</strong>.
            </li>
            <li>
              <strong>Receptor Activity:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Partial agonist at the <MathTex tex="\mu" />-opioid (MOP) receptor:</strong> Possesses high affinity but low intrinsic activity (<MathTex tex="\alpha < 1.0" />). It exhibits an extremely <strong>slow receptor dissociation rate (<MathTex tex="t_{1/2}^{\text{dissoc}} > 1\text{ hour}" />)</strong>, pseudo-irreversibly occupying the receptor pocket.
                </li>
                <li>
                  <strong>Antagonist at <MathTex tex="\kappa" />-KOP and <MathTex tex="\delta" />-DOP receptors</strong>, with very weak partial agonism at NOP receptors.
                </li>
                <li>
                  Analgesic potency is <strong>25 to 40 times that of morphine</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Sublingual tablets (Temgesic: 200, 400 <MathTex tex="\mu\text{g}" />; Subutex: 2 mg, 8 mg); combined with naloxone as sublingual tablets/films (<strong>Suboxone</strong>: 2/0.5 mg, 8/2 mg); transdermal matrix patches (5, 10, 20 <MathTex tex="\mu\text{g/hr}" /> for 7 days; 35, 52.5, 70 <MathTex tex="\mu\text{g/hr}" /> for 4 days); and parenteral injection solution (<strong>300 <MathTex tex="\mu\text{g/mL}" /></strong>).
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Postoperative / Chronic Pain:</em> Sublingual dose of <strong>200 to 400 <MathTex tex="\mu\text{g}" /> every 6 to 8 hours</strong>; IM or slow IV dose of <strong>300 to 600 <MathTex tex="\mu\text{g}" /></strong>. Transdermal patches applied for chronic pain titrated from <strong>5 to 20 <MathTex tex="\mu\text{g/hr}" /></strong>.
                </li>
                <li>
                  <em>Opioid Dependence Maintenance:</em> Sublingual dose of <strong>8 to 24 mg once daily</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Undergoes near-total hepatic first-pass metabolism if swallowed; <strong>sublingual administration achieves 30% to 55% bioavailability</strong> by absorbing through mucosal capillaries draining into the superior vena cava. Transdermal absorption is slow, reaching peak concentrations after 24 to 60 hours.
            </li>
            <li>
              <strong>Distribution:</strong> Extremely lipophilic; plasma protein binding is <strong>96%</strong> (to <MathTex tex="\alpha" />- and <MathTex tex="\beta" />-globulins). Volume of distribution (<MathTex tex="V_d" />) is large (<strong>2.5 to 3.5 L/kg</strong>).
            </li>
            <li>
              <strong>Metabolism:</strong> Biotransformed in the liver via <strong>CYP3A4-mediated <MathTex tex="N" />-dealkylation</strong> into <strong>norbuprenorphine</strong> (an active metabolite with weak MOP efficacy and respiratory depressant potential), followed by glucuronidation.
            </li>
            <li>
              <strong>Elimination:</strong> Primarily eliminated via the <strong>biliary and faecal route (~70% to 80%)</strong>, with only 10% to 20% excreted renally. Systemic clearance is high (~1,000 mL/min). Elimination half-life is <strong>24 to 48 hours</strong> (driven by slow tissue release and receptor dissociation). <strong>Safe in renal failure</strong> without dose adjustment.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Respiratory:</em> Induces ventilatory depression with a unique <strong>clinical ceiling effect</strong>; beyond a dose threshold (~3 mg IV), further dosing does not worsen hypoventilation.
                </li>
                <li>
                  <em>Precipitated Withdrawal:</em> If administered to a patient maintained on high-dose full agonists (morphine, methadone), buprenorphine&apos;s high affinity allows it to displace the full agonist, while its partial intrinsic activity plunges net intracellular signaling, precipitating <strong>acute opioid withdrawal</strong>.
                </li>
                <li>
                  <em>Sedation, Nausea, and Sweating:</em> Less constipating and less euphoric than full agonists.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Full Agonist Blunting:</em> Patients presenting for emergency surgery on chronic buprenorphine exhibit significant resistance to conventional intraoperative full agonists (fentanyl, morphine); escalating doses of high-affinity agonists (sufentanil) or non-opioid multimodal analgesics (ketamine, dexmedetomidine, regional blocks) are required.
                </li>
                <li>
                  <em>CYP3A4 Modulators:</em> Inhibitors (ketoconazole) elevate buprenorphine levels; inducers (rifampicin) reduce therapeutic efficacy.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </div>

      {/* 10. Pethidine */}
      <div id="op-drug-10" className="scroll-mt-6 space-y-5 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/50 dark:bg-[#171310]/50 p-5 sm:p-6">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F] border-b border-[#D59F0F]/20 pb-2">
          10. Pethidine
        </h5>

        <div className="space-y-2.5">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Introduction
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Structure:</strong> A synthetic 4-phenylpiperidine ethyl ester derivative (ethyl 1-methyl-4-phenylpiperidine-4-carboxylate; MW 247 Da) originally synthesized as an anticholinergic agent. Structurally distinct from morphine, it lacks the phenanthrene rings and contains an ester linkage at C4.
            </li>
            <li>
              <strong>Receptor Activity:</strong> Full agonist at <strong><MathTex tex="\mu" />-opioid (MOP) and <MathTex tex="\kappa" />-opioid (KOP) receptors</strong>. Analgesic potency is <strong>1/10th that of morphine</strong>. Uniquely possesses <strong>local anesthetic activity</strong> (blocks voltage-gated sodium channels) and <strong>atropine-like anticholinergic activity</strong>.
            </li>
            <li>
              <strong>Commercial Preparation:</strong> Presented as 50 mg oral tablets and clear solutions for parenteral injection containing <strong>10 mg/mL and 50 mg/mL</strong> pethidine hydrochloride.
            </li>
            <li>
              <strong>Usage and Dose:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Acute Analgesia &amp; Labor:</em> Oral dose of <strong>50 to 150 mg 4-hourly</strong>; IM or slow IV dose of <strong>25 to 100 mg (0.5 to 1.0 mg/kg) every 2 to 3 hours</strong>.
                </li>
                <li>
                  <em>Postoperative Shivering:</em> Low-dose IV bolus of <strong>12.5 to 25 mg</strong> acts via <MathTex tex="\kappa" />-opioid and <MathTex tex="\alpha_{2B}" />-adrenoceptor agonism to terminate shivering.
                </li>
                <li>
                  <em>Neuraxial Dosing:</em>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Intrathecal (Spinal):</strong> <strong>25 to 50 mg (0.5 to 1.0 mg/kg)</strong> of preservative-free pethidine is the <strong>only opioid capable of functioning as a sole agent for surgical spinal anesthesia</strong>, producing sensory and motor block via intrinsic sodium channel inhibition.
                    </li>
                    <li>
                      <strong>Epidural:</strong> <strong>25 to 50 mg</strong>.
                    </li>
                  </ul>
                </li>
                <li>
                  <em>Patient-Controlled Analgesia (IV-PCA):</em> <strong>CONTRAINDICATED / RIGOROUSLY DISCOURAGED</strong> due to rapid accumulation of toxic norpethidine.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacokinetics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Absorption:</strong> Oral bioavailability is <strong>45% to 75% (mean ~50%)</strong> due to first-pass hepatic extraction. Intramuscular absorption is variable, with erratic peak levels.
            </li>
            <li>
              <strong>Distribution:</strong> Moderately lipophilic (octanol:water partition coefficient of <strong>32 to 39</strong>). <MathTex tex="\text{p}K_a" /> is 8.5; <strong>~7% is unionized at pH 7.4</strong>. Plasma protein binding is <strong>50% to 70%</strong> (to AAG and albumin). Volume of distribution (<MathTex tex="V_d" />) is <strong>3.5 to 5.3 L/kg</strong>. Crosses the placenta freely (cord:maternal blood ratio 0.75–0.90).
            </li>
            <li>
              <strong>Metabolism:</strong> Extensively biotransformed in the liver via two distinct pathways:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Hydrolysis by liver esterases to inactive <strong>pethidinic acid</strong> (~50%).
                </li>
                <li>
                  Hepatic <MathTex tex="N" />-demethylation via CYP2B6, CYP3A4, and CYP2C19 to <strong>norpethidine (normeperidine, ~50%)</strong>.
                </li>
                <li>
                  <em>Norpethidine Toxicity:</em> Norpethidine possesses half the analgesic potency of pethidine but <strong>twice the proconvulsant neurotoxic potential</strong>. Its elimination half-life is <strong>14 to 21 hours (extending to 35 hours in renal failure)</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Elimination:</strong> Renally excreted as polar conjugates and unchanged drug (1% to 25%, depending on urinary pH). Systemic clearance is <strong>12 to 22 mL/kg/min</strong>. Elimination half-life of parent pethidine is <strong>2.4 to 7.0 hours</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-2.5 pt-2 border-t border-[#D59F0F]/15">
          <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Pharmacodynamics
          </h6>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Neurotoxicity:</em> Norpethidine accumulation provokes central irritability, tremors, twitches, <strong>myoclonus, hallucinations, and grand mal seizures</strong>. <strong>Seizures are NOT reversed by naloxone and can be worsened</strong>.
                </li>
                <li>
                  <em>Anticholinergic Profile:</em> Unlike other opioids, pethidine causes <strong>mydriasis (or blunts miosis), dry mouth, and tachycardia</strong> due to its atropine-like structure.
                </li>
                <li>
                  <em>Cardiovascular:</em> Orthostatic hypotension due to combined peripheral histamine release and <MathTex tex="\alpha" />-adrenergic blockade.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Fatal Interaction with Monoamine Oxidase Inhibitors (MAOIs - Phenelzine, Tranylcypromine, Selegiline):</em>
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <strong>Type I (Excitatory) Reaction:</strong> Pethidine blocks neuronal <strong>serotonin (5-HT) reuptake</strong>; co-administration with MAOIs (which block serotonin catabolism) unleashes <strong>lethal Serotonin Toxicity / Syndrome</strong> characterized by hyperpyrexia (up to 42°C), severe agitation, muscle rigidity, labile blood pressure, convulsions, and cardiovascular collapse.
                    </li>
                    <li>
                      <strong>Type II (Depressive) Reaction:</strong> Hepatic microsomal enzyme inhibition by MAOIs blocks pethidine metabolism, causing severe narcosis, coma, and apnea.
                    </li>
                    <li>
                      <em>Examiner Rule:</em> <strong>Pethidine is absolutely contraindicated in patients taking MAOIs</strong>.
                    </li>
                  </ul>
                </li>
              </ul>
            </li>
            <li>
              <strong>The Pharmacological &ldquo;Margin of Safety&rdquo; (Therapeutic Corridor):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  In clinical pharmacology, the <strong>margin of safety</strong> (therapeutic index / window) defines the relationship between the <strong>Minimum Effective Analgesic Concentration (MEAC)</strong> and the <strong>Minimum Toxic Concentration (MTC)</strong> in the plasma concentration-time curve.
                </li>
                <li>
                  For pethidine, the MEAC is ~0.7 <MathTex tex="\mu\text{g/mL}" />. However, the therapeutic margin between analgesia and neurotoxicity is exceedingly narrow; small increments in dosage, repetitive dosing, or minor decrements in renal function rapidly push norpethidine concentrations past the convulsive threshold, giving pethidine the <strong>narrowest, most precarious margin of safety among clinical opioids</strong>.
                </li>
              </ul>
            </li>
          </ul>

          {/* Pethidine M-A-O-I Mnemonic Box */}
          <div className="mt-3 p-4 sm:p-5 rounded-xl border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] space-y-2">
            <p className="font-semibold text-[#D59F0F]">
              Pethidine Toxicity Warnings: &ldquo;M-A-O-I&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1">
              <li>
                <strong>M</strong> – <strong>M</strong>AOI lethal interaction (Serotonin Syndrome / hyperpyrexia).
              </li>
              <li>
                <strong>A</strong> – <strong>A</strong>nticholinergic actions (tachycardia, dry mouth, mydriasis).
              </li>
              <li>
                <strong>O</strong> – <strong>O</strong>ff-limits in renal failure (norpethidine accumulation).
              </li>
              <li>
                <strong>I</strong> – <strong>I</strong>ntractable seizures (norpethidine-induced convulsions are refractory to naloxone).
              </li>
            </ul>
          </div>
        </div>
      </div>

      {/* 11. Master Comparative Opioids Pharmacology Matrix */}
      <div id="op-drug-matrix" className="scroll-mt-6 space-y-4 pt-2">
        <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
          11. Master Comparative Opioids Pharmacology Matrix
        </h5>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full min-w-[1220px] text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3 font-semibold">Pharmacological Parameter</th>
                <th className="p-3 font-semibold">Morphine</th>
                <th className="p-3 font-semibold">Fentanyl</th>
                <th className="p-3 font-semibold">Tramadol</th>
                <th className="p-3 font-semibold">Alfentanil</th>
                <th className="p-3 font-semibold">Remifentanil</th>
                <th className="p-3 font-semibold">Oxycodone</th>
                <th className="p-3 font-semibold">Methadone</th>
                <th className="p-3 font-semibold">Naloxone</th>
                <th className="p-3 font-semibold">Buprenorphine</th>
                <th className="p-3 font-semibold">Pethidine</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/60 dark:bg-[#171310]/60 align-top">
              <tr>
                <td className="p-3 font-semibold">Origin &amp; Chemical Class</td>
                <td className="p-3">Natural phenanthrene</td>
                <td className="p-3">Synthetic phenylpiperidine</td>
                <td className="p-3">Synthetic cyclohexanol</td>
                <td className="p-3">Synthetic phenylpiperidine</td>
                <td className="p-3">Synthetic phenylpiperidine ester</td>
                <td className="p-3">Semisynthetic thebaine derivative</td>
                <td className="p-3">Synthetic diphenylpropylamine</td>
                <td className="p-3">Semisynthetic oxymorphone derivative</td>
                <td className="p-3">Semisynthetic thebaine derivative</td>
                <td className="p-3">Synthetic phenylpiperidine</td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Receptor Selectivity &amp; Intrinsic Efficacy</td>
                <td className="p-3">
                  Pure full agonist: <strong>MOP</strong> (<MathTex tex="\mu_1, \mu_2" />) <MathTex tex=">" /> KOP, DOP
                </td>
                <td className="p-3">
                  Pure full agonist: highly selective <strong>MOP</strong>
                </td>
                <td className="p-3">
                  Weak <strong>MOP</strong> agonist (<MathTex tex="M_1" />); inhibits <strong>5-HT &amp; NA</strong> reuptake
                </td>
                <td className="p-3">
                  Pure full agonist: highly selective <strong>MOP</strong>
                </td>
                <td className="p-3">
                  Pure full agonist: highly selective <strong>MOP</strong>
                </td>
                <td className="p-3">
                  Pure full agonist: <strong>MOP</strong> <MathTex tex=">" /> KOP, DOP
                </td>
                <td className="p-3">
                  Full agonist: <strong>MOP</strong>; non-competitive <strong>NMDA antagonist</strong>
                </td>
                <td className="p-3">
                  <strong>Pure competitive antagonist</strong>: MOP, KOP, DOP (<MathTex tex="\alpha = 0" />)
                </td>
                <td className="p-3">
                  <strong>Partial agonist</strong>: MOP; <strong>Antagonist</strong>: KOP, DOP
                </td>
                <td className="p-3">
                  Full agonist: <strong>MOP and KOP</strong>; local anesthetic Na⁺ blocker
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Relative Analgesic Potency (vs. IV Morphine)</td>
                <td className="p-3">
                  <strong>1.0 (Baseline)</strong>
                </td>
                <td className="p-3">
                  <strong>75–125x</strong>
                </td>
                <td className="p-3">
                  <strong>0.1–0.2x (1/10th–1/5th)</strong>
                </td>
                <td className="p-3">
                  <strong>10–20x</strong>
                </td>
                <td className="p-3">
                  <strong>100–200x</strong>
                </td>
                <td className="p-3">
                  <strong>1.5–2.0x (PO)</strong>
                </td>
                <td className="p-3">
                  <strong>4–10x (variable)</strong>
                </td>
                <td className="p-3">
                  <strong>0 (Antagonist)</strong>
                </td>
                <td className="p-3">
                  <strong>25–40x</strong>
                </td>
                <td className="p-3">
                  <strong>0.1x (1/10th)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">
                  <MathTex tex="\text{p}K_a" /> &amp; % Unionized at pH 7.4
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.08" />; <strong>23% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.4" />; <strong>8.5–9% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 9.41" />; <strong>~1% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 6.5" />; <strong>89–90% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 7.1" />; <strong>58–68% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.5" />; <strong>&lt;10% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.6" />; <strong>~6% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 7.9" />; <strong>~25% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.24" />; <strong>~15% unionized</strong>
                </td>
                <td className="p-3">
                  <MathTex tex="\text{p}K_a = 8.5" />; <strong>~7% unionized</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Lipid Solubility (Octanol:Water Ratio)</td>
                <td className="p-3">
                  <strong>1.0 (Hydrophilic)</strong>
                </td>
                <td className="p-3">
                  <strong>717–955 (Extreme)</strong>
                </td>
                <td className="p-3">Lipophilic</td>
                <td className="p-3">
                  <strong>128 (Moderate)</strong>
                </td>
                <td className="p-3">
                  <strong>18–50 (Moderate)</strong>
                </td>
                <td className="p-3">Intermediate</td>
                <td className="p-3">
                  <strong>116 (High)</strong>
                </td>
                <td className="p-3">High</td>
                <td className="p-3">
                  <strong>Extremely high</strong>
                </td>
                <td className="p-3">
                  <strong>32–39 (Moderate)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Plasma Protein Binding (%)</td>
                <td className="p-3">
                  <strong>20–35%</strong> (Albumin)
                </td>
                <td className="p-3">
                  <strong>81–84%</strong> (Albumin/AAG)
                </td>
                <td className="p-3">
                  <strong>~20%</strong> (Albumin)
                </td>
                <td className="p-3">
                  <strong>85–92%</strong> (AAG)
                </td>
                <td className="p-3">
                  <strong>70%</strong> (AAG)
                </td>
                <td className="p-3">
                  <strong>40–45%</strong> (Albumin)
                </td>
                <td className="p-3">
                  <strong>89–90%</strong> (AAG/Albumin)
                </td>
                <td className="p-3">
                  <strong>~50%</strong> (Albumin)
                </td>
                <td className="p-3">
                  <strong>96%</strong> (<MathTex tex="\alpha/\beta" />-globulins)
                </td>
                <td className="p-3">
                  <strong>50–70%</strong> (Albumin/AAG)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">
                  Volume of Distribution (<MathTex tex="V_d" />)
                </td>
                <td className="p-3">
                  <strong>3.0–4.7 L/kg</strong>
                </td>
                <td className="p-3">
                  <strong>3.0–4.0 L/kg</strong>
                </td>
                <td className="p-3">
                  <strong>2.9–4.4 L/kg (~300 L)</strong>
                </td>
                <td className="p-3">
                  <strong>0.6–0.8 L/kg (Small)</strong>
                </td>
                <td className="p-3">
                  <strong>0.3–0.4 L/kg (Small)</strong>
                </td>
                <td className="p-3">
                  <strong>2.0–5.0 L/kg</strong>
                </td>
                <td className="p-3">
                  <strong>4.0–5.0 L/kg (Huge)</strong>
                </td>
                <td className="p-3">
                  <strong>2.0–3.0 L/kg</strong>
                </td>
                <td className="p-3">
                  <strong>2.5–3.5 L/kg</strong>
                </td>
                <td className="p-3">
                  <strong>3.5–5.3 L/kg</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">
                  Effect-Site Equilibration (<MathTex tex="t_{1/2}k_{e0}" />)
                </td>
                <td className="p-3">
                  <strong>15–30 minutes</strong>
                </td>
                <td className="p-3">
                  <strong>3.6–6.8 minutes</strong>
                </td>
                <td className="p-3">Peak 1–2 hours (PO)</td>
                <td className="p-3">
                  <strong>1.1–1.4 minutes (Ultra-fast)</strong>
                </td>
                <td className="p-3">
                  <strong>1.1 minutes (Ultra-fast)</strong>
                </td>
                <td className="p-3">
                  <strong>5–10 minutes</strong>
                </td>
                <td className="p-3">
                  <strong>1–2 hours</strong>
                </td>
                <td className="p-3">
                  <strong>1–2 minutes</strong>
                </td>
                <td className="p-3">Slow (delayed offset)</td>
                <td className="p-3">
                  <strong>5–10 minutes</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">
                  Oral Bioavailability (<MathTex tex="F" />)
                </td>
                <td className="p-3">
                  <strong>15–30%</strong> (High 1st pass)
                </td>
                <td className="p-3">
                  <strong>30–33%</strong> (Transmucosal: 50%)
                </td>
                <td className="p-3">
                  <strong>68–70%</strong> (1st dose); <strong>&gt;90%</strong> (chronic)
                </td>
                <td className="p-3">Negligible (IV only)</td>
                <td className="p-3">Inactive (plasma/gut esterases)</td>
                <td className="p-3">
                  <strong>60–87% (High)</strong>
                </td>
                <td className="p-3">
                  <strong>75–80% (High)</strong>
                </td>
                <td className="p-3">
                  <strong>~2% (Massive 1st pass)</strong>
                </td>
                <td className="p-3">
                  <strong>30–55% (Sublingual)</strong>
                </td>
                <td className="p-3">
                  <strong>45–75% (~50%)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Metabolic Pathways &amp; Active Metabolites</td>
                <td className="p-3">
                  Hepatic UGT2B7 <MathTex tex="\rightarrow" /> <strong>M6G (Active 13x)</strong> &amp; M3G (neurotoxic)
                </td>
                <td className="p-3">
                  Hepatic CYP3A4 <MathTex tex="\rightarrow" /> Norfentanyl (inactive)
                </td>
                <td className="p-3">
                  Hepatic CYP2D6 <MathTex tex="\rightarrow" /> <strong><MathTex tex="M_1" /> (active)</strong>; CYP3A4/2B6 <MathTex tex="\rightarrow" /> <MathTex tex="M_2" /> (inactive)
                </td>
                <td className="p-3">
                  Hepatic CYP3A4 <MathTex tex="\rightarrow" /> Noralfentanil (inactive)
                </td>
                <td className="p-3">
                  <strong>Non-specific blood/tissue esterases</strong> <MathTex tex="\rightarrow" /> GI-90291 (inactive)
                </td>
                <td className="p-3">
                  Hepatic CYP3A4 (noroxycodone) &amp; CYP2D6 (<strong>oxymorphone active</strong>)
                </td>
                <td className="p-3">
                  Hepatic CYP3A4, 2B6 <MathTex tex="\rightarrow" /> EDDP &amp; EMDP (inactive)
                </td>
                <td className="p-3">
                  Hepatic glucuronidation <MathTex tex="\rightarrow" /> Naloxone-3-glucuronide
                </td>
                <td className="p-3">
                  Hepatic CYP3A4 <MathTex tex="\rightarrow" /> Norbuprenorphine (active)
                </td>
                <td className="p-3">
                  Hepatic esterases &amp; CYP <MathTex tex="\rightarrow" /> <strong>Norpethidine (proconvulsant)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">
                  Elimination Half-Life (<MathTex tex="t_{1/2}\beta" />)
                </td>
                <td className="p-3">
                  <strong>1.7–3.3 hours</strong>
                </td>
                <td className="p-3">
                  <strong>3.1–6.6 hours</strong>
                </td>
                <td className="p-3">
                  <strong>5–6 hours</strong> (<MathTex tex="M_1" /> 7–9 h)
                </td>
                <td className="p-3">
                  <strong>1.4–1.6 hours</strong>
                </td>
                <td className="p-3">
                  <strong>8–10 minutes</strong> (context-insensitive)
                </td>
                <td className="p-3">
                  <strong>3.0–4.5 hours</strong>
                </td>
                <td className="p-3">
                  <strong>18–36 hours (15–120 h)</strong>
                </td>
                <td className="p-3">
                  <strong>60–90 minutes (action 20–40 min)</strong>
                </td>
                <td className="p-3">
                  <strong>24–48 hours</strong>
                </td>
                <td className="p-3">
                  <strong>2.4–7.0 hours</strong> (norpethidine 15–35 h)
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Behavior in Severe Renal Impairment</td>
                <td className="p-3">
                  <strong>Severe accumulation of M6G / M3G</strong>; avoid or reduce
                </td>
                <td className="p-3">Safe for single doses; no toxic active metabolites</td>
                <td className="p-3">
                  <strong>Contraindicated in ESRD</strong> (<MathTex tex="t_{1/2}" /> doubles)
                </td>
                <td className="p-3">Safe; clearance unaltered</td>
                <td className="p-3">
                  <strong>Completely safe</strong>; parent drug clears normally
                </td>
                <td className="p-3">Dose reduction required; metabolites accumulate</td>
                <td className="p-3">
                  <strong>Safest opioid in ESRD</strong> (biliary compensation)
                </td>
                <td className="p-3">Safe</td>
                <td className="p-3">
                  <strong>Completely safe</strong> (fecal/biliary excretion)
                </td>
                <td className="p-3">
                  <strong>ABSOLUTELY CONTRAINDICATED</strong>; fatal seizures
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Histamine Release &amp; Hemodynamics</td>
                <td className="p-3">
                  <strong>High histamine release</strong>; vasodilation &amp; hypotension
                </td>
                <td className="p-3">Zero histamine release; vagal bradycardia</td>
                <td className="p-3">Minimal haemodynamic effect; diaphoresis</td>
                <td className="p-3">Zero histamine release; bradycardia</td>
                <td className="p-3">Zero histamine; profound vagal bradycardia</td>
                <td className="p-3">Minimal histamine release</td>
                <td className="p-3">
                  Zero histamine; <strong>hERG blockade &amp; QTc prolongation</strong>
                </td>
                <td className="p-3">Massive sympathetic surge; pulmonary edema</td>
                <td className="p-3">Minimal cardiovascular effects</td>
                <td className="p-3">
                  <strong>Histamine release</strong>; anticholinergic <strong>tachycardia</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3 font-semibold">Licensed Neuraxial Use &amp; PCA Suitability</td>
                <td className="p-3">
                  <strong>Gold standard</strong>: IT (0.1–0.3 mg), Epidural (1–5 mg); PCA (1–2 mg)
                </td>
                <td className="p-3">
                  IT (10–25 <MathTex tex="\mu\text{g}" />), Epidural (25–100 <MathTex tex="\mu\text{g}" />); PCA (20–50 <MathTex tex="\mu\text{g}" />)
                </td>
                <td className="p-3">Not licensed neuraxially; 2nd-line PCA (10–20 mg, high PONV)</td>
                <td className="p-3">Not used neuraxially; PCA rarely used</td>
                <td className="p-3">
                  <strong>CONTRAINDICATED NEURAXIALLY (glycine)</strong>; Labor PCA
                </td>
                <td className="p-3">Not licensed neuraxially; PCA (1 mg bolus)</td>
                <td className="p-3">
                  Not used neuraxially; <strong>PCA contraindicated</strong>
                </td>
                <td className="p-3">
                  Alleviates IT pruritus (infusion 0.25–1 <MathTex tex="\mu\text{g/kg/h}" />)
                </td>
                <td className="p-3">Sublingual/Transdermal only; not used in PCA</td>
                <td className="p-3">
                  Sole IT spinal agent (25–50 mg); <strong>PCA contraindicated</strong>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}
