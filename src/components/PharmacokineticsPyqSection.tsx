import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

function MathTex({ tex, display = false }: { tex: string; display?: boolean }) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: display,
    });
  }, [tex, display]);

  return <span ref={ref} className={display ? 'block overflow-x-auto my-2' : 'inline-block'} />;
}

interface PyqItem {
  id: string;
  title: string;
  marksAllocated: React.ReactNode;
  questionContent: React.ReactNode;
  performance: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'pk-pyq-oct-2013-q1',
    title: '1. October 2013 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Explain zero and first order kinetics by using examples. <em>(6 marks)</em>
        </p>
        <p>
          b) Discuss the pharmacokinetics of drugs administered via the rectal route. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>51% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Kinetic Order Definitions and Graphical Differentiation (Part a):
          </strong>{' '}
          Candidates were expected to define first-order (linear) kinetics, where the rate of drug elimination is directly proportional to plasma drug concentration (constant fraction cleared per unit time), and zero-order (saturation / non-linear) kinetics, where a constant absolute amount of drug is cleared per unit time because elimination pathways or enzyme capacities are saturated.
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Critical Takeaways:</em> First-order kinetics transitions to zero-order at suprasaturation doses, and zero-order processes transition back to first-order when concentrations fall below metabolic enzyme saturation thresholds. Marks were awarded for providing properly labeled{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                linear concentration-time curves
              </strong>{' '}
              (exponential decay for first-order; straight decline with constant slope for zero-order) and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                semi-logarithmic concentration-time curves
              </strong>{' '}
              (linear decline for first-order), as well as expressing the exponential mathematical relationship: <MathTex tex="C = C_0 e^{-kt}" />.
            </li>
            <li>
              <em>Clinical Examples:</em> Common examples of zero-order kinetics at therapeutic concentrations include phenytoin, high-dose aspirin/salicylates, and ethanol.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Rectal Route Pharmacokinetics (Part b):
          </strong>{' '}
          Uptake across the rectal mucosa obeys Fick&apos;s law of diffusion.
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Factors Decreasing Absorption:</em> Low absorptive surface area of the rectal ampulla, the presence of solid fecal material acting as a physical barrier, microbial enzymatic degradation by colonic microflora, and premature expulsion due to diarrhea or local irritation.
            </li>
            <li>
              <em>Bioavailability and Systemic Bypass:</em> Bioavailability is erratic and generally lower than oral administration, frequently requiring 2- to 10-fold higher doses. Candidates were expected to detail venous drainage: the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                proximal/superior rectum is drained by the superior rectal (hemorrhoidal) vein into the inferior mesenteric vein and portal system (subject to first-pass hepatic metabolism)
              </strong>
              , whereas the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                distal/lower rectum is drained by the middle and inferior rectal veins into the internal iliac and systemic venous circulation
              </strong>
              , bypassing first-pass hepatic biotransformation by approximately 50%.
            </li>
            <li>
              <em>Clinical Examples:</em> Barbiturates, diazepam, ketamine, midazolam, paracetamol, and diclofenac.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2014-q1',
    title: '2. October 2014 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline, with examples the physicochemical factors affecting drug distribution. <em>(6 marks)</em>
        </p>
        <p>
          b) Discuss the distribution of drugs across the blood brain barrier. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>75% of candidates passed</strong> this question (highest mark: 7.5/10; lowest: 3.0/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Determinants of Distribution (Part a):
          </strong>{' '}
          Full marks required evaluating the fundamental molecular characteristics governing passive transfer across biological membranes:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">molecular weight/size</strong>{' '}
          (small molecules penetrate capillary fenestrations readily, whereas large molecules such as dextran are confined vascularly),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            lipid solubility / partition coefficient
          </strong>
          ,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            degree of ionization (pKa relative to ambient physiological pH 7.4)
          </strong>
          , and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            plasma protein binding affinity
          </strong>{' '}
          (albumin for acidic drugs, <MathTex tex="\alpha_1" />-acid glycoprotein for basic drugs).
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Examiner Warning:</em> Candidates who wasted space discussing regional tissue perfusion rates, Fick&apos;s law of diffusion, or pharmaceutical excipients/formulations earned zero marks because the prompt specifically restricted the scope to <em>physicochemical properties</em> of the drug molecule.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Transfer Across the Blood-Brain Barrier (BBB) (Part b):
          </strong>{' '}
          The BBB features continuous, non-fenestrated brain capillary endothelial cells connected by complex tight junctions (zonula occludens) surrounded by an uninterrupted basement membrane and perivascular astrocyte end-feet.
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Critical Takeaways:</em> For lipophilic compounds, entry into the central nervous system is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">perfusion-limited</strong>{' '}
              (governed directly by cerebral blood flow rather than diffusion barriers). For hydrophilic compounds, transit is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">diffusion-limited</strong>; however, increasing the administered dose/concentration gradient can enhance passage. Candidates rarely mentioned specialized{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                facilitated diffusion and active carrier-mediated transport mechanisms
              </strong>{' '}
              for essential endogenous substrates and structurally related drugs (e.g., L-DOPA via large neutral amino acid transporters).
            </li>
            <li>
              <em>Common Misconception:</em> Several candidates incorrectly stated that hyperosmolar agents like mannitol require a disrupted BBB to exert their dehydrating effect; mannitol depends on an{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">intact BBB</strong> to establish an effective transendothelial osmotic gradient that extracts water from brain parenchyma.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2014-q3',
    title: '3. October 2014 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) How are drugs metabolized in the liver and what factors influence it? <em>(5 marks)</em>
        </p>
        <p>
          b) Outline the effects of liver failure on the pharmacokinetics of drugs. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>61% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Hepatic Metabolic Pathways and Regulators (Part a):
          </strong>{' '}
          Candidates were expected to classify metabolism into Phase I functionalization (oxidation via microsomal CYP450 monooxygenases, reduction, hydrolysis) and Phase II synthetic conjugation reactions (glucuronidation via UDP-glucuronosyltransferases, sulfation, acetylation, glutathione conjugation). Influencing factors include genetic polymorphisms, extremes of age, hepatic blood flow, enzyme induction/inhibition, and plasma protein binding.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Consequences of Hepatic Failure (Part b):
          </strong>{' '}
          Must be structured systematically across ADME:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Absorption:</em> Portal hypertension and congested intestinal mucosa impair passive absorption; delayed gastric emptying alters rate of uptake.
            </li>
            <li>
              <em>Bioavailability:</em> Extensive{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                portosystemic shunting and hepatocyte destruction markedly decrease first-pass hepatic extraction
              </strong>
              , producing profound increases in the oral bioavailability of high-extraction drugs (e.g., morphine, propranolol, labetalol), which can lead to toxicity.
            </li>
            <li>
              <em>Distribution:</em> Hypoalbuminemia decreases plasma protein binding, markedly expanding the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                unbound (free) active drug fraction
              </strong>
              ; concomitant ascites and fluid retention expand extracellular fluid volume, increasing the volume of distribution (<MathTex tex="V_d" />) for hydrophilic drugs.
            </li>
            <li>
              <em>Clearance and Elimination:</em> Impaired CYP450 enzyme synthesis and diminished hepatic blood flow decrease intrinsic clearance, significantly prolonging the elimination half-life of hepatically cleared drugs. Reduced synthesis of plasma pseudocholinesterase (butyrylcholinesterase) prolongs the duration of ester-hydrolyzed drugs like suxamethonium and mivacurium.
            </li>
            <li>
              <em>Dangerous Dosing Misconception:</em> Some candidates reasoned that because total <MathTex tex="V_d" /> increases in cirrhosis, induction doses of lipophilic hypnotics (propofol, thiopentone) should be increased. Examiners warned that this is a dangerous error: reduced protein binding and sluggish circulation cause higher initial free peak plasma concentrations, meaning{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                induction doses must be reduced and titrated slowly to prevent cardiovascular collapse
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2015-q2',
    title: '4. April 2015 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 7 marks, Part b = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) How does the kidney excrete drugs? <em>(7 marks)</em>
        </p>
        <p>
          b) How might chronic renal failure affect drug handling. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>18% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanisms of Normal Renal Drug Elimination (Part a):
          </strong>{' '}
          Full marks required integrating the three core renal processes:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Glomerular Filtration:</em> Passive filtration of unbound, free drug through fenestrated glomerular capillaries. Governed by glomerular filtration rate (GFR), molecular size (freely filtered if molecular weight <MathTex tex="< 5{,}000\text{ Da}" />; restricted above <MathTex tex="60{,}000\text{ Da}" />), electrical charge (cationic &gt; neutral &gt; anionic due to negatively charged basement membrane heparan sulfate), and extent of plasma protein binding.
            </li>
            <li>
              <em>Active Tubular Secretion:</em> Energy-dependent, carrier-mediated active transport taking place in the proximal convoluted tubule via two distinct, saturable organic transport systems: the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Organic Anion Transporting Polypeptide (OATP) system
              </strong>{' '}
              (for acidic drugs like penicillins, cephalosporins, and frusemide) and the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Organic Cation Transport (OCT) system
              </strong>{' '}
              (for basic drugs like morphine and tubocurarine). Because this process strips drugs from plasma proteins, highly protein-bound drugs can still undergo rapid active secretion.
            </li>
            <li>
              <em>Passive Tubular Reabsorption:</em> Primarily non-ionic passive reabsorption in the proximal and distal convoluted tubules. Highly lipid-soluble, un-ionized molecules diffuse back across the tubular epithelium into peritubular capillaries. Dependent on tubular flow rate, drug pKa, and urinary pH (which dictates degree of ionization and underpins the principle of urinary alkalinization / ion trapping for weak acids like salicylates and phenobarbitone).
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Renal Failure Pathophysiology and Drug Handling (Part b):
          </strong>{' '}
          Reduced nephron mass directly blunts GFR and tubular secretion, leading to drug accumulation and prolonged terminal elimination half-lives for water-soluble drugs and active polar metabolites (e.g., morphine-6-glucuronide, normeperidine, pancuronium).
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Protein Binding Changes:</em> Uremic toxins competitively displace acidic drugs from albumin binding sites, and qualitative albumin changes in uremia increase the unbound free drug fraction, demanding reduced maintenance dosing. Expanded extracellular fluid volume increases <MathTex tex="V_d" /> for hydrophilic agents, necessitating standard or larger initial loading doses despite reduced maintenance requirements.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2015-q2',
    title: '5. October 2015 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Discuss how pharmacokinetic and pharmacodynamic properties of drugs are altered with ageing. Give relevant examples. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Only 25% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Age-Related Pharmacokinetic Remodeling:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Absorption:</em> Gastric acidity declines, gastrointestinal mucosal blood flow falls, and gastric emptying slows, but overall passive oral absorption of most drugs remains largely preserved in the healthy elderly. Intramuscular absorption is delayed and erratic due to reduced skeletal muscle perfusion and sarcopenia.
            </li>
            <li>
              <em>Distribution:</em> Total body water decreases by 10–15% while relative body fat increases by 20–40%. Consequently,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                the volume of distribution (<MathTex tex="V_d" />) of hydrophilic drugs (e.g., nondepolarizing muscle relaxants, digoxin, paracetamol) is decreased
              </strong>
              , resulting in higher initial peak plasma concentrations and requiring smaller initial bolus doses. Conversely,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                the <MathTex tex="V_d" /> of lipophilic drugs (e.g., diazepam, thiopentone, volatile agents) is markedly increased
              </strong>
              , which extends their elimination half-life (<MathTex tex="t_{1/2\beta} \propto V_d / \text{Clearance}" />) and prolongs drug action and accumulation upon repeated dosing. Plasma albumin synthesis falls (reducing binding of acidic drugs), whereas <MathTex tex="\alpha_1" />-acid glycoprotein rises (increasing binding of basic drugs).
            </li>
            <li>
              <em>Metabolism:</em> Liver mass decreases by 20–40% and hepatic blood flow declines proportionately (by up to 40–50%). This leads to impaired first-pass metabolism and increased bioavailability of high-extraction drugs. Phase I CYP450 microsomal oxidation reactions are impaired to a much greater degree than Phase II conjugation pathways.
            </li>
            <li>
              <em>Excretion:</em> Renal cortical mass declines; renal blood flow and GFR decrease progressively (creatinine clearance drops approximately 1% per year above 40 years of age). Because serum creatinine generation from declining muscle mass is reduced, serum creatinine levels remain deceptively normal despite marked reductions in renal drug clearance.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Age-Related Pharmacodynamic Sensitivity:
          </strong>{' '}
          Increased target-organ sensitivity across the central nervous system: enhanced receptor sensitivity to <MathTex tex="\text{GABA}_A" /> agonists (reduced induction doses of propofol, etomidate, and benzodiazepines) and increased sensitivity to opioids. In the cardiovascular system, resting vagal tone increases, baroreceptor reflex buffering is blunted, and <MathTex tex="\beta" />-adrenoceptor density and intracellular adenylyl cyclase coupling decline (reduced sensitivity to <MathTex tex="\beta" />-agonists and <MathTex tex="\beta" />-blockers).
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2016-q1',
    title: '6. April 2016 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 7 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define bioavailability and how it is measured? <em>(3 marks)</em>
        </p>
        <p>
          b) With regards to the oral route, describe factors that determine the drug fraction reaching systemic circulation. <em>(7 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>47% of candidates passed</strong> this question (highest mark: 8.25/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Bioavailability Definition and Quantification (Part a):
          </strong>{' '}
          Defined as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the fraction (or percentage) of an administered dose of unchanged drug that reaches the systemic circulation relative to an identical intravenous dose
          </strong>
          .
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Mathematical Derivation:</em> It is determined by comparing the area under the plasma concentration-time curve (AUC) obtained following extravascular administration against an identical intravenous dose:
              <MathTex tex="\text{Bioavailability } (F) = \frac{\text{AUC}_{\text{oral}} \times \text{Dose}_{\text{IV}}}{\text{AUC}_{\text{IV}} \times \text{Dose}_{\text{oral}}}" display />
              Candidates lost marks by defining bioavailability as an &ldquo;absolute amount&rdquo; or &ldquo;plasma concentration&rdquo; rather than a dimensionless fraction or ratio.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Systemic Oral Drug Fraction (Part b):
          </strong>{' '}
          Must be categorized systematically into:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Physicochemical Drug Characteristics:</em> Molecular size (molecules <MathTex tex="< 1{,}000\text{ Da}" /> diffuse readily), lipid solubility, and pKa. The Henderson-Hasselbalch principle dictates that only un-ionized molecules cross the gastrointestinal lipid bilayer; weak acids (aspirin, pKa 3.5) remain un-ionized in acidic gastric juice (pH 1.5–2.0) and are readily absorbed through gastric mucosa, whereas weak bases (propranolol) are ionized in the stomach and absorbed primarily in the alkaline duodenum.
            </li>
            <li>
              <em>Pharmaceutical Formulation:</em> Disintegration and dissolution rates; liquid preparations are absorbed faster than solid compressed tablets, granules, or enteric-coated preparations designed to resist gastric degradation.
            </li>
            <li>
              <em>Physicochemical Intraluminal Interactions:</em> Chelation with polyvalent cations (e.g., tetracycline complexing with calcium in dairy or magnesium/aluminum in antacids, forming insoluble non-absorbable chelates), degradation by luminal acid or bacterial microflora.
            </li>
            <li>
              <em>First-Pass Biological Clearance:</em> Biotransformation within enterocyte walls (e.g., by gut-wall CYP3A4) and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                presystemic hepatic first-pass metabolism
              </strong>{' '}
              via the portal vein before reaching the inferior vena cava.
            </li>
            <li>
              <em>Patient Characteristics:</em> Gastrointestinal motility and gastric emptying rate (delayed emptying slows the transit of basic drugs to their primary absorptive site in the small intestine), surface area of the small intestine (blunted in malabsorption syndromes such as celiac disease), and mesenteric splanchnic perfusion.
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2016-q2',
    title: '7. October 2016 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Describe the three-compartment pharmacokinetic model related to the administration of propofol:</p>
        <p>
          a) following a single intravenous bolus. <em>(4 marks)</em>
        </p>
        <p>
          b) in a target-controlled infusion (TCI). <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>29.9% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Bolus Decay Kinetics Across Three Compartments (Part a):
          </strong>{' '}
          Candidates were required to draw and describe the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            semi-logarithmic plasma concentration-time curve
          </strong>{' '}
          exhibiting three distinct exponential clearance phases:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Phase 1 (Rapid distribution phase, <MathTex tex="t_{1/2\alpha} \approx 2\text{–}4\text{ min}" />):</em> Rapid mixing in the central blood compartment (<MathTex tex="V_1" />) and distribution into highly perfused vessel-rich group (VRG) tissues (brain, heart, liver), terminating clinical hypnosis within 3 to 8 minutes.
            </li>
            <li>
              <em>Phase 2 (Slow distribution phase, <MathTex tex="t_{1/2\beta} \approx 30\text{–}60\text{ min}" />):</em> Redistribution into muscle and viscera (intermediate compartment, <MathTex tex="V_2" />) and deep adipose tissue (<MathTex tex="V_3" />), balanced with ongoing hepatic and extrahepatic metabolic clearance.
            </li>
            <li>
              <em>Phase 3 (Terminal elimination phase, <MathTex tex="t_{1/2\gamma} \approx 4\text{–}12\text{ hours}" />):</em> Slow return of drug from poorly perfused peripheral adipose stores back into the central compartment for irreversible systemic clearance.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetics of Target-Controlled Infusion (Part b):
          </strong>{' '}
          Requires detailing the BET (Bolus, Elimination, Transfer) delivery algorithm:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Loading Dose (Bolus):</em> Calculated to fill the central compartment volume: <MathTex tex="\text{Loading Dose} = C_t \times V_1" /> (where <MathTex tex="C_t" /> is the target plasma concentration). Candidates were penalized for stating that the loading dose maintains steady-state plasma concentrations.
            </li>
            <li>
              <em>Maintenance Infusion Rate:</em> Dynamically adjusted to balance the sum of irreversible metabolic elimination from <MathTex tex="V_1" /> plus net intercompartmental clearance (distribution) into peripheral compartments (<MathTex tex="V_2, V_3" />). As peripheral compartments equilibrate and saturate over time, the required maintenance infusion rate declines exponentially toward the steady-state elimination clearance rate.
            </li>
            <li>
              <em>Model Attributes &amp; Context-Sensitive Half-Time:</em> Candidates were expected to contrast the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Marsh model</strong> (covariate: total body weight) with the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Schneider model</strong> (covariates: age, weight, height, gender; fixed <MathTex tex="V_1 = 4.27\text{ L}" />) and explain that propofol&apos;s relatively short{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                context-sensitive half-time (CSHT)
              </strong>
              —remaining under 40 minutes for infusions up to 8 hours—underpins its suitability for TCI.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2017-q1a',
    title: '8. April 2017 — Question 1 (Part a)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part b evaluated Propofol as an ICU sedative for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        a) Define context-sensitive half-time (CSHT) and elimination half-life. Describe their determinants with the aid of diagrams. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>51.5% of candidates passed</strong> Question 1 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Precise Definition of CSHT:
          </strong>{' '}
          Context-sensitive half-time is{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the time required for the plasma (or effect-site) drug concentration to decrease by 50% after stopping an intravenous infusion of a specified duration (&ldquo;the context&rdquo;)
          </strong>
          .
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Common Misconception:</em> Many candidates incorrectly claimed that steady-state equilibrium must be reached before CSHT applies. Examiners stressed that CSHT applies to an infusion of <em>any</em> specified duration, regardless of whether steady state has been attained.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Elimination Half-Life Definition:
          </strong>{' '}
          The time taken for the plasma drug concentration to decrease by 50% during the terminal elimination phase of a multi-compartment model or after pseudo-distribution equilibrium has been reached. Expressed as:
          <MathTex tex="t_{1/2\beta} = \frac{\ln(2) \times V_{ss}}{\text{Clearance}} = \frac{0.693 \times V_{ss}}{\text{Clearance}}" display />
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comparative Graphical Representation:
          </strong>{' '}
          Candidates were required to plot a diagram of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Infusion Duration (hours) on the X-axis against Context-Sensitive Half-Time (minutes) on the Y-axis
          </strong>
          , contrasting:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Remifentanil:</em> Flat, context-insensitive profile (~3–5 minutes regardless of infusion duration) due to rapid, non-saturable hydrolysis by blood and tissue non-specific esterases.
            </li>
            <li>
              <em>Propofol:</em> Moderate rise that plateaus below 40 minutes for infusions up to 8 hours due to high metabolic clearance exceeding liver blood flow.
            </li>
            <li>
              <em>Fentanyl:</em> Steep, dramatic rise in CSHT as duration increases; prolonged infusions saturate peripheral storage compartments, meaning recovery becomes dependent on slow terminal elimination rather than redistribution.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2017-q2',
    title: '9. April 2017 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Briefly describe the roles of plasma esterases on drugs used in anaesthesia. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>72.8% of candidates passed</strong> (marks averaged 5–6/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Classification of Esterase Enzyme Families:
          </strong>{' '}
          Full marks required classifying plasma and tissue esterases into three biological divisions:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Plasma Cholinesterase (Butyrylcholinesterase / Pseudocholinesterase):</em> Synthesized by the liver and found in plasma. Hydrolyzes{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">suxamethonium</strong>, the benzylisoquinolinium{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">mivacurium</strong> (at a rate approximately 70–90% of suxamethonium), and ester local anaesthetics (procaine, chloroprocaine, tetracaine), as well as etomidate, aspirin, and methylprednisolone. Prolonged blockade occurs in patients with congenital atypical enzyme variants or acquired deficiency states.
            </li>
            <li>
              <em>Red Blood Cell Cytosolic Cholinesterase (True Acetylcholinesterase):</em> Hydrolyzes endogenous acetylcholine and mediates the rapid degradation of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">esmolol</strong> (erythrocyte esterases cleave its methyl ester linkage to an inactive acid metabolite, conferring an elimination half-life of 9 minutes).
            </li>
            <li>
              <em>Non-Specific Tissue and Plasma Carboxylesterases:</em> Ubiquitously distributed in circulating blood, vascular endothelium, and peripheral tissues. Hydrolyzes{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">remifentanil</strong> (producing the inactive remifentanil acid metabolite with 1/4600th potency), as well as mediating ester hydrolysis of{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">atracurium</strong> (accounting for approximately 50–60% of atracurium clearance in parallel with Hofmann elimination).
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Candidate Deficiencies:
          </strong>{' '}
          Candidates lost marks by confusing ester local anaesthetics with amides, or stating that mivacurium is cleared by non-specific tissue esterases.
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2017-q1',
    title: '10. October 2017 — Question 1',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Outline the role of the liver in drug pharmacokinetics. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>67.5% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structured Scope Beyond Metabolism:
          </strong>{' '}
          Examiners noted that the single largest failure was candidates restricting their answers entirely to biotransformation (which capped scores at 3/10). The prompt demanded an integrated review across all four pharmacokinetic pillars:
          <ul className="list-disc pl-5 mt-1.5 space-y-2">
            <li>
              <em>Absorption &amp; Presystemic Extraction:</em> Drugs absorbed from the gastrointestinal tract drain via the portal venous system directly to the liver. The{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Hepatic Extraction Ratio (<MathTex tex="\text{HER}" />)
              </strong>{' '}
              dictates presystemic clearance:
              <MathTex tex="\text{HER} = \frac{C_{\text{in}} - C_{\text{out}}}{C_{\text{in}}}" display />
              Determined by hepatic blood flow (<MathTex tex="Q" />), intrinsic enzymatic clearance (<MathTex tex="\text{Cl}_{\text{int}}" />), and unbound drug fraction (<MathTex tex="f_u" />). High-extraction drugs (<MathTex tex="\text{HER} > 0.7" />, e.g., propranolol, lignocaine) exhibit low oral bioavailability and are blood flow-limited; low-extraction drugs (<MathTex tex="\text{HER} < 0.3" />, e.g., warfarin, diazepam) exhibit high bioavailability and are capacity-limited.
            </li>
            <li>
              <em>Distribution &amp; Protein Synthesis:</em> Hepatocytes synthesize all circulating albumin (binding acidic drugs) and <MathTex tex="\alpha_1" />-acid glycoprotein (binding basic drugs). The extent of protein binding governs the free drug fraction available to cross capillary endothelium, determining the apparent volume of distribution (<MathTex tex="V_d" />).
            </li>
            <li>
              <em>Metabolism (Biotransformation):</em> Conversion of lipophilic compounds into polar, water-soluble metabolites via Phase I (CYP450 monooxygenases) and Phase II (glucuronidation, sulfation) reactions.
            </li>
            <li>
              <em>Excretion:</em> Active biliary excretion of high molecular weight polar conjugates (<MathTex tex="\text{MW} > 400\text{–}500\text{ Da}" />) into bile via ATP-binding cassette transporters, followed by fecal elimination or{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                enterohepatic recirculation
              </strong>{' '}
              (where intestinal glucuronidases cleave conjugates, permitting reabsorption of the active lipophilic parent compound).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2018-q1',
    title: '11. April 2018 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 4 marks, Part c = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Explain how physiological changes in pregnancy affect absorption, distribution, metabolism and excretion of anaesthetic drugs. <em>(4 marks)</em>
        </p>
        <p>
          b) What factors determine the transfer of drugs across the placenta? <em>(4 marks)</em>
        </p>
        <p>
          c) How do these factors explain the adverse effects of pethidine and local anaesthetics on the foetus when administered during labour? <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>60.9% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pregnancy Pharmacokinetic Alterations (Part a):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Absorption:</em> Progesterone delays gastric emptying and reduces intestinal motility (though total oral absorption across labor remains variable); increased cardiac output and peripheral vasodilation accelerate the systemic uptake of drugs administered via subcutaneous, intramuscular, and epidural routes. Elevated minute ventilation and reduced Functional Residual Capacity (FRC) increase the <MathTex tex="V_A/\text{FRC}" /> ratio, accelerating the rate of rise of alveolar to inspired concentration (<MathTex tex="F_A/F_I" />) and speeding inhalational induction.
            </li>
            <li>
              <em>Distribution:</em> Plasma volume expands by 40–50% while total body water increases by 6–8 liters, expanding <MathTex tex="V_d" /> for hydrophilic drugs. Dilutional hypoalbuminemia increases the free unbound fraction of highly protein-bound acidic drugs.
            </li>
            <li>
              <em>Metabolism:</em> Elevated circulating progesterone and estrogen induce specific CYP450 isoenzymes (increasing the clearance of phenytoin and theophylline), while plasma cholinesterase activity drops by approximately 25% (rarely clinically prolonging suxamethonium unless combined with atypical genetics).
            </li>
            <li>
              <em>Excretion:</em> Renal blood flow and GFR increase by 50–60%, accelerating the clearance of renally eliminated drugs and active polar metabolites.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Placental Drug Transfer Determinants (Part b):
          </strong>{' '}
          Obeys Fick&apos;s law of diffusion:
          <MathTex tex="\text{Diffusion Rate} = \frac{\Delta P \times A \times \text{Lipid Solubility}}{\text{Membrane Thickness} \times \sqrt{\text{Molecular Weight}}}" display />
          Favorable transfer occurs with: low molecular weight (<MathTex tex="< 500\text{ Da}" /> crosses freely; <MathTex tex="> 1{,}000\text{ Da}" /> like heparin and muscle relaxants are excluded), high lipid solubility, low degree of ionization, and low maternal plasma protein binding.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fetal Ion Trapping (Part c):
          </strong>{' '}
          Fetal arterial blood pH is physiologically lower than maternal blood pH (fetal pH ~7.30 vs. maternal pH ~7.40; in fetal acidosis/distress, fetal pH can drop below 7.15). Weakly basic lipophilic drugs (pethidine, bupivacaine, lignocaine) cross the placental barrier in their un-ionized form. Upon entering the more acidic fetal circulation, they become ionized (protonated). Because charged, ionized molecules cannot readily cross the lipid placental membranes back into the maternal circulation, they become{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            trapped inside the fetus (&ldquo;ion trapping&rdquo;)
          </strong>
          , leading to fetal myocardial depression, hypotonia, and neurobehavioral impairment.
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2018-q2c',
    title: '12. April 2018 — Question 2 (Part c)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated TIVA advantages for 3 marks, Part b evaluated the ideal TIVA agent for 2 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        c) Briefly describe the pharmacokinetic models used in a target-controlled infusion (TCI). What variables are used in calculating the loading dose and maintenance dose in TCI? <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>66.9% of candidates passed</strong> Question 2 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Multicompartment Architecture in TCI:
          </strong>{' '}
          TCI systems use a three-compartment model comprising a central vascular compartment (<MathTex tex="V_1" />) and two peripheral tissue compartments (fast-equilibrating <MathTex tex="V_2" /> and slow-equilibrating <MathTex tex="V_3" />), with irreversible elimination occurring from <MathTex tex="V_1" />.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Propofol Infusion Models:
          </strong>{' '}
          Candidates detailed the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Marsh model</strong>{' '}
          (covariate: total body weight; <MathTex tex="V_1" /> scaled at 0.228 L/kg) and the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Schneider model</strong>{' '}
          (incorporates age, weight, height, and gender to calculate lean body mass using James&apos; formula; utilizes a fixed central compartment volume of 4.27 L).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mathematical Calculation of Dosing:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Loading Dose:</em> <MathTex tex="\text{Loading Dose} = C_t \times V_1" /> (where <MathTex tex="C_t" /> is the user-selected target concentration).
            </li>
            <li>
              <em>Maintenance Infusion Rate:</em> Dynamically adjusted by microprocessor algorithms to replenish elimination clearance from <MathTex tex="V_1" /> plus distribution clearance between <MathTex tex="V_1" /> and peripheral compartments (<MathTex tex="V_2, V_3" />):
              <MathTex tex="\text{Rate} = C_t \times \text{Cl}_1 + C_t \times \text{Cl}_2 + C_t \times \text{Cl}_3" display />
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2018-q1',
    title: '13. October 2018 — Question 1',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Describe the pharmacological changes in the geriatric population and their implications in anaesthetic practice. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Pass rate: 35.6%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systematic Structuring across ADME:
          </strong>{' '}
          High marks required correlating each pharmacokinetic alteration in healthy elderly individuals directly to clinical anaesthetic practice:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Volume of Distribution &amp; Dosing:</em> Relative reduction in total body water and increase in adipose tissue decreases <MathTex tex="V_d" /> for hydrophilic drugs (requiring smaller loading doses of rocuronium or vecuronium) and increases <MathTex tex="V_d" /> for lipophilic drugs (prolonging elimination half-lives and emergence from prolonged infusions of thiopentone, midazolam, or volatile agents).
            </li>
            <li>
              <em>Metabolism:</em> Progressive reduction in functional liver mass and a 30–50% decrease in hepatic blood flow diminish first-pass metabolism (elevating systemic levels of oral medications) and impair Phase I CYP450 enzyme reactions.
            </li>
            <li>
              <em>Elimination:</em> Renal blood flow and GFR decrease progressively (creatinine clearance drops ~1% per year above 40 years of age); maintenance doses of renally cleared drugs (e.g., pancuronium, antibiotics, active opioid metabolites) must be reduced to prevent cumulative toxicity.
            </li>
            <li>
              <em>Pharmacodynamic Sensitivity:</em> CNS receptor remodeling increases sensitivity to hypnotics and opioids, requiring reduced target concentrations during TIVA. Concurrently, autonomic baroreflexes are blunted and vascular compliance is reduced, increasing the risk of profound hypotension upon induction.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2021-q2',
    title: '14. April 2021 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss changes in the elderly that affect drug distribution including clinical implications and examples. <em>(5 marks)</em>
        </p>
        <p>
          b) Describe using a graph how target-controlled infusion (TCI) propofol reaches a target concentration of 4 mcg/ml. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>49.5% of candidates passed</strong> this question (mean score: 4.23/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Geriatric Distribution Mechanics (Part a):
          </strong>{' '}
          Must focus specifically on drug distribution:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Body Composition Shifts:</em> Reduction in intracellular water and total body water (from ~60% down to 45–50% of total body weight) and relative increase in body fat percentage.
            </li>
            <li>
              <em>Hydrophilic Drugs:</em> Smaller central compartment (<MathTex tex="V_1" />) and decreased steady-state volume of distribution (<MathTex tex="V_{ss}" />) produce higher initial peak serum concentrations from standard intravenous boluses; clinical examples include non-depolarising neuromuscular blockers (rocuronium, vecuronium), requiring smaller loading doses to avoid prolonged motor paralysis.
            </li>
            <li>
              <em>Lipophilic Drugs:</em> Increased total body adipose stores expand <MathTex tex="V_{ss}" /> (e.g., thiopentone, diazepam, midazolam), which prolongs terminal elimination half-life (<MathTex tex="t_{1/2\beta} \propto V_{ss}/\text{Clearance}" />) and delays cognitive emergence.
            </li>
            <li>
              <em>Plasma Proteins:</em> Serum albumin levels decline, increasing the free unbound fraction of highly protein-bound acidic drugs; <MathTex tex="\alpha_1" />-acid glycoprotein rises, decreasing the free fraction of basic drugs.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graphical Infusion Kinetics of TCI Propofol (Part b):
          </strong>{' '}
          Candidates were required to plot a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Plasma Concentration versus Time curve
          </strong>{' '}
          demonstrating the BET delivery sequence to achieve a stable <MathTex tex="C_t" /> of 4 mcg/mL:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Bolus:</em> Rapid initial loading dose proportional to <MathTex tex="V_1" /> (<MathTex tex="\text{Dose} = C_t \times V_1" />) to bring plasma concentration instantaneously to 4 mcg/mL.
            </li>
            <li>
              <em>Exponentially Decreasing Infusion:</em> As propofol distributes into <MathTex tex="V_2" /> and <MathTex tex="V_3" /> and is cleared metabolically, the pump delivers a decreasing, stepped infusion rate to maintain the target.
            </li>
            <li>
              <em>Steady-State Infusion:</em> Once peripheral compartments reach distribution equilibrium with <MathTex tex="V_1" />, intercompartmental transfer ceases, and the infusion rate stabilizes to equal the rate of irreversible metabolic clearance: <MathTex tex="\text{Infusion Rate} = C_t \times \text{Clearance}" />.
            </li>
          </ol>
          <p className="mt-1.5">
            <em>Common Errors:</em> Omitting axes labels/units (mcg/mL on Y-axis, Time on X-axis) and failing to distinguish plasma-targeted from effect-site-targeted modes.
          </p>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2021-q1',
    title: '15. October 2021 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define drug metabolism. <em>(2 marks)</em>
        </p>
        <p>
          b) Describe Phase 1 and Phase 2 drug metabolism with relevant examples. <em>(8 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>42.68% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Definition of Metabolism (Part a):
          </strong>{' '}
          Defined as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the enzymatic biotransformation of a drug or xenobiotic into another chemical form (metabolite) within the body
          </strong>
          , typically converting lipophilic non-polar compounds into more polar, water-soluble molecules to facilitate renal or biliary excretion. Candidates lost marks by confusing metabolism with absorption or distribution.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Phase 1 Functionalization Reactions (Part b):
          </strong>{' '}
          Introduces or unmasks a polar functional group (e.g., <MathTex tex="-\text{OH}, -\text{NH}_2, -\text{SH}, -\text{COOH}" />).
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Mechanisms &amp; Enzymes:</em> Oxidation (CYP450 microsomal enzymes, flavin-containing monooxygenases, alcohol/aldehyde dehydrogenases), reduction, and hydrolysis (esterases, amidases).
            </li>
            <li>
              <em>Clinical Examples:</em> Hydroxylation of midazolam to 1-hydroxymidazolam via CYP3A4, aliphatic oxidation of propofol, ester hydrolysis of remifentanil by non-specific tissue and blood esterases.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Phase 2 Conjugation Reactions (Part b):
          </strong>{' '}
          Involves covalent attachment of an endogenous polar molecule to the parent drug or Phase 1 metabolite, rendering the compound inactive and water-soluble.
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>
              <em>Glucuronidation:</em> Catalyzed by UDP-glucuronosyltransferases (UGT); examples include morphine biotransformation to morphine-3-glucuronide (M3G) and morphine-6-glucuronide (M6G), and paracetamol glucuronidation.
            </li>
            <li>
              <em>Sulfation:</em> Catalyzed by sulfotransferases (SULT); paracetamol sulfation.
            </li>
            <li>
              <em>Acetylation:</em> Catalyzed by N-acetyltransferases (NAT1, NAT2); isoniazid, hydralazine, procainamide (exhibiting genetic bimodal slow and fast acetylator phenotypes).
            </li>
            <li>
              <em>Glutathione Conjugation:</em> Catalyzed by glutathione S-transferases (GST); critical for neutralizing the electrophilic, hepatotoxic metabolite NAPQI in paracetamol metabolism.
            </li>
            <li>
              <em>Methylation:</em> Catalyzed by methyltransferases (e.g., COMT); metabolism of catecholamines (noradrenaline, adrenaline) to normetanephrine and metanephrine.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Candidate Deficiencies:
          </strong>{' '}
          Candidates confused Phase 1 with Phase 2, failed to mention non-CYP enzyme families, and omitted extrahepatic metabolic sites (lungs, kidneys, plasma, gastrointestinal tract).
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2022-q1',
    title: '16. April 2022 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 4 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define volume of distribution. <em>(1 mark)</em>
        </p>
        <p>
          b) Briefly explain the physicochemical factors that affect the distribution of drugs with:
        </p>
        <p className="pl-4">i. low volume of distribution.</p>
        <p className="pl-4">
          ii. high volume of distribution. Provide examples for your explanation. <em>(4 marks)</em>
        </p>
        <p>
          c) How does obesity influence the pharmacokinetics of anaesthetic drugs? <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>73% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Definition of Volume of Distribution (Part a):
          </strong>{' '}
          Defined as{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the theoretical (apparent) volume of fluid into which a total administered dose of drug would need to disperse uniformly to produce the observed plasma concentration at time zero
          </strong>
          :
          <MathTex tex="V_d = \frac{\text{Dose}}{\text{Plasma Concentration } (C_0)}" display />
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Determinants of <MathTex tex="V_d" /> (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Low Volume of Distribution (<MathTex tex="V_d < 0.2\text{ L/kg}" />):</em> Drugs with high molecular weight/size (dextran, heparin), high water solubility (hydrophilic), high degree of ionization at physiological pH, and extensive plasma protein binding (e.g., warfarin is &gt;99% bound to albumin, non-depolarising neuromuscular blockers are polar quaternary ammonium molecules); these drugs are restricted to the vascular and extracellular fluid compartments.
            </li>
            <li>
              <em>High Volume of Distribution (<MathTex tex="V_d > 0.6\text{–}1.0\text{ L/kg}" />, often exceeding total anatomical body water):</em> Drugs with low molecular weight, high lipid solubility, low plasma protein binding, and significant affinity for tissue sequestration; examples include amiodarone (sequestered in adipose tissue), thiopentone/propofol, iodine (sequestered in thyroid), and tetracyclines (chelated and stored in bone matrix).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetics in Obesity (Part c):
          </strong>{' '}
          Must be structured across ADME:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Absorption:</em> Delayed gastric emptying increases gastric exposure and slows transit to the small intestine; altered subcutaneous and intramuscular perfusion makes extravascular absorption unpredictable; reduced Functional Residual Capacity (FRC) speeds the rise of <MathTex tex="F_A/F_I" /> during inhalational induction.
            </li>
            <li>
              <em>Distribution:</em> Absolute body fat and absolute lean body mass both increase; excessive adipose tissue provides a massive reservoir for lipophilic drugs, expanding absolute <MathTex tex="V_d" /> and requiring{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                higher initial loading doses for lipophilic drugs calculated based on Total Body Weight (TBW)
              </strong>
              . Conversely, extracellular fluid volume expands moderately in proportion to lean tissue;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                hydrophilic drugs (e.g., rocuronium, vecuronium) should be dosed according to Ideal Body Weight (IBW) or Lean Body Weight (LBW)
              </strong>{' '}
              to avoid overdose and prolonged paralysis.
            </li>
            <li>
              <em>Metabolism:</em> Cardiac output and absolute hepatic blood flow increase; CYP2E1 activity is induced (increasing the defluorination of volatile agents like sevoflurane and halothane), while glucuronidation (Phase II) is preserved or enhanced.
            </li>
            <li>
              <em>Excretion:</em> GFR and renal blood flow are elevated in uncomplicated obesity due to hyperfiltration, which increases renal clearance of water-soluble drugs. However, the elimination half-life of lipophilic drugs is significantly prolonged due to expanded <MathTex tex="V_d" />.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2022-q1ab',
    title: '17. October 2022 — Question 1 (Parts a & b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part c evaluated Ligand-gated ion channels for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss the advantages and disadvantages of the transdermal route of administration in comparison with the oral route. <em>(3 marks)</em>
        </p>
        <p>
          b) Outline the factors affecting transdermal drug absorption. <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>45.9% of candidates passed</strong> Question 1 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Transdermal vs. Oral Comparison (Part a):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Advantages:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Bypasses hepatic first-pass metabolism
              </strong>
              ; avoids gastrointestinal enzymatic and acid degradation; provides continuous, controlled zero-order transdermal drug delivery, maintaining steady-state plasma concentrations without peak-and-trough fluctuations; suitable for patients with severe dysphagia, vomiting, or mechanical bowel obstruction; and treatment can be discontinued by removing the patch (though subcutaneous depot elution continues).
            </li>
            <li>
              <em>Disadvantages:</em> Slow onset of therapeutic action; absorption is unreliable in hypothermic, shock, or poorly perfused states; skin contact dermatitis, erythema, and local allergic reactions; limited to highly lipophilic, potent drugs required in low daily doses (molecular weight <MathTex tex="< 500\text{ Da}" />); and potential for sudden, lethal dumping of drug if the patch is exposed to external heat (e.g., warming blankets, fever).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Transdermal Absorption (Part b):
          </strong>{' '}
          Governed by Fick&apos;s law across the rate-limiting lipid-rich stratum corneum. Factors include the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            concentration gradient between patch and skin
          </strong>
          ,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            surface area of application
          </strong>
          , <strong className="text-[#231F20] dark:text-[#E6E2DA]">lipid solubility</strong>, molecular weight (<MathTex tex="< 500\text{ Da}" />), degree of skin hydration, cutaneous blood flow, epidermal thickness, and absorption via hair follicles and sweat ducts (&ldquo;diffusion shunt&rdquo;).
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2023-q3a',
    title: '18. October 2023 — Question 3 (Part a)',
    marksAllocated: (
      <span>
        8 marks <em>(out of 10 marks total; Part b evaluated Rocuronium onset factors in elderly for 2 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        a) Discuss the relevant pharmacokinetic considerations and clinical implications when using intravenous rocuronium in healthy elderly patients. <em>(8 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Extreme discriminator: pass rate was only 15.2%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacokinetic Remodeling of Rocuronium in Aging:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Volume of Distribution:</em> Reduction in total body water and extracellular fluid volume decreases the central compartment volume (<MathTex tex="V_1" />) of hydrophilic rocuronium. This produces higher initial peak plasma concentrations; however, because aging slows receptor biophase equilibration, the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                initial intubating dose (mg/kg) does NOT need to be increased
              </strong>
              , but maintenance top-up doses and frequencies must be reduced.
            </li>
            <li>
              <em>Hepatic Clearance:</em> Functional liver mass decreases by 20–40% and hepatic blood flow declines by up to 50%. Because rocuronium is eliminated primarily by the liver through biliary excretion of unchanged drug (&gt;50–70%), hepatic clearance is reduced.
            </li>
            <li>
              <em>Renal Elimination:</em> Age-related reduction in GFR and renal blood flow decreases secondary renal elimination (10–25%),{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                significantly prolonging the elimination half-life and duration of action
              </strong>
              , which increases the risk of cumulative neuromuscular blockade upon repeated dosing.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mandatory Clinical Implications:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Maintenance doses must be smaller and administered at longer intervals.</li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Objective neuromuscular monitoring (TOF)
              </strong>{' '}
              is mandatory to prevent post-operative residual curarisation (PORC).
            </li>
            <li>
              Routine neostigmine reversal carries a higher failure rate due to delayed onset and the risk of paradoxical muscle weakness;{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                sugammadex is the preferred reversal agent
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2024-q1',
    title: '19. April 2024 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 8 marks, Part b = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe how drugs are handled by normal kidneys. <em>(8 marks)</em>
        </p>
        <p>
          b) List other routes of drug excretion with ONE example of drug relevant in anaesthesia practice for each route. <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 32.16%</strong> (mean score: 4.38/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Renal Drug Handling (Part a):
          </strong>{' '}
          Full marks required detailing four interconnected physiological processes:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Glomerular Filtration:</em> Bulk passive filtration of free unbound drug across glomerular capillaries; governed by GFR, molecular weight (<MathTex tex="< 5{,}000\text{ Da}" /> freely filtered, <MathTex tex="> 60{,}000\text{ Da}" /> restricted), neutral/positive molecular charge, and extent of plasma protein binding.
            </li>
            <li>
              <em>Active Tubular Secretion:</em> Energy-dependent, capacity-limited carrier systems in the proximal tubule. Separate, saturable transport systems exist for acidic drugs (OATP) and basic drugs (OCT); capable of clearing protein-bound drugs against steep concentration gradients.
            </li>
            <li>
              <em>Passive Tubular Reabsorption:</em> Non-ionic passive diffusion occurring along the proximal and distal tubules; lipophilic, un-ionized molecules are reabsorbed down concentration gradients established as tubular water is reabsorbed.
            </li>
            <li>
              <em>Tubular Diffusion and Ion Trapping:</em> The fraction of drug that remains ionized is determined by tubular fluid pH and drug pKa. Because ionized molecules cannot diffuse across the lipid tubular epithelium, altering urinary pH alters elimination. Alkalinization of urine (e.g., using intravenous sodium bicarbonate to achieve urine pH 7.5–8.0) enhances the ionization of weak acids like salicylic acid (aspirin) and phenobarbitone, trapping them in the tubular lumen and accelerating renal excretion.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Alternative Excretory Routes (Part b):
          </strong>{' '}
          Pulmonary excretion of volatile anaesthetics (sevoflurane, desflurane) and gases (nitrous oxide) via alveolar expiration; biliary/fecal excretion of rocuronium or vecuronium; sweat and saliva (heavy metals, lithium); and breast milk (opioids, sedatives).
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2024-q1',
    title: '20. October 2024 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the various methods that allow a drug to cross the cell membrane. Give one example for each method. <em>(5 marks)</em>
        </p>
        <p>
          b) Discuss the factors that influence the rate of diffusion of a molecule. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>56.9% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cell Membrane Transport Modalities (Part a):
          </strong>{' '}
          Must list and describe the distinct biological transport mechanisms:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Passive Non-Ionic Diffusion:</em> Transfer down a chemical concentration gradient directly across the lipid bilayer without energy expenditure; governed by lipid solubility and un-ionized fraction (e.g., propofol, volatile agents).
            </li>
            <li>
              <em>Aqueous Diffusion / Filtration (Paracellular):</em> Passage through aqueous protein channels or intercellular fenestrations down hydrostatic or osmotic gradients (e.g., small hydrophilic molecules, ethanol).
            </li>
            <li>
              <em>Facilitated Diffusion:</em> Carrier-mediated passive transport down an electrochemical gradient without cellular energy expenditure; saturable and subject to competitive inhibition (e.g., glucose via GLUT-1 across BBB).
            </li>
            <li>
              <em>Primary Active Transport:</em> Movement against an electrochemical concentration gradient directly coupled to ATP hydrolysis; saturable and capacity-limited (e.g., <MathTex tex="\text{Na}^+/\text{K}^+" />-ATPase, multidrug resistance P-glycoprotein efflux pump clearing digoxin, loperamide, and morphine from brain capillary endothelium).
            </li>
            <li>
              <em>Secondary Active Transport:</em> Movement driven by coupling to an ion concentration gradient generated by primary active transport (e.g., <MathTex tex="\text{Na}^+" />-coupled neutral amino acid transporter).
            </li>
            <li>
              <em>Endocytosis / Pinocytosis:</em> Invagination of the cell membrane to engulf large macromolecules (e.g., peptide hormones, botulinum toxin).
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Diffusion Rate (Part b):
          </strong>{' '}
          Evaluated via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Fick&apos;s Law of Diffusion
          </strong>{' '}
          and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Graham&apos;s Law of Effusion
          </strong>
          :
          <MathTex tex="\text{Diffusion Rate } \left(\frac{dQ}{dt}\right) = \frac{D \times A \times \Delta C}{\Delta X}" display />
          Where <MathTex tex="D" /> is the diffusion constant (proportional to lipid solubility and inversely proportional to the square root of molecular weight: Graham&apos;s law, <MathTex tex="D \propto 1/\sqrt{\text{MW}}" />), <MathTex tex="A" /> is the membrane surface area, <MathTex tex="\Delta C" /> is the transmembrane concentration gradient, and <MathTex tex="\Delta X" /> is the membrane thickness. Temperature, local tissue perfusion maintaining the concentration gradient, and degree of molecular ionization (governed by pKa and ambient pH) directly dictate passive diffusion.
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2024-q2a',
    title: '21. October 2024 — Question 2 (Part a)',
    marksAllocated: (
      <span>
        6 marks <em>(out of 10 marks total; Part b evaluated TIVA in the elderly for 4 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Propofol is a drug commonly used in the administration of total intravenous anaesthesia (TIVA). a) Describe the desirable pharmacokinetic features of propofol that make it suitable for TIVA. <em>(6 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>39.66% of candidates passed</strong> Question 2 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            TIVA Pharmacokinetic Profile:
          </strong>{' '}
          Candidates were penalized for discussing pharmacodynamics (hypnosis, antiemetic properties) in Part (a). Full credit required detailing:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Onset &amp; Distribution:</em> High lipophilicity enables rapid crossing of the blood-brain barrier within one arm-brain circulation time (30–45 seconds) and fast effect-site equilibration (<MathTex tex="t_{1/2}k_{e0} \approx 2\text{–}3\text{ minutes}" />). Large volume of distribution at steady state (<MathTex tex="V_{ss} \approx 2\text{–}10\text{ L/kg}" />).
            </li>
            <li>
              <em>Metabolism &amp; Clearance:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                High systemic clearance rate (<MathTex tex="30\text{–}60\text{ mL/kg/min}" />) that exceeds hepatic blood flow
              </strong>
              , secondary to combined hepatic glucuronidation/sulfation and significant{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                extrahepatic clearance (up to 30% via pulmonary first-pass uptake and renal metabolism)
              </strong>
              .
            </li>
            <li>
              <em>Context-Sensitive Half-Time (CSHT):</em> High clearance and redistribution kinetics result in a short CSHT that plateaus below 40 minutes for infusions up to 8 hours, ensuring predictable, rapid emergence without cumulative drug plateauing.
            </li>
            <li>
              <em>Active Metabolite Nuance:</em> Several candidates lost marks by asserting that propofol has zero active metabolites; the ring-hydroxylated metabolite{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                4-hydroxypropofol possesses approximately one-third of parent propofol&apos;s hypnotic potency
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2025-q1',
    title: '22. April 2025 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss the factors determining the absorption of drugs via the transdermal route. <em>(5 marks)</em>
        </p>
        <p>
          b) What are the advantages and disadvantages of transdermal drug delivery? <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Most candidates achieved only borderline pass marks (mean pass around <strong>81.3%</strong> based on basic recall, but lacking technical depth).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Transdermal Absorption Mechanics (Part a):
          </strong>{' '}
          Governed by Fick&apos;s law of diffusion across the hydrophobic, keratinized stratum corneum. Full marks required linking molecular variables: molecular weight (optimally <MathTex tex="< 500\text{ Da}" />), high lipid solubility balanced with sufficient aqueous solubility to clear into dermis, and low degree of ionization (governed by drug pKa relative to skin pH). Candidates rarely mentioned{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">skin hydration</strong>{' '}
          (which increases dermal permeability 4- to 5-fold), cutaneous capillary blood supply, and physical enhancement technologies (e.g., microneedles, chemical permeation enhancers, iontophoresis, electroporation).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systemic Evaluation of Transdermal Delivery (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Advantages:</em> Avoidance of presystemic hepatic first-pass metabolism; bypass of gastrointestinal degradation; steady zero-order continuous drug delivery avoiding peak-and-trough plasma fluctuations; improved patient compliance; and utility when oral intake is contraindicated.
            </li>
            <li>
              <em>Disadvantages:</em> Slow onset of therapeutic effect; limited range of drugs with suitable physicochemical properties; unreliable absorption in states of peripheral hypoperfusion (shock, hypothermia);{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                cutaneous reservoir depot effect
              </strong>{' '}
              (drug continues to be absorbed from subcutaneous stores for hours after patch removal); and local cutaneous hypersensitivity or contact dermatitis.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-oct-2025-q5b',
    title: '23. October 2025 — Question 5 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Remifentanil MOA for 2 marks, Part c evaluated Remifentanil PD disadvantages for 3 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Remifentanil is widely used in anaesthetic practice. b) Describe the pharmacokinetic characteristics of remifentanil that make it suitable for total intravenous anaesthesia. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>38.8% of candidates passed</strong> Question 5 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Remifentanil Pharmacokinetic Profile:
          </strong>{' '}
          Candidates lost marks by writing on physicochemical properties, general pharmacodynamics, or drawing CSHT curves (which were not asked for). High marks required detailing:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Onset:</em> Rapid blood-brain barrier equilibration (<MathTex tex="t_{1/2}k_{e0} \approx 1\text{–}1.5\text{ minutes}" />) due to low pKa (7.07), meaning that at physiological pH 7.4 approximately{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                68% of the drug exists in the un-ionized, diffusible form
              </strong>
              , yielding a clinical onset within 60–90 seconds.
            </li>
            <li>
              <em>Distribution:</em> Small volume of distribution at steady state (<MathTex tex="V_{ss} \approx 0.3\text{–}0.4\text{ L/kg}" />) and small central compartment volume (<MathTex tex="V_1 \approx 0.1\text{ L/kg}" />), restricting drug accumulation in peripheral tissues.
            </li>
            <li>
              <em>Metabolism:</em> Rapidly metabolized by{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                ester hydrolysis catalyzed by non-specific blood and tissue carboxylesterases
              </strong>
              . Its ester linkage is cleaved to form remifentanil acid (GI90291), a metabolite with{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                1/4600th the potency of the parent compound
              </strong>
              , which is excreted renally.
            </li>
            <li>
              <em>Clearance and CSHT:</em> High clearance rate (<MathTex tex="\approx 40\text{ mL/kg/min}" />) that is independent of hepatic or renal function. Terminal elimination half-life is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">8–10 minutes</strong>, conferring a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                flat, context-insensitive half-time of 3 to 5 minutes
              </strong>{' '}
              even after infusions lasting many hours, ensuring rapid recovery.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pk-pyq-apr-2026-q1',
    title: '24. April 2026 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 1 mark, Part c = 6 marks, Part d = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p className="italic">
          A 58-year-old man with alcoholic liver cirrhosis is scheduled for emergency laparotomy. Preoperative blood tests show hypoalbuminemia.
        </p>
        <p>
          a) Define hepatic extraction ratio. <em>(1 mark)</em>
        </p>
        <p>
          b) State the factors that determine hepatic extraction ratio. <em>(1 mark)</em>
        </p>
        <p>
          c) Discuss drugs with high and low extraction ratio and the effects of liver disease on each group. Provide one (1) example of drug for each group. <em>(6 marks)</em>
        </p>
        <p>
          d) State the clinical implications for drug dosing in this patient. <em>(2 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>41.0% of candidates passed</strong> this question (mean score: 4.49/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Definition of Hepatic Extraction Ratio (HER) (Part a):
          </strong>{' '}
          A dimensionless fraction (ranging from 0 to 1) representing{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            the proportion of drug removed from the circulating blood during a single pass through the liver
          </strong>
          :
          <MathTex tex="\text{HER} = \frac{C_{\text{in}} - C_{\text{out}}}{C_{\text{in}}}" display />
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of HER (Part b):
          </strong>{' '}
          Dependent on three biological variables:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>Total hepatic blood flow (<MathTex tex="Q" />, normally ~1.5 L/min).</li>
            <li>Intrinsic metabolic clearance (<MathTex tex="\text{Cl}_{\text{int}}" />) of hepatocytes (CYP450 and Phase II enzyme activity).</li>
            <li>Free unbound drug fraction in plasma (<MathTex tex="f_u" />, governed by protein binding).</li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            High vs. Low Extraction Drugs and Liver Disease (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>High Extraction Ratio Drugs (<MathTex tex="\text{HER} > 0.7" />):</em> Hepatic clearance is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                perfusion-limited (flow-dependent)
              </strong>
              . Intrinsic clearance is so rapid that the liver removes nearly all drug presented to it regardless of protein binding; clearance is directly proportional to hepatic blood flow (<MathTex tex="\text{Clearance} \approx Q" />). These drugs undergo extensive first-pass metabolism, conferring low oral bioavailability. Examples:{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                propofol, lignocaine, ketamine, morphine, pethidine, propranolol
              </strong>
              . In cirrhosis, portosystemic shunting bypasses the liver and hepatic blood flow falls, causing a marked decrease in systemic clearance and a dramatic increase in oral bioavailability, predisposing to drug toxicity.
            </li>
            <li>
              <em>Low Extraction Ratio Drugs (<MathTex tex="\text{HER} < 0.3" />):</em> Hepatic clearance is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                capacity-limited (enzyme-dependent)
              </strong>
              . Clearance is independent of hepatic blood flow and is governed by hepatocyte intrinsic enzymatic capacity and the unbound free drug fraction: <MathTex tex="\text{Clearance} \approx f_u \times \text{Cl}_{\text{int}}" />. Examples:{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                warfarin, diazepam, phenytoin, ropivacaine, theophylline
              </strong>
              . In cirrhosis, loss of functional hepatocyte mass and reduced CYP450 synthesis decrease <MathTex tex="\text{Cl}_{\text{int}}" />, while hypoalbuminemia increases <MathTex tex="f_u" />; the net effect is prolonged elimination half-life and delayed recovery.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Dosing Implications in Cirrhosis (Part d):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Reduce oral and maintenance doses of high-HER drugs because oral bioavailability is elevated and systemic clearance is reduced.</li>
            <li>Reduce loading and maintenance doses of drugs with narrow therapeutic windows.</li>
            <li>Avoid long-acting sedatives and agents that produce active metabolites.</li>
            <li>Titrate intravenous hypnotics slowly to clinical effect, anticipating expanded free drug fractions secondary to hypoalbuminemia.</li>
          </ul>
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'pk-pyq-cross-topic';

export function PharmacokineticsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = [...PYQ_ITEMS.map((item) => item.id), CROSS_TOPIC_ID];
  const allExpanded = allKeys.every((id) => openIds[id]);

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const id of allKeys) {
        next[id] = true;
      }
      setOpenIds(next);
    }
  };

  const isCrossTopicOpen = Boolean(openIds[CROSS_TOPIC_ID]);

  return (
    <section id="pk-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Pharmacokinetics
          </p>
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
            Past Years Questions
          </h4>
        </div>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3.5 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse All Reports' : 'Expand All Reports'}
        </button>
      </div>

      <div className="space-y-6">
        {PYQ_ITEMS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden"
            >
              <div className="p-5 sm:p-6 space-y-4">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
                  <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                    {item.title}
                  </h5>
                  <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                    Marks allocated: {item.marksAllocated}
                  </span>
                </div>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1">{item.questionContent}</div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Candidates performance:</strong>{' '}
                    {item.performance}
                  </li>
                </ul>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => toggleItem(item.id)}
                    aria-expanded={isOpen}
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
                  >
                    <FileCheck2 className="w-3.5 h-3.5" />
                    <span>
                      {isOpen
                        ? "Hide Examiners' Report Summary & Critical Takeaways"
                        : "Show Examiners' Report Summary & Critical Takeaways"}
                    </span>
                    <ChevronDown
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                </div>
              </div>

              {isOpen && (
                <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
                  <h6 className="font-serif text-base sm:text-lg font-semibold text-[#D59F0F]">
                    Examiners&apos; Report Summary &amp; Critical Takeaways:
                  </h6>
                  <div className="text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                    {item.reportContent}
                  </div>
                </div>
              )}
            </article>
          );
        })}

        {/* High-Yield Cross-Topic Touchpoints */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                High-Yield Cross-Topic Touchpoints on Pharmacokinetics Across Other Papers
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2017 · Oct 2018 · Apr 2021 · Apr 2024
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Core pharmacokinetic concepts—such as ion trapping, saturation kinetics, therapeutic index calculations, and stereoisomeric advantages—frequently appear inside drug-specific and pharmacodynamic written questions:
            </p>

            <div className="pt-1">
              <button
                type="button"
                onClick={() => toggleItem(CROSS_TOPIC_ID)}
                aria-expanded={isCrossTopicOpen}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer"
              >
                <FileCheck2 className="w-3.5 h-3.5" />
                <span>
                  {isCrossTopicOpen
                    ? 'Hide Cross-Topic Examiner Takeaways'
                    : 'Show Cross-Topic Examiner Takeaways'}
                </span>
                <ChevronDown
                  className={`w-3.5 h-3.5 transition-transform duration-200 ${
                    isCrossTopicOpen ? 'rotate-180' : ''
                  }`}
                />
              </button>
            </div>
          </div>

          {isCrossTopicOpen && (
            <div className="px-5 sm:px-6 pb-6 pt-5 border-t border-[#D59F0F]/20 bg-[#FFFFFF] dark:bg-[#0D0804]/60 space-y-3">
              <ul className="list-disc pl-5 space-y-2.5 text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2017 – Question 2 (Part c):
                  </strong>{' '}
                  In assessing the pharmacological interaction between{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    aspirin and sodium bicarbonate
                  </strong>
                  , examiners awarded marks for identifying{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    urinary alkalinization and ion trapping
                  </strong>
                  ; increasing urinary pH from 5.0 to 8.0 increases the ionized fraction of salicylic acid, blocking passive tubular reabsorption and accelerating renal elimination.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2018 – Question 2 (Part a):
                  </strong>{' '}
                  Evaluated the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacokinetic determinants of inhalational onset
                  </strong>
                  ; full marks required explaining how ventilation-to-perfusion matching, cardiac output, and blood:gas partition coefficients govern the rate of rise of alveolar to inspired concentration (<MathTex tex="F_A/F_I" />).
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    October 2018 – Question 3 (Part a):
                  </strong>{' '}
                  Required calculating the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Therapeutic Index (<MathTex tex="\text{TI} = \text{LD}_{50} / \text{ED}_{50}" />)
                  </strong>{' '}
                  and Certain Safety Factor, highlighting that quantal dose-response curves reflect population variability rather than individual dose-titration margins.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2021 – Question 6 (Part c):
                  </strong>{' '}
                  Evaluated the{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacokinetics of phenytoin
                  </strong>
                  , requiring candidates to describe its capacity-limited clearance (transition from first-order linear kinetics to zero-order non-linear saturation kinetics within therapeutic plasma concentrations of 10–20 mcg/mL), high plasma albumin binding (90%), and low volume of distribution (<MathTex tex="V_d \approx 0.6\text{ L/kg}" />).
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2024 – Question 2 (Part b):
                  </strong>{' '}
                  Evaluated the pharmacokinetic and pharmacodynamic advantages of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pure stereoisomers
                  </strong>{' '}
                  over racemic mixtures, citing S(+)-ketamine, levobupivacaine, ropivacaine, and cisatracurium.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
