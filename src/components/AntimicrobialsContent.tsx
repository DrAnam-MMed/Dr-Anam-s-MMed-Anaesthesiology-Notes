import React from 'react';
import { MathTex } from './MathTex';
import { AntimicrobialsPyqSection } from './AntimicrobialsPyqSection';

export function AntimicrobialsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 26
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antimicrobials
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="amc-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Concepts
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Classical Definitions
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Antimicrobial Agents:</strong> A broad umbrella term denoting natural, semi-synthetic, or fully synthetic chemical substances that selectively suppress the growth of, or directly destroy, microscopic pathogens including bacteria, fungi, viruses, and protozoa.
            </li>
            <li>
              <strong>Antibiotics:</strong> Strictly defined in classical microbiology as{' '}
              <strong>
                naturally occurring chemical substances produced by one microorganism that act against or inhibit another microorganism
              </strong>{' '}
              (e.g., natural benzylpenicillin from <em>Penicillium notatum</em>, aminoglycosides from <em>Streptomyces</em> spp.).
            </li>
            <li>
              <strong>Synthetic Antimicrobial Chemotherapeutic Agents:</strong> Fully synthetic compounds engineered to target microbial structures (e.g., fluoroquinolones, sulphonamides, oxazolidinones). In everyday clinical practice, &ldquo;antibiotic&rdquo; is used conventionally as a collective term for both natural and synthetic antibacterial compounds.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Principle of Selective Toxicity
          </h5>
          <p>
            Antimicrobial pharmacodynamics relies on exploiting structural and biochemical divergences between eukaryotic human cells and prokaryotic (or lower eukaryotic) invaders:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Peptidoglycan Cell Walls:</strong> Unique to bacteria; absent in animal cells.
            </li>
            <li>
              <strong>Ribosomal Subunit Divergence:</strong> Bacterial <strong>70S ribosomes</strong> (composed of <strong>30S</strong> and <strong>50S</strong> subunits) versus mammalian cytoplasmic <strong>80S ribosomes</strong>.
            </li>
            <li>
              <strong>Membrane Sterols:</strong> Fungi possess <strong>ergosterol</strong>, whereas mammalian cell membranes contain <strong>cholesterol</strong>.
            </li>
            <li>
              <strong>Bacterial Enzymes:</strong> Bacterial <strong>DNA gyrase (topoisomerase II)</strong> and de novo folate synthesis cascades.
            </li>
          </ol>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                      BACTERICIDAL VS. BACTERIOSTATIC PARADIGM
                                          │
          ┌───────────────────────────────┴───────────────────────────────┐
          ▼                                                               ▼
 BACTERICIDAL AGENTS                                     BACTERIOSTATIC AGENTS
 (Kill Microorganisms Directly)                          (Inhibit Growth / Division)
 • Rapidly lyse and kill bacteria during active growth.  • Arrest replication; rely on host defenses
 • Mandatory in sites of impaired host immunity            (neutrophils, phagocytes) to clear infection.
   (endocarditis, meningitis, neutropenic sepsis).       • Examples: Macrolides, Tetracyclines,
 • Examples: β-Lactams, Aminoglycosides, Glycopeptides,    Lincosamides (Clindamycin), Oxazolidinones.
   Fluoroquinolones, Daptomycin, Polymyxins.`}</pre>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="amc-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Antimicrobial Stewardship
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition &amp; Core Objectives
          </h5>
          <p>
            <strong>Antimicrobial Stewardship (AMS)</strong> is an institutional, evidence-based, multidisciplinary framework designed to{' '}
            <strong>optimize antimicrobial selection, dosing regimens, route of administration, and treatment duration</strong>.
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Primary Goals:</strong> Maximize clinical cure and survival, minimize drug toxicity and collateral damage (such as <em>Clostridioides difficile</em> enterocolitis), reduce healthcare expenditure, and{' '}
              <strong>suppress the emergence and dissemination of multi-drug-resistant (MDR) pathogens</strong>.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Tenets of Good Prescribing Practice
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Pre-Treatment Microbiological Sampling:</strong> Ensure appropriate diagnostic specimens (blood cultures, CSF, sputum, urine, wound exudates) are collected{' '}
              <strong>before administering antimicrobials</strong>, without dangerously delaying therapy in septic shock.
            </li>
            <li>
              <strong>Empirical Escalation to Targeted De-Escalation:</strong> Initiate broad-spectrum therapy covering likely pathogens in acute sepsis; re-evaluate at{' '}
              <strong>48 to 72 hours</strong> to <strong>narrow the spectrum based on microbiological sensitivity data</strong>.
            </li>
            <li>
              <strong>Defined Duration (Start and Stop Dates):</strong> Every antimicrobial chart entry must state the clinical indication and explicit start and stop dates to avoid unmonitored continuation.
            </li>
            <li>
              <strong>Prompt Intravenous-to-Oral (IV-to-PO) Switch:</strong> Transition patients to bioavailable oral formulations as soon as clinical stabilization occurs and enteral absorption is intact.
            </li>
            <li>
              <strong>Dose Individualization:</strong> Adjust dosage and intervals for patient weight, renal clearance, hepatic dysfunction, and renal replacement therapy.
            </li>
            <li>
              <strong>Anatomical Source Control:</strong> Eradicate focal niduses by{' '}
              <strong>draining collections/abscesses</strong>, debriding necrotic tissue, or removing infected foreign bodies.
            </li>
            <li>
              <strong>Surgical Antimicrobial Prophylaxis Compliance:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Administer prophylactic antibiotics <strong>within 30 to 60 minutes prior to surgical skin incision</strong> (and strictly{' '}
                  <strong>before tourniquet inflation</strong>) to ensure therapeutic tissue concentrations at incision.
                </li>
                <li>
                  <strong>Intraoperative Re-Dosing:</strong> Re-dose if surgical duration exceeds{' '}
                  <strong>two elimination half-lives of the antibiotic</strong> (&gt;4 hours for cefuroxime) or if acute blood loss exceeds{' '}
                  <strong>1500 mL</strong>.
                </li>
                <li>
                  Limit surgical prophylaxis to a single pre-incision dose (or a maximum of 24 hours postoperatively).
                </li>
              </ul>
            </li>
          </ol>

          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
            <p className="font-semibold text-[#D59F0F]">
              Antimicrobial Stewardship Checklist: &ldquo;M-I-N-D-F-U-L&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>M</strong> &ndash; <strong>M</strong>icrobiology cultures pre-treatment
              </li>
              <li>
                <strong>I</strong> &ndash; <strong>I</strong>ndication documented with start/stop dates
              </li>
              <li>
                <strong>N</strong> &ndash; <strong>N</strong>arrow-spectrum de-escalation
              </li>
              <li>
                <strong>D</strong> &ndash; <strong>D</strong>ose adjusted for renal/hepatic/TDM
              </li>
              <li>
                <strong>F</strong> &ndash; <strong>F</strong>ocus on early IV-to-oral switch
              </li>
              <li>
                <strong>U</strong> &ndash; <strong>U</strong>se local guidelines and antibiograms
              </li>
              <li>
                <strong>L</strong> &ndash; <strong>L</strong>imit surgical prophylaxis (&lt;24 hours; within 60 min pre-incision)
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="amc-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Pharmacokinetic &amp; Pharmacodynamic (PK/PD) Concepts
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Foundational In Vitro Benchmarks
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Minimum Inhibitory Concentration (MIC):</strong> The lowest concentration of an antimicrobial that{' '}
              <strong>completely inhibits visible in vitro growth (turbidity) of a bacterial isolate</strong> after 18 to 24 hours of incubation.
            </li>
            <li>
              <strong>Minimum Bactericidal Concentration (MBC):</strong> The lowest concentration that{' '}
              <strong>
                reduces the original bacterial inoculum by <MathTex tex="\ge 99.9\%" /> (a 3-<MathTex tex="\log_{10}" /> kill)
              </strong>{' '}
              over 24 hours.
            </li>
          </ul>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Three Pharmacodynamic Killing Classes
          </h5>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">PK/PD Index</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Primary Driving Metric</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Biological Killing Dynamics</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Representative Drug Classes</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 align-top">
                    <strong>Time-Dependent</strong>
                    <br />
                    <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">(Time-dependent bactericidal)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    <strong>%<MathTex tex="T > \text{MIC}" /></strong>
                    <br />
                    <span className="text-xs">(Percentage of dosing interval where free drug exceeds MIC)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Killing rate saturates at 4–5× above the MIC. Increasing peak levels does not accelerate kill rate. Goal: free levels &gt; MIC for <MathTex tex="\ge 50\text{–}70\%" /> of interval.
                  </td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        <strong><MathTex tex="\beta" />-Lactams</strong> (Penicillins, Cephalosporins, Carbapenems, Monobactams)
                      </li>
                      <li>
                        <strong>Glycopeptides</strong> (Vancomycin, Teicoplanin trough &gt; MIC)
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong>Concentration-Dependent</strong>
                    <br />
                    <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">(Concentration-dependent kill)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    <strong><MathTex tex="C_{\max} / \text{MIC}" /></strong>
                    <br />
                    <span className="text-xs">(Ratio of peak concentration to pathogen MIC)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Higher peak concentrations produce faster and more extensive bacterial death (clinical target: <MathTex tex="\ge 8\text{–}10" />).
                  </td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        <strong>Aminoglycosides</strong> (Gentamicin, Amikacin)
                      </li>
                      <li>
                        <strong>Daptomycin</strong>
                      </li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 align-top">
                    <strong>Exposure-Dependent</strong>
                    <br />
                    <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">(Total exposure over 24 hours)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    <strong><MathTex tex="\text{AUC}_{24} / \text{MIC}" /></strong>
                    <br />
                    <span className="text-xs">(Ratio of 24-hr Area Under the Curve to MIC)</span>
                  </td>
                  <td className="p-3.5 align-top">
                    Efficacy is governed by the cumulative 24-hour systemic exposure relative to the MIC.
                  </td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        <strong>Vancomycin</strong> (target <MathTex tex="\text{AUC}_{24}" /> 400–600 mg·h/L)
                      </li>
                      <li>
                        <strong>Fluoroquinolones</strong>
                      </li>
                      <li>
                        <strong>Macrolides</strong>
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`  CONCENTRATION-TIME CURVE & PHARMACODYNAMIC INDICES
  Concentration
    ▲
    │        ┌── Cmax
    │       /  \      Cmax / MIC Ratio ──► (Drives Aminoglycosides)
    │      /    \
    │     /      \
    │    /  AUC   \   AUC24 / MIC Ratio ─► (Drives Vancomycin, Quinolones)
