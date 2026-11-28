import React, { useEffect, useRef } from 'react';
import katex from 'katex';
import { AcidSecretionModulatorsPyqSection } from './AcidSecretionModulatorsPyqSection';

interface MathTexProps {
  tex: string;
  display?: boolean;
}

function MathTex({ tex, display = false }: MathTexProps) {
  const ref = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    if (!ref.current) return;
    katex.render(tex, ref.current, {
      throwOnError: false,
      displayMode: display,
    });
  }, [tex, display]);

  return <span ref={ref} className={display ? 'block overflow-x-auto' : 'inline-block'} />;
}

export function AcidSecretionModulatorsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 12
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Acid &amp; secretion modulators
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="asm-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Gastric acid and secretion modulator drugs
          </strong>{' '}
          are pharmacological agents that alter the biochemical environment of the stomach by:
        </p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Directly chemically neutralising</strong> existing hydrochloric acid (<MathTex tex="\text{HCl}" />) within the gastric lumen, thereby elevating gastric pH.
          </li>
          <li>
            <strong>Actively inhibiting parietal cell acid secretion</strong> through receptor blockade or enzyme inactivation, reducing the volume, hydrogen ion (<MathTex tex="\text{H}^+" />) concentration, and pepsin content of gastric juice.
          </li>
          <li>
            <strong>Enhancing mucosal cytoprotection</strong> against acid-peptic digestion via local physical barriers or trophic prostaglandin pathways.
          </li>
        </ol>
        <div className="p-4 sm:p-5 rounded-xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] text-[#231F20] dark:text-[#FFFFFF]">
          <p>
            <strong className="text-[#D59F0F]">💡 Examiner Tip for Postgraduates:</strong> Never define these agents purely by their clinical indications (e.g., &ldquo;anti-ulcer medications&rdquo;). Define them mechanistically based on whether they <strong>physicochemically buffer luminal <MathTex tex="\text{H}^+" /></strong> (antacids) or <strong>inhibit cellular secretagogue/pump pathways</strong> on the basolateral and apical membranes of the gastric parietal cell.
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="asm-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Systematic Classification, Mechanisms, Examples &amp; Side Effects
        </h4>

        {/* ASCII Classification Tree */}
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                  GASTRIC ACID & SECRETION MODULATOR DRUGS
                                     │
         ┌───────────────────────────┼───────────────────────────┐
         ▼                           ▼                           ▼
      ANTACIDS               PARIETAL CELL ACID          CYTOPROTECTIVE &
 (Physicochemical Buffers)   SECRETION INHIBITORS        MUCOSAL DEFENCE
         │                           │                           │
   ┌─────┴─────┐               ┌─────┴─────┐               ┌─────┴─────┐
   ▼           ▼               ▼           ▼               ▼           ▼
