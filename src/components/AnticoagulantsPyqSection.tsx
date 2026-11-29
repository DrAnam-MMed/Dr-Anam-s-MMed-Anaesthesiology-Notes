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
    id: 'ac-pyq-oct-2014-q5',
    title: '1. October 2014 — Question 5',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 5 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Describe the mechanisms of action and side effects of heparin. <em>(5 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Briefly explain how protamine reverses heparin and list its side effects. Draw a log-dose response curve of heparin with the presence of protamine. <em>(5 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        <strong>44% of candidates passed</strong> (27 out of 61 candidates).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Heparin Mechanism &amp; Antithrombin III Interaction (Part a):
          </strong>{' '}
          Candidates were expected to detail the molecular conformational change induced when heparin binds to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">antithrombin III (AT III)</strong>, accelerating its inhibition of thrombin (Factor IIa) and Factor Xa by over 1,000-fold, alongside inhibition of activated factors{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">IXa, XIa, and XIIa</strong>. A common error was the misconception that heparin <em>inhibits</em> AT III. High concentrations of heparin also directly inhibit platelet aggregation. Unnecessary narratives outlining the general coagulation cascade were penalized for wasting time.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Heparin Adverse Effect Profile:
          </strong>{' '}
          While hemorrhage and thrombocytopenia were widely recalled, examiners noted that detailed credit required distinguishing between non-immune transient thrombocytopenia (Type I HIT) and immune-mediated{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Heparin-Induced Thrombocytopenia (Type II HIT)
          </strong>{' '}
          involving IgG antibodies against the heparin-platelet factor 4 (PF4) complex. Other frequently missed systemic adverse effects included{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">osteoporosis</strong> (with prolonged use),{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">alopecia</strong>,{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">hypotension</strong>, and{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">hyperkalemia</strong> secondary to suppression of aldosterone synthesis by the adrenal cortex.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Protamine Neutralization &amp; Dosing (Part b):
          </strong>{' '}
          Protamine is a strongly <strong className="text-[#231F20] dark:text-[#E6E2DA]">basic, polycationic peptide</strong> that combines electrostatically with strongly{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">acidic, polyanionic heparin</strong> to form a stable, inactive neutral salt that is cleared by the reticuloendothelial system. Most candidates failed to state the precise clinical neutralization ratio:{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            1 mg of protamine sulfate neutralizes approximately 100 units of unfractionated heparin
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Protamine Adverse Reactions &amp; Curve Plotting:
          </strong>{' '}
          Examiners noted that only a small proportion highlighted{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">acute pulmonary hypertension</strong> (mediated by pulmonary vasoconstriction and thromboxane{' '}
          <MathTex tex="\text{A}_2" /> release). Other critical side effects include systemic hypotension (due to rapid administration and histamine release), anaphylactic/anaphylactoid reactions (higher risk in patients with prior exposure to protamine-containing insulin such as NPH, vasectomized men, or fish allergies), and paradoxical{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            anticoagulation/coagulopathy when protamine is administered in excess
          </strong>
          . Because protamine neutralizes heparin via chemical antagonism rather than competing for a receptor, the log-dose response curve illustrates{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            non-competitive, chemical neutralization / irreversible antagonism
          </strong>{' '}
          with a depressed maximal efficacy (<MathTex tex="\text{E}_{\text{max}}" />).
        </li>
      </ul>
    ),
  },
  {
    id: 'ac-pyq-oct-2016-q6',
    title: '2. October 2016 — Question 6',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 5 marks, Part b = 3 marks, Part c = 2 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> How does warfarin exert its anticoagulant effect? <em>(5 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Give examples of drug interactions that may enhance the effect of warfarin. <em>(3 marks)</em>
        </li>
        <li>
          <strong>c)</strong> Explain how the effects of warfarin can be reversed? <em>(2 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        <strong>38% of candidates passed</strong> this question.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Mechanism &amp; Paradoxical Procoagulant State (Part a):
          </strong>{' '}
          Candidates recognized that warfarin competitively inhibits{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">vitamin K epoxide reductase (VKORC1)</strong>, blocking the regeneration of reduced vitamin K (hydroquinone) and thereby preventing the hepatic{' '}
          <MathTex tex="\gamma" />-carboxylation of glutamic acid residues on factors{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">II, VII, IX, and X</strong>. However, candidates frequently omitted that warfarin simultaneously impairs the carboxylation of endogenous anticoagulant proteins{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Protein C and Protein S</strong>. Because Protein C has a very short half-life (~6–8 hours), its rapid early depletion creates an{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            initial transient, paradoxical procoagulant state
          </strong>
          , which carries the risk of microvascular thrombosis and warfarin-induced skin necrosis.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Factor Half-Life Dynamics:
          </strong>{' '}
          Full anticoagulant efficacy depends on the intrinsic degradation half-lives of the pre-existing circulating clotting factors (Factor VII ~6 h, Factor IX ~24 h, Factor X ~36 h, Factor II ~50–72 h). Only a quarter of candidates explained why warfarin requires up to{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            72 hours to achieve full therapeutic anticoagulation
          </strong>
          .
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Drug Interactions (Part b):
          </strong>{' '}
          Examiners sought three distinct interaction categories:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Pharmacokinetic — Protein Binding Displacement:</em> Warfarin is{' '}
              <MathTex tex=">97\%" /> bound to albumin; displacement by other highly protein-bound acidic drugs (e.g., NSAIDs, sulfonamides) acutely increases the free, active fraction.
            </li>
            <li>
              <em>Pharmacokinetic — Hepatic Enzyme Inhibition:</em> Inhibition of CYP2C9 (metabolizing the more potent{' '}
              <MathTex tex="S" />-enantiomer) by agents like cimetidine, erythromycin, metronidazole, or amiodarone markedly prolongs clearance.
            </li>
            <li>
              <em>Pharmacodynamic Synergism:</em> Concurrent use of agents that impair primary hemostasis (antiplatelet agents, NSAIDs) or directly inhibit coagulation (heparin, DOACs).
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Reversal Strategies &amp; Dangerous Misconceptions (Part c):
          </strong>{' '}
          Candidates scored poorly on clinical reversal protocols. Expected components included{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            withholding warfarin and serial INR monitoring
          </strong>{' '}
          for non-urgent reversal;{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            oral or intravenous Vitamin <MathTex tex="\text{K}_1" /> (phytomenadione)
          </strong>{' '}
          to stimulate hepatic synthesis of new functional factors (onset 6–24 h); and immediate restoration of functional clotting factors using{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Four-Factor Prothrombin Complex Concentrate (4F-PCC)
          </strong>{' '}
          or Fresh Frozen Plasma (FFP), with recombinant activated Factor VII (rFVIIa) as a rescue agent. Crucially, approximately 10 candidates made the major error of stating that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            warfarin is reversed by protamine
          </strong>
          .
        </li>
      </ul>
    ),
  },
  {
    id: 'ac-pyq-apr-2018-q5b',
    title: '3. April 2018 — Question 5 (Part b)',
    marksAllocated: (
      <span>
        6 marks <em>(out of 10 marks total; Part a evaluated antiplatelet classification and mechanisms for 4 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Describe the mechanism of action of protamine when used for heparin reversal. Outline the side-effects of protamine.{' '}
        <em>(6 marks)</em>
      </p>
    ),
    performance: (
      <span>
        <strong>51% of candidates passed</strong> Question 5 overall.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Antagonism Mechanics:
          </strong>{' '}
          Candidates understood that protamine sulfate is an arginine-rich, strongly basic polycationic molecule derived from salmon sperm that binds ionically to strongly acidic polyanionic heparin molecules to form a stable, inactive salt complex cleared by macrophages. Additionally, examiners noted that protamine independently inhibits thromboplastin formation and extrinsic factor pathways.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">Dosing Metrics:</strong> Candidates who stated the precise neutralization ratio—
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            1 mg of protamine sulfate for every 100 units of circulating unfractionated heparin
          </strong>
          —garnered full marks.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Structured Adverse Effects:
          </strong>{' '}
          Adverse effects should be categorized into three clinical groups:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Cardiovascular:</em> Rapid intravenous administration triggers sudden peripheral vasodilation, profound hypotension, and reflex or direct bradycardia.
            </li>
            <li>
              <em>Anaphylaxis / Immunological:</em> True IgE-mediated anaphylaxis and IgG-mediated anaphylactoid reactions resulting in bronchospasm, angioedema, and catastrophic cardiovascular collapse. High-risk groups include patients with fish/seafood allergies, prior exposure to protamine-zinc insulin, and infertile/vasectomized men with circulating anti-sperm antibodies.
            </li>
            <li>
              <em>Anticoagulant Effect (Protamine Overdose):</em> When administered in stoichiometric excess of circulating heparin, free protamine directly exerts an anticoagulant effect by inhibiting platelet function and thrombin activity.
            </li>
          </ol>
        </li>
      </ul>
    ),
  },
  {
    id: 'ac-pyq-oct-2020-q6b',
    title: '4. October 2020 — Question 6 (Part b)',
    marksAllocated: (
      <span>
        5 marks <em>(out of 10 marks total; Part a evaluated oxytocin pharmacodynamics and side effects for 5 marks)</em>
      </span>
    ),
    questionContent: (
      <p>
        Briefly describe the classification of novel oral anticoagulants (NOAC) including its advantages and clinical indications.{' '}
        <em>(5 marks)</em>
      </p>
    ),
    performance: (
      <span>
        The overall pass rate for Question 6 was an extremely low <strong>11.8%</strong>.
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Classification Failures:
          </strong>{' '}
          More than half the candidates failed to classify NOACs/DOACs correctly. Many erroneously provided general classifications of anticoagulants (including parenteral agents like heparin or bivalirudin) or confused &ldquo;novel&rdquo; with theoretical &ldquo;ideal&rdquo; drug characteristics.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Required Target-Based Classification:
          </strong>{' '}
          Candidates were expected to classify DOACs into:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Direct Thrombin (Factor IIa) Inhibitors:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Dabigatran</strong> etexilate.
            </li>
            <li>
              <em>Direct Factor Xa Inhibitors:</em>{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Rivaroxaban</strong>,{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Apixaban</strong>, and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Edoxaban</strong>.
            </li>
          </ol>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Comparative Advantages vs. Warfarin:
          </strong>{' '}
          Candidates were expected to highlight: rapid onset and offset of action; wide therapeutic window with predictable pharmacokinetics eliminating the need for routine laboratory coagulation monitoring (INR); fixed dosing regimens; significantly fewer drug-drug and food-drug interactions; reduced risk of fatal intracranial hemorrhage; and short half-lives reducing the necessity for perioperative heparin bridging.
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Clinical Limitations &amp; Common Misconceptions:
          </strong>{' '}
          Candidates frequently overlooked compliance challenges associated with short half-lives (missing a single dose immediately risks subtherapeutic coverage) and twice-daily dosing schedules. Crucially, candidates failed to state that{' '}
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            DOACs are contraindicated in patients with mechanical prosthetic heart valves and moderate-to-severe mitral stenosis
          </strong>
          . For clinical indications, candidates were penalized for writing solitary acronyms (DVT, PE, AF) without stating their exact role in prophylaxis and treatment of deep vein thrombosis / pulmonary embolism and stroke prevention in non-valvular atrial fibrillation.
        </li>
      </ul>
    ),
  },
  {
    id: 'ac-pyq-apr-2024-q6',
    title: '5. April 2024 — Question 6',
    marksAllocated: (
      <span>
        10 marks <em>(Part a = 3 marks, Part b = 7 marks)</em>
      </span>
    ),
    questionContent: (
      <ul className="space-y-1.5 list-none pl-0">
        <li>
          <strong>a)</strong> Explain the mechanisms by which oral anticoagulants exert their effects. <em>(3 marks)</em>
        </li>
        <li>
          <strong>b)</strong> Describe the advantages of direct oral anticoagulants over the conventional oral anticoagulant related to their pharmacological properties. <em>(7 marks)</em>
        </li>
      </ul>
    ),
    performance: (
      <span>
        <strong>28.14% of candidates passed</strong> (mean mark: 4.17 out of 10).
      </span>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-2.5">
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Precision in Mechanisms (Part a):
          </strong>{' '}
          Full marks required delineating the specific enzymatic targets of all available oral anticoagulant classes:
          <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Vitamin K Antagonists (Warfarin):</em> Blocks VKORC1, inhibiting the reduction of vitamin K and preventing the post-translational{' '}
              <MathTex tex="\gamma" />-carboxylation of factors II, VII, IX, and X, as well as proteins C and S.
            </li>
            <li>
              <em>Direct Thrombin (Factor IIa) Inhibitors (Dabigatran):</em> Competitive, reversible direct inhibitor of both free and clot-bound thrombin, preventing cleavage of fibrinogen to fibrin, secondary activation of factors V, VIII, XI, and XIII, and thrombin-induced platelet aggregation.
            </li>
            <li>
              <em>Direct Factor Xa Inhibitors (Rivaroxaban, Apixaban, Edoxaban):</em> Competitive, selective direct inhibitors of free and prothrombinase-complex-bound Factor Xa, halting the conversion of prothrombin to thrombin at the start of the final common pathway.
            </li>
          </ol>
          <p className="mt-2">
            <em>
              Examiners explicitly noted that no marks were awarded for drawing the coagulation cascade, discussing antiplatelets, or detailing parenteral anticoagulants (UFH, LMWH).
            </em>
          </p>
        </li>
        <li>
          <strong className="text-[#231F20] dark:text-[#E6E2DA]">
            Pharmacological Advantages of DOACs over Warfarin (Part b):
          </strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
            <li>
              <em>Onset &amp; Offset:</em> Rapid onset of peak effect (1–4 hours) compared to warfarin (up to 72 hours), eliminating the need for parenteral bridging during acute thrombosis or perioperative resumption. Short elimination half-lives (9–14 hours) facilitate timely perioperative cessation.
            </li>
            <li>
              <em>Pharmacokinetic Predictability:</em> High oral bioavailability and linear pharmacokinetics allow fixed oral dosing without routine monitoring of clotting times (INR).
            </li>
            <li>
              <em>Therapeutic Window &amp; Interactions:</em> Wider therapeutic margin with significantly lower susceptibility to dietary vitamin K variations and fewer CYP450 interactions (though dabigatran relies on P-glycoprotein transport and rivaroxaban/apixaban undergo dual CYP3A4 and P-gp elimination).
            </li>
            <li>
              <em>Safety Profile:</em> Lower incidence of life-threatening bleeding, particularly intracranial hemorrhage.
            </li>
            <li>
              <em>Specific Reversal Agents:</em> Availability of targeted humanized monoclonal antibody Fab fragments and recombinant decoy proteins—specifically{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Idarucizumab</strong> (Praxbind) for dabigatran reversal, and{' '}
              <strong className="text-[#231F20] dark:text-[#E6E2DA]">Andexanet alfa</strong> (Ondexxya) for Factor Xa inhibitor reversal.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

const CROSS_TOPIC_ID = 'ac-pyq-cross-topic';

export function AnticoagulantsPyqSection() {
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
    <section id="ac-sec-pyq" className="scroll-mt-6 space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3 border-b border-[#D59F0F]/25 pb-3">
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Anticoagulants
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

        {/* Cross-Topic Touchpoints */}
        <article className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden">
          <div className="p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#D59F0F]/20 pb-2.5">
              <h5 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
                Important Cross-Topic Touchpoints for Anticoagulant Pharmacology in Other Papers
              </h5>
              <span className="text-xs font-medium text-[#5C5852] dark:text-[#A39E93]">
                Oct 2024 · Apr 2022 · Apr 2018
              </span>
            </div>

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
                    October 2024 – Question 6 (Part b):
                  </strong>{' '}
                  When asked to classify{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">antiplatelet drugs</strong>, examiners noted with concern that weaker candidates incorrectly classified anticoagulants—specifically{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    rivaroxaban, dabigatran, and low-molecular-weight heparins
                  </strong>
                  —as antiplatelet agents. Anticoagulants target soluble enzymatic coagulation factors; antiplatelets inhibit cellular platelet adhesion, activation, and aggregation.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2022 – Question 1 (Part b):
                  </strong>{' '}
                  When evaluating physicochemical properties governing{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    low volume of distribution (<MathTex tex="V_d" />)
                  </strong>
                  , examiners cited <strong className="text-[#231F20] dark:text-[#E6E2DA]">warfarin</strong> alongside dextran and non-depolarizing muscle relaxants. Warfarin is{' '}
                  <MathTex tex=">97\%" /> bound to plasma albumin, intensely confining its distribution to the intravascular plasma volume.
                </li>
                <li>
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    April 2018 – Question 1 (Part a):
                  </strong>{' '}
                  In physiological changes of pregnancy and placental drug transfer, examiners specifically noted that{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">warfarin is teratogenic</strong> (fetal warfarin syndrome / chondrodysplasia punctata) and contraindicated in the first trimester, whereas large, polar, negatively charged molecules like{' '}
                  <strong className="text-[#231F20] dark:text-[#E6E2DA]">
                    heparin and low-molecular-weight heparins do not cross the placenta
                  </strong>
                  , making them the anticoagulants of choice in pregnancy.
                </li>
              </ul>
            </div>
          )}
        </article>
      </div>
    </section>
  );
}