MPC ┼───/──────────\───────────────────────────────────────────────────
    │  /     B      \  Area B = Mutant Selection Window (MSW)
MIC ┼─/──────────────\─────────────────────────────────────────────────
    │/       A        \  T > MIC ────────► (Drives β-Lactams)
    │                  \ Area A = Sub-MIC (No selective pressure)
    └───────────────────\─────────────────────────────────────────────► Time
                        └── Cmin`}</pre>
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Post-Antibiotic Effect (PAE) &amp; Mutant Selection Window (MSW)
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Post-Antibiotic Effect (PAE):</strong> Persistent suppression of bacterial regrowth following transient exposure to an antimicrobial, even after circulating concentrations fall below the MIC.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Short/Negligible PAE (&lt;1 hour):</em> <MathTex tex="\beta" />-lactams against Gram-negative bacilli.
                </li>
                <li>
                  <em>Prolonged PAE (2 to 6 hours):</em> Aminoglycosides and fluoroquinolones against Gram-negative bacilli. This permits{' '}
                  <strong>single daily dosing (SDD) / high-dose extended-interval regimens</strong>, allowing serum levels to fall to near zero (clearing renal cortical accumulation) while bacterial regrowth remains suppressed.
                </li>
              </ul>
            </li>
            <li>
              <strong>Mutant Selection Window (MSW) &amp; Mutant Prevention Concentration (MPC):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  The <strong>MSW</strong> is the concentration corridor between the{' '}
                  <strong>lower boundary (MIC of susceptible bacteria)</strong> and the{' '}
                  <strong>upper boundary (Mutant Prevention Concentration, MPC)</strong>.
                </li>
                <li>
                  The <strong>MPC</strong> is the threshold drug concentration that inhibits the growth of the{' '}
                  <strong>least susceptible, first-step resistant subpopulation</strong>.
                </li>
                <li>
                  <em>Clinical Risk:</em> If drug exposure lingers within the MSW, susceptible strains are eliminated while single-step resistant mutants are selectively amplified. Dosing regimens must drive peak and sustained levels{' '}
                  <strong>above the MPC</strong> or minimize time spent within the MSW.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Critical Illness Pharmacokinetics
          </h5>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Expanded Volume of Distribution (<MathTex tex="V_d" />):</strong> Endothelial capillary leak, aggressive crystalloid resuscitation, and third-spacing in septic shock expand extracellular water (ascites, pleural effusions, edema). This dilutes hydrophilic antimicrobials (<strong><MathTex tex="\beta" />-lactams, aminoglycosides, glycopeptides</strong>), causing low initial serum concentrations that necessitate{' '}
              <strong>larger initial loading doses</strong>.
            </li>
            <li>
              <strong>Augmented Renal Clearance (ARC):</strong> Hyperdynamic sepsis increases cardiac output and renal blood flow, driving creatinine clearance &gt;130–150 mL/min, which rapidly eliminates renally cleared drugs and risks therapeutic failure.
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="amc-sec-4" className="scroll-mt-6 space-y-8">
        <div className="space-y-4">
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
            4. Systematic Classification of Antibiotics
          </h4>
          <p>Antibiotics are systematically grouped into four major mechanistic categories:</p>

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                         TAXONOMIC CLASSIFICATION OF ANTIBIOTICS
                                            │
         ┌──────────────────────┬───────────┴───────────┬──────────────────────┐
         ▼                      ▼                       ▼                      ▼
 INHIBIT CELL WALL      INHIBIT PROTEIN          DISRUPT CELL          INHIBIT NUCLEIC ACID /
   BIOSYNTHESIS            SYNTHESIS               MEMBRANE              FOLATE SYNTHESIS
• β-Lactams:           • 30S Ribosomal Subunit: • Polymyxins:         • DNA Gyrase / Topo IV:
  - Penicillins          - Aminoglycosides        - Colistin            - Fluoroquinolones
  - Cephalosporins       - Tetracyclines          - Polymyxin B       • RNA Polymerase:
  - Carbapenems        • 50S Ribosomal Subunit: • Lipopeptides:         - Rifamycins (Rifampicin)
  - Monobactams          - Macrolides             - Daptomycin        • DNA Strand Breakage:
• Glycopeptides:         - Lincosamides                                 - Nitroimidazoles
  - Vancomycin             (Clindamycin)                                  (Metronidazole)
  - Teicoplanin          - Oxazolidinones                             • Folate Synthesis Cascade:
                           (Linezolid)                                  - Sulphonamides &
                         - Chloramphenicol                                Trimethoprim`}</pre>
          </div>
        </div>

        {/* Class I */}
        <div className="space-y-6 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class I: Inhibitors of Bacterial Cell Wall Biosynthesis
          </h5>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. The <MathTex tex="\beta" />-Lactam Superfamily
            </h6>
            <p>
              All <MathTex tex="\beta" />-lactam antibiotics share a core reactive four-membered <MathTex tex="\beta" />-lactam ring.
            </p>

            <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
              <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     β-LACTAM PHARMACOPHORE & CORE NUCLEI

               R — C — NH ──┬── CH ── CH ── S / C
                   ║        │   │     │        \
                   O        │   C ─── N ──── C — COOH
                            │   ║  (B)
                            │   O
                            │  (A)
                            │
        (A) = Four-Membered β-Lactam Ring
        (B) = Fused Ring System:
              • Thiazolidine (Penicillins)
              • Dihydrothiazine (Cephalosporins)
              • Fused Carbon Ring (Carbapenems)
              • Absent / Free Monocyclic (Monobactams)`}</pre>
            </div>

            <div className="space-y-2">
              <p className="font-semibold text-[#D59F0F]">Universal Mechanism of Action:</p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  <MathTex tex="\beta" />-lactams are structural analogues of the terminal D-alanyl-D-alanine peptide sequence of nascent peptidoglycan strands.
                </li>
                <li>
                  They bind covalently to the active-site serine residue of membrane-bound Penicillin-Binding Proteins (PBPs / transpeptidases), forming an irreversible penicilloyl-enzyme adduct.
                </li>
                <li>
                  This arrests transpeptidation (pentapeptide cross-linking) between adjacent glycan polymers.
                </li>
                <li>
                  Accumulation of uncross-linked precursors unmasks bacterial autolysins and murein hydrolases, causing cell wall degradation, osmotic water influx, and bacterial cytolysis.
                </li>
              </ul>
            </div>

            {/* A. Penicillins */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">A. Penicillins</p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Subclassification &amp; Antimicrobial Spectrum:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Naturally Occurring (Narrow-Spectrum):</em> <strong>Benzylpenicillin (Penicillin G; IV/IM)</strong> and <strong>Phenoxymethylpenicillin (Penicillin V; oral)</strong>. Active against <em>Streptococcus pneumoniae</em>, <em>Streptococcus pyogenes</em>, <em>Neisseria meningitidis</em>, <em>Treponema pallidum</em> (syphilis), and <em>Clostridium</em> spp. (excluding <em>C. difficile</em>). Hydrolyzed by staphylococcal <MathTex tex="\beta" />-lactamases.
                    </li>
                    <li>
                      <em>Antistaphylococcal (<MathTex tex="\beta" />-Lactamase-Resistant Isoxazolyl Penicillins):</em> <strong>Flucloxacillin, Oxacillin, Cloxacillin</strong>. Possess bulky side-chains that sterically hinder staphylococcal penicillinases. Targeted specifically against Methicillin-Sensitive <em>Staphylococcus aureus</em> (MSSA) and coagulase-negative staphylococci. Zero activity against MRSA (which possesses altered PBP2a encoded by the <em>mecA</em> gene).
                    </li>
                    <li>
                      <em>Aminopenicillins (Broad-Spectrum):</em> <strong>Amoxicillin, Ampicillin</strong>. Amino group facilitates passage through outer membrane porins of Gram-negative bacteria. Extended coverage against <em>Enterococcus faecalis</em>, <em>Haemophilus influenzae</em>, <em>Escherichia coli</em>, <em>Proteus mirabilis</em>, <em>Salmonella</em>, and <em>Listeria</em>. &gt;90% of staphylococci are resistant due to <MathTex tex="\beta" />-lactamases.
                    </li>
                    <li>
                      <em>Antipseudomonal (Extended-Spectrum):</em> <strong>Piperacillin, Ticarcillin</strong>. Broad coverage against Gram-negative bacilli including <em>Pseudomonas aeruginosa</em>, Enterobacteriaceae, and anaerobes (<em>Bacteroides fragilis</em>). Susceptible to <MathTex tex="\beta" />-lactamases unless combined with an inhibitor.
                    </li>
                    <li>
                      <em><MathTex tex="\beta" />-Lactamase Inhibitor Combinations:</em> <strong>Co-amoxiclav (Amoxicillin + Clavulanic acid)</strong> and <strong>Tazocin (Piperacillin + Tazobactam)</strong>. Clavulanate and tazobactam act as suicide inhibitors, restoring activity against <MathTex tex="\beta" />-lactamase-producing MSSA, <em>E. coli</em>, <em>Klebsiella</em>, and anaerobes.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Side Effects &amp; Toxicities:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Hypersensitivity (Type I–IV):</em> Reported in up to 10% of patients; true anaphylaxis occurs in ~0.01% (1 in 10,000). Mediated by penicilloyl major antigenic determinants.
                    </li>
                    <li>
                      <em>Neurotoxicity / Encephalopathy:</em> High concentrations cause competitive antagonism of <MathTex tex="\text{GABA}_A" /> receptors, lowering seizure thresholds and precipitating myoclonus and convulsions in renal failure or following large IV doses in meningitis.
                    </li>
                    <li>
                      <em>Pseudomembranous Colitis:</em> Disruption of gut flora promotes <em>C. difficile</em> colitis (odds ratio: 2.71 to 3.25).
                    </li>
                    <li>
                      <em>Ampicillin Non-Allergic Rash:</em> Morbilliform maculopapular rash develops in up to 90% of patients treated during Epstein–Barr Virus (Infectious Mononucleosis) or CMV infection.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Important Drug Interactions:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Probenecid:</em> Competitively blocks proximal tubular Organic Anion Transporters (OAT1/OAT3), decreasing renal tubular secretion and elevating penicillin plasma concentrations 2- to 4-fold.
                    </li>
                    <li>
                      <em>Aminoglycosides:</em> Pharmacodynamically synergistic in vivo (cell wall breakdown enhances aminoglycoside entry); physicochemically incompatible in vitro (amino groups rupture the <MathTex tex="\beta" />-lactam ring, forming an inactive covalent adduct; do NOT mix in the same bag).
                    </li>
                    <li>
                      <em>Bacteriostatic Agents (Tetracyclines):</em> Halt bacterial cell division, antagonizing the bactericidal autolytic action of penicillins.
                    </li>
                    <li>
                      <em>Methotrexate:</em> Penicillins inhibit methotrexate renal secretion via OAT, precipitating bone marrow toxicity.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* B. Cephalosporins */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">B. Cephalosporins</p>
              <p>
                <strong>Chemical Structure:</strong> Fused <MathTex tex="\beta" />-lactam and dihydrothiazine ring (cephem nucleus).
              </p>

              <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Generation</th>
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Representative Examples</th>
                      <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Antimicrobial Spectrum &amp; Clinical Features</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#D59F0F]/15">
                    <tr>
                      <td className="p-3.5 font-semibold align-top">1st Gen</td>
                      <td className="p-3.5 align-top">
                        <strong>Cefradine, Cefalexin, Cefazolin</strong>
                      </td>
                      <td className="p-3.5 align-top">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>Excellent Gram-positive cocci (MSSA, streptococci). Minimal Gram-negative bacilli cover.</li>
                          <li>Poor CSF penetration.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">2nd Gen</td>
                      <td className="p-3.5 align-top">
                        <strong>Cefuroxime, Cefaclor</strong>
                      </td>
                      <td className="p-3.5 align-top">
                        <ul className="list-disc pl-4 space-y-1">
                          <li>Maintained Gram-positive cover; expanded Gram-negative: <em>H. influenzae, Proteus, E. coli, Klebsiella</em>.</li>
                          <li>Used widely in surgical prophylaxis.</li>
                        </ul>
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">3rd Gen</td>
                      <td className="p-3.5 align-top">
                        <strong>Ceftriaxone, Cefotaxime, Ceftazidime</strong>
                      </td>
                      <td className="p-3.5 align-top">
                        Potent broad Gram-negative coverage; stable against many <MathTex tex="\beta" />-lactamases. Ceftazidime covers <strong>Pseudomonas</strong>. Cross inflamed blood–brain barrier (meningitis). Ceftriaxone <MathTex tex="t_{1/2}" />: 5.5–11 h (once daily).
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">4th Gen</td>
                      <td className="p-3.5 align-top">
                        <strong>Cefepime, Cefpirome</strong>
                      </td>
                      <td className="p-3.5 align-top">
                        Extended zwitterionic spectrum active against <em>Enterobacter</em> and <em>Pseudomonas</em>; resistant to AmpC.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-3.5 font-semibold align-top">5th Gen</td>
                      <td className="p-3.5 align-top">
                        <strong>Ceftaroline, Ceftobiprole</strong>
                      </td>
                      <td className="p-3.5 align-top">
                        High affinity for PBP2a; active against <strong>MRSA, VISA, and VRSA</strong>.
                      </td>
                    </tr>
                  </tbody>
                </table>
              </div>

              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Side Effects:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Penicillin Cross-Reactivity:</em> ~5% to 10% cross-reactivity in patients with true IgE-mediated penicillin allergy (highest with 1st-generation agents sharing identical side-chains).
                    </li>
                    <li>
                      <em>Gastrointestinal:</em> High risk of <em>C. difficile</em> colitis (odds ratio: 1.97 to 4.47).
                    </li>
                    <li>
                      <em>Hematological:</em> Immune-mediated hemolytic anemia (positive Coombs&apos; test).
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* C. Carbapenems */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                C. Carbapenems (Meropenem, Imipenem-Cilastatin, Ertapenem)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Structure &amp; Characteristics:</strong> Modified <MathTex tex="\beta" />-lactam core fused to an unsaturated five-membered ring with a carbon at C-1. Highly resistant to most plasmid and chromosomal <MathTex tex="\beta" />-lactamases.
                </li>
                <li>
                  <strong>Spectrum:</strong> Ultra-broad spectrum: Gram-positive cocci (not MRSA or <em>E. faecalis</em>), Gram-negative bacilli including <em>Pseudomonas aeruginosa</em> (meropenem, imipenem), anaerobes (<em>B. fragilis</em>), and Extended-Spectrum <MathTex tex="\beta" />-Lactamase (ESBL)-producing pathogens. Ertapenem lacks activity against <em>Pseudomonas</em>, <em>Acinetobacter</em>, or Enterococci.
                </li>
                <li>
                  <strong>Formulation Role of Cilastatin:</strong> Imipenem is hydrolyzed by renal proximal tubular dehydropeptidase-1 into a nephrotoxic metabolite. Cilastatin is a reversible inhibitor of dehydropeptidase-1 that prevents renal breakdown and increases urinary recovery of active imipenem without intrinsic antibacterial activity.
                </li>
                <li>
                  <strong>Side Effects:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Neurotoxicity &amp; Seizures:</em> Lower seizure thresholds via GABA antagonism (highest with imipenem).
                    </li>
                    <li>
                      <em>Penicillin Cross-Reactivity:</em> &lt;1% in verified penicillin allergy.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Critical Drug Interactions:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Sodium Valproate:</em> Carbapenems cause a rapid, profound drop in serum valproate concentrations (by 60–90%), precipitating breakthrough status epilepticus.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* D. Monobactams */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                D. Monobactams (Aztreonam)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Structure &amp; Spectrum:</strong> Monocyclic <MathTex tex="\beta" />-lactam ring lacking a fused second ring. Spectrum is strictly limited to aerobic Gram-negative bacteria (Enterobacteriaceae, <em>Pseudomonas aeruginosa</em>). Zero Gram-positive or anaerobic coverage.
                </li>
                <li>
                  <strong>Special Exam Feature:</strong> Zero immunologic cross-reactivity with penicillins. Safe to administer in patients with severe IgE-mediated penicillin anaphylaxis.
                </li>
              </ul>
            </div>
          </div>

          {/* 2. Glycopeptides */}
          <div className="space-y-3 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Glycopeptides (Vancomycin, Teicoplanin)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Structure:</strong> Naturally occurring glycosylated non-ribosomal heptapeptides.
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Binds with high affinity to the terminal D-alanyl-D-alanine terminus of cell wall peptidoglycan precursors.
                  </li>
                  <li>
                    Sterically blocks transglycosylase and transpeptidase enzymes, preventing elongation and cross-linking of the peptidoglycan polymer.
                  </li>
                  <li>
                    <em>Target Distinction:</em> Acts at a distinct site from <MathTex tex="\beta" />-lactams; there is zero competition for binding sites.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Coverage:</strong> Exclusively active against Gram-positive aerobes and anaerobes: MRSA, Methicillin-Resistant <em>Staph. epidermidis</em> (MRSE), <em>Streptococcus pneumoniae</em>, <em>Enterococcus faecalis</em>, and oral therapy for <em>Clostridioides difficile</em> colitis. All Gram-negative bacteria are intrinsically resistant (molecules are too large to traverse outer membrane porins).
              </li>
              <li>
                <strong>PK/PD Driving Target:</strong> <MathTex tex="\text{AUC}_{24} / \text{MIC} \ge 400\text{ to }600" /> (with trough concentrations of 10 to 20 mg/L for severe MRSA infections).
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Red Man Syndrome:</em> Non-IgE-mediated histamine release triggered by rapid IV infusion rates, causing erythema, flushing of the face and upper torso, hypotension, and reflex tachycardia. Prevented by slow infusion over <MathTex tex="\ge 60" /> minutes.
                  </li>
                  <li>
                    <em>Nephrotoxicity &amp; Ototoxicity:</em> Proximal tubular necrosis and auditory nerve damage, compounded by high trough levels (&gt;20 mg/L) or concurrent nephrotoxins.
                  </li>
                  <li>
                    <em>Teicoplanin Anaphylaxis Risk:</em> A national UK audit revealed teicoplanin was associated with a 17-fold higher incidence of true perioperative anaphylaxis compared to alternative prophylactic agents.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Synergistic Nephrotoxicity:</em> Marked synergism with aminoglycosides, loop diuretics, and amphotericin B.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* Class II */}
        <div className="space-y-6 pt-5 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class II: Inhibitors of Bacterial Protein Synthesis
          </h5>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. 30S Ribosomal Subunit Inhibitors
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-semibold text-[#D59F0F]">
                Mnemonic — 30S Ribosome: &ldquo;T-A-G&rdquo;
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>T</strong> &ndash; <strong>T</strong>etracyclines (Doxycycline)
                </li>
                <li>
                  <strong>A</strong> &ndash; <strong>A</strong>minoglycosides (Gentamicin, Amikacin)
                </li>
                <li>
                  <strong>G</strong> &ndash; <strong>G</strong>entamicin
                </li>
              </ul>
            </div>

            {/* A. Aminoglycosides */}
            <div className="space-y-3">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                A. Aminoglycosides (Gentamicin, Amikacin, Tobramycin, Neomycin, Streptomycin)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Structure &amp; Characteristics:</strong> Amino sugars joined via glycosidic bonds to a central aminocyclitol ring. Highly polar, polycationic molecules with negligible oral absorption (&lt;3%) and poor CSF penetration.
                </li>
                <li>
                  <strong>Mechanism of Action:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      Transported into bacterial cells across the inner cytoplasmic membrane via an oxygen-dependent active transport process (driven by the proton-motive force).
                    </li>
                    <li>Binds irreversibly to the 30S ribosomal subunit.</li>
                    <li>Interferes with the initiation complex, blocks tRNA translocation, and induces codon misreading on mRNA.</li>
                    <li>
                      Mistranslated, aberrant proteins insert into and compromise the cytoplasmic cell membrane, accelerating further drug entry and leading to bacterial lysis.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Antimicrobial Spectrum:</strong> Potent bactericidal activity against aerobic Gram-negative bacilli: <em>E. coli</em>, <em>Klebsiella</em>, <em>Proteus</em>, <em>Enterobacter</em>, and <em>Pseudomonas aeruginosa</em>. Gram-positive coverage includes staphylococcal synergy.
                </li>
                <li>
                  <strong>Intrinsic Resistance:</strong> Strictly inactive against all anaerobic bacteria (lack the oxygen-dependent electron transport chain required for drug uptake).
                </li>
                <li>
                  <strong>PK/PD Profile:</strong> Concentration-dependent killing (<MathTex tex="C_{\max}/\text{MIC} \ge 8\text{–}10" />) with a prolonged post-antibiotic effect (2–6 hours).
                </li>
                <li>
                  <strong>Side Effects:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Nephrotoxicity:</em> Acute tubular necrosis (ATN) developing in 5–10% of patients 5–7 days post-exposure. Driven by drug uptake and accumulation within proximal tubular lysosomes (neomycin &gt; gentamicin &gt; amikacin). Correlated with elevated trough levels.
                    </li>
                    <li>
                      <em>Ototoxicity:</em> Irreversible damage to cochlear outer hair cells (hearing loss) and vestibular sensory cells (ataxia, vertigo). Risk increased by prolonged therapy, dehydration, and genetic mitochondrial mutations.
                    </li>
                    <li>
                      <em>Neuromuscular Blockade:</em> Inhibits pre-junctional voltage-gated calcium entry to block acetylcholine release and stabilizes the post-junctional motor end-plate. Potentiates non-depolarizing neuromuscular blocking drugs; contraindicated in myasthenia gravis. Reversible with intravenous calcium.
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Important Drug Interactions:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>In Vitro Inactivation with Penicillins:</em> Chemical incompatibility when co-infused.
                    </li>
                    <li>
                      <em>Loop Diuretics (Furosemide):</em> Synergistic ototoxicity and nephrotoxicity.
                    </li>
                    <li>
                      <em>Neuromuscular Blockers:</em> Prolongs paralysis from rocuronium, vecuronium, and atracurium.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* B. Tetracyclines */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                B. Tetracyclines (Doxycycline, Tetracycline) &amp; Glycylcyclines (Tigecycline)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Mechanism of Action:</strong> Enters bacteria via passive diffusion and active transport; reversibly binds to the 30S ribosomal subunit, blocking access of aminoacyl-tRNA to the ribosomal A-site, preventing peptide chain elongation (bacteriostatic).
                </li>
                <li>
                  <strong>Spectrum:</strong> Broad-spectrum coverage against Gram-positive and Gram-negative bacteria, and atypical pathogens: <em>Chlamydia trachomatis</em>, <em>Mycoplasma pneumoniae</em>, <em>Rickettsiae</em>, <em>Borrelia burgdorferi</em> (Lyme disease), and <em>Brucella</em>. Tigecycline overcomes common tetracycline efflux pumps, covering MRSA and Vancomycin-Resistant Enterococci (VRE).
                </li>
                <li>
                  <strong>Side Effects:</strong> Tooth discoloration and enamel hypoplasia in children under 8 years; hepatotoxicity; photosensitivity; esophageal ulceration.
                </li>
                <li>
                  <strong>Important Drug Interactions:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Polyvalent Cations (Chelation):</em> Form insoluble, non-absorbable chelates with <MathTex tex="\text{Ca}^{2+}, \text{Mg}^{2+}, \text{Al}^{3+}, \text{Fe}^{2+}" /> in dairy products, antacids, and mineral supplements, abolishing oral bioavailability.
                    </li>
                    <li>
                      <em>Penicillins:</em> Antagonistic combination.
                    </li>
                  </ul>
                </li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. 50S Ribosomal Subunit Inhibitors
            </h6>

            <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-4 space-y-2">
              <p className="font-semibold text-[#D59F0F]">
                Mnemonic — 50S Ribosome: &ldquo;C-L-E-A-N&rdquo;
              </p>
              <ul className="list-disc pl-5 space-y-1">
                <li>
                  <strong>C</strong> &ndash; <strong>C</strong>hloramphenicol
                </li>
                <li>
                  <strong>L</strong> &ndash; <strong>L</strong>incosamides (Clindamycin)
                </li>
                <li>
                  <strong>E</strong> &ndash; <strong>E</strong>rythromycin (Macrolides)
                </li>
                <li>
                  <strong>A</strong> &ndash; <strong>A</strong>zithromycin
                </li>
                <li>
                  <strong>N</strong> &ndash; <strong>N</strong>ew Oxazolidinones (Linezolid)
                </li>
              </ul>
            </div>

            {/* A. Macrolides */}
            <div className="space-y-3">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                A. Macrolides (Erythromycin, Clarithromycin, Azithromycin)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Structure:</strong> Macrocyclic lactone ring linked to deoxy amino sugars.
                </li>
                <li>
                  <strong>Mechanism of Action:</strong> Binds reversibly to the 50S ribosomal subunit (specifically 23S rRNA) and inhibits peptide translocase, blocking the translocation of nascent peptidyl-tRNA from the A-site to the P-site.
                </li>
                <li>
                  <strong>Spectrum:</strong> Gram-positive cocci (streptococci), Gram-negative anaerobes, and atypical intracellular pathogens (<em>Legionella pneumophila</em>, <em>Mycoplasma pneumoniae</em>, <em>Chlamydia</em>, <em>Bordetella pertussis</em>). Azithromycin provides enhanced Gram-negative coverage against <em>H. influenzae</em> and <em>Moraxella</em>.
                </li>
                <li>
                  <strong>Side Effects:</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      <em>Cardiac Electrophysiology:</em> Dose-dependent prolongation of the QT interval; risk of Torsades de Pointes and ventricular fibrillation.
                    </li>
                    <li>
                      <em>Gastrointestinal Motility:</em> Erythromycin acts as a motilin receptor agonist, stimulating coordinated gastric and duodenal peristalsis (utilized clinically as an intensive care prokinetic, but causing nausea and cramping).
                    </li>
                    <li>
                      <em>Hepatotoxicity:</em> Cholestatic jaundice (erythromycin estolate).
                    </li>
                  </ul>
                </li>
                <li>
                  <strong>Critical Drug Interactions (Mechanism-Based CYP3A4 Inhibition):</strong>
                  <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                    <li>
                      Clarithromycin and erythromycin irreversibly inactivate hepatic and intestinal CYP3A4 via metabolic intermediate complex formation with the heme iron.
                    </li>
                    <li>
                      Co-administration causes marked accumulation of CYP3A4 substrates: <strong>Midazolam</strong> (AUC increased 7-fold), <strong>Simvastatin</strong> (severe rhabdomyolysis), <strong>Warfarin</strong> (elevated INR), and <strong>Cyclosporine / Tacrolimus</strong> (acute nephrotoxicity).
                    </li>
                  </ul>
                </li>
              </ul>
            </div>

            {/* B. Lincosamides */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                B. Lincosamides (Clindamycin)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Mechanism of Action:</strong> Binds to the 50S ribosomal subunit, overlapping the macrolide and chloramphenicol binding sites to disrupt protein translation.
                </li>
                <li>
                  <strong>Spectrum:</strong> Gram-positive cocci (streptococci, staphylococci, MSSA, some MRSA) and anaerobes (<em>Bacteroides fragilis</em>). Zero activity against aerobic Gram-negative bacilli.
                </li>
                <li>
                  <strong>Antitoxin Effect in Shock:</strong> Directly suppresses bacterial synthesis of toxic shock syndrome toxin-1 (TSST-1) and alpha-toxin in severe necrotizing fasciitis caused by <em>Strep. pyogenes</em> and <em>Staph. aureus</em>.
                </li>
                <li>
                  <strong>Side Effects:</strong> Highest relative risk of precipitating severe <em>Clostridioides difficile</em> pseudomembranous colitis among all antibiotics (odds ratio: 2.86 to 20.43).
                </li>
              </ul>
            </div>

            {/* C. Oxazolidinones */}
            <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
              <p className="font-serif text-lg font-semibold text-[#D59F0F]">
                C. Oxazolidinones (Linezolid)
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  <strong>Mechanism of Action:</strong> Binds selectively to the 23S ribosomal RNA of the 50S subunit, preventing the formation of the functional 70S ribosomal initiation complex.
                </li>
                <li>
                  <strong>Spectrum:</strong> Reserved for multidrug-resistant Gram-positive pathogens: MRSA, VISA, VRSA, and Vancomycin-Resistant Enterococci (<em>Enterococcus faecium</em>, <em>E. faecalis</em>).
                </li>
                <li>
                  <strong>Side Effects:</strong> Reversible myelosuppression (thrombocytopenia, anemia) after &gt;14 days of therapy; peripheral and optic neuropathy; lactic acidosis.
                </li>
                <li>
                  <strong>Important Drug Interactions:</strong> Acts as a weak, reversible non-selective Monoamine Oxidase Inhibitor (MAOI); risk of Serotonin Syndrome if combined with SSRIs, SNRIs, or meperidine.
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Class III */}
        <div className="space-y-6 pt-5 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class III: Disruptors of the Bacterial Cell Membrane
          </h5>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Polymyxins (Colistin / Polymyxin E &amp; Polymyxin B)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong> Cationic cyclic decapeptides with fatty acid side-chains that act as surface-active detergents. They bind electrostatically to the negatively charged lipid A of lipopolysaccharide (LPS) in the outer membrane of Gram-negative bacteria, displacing divalent calcium and magnesium ions and disrupting membrane integrity, leading to osmotic lysis.
              </li>
              <li>
                <strong>Spectrum:</strong> Salvage therapy for multidrug-resistant Gram-negative bacilli: carbapenem-resistant <em>Pseudomonas aeruginosa</em>, <em>Acinetobacter baumannii</em>, and <em>Klebsiella pneumoniae</em>.
              </li>
              <li>
                <strong>Side Effects:</strong> Severe nephrotoxicity (acute tubular necrosis) and neurotoxicity (paresthesias, neuromuscular blockade; contraindicated in myasthenia gravis).
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Lipopeptides (Daptomycin)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong> Calcium-dependent insertion of its lipophilic tail into the Gram-positive cytoplasmic membrane. Oligomerization causes transmembrane potassium ion efflux, rapid membrane depolarization, arrest of macromolecular synthesis, and cell death without cell lysis.
              </li>
              <li>
                <strong>Spectrum:</strong> Severe Gram-positive infections: MRSA bacteremia, right-sided infective endocarditis, and VRE.
              </li>
              <li>
                <strong>Side Effects:</strong> Dose-dependent rhabdomyolysis and myopathy (monitor weekly serum creatine kinase); eosinophilic pneumonia.
              </li>
            </ul>

            <div className="rounded-xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 p-4 space-y-1.5">
              <p className="font-semibold text-red-600 dark:text-red-400">
                Exam Pitfall (Pulmonary Inactivation):
              </p>
              <p>
                Daptomycin is bound and irreversibly inactivated by pulmonary surfactant. It is{' '}
                <strong>strictly contraindicated</strong> in the treatment of community- or hospital-acquired pneumonia.
              </p>
            </div>
          </div>
        </div>

        {/* Class IV */}
        <div className="space-y-6 pt-5 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class IV: Inhibitors of Nucleic Acid Synthesis &amp; Folate Metabolism
          </h5>

          <div className="space-y-3">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Fluoroquinolones (Ciprofloxacin, Levofloxacin, Moxifloxacin)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Structure:</strong> Fluorinated bicyclic quinolone rings.
              </li>
              <li>
                <strong>Mechanism of Action:</strong> Rapidly bactericidal; inhibits bacterial DNA gyrase (topoisomerase II) in Gram-negative bacteria (blocking DNA supercoiling) and topoisomerase IV in Gram-positive bacteria (blocking decatenation and daughter chromosome separation).
              </li>
              <li>
                <strong>Spectrum:</strong> Broad-spectrum aerobic Gram-negative bacilli (<em>E. coli</em>, <em>Proteus</em>, <em>Klebsiella</em>, <em>Pseudomonas</em> via ciprofloxacin) and atypicals. Active against potential bioterrorism agents (<em>Bacillus anthracis</em>, <em>Yersinia pestis</em>, <em>Francisella tularensis</em>).
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Musculoskeletal:</em> Tendinopathy and bilateral Achilles tendon rupture (risk amplified by concurrent corticosteroids).
                  </li>
                  <li>
                    <em>Neuropsychiatric &amp; CNS:</em> Lower seizure thresholds via GABA antagonism; confusion, hallucinations.
                  </li>
                  <li>
                    <em>Electrophysiology:</em> <MathTex tex="\text{QT}_c" /> prolongation (moxifloxacin).
                  </li>
                  <li>
                    <em>C. difficile Colitis:</em> High association with hypervirulent ribotype 027 strains (odds ratio: 1.66 to 5.65).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Theophylline:</em> Ciprofloxacin strongly inhibits hepatic CYP1A2, markedly prolonging theophylline half-life and precipitating toxic seizures.
                  </li>
                  <li>
                    <em>Cations:</em> Chelation with iron, calcium, and antacids abolishes absorption.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Nitroimidazoles (Metronidazole)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism of Action:</strong> Prodrug that passively diffuses into cells; reduced by the pyruvate:ferredoxin oxidoreductase (PFOR) system present only in obligate anaerobes and protozoa. The reduced nitro radical acts as an electron sink, generating unstable nitroso free radicals that cause oxidative DNA strand breakage and rapid cell death.
              </li>
              <li>
                <strong>Spectrum:</strong> Obligate anaerobes (<em>Bacteroides fragilis</em>, <em>Clostridium</em> spp., <em>Peptostreptococcus</em>) and protozoa (<em>Entamoeba histolytica</em>, <em>Giardia lamblia</em>, <em>Trichomonas vaginalis</em>). Zero activity against aerobic bacteria.
              </li>
              <li>
                <strong>Side Effects &amp; Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Disulfiram-Like Reaction:</em> Inhibits hepatic aldehyde dehydrogenase; concurrent ethanol ingestion causes severe flushing, tachycardia, vomiting, and diaphoresis.
                  </li>
                  <li>
                    <em>Warfarin Potentiation:</em> Inhibits CYP2C9, significantly elevating the INR.
                  </li>
                  <li>
                    <em>Neurological:</em> Peripheral neuropathy and encephalopathy on prolonged therapy.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-3 pt-3 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              3. Folate Synthesis Inhibitors (Co-Trimoxazole)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Mechanism &amp; Sequential Blockade:</strong> Fixed combination of Sulfamethoxazole + Trimethoprim (5:1 ratio).
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Sulfamethoxazole:</em> Competitively inhibits dihydropteroate synthase, blocking incorporation of PABA into dihydropteroic acid.
                  </li>
                  <li>
                    <em>Trimethoprim:</em> Competitively inhibits dihydrofolate reductase (DHFR), preventing conversion of dihydrofolate to active tetrahydrofolic acid.
                  </li>
                  <li>
                    <em>Synergy:</em> Sequential enzymatic blockade converts two individually bacteriostatic agents into a bactericidal combination.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Spectrum:</strong> <em>Pneumocystis jirovecii</em> pneumonia (PJP prophylaxis and treatment), <em>Stenotrophomonas maltophilia</em>, <em>Nocardia</em>, and Gram-negative urinary pathogens.
              </li>
              <li>
                <strong>Side Effects:</strong> Hyperkalemia (trimethoprim structurally resembles amiloride and blocks epithelial sodium channels in the distal nephron); transient rise in serum creatinine due to competitive inhibition of tubular secretion without true GFR decline; marrow suppression; Stevens–Johnson syndrome.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5: MASTER COMPARISON MATRIX OF ANTIBIOTIC CLASSES */}
      <section id="amc-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Master Comparison Matrix of Antibiotic Classes
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pharmacological Dimension</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]"><MathTex tex="\beta" />-Lactams (e.g., Piperacillin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Glycopeptides (e.g., Vancomycin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Aminoglycosides (e.g., Gentamicin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Macrolides (e.g., Clarithromycin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Fluoroquinolones (e.g., Ciprofloxacin)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Molecular Target</td>
                <td className="p-3.5 align-top">Penicillin-Binding Proteins (transpeptidases)</td>
                <td className="p-3.5 align-top">Terminal D-Ala-D-Ala of peptidoglycan monomer</td>
                <td className="p-3.5 align-top">30S ribosomal subunit (irreversible)</td>
                <td className="p-3.5 align-top">50S ribosomal subunit (23S rRNA peptide translocase)</td>
                <td className="p-3.5 align-top">DNA gyrase (Topo II) &amp; Topoisomerase IV</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary Mode of Action</td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (autolytic cytolysis)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (inhibits elongation &amp; cross-links)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (membrane disruption via mistranslation)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Bacteriostatic</strong> (inhibits protein elongation)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (arrests DNA supercoiling / decatenation)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Dominant PK/PD Index</td>
                <td className="p-3.5 align-top">
                  <strong>Time-dependent: %<MathTex tex="T > \text{MIC}" /> (<MathTex tex="\ge 50\%" />)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Exposure-dependent: <MathTex tex="\text{AUC}_{24} / \text{MIC}" /> (400–600)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Concentration-dependent: <MathTex tex="C_{\max} / \text{MIC}" /> (<MathTex tex="\ge 8\text{–}10" />)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Exposure-dependent: <MathTex tex="\text{AUC}_{24} / \text{MIC}" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Exposure-dependent: <MathTex tex="\text{AUC}_{24} / \text{MIC}" /></strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Post-Antibiotic Effect (PAE)</td>
                <td className="p-3.5 align-top">Negligible (&lt;1 h for Gram-negatives)</td>
                <td className="p-3.5 align-top">Moderate (1 to 3 hours)</td>
                <td className="p-3.5 align-top">
                  <strong>Prolonged PAE (2 to 6 hours)</strong>
                </td>
                <td className="p-3.5 align-top">Moderate (1 to 3 hours)</td>
                <td className="p-3.5 align-top">
                  <strong>Prolonged PAE (2 to 4 hours)</strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Key Spectrum Strengths</td>
                <td className="p-3.5 align-top">Wide: Gram-positive, Gram-negative, anaerobes (class-specific)</td>
                <td className="p-3.5 align-top">
                  <strong>Gram-positive ONLY</strong> (MRSA, MRSE, VRE-VanB, <em>C. difficile</em>)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Aerobic Gram-negative bacilli</strong>, <em>Pseudomonas</em>, Staph synergy
                </td>
                <td className="p-3.5 align-top">
                  Gram-positive, atypicals (<em>Legionella, Mycoplasma</em>)
                </td>
                <td className="p-3.5 align-top">Broad Gram-negative, atypicals, anthrax, plague</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Notable Spectrum Gaps</td>
                <td className="p-3.5 align-top">
                  MRSA (except 5th-gen), atypicals (<em>Mycoplasma, Legionella</em>)
                </td>
                <td className="p-3.5 align-top">
                  <strong>All Gram-negatives</strong> (outer membrane permeability barrier)
                </td>
                <td className="p-3.5 align-top">
                  <strong>All anaerobes</strong> (lack <MathTex tex="\text{O}_2" />-dependent transport)
                </td>
                <td className="p-3.5 align-top">Enterobacteriaceae (poor Gram-negative penetration)</td>
                <td className="p-3.5 align-top">MRSA, anaerobes (most), enterococci</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary Route of Elimination</td>
                <td className="p-3.5 align-top">Renal: active tubular secretion (OAT1/3) &amp; GFR</td>
                <td className="p-3.5 align-top">Renal: glomerular filtration unchanged (90%)</td>
                <td className="p-3.5 align-top">Renal: glomerular filtration unchanged (100%)</td>
                <td className="p-3.5 align-top">
                  <strong>Biliary / Hepatic</strong> (CYP3A4 metabolism; azithromycin 12% renal)
                </td>
                <td className="p-3.5 align-top">Renal filtration &amp; tubular secretion (minimal hepatic)</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Major Class Toxicities</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Anaphylaxis (0.01%)</li>
                    <li>GABA neurotoxicity (seizures)</li>
                    <li><em>C. difficile</em> colitis</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Red Man Syndrome (histamine)</li>
                    <li>Nephrotoxicity &amp; Ototoxicity</li>
                    <li>Thrombocytopenia</li>
                    <li>Teicoplanin anaphylaxis audit</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Nephrotoxicity</strong> (lysosomal ATN)</li>
                    <li><strong>Ototoxicity</strong> (irreversible)</li>
                    <li><strong>Neuromuscular block</strong> (blocks ACh)</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong><MathTex tex="\text{QT}_c" /> prolongation</strong> (Torsades)</li>
                    <li>GI hypermotility (motilin agonist)</li>
                    <li>Cholestatic jaundice</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Tendon rupture</strong> (Achilles)</li>
                    <li>GABA seizures</li>
                    <li><em>C. difficile</em> (high)</li>
                    <li><MathTex tex="\text{QT}_c" /> prolongation</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Critical Drug Interactions</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Probenecid</strong> (OAT blocker ↑ levels)</li>
                    <li><strong>Inactivated by AMG</strong> in vitro</li>
                    <li>Antagonized by tetracyclines</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Cumulative nephrotoxicity with aminoglycosides</li>
                    <li><em>Note:</em> Daptomycin inactivated by pulmonary surfactant</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Curariform synergy</strong> with NMBDs</li>
                    <li>Reversible with IV calcium</li>
                    <li>Chemical inactivation by penicillins</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Potent CYP3A4 inhibition</strong> (↑ Midazolam, Statins, Warfarin)</li>
                    <li>Synergistic <MathTex tex="\text{QT}_c" /> arrhythmias</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Theophylline</strong> (CYP1A2 block ↑ levels)</li>
                    <li><strong>Chelation with polyvalent ions</strong> (Ca, Mg, Al, Fe)</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6: ANTIFUNGALS */}
      <section id="amc-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Systematic Classification of Antifungals
        </h4>
        <p>
          Fungi are eukaryotic organisms whose cell walls contain chitin and glucans, and whose cell membranes contain{' '}
          <strong>ergosterol</strong> rather than mammalian cholesterol.
        </p>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                           CLASSIFICATION OF ANTIFUNGAL AGENTS
                                            │
         ┌──────────────────────┬───────────┴───────────┬──────────────────────┐
         ▼                      ▼                       ▼                      ▼
 DISRUPT MEMBRANE       INHIBIT ERGOSTEROL       INHIBIT GLUCAN        INHIBIT NUCLEIC ACID /
INTEGRITY (POLYENES)    BIOSYNTHESIS (AZOLES)  SYNTHESIS (CELL WALL)  MITOSIS (ANTIMETABOLITES)
• Amphotericin B       • Triazoles:             • Echinocandins:      • Pyrimidine Analogue:
• Nystatin               - Fluconazole            - Caspofungin         - Flucytosine (5-FC)
                         - Itraconazole           - Micafungin        • Mitotic Spindle Disrupter:
                         - Voriconazole           - Anidulafungin       - Griseofulvin
                         - Posaconazole
                       • Imidazoles:
                         - Ketoconazole
                         - Miconazole`}</pre>
        </div>

        {/* Antifungal Class I */}
        <div className="space-y-4 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class I: Polyenes (Amphotericin B &amp; Nystatin)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Amphotericin B is a macrocyclic polyene macrolide that{' '}
                  <strong>binds selectively to ergosterol</strong> in the fungal cell membrane.
                </li>
                <li>
                  Molecules aggregate to form <strong>transmembrane aqueous pores/channels</strong>, increasing permeability and causing{' '}
                  <strong>
                    leakage of univalent intracellular cations (<MathTex tex="\text{K}^+" />, <MathTex tex="\text{Mg}^{2+}" />)
                  </strong>
                  , depolarization, and fungal death.
                </li>
                <li>
                  Also binds to <strong>cholesterol in mammalian membranes</strong>, which accounts for its human toxicity.
                </li>
              </ul>
            </li>
            <li>
              <strong>Antifungal Coverage:</strong> Broad-spectrum fungicidal activity against{' '}
              <strong>
                <em>Candida albicans, Cryptococcus neoformans, Aspergillus</em> spp., <em>Histoplasma, Coccidioides</em>, and Mucorales
              </strong>
              . <em>Notable Gaps:</em> Resistant species include <em>Aspergillus terreus, Scedosporium</em> spp., and <em>Candida lusitaniae</em>.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Infusion Toxicity (&ldquo;Shake and Bake&rdquo;):</em> Cytokine-mediated rigors, fever, and bronchospasm during infusion.
                </li>
                <li>
                  <em>Nephrotoxicity:</em> Occurs in{' '}
                  <strong>up to 80% of patients receiving conventional formulations</strong> via afferent arteriolar vasoconstriction and direct distal tubular damage, producing{' '}
                  <strong>renal tubular acidosis, severe hypokalemia, and hypomagnesemia</strong>.
                </li>
                <li>
                  <em>Liposomal Formulations (e.g., AmBisome):</em> Encapsulating the drug in liposomes delivers it more selectively to fungal membranes,{' '}
                  <strong>substantially reducing nephrotoxicity while permitting higher doses</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Nephrotoxic Synergy:</em> Concomitant use with{' '}
                  <strong>aminoglycosides or vancomycin</strong> compounds acute kidney injury.
                </li>
                <li>
                  <em>Electrolyte-Induced Toxicity:</em> Amphotericin-induced hypokalemia{' '}
                  <strong>potentiates digoxin toxicity</strong> and{' '}
                  <strong>enhances neuromuscular blockade from non-depolarizing relaxants</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Antifungal Class II */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class II: Azoles (Triazoles &amp; Imidazoles)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Competitive inhibitors of fungal{' '}
                  <strong>
                    lanosterol 14<MathTex tex="\alpha" />-demethylase (a cytochrome P450 enzyme encoded by CYP51)
                  </strong>
                  .
                </li>
                <li>
                  Inhibition depletes <strong>ergosterol</strong> and causes toxic 14<MathTex tex="\alpha" />-methylsterols to accumulate, disrupting fungal membrane structure, increasing permeability, and arresting growth.
                </li>
              </ul>
            </li>
            <li>
              <strong>Antifungal Coverage:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Fluconazole:</em> Excellent against{' '}
                  <strong>
                    <em>Candida albicans, C. parapsilosis</em>, and <em>Cryptococcus neoformans</em>
                  </strong>
                  . <strong>Zero activity against <em>Aspergillus</em></strong>. <em>Candida krusei</em> is intrinsically resistant; <em>C. glabrata</em> displays dose-dependent resistance.
                </li>
                <li>
                  <em>Voriconazole:</em> Expanded spectrum; the{' '}
                  <strong>first-line therapy for invasive pulmonary Aspergillosis</strong> (<em>A. fumigatus</em>), active against fluconazole-resistant <em>C. krusei</em> and <em>Scedosporium</em>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Hepatotoxicity:</em> Transaminitis in up to 15%; rare drug-induced hepatitis.
                </li>
                <li>
                  <em>Cardiac Electrophysiology:</em> <strong><MathTex tex="\text{QT}_c" /> prolongation</strong> and risk of ventricular dysrhythmias.
                </li>
                <li>
                  <em>Voriconazole-Specific:</em>{' '}
                  <strong>Transient visual disturbances (photophobia, altered color perception)</strong> in ~30% and{' '}
                  <strong>visual/auditory hallucinations or encephalopathy</strong> at high trough concentrations. Displays{' '}
                  <strong>non-linear, saturable elimination via CYP2C19</strong>, requiring therapeutic drug monitoring (target trough: 2–6 mg/L).
                </li>
              </ul>
            </li>
            <li>
              <strong>Important Drug Interactions (CYP450 Enzyme Inhibition):</strong> Azoles are{' '}
              <strong>potent inhibitors of hepatic CYP3A4, CYP2C9, and CYP2C19</strong>:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Warfarin:</strong> Reduces S-warfarin clearance via CYP2C9 inhibition,{' '}
                  <strong>prolonging the INR and increasing bleeding risk</strong>.
                </li>
                <li>
                  <strong>Calcineurin Inhibitors (Tacrolimus, Cyclosporine):</strong> Markedly increases systemic levels via CYP3A4 inhibition, precipitating acute nephrotoxicity.
                </li>
                <li>
                  <strong>Sedatives (Midazolam):</strong> Decreases clearance of benzodiazepines, causing prolonged sedation and respiratory depression.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        {/* Antifungal Class III */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class III: Echinocandins (Caspofungin, Micafungin, Anidulafungin)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Non-competitive inhibitors of <strong><MathTex tex="\beta" />-(1,3)-D-glucan synthase</strong>.
                </li>
                <li>
                  This enzyme synthesizes <strong><MathTex tex="\beta" />-(1,3)-D-glucan</strong>, a vital polysaccharide structural component of the fungal cell wall.
                </li>
                <li>
                  Loss of glucan weakens the wall, causing swelling, lysis of growing hyphal apical tips and branch points, and cell death.
                </li>
                <li>
                  <em>Selective Toxicity:</em>{' '}
                  <strong><MathTex tex="\beta" />-(1,3)-D-glucan is absent in mammalian cells</strong>, giving this class a high safety profile.
                </li>
              </ul>
            </li>
            <li>
              <strong>Antifungal Coverage:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Fungicidal against <em>Candida</em> species:</strong> Covers <em>C. albicans, C. glabrata, C. krusei, C. tropicalis</em>, and biofilm-forming isolates.{' '}
                  <strong>First-line empirical therapy in septic shock with suspected candidemia</strong>.
                </li>
                <li>
                  <strong>Fungistatic against <em>Aspergillus</em> species</strong>.
                </li>
                <li>
                  <em>Spectrum Gaps:</em>{' '}
                  <strong>Zero activity against <em>Cryptococcus neoformans</em>, Mucorales, or <em>Fusarium</em></strong> (cell walls in these fungi contain predominantly <MathTex tex="\alpha" />-glucans or chitin).
                </li>
              </ul>
            </li>
            <li>
              <strong>Side Effects:</strong> Well tolerated; mild histamine-mediated flushing, rash, and facial edema during IV infusion. Asymptomatic transaminitis.
            </li>
            <li>
              <strong>Important Drug Interactions:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Echinocandins are <strong>neither major substrates nor inhibitors of CYP450 enzymes</strong>.
                </li>
                <li>
                  <em>Cyclosporine:</em> Co-administration increases caspofungin AUC; liver enzymes should be monitored.
                </li>
                <li>
                  <em>Enzyme Inducers (Rifampicin, Phenytoin):</em> Accelerate clearance, requiring a daily maintenance dose increase to 70 mg.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Antifungal Class IV */}
        <div className="space-y-4 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class IV: Pyrimidine Antimetabolites (Flucytosine / 5-FC)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Mechanism of Action:</strong> Transported into fungal cells via a specific cytosine permease, then deaminated to{' '}
              <strong>5-fluorouracil (5-FU)</strong> by <strong>fungal cytosine deaminase</strong> (an enzyme absent in human cells). 5-FU is phosphorylated to 5-FdUMP, which{' '}
              <strong>inhibits thymidylate synthase</strong>, halting fungal DNA and protein synthesis.
            </li>
            <li>
              <strong>Coverage &amp; Synergy:</strong> Used strictly in combination therapy (monotherapy rapidly selects for resistant mutants). Acts synergistically with{' '}
              <strong>Amphotericin B as the gold-standard regimen for Cryptococcal meningitis</strong> (amphotericin permeabilizes the membrane, enhancing flucytosine entry).
            </li>
            <li>
              <strong>Side Effects:</strong> Dose-dependent{' '}
              <strong>bone marrow suppression (leukopenia, thrombocytopenia)</strong> resulting from partial conversion to 5-FU by mammalian intestinal flora.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7: MASTER COMPARISON MATRIX */}
      <section id="amc-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Master Comparison Matrix
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Pharmacological Dimension</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Penicillins (e.g., Benzylpenicillin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Aminoglycosides (e.g., Gentamicin)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Amphotericin B (Polyene Macrolide)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Azoles (e.g., Voriconazole)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Echinocandins (e.g., Caspofungin)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary Target</td>
                <td className="p-3.5 align-top">Penicillin-Binding Proteins (PBPs / Transpeptidases)</td>
                <td className="p-3.5 align-top">30S ribosomal subunit</td>
                <td className="p-3.5 align-top">Ergosterol in fungal cell membrane</td>
                <td className="p-3.5 align-top">Lanosterol 14<MathTex tex="\alpha" />-demethylase (CYP51)</td>
                <td className="p-3.5 align-top"><MathTex tex="\beta" />-(1,3)-D-glucan synthase enzyme</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Functional Mechanism</td>
                <td className="p-3.5 align-top">Blocks peptidoglycan cross-linking; activates autolysins → lysis</td>
                <td className="p-3.5 align-top">Inhibits codon-anticodon reading; causes mistranslation of proteins</td>
                <td className="p-3.5 align-top">Creates aqueous transmembrane pores; cation leak (<MathTex tex="\text{K}^+" />, <MathTex tex="\text{Mg}^{2+}" />)</td>
                <td className="p-3.5 align-top">Depletes ergosterol; accumulates toxic 14<MathTex tex="\alpha" />-methylsterols</td>
                <td className="p-3.5 align-top">Disrupts fungal cell wall glucan polymer; osmotic lysis</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Bactericidal / Fungicidal</td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (slow, active division)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Bactericidal</strong> (rapid, concentration-dependent)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Fungicidal</strong> (concentration-dependent yeasts)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Fungistatic</strong> (fungicidal for some <em>Aspergillus</em>)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Fungicidal</strong> (<em>Candida</em>) / <strong>Fungistatic</strong> (<em>Aspergillus</em>)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Primary PK/PD Driver</td>
                <td className="p-3.5 align-top">
                  <strong>Time-dependent: %<MathTex tex="T > \text{MIC}" /></strong> (<MathTex tex="\ge 50\%" />)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Concentration-dep.: <MathTex tex="C_{\max} / \text{MIC}" /></strong> (<MathTex tex="\ge 8\text{–}10" />)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Concentration-dep.: <MathTex tex="C_{\max} / \text{MIC}" /></strong> &amp; <MathTex tex="\text{AUC} / \text{MIC}" />
                </td>
                <td className="p-3.5 align-top">
                  <strong>Exposure-dependent: <MathTex tex="\text{AUC}_{24} / \text{MIC}" /></strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Concentration-dep. / <MathTex tex="\text{AUC} / \text{MIC}" /></strong>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Post-Antimicrobial Effect (PAE)</td>
                <td className="p-3.5 align-top">
                  <strong>Minimal / Absent</strong> (&lt;1 hour for Gram-negatives)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Prolonged PAE</strong> (2 to 6 hours)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Prolonged PAE</strong> (0.5 to 10 hours)
                </td>
                <td className="p-3.5 align-top">Minimal PAE</td>
                <td className="p-3.5 align-top">
                  <strong>Prolonged PAE</strong> (<em>Candida</em> &gt;12 hours)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Clearance &amp; Elimination</td>
                <td className="p-3.5 align-top">
                  <strong>Renal (60–90% tubular secretion; OAT1/3)</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>Renal (100% GFR unchanged; <MathTex tex="t_{1/2}" />: 2–3 h)</strong>
                </td>
                <td className="p-3.5 align-top">Hepatic/tissue uptake; biliary/renal slow clearance</td>
                <td className="p-3.5 align-top">
                  <strong>Hepatic metabolism</strong> (CYP2C19, 2C9, 3A4; non-linear)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Spontaneous chemical peptide degradation</strong> in plasma
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Major Toxicities</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>IgE anaphylaxis</li>
                    <li>Neurotoxicity (GABA)</li>
                    <li><em>C. difficile</em> colitis</li>
                    <li>Electrolyte shifts</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Ototoxicity</strong> (vestibular/auditory)</li>
                    <li><strong>Nephrotoxicity</strong> (ATN)</li>
                    <li>Neuromuscular blockade</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Nephrotoxicity</strong> (tubular / RTA)</li>
                    <li>Infusion &ldquo;shake-and-bake&rdquo; fever/chills</li>
                    <li>Hypokalemia &amp; Hypomagnesemia</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Hepatotoxicity</strong></li>
                    <li><strong><MathTex tex="\text{QT}_c" /> prolongation</strong></li>
                    <li>Visual disturbances (Voriconazole)</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Histamine release</li>
                    <li>Transient transaminitis</li>
                    <li>Free of major toxic organ failure</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">High-Yield Drug Interactions</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Probenecid</strong> (OAT blocker ↑ levels)</li>
                    <li><strong>Synergy with AMG</strong></li>
                    <li><strong>Antagonism with tetracyclines</strong></li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Curariform synergy</strong> with NMBDs</li>
                    <li>Synergistic toxicity with vancomycin</li>
                    <li>Inactivated if mixed with penicillins</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Potentiates digoxin</strong> &amp; NMBDs via ↓ <MathTex tex="\text{K}^+" /></li>
                    <li>Cumulative toxicity with aminoglycosides</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li><strong>Potent CYP3A4 / CYP2C9 inhibition</strong> (↑ Warfarin, Tacrolimus, Midazolam)</li>
                    <li>Ineffective with antacids (oral azoles)</li>
                  </ul>
                </td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1">
                    <li>Minimal CYP interactions</li>
                    <li>Cyclosporine ↑ levels</li>
                    <li>Enzyme inducers (Rifampicin) ↓ levels</li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8: PITFALLS */}
      <section id="amc-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Conflating Bacteriostatic vs. Bactericidal Dosing Logic
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Suggesting that increasing the dose of a time-dependent bactericidal drug (such as ampicillin or ceftazidime) will proportionally increase the rate of bacterial clearance.
            </li>
            <li>
              <strong>The Fact:</strong> For time-dependent agents,{' '}
              <strong>bacterial killing reaches a plateau at concentrations 4 to 5 times the MIC</strong>. Escalating peak levels does not accelerate clearance; efficacy is maximized strictly by extending{' '}
              <strong>duration of exposure (%<MathTex tex="T > \text{MIC}" />)</strong>, which is achieved by more frequent dosing or continuous infusions.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. The &ldquo;Penicillin Allergy&rdquo; Cross-Reactivity Overstatement
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that patients with a history of penicillin rash cannot receive carbapenems or monobactams.
            </li>
            <li>
              <strong>The Fact:</strong> True IgE-mediated cross-reactivity between penicillins and{' '}
              <strong>carbapenems is &lt;1%</strong>. For{' '}
              <strong>aztreonam (a monobactam), cross-reactivity is clinically absent (0%)</strong>, making it safe in severe penicillin anaphylaxis. Furthermore, non-allergic maculopapular rashes occurring during Epstein–Barr infection (infectious mononucleosis) treated with ampicillin do not represent an IgE-mediated allergy.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Mixing Penicillins and Aminoglycosides in the Same Syringe
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Describing concurrent administration of penicillin and gentamicin through a single IV lumen.
            </li>
            <li>
              <strong>The Fact:</strong> While pharmacodynamically synergistic inside the human body,{' '}
              <strong>penicillins chemically inactivate aminoglycosides in vitro</strong> via direct nucleophilic attack on the aminoglycoside amino groups, forming an inert, inactive complex. They must be infused through separate lines or flushed thoroughly between administrations.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Misunderstanding the Probenecid Mechanism
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Claiming probenecid reduces the glomerular filtration of penicillins.
            </li>
            <li>
              <strong>The Fact:</strong> Glomerular filtration cannot be competitively inhibited by transport blockers.{' '}
              <strong>
                Probenecid competitively blocks active Organic Anion Transporters (OAT1 and OAT3) in the proximal renal tubule
              </strong>
              , specifically eliminating the <strong>tubular secretion component</strong> that accounts for ~90% of renal penicillin clearance.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Omitting the Azole–Immunosuppressant / Warfarin CYP Cascade
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Prescribing systemic azoles (fluconazole, voriconazole) in post-transplant or intensive care settings without calculating CYP interactions.
            </li>
            <li>
              <strong>The Fact:</strong> Azoles are{' '}
              <strong>potent inhibitors of CYP3A4, CYP2C9, and CYP2C19</strong>. Co-administration with{' '}
              <strong>tacrolimus, cyclosporine, or warfarin</strong> causes immediate accumulation, resulting in catastrophic renal graft failure or life-threatening hemorrhage unless baseline doses are empirically reduced and monitored with TDM.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Neglecting the Mutant Selection Window (MSW) Concept
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Candidates frequently define the MIC but have no knowledge of the{' '}
              <strong>Mutant Prevention Concentration (MPC)</strong>.
            </li>
            <li>
              <strong>The Fact:</strong> The corridor between the MIC of susceptible strains and the MPC of single-step mutants is the{' '}
              <strong>Mutant Selection Window</strong>. Allowing antibiotic concentrations to linger within this window selectively drives the emergence of drug resistance.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <AntimicrobialsPyqSection />
    </div>
  );
}
