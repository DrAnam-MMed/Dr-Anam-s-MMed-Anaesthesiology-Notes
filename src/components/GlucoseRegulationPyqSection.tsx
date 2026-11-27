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
  candidatePerformance: React.ReactNode;
  reportContent: React.ReactNode;
}

const PYQ_ITEMS: PyqItem[] = [
  {
    id: 'gr-pyq-oct-2022-q5a',
    title: 'October 2022 — Question 5 (Part a)',
    marksAllocated: (
      <ul className="list-disc pl-5 mt-1 space-y-1">
        <li>
          Part a.I: <strong>2 marks</strong>
        </li>
        <li>
          Part a.II: <strong>3 marks</strong>
        </li>
        <li>
          <em>(Total: 5 marks; the remaining 5 marks evaluated time-dependent and concentration-dependent antibiotics)</em>
        </li>
      </ul>
    ),
    questionContent: (
      <div className="space-y-1.5">
        <p>Regarding insulin:</p>
        <ul className="space-y-1 pl-4">
          <li>
            <strong>I.</strong> Classify insulin preparations according to the duration of action. <em>(2 marks)</em>
          </li>
          <li>
            <strong>II.</strong> List the side effects of insulin. <em>(3 marks)</em>
          </li>
        </ul>
      </div>
    ),
    candidatePerformance: (
      <ul className="list-disc pl-5 mt-1 space-y-1">
        <li>
          The overall pass rate for Question 5 was <strong>54.72%</strong> (with students achieving an average grade).
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>Classification &amp; Durations (Part I):</strong> Most candidates were able to classify insulin preparations according to their duration of action. However, candidates were expected to state the <strong>explicit duration of action of each class</strong> and provide <strong>at least one clinically relevant example per class</strong>; most candidates failed to provide the correct durations of action.
        </li>
        <li>
          <strong>Adverse Effects vs. Physiological Actions (Part II):</strong> Examiners highlighted a major conceptual error where candidates listed the <strong>normal physiological or biochemical actions of endogenous insulin</strong> (e.g., cellular glucose uptake, lipogenesis, glycogenesis) rather than the <strong>clinical adverse side effects of exogenous insulin administration</strong>, leading to significant loss of marks.
        </li>
        <li>
          <strong>Key Expected Clinical Points:</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              <em>Classification:</em> Rapid-acting (Lispro, Aspart), short-acting/regular (Actrapid), intermediate-acting (NPH/Isophane), and long-acting (Glargine, Detemir, Degludec) with their respective onset, peak, and duration profiles.
            </li>
            <li>
              <em>Exogenous Side Effects:</em> Hypoglycaemia, hypokalaemia (driven by intracellular <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase activation), injection-site lipodystrophy (atrophy or hypertrophy), weight gain, local/systemic allergic hypersensitivity, and anti-insulin antibody-mediated resistance.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
  {
    id: 'gr-pyq-oct-2025-q6',
    title: 'October 2025 — Question 6',
    marksAllocated: (
      <ul className="list-disc pl-5 mt-1 space-y-1">
        <li>
          Part a: <strong>1 mark</strong>
        </li>
        <li>
          Part b: <strong>2 marks</strong>
        </li>
        <li>
          Part c: <strong>2 marks</strong>
        </li>
        <li>
          Part d: <strong>5 marks</strong>
        </li>
        <li>
          <em>(Total: 10 marks)</em>
        </li>
      </ul>
    ),
    questionContent: (
      <div className="space-y-1.5">
        <p>
          The increasing use of Glucagon-Like Peptide-1 (GLP-1) Receptor Agonists and Sodium-Glucose Co-Transporter 2 (SGLT2) inhibitors impacts anaesthetic practice.
        </p>
        <ul className="space-y-1 pl-4">
          <li>
            <strong>a)</strong> List two examples of each class of medication. <em>(1 mark)</em>
          </li>
          <li>
            <strong>b)</strong> Outline the mechanism of actions of GLP-1 Receptor Agonists and SGLT2 Inhibitors. <em>(2 marks)</em>
          </li>
          <li>
            <strong>c)</strong> List the routes of administration and factors affecting absorption for these two medications. <em>(2 marks)</em>
          </li>
          <li>
            <strong>d)</strong> Compare and contrast the pharmacodynamics and clinical implications of GLP-1 Receptor Agonists and SGLT2 Inhibitors. <em>(5 marks)</em>
          </li>
        </ul>
      </div>
    ),
    candidatePerformance: (
      <ul className="list-disc pl-5 mt-1 space-y-1">
        <li>
          <strong>Pass rate:</strong> Only <strong>13.3% of candidates passed</strong> this question.
        </li>
        <li>
          <strong>Mean mark:</strong> <strong>3.33 out of 10</strong>.
        </li>
      </ul>
    ),
    reportContent: (
      <ul className="list-disc pl-5 space-y-3">
        <li>
          <strong>The &ldquo;Gliptin&rdquo; vs. &ldquo;Glutide&rdquo; Classification Error (Part a):</strong> A substantial proportion of candidates confused GLP-1 Receptor Agonists with Dipeptidyl-Peptidase-4 (DPP-4) Inhibitors, incorrectly listing <em>&ldquo;-gliptins&rdquo;</em> (e.g., sitagliptin) instead of <em>&ldquo;-glutides&rdquo;</em> (e.g., liraglutide, semaglutide) or <em>&ldquo;-natides&rdquo;</em> (e.g., exenatide). This initial classification error compromised their answers across subsequent sections. SGLT2 inhibitors (<em>&ldquo;-gliflozins&rdquo;</em>, e.g., empagliflozin, dapagliflozin) were generally identified correctly.
        </li>
        <li>
          <strong>Mechanisms of Action (Part b):</strong> GLP-1 Receptor Agonist mechanisms were frequently incomplete or incorrect; candidates failed to mention their <strong>glucose-dependent stimulation of insulin secretion</strong> from pancreatic <MathTex tex="\beta" />-cells and <strong>glucose-dependent suppression of glucagon release</strong> from <MathTex tex="\alpha" />-cells. SGLT2 inhibitor mechanisms (inhibition of proximal tubule glucose reabsorption producing osmotic glycosuria) were generally understood.
        </li>
        <li>
          <strong>Routes &amp; Absorption Kinetics (Part c):</strong> This was the <strong>poorest performing component of the entire examination</strong>, with only approximately 10 candidates answering correctly. Many candidates failed to separate the two classes (giving a combined answer) or erroneously listed intravenous or intramuscular routes. Expected answers required stating that GLP-1 Receptor Agonists are administered <strong>subcutaneously and orally</strong> (e.g., oral semaglutide), whereas SGLT2 Inhibitors are administered <strong>strictly orally</strong>, linking these routes to food effects, bioavailability, and dosing intervals (daily vs. weekly).
        </li>
        <li>
          <strong>Pharmacodynamics &amp; Critical Perioperative Risks (Part d):</strong>
          <ul className="list-disc pl-5 mt-1.5 space-y-1">
            <li>
              Candidates failed to recognize that <strong>both classes confer weight reduction, blood pressure lowering, and cardiovascular and renal protection</strong>.
            </li>
            <li>
              <em>The Lactic Acidosis vs. EDKA Fatal Error:</em> Candidates frequently misattributed <strong>metformin-related lactic acidosis</strong> to SGLT2 inhibitors instead of <strong>Euglycaemic Diabetic Ketoacidosis (EDKA)</strong> during surgical fasting and stress.
            </li>
            <li>
              <em>Delayed Gastric Emptying:</em> Candidates frequently failed to identify <strong>delayed gastric emptying caused by GLP-1 Receptor Agonists</strong>, which significantly increases the risk of <strong>pulmonary aspiration during induction of general anaesthesia</strong>.
            </li>
          </ul>
        </li>
      </ul>
    ),
  },
];

