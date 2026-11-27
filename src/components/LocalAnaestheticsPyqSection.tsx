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
  marksAllocated?: string;
  candidatePerformance?: string;
  questionContent: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'pyq-apr-2026-q4',
    title: '1. April 2026 — Question 4',
    marksAllocated: '10 marks total (Part a: 3 marks, Part b: 4 marks, Part c: 3 marks).',
    candidatePerformance: 'Overall paper passing rate was 52.56%.',
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Describe the basic chemical structure of a typical local anaesthetic (LA) molecule. <em>(3 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Explain the Structure-Activity Relationship (SAR) of local anaesthetics with respect to their potency, onset of action, and duration of action. <em>(4 marks)</em>
        </li>
        <li>
          <strong>c)</strong> Compare and contrast the metabolism and toxicity between ester and amide local anaesthetics. <em>(3 marks)</em>
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Chemical Structure (Part a):</strong> Candidates are required to describe the <strong>three-part molecular structure</strong>:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1">
            <li>A <strong>lipophilic aromatic benzene ring</strong> that permits penetration across lipid-rich neuronal membranes.</li>
            <li>An <strong>intermediate hydrocarbon chain</strong> with an ester or amide linkage, which forms the basis of classification and dictates the metabolic pathway.</li>
            <li>A <strong>hydrophilic tertiary amine chain</strong> that confers water solubility and facilitates binding to the voltage-gated sodium channel.</li>
          </ol>
        </li>
        <li>
          <strong>Structure-Activity Relationship (Part b):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li><em>Potency:</em> Increasing lipid solubility via the addition of alkyl groups to the aromatic ring or amine group directly increases potency.</li>
            <li>
              <em>Onset of Action:</em> Modifications altering the basicity and <strong><MathTex tex="\text{pKa}" /></strong> determine the proportion of un-ionised base available to traverse the membrane.
            </li>
            <li>
              <em>Duration of Action:</em> Governed by <strong>protein binding</strong> and <strong>intrinsic vasoactivity</strong>. Examiners noted that candidates discussed protein binding well, but frequently overlooked the impact of intrinsic vasoactivity.
            </li>
          </ul>
        </li>
        <li>
          <strong>Metabolism &amp; Toxicity (Part c):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Esters:</em> Hydrolysed rapidly by plasma pseudocholinesterases; they possess shorter elimination half-lives and are minimally impacted by end-organ dysfunction. However, metabolism yields <strong>para-aminobenzoic acid (PABA)</strong>, which carries an increased risk of hypersensitivity and allergic reactions.
            </li>
            <li>
              <em>Amides:</em> Depend on hepatic metabolism; they carry a prolonged duration and a substantially higher risk of toxicity in hepatic or cardiac failure.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-apr-2025-q3',
    title: '2. April 2025 — Question 3',
    marksAllocated: '10 marks total (Part a: 4 marks, Part b: 4 marks, Part c: 2 marks).',
    candidatePerformance: 'Only 30.8% of candidates passed this question.',
    questionContent: (
      <div className="space-y-1.5">
        <p>
          30 ml of bupivacaine 0.5% has been inadvertently administered intravenously over 5 minutes in a 40 kg, 60-year-old lady. Describe the potential complications and the related mechanisms in the:
        </p>
        <ul className="space-y-1 pl-4">
          <li>
            <strong>a)</strong> central nervous system. <em>(4 marks)</em>
          </li>
          <li>
            <strong>b)</strong> cardiovascular system. <em>(4 marks)</em>
          </li>
          <li>
            <strong>c)</strong> state of acidosis and hyperkalaemia. <em>(2 marks)</em>
          </li>
        </ul>
      </div>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Relevance:</strong> Candidates lost time and marks by performing unnecessary calculations of maximal allowable doses, describing general LA mechanisms, or detailing lipid emulsion resuscitation protocols when only mechanisms and complications were requested.
        </li>
        <li>
          <strong>Central Nervous System (Part a):</strong> CNS complications manifest faster than CVS complications due to a <strong>CC:CNS ratio between 2 and 3</strong>. Manifestations follow a dose-dependent, <strong>biphasic pattern</strong>:
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li><em>Initial excitatory phase:</em> Selective inhibition of cortical inhibitory pathways leads to unopposed excitatory transmission (lightheadedness, perioral numbness, tingling, tinnitus, tremors, and altered sensorium).</li>
            <li><em>Depressive phase:</em> As plasma concentrations rise, global depression ensues, causing loss of consciousness, generalized seizures, suppression of central respiratory and cardiovascular centres, and coma.</li>
          </ul>
        </li>
        <li>
          <strong>Cardiovascular System (Part b):</strong> CVS toxicity also exhibits a biphasic response. Due to its high lipid solubility, high tissue partition coefficient, and strong myocardial protein binding, bupivacaine exhibits <strong>&ldquo;fast-in, slow-out&rdquo; (or &ldquo;fast-in, last-out&rdquo;) kinetics</strong> on cardiac sodium channels. Early hypertension and tachyarrhythmias (sinus tachycardia, VT, VF) deteriorate into profound negative inotropy, conduction block, bradyarrhythmias, hypotension, and asystole.
        </li>
        <li>
          <strong>Acidosis &amp; Hyperkalaemia (Part c):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li><em>Acidosis:</em> Displaces bupivacaine from plasma proteins (increasing the free unbound fraction) and promotes intracellular <strong>ion trapping inside myocytes</strong>.</li>
            <li><em>Hyperkalaemia:</em> Depolarizes the resting membrane potential, lowering the threshold for excitation, which accelerates the onset of ventricular arrhythmias (VT, VF) and asystole.</li>
            <li><em>Common Pitfall:</em> Many candidates inverted cause and effect, describing how cardiac arrest causes acidosis and hyperkalaemia rather than explaining how pre-existing acidosis and hyperkalaemia exacerbate bupivacaine cardiotoxicity.</li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-apr-2024-q2',
    title: '3. April 2024 — Question 2 (Part b.ii)',
    marksAllocated: '2 marks (within a 10-mark question on stereoisomerism).',
    candidatePerformance: '65.83% passed the overall question (mean mark: 5.14).',
    questionContent: (
      <p>
        Briefly explain the advantages of pure stereoisomers with relevant examples for local anaesthetic agents. <em>(2 marks)</em>
      </p>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          Candidates were required to cite specific pure <MathTex tex="S(-)" />-enantiomers—namely <strong>levobupivacaine</strong> or <strong>ropivacaine</strong>.
        </li>
        <li>
          High scores were awarded for explaining the pharmacodynamic and pharmacokinetic advantages over racemic bupivacaine, specifically <strong>reduced central nervous system toxicity and reduced cardiotoxicity</strong> due to lower affinity for cardiac sodium and calcium channels.
        </li>
        <li>
          No marks were awarded if candidates listed structural isomers, discussed racemic mixtures without examples, or provided agents outside the requested class.
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-oct-2023-q4',
    title: '4. October 2023 — Question 4',
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Discuss the concept and clinical advantages of chirality/stereoisomerism in local anaesthetics.
        </li>
        <li>
          <strong>b)</strong> Explain the mechanism of the observed clinical phenomenon where different nerve fibres demonstrate different sensitivity/susceptibility to local anaesthetic agents, using bupivacaine as an example.
        </li>
        <li>
          <strong>c)</strong> Outline the symptoms and signs of systemic toxicity seen with increasing plasma concentrations of lignocaine, stating the precise concentration ranges.
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Chirality (Part a):</strong> Most candidates failed to demonstrate understanding of chirality in local anaesthetics, confusing stereoisomerism with basic Structure-Activity Relationships (SAR) or quoting physicochemical properties rather than distinct pharmacological actions.
        </li>
        <li>
          <strong>Differential Nerve Blockade (Part b):</strong> Candidates were expected to explain why different nerve fibres exhibit variable susceptibility (e.g., small myelinated <MathTex tex="B" /> and <MathTex tex="A\delta" /> fibres vs. larger <MathTex tex="A\alpha" /> motor fibres), detailing anatomical nerve architecture, internodal distance, and drug concentration. Most candidates inappropriately wrote about the general pharmacokinetics of bupivacaine, with few detailing the concentration-dependent separation between sensory analgesia and motor block.
        </li>
        <li>
          <strong>Lignocaine Toxic Concentration Thresholds (Part c):</strong> While symptoms were generally recognized, marks were strictly withheld if candidates omitted or misstated the <strong>units of measurement (<MathTex tex="\mu\text{g/mL}" />)</strong>.
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-apr-2022-q5',
    title: '5. April 2022 — Question 5',
    marksAllocated: '10 marks total (Part a: 2 marks, Part b: 2 marks, Part c: 6 marks).',
    candidatePerformance: 'Only 35.7% of candidates passed this question.',
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Explain the factors which affect the degree of ionization of local anaesthetics. <em>(2 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Briefly explain the concept of &lsquo;ion trapping&rsquo; in local anaesthetics. <em>(2 marks)</em>
        </li>
        <li>
          <strong>c)</strong> Describe the drug and patient factors which increase the risk of systemic toxicity with amide local anaesthetics. <em>(6 marks)</em>
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Degree of Ionization (Part a):</strong> Requires explanation of the drug&apos;s <strong><MathTex tex="\text{pKa}" /></strong> and the ambient <strong>environmental pH</strong> through the Henderson-Hasselbalch principle.
        </li>
        <li>
          <strong>Ion Trapping (Part b):</strong> Requires candidates to describe transplacental transfer from mother to foetus. The un-ionised base traverses the placenta; because the foetus maintains a more acidic pH than the mother, the drug becomes protonated into the ionised form, which cannot diffuse back across the lipid membranes, becoming trapped. Marks were awarded for noting that <strong>foetal distress/acidosis</strong> markedly worsens this accumulation.
        </li>
        <li>
          <strong>Risk Factors for LAST (Part c):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li><em>Drug factors:</em> Total administered dose, concentration, site of administration (vascularity hierarchy), intrinsic vasoactive properties, lipid solubility, and protein binding.</li>
            <li><em>Patient factors:</em> Extremes of age, hepatic impairment (reduced clearance), cardiac failure (low perfusion and clearance), and metabolic/respiratory acidosis.</li>
            <li><em>Common Pitfalls:</em> Candidates lost marks by detailing CC/CNS ratios or describing the clinical signs of toxicity rather than addressing the risk factors. Several held the misconception that high protein binding or the addition of vasoconstrictors increases systemic toxicity risk.</li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-oct-2020-q4',
    title: '6. October 2020 — Question 4',
    marksAllocated: '10 marks total (Part a: 5 marks, Part b: 5 marks).',
    candidatePerformance: 'Passing rate was 47.4%.',
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Briefly explain the factors that affect speed of onset and potency of ropivacaine. <em>(5 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Discuss the factors affecting duration of action of a local anaesthetic block to a major peripheral nerve. <em>(5 marks)</em>
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Onset &amp; Potency of Ropivacaine (Part a):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              Candidates were expected to compare ropivacaine (an aminoamide) specifically with lignocaine, using <strong>Fick&apos;s Law of diffusion</strong>, <MathTex tex="\text{pKa}" /> (governing the un-ionised fraction), and lipid solubility to explain potency and onset.
            </li>
            <li>Candidates lost marks by drifting into patient factors, duration of action, or general LA properties without specific reference to ropivacaine.</li>
          </ul>
        </li>
        <li>
          <strong>Duration of a Major Peripheral Nerve Block (Part b):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Examiners noted poor performance due to candidates failing to read the prompt carefully. Many wrote about ester local anaesthetic metabolism, neuraxial/spinal spread, or patient factors.</li>
            <li>
              The prompt specifically demanded discussion of a <strong>major peripheral nerve block</strong> (e.g., femoral or sciatic nerve block). Expected determinants included:
              <ol className="list-decimal pl-5 mt-1 space-y-1">
                <li><em>Drug properties:</em> High degree of protein binding, lipid solubility, and intrinsic vasoactivity.</li>
                <li><em>Dose and volume:</em> Mass of drug administered.</li>
                <li><em>Use of adjuvants:</em> Epinephrine, dexamethasone, or clonidine.</li>
                <li><em>Formulations and techniques:</em> Liposomal bupivacaine, perineural catheter continuous infusions, and ultrasound guidance ensuring precise fascial injection.</li>
              </ol>
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-oct-2019-q1',
    title: '7. October 2019 — Question 1 (Part b)',
    marksAllocated: 'Part b was 6 marks (within an overall question testing synergy and stereoisomers).',
    candidatePerformance: '78.35% passed the question overall, but performance was poor specifically on Part b.',
    questionContent: (
      <p>
        Briefly explain the advantages and disadvantages of stereoisomers using intravenous agents, local anaesthetic agents and neuromuscular agents as examples.
      </p>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          When discussing local anaesthetics, candidates were expected to cite pure <strong><MathTex tex="S(-)" />-enantiomers</strong> (such as ropivacaine or levobupivacaine) and contrast them with racemic mixtures.
        </li>
        <li>
          Advantages center on a wider therapeutic margin, lower affinity for cardiac conduction pathways, reduced neurotoxicity, and intrinsic vasoconstriction at lower doses.
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-oct-2018-q3',
    title: '8. October 2018 — Question 3 (Part b)',
    marksAllocated: '5 marks (Part a covered Therapeutic Index).',
    candidatePerformance: '60.9% passed.',
    questionContent: (
      <p>
        Discuss the use of cardiovascular collapse / central nervous system (CC/CNS) ratio for local anaesthetics. <em>(5 marks)</em>
      </p>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Definition:</strong> The CC/CNS ratio represents the ratio of the dose or plasma concentration required to cause irreversible cardiovascular collapse compared to the dose producing seizures.
        </li>
        <li>
          <strong>Clinical Significance:</strong> It quantifies the margin of safety:
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li><em>Lignocaine:</em> High CC/CNS ratio (~7.0), providing an early neurological warning before cardiotoxicity occurs.</li>
            <li><em>Bupivacaine:</em> Low CC/CNS ratio (~2.0 to 2.5), meaning severe ventricular arrhythmias and cardiovascular collapse can occur almost concurrently with seizure activity.</li>
          </ul>
        </li>
        <li>
          Candidates were expected to discuss the molecular mechanisms that render bupivacaine cardiotoxicity resistant to resuscitation and note that secondary factors like acidosis, hypercarbia, hypoxaemia, and injection site modify this ratio in practice.
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-apr-2018-q1',
    title: '9. April 2018 — Question 1 (Part c)',
    marksAllocated: '2 marks.',
    candidatePerformance: '60.9% passed the overall question.',
    questionContent: (
      <p>
        How do physiological and placental transfer factors explain the adverse effects of pethidine and local anaesthetics on the foetus when administered during labour? <em>(2 marks)</em>
      </p>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2">
        <li>
          This section was poorly answered. Examiners noted that candidates erroneously combined pethidine and local anaesthetics into a single mechanism.
        </li>
        <li>
          Candidates were expected to make a clear distinction: <strong>pethidine</strong> rapidly crosses the placenta due to its high lipid solubility and causes toxicity via the accumulation of its neurotoxic metabolite <strong>norpethidine</strong>, whereas <strong>local anaesthetic</strong> toxicity in the foetus is driven by <strong>ion trapping</strong> secondary to the lower foetal pH.
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-oct-2017-q5',
    title: '10. October 2017 — Question 5',
    marksAllocated: '10 marks total (Part a: 5 marks, Part b: 5 marks).',
    candidatePerformance: '90% passed.',
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Describe with examples the relationship between structures of local anaesthetic agents and their pharmacological activities. <em>(5 marks)</em>
        </li>
        <li>
          <strong>b)</strong> List the factors that increase the risk of systemic toxicity of local anaesthetic drugs. <em>(5 marks)</em>
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Structure-Activity Relationship (Part a):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Candidates must explain the significance of the <strong>3-chain structure</strong>: the aromatic ring confers lipid solubility/efficacy; the intermediate chain determines classification, ester vs. amide linkage, and site of metabolism; and the tertiary amine end confers water solubility and potency.</li>
            <li>
              Expected physicochemical correlations include: lipid solubility (potency), protein binding and intrinsic vasoactivity (duration), and <MathTex tex="\text{pKa}" /> (onset of action).
            </li>
            <li>
              <em>Common Misconceptions:</em> Only 5 candidates discussed the role of <strong><MathTex tex="\text{pKa}" /></strong> on onset, and few linked duration of action to protein binding, vasoactivity, and isomerism. Multiple candidates erroneously claimed that the piperidine ring of pipecoloxylidide agents (mepivacaine, ropivacaine, bupivacaine) is located on the aromatic benzene ring rather than the hydrophilic amine group. At least two candidates cited <em>atracurium</em> and <em>rocuronium</em> as examples of ester and amide local anaesthetics.
            </li>
          </ul>
        </li>
        <li>
          <strong>Risk Factors for LAST (Part b):</strong> Candidates scored well by classifying risks systematically into <strong>drug factors</strong> (physicochemical properties, PK/PD profile, dose, concentration, site of injection) and <strong>patient factors</strong> (extremes of age, end-organ dysfunction, metabolic derangements).
        </li>
      </ul>
    ),
  },
  {
    id: 'pyq-apr-2015-q4',
    title: '11. April 2015 — Question 4',
    marksAllocated: '10 marks total (Part a: 6 marks, Part b: 4 marks).',
    candidatePerformance: 'Only 38.8% of candidates passed this question.',
    questionContent: (
      <div className="space-y-1.5">
        <p>
          20 mls of 0.5% bupivacaine is inadvertently administered intravenously over 15 seconds to a 60-year-old, 60 kg woman.
        </p>
        <ul className="space-y-1 pl-4">
          <li>
            <strong>a)</strong> Describe the potential complications and mechanisms of these. <em>(6 marks)</em>
          </li>
          <li>
            <strong>b)</strong> Briefly outline the acute management of the potential complications. <em>(4 marks)</em>
          </li>
        </ul>
      </div>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong>Complications &amp; Mechanisms (Part a):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Candidates generally listed signs and symptoms of CNS and CVS toxicity but failed to explain the underlying mechanisms.</li>
            <li>Candidates were expected to define the <strong>CC/CNS ratio for bupivacaine</strong>, discuss its high potency, and describe its selective blockade of inactivated cardiac sodium channels with <strong>&ldquo;fast-in, slow-out&rdquo; kinetics</strong>.</li>
            <li>Candidates lost marks by including irrelevant details such as clinical block indications, LA allergies, or elimination pathways.</li>
          </ul>
        </li>
        <li>
          <strong>Acute Management (Part b):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>Performance on severe LAST resuscitation was poor.</li>
            <li>Essential steps frequently omitted included <strong>immediately stopping the injection, calling for help, and securing seizure control</strong> (e.g., using benzodiazepines).</li>
            <li>Treatment of circulatory collapse requires cardiopulmonary resuscitation with modified ALS (managing refractory ventricular arrhythmias).</li>
            <li>While most candidates recognized <strong>20% lipid emulsion (Intralipid)</strong>, the specific dosing schedule (bolus vs. infusion) according to AAGBI guidelines was frequently incorrect.</li>
          </ul>
        </li>
      </ul>
    ),
  },
];

