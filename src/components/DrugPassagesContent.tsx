import React from 'react';
import { MathTex } from './MathTex';
import { DrugPassagesPyqSection } from './DrugPassagesPyqSection';

export function DrugPassagesContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 01
          </span>
          <span aria-hidden="true">&middot;</span>
          <span>Pharmacology &middot; Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Drug Passages Across Cell Membrane
        </h3>
      </header>

      {/* INTRO */}
      <div className="space-y-4">
        <p>
          <strong>Drug transport</strong> is the movement of drugs across biological barriers (a ~10 nm{' '}
          <strong>phospholipid bilayer</strong> with hydrophobic fatty-acid tails inward, hydrophilic heads outward, and embedded integral proteins). It is fundamental to every phase of ADME&mdash;absorption, tissue distribution, hepatic uptake, renal excretion, and reaching intracellular or CNS targets.
        </p>
      </div>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 1 */}
      <section id="dp-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Classification &amp; Mechanisms of Membrane Transfer
        </h4>

        <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 760 400"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Classification hierarchy of drug transfer across cell membranes divided into Passive transport (simple passive diffusion and facilitated diffusion) and Active transport (primary active transport, secondary active transport, and vesicular pinocytosis or receptor-mediated endocytosis)"
          >
            <defs>
              <marker
                id="dp-tree-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5.5"
                markerHeight="5.5"
                orient="auto"
              >
                <path d="M 0 1.5 L 10 5 L 0 8.5 z" fill="#1E3A8A" />
              </marker>
            </defs>

            {/* Root Banner */}
            <rect
              x="165"
              y="14"
              width="430"
              height="40"
              rx="8"
              fill="#1E3A8A"
            />
            <text
              x="380"
              y="39"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#FFFFFF"
            >
              TRANSFER OF DRUGS ACROSS CELL MEMBRANES
            </text>

            {/* Branch Lines from Root */}
            <line x1="380" y1="54" x2="380" y2="76" stroke="#1E3A8A" strokeWidth="2.2" />
            <line x1="185" y1="76" x2="575" y2="76" stroke="#1E3A8A" strokeWidth="2.2" />
            <line
              x1="185"
              y1="76"
              x2="185"
              y2="98"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#dp-tree-arrow)"
            />
            <line
              x1="575"
              y1="76"
              x2="575"
              y2="98"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#dp-tree-arrow)"
            />

            {/* LEFT BRANCH: PASSIVE */}
            <rect
              x="26"
              y="102"
              width="318"
              height="44"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text
              x="185"
              y="122"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              PASSIVE TRANSPORT
            </text>
            <text
              x="185"
              y="138"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#1D4ED8"
            >
              No ATP &middot; Down concentration gradient
            </text>

            {/* Passive Spine & Child Connectors */}
            <line x1="48" y1="146" x2="48" y2="288" stroke="#2563EB" strokeWidth="2" />
            <line
              x1="48"
              y1="196"
              x2="70"
              y2="196"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#dp-tree-arrow)"
            />
            <line
              x1="48"
              y1="288"
              x2="70"
              y2="288"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#dp-tree-arrow)"
            />

            {/* Passive 1: Simple Passive Diffusion */}
            <rect
              x="74"
              y="162"
              width="270"
              height="74"
              rx="7"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <text x="88" y="184" fontSize="13" fontWeight="700" fill="#1E3A8A">
              1. Simple Passive Diffusion
            </text>
            <text x="94" y="204" fontSize="12" fill="#1E40AF">
              &bull; Transcellular (lipid core)
            </text>
            <text x="94" y="222" fontSize="12" fill="#1E40AF">
              &bull; Paracellular (aqueous pores)
            </text>

            {/* Passive 2: Facilitated Diffusion */}
            <rect
              x="74"
              y="252"
              width="270"
              height="74"
              rx="7"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <text x="88" y="274" fontSize="13" fontWeight="700" fill="#1E3A8A">
              2. Facilitated Diffusion
            </text>
            <text x="94" y="294" fontSize="12" fill="#1E40AF">
              &bull; Carrier protein (SLC uniporters)
            </text>
            <text x="94" y="312" fontSize="12" fill="#1E40AF">
              &bull; Saturable, no ATP, equilibrating
            </text>

            {/* RIGHT BRANCH: ACTIVE */}
            <rect
              x="416"
              y="102"
              width="318"
              height="44"
              rx="8"
              fill="#DBEAFE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="575"
              y="122"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              ACTIVE TRANSPORT
            </text>
            <text
              x="575"
              y="138"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#0369A1"
            >
              Requires ATP &middot; Against gradient
            </text>

            {/* Active Spine & Child Connectors */}
            <line x1="438" y1="146" x2="438" y2="356" stroke="#0284C7" strokeWidth="2" />
            <line
              x1="438"
              y1="196"
              x2="460"
              y2="196"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#dp-tree-arrow)"
            />
            <line
              x1="438"
              y1="276"
              x2="460"
              y2="276"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#dp-tree-arrow)"
            />
            <line
              x1="438"
              y1="356"
              x2="460"
              y2="356"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#dp-tree-arrow)"
            />

            {/* Active 1: Primary Active Transport */}
            <rect
              x="464"
              y="160"
              width="270"
              height="74"
              rx="7"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="478" y="181" fontSize="13" fontWeight="700" fill="#1E3A8A">
              1. Primary Active Transport
            </text>
            <text x="484" y="200" fontSize="12" fill="#0369A1">
              &bull; Direct ATP hydrolysis (ABC pumps:
            </text>
            <text x="494" y="218" fontSize="12" fill="#0369A1">
              P-gp, BCRP, MRP; Na&#8314;/K&#8314;-ATPase)
            </text>

            {/* Active 2: Secondary Active Transport */}
            <rect
              x="464"
              y="242"
              width="270"
              height="70"
              rx="7"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="478" y="263" fontSize="13" fontWeight="700" fill="#1E3A8A">
              2. Secondary Active Transport
            </text>
            <text x="484" y="282" fontSize="12" fill="#0369A1">
              &bull; Uses Na&#8314; gradient (symport/antiport)
            </text>
            <text x="484" y="300" fontSize="12" fill="#0369A1">
              &bull; e.g., PEPT1 (amoxicillin)
            </text>

            {/* Active 3: Vesicular */}
            <rect
              x="464"
              y="320"
              width="270"
              height="72"
              rx="7"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="478" y="341" fontSize="13" fontWeight="700" fill="#1E3A8A">
              3. Vesicular (Pinocytosis / RME)
            </text>
            <text x="484" y="360" fontSize="12" fill="#0369A1">
              &bull; Membrane invagination for large
            </text>
            <text x="494" y="378" fontSize="12" fill="#0369A1">
              peptides/proteins (e.g., t-PA)
            </text>
          </svg>
        </figure>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[20%]">
                  Mechanism
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[12%]">
                  Energy (ATP)
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[14%]">
                  Gradient Direction
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-[16%]">
                  Saturable / Competes?
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Key Features &amp; Clinical Examples
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#231F20]/10 dark:divide-[#FFFFFF]/10">
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Simple Passive Diffusion (Transcellular)
                </td>
                <td className="p-3.5 align-top">No</td>
                <td className="p-3.5 align-top">Down concentration gradient</td>
                <td className="p-3.5 align-top">No</td>
                <td className="p-3.5 align-top">
                  Most common route. Unbound, un-ionized, lipophilic drugs cross the lipid bilayer.{' '}
                  <strong>Examples:</strong> Propofol, fentanyl, volatile anaesthetics.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Simple Passive Diffusion (Paracellular)
                </td>
                <td className="p-3.5 align-top">No</td>
                <td className="p-3.5 align-top">Down concentration gradient</td>
                <td className="p-3.5 align-top">No</td>
                <td className="p-3.5 align-top">
                  Water-soluble/polar drugs pass through water-filled intercellular clefts or fenestrations.{' '}
                  <strong>Examples:</strong> Polar drugs crossing loose muscle capillaries (non-depolarising muscle relaxants) or renal glomeruli (up to ~5,000 g/mol); oxytocin across nasal mucosa.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Facilitated Diffusion (Equilibrating)
                </td>
                <td className="p-3.5 align-top">No</td>
                <td className="p-3.5 align-top">Down concentration gradient</td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong> (exhibits <MathTex tex="T_m" /> &amp; competition)
                </td>
                <td className="p-3.5 align-top">
                  Carrier-mediated (e.g., <strong>SLC</strong> superfamily); faster than simple diffusion but equalizes unbound drug at equilibrium.{' '}
                  <strong>Examples:</strong> Glucose via GLUT (SLC2), neurotransmitters via SLC6 (inhibited by SSRIs), cytarabine, gemcitabine.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Primary Active Transport (Concentrating)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong> (direct ATP)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Against</strong> gradient
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong>
                </td>
                <td className="p-3.5 align-top">
                  <strong>ABC superfamily</strong> efflux pumps (e.g., <strong>P-glycoprotein [P-gp / ABCB1]</strong>, MRP2, BCRP) and <MathTex tex="\text{Na}^+/\text{K}^+" />-ATPase.{' '}
                  <strong>Examples:</strong> P-gp pumps digoxin/cyclosporine back into the gut lumen and excludes <strong>loperamide</strong> from the BBB.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Secondary Active Transport
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong> (indirect, via <MathTex tex="\text{Na}^+" /> gradient)
                </td>
                <td className="p-3.5 align-top">
                  <strong>Against</strong> gradient
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong>
                </td>
                <td className="p-3.5 align-top">
                  Coupled co-transport (<strong>symport</strong>) or exchange (<strong>antiport</strong>) driven by a primary <MathTex tex="\text{Na}^+" /> gradient.{' '}
                  <strong>Examples:</strong> <strong>PEPT1</strong> (absorbs <strong>amoxicillin</strong>, cephalexin, captopril); <MathTex tex="\text{Na}^+/\text{Ca}^{2+}" /> exchange.
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">
                  Pinocytosis / Endocytosis
                </td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong>
                </td>
                <td className="p-3.5 align-top">Bulk vesicular uptake</td>
                <td className="p-3.5 align-top">
                  <strong>Yes</strong> (if receptor-mediated)
                </td>
                <td className="p-3.5 align-top">
                  Cell membrane invaginates around macromolecules too large for pores or carriers.{' '}
                  <strong>Examples:</strong> Large proteins/peptides (e.g., <strong>t-PA</strong> via hepatic LPR/mannose receptors, insulin).
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="dp-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Factors Affecting Drug Transfer Across Cell Membranes
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Concentration Gradient &amp; Membrane Geometry (Fick&rsquo;s Law)
          </h5>
          <p>
            Passive diffusion rate is governed by <strong>Fick&rsquo;s Law</strong>:
          </p>
          <div className="my-2 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-3.5 text-center">
            <MathTex
              tex="\frac{dA}{dt} \propto \frac{P \cdot SA \cdot (C_{u1} - C_{u2})}{\text{Membrane Thickness}}"
              display
            />
            <p className="mt-2 text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
              where <MathTex tex="dA/dt" /> is rate of drug transfer,{' '}
              <MathTex tex="P" /> is the permeability coefficient,{' '}
              <MathTex tex="SA" /> is membrane surface area, and{' '}
              <MathTex tex="C_{u1} - C_{u2}" /> is the unbound concentration gradient across the membrane.
            </p>
          </div>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Unbound Concentration Gradient (<MathTex tex="C_{u1} - C_{u2}" />):</strong> Only{' '}
              <strong>free (unbound)</strong> drug drives diffusion. Increasing plasma unbound concentration accelerates transfer&mdash;the basis of{' '}
              <strong>Bowman&rsquo;s principle</strong> (less potent non-depolarising muscle relaxants require higher doses, creating a steeper plasma-to-NMJ gradient and faster onset).
            </li>
            <li>
              <strong>Surface Area (<MathTex tex="SA" />):</strong> Doubling surface area doubles the transfer rate (e.g., small intestine microvilli vs. stomach).
            </li>
            <li>
              <strong>Membrane Thickness:</strong> Thinner barriers permeate faster (0.005&ndash;0.01{' '}
              <MathTex tex="\mu\text{m}" /> for single cell membranes vs. multicellular skin stratum corneum).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Physicochemical Properties of the Drug
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Molecular Size / Weight (Graham&rsquo;s Law):</strong> Diffusion rate is inversely proportional to{' '}
              <MathTex tex="\sqrt{\text{MW}}" />. Small molecules (&lt;400 Da) diffuse readily; &gt;500 Da sharply reduces transcellular permeability (doubling MW from 400 to 800 g/mol cuts skin permeability ~300-fold). Paracellular gut transport drops off above ~350 g/mol.
            </li>
            <li>
              <strong>Lipid Solubility (<MathTex tex="\log P" /> &amp; <MathTex tex="\log D" />):</strong> Higher lipophilicity (<em>n</em>-octanol:water partition coefficient <MathTex tex="P" />, or pH-specific distribution coefficient <MathTex tex="D" />) increases transcellular passage through the lipid core. High lipid solubility allows transdermal <strong>fentanyl</strong> absorption and rapid intrathecal cord fixation (whereas polar <strong>morphine</strong> lingers in CSF, risking delayed cranial spread and respiratory depression).
            </li>
            <li>
              <strong>Degree of Ionization (<MathTex tex="\text{p}K_a" />, <MathTex tex="\text{pH}" /> &amp; pH Partition Hypothesis):</strong> Only the <strong>un-ionized</strong> fraction crosses lipid membranes. <MathTex tex="\text{p}K_a" /> is the pH at which a drug is 50% ionized:
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Weak acids</em> are un-ionized at low pH (ionized above <MathTex tex="\text{p}K_a" />); <em>weak bases</em> are un-ionized at high pH (ionized below <MathTex tex="\text{p}K_a" />).
                </li>
                <li>
                  <em>Clinical Paradox:</em> <strong>Alfentanil</strong> (<MathTex tex="\text{p}K_a" /> 6.5; 89% un-ionized at pH 7.4) has a faster CNS onset than <strong>fentanyl</strong> (<MathTex tex="\text{p}K_a" /> 8.4; only 9% un-ionized at pH 7.4) despite fentanyl&rsquo;s much higher lipid solubility.
                </li>
                <li>
                  <em>Ion Trapping:</em> When un-ionized drug crosses into a compartment whose pH promotes ionization (e.g., weak bases in acidic urine/lysosomes, or weak acids in alkaline urine), it becomes charged and trapped.
                </li>
              </ul>
            </li>
            <li>
              <strong>Plasma Protein Binding:</strong> Only unbound drug crosses membranes. Altered binding is clinically significant mainly when binding exceeds <strong>&gt;90%</strong> and elimination pathways are near saturation (e.g., <strong>phenytoin</strong>).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Membrane, Transporter &amp; Perfusion Factors
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Membrane Architecture:</strong> Loose capillary endothelia (skeletal muscle, renal glomerulus) permit paracellular passage up to ~5,000 g/mol, whereas tight junctions (BBB, placenta, GI tract, stratum corneum) exclude polar or bulky drugs.
            </li>
            <li>
              <strong>Transporter Expression &amp; Interactions:</strong> Efflux pumps (P-gp, BCRP) limit oral bioavailability and CNS entry; <strong>inducers</strong> (rifampicin, phenytoin) reduce absorption, while <strong>inhibitors</strong> (verapamil, cyclosporine, quinidine) increase exposure and CNS penetration (e.g., quinidine unmasks central opioid effects of loperamide).
            </li>
            <li>
              <strong>Blood Flow (Perfusion vs. Permeability Limitation):</strong> High blood flow maintains a &ldquo;sink&rdquo; gradient. Transfer of small lipophilic drugs (e.g., <strong>propofol</strong> into brain) is <strong>perfusion-limited</strong>, whereas transfer of polar drugs across tight barriers (e.g., <strong>penicillin</strong> into CSF) is <strong>permeability-limited</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="dp-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Master Exam Pitfalls &amp; Tips
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Misreading the Question
          </h5>
          <p>
            Candidates lost heavy marks by describing <strong>mechanisms of drug action at receptors</strong> instead of <strong>mechanisms of crossing the cell membrane</strong>.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Missing Diagrams &amp; Examples
          </h5>
          <p>
            Always draw a simple labeled diagram of <strong>passive vs. active transport</strong> and state <strong>one specific drug example for each method</strong>.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Fick&rsquo;s vs. Graham&rsquo;s Law
          </h5>
          <p>
            Examiners noted candidates routinely cited <em>either</em> Fick&rsquo;s law <em>or</em> Graham&rsquo;s law, <strong>rarely both</strong>&mdash;include both equations/laws to capture full marks.
          </p>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Superficial <MathTex tex="\text{p}K_a" /> Answers
          </h5>
          <p>
            Don&rsquo;t just list &ldquo;lipid solubility and pH&rdquo;&mdash;explicitly link <strong><MathTex tex="\text{p}K_a" />, surrounding pH, % un-ionized fraction, and membrane penetration</strong> (e.g., alfentanil vs. fentanyl).
          </p>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <DrugPassagesPyqSection />
    </div>
  );
}