Non-        Particulate     H₂-Receptor  Proton Pump    Sucralfate  Prostaglandin
Particulate (Insoluble      Antagonists  Inhibitors     (Sulfated   Analogues
(Soluble     Al/Mg/Ca)      (Competitive (Covalent      sucrose     (PGE₁:
Citrate)    [Al(OH)₃,        G_s block)   H⁺/K⁺ block)   polymer)    Misoprostol)
[0.3M Na    Mg(OH)₂]        [Ranitidine] [Omeprazole]
Citrate]`}</pre>
        </div>

        {/* 2A */}
        <div id="asm-sec-2a" className="scroll-mt-6 space-y-5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Antacids (Direct Chemical Buffers)
          </h5>
          <p>
            Antacids are weak, inorganic basic salts that do not require cellular receptors to exert their therapeutic effect. They undergo a stoichiometric <strong>neutralisation reaction with luminal hydrochloric acid</strong>, forming neutral salts, water, and in some formulations, carbon dioxide:
          </p>

          <div className="overflow-x-auto py-3 px-4 rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4] dark:bg-[#171310] text-center">
            <MathTex
              tex="\text{HCl} + \text{Base (Antacid)} \longrightarrow \text{Neutral Salt} + \text{H}_2\text{O} \quad (\pm\ \text{CO}_2)"
              display
            />
          </div>

          <p>
            They are broadly classified based on their aqueous solubility and particulate nature into <strong>Non-Particulate</strong> and <strong>Particulate</strong> antacids:
          </p>

          {/* 1. Non-Particulate */}
          <div className="space-y-2.5">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Non-Particulate Antacids
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Water-soluble organic or inorganic salts that dissolve completely into solution. Because they exist in liquid phase without suspended particles, they mix rapidly and uniformly with gastric contents, producing an <strong>immediate rise in intragastric pH (&lt;5 to 10 minutes)</strong>. However, because they are quickly emptied into the duodenum, their <strong>duration of action is very short</strong>.
              </li>
              <li>
                <strong>Examples:</strong> <strong>0.3 M Sodium Citrate (30 mL)</strong>, <strong>Sodium Bicarbonate</strong>.
              </li>
              <li>
                <strong>Clinical Use:</strong> Preoperative acid aspiration prophylaxis (administered immediately prior to induction for emergency Caesarean sections).
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>Unpleasant sour/metallic taste and transient nausea.</li>
                  <li>
                    Systemic absorption of large sodium loads can precipitate <strong>hypernatraemia, fluid overload, and systemic metabolic alkalosis</strong> if ingested in excess.
                  </li>
                  <li>
                    Sodium bicarbonate releases gaseous <MathTex tex="\text{CO}_2" /> upon reacting with acid, causing gastric distension and belching.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          {/* 2. Particulate */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              2. Particulate Antacids
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Mechanism of Action:</strong> Insoluble mineral salts and suspensions that dissolve slowly and progressively within the acidic gastric milieu. They provide a more prolonged buffering action than non-particulate agents but have a slower initial onset.
              </li>
              <li>
                <strong>Examples:</strong> <strong>Aluminium Hydroxide</strong>, <strong>Magnesium Hydroxide / Magnesium Trisilicate</strong>, <strong>Calcium Carbonate</strong>.
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Lethal Foreign-Body Granulomatous Pneumonitis:</strong> If aspirated into the tracheobronchial tree, insoluble particulate suspensions induce catastrophic foreign-body granulomatous inflammation, alveolar consolidation, and chemical pneumonitis.
                  </li>
                  <li>
                    <strong>Altered Bowel Motility:</strong> <strong>Aluminium salts cause constipation</strong>, whereas <strong>magnesium salts provoke osmotic diarrhoea</strong>. Consequently, they are frequently co-formulated (e.g., co-magaldrox) to balance intestinal transit.
                  </li>
                  <li>
                    <strong>Drug Chelation Interactions:</strong> Polyvalent metallic cations (<MathTex tex="\text{Al}^{3+}, \text{Mg}^{2+}, \text{Ca}^{2+}" />) bind and form unabsorbable, insoluble chelation complexes with co-administered oral drugs, significantly reducing the systemic bioavailability of <strong>tetracyclines, fluoroquinolones, phenytoin, and digoxin</strong>. Patients must stagger dosing by at least 2 hours.
                  </li>
                  <li>
                    <strong>Systemic Accumulation in Renal Impairment:</strong> Aluminium accumulation leads to <strong>dialysis encephalopathy/neurotoxicity and microcytic anaemia</strong>; magnesium accumulation leads to <strong>hypermagnesaemia</strong> causing CNS depression, hyporeflexia, and cardiac arrest.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        {/* 2B */}
        <div id="asm-sec-2b" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Histamine <MathTex tex="H_2" />-Receptor Antagonists (<MathTex tex="H_2" />RAs)
          </h5>
          <ul className="list-disc pl-5 space-y-3.5">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Selective, reversible, and competitive antagonists at <strong>histamine <MathTex tex="H_2" /> receptors</strong> located on the basolateral membrane of gastric parietal cells.
                </li>
                <li>
                  Blockade uncouples the stimulatory <MathTex tex="G_s" /> protein, downregulates adenylyl cyclase, and <strong>decreases intracellular cyclic adenosine monophosphate (cAMP)</strong> and protein kinase A activation.
                </li>
                <li>
                  Because histamine acts both directly and as an essential potentiating intermediate for gastrin and vagal acetylcholine, <MathTex tex="H_2" /> blockade produces a substantial <strong>reduction in both the volume and hydrogen ion (<MathTex tex="\text{H}^+" />) concentration of gastric juice</strong>, as well as pepsin content.
                </li>
                <li>
                  <strong>Effect on Motility:</strong> <MathTex tex="H_2" /> antagonists have <strong>zero effect on gastric emptying rates</strong>. Ranitidine has been reported to cause a dose-related increase in lower oesophageal sphincter tone.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Ranitidine</strong> (furan derivative), <strong>Famotidine</strong>, <strong>Nizatidine</strong>, <strong>Cimetidine</strong> (imidazole derivative).
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Cardiovascular:</strong> Rapid intravenous administration can trigger <strong>sinus bradycardia, atrioventricular (AV) nodal conduction block, and transient hypotension</strong> via cardiac <MathTex tex="H_2" /> receptor antagonism.
                </li>
                <li>
                  <strong>Cytochrome P450 Inhibition (Specifically Cimetidine):</strong> Cimetidine is a broad, potent inhibitor of hepatic CYP450 microsomal enzymes (CYP1A2, CYP2C9, CYP2D6, CYP3A4) and organic cation transporters (OCT2), significantly prolonging the half-life of warfarin, phenytoin, theophylline, and beta-blockers. It also possesses anti-androgenic effects, causing <strong>gynaecomastia and impotence</strong>. Ranitidine, famotidine, and nizatidine do not significantly inhibit CYP450 or display anti-androgenic properties.
                </li>
                <li>
                  <strong>Infective Risks:</strong> Hypochlorhydria increases bacterial colonisation of the upper GI tract, associated with an increased incidence of <strong>ventilator-associated pneumonia (VAP)</strong> in critically ill, ventilated patients.
                </li>
                <li>
                  <strong>Renal / Haematological:</strong> Dose reduction is required in renal failure; rarely causes reversible thrombocytopenia, leucopenia, or confusion.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2C */}
        <div id="asm-sec-2c" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Proton Pump Inhibitors (PPIs)
          </h5>
          <ul className="list-disc pl-5 space-y-3.5">
            <li>
              <strong>Mechanism of Action:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Substituted benzimidazole weak-base prodrugs that are absorbed in the small intestine and diffuse into the secretory canaliculi of gastric parietal cells.
                </li>
                <li>
                  In the canalicular acidic milieu (<MathTex tex="\text{pH } < 2.0" />), the prodrug undergoes protonation and a molecular rearrangement into an active <strong>tetracyclic sulfenamide derivative</strong>.
                </li>
                <li>
                  The reactive sulfenamide binds <strong>covalently and irreversibly to sulfhydryl (cysteine) groups on the luminal domain of the <MathTex tex="\text{H}^+/\text{K}^+" /> ATPase enzyme (&ldquo;proton pump&rdquo;)</strong>.
                </li>
                <li>
                  Because the <MathTex tex="\text{H}^+/\text{K}^+" /> ATPase is the <strong>final common pathway</strong> for hydrogen ion transport into the gastric lumen, PPIs achieve profound, non-competitive acid suppression, up to complete achlorhydria.
                </li>
                <li>
                  <strong>Pharmacokinetic-Pharmacodynamic Dissociation:</strong> Despite having an ultra-short plasma elimination half-life of <strong>0.5 to 1.5 hours</strong>, the clinical duration of acid suppression exceeds <strong>24 to 48 hours</strong>. Recovery of acid secretion requires de novo synthesis of new <MathTex tex="\text{H}^+/\text{K}^+" /> ATPase pump proteins.
                </li>
              </ul>
            </li>
            <li>
              <strong>Examples:</strong> <strong>Omeprazole</strong> (racemic mixture of R- and S-enantiomers), <strong>Esomeprazole</strong> (enantiopure S-enantiomer), <strong>Pantoprazole</strong>, <strong>Lansoprazole</strong>, <strong>Rabeprazole</strong>.
            </li>
            <li>
              <strong>Side Effects:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>CYP2C19 Inhibition and the Clopidogrel Interaction:</strong> Omeprazole is a competitive inhibitor of <strong>CYP2C19</strong> (and to a lesser extent CYP3A4). Because the antiplatelet drug <strong>clopidogrel is an inactive prodrug requiring CYP2C19 bioactivation</strong>, co-administration of omeprazole attenuates clopidogrel&apos;s antiplatelet efficacy. Pantoprazole and esomeprazole have less CYP2C19 inhibitory potential and are preferred alternatives.
                </li>
                <li>
                  <strong>Infective Complications:</strong> By eliminating the gastric acid barrier, PPIs facilitate oropharyngeal and gastrointestinal bacterial overgrowth, increasing the risk of <strong>ventilator-associated pneumonia (VAP)</strong> in intensive care units and <strong><em>Clostridioides difficile</em> colitis</strong>.
                </li>
                <li>
                  <strong>Chronic Malabsorption:</strong> Prolonged hypochlorhydria impairs the dissolution and absorption of <strong>calcium</strong> (increasing susceptibility to bone fractures and osteoporosis), magnesium (hypomagnesaemia), and vitamin <MathTex tex="\text{B}_{12}" />.
                </li>
                <li>
                  <strong>Altered Oral Drug Bioavailability:</strong> Elevation of gastric pH reduces the dissolution and absorption of poorly soluble weak bases (e.g., ketoconazole, itraconazole), but increases the bioavailability of acid-labile medications (e.g., didanosine).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* 2D */}
        <div id="asm-sec-2d" className="scroll-mt-6 space-y-4 pt-4 border-t border-[#D59F0F]/20">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Mucosal Cytoprotective &amp; Prostaglandin Analogues
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Sucralfate:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> A complex of sulfated sucrose and aluminium hydroxide. In an acidic environment (<MathTex tex="\text{pH } < 4.0" />), it undergoes extensive cross-linking to produce a viscous, sticky paste that adheres selectively to positively charged proteinaceous exudates within ulcer craters. This forms a mechanical barrier that prevents back-diffusion of <MathTex tex="\text{H}^+" /> ions and protects against pepsin and bile.
                </li>
                <li>
                  <strong>Adverse Effects:</strong> Constipation (due to aluminium release); binds co-administered oral drugs (fluoroquinolones, phenytoin). <strong>Crucial Exam Point:</strong> Requires an acidic environment for polymerisation; concurrent antacids or PPIs impair its action.
                </li>
              </ul>
            </li>
            <li>
              <strong>Prostaglandin Analogues (Misoprostol):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Mechanism of Action:</strong> A synthetic analogue of <strong>prostaglandin <MathTex tex="\text{E}_1" /> (<MathTex tex="\text{PGE}_1" />)</strong>. Binds to prostaglandin EP receptors on parietal cells, stimulating <MathTex tex="G_i" /> to inhibit adenylyl cyclase and basal/stimulated acid secretion. Simultaneously stimulates superficial mucosal epithelial cells to secrete mucus and bicarbonate while enhancing mucosal blood flow.
                </li>
                <li>
                  <strong>Side Effects:</strong> Dose-dependent abdominal cramping, diarrhoea, and <strong>potent uterotonic actions</strong>. Because it increases uterine smooth muscle tone and can precipitate miscarriage, it is strictly contraindicated in pregnancy.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="asm-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Comparison Matrix of Acid Modulators
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-xs sm:text-sm">
            <thead>
              <tr className="bg-[#231F20] text-[#D59F0F] border-b border-[#D59F0F]/30">
                <th className="p-3.5 font-semibold">Drug Class</th>
                <th className="p-3.5 font-semibold">Prototype Drug</th>
                <th className="p-3.5 font-semibold">Molecular Target</th>
                <th className="p-3.5 font-semibold">Mechanism of Action</th>
                <th className="p-3.5 font-semibold">Speed of Onset</th>
                <th className="p-3.5 font-semibold">Duration of Action</th>
                <th className="p-3.5 font-semibold">Effect on Lower Oesophageal Sphincter</th>
                <th className="p-3.5 font-semibold">Effect on Gastric Emptying</th>
                <th className="p-3.5 font-semibold">Key Adverse Effects &amp; Interactions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15 bg-[#F8F7F4]/70 dark:bg-[#171310]">
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Non-Particulate Antacid</td>
                <td className="p-3.5">0.3 M Sodium Citrate (30 mL)</td>
                <td className="p-3.5">Luminal <MathTex tex="\text{HCl}" /></td>
                <td className="p-3.5">Direct stoichiometric buffering</td>
                <td className="p-3.5">Immediate (&lt;5–10 min)</td>
                <td className="p-3.5">Brief (&lt;30 min)</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">Unpleasant taste, systemic metabolic alkalosis if excessive</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Particulate Antacid</td>
                <td className="p-3.5">Magnesium Trisilicate / Al(OH)₃</td>
                <td className="p-3.5">Luminal <MathTex tex="\text{HCl}" /></td>
                <td className="p-3.5">Slow dissolution &amp; chemical neutralisation</td>
                <td className="p-3.5">Slower (15–30 min)</td>
                <td className="p-3.5">Moderate</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">Catastrophic granulomatous pneumonitis if aspirated; chelation interactions</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]"><MathTex tex="H_2" />-Receptor Antagonist</td>
                <td className="p-3.5">Ranitidine (50 mg IV / 150 mg PO)</td>
                <td className="p-3.5">Parietal cell <MathTex tex="H_2" /> receptor</td>
                <td className="p-3.5">Competitive antagonism; <MathTex tex="\downarrow" /> cAMP &amp; volume</td>
                <td className="p-3.5">Intermediate (30–60 min)</td>
                <td className="p-3.5">6–8 hours</td>
                <td className="p-3.5">Reported dose-dependent increase</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">Bradycardia &amp; AV block on rapid IV; nosocomial VAP</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Proton Pump Inhibitor</td>
                <td className="p-3.5">Omeprazole (40 mg IV / 20 mg PO)</td>
                <td className="p-3.5">Parietal <MathTex tex="\text{H}^+/\text{K}^+" /> ATPase</td>
                <td className="p-3.5">Irreversible, covalent disulfide bond</td>
                <td className="p-3.5">Delayed peak; cumulative</td>
                <td className="p-3.5">&gt;24–48 hours</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">CYP2C19 inhibition (blunts clopidogrel); VAP; C. diff; bone fractures</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold text-[#231F20] dark:text-[#FFFFFF]">Prostaglandin Analogue</td>
                <td className="p-3.5">Misoprostol</td>
                <td className="p-3.5">Parietal EP receptors</td>
                <td className="p-3.5"><MathTex tex="G_i" />-mediated <MathTex tex="\downarrow" /> cAMP; mucosal cytoprotection</td>
                <td className="p-3.5">Rapid</td>
                <td className="p-3.5">3–6 hours</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">No effect</td>
                <td className="p-3.5">Diarrhoea, abdominal colic, <strong>uterine contraction / miscarriage</strong></td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4: MASTER EXAM PITFALLS */}
      <section id="asm-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          Master Exam Pitfalls and Tips Summary
        </h4>
        <p>
          Examiner reports from the Primary Conjoint Examination (Specialty Committee in Anaesthesiology &amp; Intensive Care) emphasize specific recurring errors on gastric acid pharmacology:
        </p>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            ❌ Pitfall 1: Confusing Acid Aspiration Prophylaxis with Antiemetics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> When an exam question asks to classify <strong>drugs commonly used for acid aspiration prophylaxis</strong>, candidates frequently write long descriptions of antiemetics like ondansetron, cyclizine, or droperidol.
            </li>
            <li>
              <strong>The Absolute Rule:</strong> Antiemetics do <strong>not</strong> decrease gastric volume or elevate pH. Acid aspiration prophylaxis consists strictly of three core classes:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>Gastrointestinal stimulants / prokinetics:</strong> Metoclopramide.
                </li>
                <li>
                  <strong>Gastric acid secretion inhibitors:</strong> Ranitidine (<MathTex tex="H_2" /> blocker) and Omeprazole (PPI).
                </li>
                <li>
                  <strong>Non-particulate antacids:</strong> 0.3 M Sodium Citrate (30 mL).
                </li>
              </ol>
            </li>
            <li>
              <strong>Examiners&apos; Explicit Note:</strong> Erythromycin is a prokinetic, NOT an agent for acid aspiration prophylaxis.
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            ❌ Pitfall 2: Recommending Particulate Antacids for Aspiration Prophylaxis
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Suggesting magnesium trisilicate or aluminium hydroxide for emergency obstetric rapid sequence induction.
            </li>
            <li>
              <strong>The Scientific Fact:</strong> Particulate antacids are <strong>contraindicated for acute aspiration prophylaxis</strong>. Inhaled particulate antacids cause lethal <strong>foreign-body granulomatous aspiration pneumonitis</strong> that rivals Mendelson&apos;s syndrome. Only <strong>non-particulate antacids (0.3 M Sodium Citrate)</strong> should be administered, and because of their short duration of action, they must be given <strong>less than 10 minutes prior to induction</strong>.
            </li>
            <li>
              <strong>Mechanism Error:</strong> Antacids do not form a &ldquo;protective coating over the gastric mucosa&rdquo;—that is the mechanism of <strong>sucralfate</strong>.
            </li>
          </ul>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            ❌ Pitfall 3: Claiming Metoclopramide Alters Gastric Acidity or Volume
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that metoclopramide &ldquo;neutralizes gastric acid,&rdquo; &ldquo;reduces gastric acid secretion,&rdquo; or &ldquo;acts as an antacid&rdquo;.
            </li>
            <li>
              <strong>The Absolute Truth:</strong> Metoclopramide has ZERO effect on gastric acid secretion, gastric volume secretion, or gastric pH. Its entire role in aspiration prophylaxis is purely mechanical: it <strong>increases lower oesophageal sphincter barrier pressure by ~17 mmHg</strong>, relaxes the pylorus, and coordinates forward gastroduodenal transit.
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            ❌ Pitfall: Cardiovascular Toxicity of Rapid Intravenous <MathTex tex="H_2" /> Blockers
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Omitting cardiovascular side effects for IV ranitidine.
            </li>
            <li>
              <strong>The Fact:</strong> Rapid intravenous bolus administration of <MathTex tex="H_2" /> antagonists can trigger <strong>profound bradycardia, complete heart block, and cardiac arrest</strong> via blockade of <MathTex tex="H_2" /> receptors in cardiac conduction tissue. It must be injected slowly or infused over 15 to 20 minutes.
            </li>
          </ul>
        </div>

        {/* High-Yield Mnemonic Box */}
        <div className="rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-6 sm:p-8 space-y-3">
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong className="text-[#D59F0F]">Aspiration Prophylaxis Triad: The &ldquo;AMP&rdquo; Rule:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>A</strong> – <strong>Antacid</strong> (Non-particulate: 0.3 M Sodium Citrate 30 mL).
                </li>
                <li>
                  <strong>M</strong> – <strong>Motility stimulant / Prokinetic</strong> (Metoclopramide 10 mg IV).
                </li>
                <li>
                  <strong>P</strong> – <strong>Parietal cell acid inhibitor</strong> (Ranitidine 50 mg IV or Omeprazole 40 mg IV).
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* PAST YEARS QUESTIONS */}
      <section id="asm-sec-pyq" className="scroll-mt-6 space-y-6">
        <div className="space-y-2 border-b border-[#D59F0F]/25 pb-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
            Examination Archive · Acid &amp; Secretion Modulators
          </p>
          <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF]">
            Past Years Questions
          </h4>
        </div>

        <AcidSecretionModulatorsPyqSection />
      </section>
    </div>
  );
}
