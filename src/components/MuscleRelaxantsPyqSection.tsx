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
    id: 'mr-pyq-oct-2014-q4',
    title: '1. October 2014 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 7 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly describe the pharmacodynamic interactions between two drugs when administered together?{' '}
          <em>(3 marks)</em>
        </p>
        <p>
          b) Explain the drug interactions affecting neuromuscular blocking agents. <em>(7 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        Only around <strong>40% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacodynamic Definitions &amp; Isobolograms (Part a):
          </strong>{' '}
          Candidates were expected to define and differentiate additive, synergistic, potentiation, and antagonistic drug interactions, providing relevant anaesthetic examples for each. Candidates scored poorly in this section; only a few were able to correctly draw and label an isobologram to illustrate synergy versus additivity.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Completeness of Drug Classes (Part b):
          </strong>{' '}
          Surprisingly few candidates could produce a comprehensive list of drugs that interact pharmacodynamically with depolarising (DMRs) and non-depolarising muscle relaxants (NDMRs). Most candidates merely listed drugs without explaining the underlying molecular mechanisms responsible for the interaction.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Expected Interaction Mechanisms:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Volatile inhalational agents:</em> Central depression of somatic motor reflexes, enhancement of receptor affinity, and post-junctional membrane stabilising actions.
            </li>
            <li>
              <em>Antibiotics (aminoglycosides, polymyxins, clindamycin):</em> Pre-junctional reduction of acetylcholine release by competing with calcium influx, and post-junctional receptor blockade.
            </li>
            <li>
              <em>Magnesium sulphate &amp; Calcium channel blockers:</em> Inhibition of pre-junctional voltage-gated calcium entry, reducing quantal acetylcholine exocytosis, and stabilisation of the post-junctional motor end-plate.
            </li>
            <li>
              <em>Local anaesthetics &amp; Antiarrhythmics (quinidine):</em> Neuronal and sarcolemmal sodium channel blockade and interference with neuromuscular transmission.
            </li>
            <li>
              <em>Other relevant interactions:</em> Lithium, frusemide, calcium chloride, and anticholinesterases/sugammadex.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Omission of Inter-Relaxant Dynamics:
          </strong>{' '}
          Very few candidates discussed the pharmacological relationships between different neuromuscular blockers: NDMR–NDMR interactions (synergism between aminosteroids and benzylisoquinoliniums) or NDMR–DMR interactions (prior sub-paralytic NDMR attenuates suxamethonium fasciculations and increases its dose requirement).
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2015-q1',
    title: '2. April 2015 — Question 1',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 4 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the mechanism of spontaneous recovery from neuromuscular blockade following the administration of rocuronium.{' '}
          <em>(1 mark)</em>
        </p>
        <p>
          b) Which classes of drugs can be used to antagonise the action of rocuronium and briefly describe their mechanism of actions.{' '}
          <em>(4 marks)</em>
        </p>
        <p>
          c) What are the advantages and disadvantages of these antagonist drugs. <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>87% of candidates passed</strong> (highest mark 8.0/10, lowest 3.0/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Spontaneous Recovery Kinetics (Part a):
          </strong>{' '}
          Many candidates spent excessive time describing rocuronium&apos;s receptor blockade at the motor end-plate (which gained no marks) instead of outlining spontaneous recovery. Spontaneous recovery occurs via{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            diffusion of rocuronium down its concentration gradient away from the post-junctional nicotinic receptors into the perijunctional extracellular fluid and plasma
          </strong>
          , followed by redistribution and hepatic/biliary excretion.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Antagonist Mechanisms (Part b):
          </strong>{' '}
          Well answered overall. For anticholinesterases (neostigmine), full marks required describing the reversible inhibition of acetylcholinesterase, the formation of an intermediate carbamylated enzyme complex, and the resulting accumulation of acetylcholine that competitively displaces rocuronium from nicotinic receptors. For selective relaxant binding agents (sugammadex), candidates successfully described the modified{' '}
          <MathTex tex="\gamma" />-cyclodextrin lipophilic core encapsulating rocuronium in a 1:1 ratio, but only one candidate mentioned the thermodynamic binding forces (hydrophobic interactions, Van der Waals forces, and hydrogen bonds).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comparative Profiles (Part c):
          </strong>{' '}
          Candidates scored well by systematically contrasting:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Neostigmine:</em> Muscarinic side effects (bradycardia, bronchospasm, salivation) necessitating an antimuscarinic co-agent; ceiling effect preventing reversal of profound/deep blocks; delayed onset; and potential for paradoxical muscle weakness if given in excess.
            </li>
            <li>
              <em>Sugammadex:</em> Ability to achieve rapid reversal of deep and immediate neuromuscular blockade (including &ldquo;cannot intubate, cannot oxygenate&rdquo; scenarios); lack of autonomic/cholinergic disturbances; inactivity against benzylisoquinoliniums; high drug acquisition cost; risk of hypersensitivity/anaphylaxis; and binding/inactivation of oral progestogen contraceptives.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2015-q5',
    title: '3. October 2015 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly outline the mechanism of action of non-depolarising neuromuscular blockers at the neuromuscular junction.{' '}
          <em>(2 marks)</em>
        </p>
        <p>
          b) Discuss the factors that prolong the duration of action of non-depolarizing neuromuscular blocking agents.{' '}
          <em>(8 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>83.7% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Receptor Stoichiometry &amp; Safety Margin (Part a):
          </strong>{' '}
          Non-depolarising muscle relaxants (NDMRs) function as competitive antagonists at post-junctional nicotinic acetylcholine receptors (nAChR) on the motor end-plate. Normal physiological channel opening requires the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            simultaneous binding of two acetylcholine molecules to both <MathTex tex="\alpha" />-subunits
          </strong>{' '}
          of the pentameric receptor. NDMRs bind competitively to one or both <MathTex tex="\alpha" />-subunits, preventing acetylcholine binding and channel opening. Due to the neuromuscular &ldquo;margin of safety&rdquo;,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            more than 75% of post-junctional receptors must be occupied before twitch depression is observed, and 90–95% receptor occupancy is required for complete motor blockade
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Systematic Structuring of Prolonging Factors (Part b):
          </strong>{' '}
          High-scoring candidates categorised factors systematically:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Physiological/Pathological:</em> Extremes of age (neonates due to immature junctions and larger{' '}
              <MathTex tex="V_d" />; elderly due to decreased renal/hepatic clearance), hypothermia (decreased enzymatic clearance and delayed biliary excretion), and respiratory/metabolic acidosis (increases receptor affinity and reduces clearance).
            </li>
            <li>
              <em>Electrolyte derangements:</em> Hypokalaemia (hyperpolarises the motor end-plate, reducing excitability), hypermagnesaemia (competitively inhibits presynaptic calcium entry, reducing acetylcholine release), and hypocalcaemia.
            </li>
            <li>
              <em>Neuromuscular diseases:</em> Myasthenia gravis (reduced density of functional post-junctional nAChRs increases sensitivity to NDMRs).
            </li>
            <li>
              <em>Organ dysfunction:</em> Severe hepatic and renal failure impairing elimination of organ-dependent steroidals (vecuronium, pancuronium, rocuronium).
            </li>
            <li>
              <em>Pharmacological interactions:</em> Inhalational anaesthetics (sevoflurane, desflurane), aminoglycoside antibiotics, calcium channel blockers, local anaesthetics, antiarrhythmics (quinidine), and frusemide.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Terminology Pitfall:
          </strong>{' '}
          A few candidates erroneously referred to non-depolarising neuromuscular blockade as a &ldquo;Phase II block&rdquo;. While both share features on train-of-four stimulation (fade and post-tetanic facilitation), Phase II block specifically denotes the desensitisation blockade resulting from prolonged or repeated exposure to depolarising agents (suxamethonium).
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2017-q2',
    title: '4. April 2017 — Question 2 (Cross-Topic: Plasma Esterase Hydrolysis)',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Briefly describe the roles of plasma esterases on drugs used in anaesthesia. <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>72.8% of candidates passed</strong> (115 out of 158 candidates; marks averaged 5–6/10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Classification of Esterase Families:
          </strong>{' '}
          Candidates were expected to classify esterases into three distinct biological groups:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Plasma cholinesterase (butyrylcholinesterase / pseudocholinesterase):</em> Synthesised by the liver; responsible for hydrolysing the neuromuscular blockers{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">suxamethonium</strong> and the benzylisoquinolinium{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">mivacurium</strong>, as well as ester local anaesthetics (procaine, chloroprocaine).
            </li>
            <li>
              <em>Red blood cell cholinesterase (acetylcholinesterase / true cholinesterase):</em> Hydrolyses acetylcholine and esmolol (via red blood cell cytosolic esterases).
            </li>
            <li>
              <em>Non-specific tissue and plasma esterases:</em> Hydrolyse{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">atracurium</strong> (approx. 33% via non-specific ester hydrolysis alongside Hofmann elimination) and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">remifentanil</strong>.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mivacurium Hydrolysis Specifics:
          </strong>{' '}
          The rate of mivacurium hydrolysis by plasma cholinesterase is{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">70–90% of that of suxamethonium</strong>. Candidates were expected to explain that patients with genetic variants of plasma cholinesterase (atypical pseudocholinesterase) or acquired enzyme deficiencies exhibit prolonged neuromuscular blockade with mivacurium similar to suxamethonium apnoea.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Factual Inaccuracies:
          </strong>{' '}
          Candidates forfeited marks by stating that mivacurium is hydrolysed by non-specific esterases, or confusing amide and ester local anaesthetics.
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2017-q4',
    title: '5. October 2017 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Write short notes on:</p>
        <p className="pl-4">
          a) Suxamethonium apnoea <em>(5 marks)</em>
        </p>
        <p className="pl-4">
          b) Characteristics of neuromuscular blockade reversal of neostigmine and sugammadex <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>61.25% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pathophysiological Basis of Suxamethonium Apnoea (Part a):
          </strong>{' '}
          Candidates were expected to distinguish:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Genetic/Atypical Plasma Cholinesterase:</em> Homozygous or heterozygous inheritance of atypical (Eu/Ea), fluoride-resistant (Ef), or silent (Es) gene alleles, characterized by low{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">dibucaine and fluoride numbers</strong> (which reflect qualitative enzyme function rather than circulating enzyme quantity).
            </li>
            <li>
              <em>Acquired Enzyme Deficiencies:</em> Severe liver disease, third-trimester pregnancy, extensive thermal burns, advanced malignancy, cardiac failure, malnutrition, and elderly age.
            </li>
            <li>
              <em>Iatrogenic/Drug-Induced:</em> Anticholinesterases (neostigmine, organophosphates), metoclopramide, cyclophosphamide, and MAOIs.
            </li>
            <li>
              <em>Clinical Course:</em> Prolongation of motor paralysis and apnoea lasting 2–4 hours (heterozygotes) or up to 6–8 hours (homozygotes), requiring continued sedation, mechanical ventilation, and reassurance until full spontaneous recovery occurs.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Comparison of Reversal Dynamics (Part b):
          </strong>{' '}
          Weaker candidates wrote exclusively about molecular mechanisms, neglecting the clinical pharmacology of reversal. Full marks required outlining:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Timing &amp; Monitoring:</em> Neostigmine is administered only when spontaneous recovery has begun (at least 2 twitches on TOF stimulation, indicating{' '}
              <MathTex tex="\le 85\%" /> receptor blockade) to avoid neostigmine-induced depolarising desensitisation block; sugammadex can be administered at any depth of blockade (immediate rescue reversal at 16 mg/kg, deep block at 4 mg/kg with post-tetanic count 1–2, or moderate block at 2 mg/kg with TOF count 2).
            </li>
            <li>
              <em>Target Selectivity:</em> Neostigmine reverses all competitive non-depolarising neuromuscular blockers; sugammadex reverses only steroidal neuromuscular blockers (rocuronium{' '}
              <MathTex tex=">" /> vecuronium <MathTex tex="\gg" /> pancuronium) and is completely ineffective against benzylisoquinoliniums.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2018-q4',
    title: '6. April 2018 — Question 4',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        Compare and contrast the pharmacology of atracurium and rocuronium. Relate your answers to their clinical applications.{' '}
        <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Severe discriminator: only 9.3% of candidates passed</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Failure to Link Pharmacology to Practice:
          </strong>{' '}
          Candidates failed because they simply recited isolated facts without linking physicochemical and pharmacokinetic properties to clinical anaesthetic practice.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Physicochemical Determinants:
          </strong>{' '}
          Both drugs are water-soluble, highly ionised quaternary ammonium compounds with low lipid solubility. This restricts their distribution exclusively to the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">extracellular fluid (ECF) volume</strong> (small{' '}
          <MathTex tex="V_d \approx 0.2\text{–}0.3\text{ L/kg}" />), accounting for their lack of central nervous system penetration and minimal transplacental transfer during Caesarean section. Acute contraction of the ECF volume (hypovolaemia) increases initial peak plasma concentration, accelerating onset and potentiating potency.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Metabolism &amp; Organ Independence:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Atracurium:</em> Completely organ-independent elimination via{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Hofmann elimination</strong> (spontaneous, non-enzymatic chemical degradation at physiological body temperature and pH) and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">non-specific plasma ester hydrolysis</strong>, making it the agent of choice in renal and hepatic failure.
            </li>
            <li>
              <em>Rocuronium:</em> Organ-dependent clearance; predominantly excreted unchanged in bile (&gt;50–70%) with secondary renal elimination (10–25%), leading to prolonged duration and accumulation in end-stage hepatic or renal disease.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            The Potency–Onset Relationship (<MathTex tex="\text{ED}_{95}" />):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              Candidates exhibited fundamental confusion regarding <MathTex tex="\text{ED}_{95}" /> (the dose required to produce 95% twitch depression from baseline).
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Rocuronium has low potency (high <MathTex tex="\text{ED}_{95} \approx 0.3\text{ mg/kg}" />)
              </strong>
              , whereas{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                atracurium has high potency (low <MathTex tex="\text{ED}_{95} \approx 0.2\text{ mg/kg}" />)
              </strong>
              .
            </li>
            <li>
              In accordance with mass action principles, the higher clinical molar dose administered for a low-potency drug (rocuronium 0.6–1.2 mg/kg ={' '}
              <MathTex tex="2\text{–}4 \times \text{ED}_{95}" />) creates a{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                steep concentration gradient between the plasma and the biophase (neuromuscular junction)
              </strong>
              , driving rapid receptor association and resulting in a clinical onset of 60–90 seconds, making rocuronium suitable for rapid sequence induction (RSI).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Adverse Effects &amp; Non-Junctional Toxicity:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Histamine release:</em> Atracurium (benzylisoquinolinium) triggers non-immunological mast cell histamine release at doses exceeding{' '}
              <MathTex tex="2\text{–}3 \times \text{ED}_{95}" /> or with rapid intravenous boluses, causing transient hypotension, tachycardia, and bronchospasm in susceptible asthmatic patients. Rocuronium (aminosteroid) does not induce histamine release.
            </li>
            <li>
              <em>Critical Illness Myopathy (CIM):</em> Prolonged continuous infusions of steroidal muscle relaxants in the ICU, especially in patients receiving concurrent high-dose corticosteroids, carry a higher incidence of acute quadriplegic myopathy compared to benzylisoquinoliniums.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2018-q6b',
    title: '7. April 2018 — Question 6 (Part b) (Cross-Topic: Dantrolene)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated Metoclopramide for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Write short notes on: b) Dantrolene <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>32.5% of candidates passed</strong> Question 6 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Specific Molecular Mechanism:
          </strong>{' '}
          Dantrolene acts directly on skeletal muscle excitation-contraction coupling by binding to the{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ryanodine receptor 1 (RYR1)</strong> on the sarcoplasmic reticulum, inhibiting calcium-induced calcium release into the myoplasm. It has{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            no effect on neuromuscular junction transmission
          </strong>
          , motor end-plate acetylcholine receptors, or smooth/cardiac muscle contraction at therapeutic doses.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmaceutical Formulation &amp; Preparation:
          </strong>{' '}
          Supplied as a lyophilised orange powder (20 mg per vial) containing 3 g mannitol and sodium hydroxide to maintain an alkaline pH (<MathTex tex="\approx 9.5" />). It must be reconstituted{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            exclusively with 60 mL of sterile water for injection
          </strong>{' '}
          (without preservative or bacteriostatic agents) and warmed to facilitate dissolution. Extravasation causes severe chemical thrombophlebitis and tissue necrosis due to its high alkalinity.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Dosing &amp; Recrudescence:
          </strong>{' '}
          Initial emergency bolus dose is <strong className="text-[#231F20] dark:text-[#E6E2DA]">2.5 mg/kg IV</strong>, repeated every 5–10 minutes up to a cumulative dose of 10 mg/kg until hyperthermia, muscle rigidity, tachycardia, and hypercapnia abate. Because{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            malignant hyperthermia recrudescence occurs in approx. 25% of cases
          </strong>
          , maintenance therapy (1 mg/kg every 4–6 hours or continuous infusion of 0.25 mg/kg/hr) must be continued for at least 24–48 hours.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Hazardous Drug Interaction:
          </strong>{' '}
          Co-administration of dantrolene with{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            calcium channel blockers (especially verapamil)
          </strong>{' '}
          is strictly contraindicated, as it precipitates life-threatening myocardial depression, severe hyperkalaemia, and cardiovascular collapse.
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2019-q3',
    title: '8. April 2019 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 5 marks, Part c = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Explain the term phase 1 block. <em>(2 marks)</em>
        </p>
        <p>
          b) Describe how genetic variations affect the metabolism of suxamethonium. <em>(5 marks)</em>
        </p>
        <p>
          c) Write down the adverse effects of suxamethonium which makes it not a preferred choice of muscle relaxant in children.{' '}
          <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 22.2%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Phase 1 Depolarising Block (Part a):
          </strong>{' '}
          Suxamethonium binds to post-junctional nicotinic acetylcholine receptors, generating sustained channel opening and end-plate depolarization. Because suxamethonium is not metabolised by acetylcholinesterase, the end-plate remains depolarised, causing uncoordinated muscle contractions (fasciculations), followed by flaccid paralysis as perijunctional voltage-gated sodium channels inactivate and cannot reset to their resting state.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Neuromuscular Monitoring of Phase 1 Block:
          </strong>{' '}
          Suxamethonium produces a classic electrophysiological pattern:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            absence of fade on train-of-four (TOF ratio &gt; 0.7–0.8 until twitch height is abolished)
          </strong>
          , absence of post-tetanic facilitation, and sustained but reduced twitch height during tetanic stimulation.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacogenetics &amp; Diagnostic Indices (Part b):
          </strong>{' '}
          Suxamethonium is normally hydrolysed rapidly by plasma butyrylcholinesterase (pseudocholinesterase). Genetic variants encoded on chromosome 3 include:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Usual gene (Eu):</em> Normal activity; dibucaine number <MathTex tex="\approx 80" />, fluoride number{' '}
              <MathTex tex="\approx 60" />.
            </li>
            <li>
              <em>Atypical gene (Ea):</em> Resists dibucaine inhibition; heterozygotes (Eu/Ea) have dibucaine numbers of 40–60 (block lasts 20–30 minutes); homozygotes (Ea/Ea) have dibucaine numbers &lt; 20 (block lasts 4–8 hours).
            </li>
            <li>
              <em>Fluoride-resistant gene (Ef):</em> Resists sodium fluoride inhibition.
            </li>
            <li>
              <em>Silent gene (Es):</em> Complete absence of enzymatic activity; homozygotes (Es/Es) experience prolonged apnoea lasting &gt; 8 hours.
            </li>
            <li>
              <em>Examiner Note:</em> Dibucaine and fluoride numbers reflect the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                quality/phenotype of the enzyme, not its plasma concentration
              </strong>
              . Malignant hyperthermia occurs in genetically susceptible individuals with RYR1 mutations, but it does not affect suxamethonium&apos;s metabolic rate.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Paediatric Hazards of Suxamethonium (Part c):
          </strong>{' '}
          Suxamethonium is avoided in children due to:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Severe, intractable hyperkalaemic cardiac arrest:
              </strong>{' '}
              Occurs in undiagnosed subclinical{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Duchenne or Becker muscular dystrophy</strong> due to massive potassium efflux from up-regulated, unstable extrajunctional acetylcholine receptors.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Profound sinus bradycardia, nodal rhythms, and asystole:
              </strong>{' '}
              Children have high resting vagal tone; muscarinic stimulation at the SA node (especially upon a second dose) triggers severe bradycardia unless pre-treated with atropine.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Masseter muscle spasm / trismus:
              </strong>{' '}
              May herald malignant hyperthermia.
            </li>
            <li>
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                Rhabdomyolysis and myoglobinuria.
              </strong>
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2019-q2',
    title: '9. October 2019 — Question 2',
    marksAllocated: <span>10 marks</span>,
    questionContent: (
      <p>
        What are the classes of drugs that affect duration of neuromuscular blockade? Give one example from each class and explain its effect.{' '}
        <em>(10 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>Pass rate: 84.54%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Focus on Drug-Drug Interactions:
          </strong>{' '}
          The question was designed to test candidate understanding of pharmacokinetic and pharmacodynamic drug interactions that alter neuromuscular block duration.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Unrewarded Narratives:
          </strong>{' '}
          Marks were <strong className="text-[#231F20] dark:text-[#E6E2DA]">not awarded</strong> for general classifications of neuromuscular blockers, basic PK/PD of muscle relaxants, or physiological/patient factors (e.g., age, temperature, acidosis).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Expected Drug Classes &amp; Mechanisms:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Volatile anaesthetics (Sevoflurane, Desflurane):</em> Dose-dependent potentiation via central inhibition of spinal polysynaptic reflexes, reduction of post-junctional end-plate sensitivity, and increased muscle blood flow.
            </li>
            <li>
              <em>Antibiotics (Gentamicin, Neomycin):</em> Impair presynaptic calcium influx and acetylcholine release; polymyxins act as post-junctional non-competitive blockers.
            </li>
            <li>
              <em>Local anaesthetics (Lignocaine, Bupivacaine):</em> Block presynaptic and postsynaptic sodium channels, inhibit acetylcholine release, and directly depress skeletal muscle membranes.
            </li>
            <li>
              <em>Anticholinesterases (Neostigmine):</em> Reverse non-depolarising blockade by elevating acetylcholine; however, they{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">prolong suxamethonium blockade</strong> by inhibiting plasma butyrylcholinesterase.
            </li>
            <li>
              <em>Antiarrhythmics (Quinidine, Procainamide):</em> Depress motor end-plate excitability and inhibit neuromuscular transmission.
            </li>
            <li>
              <em>Diuretics (Frusemide):</em> High doses inhibit presynaptic cAMP synthesis, reducing acetylcholine output.
            </li>
            <li>
              <em>Anticonvulsants (Phenytoin, Carbamazepine):</em> Acute administration potentiates NDMRs; chronic therapy causes enzyme induction and receptor upregulation,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                shortening NDMR duration and necessitating higher doses
              </strong>
              .
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2020-q3',
    title: '10. October 2020 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>Describe the advantages and the disadvantages of the following drugs to reverse neuromuscular blockade:</p>
        <p className="pl-4">
          a. Neostigmine <em>(5 marks)</em>
        </p>
        <p className="pl-4">
          b. Sugammadex <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 64.3%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanism vs. Clinical Evaluation:
          </strong>{' '}
          Candidates often provided exhaustive descriptions of molecular mechanisms without evaluating the clinical advantages and disadvantages of reversal, which cost marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Terminology Precision:
          </strong>{' '}
          Candidates frequently wrote &ldquo;depth of anaesthesia&rdquo; when they meant{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">depth of neuromuscular blockade</strong>, and displayed confusion between{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">TOF count</strong> (number of palpable twitches, 0–4) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">TOF ratio</strong> (amplitude of 4th twitch / 1st twitch). Candidates also wrote vaguely that neostigmine reverses &ldquo;muscle relaxants&rdquo; rather than specifically{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">non-depolarising neuromuscular blockers</strong>.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Disadvantages of Neostigmine:
          </strong>{' '}
          Ceiling effect (ineffective when administered at profound or deep block depths, i.e., TOF count 0 or PTC &lt; 2); muscarinic parasympathetic stimulation causing severe bradycardia, bronchospasm, and hypersalivation (requiring glycopyrrolate co-administration); delayed onset (peak effect takes 7–10 minutes); and risk of paradoxical muscle weakness and upper airway collapse if given after complete spontaneous recovery has already occurred.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Advantages of Sugammadex:
          </strong>{' '}
          Reversal of any depth of rocuronium-induced neuromuscular blockade within 2–3 minutes; absence of cholinergic/muscarinic side effects, eliminating the need for antimuscarinics; avoidance of post-operative residual curarisation (PORC); and immediate rescue reversal of high-dose rocuronium (1.2 mg/kg) during RSI emergencies.
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2022-q4',
    title: '11. April 2022 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 8 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Outline the mechanism of action of anticholinesterase in antagonism of neuromuscular blockade.{' '}
          <em>(2 marks)</em>
        </p>
        <p>
          b) Describe the adverse effects of administering an intravenous dose of neostigmine postoperatively.{' '}
          <em>(8 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 32.8%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Enzyme Inhibition Kinetics (Part a):
          </strong>{' '}
          Neostigmine competitively binds to the esteratic and anionic sites of acetylcholinesterase, forming a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            carbamylated intermediate enzyme complex
          </strong>{' '}
          that is hydrolysed much more slowly than the acetylated complex formed with acetylcholine. This inhibits the enzyme, causing acetylcholine to accumulate at the neuromuscular junction and competitively displace non-depolarising muscle relaxants from post-junctional nicotinic receptors.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comprehensive Adverse Effects (Part b):
          </strong>{' '}
          Candidates scored poorly because they described only basic muscarinic effects without mentioning nicotinic and systemic consequences:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Muscarinic manifestations:</em> Cardiovascular (profound sinus bradycardia, nodal rhythms, AV conduction blocks, QT prolongation, asystole); Respiratory (bronchoconstriction, increased bronchial and salivary secretions); Gastrointestinal (hyperperistalsis, abdominal cramps, nausea, vomiting, increased risk of anastomotic leak); Ocular (miosis); Genitourinary (bladder detrusor contraction).
            </li>
            <li>
              <em>Nicotinic manifestations:</em> Skeletal muscle fasciculations, muscle cramping, and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                paradoxical depolarisation/desensitisation muscle weakness
              </strong>{' '}
              when given in excess or in the absence of residual neuromuscular block.
            </li>
            <li>
              <em>Protective Antimuscarinic Co-administration:</em> Examiners emphasized that neostigmine must be co-administered with{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">glycopyrrolate</strong>, which matches its 7–10 minute pharmacokinetic onset and minimizes cardiovascular and secretory side effects.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2022-q6',
    title: '12. October 2022 — Question 6',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 2 marks, Part b = 3 marks, Part c = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Briefly describe the pattern of &lsquo;train-of-four&rsquo; (TOF) stimulation and its relationship with receptor occupancy.{' '}
          <em>(2 marks)</em>
        </p>
        <p>
          b) List the indications of TOF monitoring with relevant examples. <em>(3 marks)</em>
        </p>
        <p>
          c) Discuss the disadvantages of suxamethonium usage in elderly patients with chronic kidney disease.{' '}
          <em>(5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>Pass rate: 36.4%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            TOF Mechanics &amp; Receptor Occupancy (Part a):
          </strong>{' '}
          TOF stimulation consists of{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            four supramaximal square-wave electrical pulses delivered at a frequency of 2 Hz (each pulse lasting 0.2 milliseconds, spaced 0.5 seconds apart)
          </strong>
          , repeated no more frequently than every 10–12 seconds to prevent receptor fatigue. Receptor occupancy thresholds:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>TOF count 4 (all 4 twitches present):</em> <MathTex tex="<70\text{–}75\%" /> post-junctional receptors occupied.
            </li>
            <li>
              <em>TOF count 3 (4th twitch abolished):</em> <MathTex tex="\approx 75\text{–}80\%" /> receptors blocked.
            </li>
            <li>
              <em>TOF count 2 (3rd &amp; 4th abolished):</em> <MathTex tex="\approx 80\text{–}85\%" /> receptors blocked.
            </li>
            <li>
              <em>TOF count 1 (only 1st twitch present):</em> <MathTex tex="\approx 85\text{–}90\%" /> receptors blocked.
            </li>
            <li>
              <em>TOF count 0 (all twitches abolished):</em> <MathTex tex=">90\text{–}100\%" /> receptors blocked (profound/deep block).
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Indications for Monitoring (Part b):
          </strong>{' '}
          Candidates lost marks by listing indications without clinical examples. Expected examples included: determining readiness for intubation (TOF count 0); titrating maintenance top-up doses during surgery; ensuring deep block (TOF count 0, PTC 1–2) for laparoscopic surgery; and verifying adequate recovery prior to reversal and extubation (TOF ratio{' '}
          <MathTex tex="\ge 0.9" />).
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Suxamethonium in Elderly CKD Patients (Part c):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Hyperkalaemic Risk:</em> In end-stage chronic kidney disease, pre-existing baseline hyperkalaemia increases the risk of suxamethonium-induced potassium release (which typically increases serum potassium by{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">0.5–1.0 mmol/L</strong>), predisposing to ventricular arrhythmias and cardiac arrest.
            </li>
            <li>
              <em>Reduced Plasma Cholinesterase Clearance:</em> In severe CKD and uraemia, hepatic butyrylcholinesterase synthesis is blunted, prolonging suxamethonium&apos;s duration of action.
            </li>
            <li>
              <em>Cardiovascular Vulnerability:</em> Reduced baroreceptor reflex buffering and underlying autonomic neuropathy in elderly patients exacerbate suxamethonium-induced bradycardia, asystole, and nodal arrhythmias.
            </li>
            <li>
              <em>Dangerous Clinical Fallacy:</em> Examiners highlighted a major misconception: candidates claimed that because volume of distribution is decreased in the elderly, the intubating dose of suxamethonium should be reduced.{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                The intubating dose (1.0–1.5 mg/kg) must NOT be reduced in the elderly
              </strong>
              , as reducing the dose delays onset and compromises rapid airway control during RSI.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2023-q3',
    title: '13. October 2023 — Question 3',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 8 marks, Part b = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) Discuss the relevant pharmacokinetic considerations and clinical implications when using intravenous rocuronium in healthy elderly patients.{' '}
          <em>(8 marks)</em>
        </p>
        <p>
          b) Discuss the relevant pharmacodynamic factors affecting the onset of rocuronium action in a healthy elderly patient.{' '}
          <em>(2 marks)</em>
        </p>
      </div>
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
            Pharmacokinetic Remodelling in Ageing (Part a):
          </strong>{' '}
          Candidates recalled basic pharmacokinetic parameters but failed to explain the clinical implications:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Distribution &amp; Dosing:</em> Reduction in total body water and extracellular fluid volume, coupled with an increase in body fat percentage, decreases the central volume of distribution (<MathTex tex="V_d" />) of hydrophilic rocuronium. This yields a higher initial plasma concentration, meaning the{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                intubating dose (mg/kg) does not need to be increased
              </strong>
              , but maintenance top-up requirements are reduced.
            </li>
            <li>
              <em>Metabolism &amp; Clearance:</em> Liver mass decreases by 20–40% and hepatic blood flow decreases by up to 50% in the elderly; because rocuronium is eliminated primarily via biliary excretion, hepatic clearance is reduced.
            </li>
            <li>
              <em>Excretion &amp; Duration:</em> Age-related decline in renal blood flow and GFR reduces secondary renal clearance,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                prolonging elimination half-life and duration of action
              </strong>
              , which increases the risk of cumulative drug effects on repeat dosing.
            </li>
            <li>
              <em>Monitoring &amp; Reversal:</em> Mandatory objective neuromuscular monitoring (TOF) is essential to detect prolonged blockade; larger or repeat doses of neostigmine should be avoided, making sugammadex the preferred reversal agent.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Determinants of Onset Delay (Part b):
          </strong>{' '}
          In healthy elderly patients, cardiac output is reduced and circulation time is prolonged, which slows drug delivery to the muscle bed and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            delays the clinical onset of rocuronium
          </strong>
          . Pre-junctional acetylcholine release and post-junctional receptor sensitivity may also be altered.
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-apr-2024-q2b3',
    title: '14. April 2024 — Question 2 (Part b.iii) (Cross-Topic: Stereoisomerism)',
    marksAllocated: (
      <span>
        2 marks <em>(out of 10 marks total)</em>
      </span>
    ),
    questionContent: (
      <p>
        Briefly explain the advantages of pure stereoisomers with relevant examples for the following agents: iii. Neuromuscular blocking agents.{' '}
        <em>(2 marks)</em>
      </p>
    ),
    performance: (
      <span>
        Pass rate for Question 2 was <strong>65.83%</strong> (mean mark: 5.14).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cisatracurium as the Pure Stereoisomer:
          </strong>{' '}
          Atracurium is a mixture of 10 optical and geometric stereoisomers (three cis-cis, six cis-trans, and one trans-trans isomer).{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Cisatracurium is the single <MathTex tex="1R\text{-cis}, 1'R\text{-cis}" /> optical stereoisomer
          </strong>
          , accounting for approx. 15% of the atracurium mixture.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacodynamic &amp; Pharmacokinetic Advantages:
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Potency:</em> Cisatracurium is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                approximately 3 to 4 times more potent
              </strong>{' '}
              than racemic atracurium (<MathTex tex="\text{ED}_{95} \approx 0.05\text{ mg/kg}" /> vs.{' '}
              <MathTex tex="0.2\text{ mg/kg}" />).
            </li>
            <li>
              <em>Hemodynamic Stability &amp; Lack of Histamine Release:</em> Unlike atracurium, cisatracurium{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                does not stimulate histamine release
              </strong>
              , even at doses up to <MathTex tex="8 \times \text{ED}_{95}" />, eliminating the risks of hypotension, reflex tachycardia, and bronchospasm.
            </li>
            <li>
              <em>Laudanosine Burden:</em> Because cisatracurium is significantly more potent, a smaller total molar mass of drug is administered, generating{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                significantly lower circulating plasma concentrations of the toxic metabolite laudanosine
              </strong>
              , which reduces the risk of central nervous system excitation and epileptogenic activity during prolonged infusions in the intensive care unit.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2025-q3c',
    title: '15. October 2025 — Question 3 (Part c)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Parts a &amp; b covered general agonist/partial agonist log-dose curves for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          Another experiment is done to determine the effect of reversal agents after 10 minutes of rocuronium (0.6 mg/kg) administration. Draw and explain the changes to the initial log-dose response curve for rocuronium when given with:
        </p>
        <p className="pl-4">
          i. Neostigmine 2.5 mg <em>(2.5 marks)</em>
        </p>
        <p className="pl-4">
          ii. Sugammadex 2 mg/kg <em>(2.5 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>50.0% of candidates passed</strong> this question (mean score: 4.77).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Translating Theory to Clinical Curves:
          </strong>{' '}
          While candidates successfully drew theoretical agonist/partial agonist curves in Part a, they struggled to apply these concepts to rocuronium reversal.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Neostigmine Reversal Curve (Part c.i):
          </strong>{' '}
          Neostigmine acts indirectly by increasing endogenous acetylcholine concentrations at the motor end-plate, which competitively displaces rocuronium from nicotinic receptors. On a log-dose response curve of rocuronium (plotting muscle relaxation response on the Y-axis against log dose of rocuronium on the X-axis), neostigmine functions like a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            competitive antagonist against rocuronium
          </strong>
          , shifting the rocuronium curve{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            parallel to the right (increasing <MathTex tex="\text{ED}_{50}" />) while maximal relaxation (<MathTex tex="\text{E}_{\text{max}}" />) remains achievable
          </strong>{' '}
          at higher rocuronium doses.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Sugammadex Reversal Curve (Part c.ii):
          </strong>{' '}
          Sugammadex directly binds, chelates, and inactivates rocuronium molecules in a 1:1 complex, removing free rocuronium from the plasma and motor end-plate. This reduces the effective concentration of rocuronium capable of interacting with the receptor, acting as a{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            chemical neutralizer / non-competitive antagonist
          </strong>
          , which{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            depresses maximal efficacy (<MathTex tex="\text{E}_{\text{max}}" />) and flattens the curve downward
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'mr-pyq-oct-2025-q4',
    title: '16. October 2025 — Question 4',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 1 mark, Part b = 2 marks, Part c = 4 marks, Part d = 3 marks)</em>
      </span>
    ),
    questionContent: (
      <div className="space-y-1">
        <p>
          a) List the classification of non-depolarising muscle relaxants according to their chemical structure with one example of each class.{' '}
          <em>(1 mark)</em>
        </p>
        <p>
          b) Outline the factors that determine the speed of onset of non-depolarising muscle relaxants.{' '}
          <em>(2 marks)</em>
        </p>
        <p>
          c) List the drugs that potentiate the effects of non-depolarising muscle relaxants and outline the mechanism by which they occur.{' '}
          <em>(4 marks)</em>
        </p>
        <p>
          d) Outline the metabolism of atracurium and its use in renal failure patients. <em>(3 marks)</em>
        </p>
      </div>
    ),
    performance: (
      <span>
        <strong>58% of candidates passed</strong> (mean score: 5.3 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Chemical Classification (Part a):
          </strong>{' '}
          Candidates accurately identified the two structural families:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Aminosteroids</strong> (rocuronium, vecuronium, pancuronium) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Benzylisoquinoliniums</strong> (atracurium, cisatracurium, mivacurium). Spelling errors (e.g., writing &ldquo;benzylisoquinolone&rdquo;) were penalized.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Onset Kinetics &amp; Perfusion Limitations (Part b):
          </strong>{' '}
          Candidates lost marks by attributing onset to Fick&apos;s law of membrane diffusion. Because NDMRs are{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            quaternary ammonium compounds that are fully ionised and water-soluble, their distribution to the neuromuscular junction is perfusion-limited, not diffusion-limited
          </strong>
          . Determinants of onset include:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Potency and Dose:</em> Onset is{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">inversely proportional to potency</strong>. Low-potency drugs (rocuronium) require a larger clinical molar mass, creating a steep plasma-to-biophase concentration gradient that drives rapid receptor binding.
            </li>
            <li>
              <em>Physiological:</em> High cardiac output, short circulation time, and abundant skeletal muscle blood flow accelerate onset.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Drug Interactions &amp; Signaling Mechanisms (Part c):
          </strong>{' '}
          This section had the lowest scores because candidates listed drugs without detailing their mechanisms:
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Volatile anaesthetics:</em> Inhibit post-junctional nicotinic receptors, increase motor end-plate membrane fluidity, and depress spinal motor neuron reflexes.
            </li>
            <li>
              <em>Magnesium sulphate:</em> Competes with calcium at presynaptic voltage-gated channels, reducing acetylcholine vesicle release, and stabilizes the post-junctional membrane.
            </li>
            <li>
              <em>Aminoglycoside antibiotics:</em> Inhibit presynaptic calcium entry, reducing acetylcholine release.
            </li>
            <li>
              <em>Calcium channel blockers:</em> Inhibit intracellular calcium mobilization.
            </li>
          </ul>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Atracurium Metabolism in Renal Failure (Part d):
          </strong>{' '}
          Well answered. Candidates correctly outlined{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Hofmann elimination</strong> (spontaneous, non-enzymatic chemical breakdown at normal body temperature and pH, accounting for approx. 40–50%) and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">ester hydrolysis</strong> by non-specific plasma esterases (accounting for approx. 50–60%). Candidates were required to identify the tertiary amine metabolite{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">laudanosine</strong> (which crosses the blood-brain barrier and can cause central nervous system excitation and epileptogenic activity at high concentrations, though rarely clinically significant during routine surgical use) and monoquaternary acrylate. Because both clearance pathways are completely organ-independent, atracurium&apos;s clearance and duration of action are unaltered in end-stage renal failure.
        </li>
      </ul>
    ),
  },
];

export function MuscleRelaxantsPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allKeys = PYQ_ITEMS.map((item) => item.id);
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

  return (
    <section id="mr-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Muscle Relaxants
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
      </div>
    </section>
  );
}