export function GlucoseRegulationPyqSection() {
  const [openIds, setOpenIds] = useState<Record<string, boolean>>({});

  const allExpanded = PYQ_ITEMS.every((item) => Boolean(openIds[item.id]));

  const toggleItem = (id: string) => {
    setOpenIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleAll = () => {
    if (allExpanded) {
      setOpenIds({});
    } else {
      const next: Record<string, boolean> = {};
      for (const item of PYQ_ITEMS) {
        next[item.id] = true;
      }
      setOpenIds(next);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h5 className="font-serif text-lg sm:text-xl font-semibold text-[#D59F0F]">
          Past Year Conjoint Examination Questions on Glucose-Regulating Drugs
        </h5>
        <button
          type="button"
          onClick={toggleAll}
          className="px-3.5 py-2 rounded-lg border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] text-xs font-semibold text-[#D59F0F] hover:bg-[#D59F0F] hover:text-[#0D0804] transition-colors cursor-pointer whitespace-nowrap shrink-0"
        >
          {allExpanded ? 'Collapse All Reports' : 'Expand All Reports'}
        </button>
      </div>

      <div className="space-y-5">
        {PYQ_ITEMS.map((item) => {
          const isOpen = Boolean(openIds[item.id]);
          return (
            <article
              key={item.id}
              className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4]/70 dark:bg-[#171310]/80 overflow-hidden"
            >
              {/* Question Header & Stem */}
              <div className="p-5 sm:p-6 space-y-4">
                <h6 className="font-serif text-lg sm:text-xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/20 pb-2.5">
                  {item.title}
                </h6>

                <ul className="space-y-2.5 text-sm leading-relaxed text-[#231F20] dark:text-[#E6E2DA]">
                  <li>
                    <strong className="text-[#D59F0F]">Marks Allocated:</strong>
                    <div className="mt-1 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.marksAllocated}
                    </div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Question:</strong>
                    <div className="mt-1.5 pl-4 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.questionContent}
                    </div>
                  </li>
                  <li>
                    <strong className="text-[#D59F0F]">Candidate Performance:</strong>
                    <div className="mt-1 text-[#231F20] dark:text-[#E6E2DA]">
                      {item.candidatePerformance}
                    </div>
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
    </div>
  );
}