export function LocalAnaestheticsPyqSection() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const toggleItem = (id: string) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const allExpanded = PYQ_ITEMS.every((item) => Boolean(expandedIds[item.id]));

  const handleToggleAll = () => {
    if (allExpanded) {
      setExpandedIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const item of PYQ_ITEMS) {
        next[item.id] = true;
      }
      setExpandedIds(next);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs text-[#5C5852] dark:text-[#A39E93]">
          11 Master of Medicine Examination Papers (2015–2026) · Click to expand Examiners&apos; Reports &amp; Takeaways
        </p>
        <button
          type="button"
          onClick={handleToggleAll}
          className="px-3 py-1.5 rounded-lg border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-medium text-[#231F20] dark:text-[#FFFFFF] hover:border-[#D59F0F] hover:text-[#D59F0F] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse All Reports' : 'Expand All Reports'}
        </button>
      </div>

      <div className="space-y-5">
        {PYQ_ITEMS.map((item) => {
          const isOpen = Boolean(expandedIds[item.id]);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4]/60 dark:bg-[#171310] overflow-hidden"
            >
              {/* Question & Metadata Header (Always Visible) */}
              <div className="p-5 sm:p-6 space-y-3.5">
                <h5 className="font-serif text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                  {item.title}
                </h5>

                <ul className="space-y-2 text-sm text-[#231F20] dark:text-[#E6E2DA] leading-relaxed">
                  {item.marksAllocated && (
                    <li>
                      <strong className="text-[#D59F0F]">Marks Allocated:</strong>{' '}
                      {item.marksAllocated}
                    </li>
                  )}
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1.5 pl-4 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  {item.candidatePerformance && (
                    <li>
                      <strong className="text-[#D59F0F]">Candidate Performance:</strong>{' '}
                      {item.candidatePerformance}
                    </li>
                  )}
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

              {/* Collapsible Examiners' Report & Model Answer */}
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

      {/* High-Yield Checklist for Exam Success on Local Anaesthetics */}
      <div className="rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.07] p-6 sm:p-7 space-y-4">
        <h5 className="font-serif text-xl font-bold text-[#D59F0F]">
          High-Yield Checklist for Exam Success on Local Anaesthetics
        </h5>
        <ol className="list-decimal pl-5 space-y-2.5 text-sm text-[#231F20] dark:text-[#E6E2DA] leading-relaxed">
          <li>
            <strong>Differentiate Onset vs. Duration Determinants:</strong> Onset is governed by the un-ionised fraction (determined by <strong><MathTex tex="\text{pKa}" /></strong> relative to tissue pH), whereas duration is dictated by <strong>tissue and plasma protein binding</strong> and <strong>intrinsic vasoactivity</strong>.
          </li>
          <li>
            <strong>Master the CC/CNS Ratio:</strong> State the exact ratio for bupivacaine (~2.0–2.5) versus lignocaine (~7.0), and explain that a low ratio indicates that cardiovascular collapse can develop with little to no preceding neurological warning.
          </li>
          <li>
            <strong>Detail Both Phases in Toxicity:</strong> Always structure CNS and CVS toxicity as <strong>biphasic phenomena</strong> (excitation followed by depression), and cite bupivacaine&apos;s <strong>&ldquo;fast-in, slow-out&rdquo; kinetics</strong> on cardiac sodium channels.
          </li>
          <li>
            <strong>Clarify Acid-Base Effects:</strong> Distinguish between <strong>ion trapping across the placenta</strong> (acidic foetus trapping protonated cation) and the <strong>exacerbation of LAST by systemic acidosis and hyperkalaemia</strong> (increased free drug fraction, intracellular trapping, and hypopolarization of the myocardium).
          </li>
        </ol>
      </div>
    </div>
  );
}
