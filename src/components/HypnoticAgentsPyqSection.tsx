import React, { useEffect, useRef, useState } from 'react';
import katex from 'katex';
import { ChevronDown, FileCheck2 } from 'lucide-react';

function MathTex({ tex }: { tex: string }) {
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
    id: 'hyp-pyq-oct-2013-q2',
    title: '1. October 2013 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 2 marks, Part c = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the mechanism of action of propofol. <em>(2 marks)</em>
        </p>
        <p>
          b) How is it eliminated? <em>(2 marks)</em>
        </p>
        <p>
          c) Discuss its suitability for total intravenous anaesthesia (TIVA). <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Candidates performed adequately on basic mechanism and elimination, but many failed to address the core pharmacological principles governing TIVA suitability in Part (c).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\text{GABA}_A" /> Subunit Specificity (Part a):
          </strong>{' '}
          Candidates were expected to specify that propofol binds selectively to the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\beta" />-subunit of the <MathTex tex="\text{GABA}_A" /> receptor
          </strong>{' '}
          in the central nervous system, enhancing chloride (<MathTex tex="\text{Cl}^-" />) conductance to cause neuronal hyperpolarization. Distinction marks required highlighting the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            regulatory role of glycine receptors
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Extrahepatic Elimination (Part b):
          </strong>{' '}
          Propofol is rapidly metabolized in the liver via glucuronidation and sulfation to inactive water-soluble metabolites excreted by the kidneys, with{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            less than 1% excreted unchanged in urine
          </strong>
          . Crucially, candidates often omitted its significant{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            extrahepatic clearance (primarily pulmonary uptake and first-pass metabolism)
          </strong>
          , which accounts for up to 30% of drug elimination.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacological Basis for TIVA (Part c):
          </strong>{' '}
          Candidates lost substantial marks by writing on practical setup—such as programming infusion pumps, syringe selection, or co-administering lidocaine for injection pain—rather than discussing{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">pharmacological principles</strong>:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>High Metabolic Clearance:</em> Clearance exceeds hepatic blood flow (<MathTex tex="30\text{–}60\text{ mL/kg/min}" />) due to combined hepatic and extrahepatic metabolism, preventing cumulative drug plateauing.
            </li>
            <li>
              <em>Inactive Metabolites:</em> Glucuronide and sulfate conjugates are pharmacologically inert.
            </li>
            <li>
              <em>Validated Pharmacokinetic Models:</em> Availability of validated multicompartment infusion algorithms (
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Marsh and Schneider models</strong>) enabling precise target-controlled infusion (TCI) titration to plasma or effect-site targets while avoiding delayed emergence.
            </li>
            <li>
              <em>The Bolus vs. Infusion Fallacy:</em> Many candidates cited propofol&apos;s rapid initial distribution half-life (<MathTex tex="t_{1/2\alpha} \approx 2\text{–}4\text{ min}" />) as the reason for fast offset during TIVA, failing to recognize that{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                redistribution governs recovery only after a single bolus dose, whereas systemic clearance and context-sensitive half-time govern recovery after continuous infusions
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2014-q2',
    title: '2. April 2014 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>Compare and contrast midazolam and dexmedetomidine as sedative agents. <em>(10 marks)</em></p>
    ),
    performance: (
      <span>
        Factual knowledge was generally sound, but candidates struggled with comparative clinical pharmacology and dosing precautions.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structured Comparative Approach:
          </strong>{' '}
          High-scoring answers explicitly contrasted receptor targets (<MathTex tex="\text{GABA}_A" /> benzodiazepine site vs presynaptic/postsynaptic <MathTex tex="\alpha_2" />-adrenoceptors in the locus coeruleus), sedation phenotype (anxiolysis and amnesia vs cooperative, easily arousable NREM-like sedation), cardiorespiratory profiles (mild <MathTex tex="\downarrow \text{SVR}" /> with dose-dependent ventilatory depression vs biphasic blood pressure response, bradycardia, and preserved respiratory drive), and ICU/procedural roles.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Delirium &amp; Anterograde Amnesia:
          </strong>{' '}
          Midazolam reliably produces{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">anterograde amnesia</strong>{' '}
          (advantageous for uncomfortable procedures) but increases the incidence of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ICU delirium</strong> and paradoxical agitation. Dexmedetomidine preserves natural sleep architecture, lacks reliable amnesia, and reduces ICU delirium.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Loading Dose Precaution for Dexmedetomidine:
          </strong>{' '}
          Candidates were penalized for omitting that dexmedetomidine must{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            never be administered as a rapid IV bolus
          </strong>
          ; a slow loading infusion (e.g., <MathTex tex="1\text{ mcg/kg}" /> over 10 minutes) or omission of loading in unstable patients is mandatory to prevent acute <MathTex tex="\alpha_{2\text{B}}" />-mediated vasoconstriction followed by severe bradycardia, sinus arrest, and hypotension.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-oct-2016-q2',
    title: '3. October 2016 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Explain the 3-compartment pharmacokinetic model of propofol following a bolus dose versus a target-controlled infusion (TCI). <em>(4 marks)</em>
        </p>
        <p>
          b) Discuss how its pharmacokinetic properties determine recovery after TCI. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>29.9%</strong>. Candidates frequently confused single-bolus redistribution kinetics with multi-compartment infusion equilibria.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            3-Compartment Architecture:
          </strong>{' '}
          Requires defining central compartment <MathTex tex="V_1" /> (plasma and vessel-rich group), rapid peripheral compartment <MathTex tex="V_2" /> (muscle/lean tissue), and slow peripheral compartment <MathTex tex="V_3" /> (adipose/poorly perfused tissue), governed by intercompartmental rate constants (<MathTex tex="k_{12}, k_{21}, k_{13}, k_{31}" />) and elimination rate constant (<MathTex tex="k_{10}" />).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Bolus vs. TCI (BET Principle):
          </strong>{' '}
          Following a bolus, initial plasma concentration equals <MathTex tex="\text{Dose}/V_1" /> and declines tri-exponentially (<MathTex tex="\alpha" /> redistribution to <MathTex tex="V_2" />, <MathTex tex="\beta" /> distribution to <MathTex tex="V_3" /> plus clearance, <MathTex tex="\gamma" /> terminal elimination). In TCI, the pump administers an initial bolus (<MathTex tex="C_t \times V_1" />), an exponentially decreasing transfer infusion as <MathTex tex="V_2" /> and <MathTex tex="V_3" /> equilibrate, and a constant maintenance infusion (<MathTex tex="C_t \times \text{Clearance}" />) matching <MathTex tex="k_{10}" />.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Recovery &amp; Context-Sensitive Half-Time (CSHT):
          </strong>{' '}
          Upon stopping TCI, plasma concentration falls rapidly because metabolic clearance (<MathTex tex="30\text{–}60\text{ mL/kg/min}" />) exceeds the rate of slow back-diffusion from <MathTex tex="V_3" /> into <MathTex tex="V_1" />. Consequently, propofol&apos;s{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CSHT remains under 40 minutes
          </strong>{' '}
          even after prolonged infusions, allowing rapid awakening once <MathTex tex="C_p" /> falls below the wake-up threshold.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2017-q1',
    title: '4. April 2017 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Define context-sensitive half-time (CSHT) and contrast it with elimination half-time (<MathTex tex="t_{1/2\beta}" />). <em>(5 marks)</em>
        </p>
        <p>
          b) Discuss the pharmacological properties of propofol that make it suitable for intensive care unit (ICU) sedation. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>51.5%</strong>. Many candidates erroneously stated that CSHT requires steady state or provided incomplete definitions.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CSHT vs. Elimination Half-Time (Part a):
          </strong>{' '}
          CSHT is the time required for plasma drug concentration to decline by{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">50%</strong> following{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            cessation of an infusion of a given duration (&quot;context&quot;)
          </strong>
          . Crucially,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CSHT does NOT require steady state
          </strong>{' '}
          to be reached, whereas classic elimination half-life (<MathTex tex="t_{1/2} = 0.693 \times V_d / \text{Cl}" />) assumes a one-compartment steady-state equilibrium and fails to predict offset after multi-compartment infusions. Sketching CSHT curves comparing propofol, remifentanil, fentanyl, and thiopentone earned high marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            ICU Sedation Suitability &amp; Caveats (Part b):
          </strong>{' '}
          Favourable properties include rapid titration, short CSHT (<MathTex tex="< 40\text{ min}" />) permitting daily sedation holds and neurological assessment, anticonvulsant and bronchodilator effects, and reduction of <MathTex tex="\text{CMRO}_2" /> and ICP. Limitations requiring mention include{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Propofol Infusion Syndrome (PRIS)
          </strong>{' '}
          (associated with <MathTex tex="> 4\text{ mg/kg/hr}" /> for <MathTex tex="> 48\text{ hours}" />), hypertriglyceridaemia from the lipid emulsion, hypotension, and absence of analgesia.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2018-q2',
    title: '5. April 2018 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 2 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) List the advantages of total intravenous anaesthesia (TIVA). <em>(3 marks)</em>
        </p>
        <p>
          b) Compare propofol and remifentanil against the properties of an ideal TIVA agent. <em>(2 marks)</em>
        </p>
        <p>
          c) Compare and contrast the Marsh and Schneider pharmacokinetic models for propofol TCI. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>66.9%</strong>. Candidates listed TIVA advantages reliably but struggled with exact compartmental parameters distinguishing Marsh and Schneider.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Advantages of TIVA (Part a):
          </strong>{' '}
          Markedly lower PONV, smoother recovery with reduced emergence delirium, safe in malignant hyperthermia susceptibility, zero operating theatre volatile pollution, preservation of hypoxic pulmonary vasoconstriction (HPV), independence from airway/ventilation delivery (shared airway, bronchoscopy, rigid laryngoscopy), and reduced ICP with preserved cerebral autoregulation.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Ideal TIVA Agent Comparison (Part b):
          </strong>{' '}
          Propofol delivers reliable hypnosis with high metabolic clearance and short CSHT, but causes injection pain, lipid load, and dose-dependent hypotension without analgesia. Remifentanil provides profound analgesia with an ultra-short, context-insensitive half-time (<MathTex tex="\approx 3\text{–}4\text{ min}" />) via non-specific esterase hydrolysis, but lacks hypnotic reliability alone and risks chest wall rigidity and acute opioid-induced hyperalgesia.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Marsh vs. Schneider Pharmacokinetic Models (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Marsh Model:</em> Uses{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">total body weight only</strong>; scales compartments linearly (<MathTex tex="V_1 = 0.228\text{ L/kg}" />, <MathTex tex="\approx 16\text{ L}" /> in a 70 kg adult) with fixed rate constants; Modified Marsh uses faster <MathTex tex="k_{e0} = 1.21\text{ min}^{-1}" />; delivers larger initial induction boluses in plasma-target mode.
            </li>
            <li>
              <em>Schneider Model:</em> Incorporates{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                age, weight, height, and gender (lean body mass via James equation)
              </strong>
              ; employs a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                fixed central compartment <MathTex tex="V_1 = 4.27\text{ L}" />
              </strong>{' '}
              independent of weight; adjusts <MathTex tex="V_2" /> and clearance for age; fixed <MathTex tex="k_{e0} = 0.456\text{ min}^{-1}" /> (peak effect <MathTex tex="\approx 1.6\text{ min}" />); preferred for{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">effect-site targeting (<MathTex tex="C_e" />)</strong>{' '}
              to reduce haemodynamic overshoot in elderly or frail patients.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-oct-2018-q4',
    title: '6. October 2018 — Question 4',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>Compare and contrast midazolam and dexmedetomidine as sedative agents. <em>(10 marks)</em></p>
    ),
    performance: (
      <span>
        Pass rate was <strong>81.6%</strong>. Well answered overall; top marks separated candidates on active metabolites, locus coeruleus signalling, loading precautions, and reversal.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Active Metabolites:
          </strong>{' '}
          Midazolam undergoes hepatic CYP3A4 hydroxylation to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">1-hydroxymidazolam</strong>{' '}
          (active metabolite retaining ~50–80% potency, conjugated to glucuronide and excreted renally—accumulates in renal impairment). Dexmedetomidine undergoes hepatic glucuronidation and CYP2A6 hydroxylation to inactive metabolites excreted in urine.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor &amp; Cellular Signalling:
          </strong>{' '}
          Midazolam acts allosterically at the <MathTex tex="\alpha/\gamma" /> interface of <MathTex tex="\text{GABA}_A" /> receptors to increase <MathTex tex="\text{Cl}^-" /> channel opening frequency. Dexmedetomidine activates presynaptic and postsynaptic{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_2" />-adrenoceptors in the locus coeruleus
          </strong>{' '}
          (<MathTex tex="G_i" />-coupled <MathTex tex="\downarrow \text{cAMP}" />, <MathTex tex="\uparrow \text{K}^+" /> efflux, hyperpolarization, and reduced noradrenaline release).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Dosing &amp; Reversal:
          </strong>{' '}
          Dexmedetomidine loading regimen is{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="1\text{ mcg/kg}" /> over 10 minutes
          </strong>{' '}
          followed by <MathTex tex="0.2\text{–}0.7\text{ mcg/kg/hr}" />. Midazolam has a specific competitive benzodiazepine antagonist (
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">flumazenil</strong>, short half-life <MathTex tex="\approx 50\text{ min}" /> risking resedation); dexmedetomidine has no routine clinical reversal agent (atipamezole is non-clinical/veterinary).
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2019-q1b',
    title: '7. April 2019 — Question 1 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total)</em>
      </span>
    ),
    questionContent: (
      <p>Outline the receptor mechanisms of action of intravenous anaesthetic agents. <em>(5 marks)</em></p>
    ),
    performance: (
      <span>
        Overall pass rate for Question 1 was <strong>74.4%</strong>, but <strong>many candidates failed Part (b)</strong> by naming only <MathTex tex="\text{GABA}_A" /> without subunit specificity or alternative receptor targets.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\text{GABA}_A" /> Receptor Subunit Targets:
          </strong>{' '}
          Pentameric ligand-gated <MathTex tex="\text{Cl}^-" /> ionophores (<MathTex tex="2\alpha, 2\beta, 1\gamma" />). Propofol, etomidate (<MathTex tex="\beta_2/\beta_3" /> N265 selectivity), and barbiturates bind distinct sites on{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\beta" />-subunits
          </strong>{' '}
          to prolong <MathTex tex="\text{Cl}^-" /> channel opening and hyperpolarize neurons, whereas benzodiazepines bind the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha/\gamma" /> interface
          </strong>{' '}
          to increase opening frequency.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Non-GABAergic Primary Receptors:
          </strong>{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">NMDA glutamate receptors</strong>{' '}
          (non-competitive antagonism by ketamine at the phencyclidine intrachannel site blocking <MathTex tex="\text{Ca}^{2+}/\text{Na}^+" /> influx) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_2" />-adrenoceptors
          </strong>{' '}
          in the locus coeruleus and spinal dorsal horn (dexmedetomidine).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Modulatory &amp; Secondary Targets (Distinction Marks):
          </strong>{' '}
          Examiners rewarded candidates who included{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">glycine receptors</strong>{' '}
          (potentiated by propofol/thiopentone in spinal cord and brainstem),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            neuronal nicotinic acetylcholine receptors (nAChR)
          </strong>{' '}
          (inhibited by propofol, thiopentone, and ketamine),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            two-pore domain potassium (<MathTex tex="\text{K}_{2\text{P}}" />) channels
          </strong>
          , and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">HCN channels</strong>{' '}
          (inhibited by propofol and ketamine).
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2019-q4',
    title: '8. April 2019 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the hypnotic and non-hypnotic clinical uses of propofol. <em>(4 marks)</em>
        </p>
        <p>
          b) Compare and contrast the central nervous system (CNS) effects of propofol and sevoflurane. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>84.1%</strong>. Well answered overall; highest marks went to candidates detailing flow-metabolism coupling and MAC-dependent sevoflurane thresholds.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Hypnotic &amp; Non-Hypnotic Uses (Part a):
          </strong>{' '}
          Hypnotic uses include induction and maintenance of general anaesthesia (TIVA/TCI), procedural sedation, and ICU sedation. Non-hypnotic uses include{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">antiemesis</strong> (sub-hypnotic <MathTex tex="10\text{–}20\text{ mg}" /> IV boluses or low-dose infusion),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">antipruritic therapy</strong>{' '}
          (neuraxial opioid-induced or cholestatic pruritus),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            refractory status epilepticus
          </strong>
          , severe bronchospasm, and treatment of emergence agitation.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CNS Comparison — Propofol vs. Sevoflurane (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Similarities:</em> Dose-dependent reduction in <MathTex tex="\text{CMRO}_2" />, burst suppression at high concentrations (propofol reliably achieves an isoelectric EEG), and preserved <MathTex tex="\text{CO}_2" /> reactivity at clinical doses.
            </li>
            <li>
              <em>Differences:</em> Propofol decreases CBF proportionally to <MathTex tex="\downarrow \text{CMRO}_2" />,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                preserving flow-metabolism coupling and autoregulation
              </strong>{' '}
              while reducing ICP. Sevoflurane causes direct cerebral vasodilation; at{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="> 1.0\text{ MAC}" /> it uncouples CBF from <MathTex tex="\text{CMRO}_2" />
              </strong>{' '}
              (luxury perfusion, rising CBF and ICP) and impairs autoregulation, while concentrations{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                <MathTex tex="> 1.5\text{ MAC}" />
              </strong>{' '}
              (especially with hyperventilation) can provoke epileptiform spike-and-wave EEG discharges.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2021-q2b',
    title: '9. April 2021 — Question 2 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total)</em>
      </span>
    ),
    questionContent: (
      <p>
        Draw and label the plasma concentration, effect-site concentration, and infusion rate versus time curves for a propofol TCI targeting <MathTex tex="C_t = 4\text{ mcg/mL}" />, explaining the underlying pharmacokinetic principles. <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Pass rate was <strong>49.5%</strong> (mean score <strong>4.23/10</strong>). Candidates struggled to connect the infusion rate profile to the BET principle.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mandatory Graphical Elements:
          </strong>{' '}
          Clearly labelled axes showing (1) plasma target concentration (<MathTex tex="C_p" />) rising rapidly to plateau at <MathTex tex="4\text{ mcg/mL}" /> while effect-site concentration (<MathTex tex="C_e" />) follows a delayed hysteresis curve governed by <MathTex tex="k_{e0}" /> until equilibration at <MathTex tex="4\text{ mcg/mL}" />, and (2) pump infusion rate showing an initial vertical bolus spike followed by an exponentially decaying infusion settling toward a constant maintenance plateau.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            BET Principle Mathematical Breakdown:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Bolus:</em> Loading dose = <MathTex tex="C_t \times V_1" /> rapidly fills the central compartment.
            </li>
            <li>
              <em>Elimination:</em> Basal constant infusion = <MathTex tex="C_t \times \text{Clearance}" /> replaces drug irreversibly cleared from <MathTex tex="V_1" />.
            </li>
            <li>
              <em>Transfer:</em> Exponentially declining supplementary infusion compensates for net drug transfer into <MathTex tex="V_2" /> and <MathTex tex="V_3" />; as peripheral compartments equilibrate with <MathTex tex="C_t" />, the concentration gradient narrows and transfer rate approaches zero.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2022-q2',
    title: '10. April 2022 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 3 marks, Part c = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) List the constituents of a 1% propofol ampoule. <em>(1 mark)</em>
        </p>
        <p>
          b) Outline the features of propofol that approximate an ideal intravenous induction agent. <em>(3 marks)</em>
        </p>
        <p>
          c) Explain the cellular and physiological mechanisms by which propofol affects the cardiovascular system. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>43%</strong>. Candidates dropped straightforward marks on exact emulsion constituents in Part (a) and cellular vascular mechanisms in Part (c).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            1% Propofol Ampoule Constituents (Part a):
          </strong>{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">10% soybean oil</strong> (long-chain or MCT/LCT triglyceride lipid phase),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">2.25% glycerol</strong> (isotonicity),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">1.2% purified egg phosphatide</strong> (lecithin emulsifier),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">sodium hydroxide (NaOH)</strong> to adjust pH to <MathTex tex="7.0\text{–}8.5" />, and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">disodium edetate (EDTA, 0.005%)</strong> or sodium metabisulfite as an antimicrobial preservative in specific preparations.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Ideal Induction Properties (Part b):
          </strong>{' '}
          Onset within one arm-brain circulation time (<MathTex tex="t_{1/2 k_{e0}} \approx 2.6\text{ min}" />), rapid clear-headed emergence, high clearance with short CSHT, antiemetic and anticonvulsant properties, minimal histamine release, and reduced <MathTex tex="\text{CMRO}_2" /> and ICP.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular Cellular &amp; Physiological Mechanisms (Part c):
          </strong>{' '}
          Propofol reduces MAP by 20–40% via three integrated mechanisms:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Arterial &amp; Venous Vasodilation (<MathTex tex="\downarrow \text{SVR}" /> &amp; <MathTex tex="\downarrow" /> Preload):</em> Direct inhibition of L-type voltage-gated <MathTex tex="\text{Ca}^{2+}" /> channels and protein kinase C-mediated myofilament <MathTex tex="\text{Ca}^{2+}" /> sensitivity in vascular smooth muscle, endothelial nitric oxide (<MathTex tex="\text{NO}" />) release, and central medullary sympatholysis.
            </li>
            <li>
              <em>Baroreceptor Reflex Blunting:</em> Resets and attenuates the arterial baroreceptor reflex, preventing compensatory reflex tachycardia despite marked hypotension.
            </li>
            <li>
              <em>Direct Negative Inotropy:</em> Dose-dependent reduction in myocardial contractility mediated by decreased transsarcolemmal L-type <MathTex tex="\text{Ca}^{2+}" /> influx and impaired sarcoplasmic reticulum <MathTex tex="\text{Ca}^{2+}" /> handling.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-oct-2022-q3',
    title: '11. October 2022 — Question 3',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Compare and contrast the cardiovascular and central nervous system effects of propofol and dexmedetomidine. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Candidates demonstrated reasonable clinical knowledge but frequently omitted receptor-subtype specificity (<MathTex tex="\alpha_{2\text{B}}" /> vs <MathTex tex="\alpha_{2\text{A}}" />) underlying dexmedetomidine&apos;s biphasic response.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular Comparison:
          </strong>{' '}
          Propofol causes monophasic, dose-dependent hypotension (<MathTex tex="\downarrow \text{SVR}" />, venodilation, mild negative inotropy) with blunted baroreceptor reflex compensation. Dexmedetomidine produces a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">biphasic response</strong>: initial transient hypertension and reflex bradycardia via peripheral postjunctional{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_{2\text{B}}" />-adrenoceptors
          </strong>{' '}
          on vascular smooth muscle (especially during loading), followed by sustained hypotension and bradycardia from central{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_{2\text{A}}" />-mediated sympatholysis
          </strong>{' '}
          and enhanced vagal tone.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CNS Comparison:
          </strong>{' '}
          Propofol produces dose-dependent <MathTex tex="\text{GABA}_A" />-mediated hypnosis, loss of airway reflexes, and amnesia; dexmedetomidine acts in the locus coeruleus to replicate endogenous{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">NREM Stage 2 sleep</strong>{' '}
          (cooperative, arousable sedation without reliable amnesia). Both reduce <MathTex tex="\text{CMRO}_2" /> and CBF while preserving <MathTex tex="\text{CO}_2" /> reactivity and flow-metabolism coupling. Propofol lacks analgesia and is strongly anticonvulsant, whereas dexmedetomidine provides spinal dorsal horn <MathTex tex="\alpha_2" />-mediated analgesia and preserves epileptiform EEG activity during awake functional neurosurgery.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2023-q2',
    title: '12. April 2023 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 4 marks, Part b = 6 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the properties of an ideal intravenous anaesthetic agent. <em>(4 marks)</em>
        </p>
        <p>
          b) Compare and contrast the cardiovascular and respiratory effects of propofol and etomidate. <em>(6 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Almost all candidates passed.</strong> Strong scripts categorized Part (a) cleanly across physicochemical, pharmacokinetic, and pharmacodynamic domains.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Ideal IV Anaesthetic Properties (Part a):
          </strong>{' '}
          Systematic three-domain structure: physicochemical (water-soluble, neutral pH, stable, painless on injection, safe extravasation), pharmacokinetic (1 arm-brain onset, high clearance, inactive metabolites, short CSHT), and pharmacodynamic (wide therapeutic index, minimal cardiorespiratory depression, analgesia, antiemetic, reduced <MathTex tex="\text{CMRO}_2" />/ICP, no histamine release or adrenal suppression).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Propofol vs. Etomidate — CVS &amp; Respiratory (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cardiovascular:</em> Propofol induces pronounced <MathTex tex="\downarrow \text{MAP}" /> (<MathTex tex="\downarrow \text{SVR}" />, <MathTex tex="\downarrow" /> preload, negative inotropy) and blunts baroreflexes. Etomidate provides exceptional{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">haemodynamic stability</strong>{' '}
              (<MathTex tex="\le 10\%" /> MAP fall; preserves SVR, myocardial contractility, cardiac output, and baroreceptor reflexes—preserving coronary perfusion in severe aortic stenosis, IHD, or shock).
            </li>
            <li>
              <em>Respiratory:</em> Propofol causes marked respiratory depression, apnoea (up to 25–35%), bronchodilation, and profound suppression of upper airway reflexes (ideal for LMA insertion). Etomidate causes{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">minimal respiratory depression</strong>{' '}
              (brief mild hyperventilation followed by slight <MathTex tex="\downarrow V_T" />, apnoea <MathTex tex="< 10\%" />) and preserves laryngeal tone (poorer LMA conditions). Note also etomidate&apos;s reversible <MathTex tex="11\beta" />-hydroxylase adrenal cortical suppression even after a single bolus.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2024-q3',
    title: '13. April 2024 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks [i = 1.5, ii = 1.5], Part b = 7 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the mechanism of action of: (i) midazolam <em>(1.5 marks)</em> and (ii) ketamine <em>(1.5 marks)</em>.
        </p>
        <p>
          b) Compare and contrast the central nervous system (CNS) effects of midazolam and ketamine. <em>(7 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>71.36%</strong>. Candidates answered Part (a) well, while top scripts in Part (b) systematically contrasted neurovascular coupling, ICP, EEG, and analgesia.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Mechanisms (Part a):
          </strong>{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Midazolam</strong> binds allosterically at the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha/\gamma" /> subunit interface of the <MathTex tex="\text{GABA}_A" /> receptor
          </strong>
          , increasing the <strong className="text-[#231F20] dark:text-[#E6E2DA]">frequency</strong> of <MathTex tex="\text{Cl}^-" /> channel opening in the presence of endogenous GABA (ceiling effect).{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Ketamine</strong> acts as a non-competitive antagonist at the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            phencyclidine (PCP) intrachannel binding site of the NMDA receptor
          </strong>
          , blocking <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Na}^+" /> influx and uncoupling thalamocortical from limbic pathways (with secondary <MathTex tex="\mu/\kappa" />-opioid, monoaminergic, and HCN1 modulation).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            CNS Similarities &amp; Differences (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Clinical State:</em> Midazolam produces anxiolysis, sedation, anterograde amnesia, and central muscle relaxation; ketamine produces{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">dissociative anaesthesia</strong>{' '}
              (catalepsy, nystagmus, preserved airway/corneal reflexes).
            </li>
            <li>
              <em>Cerebral Haemodynamics (<MathTex tex="\text{CBF}, \text{CMRO}_2, \text{ICP}" />):</em> Midazolam decreases <MathTex tex="\text{CMRO}_2" />, CBF, and ICP while preserving <MathTex tex="\text{CO}_2" /> reactivity. Ketamine increases <MathTex tex="\text{CMRO}_2" />, CBF, and ICP via direct cerebral vasodilation and sympathetic stimulation (attenuated by normocapnia and co-administered GABAergic agents).
            </li>
            <li>
              <em>Analgesia, Seizures &amp; Emergence:</em> Midazolam is a potent anticonvulsant without analgesia; ketamine provides potent somatic analgesia and prevents central sensitization, induces EEG excitation, and causes emergence hallucinations (attenuated by midazolam).
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-oct-2024-q2',
    title: '14. October 2024 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 6 marks, Part b = 4 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the pharmacokinetics of propofol relevant to total intravenous anaesthesia (TIVA). <em>(6 marks)</em>
        </p>
        <p>
          b) Discuss the considerations when using propofol TIVA in geriatric patients. <em>(4 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Pass rate was <strong>39.66%</strong>. Candidates frequently omitted quantitative clearance/protein-binding data, active 4-hydroxypropofol potency, and specific elderly PK/PD alterations.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Propofol TIVA Pharmacokinetics (Part a):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Distribution &amp; Binding:</em> Highly lipophilic (<MathTex tex="\text{p}K_a = 11" />, unionized at pH 7.4); <MathTex tex="> 98\%" /> bound to plasma albumin and erythrocytes; 3-compartment model (<MathTex tex="t_{1/2\alpha} \approx 2\text{–}4\text{ min}" />, <MathTex tex="t_{1/2\beta} \approx 30\text{–}60\text{ min}" />, large <MathTex tex="V_{d(\text{ss})} \approx 2\text{–}10\text{ L/kg}" />, <MathTex tex="t_{1/2\gamma} \approx 4\text{–}24\text{ h}" />).
            </li>
            <li>
              <em>Metabolism &amp; Clearance:</em> Rapid hepatic glucuronidation (UGT1A9) and CYP2B6/2C9 hydroxylation to{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">4-hydroxypropofol</strong>{' '}
              (retaining roughly <strong className="text-[#231F20] dark:text-[#E6E2DA]">1/3 potency</strong> before conjugation to inactive glucuronide/sulfate metabolites), plus{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">~30% extrahepatic (pulmonary/renal) clearance</strong>. Total clearance (<MathTex tex="30\text{–}60\text{ mL/kg/min}" />) exceeds hepatic blood flow, keeping CSHT <MathTex tex="< 40\text{ min}" />.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Geriatric TIVA Considerations (Part b):
          </strong>{' '}
          Elderly patients have a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            smaller central compartment (<MathTex tex="V_1" />)
          </strong>{' '}
          and reduced intercompartmental/hepatic clearance (higher peak <MathTex tex="C_p" /> and slower offset), reduced cardiac output (prolonged arm-brain equilibration time—avoid rapid redosing), and heightened CNS and myocardial sensitivity (lower <MathTex tex="C_{e50}" /> and severe hypotension). Use the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Schneider model</strong>{' '}
          (age-adjusted, fixed <MathTex tex="V_1 = 4.27\text{ L}" />), lower <MathTex tex="C_e" /> targets, and processed EEG monitoring; benefits include{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            reduced PONV and lower postoperative delirium (POD)
          </strong>{' '}
          risk compared with deep volatile anaesthesia.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-apr-2025-q6b',
    title: '15. April 2025 — Question 6 (Part b)',
    marksAllocated: (
      <span>
        4 marks <em>(out of 10 marks total)</em>
      </span>
    ),
    questionContent: (
      <p>
        Discuss the physicochemical and pharmacokinetic properties of midazolam that make it suitable for premedication. <em>(4 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Overall pass rate for Question 6 was <strong>18.1%</strong>. Candidates failed to connect midazolam&apos;s pH-dependent tautomerism to parenteral tolerability and oral bioavailability.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            pH-Dependent Imidazole Ring Tautomerism:
          </strong>{' '}
          Midazolam is formulated in acidic aqueous solution (<MathTex tex="\text{pH} < 4.0" />, typically <MathTex tex="\text{pH } 3.5" />), where the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">imidazole ring remains open</strong>, rendering the drug water-soluble without propylene glycol or lipid solvents (painless IV/IM injection and no thrombophlebitis). At physiological blood{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\text{pH } 7.4" />
          </strong>
          , the ring closes spontaneously, converting midazolam into a lipophilic molecule that rapidly crosses the blood-brain barrier and mucosal membranes.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Premedication Pharmacokinetics:
          </strong>{' '}
          Rapid oral absorption with{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            oral bioavailability (<MathTex tex="F" />) of 40–50%
          </strong>{' '}
          due to CYP3A4 intestinal/hepatic first-pass extraction (paediatric oral dose <MathTex tex="0.2\text{–}0.5\text{ mg/kg}" />, onset 20–30 min); IM bioavailability <MathTex tex="> 80\text{–}90\%" />; short elimination half-life (<MathTex tex="1.5\text{–}2.5\text{ hours}" />) minimizing prolonged hangover while delivering reliable anxiolysis and anterograde amnesia.
        </li>
      </ul>
    ),
  },
  {
    id: 'hyp-pyq-oct-2025-q2',
    title: '16. October 2025 — Question 2',
    marksAllocated: (
      <span>
        10 marks <em>(a = 2, b = 2, c = 3, d = 3)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Describe the sedative profile of dexmedetomidine. <em>(2 marks)</em>
        </p>
        <p>
          b) Explain its mechanism of action and receptor selectivity. <em>(2 marks)</em>
        </p>
        <p>
          c) Describe its cardiovascular effects. <em>(3 marks)</em>
        </p>
        <p>
          d) Discuss its advantages in intensive care unit (ICU) sedation. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Candidates scored strongly when explicitly citing NREM Stage 2 sleep architecture, the 1600:1 selectivity ratio, biphasic haemodynamics, and ICU delirium/weaning benefits.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Sedative Profile (Part a):
          </strong>{' '}
          Induces cooperative, easily arousable sedation closely mimicking endogenous{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">NREM Stage 2 sleep</strong>; patients awaken to verbal or tactile stimuli to follow commands and return to sleep undisturbed, with preserved respiratory drive and minimal upper airway obstruction.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanism &amp; Selectivity (Part b):
          </strong>{' '}
          Potent, selective <MathTex tex="\alpha_2" />-adrenoceptor agonist (
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            <MathTex tex="\alpha_2 : \alpha_1 \approx 1600 : 1" />
          </strong>{' '}
          vs clonidine <MathTex tex="220:1" />). Binding to <MathTex tex="\alpha_{2\text{A}}" /> receptors in the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">locus coeruleus</strong>{' '}
          activates <MathTex tex="G_i" />-proteins (<MathTex tex="\downarrow \text{cAMP}" />, <MathTex tex="\uparrow \text{K}^+" /> efflux/hyperpolarization, <MathTex tex="\downarrow \text{Ca}^{2+}" /> entry), inhibiting noradrenaline release and disinhibiting the sleep-promoting ventrolateral preoptic nucleus (VLPO).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cardiovascular Effects (Part c):
          </strong>{' '}
          Classic{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">biphasic response</strong>: initial peripheral postjunctional <MathTex tex="\alpha_{2\text{B}}" />-mediated vasoconstriction (<MathTex tex="\uparrow \text{SVR}" />, transient hypertension, baroreceptor bradycardia) during rapid loading, followed by sustained central <MathTex tex="\alpha_{2\text{A}}" />-mediated sympatholysis (<MathTex tex="\downarrow \text{MAP}" />, <MathTex tex="\downarrow \text{HR}" />, enhanced vagal tone with risk of sinus arrest or AV block).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            ICU Advantages (Part d):
          </strong>{' '}
          Reduces incidence and duration of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ICU delirium</strong> compared with benzodiazepines or propofol; facilitates neurological assessment and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            weaning/extubation from mechanical ventilation
          </strong>{' '}
          without respiratory depression; provides spinal dorsal horn <MathTex tex="\alpha_2" /> analgesia with opioid-sparing effects; and attenuates sympathetic stress and shivering.
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'hyp-pyq-cross-topic';

export function HypnoticAgentsPyqSection() {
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
    <section id="hyp-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Hypnotic Agents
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

        {/* High-Yield Cross-Topic Examination Touchpoints */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                High-Yield Cross-Topic Examination Touchpoints on Hypnotic Agents
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2013 · Oct 2014 · Apr 2015 · Oct 2015 · Apr 2016 · Apr 2021 · Apr 2024
              </span>
            </div>

            <p className="text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
              Beyond dedicated induction-agent essays, hypnotic pharmacology is frequently tested within general pharmacokinetics, pharmacodynamics, stereochemistry, and crisis management questions across the written papers:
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
                    Liver Cirrhosis &amp; Hypoalbuminaemia (October 2014 – Q3b):
                  </strong>{' '}
                  Hypoalbuminaemia increases the unbound free fraction of highly protein-bound agents (thiopentone ~85%, propofol ~98%, midazolam ~95%), reducing required induction doses and exaggerating toxicity. Hepatic cirrhosis impairs Phase I CYP oxidation (prolonging midazolam/diazepam clearance) far more than glucuronidation or extrahepatic propofol metabolism.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Isobologram: Propofol + Remifentanil Synergy (April 2015 – Q3c):
                  </strong>{' '}
                  Classic demonstration of{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    pharmacodynamic supra-additivity (synergism)
                  </strong>
                  : the isobole bows markedly below the straight line of additivity, enabling substantial reductions in target propofol <MathTex tex="C_e" /> (and attenuating hypotension) when co-infused with remifentanil.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Intraoperative Hypertensive Crisis (October 2015 – Q6):
                  </strong>{' '}
                  Distinguishing inadequate anaesthetic depth or surgical stimulation (responsive to deepening propofol/opioid/volatile delivery) from hypercapnia, phaeochromocytoma, or awareness; propofol lowers blood pressure via central sympatholysis and vascular smooth muscle dilation.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Rectal Route of Administration (October 2013 – Q1b &amp; April 2016 – Q1b):
                  </strong>{' '}
                  Rectal midazolam or methohexitone/thiopentone bypasses roughly 50% of hepatic first-pass metabolism because middle and inferior rectal veins drain via internal iliac veins directly into the inferior vena cava (whereas the superior rectal vein enters the portal system), though absorption remains variable.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Frequency vs. Duration of <MathTex tex="\text{Cl}^-" /> Channel Opening (April 2021 – Q6a):
                  </strong>{' '}
                  Core <MathTex tex="\text{GABA}_A" /> distinction:{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    benzodiazepines (midazolam)
                  </strong>{' '}
                  increase the <strong className="text-[#231F20] dark:text-[#E6E2DA]">frequency</strong>{' '}
                  of <MathTex tex="\text{Cl}^-" /> channel opening (requiring endogenous GABA and exhibiting a ceiling effect), whereas{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    barbiturates (thiopentone) and propofol
                  </strong>{' '}
                  increase the <strong className="text-[#231F20] dark:text-[#E6E2DA]">duration</strong>{' '}
                  of channel opening (and display direct GABA-mimetic agonist activity at high doses without a ceiling).
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    Stereoisomerism of <MathTex tex="R(+)" />-Etomidate (April 2024 – Q2b.i):
                  </strong>{' '}
                  Etomidate possesses a chiral centre and is formulated solely as the active{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    <MathTex tex="R(+)" />-enantiomer
                  </strong>
                  , which exhibits roughly 10-fold greater hypnotic potency at <MathTex tex="\beta_2/\beta_3" />-containing <MathTex tex="\text{GABA}_A" /> receptors than the <MathTex tex="S(-)" />-isomer (paralleling the <MathTex tex="S(+)" />-ketamine stereoisomer advantage over racemic ketamine).
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
