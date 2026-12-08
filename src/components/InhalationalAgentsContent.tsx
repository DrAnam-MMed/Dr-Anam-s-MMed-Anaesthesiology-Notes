import React from 'react';
import { MathTex } from './MathTex';
import { InhalationalAgentsPyqSection } from './InhalationalAgentsPyqSection';

export function InhalationalAgentsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 05
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Inhalational Agents
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="inh-sec-1" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition &amp; Fundamental Physicochemical Principles
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Inhalation anaesthetic agents</strong> are volatile liquids or inorganic gases that, when administered via the respiratory tract, produce a reversible, dose-dependent depression of the central nervous system (CNS). This state is characterized by:
          </p>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Hypnosis / Unconsciousness</strong> (suppression of cortical and thalamocortical networks).
            </li>
            <li>
              <strong>Amnesia</strong> (inhibition of hippocampal synaptic plasticity and long-term potentiation).
            </li>
            <li>
              <strong>Immobility / Suppression of Motor Reflexes</strong> in response to noxious surgical stimulation (mediated predominantly at the level of the{' '}
              <strong>ventral horns of the spinal cord</strong>).
            </li>
            <li>
              <strong>Autonomic / Nociceptive Attenuation</strong>.
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. The Driving Force: Partial Pressure Gradients
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              The clinical depth of inhalation anaesthesia is governed strictly by the{' '}
              <strong>
                partial pressure of the agent in the brain biophase (<MathTex tex="\mathbf{P_{\text{brain}}}" />)
              </strong>
              , <em>not</em> its liquid concentration or volume percentage.
            </li>
            <li>
              Because the blood–brain barrier presents minimal resistance to lipophilic un-ionized volatile molecules, brain tissue partial pressure rapidly equilibrates with arterial partial pressure (<MathTex tex="\mathbf{P_a}" />). Arterial partial pressure, in turn, equilibrates across the alveolar-capillary membrane with alveolar partial pressure (<MathTex tex="\mathbf{P_A}" />).
            </li>
            <li>
              At steady state:
              <div className="my-3 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
                <MathTex tex="\mathbf{P_{\text{circuit}} \rightleftharpoons P_A \rightleftharpoons P_a \rightleftharpoons P_{\text{brain}}}" display />
              </div>
            </li>
            <li>
              Consequently, continuous end-tidal alveolar gas monitoring (<MathTex tex="\mathbf{F_A}" />) serves as an accurate clinical surrogate for brain depth of anaesthesia.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="inh-sec-2" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. Ideal Properties of an Inhalational Anaesthetic Agent
        </h4>
        <p>
          Exam boards categorize the ideal agent into{' '}
          <strong>physicochemical, pharmacokinetic, and pharmacodynamic</strong> domains:
        </p>

        <div className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 840 500"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Diagram of properties of the ideal inhalational anaesthetic agent categorized into physicochemical properties, pharmacokinetic profile, and pharmacodynamic profile"
          >
            <defs>
              <marker
                id="inh-ideal-arrow"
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
            <rect x="195" y="14" width="450" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="420"
              y="39"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#FFFFFF"
            >
              PROPERTIES OF THE IDEAL INHALATIONAL AGENT
            </text>

            {/* Connectors */}
            <line x1="420" y1="54" x2="420" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line x1="142" y1="74" x2="698" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line
              x1="142"
              y1="74"
              x2="142"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-ideal-arrow)"
            />
            <line
              x1="420"
              y1="74"
              x2="420"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-ideal-arrow)"
            />
            <line
              x1="698"
              y1="74"
              x2="698"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-ideal-arrow)"
            />

            {/* Column 1: Physicochemical Properties */}
            <rect
              x="14"
              y="100"
              width="256"
              height="34"
              rx="7"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text
              x="142"
              y="122"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              PHYSICOCHEMICAL PROPERTIES
            </text>
            <rect
              x="14"
              y="140"
              width="256"
              height="346"
              rx="8"
              fill="#F8FAFC"
              stroke="#93C5FD"
              strokeWidth="1.4"
            />
            <text x="26" y="164" fontSize="11.5" fill="#1E3A8A">
              <tspan x="26" dy="0" fontWeight="600">&bull; Liquid at ambient room temp;</tspan>
              <tspan x="34" dy="16">boiling point &gt;20&deg;C &amp; moderate</tspan>
              <tspan x="34" dy="16">SVP (standard plenum vaporizer).</tspan>
              <tspan x="26" dy="24" fontWeight="600">&bull; Non-flammable &amp; non-explosive</tspan>
              <tspan x="34" dy="16">in air, O&#8322;, or N&#8322;O.</tspan>
              <tspan x="26" dy="24" fontWeight="600">&bull; Stable on storage; resistant to</tspan>
              <tspan x="34" dy="16">heat/light (no thymol needed).</tspan>
              <tspan x="26" dy="24" fontWeight="600">&bull; Chemically inert with circuits:</tspan>
              <tspan x="34" dy="16">no reaction with metals, plastics,</tspan>
              <tspan x="34" dy="16">rubber, or CO&#8322; absorbents (no</tspan>
              <tspan x="34" dy="16">Compound A, CO, or HF acid).</tspan>
              <tspan x="26" dy="24" fontWeight="600">&bull; Minimal global warming impact;</tspan>
              <tspan x="34" dy="16">zero ozone depletion.</tspan>
            </text>

            {/* Column 2: Pharmacokinetic Profile */}
            <rect
              x="292"
              y="100"
              width="256"
              height="34"
              rx="7"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="1.8"
            />
            <text
              x="420"
              y="122"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              PHARMACOKINETIC PROFILE
            </text>
            <rect
              x="292"
              y="140"
              width="256"
              height="346"
              rx="8"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x="304" y="164" fontSize="11.5" fill="#1E40AF">
              <tspan x="304" dy="0" fontWeight="600">&bull; Low Blood:Gas partition coeff.</tspan>
              <tspan x="312" dy="16">(rapid onset &amp; offset; rapid</tspan>
              <tspan x="312" dy="16">wash-in and wash-out).</tspan>
              <tspan x="304" dy="24" fontWeight="600">&bull; Low Tissue:Blood solubility</tspan>
              <tspan x="312" dy="16">(minimal fat accumulation;</tspan>
              <tspan x="312" dy="16">context-insensitive recovery).</tspan>
              <tspan x="304" dy="24" fontWeight="600">&bull; Resistant to hepatic metabolism</tspan>
              <tspan x="312" dy="16">(zero toxic metabolites, fluoride,</tspan>
              <tspan x="312" dy="16">or immune hepatitis).</tspan>
              <tspan x="304" dy="24" fontWeight="600">&bull; Rapid, 100% pulmonary</tspan>
              <tspan x="312" dy="16">excretion unchanged.</tspan>
              <tspan x="304" dy="24" fontWeight="600">&bull; Does not partition into air-</tspan>
              <tspan x="312" dy="16">filled closed gas cavities.</tspan>
            </text>

            {/* Column 3: Pharmacodynamic Profile */}
            <rect
              x="570"
              y="100"
              width="256"
              height="34"
              rx="7"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="698"
              y="122"
              textAnchor="middle"
              fontSize="12.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              PHARMACODYNAMIC PROFILE
            </text>
            <rect
              x="570"
              y="140"
              width="256"
              height="346"
              rx="8"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <text x="582" y="164" fontSize="11.5" fill="#0369A1">
              <tspan x="582" dy="0" fontWeight="600">&bull; High therapeutic index / wide</tspan>
              <tspan x="590" dy="16">margin of safety.</tspan>
              <tspan x="582" dy="22" fontWeight="600">&bull; High Oil:Gas partition coeff.</tspan>
              <tspan x="590" dy="16">(high potency, low MAC).</tspan>
              <tspan x="582" dy="22" fontWeight="600">&bull; No myocardial depression,</tspan>
              <tspan x="590" dy="16">vasodilation, or arrhythmias.</tspan>
              <tspan x="582" dy="22" fontWeight="600">&bull; Non-irritant to airways;</tspan>
              <tspan x="590" dy="16">pleasant smell; bronchodilator.</tspan>
              <tspan x="582" dy="22" fontWeight="600">&bull; Preserves CBF autoregulation;</tspan>
              <tspan x="590" dy="16">&darr; CMRO&#8322; without seizures.</tspan>
              <tspan x="582" dy="22" fontWeight="600">&bull; Intense analgesia, relaxation &amp;</tspan>
              <tspan x="590" dy="16">antiemesis; zero tocolysis;</tspan>
              <tspan x="590" dy="16">no Malignant Hyperthermia.</tspan>
            </text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="inh-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Classification of Inhalation Agents
        </h4>

        <div className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 780 432"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Taxonomic classification diagram of inhalational anaesthetics divided into volatile liquids administered via vaporizers and gaseous agents administered via flowmeters"
          >
            <defs>
              <marker
                id="inh-class-arrow"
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
            <rect x="155" y="14" width="470" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="390"
              y="39"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FFFFFF"
            >
              CLASSIFICATION OF INHALATIONAL ANAESTHETICS
            </text>

            {/* Connectors */}
            <line x1="390" y1="54" x2="390" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line x1="195" y1="74" x2="585" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line
              x1="195"
              y1="74"
              x2="195"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-class-arrow)"
            />
            <line
              x1="585"
              y1="74"
              x2="585"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-class-arrow)"
            />

            {/* LEFT COLUMN: VOLATILE LIQUIDS */}
            <rect
              x="24"
              y="100"
              width="342"
              height="48"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text
              x="195"
              y="121"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              VOLATILE LIQUIDS (20&deg;C, 1 atm)
            </text>
            <text
              x="195"
              y="138"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#1D4ED8"
            >
              Administered via specialized vaporizers
            </text>

            {/* Volatile Spine & Connectors */}
            <line x1="42" y1="148" x2="42" y2="392" stroke="#2563EB" strokeWidth="2" />
            <line
              x1="42"
              y1="190"
              x2="62"
              y2="190"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />
            <line
              x1="42"
              y1="266"
              x2="62"
              y2="266"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />
            <line
              x1="42"
              y1="336"
              x2="62"
              y2="336"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />
            <line
              x1="42"
              y1="392"
              x2="62"
              y2="392"
              stroke="#2563EB"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />

            {/* Volatile 1 */}
            <rect
              x="66"
              y="164"
              width="300"
              height="50"
              rx="7"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <text x="80" y="184" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Halogenated Alkane
            </text>
            <text x="86" y="202" fontSize="11.5" fill="#1E40AF">
              &bull; Halothane (CF&#8323;&ndash;CHBrCl)
            </text>

            {/* Volatile 2 */}
            <rect
              x="66"
              y="222"
              width="300"
              height="84"
              rx="7"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <text x="80" y="242" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Halogenated Methyl Ethyl Ethers
            </text>
            <text x="86" y="261" fontSize="11.5" fill="#1E40AF">
              &bull; Isoflurane (CHF&#8322;&ndash;O&ndash;CHCl&ndash;CF&#8323;)
            </text>
            <text x="86" y="278" fontSize="11.5" fill="#1E40AF">
              &bull; Enflurane (CHF&#8322;&ndash;O&ndash;CF&#8322;&ndash;CHClF)
            </text>
            <text x="86" y="295" fontSize="11.5" fill="#1E40AF">
              &bull; Desflurane (CHF&#8322;&ndash;O&ndash;CHCF&#8323;&ndash;F)
            </text>

            {/* Volatile 3 */}
            <rect
              x="66"
              y="314"
              width="300"
              height="48"
              rx="7"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.5"
            />
            <text x="80" y="334" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Fluorinated Methyl Isopropyl Ethers
            </text>
            <text x="86" y="352" fontSize="11.5" fill="#1E40AF">
              &bull; Sevoflurane (CH&#8322;F&ndash;O&ndash;CH[CF&#8323;]&#8322;)
            </text>

            {/* Volatile 4 */}
            <rect
              x="66"
              y="370"
              width="300"
              height="48"
              rx="7"
              fill="#F8FAFC"
              stroke="#93C5FD"
              strokeWidth="1.5"
            />
            <text x="80" y="390" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Halogenated Methyl Ethers (Historical)
            </text>
            <text x="86" y="408" fontSize="11.5" fill="#1E40AF">
              &bull; Methoxyflurane (CHCl&#8322;&ndash;CF&#8322;&ndash;O&ndash;CH&#8323;)
            </text>

            {/* RIGHT COLUMN: GASEOUS AGENTS */}
            <rect
              x="414"
              y="100"
              width="342"
              height="48"
              rx="8"
              fill="#DBEAFE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="585"
              y="121"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              GASEOUS AGENTS (20&deg;C, 1 atm)
            </text>
            <text
              x="585"
              y="138"
              textAnchor="middle"
              fontSize="11.5"
              fontWeight="600"
              fill="#0369A1"
            >
              Administered via gas flowmeters
            </text>

            {/* Gaseous Spine & Connectors */}
            <line x1="432" y1="148" x2="432" y2="262" stroke="#0284C7" strokeWidth="2" />
            <line
              x1="432"
              y1="194"
              x2="452"
              y2="194"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />
            <line
              x1="432"
              y1="262"
              x2="452"
              y2="262"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#inh-class-arrow)"
            />

            {/* Gaseous 1 */}
            <rect
              x="456"
              y="164"
              width="300"
              height="56"
              rx="7"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="470" y="186" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Inorganic Gases
            </text>
            <text x="476" y="206" fontSize="11.5" fill="#0369A1">
              &bull; Nitrous Oxide (N&#8322;O; N&equiv;N=O)
            </text>

            {/* Gaseous 2 */}
            <rect
              x="456"
              y="234"
              width="300"
              height="56"
              rx="7"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.5"
            />
            <text x="470" y="256" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
              Elemental Noble Gases
            </text>
            <text x="476" y="276" fontSize="11.5" fill="#0369A1">
              &bull; Xenon (Xe)
            </text>
          </svg>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="inh-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Structure-Activity Relationships (SAR)
        </h4>
        <p>
          The pharmacodynamic potency, stability, flammability, and metabolic degradation of inhalation agents are dictated by specific chemical substitutions on alkane and ether backbones:
        </p>

        <div className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 395"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Structure-activity relationship diagram comparing halogenation type, halogen atomic weight, hydrogen content, and ether versus alkane linkages for inhalational anaesthetics"
          >
            <defs>
              <marker
                id="inh-sar-arrow"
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
            <rect x="200" y="14" width="480" height="40" rx="8" fill="#1E3A8A" />
            <text
              x="440"
              y="39"
              textAnchor="middle"
              fontSize="14"
              fontWeight="700"
              fill="#FFFFFF"
            >
              HALOGEN &amp; STRUCTURAL FUNCTIONAL RELATIONSHIPS
            </text>

            {/* Branch Connectors */}
            <line x1="440" y1="54" x2="440" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line x1="114" y1="74" x2="766" y2="74" stroke="#1E3A8A" strokeWidth="2.2" />
            <line
              x1="114"
              y1="74"
              x2="114"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-sar-arrow)"
            />
            <line
              x1="331"
              y1="74"
              x2="331"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-sar-arrow)"
            />
            <line
              x1="549"
              y1="74"
              x2="549"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-sar-arrow)"
            />
            <line
              x1="766"
              y1="74"
              x2="766"
              y2="96"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#inh-sar-arrow)"
            />

            {/* Column 1: Halogenation Type */}
            <rect
              x="12"
              y="100"
              width="204"
              height="36"
              rx="7"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text
              x="114"
              y="122"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1E3A8A"
            >
              HALOGENATION TYPE
            </text>
            <rect
              x="12"
              y="142"
              width="204"
              height="238"
              rx="8"
              fill="#F8FAFC"
              stroke="#93C5FD"
              strokeWidth="1.4"
            />
            <text x="23" y="166" fontSize="11.5" fill="#1E3A8A">
              <tspan x="23" dy="0" fontWeight="700">&bull; Fluorination (F):</tspan>
              <tspan x="29" dy="18">- Decreases boiling point</tspan>
              <tspan x="37" dy="15">and raises SVP.</tspan>
              <tspan x="29" dy="20">- Increases chemical</tspan>
              <tspan x="37" dy="15">stability; cuts</tspan>
              <tspan x="37" dy="15">flammability.</tspan>
              <tspan x="29" dy="20">- Decreases blood</tspan>
              <tspan x="37" dy="15">solubility.</tspan>
              <tspan x="29" dy="20">- Reduces metabolic</tspan>
              <tspan x="37" dy="15">degradation &amp; potency.</tspan>
            </text>

            {/* Column 2: Halogen Atomic Weight */}
            <rect
              x="229"
              y="100"
              width="204"
              height="36"
              rx="7"
              fill="#DBEAFE"
              stroke="#2563EB"
              strokeWidth="1.8"
            />
            <text
              x="331"
              y="122"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1E3A8A"
            >
              HALOGEN ATOMIC WEIGHT
            </text>
            <rect
              x="229"
              y="142"
              width="204"
              height="238"
              rx="8"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x="240" y="166" fontSize="11.5" fill="#1E40AF">
              <tspan x="240" dy="0" fontWeight="700">&bull; Cl and Br:</tspan>
              <tspan x="246" dy="18">- Larger atomic weight</tspan>
              <tspan x="254" dy="15">enhances molecular</tspan>
              <tspan x="254" dy="15">polarizability, raising</tspan>
              <tspan x="254" dy="15">potency &amp; oil:gas</tspan>
              <tspan x="254" dy="15">partition coefficient.</tspan>
              <tspan x="246" dy="22">- Introduces chemical</tspan>
              <tspan x="254" dy="15">instability &amp; hepatic</tspan>
              <tspan x="254" dy="15">CYP oxidation (halothane</tspan>
              <tspan x="254" dy="15">20% vs. desflurane 0.02%).</tspan>
            </text>

            {/* Column 3: Hydrogen Content */}
            <rect
              x="447"
              y="100"
              width="204"
              height="36"
              rx="7"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text
              x="549"
              y="122"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1E3A8A"
            >
              HYDROGEN CONTENT
            </text>
            <rect
              x="447"
              y="142"
              width="204"
              height="238"
              rx="8"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <text x="458" y="166" fontSize="11.5" fill="#0369A1">
              <tspan x="458" dy="0" fontWeight="700">&bull; Higher Hydrogen Content:</tspan>
              <tspan x="464" dy="18">Increases potency and</tspan>
              <tspan x="464" dy="16">lipid solubility, but</tspan>
              <tspan x="464" dy="16">drastically raises</tspan>
              <tspan x="464" dy="16">flammability.</tspan>
              <tspan x="458" dy="30" fontWeight="700">&bull; Total Halogenation:</tspan>
              <tspan x="464" dy="18">Eliminates flammability.</tspan>
            </text>

            {/* Column 4: Ether vs. Alkane */}
            <rect
              x="664"
              y="100"
              width="204"
              height="36"
              rx="7"
              fill="#BFDBFE"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text
              x="766"
              y="122"
              textAnchor="middle"
              fontSize="12"
              fontWeight="700"
              fill="#1E3A8A"
            >
              ETHER VS. ALKANE
            </text>
            <rect
              x="664"
              y="142"
              width="204"
              height="238"
              rx="8"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x="675" y="166" fontSize="11.5" fill="#1E3A8A">
              <tspan x="675" dy="0" fontWeight="700">&bull; Ether Linkage (C&ndash;O&ndash;C):</tspan>
              <tspan x="681" dy="18">Greatly reduces cardiac</tspan>
              <tspan x="681" dy="15">sensitization to</tspan>
              <tspan x="681" dy="15">catecholamines (rare</tspan>
              <tspan x="681" dy="15">with iso-/sevoflurane vs.</tspan>
              <tspan x="681" dy="15">halothane).</tspan>
              <tspan x="675" dy="24" fontWeight="700">&bull; Difluoromethyl (&ndash;CHF&#8322;):</tspan>
              <tspan x="681" dy="18">Iso-/en-/desflurane;</tspan>
              <tspan x="681" dy="15">reacts with dry absorbents</tspan>
              <tspan x="681" dy="15">to generate CO.</tspan>
            </text>
          </svg>
        </div>

        <div className="space-y-3">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Specific Chemical Comparisons
          </h5>

          <figure className="my-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 820 562"
              className="w-full max-w-4xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Chemical structures of nitrous oxide, halothane, enflurane, isoflurane, desflurane, and sevoflurane arranged in a two-column comparison grid, with asterisks indicating chiral centres"
            >
              {/* ROW 1 LEFT: N2O */}
              <rect
                x="16"
                y="12"
                width="384"
                height="156"
                rx="10"
                fill="#F8FAFC"
                stroke="#93C5FD"
                strokeWidth="1.5"
              />
              <rect x="16" y="12" width="384" height="32" rx="10" fill="#EFF6FF" />
              <rect x="16" y="34" width="384" height="10" fill="#EFF6FF" />
              <text x="32" y="33" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Nitrous Oxide (N&#8322;O)
              </text>
              <text
                x="384"
                y="33"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#0284C7"
              >
                Inorganic Gas (Achiral)
              </text>

              {/* N2O Resonance Form 1 */}
              <text x="64" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">
                N
              </text>
              <line x1="77" y1="100" x2="108" y2="100" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="77" y1="105" x2="108" y2="105" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="77" y1="110" x2="108" y2="110" stroke="#1D4ED8" strokeWidth="2" />
              <text x="122" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">
                N<tspan dy="-6" fontSize="11">+</tspan>
              </text>
              <line x1="138" y1="105" x2="167" y2="105" stroke="#1D4ED8" strokeWidth="2" />
              <text x="181" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0284C7">
                O<tspan dy="-6" fontSize="12">&minus;</tspan>
              </text>

              {/* Resonance Arrow */}
              <text x="215" y="110" textAnchor="middle" fontSize="16" fontWeight="700" fill="#2563EB">
                &harr;
              </text>

              {/* N2O Resonance Form 2 */}
              <text x="249" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">
                N<tspan dy="-6" fontSize="12">&minus;</tspan>
              </text>
              <line x1="265" y1="102" x2="293" y2="102" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="265" y1="108" x2="293" y2="108" stroke="#1D4ED8" strokeWidth="2" />
              <text x="307" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#1E3A8A">
                N<tspan dy="-6" fontSize="11">+</tspan>
              </text>
              <line x1="324" y1="102" x2="352" y2="102" stroke="#1D4ED8" strokeWidth="2" />
              <line x1="324" y1="108" x2="352" y2="108" stroke="#1D4ED8" strokeWidth="2" />
              <text x="366" y="110" textAnchor="middle" fontSize="15" fontWeight="700" fill="#0284C7">
                O
              </text>

              {/* ROW 1 RIGHT: HALOTHANE */}
              <rect
                x="420"
                y="12"
                width="384"
                height="156"
                rx="10"
                fill="#F8FAFC"
                stroke="#93C5FD"
                strokeWidth="1.5"
              />
              <rect x="420" y="12" width="384" height="32" rx="10" fill="#EFF6FF" />
              <rect x="420" y="34" width="384" height="10" fill="#EFF6FF" />
              <text x="436" y="33" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Halothane
              </text>
              <text
                x="788"
                y="33"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#0284C7"
              >
                Halogenated Alkane
              </text>

              {/* Halothane Backbone: Br(530) - C*(584) - C(638) - F(692), y=104 */}
              <text x="530" y="109" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0369A1">
                Br
              </text>
              <line x1="544" y1="104" x2="570" y2="104" stroke="#1D4ED8" strokeWidth="2" />
              <text x="584" y="109" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C<tspan fill="#0284C7">*</tspan>
              </text>
              <line x1="598" y1="104" x2="624" y2="104" stroke="#1D4ED8" strokeWidth="2" />
              <text x="638" y="109" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="652" y1="104" x2="678" y2="104" stroke="#1D4ED8" strokeWidth="2" />
              <text x="692" y="109" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#2563EB">
                F
              </text>
              {/* Halothane Verticals */}
              <line x1="584" y1="91" x2="584" y2="73" stroke="#1D4ED8" strokeWidth="2" />
              <text x="584" y="67" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369A1">
                Cl
              </text>
              <line x1="584" y1="117" x2="584" y2="135" stroke="#1D4ED8" strokeWidth="2" />
              <text x="584" y="151" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="638" y1="91" x2="638" y2="73" stroke="#1D4ED8" strokeWidth="2" />
              <text x="638" y="67" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="638" y1="117" x2="638" y2="135" stroke="#1D4ED8" strokeWidth="2" />
              <text x="638" y="151" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>

              {/* ROW 2 LEFT: ENFLURANE */}
              <rect
                x="16"
                y="182"
                width="384"
                height="164"
                rx="10"
                fill="#F8FAFC"
                stroke="#60A5FA"
                strokeWidth="1.5"
              />
              <rect x="16" y="182" width="384" height="32" rx="10" fill="#DBEAFE" />
              <rect x="16" y="204" width="384" height="10" fill="#DBEAFE" />
              <text x="32" y="203" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Enflurane
              </text>
              <text
                x="384"
                y="203"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#1D4ED8"
              >
                Methyl Ethyl Ether (Isomer)
              </text>

              {/* Enflurane Backbone: H(88) - C(136) - O(184) - C(232) - C*(280) - F(328), y=278 */}
              <text x="88" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="101" y1="278" x2="123" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="149" y1="278" x2="171" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="184" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0284C7">
                O
              </text>
              <line x1="197" y1="278" x2="219" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="245" y1="278" x2="267" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C<tspan fill="#0284C7">*</tspan>
              </text>
              <line x1="294" y1="278" x2="315" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="328" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#2563EB">
                F
              </text>
              {/* Enflurane Verticals */}
              <line x1="136" y1="265" x2="136" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="136" y1="291" x2="136" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="232" y1="265" x2="232" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="232" y1="291" x2="232" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="280" y1="265" x2="280" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="280" y1="291" x2="280" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369A1">
                Cl
              </text>

              {/* ROW 2 RIGHT: ISOFLURANE */}
              <rect
                x="420"
                y="182"
                width="384"
                height="164"
                rx="10"
                fill="#F8FAFC"
                stroke="#60A5FA"
                strokeWidth="1.5"
              />
              <rect x="420" y="182" width="384" height="32" rx="10" fill="#DBEAFE" />
              <rect x="420" y="204" width="384" height="10" fill="#DBEAFE" />
              <text x="436" y="203" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Isoflurane
              </text>
              <text
                x="788"
                y="203"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#1D4ED8"
              >
                Methyl Ethyl Ether (Isomer)
              </text>

              {/* Isoflurane Backbone: H(492) - C(540) - O(588) - C*(636) - C(684) - F(732), y=278 */}
              <text x="492" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="505" y1="278" x2="527" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="540" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="553" y1="278" x2="575" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="588" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0284C7">
                O
              </text>
              <line x1="601" y1="278" x2="623" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="636" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C<tspan fill="#0284C7">*</tspan>
              </text>
              <line x1="650" y1="278" x2="671" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="684" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="697" y1="278" x2="719" y2="278" stroke="#1D4ED8" strokeWidth="2" />
              <text x="732" y="283" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#2563EB">
                F
              </text>
              {/* Isoflurane Verticals */}
              <line x1="540" y1="265" x2="540" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="540" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="540" y1="291" x2="540" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="540" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="636" y1="265" x2="636" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="636" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="636" y1="291" x2="636" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="636" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#0369A1">
                Cl
              </text>
              <line x1="684" y1="265" x2="684" y2="247" stroke="#1D4ED8" strokeWidth="2" />
              <text x="684" y="241" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="684" y1="291" x2="684" y2="309" stroke="#1D4ED8" strokeWidth="2" />
              <text x="684" y="325" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>

              {/* ROW 3 LEFT: DESFLURANE */}
              <rect
                x="16"
                y="360"
                width="384"
                height="164"
                rx="10"
                fill="#F8FAFC"
                stroke="#38BDF8"
                strokeWidth="1.5"
              />
              <rect x="16" y="360" width="384" height="32" rx="10" fill="#E0F2FE" />
              <rect x="16" y="382" width="384" height="10" fill="#E0F2FE" />
              <text x="32" y="381" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Desflurane
              </text>
              <text
                x="384"
                y="381"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#0369A1"
              >
                Methyl Ethyl Ether (F replaces Cl)
              </text>

              {/* Desflurane Backbone: H(88) - C(136) - O(184) - C*(232) - C(280) - F(328), y=456 */}
              <text x="88" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="101" y1="456" x2="123" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="149" y1="456" x2="171" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="184" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0284C7">
                O
              </text>
              <line x1="197" y1="456" x2="219" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C<tspan fill="#0284C7">*</tspan>
              </text>
              <line x1="246" y1="456" x2="267" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="293" y1="456" x2="315" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="328" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#2563EB">
                F
              </text>
              {/* Desflurane Verticals */}
              <line x1="136" y1="443" x2="136" y2="425" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="419" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="136" y1="469" x2="136" y2="487" stroke="#1D4ED8" strokeWidth="2" />
              <text x="136" y="503" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="232" y1="443" x2="232" y2="425" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="419" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="232" y1="469" x2="232" y2="487" stroke="#1D4ED8" strokeWidth="2" />
              <text x="232" y="503" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="280" y1="443" x2="280" y2="425" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="419" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="280" y1="469" x2="280" y2="487" stroke="#1D4ED8" strokeWidth="2" />
              <text x="280" y="503" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>

              {/* ROW 3 RIGHT: SEVOFLURANE */}
              <rect
                x="420"
                y="360"
                width="384"
                height="164"
                rx="10"
                fill="#F8FAFC"
                stroke="#38BDF8"
                strokeWidth="1.5"
              />
              <rect x="420" y="360" width="384" height="32" rx="10" fill="#E0F2FE" />
              <rect x="420" y="382" width="384" height="10" fill="#E0F2FE" />
              <text x="436" y="381" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                Sevoflurane
              </text>
              <text
                x="788"
                y="381"
                textAnchor="end"
                fontSize="11.5"
                fontWeight="600"
                fill="#0369A1"
              >
                Methyl Isopropyl Ether (Achiral)
              </text>

              {/* Sevoflurane Backbone: H(520) - C(570) - O(620) - C(670) - H(720), y=456 */}
              <text x="520" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="533" y1="456" x2="557" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="570" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="583" y1="456" x2="607" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="620" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#0284C7">
                O
              </text>
              <line x1="633" y1="456" x2="657" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="670" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E3A8A">
                C
              </text>
              <line x1="683" y1="456" x2="707" y2="456" stroke="#1D4ED8" strokeWidth="2" />
              <text x="720" y="461" textAnchor="middle" fontSize="14.5" fontWeight="700" fill="#1E40AF">
                H
              </text>
              {/* Sevoflurane Verticals */}
              <line x1="570" y1="443" x2="570" y2="425" stroke="#1D4ED8" strokeWidth="2" />
              <text x="570" y="419" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                F
              </text>
              <line x1="570" y1="469" x2="570" y2="487" stroke="#1D4ED8" strokeWidth="2" />
              <text x="570" y="503" textAnchor="middle" fontSize="14" fontWeight="700" fill="#1E40AF">
                H
              </text>
              <line x1="670" y1="443" x2="670" y2="425" stroke="#1D4ED8" strokeWidth="2" />
              <text x="670" y="419" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                CF&#8323;
              </text>
              <line x1="670" y1="469" x2="670" y2="487" stroke="#1D4ED8" strokeWidth="2" />
              <text x="670" y="503" textAnchor="middle" fontSize="14" fontWeight="700" fill="#2563EB">
                CF&#8323;
              </text>

              {/* Footer Caption */}
              <text
                x="410"
                y="548"
                textAnchor="middle"
                fontSize="12.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                <tspan fill="#0284C7" fontWeight="700">*</tspan> Denotes a chiral centre (N&#8322;O and sevoflurane are achiral).
              </text>
            </svg>
          </figure>

          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Isoflurane vs. Enflurane (Structural Isomers):</strong> Both share the identical molecular formula (<MathTex tex="\text{C}_3\text{H}_2\text{ClF}_5\text{O}" />; MW 184.5). Isoflurane features a terminal <MathTex tex="-\text{CF}_3" /> on the ethyl group, conferring superior chemical stability, lower hepatic metabolism (0.2% vs. 2%), absence of epileptogenic potential, and lower blood:gas solubility (1.4 vs. 1.9).
            </li>
            <li>
              <strong>Desflurane vs. Isoflurane:</strong> Desflurane is synthesized by substituting a single{' '}
              <strong>fluorine atom for the chlorine atom</strong> on the alpha-ethyl carbon of isoflurane. This fluorination markedly reduces blood solubility (<MathTex tex="\lambda_{\text{b:g}} = 0.42" />) and hepatic metabolism (0.02%), while elevating saturated vapour pressure (<MathTex tex="88.5\text{ kPa / }669\text{ mmHg at }20^\circ\text{C}" />; boiling point <MathTex tex="22.8^\circ\text{C}" />), requiring a specialized heated, pressurized vaporizer (Tec 6).
            </li>
            <li>
              <strong>Sevoflurane:</strong> A bulky, polyfluorinated methyl isopropyl ether (<MathTex tex="\text{C}_4\text{H}_3\text{F}_7\text{O}" />; MW 200) containing seven fluorine atoms. It possesses no asymmetric carbon atoms and is completely{' '}
              <strong>achiral</strong> (unlike isoflurane, desflurane, enflurane, and halothane, which exist as racemic mixtures of optical enantiomers).
            </li>
            <li>
              <strong>Difluoromethyl Group (<MathTex tex="-\text{CHF}_2" />), Carbon Monoxide &amp; Trifluoromethane:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Agents containing a <strong>difluoromethyl (<MathTex tex="-\text{CHF}_2" />) group</strong>—most notably <strong>desflurane</strong>, as well as earlier halogenated ethers like <strong>isoflurane</strong> and <strong>enflurane</strong>—produce <strong>carbon monoxide (<MathTex tex="\text{CO}" />)</strong> in the presence of <strong>dry (desiccated) soda lime</strong>.
                </li>
                <li>
                  <strong>Trifluoromethane (<MathTex tex="\text{CHF}_3" />):</strong> Produced alongside carbon monoxide during the degradation of isoflurane, enflurane, and desflurane, and can <strong>mimic enflurane</strong> (causing false-positive or misidentified agent readings on infrared anaesthetic gas analysers).
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="inh-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Mechanism of Action
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Historical Theories
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Meyer–Overton Hypothesis (Unitary Hypothesis):</strong> Proposed that general anaesthesia occurs when a sufficient number of chemically inert anaesthetic molecules dissolve into hydrophobic neuronal lipid bilayers. A linear correlation exists between anaesthetic potency (<MathTex tex="1/\text{MAC}" />) and lipid solubility (Oil:Gas partition coefficient) across four orders of magnitude.
            </li>
            <li>
              <em>Why Meyer–Overton is Incomplete:</em>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>Stereoisomer Selectivity:</strong> Optical enantiomers display distinct anaesthetic potencies despite having identical oil:gas partition coefficients (e.g., <MathTex tex="S" />-isoflurane is more potent than <MathTex tex="R" />-isoflurane).
                </li>
                <li>
                  <strong>The Cut-off Phenomenon:</strong> In homologous alkane/alcohol series, anaesthetic potency increases with carbon chain length up to a critical point (e.g., <MathTex tex="\text{C}_{13}" /> for alkanes), beyond which anaesthetic activity abruptly disappears despite ever-increasing lipid solubility (molecules become too large to fit the target protein hydrophobic cavity).
                </li>
                <li>
                  <strong>Non-immobilizers:</strong> Polyfluorinated compounds (such as F6, 1,2-dichlorohexafluorocyclobutane) obey the Meyer–Overton lipid solubility prediction but fail to produce immobility or hypnosis.
                </li>
              </ol>
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 700 445"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Graph of log MAC versus log Oil:Gas partition coefficient showing a linear inverse correlation across nitrous oxide, xenon, desflurane, sevoflurane, enflurane, isoflurane, halothane, and methoxyflurane"
            >
              <defs>
                <marker
                  id="meyer-overton-axis-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 Z" fill="#1E3A8A" />
                </marker>
              </defs>

              {/* Header */}
              <text
                x="384"
                y="24"
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="#1E3A8A"
                letterSpacing="0.4"
              >
                LOG MAC VS. LOG OIL:GAS PARTITION COEFFICIENT
              </text>

              {/* Subtle Plot Area Backdrop */}
              <rect
                x="120"
                y="46"
                width="516"
                height="328"
                fill="#F8FAFC"
                rx="4"
              />

              {/* Subtle Blue Reference Grid */}
              <g stroke="#E0F2FE" strokeWidth="1">
                <line x1="120" y1="128" x2="636" y2="128" />
                <line x1="120" y1="210" x2="636" y2="210" />
                <line x1="120" y1="292" x2="636" y2="292" />
                <line x1="249" y1="46" x2="249" y2="374" />
                <line x1="378" y1="46" x2="378" y2="374" />
                <line x1="507" y1="46" x2="507" y2="374" />
              </g>

              {/* Axes with Arrowheads */}
              <line
                x1="120"
                y1="374"
                x2="120"
                y2="42"
                stroke="#1E3A8A"
                strokeWidth="2.2"
                markerEnd="url(#meyer-overton-axis-arrow)"
              />
              <line
                x1="120"
                y1="374"
                x2="646"
                y2="374"
                stroke="#1E3A8A"
                strokeWidth="2.2"
                markerEnd="url(#meyer-overton-axis-arrow)"
              />

              {/* Axis Labels */}
              <text
                x="64"
                y="214"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
              >
                log MAC
              </text>
              <text
                x="384"
                y="412"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
              >
                log Oil:Gas partition coefficient
              </text>

              {/* Meyer-Overton Correlation Line */}
              <line
                x1="155"
                y1="62"
                x2="600"
                y2="354"
                stroke="#0284C7"
                strokeWidth="2.4"
                strokeLinecap="round"
              />

              {/* Data Points & Labels */}
              {/* N2O */}
              <circle
                cx="158"
                cy="48"
                r="6.5"
                fill="#DBEAFE"
                stroke="#1D4ED8"
                strokeWidth="2"
              />
              <text
                x="172"
                y="53"
                textAnchor="start"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
              >
                N&#8322;O
              </text>

              {/* Xe */}
              <circle
                cx="169"
                cy="71"
                r="6.5"
                fill="#93C5FD"
                stroke="#1E40AF"
                strokeWidth="2"
              />
              <text
                x="158"
                y="89"
                textAnchor="end"
                fontSize="14"
                fontWeight="700"
                fill="#1E40AF"
              >
                Xe
              </text>

              {/* Desflurane */}
              <circle
                cx="315"
                cy="118"
                r="6.5"
                fill="#BAE6FD"
                stroke="#0369A1"
                strokeWidth="2"
              />
              <text
                x="329"
                y="123"
                textAnchor="start"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Desflurane
              </text>

              {/* Sevoflurane */}
              <circle
                cx="345"
                cy="172"
                r="6.5"
                fill="#93C5FD"
                stroke="#1D4ED8"
                strokeWidth="2"
              />
              <text
                x="342"
                y="156"
                textAnchor="start"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Sevoflurane
              </text>

              {/* Enflurane */}
              <circle
                cx="366"
                cy="188"
                r="6.5"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="2"
              />
              <text
                x="380"
                y="193"
                textAnchor="start"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Enflurane
              </text>

              {/* Isoflurane */}
              <circle
                cx="345"
                cy="228"
                r="6.5"
                fill="#93C5FD"
                stroke="#1E40AF"
                strokeWidth="2"
              />
              <text
                x="331"
                y="233"
                textAnchor="end"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Isoflurane
              </text>

              {/* Halothane */}
              <circle
                cx="426"
                cy="240"
                r="6.5"
                fill="#60A5FA"
                stroke="#1E3A8A"
                strokeWidth="2"
              />
              <text
                x="440"
                y="245"
                textAnchor="start"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Halothane
              </text>

              {/* Methoxyflurane */}
              <circle
                cx="548"
                cy="334"
                r="6.5"
                fill="#BFDBFE"
                stroke="#1D4ED8"
                strokeWidth="2"
              />
              <text
                x="534"
                y="339"
                textAnchor="end"
                fontSize="14.5"
                fontWeight="600"
                fill="#1E3A8A"
              >
                Methoxyflurane
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Modern Protein Receptor Target Paradigm
          </h5>
          <p>
            Volatile anaesthetics bind directly to{' '}
            <strong>amphiphilic, hydrophobic pockets within discrete transmembrane protein receptors</strong>:
          </p>
          <ol className="list-decimal pl-5 space-y-3">
            <li>
              <strong>Augmentation of Inhibitory Synaptic Conductance:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong><MathTex tex="\mathbf{\text{GABA}_A}" /> Receptors:</strong> All volatile halogenated ethers (isoflurane, sevoflurane, desflurane) allosterically modulate postsynaptic <MathTex tex="\text{GABA}_A" /> receptors (binding cavity on the{' '}
                  <strong><MathTex tex="\alpha" /> and <MathTex tex="\beta" /> subunits</strong>). They{' '}
                  <strong>prolong the open duration of the central ionophore</strong>, accelerating <MathTex tex="\text{Cl}^-" /> influx and causing sustained membrane hyperpolarization.
                </li>
                <li>
                  <strong>Glycine Receptors:</strong> Potentiate strychnine-sensitive glycine receptor chloride channels in the spinal cord motor tracts.
                </li>
                <li>
                  <strong>Two-Pore Domain Potassium Channels (<MathTex tex="\mathbf{\text{K}_{2\text{P}}}" />):</strong> Volatile agents activate{' '}
                  <strong>TREK-1, TREK-2, and TASK-1/3</strong> leak potassium channels, driving <MathTex tex="\text{K}^+" /> efflux, hyperpolarizing neuronal resting membrane potentials, and mediating background CNS suppression and neuroprotection.
                </li>
              </ul>
            </li>
            <li>
              <strong>Inhibition of Excitatory Synaptic Transmission:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>NMDA Receptors:</strong> <strong>Nitrous oxide and Xenon</strong> act predominantly as non-competitive antagonists at the ionotropic <MathTex tex="N" />-methyl-<MathTex tex="D" />-aspartate (NMDA) receptor, blocking the phencyclidine pore and suppressing glutamate-evoked <MathTex tex="\text{Ca}^{2+}" /> and <MathTex tex="\text{Na}^+" /> influx. Volatile ethers exert modest, concentration-dependent NMDA inhibition.
                </li>
                <li>
                  <strong>Neuronal Nicotinic Acetylcholine Receptors (<MathTex tex="\text{nAChR}" />):</strong> Volatile agents inhibit central <MathTex tex="\alpha_4\beta_2" /> nicotinic receptors at low, sub-anaesthetic concentrations, contributing to analgesia and amnesia.
                </li>
                <li>
                  <strong>Presynaptic Neurotransmitter Release:</strong> Inhibit presynaptic voltage-gated sodium and L-type calcium channels, suppressing the exocytosis of glutamate, 5-HT, and substance P.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Anatomical Substrates of Anaesthetic Components
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Immobility (MAC definition):</strong> Mediated at the{' '}
              <strong>spinal cord</strong> (cervical and lumbar ventral horns). Transverse spinal cord transection does not alter MAC.
            </li>
            <li>
              <strong>Hypnosis / Unconsciousness:</strong> Mediated at the{' '}
              <strong>thalamus (ventrobasal complex)</strong> and{' '}
              <strong>ascending reticular activating system (ARAS)</strong>, disrupting cortical sensory integration.
            </li>
            <li>
              <strong>Amnesia:</strong> Mediated via depression of synaptic plasticity within the{' '}
              <strong>hippocampus</strong> and <strong>amygdala</strong>.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="inh-sec-6" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Factors Affecting Pharmacokinetics
        </h4>
        <p>
          The rate of rise of alveolar concentration (<MathTex tex="\mathbf{F_A}" />) relative to inspired concentration (<MathTex tex="\mathbf{F_I}" />) dictates the speed of induction. It reflects the mathematical equilibrium:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
          <MathTex tex="\text{Rate of } F_A \text{ Rise} = \text{Delivery (Input to Alveoli)} - \text{Uptake (Loss from Alveoli into Blood)}" display />
        </div>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 760 440"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="FA over FI wash-in curves over 40 minutes comparing nitrous oxide, desflurane, sevoflurane, isoflurane, and halothane"
          >
            <defs>
              <marker
                id="fa-fi-axis-arrow"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="7"
                markerHeight="7"
                orient="auto"
              >
                <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            {/* Title */}
            <text
              x="350"
              y="26"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
              letterSpacing="0.4"
            >
              THE FA / FI WASH-IN PROFILE OVER TIME
            </text>

            {/* Plot Area Backdrop */}
            <rect x="96" y="65" width="460" height="300" fill="#F8FAFC" rx="4" />

            {/* Reference Gridlines */}
            <g stroke="#E0F2FE" strokeWidth="1">
              <line x1="96" y1="125" x2="556" y2="125" />
              <line x1="96" y1="185" x2="556" y2="185" />
              <line x1="96" y1="245" x2="556" y2="245" />
              <line x1="96" y1="305" x2="556" y2="305" />
              <line x1="211" y1="65" x2="211" y2="365" />
              <line x1="326" y1="65" x2="326" y2="365" />
              <line x1="441" y1="65" x2="441" y2="365" />
              <line x1="556" y1="65" x2="556" y2="365" />
            </g>

            {/* Asymptote FA/FI = 1.0 */}
            <line
              x1="96"
              y1="65"
              x2="556"
              y2="65"
              stroke="#93C5FD"
              strokeWidth="1.5"
              strokeDasharray="5 4"
            />

            {/* Axes */}
            <line
              x1="96"
              y1="365"
              x2="96"
              y2="42"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#fa-fi-axis-arrow)"
            />
            <line
              x1="96"
              y1="365"
              x2="585"
              y2="365"
              stroke="#1E3A8A"
              strokeWidth="2.2"
              markerEnd="url(#fa-fi-axis-arrow)"
            />

            {/* Y-Axis Ticks & Labels */}
            <g stroke="#1E3A8A" strokeWidth="1.4">
              <line x1="91" y1="65" x2="96" y2="65" />
              <line x1="91" y1="125" x2="96" y2="125" />
              <line x1="91" y1="185" x2="96" y2="185" />
              <line x1="91" y1="245" x2="96" y2="245" />
              <line x1="91" y1="305" x2="96" y2="305" />
            </g>
            <g fontSize="12.5" fontWeight="600" fill="#1E3A8A" textAnchor="end">
              <text x="84" y="69">1.0</text>
              <text x="84" y="129">0.8</text>
              <text x="84" y="189">0.6</text>
              <text x="84" y="249">0.4</text>
              <text x="84" y="309">0.2</text>
              <text x="84" y="369">0</text>
            </g>

            {/* X-Axis Ticks & Labels */}
            <g stroke="#1E3A8A" strokeWidth="1.4">
              <line x1="211" y1="365" x2="211" y2="371" />
              <line x1="326" y1="365" x2="326" y2="371" />
              <line x1="441" y1="365" x2="441" y2="371" />
              <line x1="556" y1="365" x2="556" y2="371" />
            </g>
            <g fontSize="12.5" fontWeight="600" fill="#1E3A8A" textAnchor="middle">
              <text x="96" y="388">0</text>
              <text x="211" y="388">10</text>
              <text x="326" y="388">20</text>
              <text x="441" y="388">30</text>
              <text x="556" y="388">40</text>
            </g>

            {/* Axis Titles */}
            <text
              x="32"
              y="215"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#1E3A8A"
              transform="rotate(-90 32 215)"
            >
              FA / FI
            </text>
            <text
              x="326"
              y="420"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              Time (min)
            </text>

            {/* Wash-In Curves */}
            {/* 1. N2O (0.47) */}
            <path
              d="M 96 365 C 110 210, 128 138, 175 112 C 245 84, 385 75, 556 71"
              fill="none"
              stroke="#1E3A8A"
              strokeWidth="2.8"
              strokeLinecap="round"
            />
            <circle cx="556" cy="71" r="4" fill="#1E3A8A" />
            <text
              x="570"
              y="75"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              N&#8322;O (0.47)
            </text>

            {/* 2. Desflurane (0.42) */}
            <path
              d="M 96 365 C 112 240, 134 166, 188 134 C 260 107, 395 99, 556 95"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="2.5"
              strokeDasharray="7 4"
              strokeLinecap="round"
            />
            <circle cx="556" cy="95" r="4" fill="#1D4ED8" />
            <text
              x="570"
              y="99"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="#1D4ED8"
            >
              Desflurane (0.42)
            </text>

            {/* 3. Sevoflurane (0.69) */}
            <path
              d="M 96 365 C 116 268, 142 204, 198 173 C 270 144, 400 129, 556 122"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.5"
              strokeLinecap="round"
            />
            <circle cx="556" cy="122" r="4" fill="#0284C7" />
            <text
              x="570"
              y="126"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="#0284C7"
            >
              Sevoflurane (0.69)
            </text>

            {/* 4. Isoflurane (1.40) */}
            <path
              d="M 96 365 C 120 302, 148 254, 211 228 C 295 198, 415 182, 556 173"
              fill="none"
              stroke="#3B82F6"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="556" cy="173" r="4" fill="#3B82F6" />
            <text
              x="570"
              y="177"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="#2563EB"
            >
              Isoflurane (1.40)
            </text>

            {/* 5. Halothane (2.50) */}
            <path
              d="M 96 365 C 124 324, 156 292, 220 271 C 308 245, 425 230, 556 221"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <circle cx="556" cy="221" r="4" fill="#60A5FA" />
            <text
              x="570"
              y="225"
              textAnchor="start"
              fontSize="13.5"
              fontWeight="700"
              fill="#0369A1"
            >
              Halothane (2.50)
            </text>

            {/* Annotation Box Inside Lower-Right Plot Area */}
            <rect
              x="306"
              y="282"
              width="236"
              height="64"
              rx="8"
              fill="#EFF6FF"
              stroke="#93C5FD"
              strokeWidth="1.4"
            />
            <text x="320" y="303" fontSize="11.5" fontWeight="700" fill="#1E3A8A">
              Values in parentheses = &lambda; b:g
            </text>
            <text x="320" y="321" fontSize="11" fontWeight="500" fill="#1E40AF">
              N&#8322;O rises fastest despite &lambda; 0.47 &gt; 0.42
            </text>
            <text x="320" y="336" fontSize="11" fontWeight="500" fill="#1E40AF">
              via the Concentration Effect.
            </text>
          </svg>
        </div>

        <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
          <p className="text-sm font-bold text-[#D59F0F]">
            Mnemonic &mdash; Wash-In Order (Fastest to Slowest <MathTex tex="F_A/F_I" /> Rise): &ldquo;No Doctor Sleeps In Hospital&rdquo;
          </p>
          <ul className="list-disc pl-5 space-y-1.5 text-sm">
            <li>
              <strong>N</strong>o &rarr; <strong>N&#8322;O</strong> (<MathTex tex="\lambda_{\text{b:g}} = 0.47" />)
            </li>
            <li>
              <strong>D</strong>octor &rarr; <strong>Desflurane</strong> (<MathTex tex="\lambda_{\text{b:g}} = 0.42" />)
            </li>
            <li>
              <strong>S</strong>leeps &rarr; <strong>Sevoflurane</strong> (<MathTex tex="\lambda_{\text{b:g}} = 0.69" />)
            </li>
            <li>
              <strong>I</strong>n &rarr; <strong>Isoflurane</strong> (<MathTex tex="\lambda_{\text{b:g}} = 1.40" />)
            </li>
            <li>
              <strong>H</strong>ospital &rarr; <strong>Halothane</strong> (<MathTex tex="\lambda_{\text{b:g}} = 2.50" />)
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Factors Determining Delivery (Input to Alveoli)
          </h5>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Inspired Concentration (<MathTex tex="\mathbf{F_I}" />) &amp; The Overpressuring Technique:</strong> Setting a delivered concentration significantly higher than the target alveolar concentration accelerates the rise in <MathTex tex="F_A" /> (analogous to an IV loading dose).
            </li>
            <li>
              <strong>Fresh Gas Flow (FGF) &amp; Circuit Volume:</strong> Higher FGF rates flush circuit volume more rapidly, minimizing circuit wash-in delay.
            </li>
            <li>
              <strong>Alveolar Minute Ventilation (<MathTex tex="\mathbf{\dot{V}_A}" />):</strong> Increased <MathTex tex="\dot{V}_A" /> increases the rate of anaesthetic delivery.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Solubility Interaction:</em>{' '}
                  <strong>Ventilation changes have a profound effect on soluble agents (isoflurane, halothane)</strong>, rapidly replenishing the large volume taken up by blood. In contrast, ventilation changes have{' '}
                  <strong>minimal effect on insoluble agents (desflurane, sevoflurane)</strong> because their blood uptake is already negligible.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Factors Determining Uptake (Loss from Alveoli into Pulmonary Capillary Blood)
          </h5>
          <p>Uptake is defined by the Fick equation:</p>
          <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
            <MathTex tex="\mathbf{\text{Uptake} = \lambda_{\text{b:g}} \times \dot{Q} \times (P_A - P_{\bar{v}})}" display />
          </div>
          <ol className="list-decimal pl-5 space-y-2.5">
            <li>
              <strong>Blood:Gas Partition Coefficient (<MathTex tex="\mathbf{\lambda_{\text{b:g}}}" />):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Definition:</em> The ratio of the concentration of an anaesthetic in blood relative to its concentration in gas, when both phases are of equal volume and in partial pressure equilibrium at <MathTex tex="37^\circ\text{C}" />.
                </li>
                <li>
                  <em>The Inactive Blood Reservoir:</em> Blood acts as a{' '}
                  <strong>pharmacologically inactive reservoir</strong>. A{' '}
                  <strong>highly soluble agent (halothane 2.5, isoflurane 1.4)</strong> dissolves extensively in blood; large numbers of molecules enter blood without exerting a partial pressure, slowing the rise of <MathTex tex="P_A" /> and delaying induction. Conversely,{' '}
                  <strong>poorly soluble agents (desflurane 0.42, sevoflurane 0.69)</strong> dissolve minimally; blood quickly saturates, driving a rapid rise in <MathTex tex="P_A" /> and <MathTex tex="P_{\text{brain}}" />.
                </li>
              </ul>
            </li>
            <li>
              <strong>Cardiac Output (<MathTex tex="\mathbf{\dot{Q}}" />):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Increased cardiac output increases blood flow through pulmonary capillaries, clearing more anaesthetic molecules per unit time and{' '}
                  <strong>slowing the rise of <MathTex tex="\mathbf{F_A/F_I}" /></strong> (delaying induction).
                </li>
                <li>
                  <em>Solubility Interaction:</em>{' '}
                  <strong>Cardiac output variations significantly impact soluble agents</strong> (high blood uptake is further exaggerated by high cardiac output), while{' '}
                  <strong>insoluble agents are largely unaffected</strong>.
                </li>
              </ul>
            </li>
            <li>
              <strong>Alveolar-to-Mixed Venous Partial Pressure Difference (<MathTex tex="\mathbf{P_A - P_{\bar{v}}}" />):</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  Reflects tissue uptake into the three classic compartments:
                  <ul className="list-disc pl-5 mt-1 space-y-1">
                    <li>
                      <em>Vessel-Rich Group (VRG):</em> Brain, heart, liver, kidney (9% body mass, receives 75% of CO; saturates within 5–15 minutes).
                    </li>
                    <li>
                      <em>Muscle Group (MG):</em> Skin, muscle (50% body mass, receives 19% of CO; takes hours to saturate).
                    </li>
                    <li>
                      <em>Fat Group (FG):</em> Adipose tissue (20% body mass, receives 6% of CO; acts as a slow sink due to high tissue:blood solubility).
                    </li>
                  </ul>
                </li>
                <li>
                  As tissues saturate, venous blood returning to the lungs carries a higher partial pressure (<MathTex tex="P_{\bar{v}}" />), narrowing <MathTex tex="(P_A - P_{\bar{v}})" />, reducing uptake, and accelerating the final rise of <MathTex tex="F_A/F_I" />.
                </li>
              </ul>
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. The Concentration Effect &amp; Second Gas Effect
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Concentration Effect:</strong> When an agent (primarily <MathTex tex="\text{N}_2\text{O}" />) is administered in high concentrations (<MathTex tex="\ge 50\%" />), large volumes are rapidly absorbed from the alveoli into pulmonary capillary blood. This creates two physiological consequences:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1">
                <li>
                  <em>Concentrating Effect:</em> Shrinkage of alveolar gas volume concentrates the remaining gas molecules.
                </li>
                <li>
                  <em>Tracheal In-flow (Augmentation):</em> The volume reduction generates negative intra-alveolar pressure, drawing in fresh inspired gas and accelerating the rise of <MathTex tex="F_A/F_I" />.
                </li>
              </ol>
            </li>
            <li>
              <strong>The Second Gas Effect:</strong> When a low-concentration volatile agent (e.g., 2% sevoflurane) is co-administered with a high concentration of a rapidly absorbed gas (e.g., 70% <MathTex tex="\text{N}_2\text{O}" />), the rapid uptake of <MathTex tex="\text{N}_2\text{O}" /> concentrates the volatile agent in the alveolus and augments total inspired gas inflow,{' '}
              <strong>accelerating the onset of the volatile agent</strong>.

              <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
                <svg
                  viewBox="0 0 680 430"
                  className="w-full max-w-2xl h-auto block font-sans not-italic"
                  style={{ fontStyle: 'normal' }}
                  role="img"
                  aria-label="Epstein et al. graph showing higher FA over FI rise for 70 percent versus 10 percent nitrous oxide (concentration effect) and accelerated FA over FI rise for 0.5 percent halothane with 70 percent nitrous oxide versus 10 percent nitrous oxide (second gas effect)"
                >
                  {/* Title */}
                  <text
                    x="340"
                    y="24"
                    textAnchor="middle"
                    fontSize="13.5"
                    fontWeight="700"
                    fill="#1E3A8A"
                    letterSpacing="0.4"
                  >
                    CONCENTRATION EFFECT &amp; SECOND GAS EFFECT (FA / FI OVER TIME)
                  </text>

                  {/* Plot Backdrop */}
                  <rect x="110" y="50" width="380" height="310" fill="#F8FAFC" rx="4" />

                  {/* Subtle Blue Reference Grid */}
                  <g stroke="#E0F2FE" strokeWidth="1">
                    <line x1="110" y1="50" x2="490" y2="50" />
                    <line x1="110" y1="112" x2="490" y2="112" />
                    <line x1="110" y1="174" x2="490" y2="174" />
                    <line x1="110" y1="236" x2="490" y2="236" />
                    <line x1="110" y1="298" x2="490" y2="298" />
                    <line x1="180" y1="50" x2="180" y2="360" />
                    <line x1="250" y1="50" x2="250" y2="360" />
                    <line x1="320" y1="50" x2="320" y2="360" />
                    <line x1="390" y1="50" x2="390" y2="360" />
                    <line x1="460" y1="50" x2="460" y2="360" />
                  </g>

                  {/* Axes */}
                  <line x1="110" y1="48" x2="110" y2="360" stroke="#1E3A8A" strokeWidth="2.2" />
                  <line x1="110" y1="360" x2="496" y2="360" stroke="#1E3A8A" strokeWidth="2.2" />

                  {/* Y-Axis Ticks & Labels */}
                  <g stroke="#1E3A8A" strokeWidth="1.5">
                    <line x1="110" y1="50" x2="116" y2="50" />
                    <line x1="110" y1="112" x2="116" y2="112" />
                    <line x1="110" y1="174" x2="116" y2="174" />
                    <line x1="110" y1="236" x2="116" y2="236" />
                    <line x1="110" y1="298" x2="116" y2="298" />
                  </g>
                  <g fontSize="13.5" fontWeight="600" fill="#1E3A8A" textAnchor="end">
                    <text x="98" y="55">1.0</text>
                    <text x="98" y="117">0.8</text>
                    <text x="98" y="179">0.6</text>
                    <text x="98" y="241">0.4</text>
                    <text x="98" y="303">0.2</text>
                  </g>

                  {/* X-Axis Ticks & Labels */}
                  <g stroke="#1E3A8A" strokeWidth="1.5">
                    <line x1="180" y1="354" x2="180" y2="360" />
                    <line x1="250" y1="354" x2="250" y2="360" />
                    <line x1="320" y1="354" x2="320" y2="360" />
                    <line x1="390" y1="354" x2="390" y2="360" />
                    <line x1="460" y1="354" x2="460" y2="360" />
                  </g>
                  <g fontSize="13.5" fontWeight="600" fill="#1E3A8A" textAnchor="middle">
                    <text x="180" y="382">1</text>
                    <text x="250" y="382">2</text>
                    <text x="320" y="382">3</text>
                    <text x="390" y="382">4</text>
                    <text x="460" y="382">5</text>
                  </g>

                  {/* Axis Titles */}
                  <text
                    x="38"
                    y="205"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#1E3A8A"
                    transform="rotate(-90 38 205)"
                  >
                    FA / FI
                  </text>
                  <text
                    x="303"
                    y="412"
                    textAnchor="middle"
                    fontSize="15"
                    fontWeight="700"
                    fill="#1E3A8A"
                  >
                    Minutes
                  </text>

                  {/* Curve 1: 70% N2O */}
                  <path
                    d="M 180 93.4 C 202 82, 227 74.5, 250 70.2 C 273 65.9, 297 64.2, 320 63.0 C 343 61.8, 367 60.5, 390 59.9 C 413 59.3, 437 58.3, 460 57.8"
                    fill="none"
                    stroke="#1E3A8A"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <g fill="#1E3A8A">
                    <circle cx="180" cy="93.4" r="3.8" />
                    <circle cx="250" cy="70.2" r="3.8" />
                    <circle cx="320" cy="63.0" r="3.8" />
                    <circle cx="390" cy="59.9" r="3.8" />
                    <circle cx="460" cy="57.8" r="3.8" />
                  </g>
                  <text x="476" y="59" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
                    70% N&#8322;O
                  </text>

                  {/* Curve 2: 10% N2O */}
                  <path
                    d="M 180 124.4 C 202 110, 227 99, 250 93.4 C 273 87.8, 297 83.6, 320 81.0 C 343 78.4, 367 76.2, 390 74.8 C 413 73.4, 437 72.8, 460 72.3"
                    fill="none"
                    stroke="#0284C7"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <g fill="#0284C7">
                    <circle cx="180" cy="124.4" r="3.8" />
                    <circle cx="250" cy="93.4" r="3.8" />
                    <circle cx="320" cy="81.0" r="3.8" />
                    <circle cx="390" cy="74.8" r="3.8" />
                    <circle cx="460" cy="72.3" r="3.8" />
                  </g>
                  <text x="476" y="81" fontSize="13.5" fontWeight="700" fill="#0284C7">
                    10% N&#8322;O
                  </text>

                  {/* Curve 3: 0.5% Halothane (70% N2O) */}
                  <path
                    d="M 145 265.4 C 156 258, 168 250, 180 245.3 C 203 236, 227 232.5, 250 229.8 C 273 227, 297 223, 320 220.5 C 343 218, 367 216, 390 214.3 C 413 212.5, 437 210.5, 460 208.7"
                    fill="none"
                    stroke="#1D4ED8"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <g fill="#1D4ED8">
                    <circle cx="145" cy="265.4" r="3.8" />
                    <circle cx="180" cy="245.3" r="3.8" />
                    <circle cx="250" cy="229.8" r="3.8" />
                    <circle cx="320" cy="220.5" r="3.8" />
                    <circle cx="390" cy="214.3" r="3.8" />
                    <circle cx="460" cy="208.7" r="3.8" />
                  </g>
                  <text x="476" y="196" fontSize="13" fontWeight="700" fill="#1D4ED8">
                    0.5% Halothane
                  </text>
                  <text x="476" y="212" fontSize="12.5" fontWeight="600" fill="#1D4ED8">
                    (70% N&#8322;O)
                  </text>

                  {/* Curve 4: 0.5% Halothane (10% N2O) */}
                  <path
                    d="M 145 280.0 C 156 274, 168 268.5, 180 263.3 C 203 254, 227 248.5, 250 244.7 C 273 240.9, 297 235.8, 320 232.3 C 343 228.8, 367 226, 390 223.6 C 413 221.2, 437 219.2, 460 217.4"
                    fill="none"
                    stroke="#60A5FA"
                    strokeWidth="2.4"
                    strokeLinecap="round"
                  />
                  <g fill="#3B82F6">
                    <circle cx="145" cy="280.0" r="3.8" />
                    <circle cx="180" cy="263.3" r="3.8" />
                    <circle cx="250" cy="244.7" r="3.8" />
                    <circle cx="320" cy="232.3" r="3.8" />
                    <circle cx="390" cy="223.6" r="3.8" />
                    <circle cx="460" cy="217.4" r="3.8" />
                  </g>
                  <text x="476" y="242" fontSize="13" fontWeight="700" fill="#2563EB">
                    0.5% Halothane
                  </text>
                  <text x="476" y="258" fontSize="12.5" fontWeight="600" fill="#2563EB">
                    (10% N&#8322;O)
                  </text>
                </svg>

                <figcaption className="mt-3 text-xs sm:text-sm text-[#1E3A8A] text-center max-w-2xl leading-relaxed not-italic">
                  <strong>Concentration &amp; Second Gas Effects:</strong> Administering 70% N&#8322;O accelerates its own alveolar rise compared with 10% N&#8322;O (concentration effect) and simultaneously speeds the rise of co-administered 0.5% halothane toward inspired concentration (second gas effect; adapted from Epstein et al., 1964).
                </figcaption>
              </figure>
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
            <p className="text-sm font-bold text-[#D59F0F]">
              Clinical Tip &mdash; The Single Breath Induction Technique
            </p>
            <p className="text-sm">
              The single breath induction is a specialized technique that exploits the pharmacokinetic principle of the <strong>&ldquo;overpressure&rdquo; effect</strong> (alongside low blood solubility and the second gas effect):
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                <strong>The Technique:</strong> The breathing circuit is pre-filled with a highly concentrated, non-pungent volatile agent (e.g., <strong>7% to 8% sevoflurane</strong>), often combined with <strong>66% nitrous oxide (<MathTex tex="\text{N}_2\text{O}" />)</strong>. The patient is instructed to exhale maximally to residual volume, then take a single vital capacity breath from the circuit and hold it.
              </li>
              <li>
                <strong>The Mechanism:</strong> A massive concentration gradient is immediately established between the alveoli and the pulmonary capillary blood. Because sevoflurane and nitrous oxide have extremely low blood:gas partition coefficients (<MathTex tex="0.69" /> and <MathTex tex="0.46" />, respectively), the alveolar partial pressure rapidly equilibrates with the brain.
              </li>
              <li>
                <strong>The Result:</strong> This technique yields a loss of the eyelash reflex within seconds, providing an onset speed that closely rivals that of intravenous induction.
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="inh-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Minimum Alveolar Concentration (MAC)
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition
          </h5>
          <p>
            <strong>Minimum Alveolar Concentration (MAC)</strong> is defined as the steady-state alveolar concentration of an inhalational agent, at 1 atmosphere (<MathTex tex="101.325\text{ kPa / }760\text{ mmHg}" />), in 100% oxygen, that prevents purposeful skeletal muscle movement in 50% of subjects exposed to a standard supramaximal noxious stimulus (a <MathTex tex="1\text{-cm}" /> surgical skin incision).
          </p>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <em>Key Pharmacological Insights:</em>
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  MAC is an <strong><MathTex tex="\mathbf{\text{ED}_{50}}" /></strong> on a quantal, cumulative log dose-response curve where the binary endpoint is non-movement.
                </li>
                <li>
                  The slope of the inhalational dose-response curve is exceptionally steep;{' '}
                  <strong>
                    <MathTex tex="\mathbf{1.2\text{ to }1.3\text{ MAC}}" /> corresponds to the <MathTex tex="\mathbf{\text{ED}_{95}}" />
                  </strong>
                  , at which 95% of patients will not move.
                </li>
                <li>
                  <strong>MAC is Additive:</strong> Co-administering 0.5 MAC <MathTex tex="\text{N}_2\text{O}" /> (53%) and 0.5 MAC sevoflurane (1.0%) yields a cumulative depth of 1.0 MAC.
                </li>
              </ul>
            </li>
          </ul>

          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 700 440"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Steep quantal log concentration-response sigmoid curve for inhalational anaesthetics showing MAC-awake at 0.3 to 0.5 MAC, ED50 at 1.0 MAC (50 percent immobile), and ED95 at 1.2 to 1.3 MAC (95 percent immobile)"
            >
              <defs>
                <marker
                  id="mac-dose-axis-arrow"
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="7"
                  markerHeight="7"
                  orient="auto"
                >
                  <path d="M 0 1.2 L 9 5 L 0 8.8 L 2.2 5 Z" fill="#1E3A8A" />
                </marker>
              </defs>

              {/* Title */}
              <text
                x="355"
                y="26"
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="#1E3A8A"
                letterSpacing="0.4"
              >
                LOG CONCENTRATION&ndash;RESPONSE RELATIONSHIP (INHALATIONAL AGENTS)
              </text>

              {/* Plot Area Backdrop */}
              <rect x="104" y="50" width="470" height="305" fill="#F8FAFC" rx="4" />

              {/* Subtle Blue Horizontal Gridlines */}
              <g stroke="#E0F2FE" strokeWidth="1">
                <line x1="104" y1="50" x2="574" y2="50" />
                <line x1="104" y1="126.25" x2="574" y2="126.25" />
                <line x1="104" y1="202.5" x2="574" y2="202.5" />
                <line x1="104" y1="278.75" x2="574" y2="278.75" />
              </g>

              {/* Axes */}
              <line
                x1="104"
                y1="355"
                x2="104"
                y2="36"
                stroke="#1E3A8A"
                strokeWidth="2.2"
                markerEnd="url(#mac-dose-axis-arrow)"
              />
              <line
                x1="104"
                y1="355"
                x2="594"
                y2="355"
                stroke="#1E3A8A"
                strokeWidth="2.2"
                markerEnd="url(#mac-dose-axis-arrow)"
              />

              {/* Y-Axis Ticks & Labels */}
              <g stroke="#1E3A8A" strokeWidth="1.4">
                <line x1="98" y1="50" x2="104" y2="50" />
                <line x1="98" y1="65.25" x2="104" y2="65.25" />
                <line x1="98" y1="202.5" x2="104" y2="202.5" />
                <line x1="98" y1="355" x2="104" y2="355" />
              </g>
              <g fontSize="12.5" fontWeight="600" fill="#1E3A8A" textAnchor="end">
                <text x="92" y="52">100%</text>
                <text x="92" y="71" fontSize="11.5" fill="#0284C7">95%</text>
                <text x="92" y="207">50%</text>
                <text x="92" y="359">0%</text>
              </g>

              {/* Y-Axis Title */}
              <text
                x="32"
                y="202"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
                transform="rotate(-90 32 202)"
              >
                % Immobile
              </text>

              {/* X-Axis Title */}
              <text
                x="339"
                y="424"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
              >
                Alveolar Concentration (Log Scale · vol% / kPa / MAC)
              </text>

              {/* Reference Drop Lines */}
              {/* ED95 (1.3 MAC, 95%) */}
              <line
                x1="104"
                y1="65.25"
                x2="420"
                y2="65.25"
                stroke="#0284C7"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
              <line
                x1="420"
                y1="65.25"
                x2="420"
                y2="355"
                stroke="#0284C7"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />

              {/* ED50 (1.0 MAC, 50%) */}
              <line
                x1="104"
                y1="202.5"
                x2="345"
                y2="202.5"
                stroke="#1D4ED8"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />
              <line
                x1="345"
                y1="202.5"
                x2="345"
                y2="355"
                stroke="#1D4ED8"
                strokeWidth="1.6"
                strokeDasharray="5 4"
              />

              {/* MAC-awake (0.3-0.5 MAC) */}
              <line
                x1="205"
                y1="328"
                x2="205"
                y2="355"
                stroke="#3B82F6"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Steep Sigmoidal Dose-Response Curve */}
              <path
                d="M 125 352 C 155 351, 182 343, 205 328 C 237 307, 308 267, 345 202.5 C 375 150, 392 88, 420 65.25 C 448 54, 492 51, 550 50.5"
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Landmark Points */}
              {/* MAC-awake */}
              <circle
                cx="205"
                cy="328"
                r="6"
                fill="#DBEAFE"
                stroke="#2563EB"
                strokeWidth="2.2"
              />
              <rect
                x="118"
                y="266"
                width="138"
                height="44"
                rx="7"
                fill="#EFF6FF"
                stroke="#93C5FD"
                strokeWidth="1.3"
              />
              <text x="187" y="284" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E40AF">
                MAC-awake
              </text>
              <text x="187" y="301" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#2563EB">
                (0.3&ndash;0.5 MAC)
              </text>

              {/* ED50 */}
              <circle
                cx="345"
                cy="202.5"
                r="6.5"
                fill="#93C5FD"
                stroke="#1D4ED8"
                strokeWidth="2.4"
              />
              <rect
                x="194"
                y="162"
                width="124"
                height="34"
                rx="7"
                fill="#EFF6FF"
                stroke="#60A5FA"
                strokeWidth="1.3"
              />
              <text x="256" y="183" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1E3A8A">
                ED&#8325;&#8320; (1.0 MAC)
              </text>

              {/* ED95 */}
              <circle
                cx="420"
                cy="65.25"
                r="6.5"
                fill="#BAE6FD"
                stroke="#0284C7"
                strokeWidth="2.4"
              />
              <rect
                x="434"
                y="74"
                width="134"
                height="44"
                rx="7"
                fill="#E0F2FE"
                stroke="#38BDF8"
                strokeWidth="1.3"
              />
              <text x="501" y="93" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0369A1">
                ED&#8329;&#8325;
              </text>
              <text x="501" y="109" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0284C7">
                (1.2&ndash;1.3 MAC)
              </text>

              {/* X-Axis Landmark Ticks */}
              <g fontSize="12" fontWeight="700" textAnchor="middle">
                <text x="205" y="376" fill="#2563EB">MAC-awake</text>
                <text x="205" y="392" fontSize="11" fontWeight="600" fill="#3B82F6">(0.3&ndash;0.5)</text>

                <text x="345" y="376" fill="#1D4ED8">1.0 MAC</text>
                <text x="345" y="392" fontSize="11" fontWeight="600" fill="#1E40AF">(ED&#8325;&#8320;)</text>

                <text x="420" y="376" fill="#0284C7">1.3 MAC</text>
                <text x="420" y="392" fontSize="11" fontWeight="600" fill="#0369A1">(ED&#8329;&#8325;)</text>
              </g>

              {/* Key Teaching Callout */}
              <rect
                x="438"
                y="230"
                width="242"
                height="86"
                rx="9"
                fill="#EFF6FF"
                stroke="#93C5FD"
                strokeWidth="1.5"
              />
              <text x="454" y="254" fontSize="12" fontWeight="700" fill="#1E3A8A">
                Exceptionally Steep Slope
              </text>
              <text x="454" y="274" fontSize="11.5" fontWeight="500" fill="#1E40AF">
                Only a small increment (+0.2 to +0.3 MAC)
              </text>
              <text x="454" y="291" fontSize="11.5" fontWeight="500" fill="#1E40AF">
                raises immobility from 50% (ED&#8325;&#8320;)
              </text>
              <text x="454" y="308" fontSize="11.5" fontWeight="500" fill="#1E40AF">
                to 95% (ED&#8329;&#8325;).
              </text>
            </svg>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Related Clinical MAC Subtypes
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{amnesia}}}" />:</strong> The alveolar concentration required to cause loss of memory formation and prevent explicit recall (<MathTex tex="\approx \mathbf{0.06\text{ to }0.3\text{ MAC}}" />).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{awake}}}" />:</strong> The alveolar concentration at which 50% of patients regain consciousness (open their eyes or respond appropriately to verbal commands) during emergence (<MathTex tex="\approx \mathbf{0.3\text{ to }0.6\text{ MAC}}" />, typically <MathTex tex="0.3\text{–}0.5\text{ MAC}" />; higher for <MathTex tex="\text{N}_2\text{O}" /> at <MathTex tex="\sim 0.65\text{ MAC}" />).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{unawake}}}" />:</strong> The alveolar concentration causing loss of verbal communication during induction; considered higher than <MathTex tex="\text{MAC}_{\text{awake}}" /> (<MathTex tex="\approx \mathbf{0.5\text{ MAC}}" />).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{painful stimuli}}}" /> (Standard MAC):</strong> The reference alveolar concentration preventing purposeful movement in response to a standard painful stimulus such as surgical skin incision (<MathTex tex="\mathbf{1.0\text{ MAC}}" />).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{intubation}}}" />:</strong> The alveolar concentration suppressing purposeful movement, cough reflex, and laryngeal spasm during endotracheal intubation (<MathTex tex="\approx \mathbf{1.3\text{ to }1.5\text{ MAC}}" /> without neuromuscular blockade).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{BAR}}}" /> (Blockade of Autonomic Response):</strong> The alveolar concentration required to prevent catecholamine surge and adrenergic/cardiovascular responses (hypertension, tachycardia) to surgical incision in 50% of patients (<MathTex tex="\approx \mathbf{1.5\text{ to }2.0\text{ MAC}}" />; attenuated significantly by co-administered opioids).
            </li>
          </ul>

          <figure className="mt-4 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 780 430"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Probability of effect versus MAC fraction showing six parallel sigmoidal curves from left to right: MAC amnesia, MAC awake, MAC unawake, MAC at 1.0, MAC intubation, and MAC BAR at 2.0"
            >
              {/* Title */}
              <text
                x="410"
                y="24"
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="#1E3A8A"
                letterSpacing="0.4"
              >
                PROBABILITY OF EFFECT ACROSS CLINICAL MAC FRACTIONS
              </text>

              {/* Plot Backdrop */}
              <rect x="86" y="48" width="650" height="300" fill="#F8FAFC" rx="4" />

              {/* Horizontal 50% Reference Line */}
              <line
                x1="86"
                y1="198"
                x2="736"
                y2="198"
                stroke="#64748B"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />

              {/* Vertical 50% Drop Lines for MAC (1.0) and MAC BAR (2.0) */}
              <line
                x1="346"
                y1="198"
                x2="346"
                y2="348"
                stroke="#1D4ED8"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />
              <line
                x1="606"
                y1="198"
                x2="606"
                y2="348"
                stroke="#0369A1"
                strokeWidth="1.6"
                strokeDasharray="4 4"
              />

              {/* Axes */}
              <line x1="86" y1="36" x2="86" y2="358" stroke="#1E3A8A" strokeWidth="2.2" />
              <line x1="76" y1="348" x2="738" y2="348" stroke="#1E3A8A" strokeWidth="2.2" />

              {/* Y-Axis Ticks & Labels */}
              <g stroke="#1E3A8A" strokeWidth="1.5">
                <line x1="76" y1="48" x2="96" y2="48" />
                <line x1="76" y1="198" x2="86" y2="198" />
              </g>
              <g fontSize="13.5" fontWeight="600" fill="#1E3A8A" textAnchor="end">
                <text x="68" y="53">100</text>
                <text x="68" y="203">50</text>
              </g>

              {/* Y-Axis Title */}
              <text
                x="28"
                y="198"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
                transform="rotate(-90 28 198)"
              >
                Probability of effect (%)
              </text>

              {/* X-Axis Ticks & Labels */}
              <g stroke="#1E3A8A" strokeWidth="1.5">
                <line x1="186" y1="348" x2="186" y2="355" />
                <line x1="346" y1="348" x2="346" y2="355" />
                <line x1="606" y1="348" x2="606" y2="355" />
              </g>
              <g fontSize="13.5" fontWeight="600" fill="#1E3A8A" textAnchor="middle">
                <text x="186" y="374">0.5</text>
                <text x="346" y="374">1.0</text>
                <text x="606" y="374">2.0</text>
              </g>

              {/* X-Axis Title */}
              <text
                x="410"
                y="406"
                textAnchor="middle"
                fontSize="14.5"
                fontWeight="700"
                fill="#1E3A8A"
              >
                MAC fraction
              </text>

              {/* Six Parallel Sigmoidal Curves */}
              {/* 1. MAC amnesia (x50 = 152) */}
              <path
                d="M 86 346 C 110 340, 128 268, 152 198 C 176 128, 194 52, 242 49"
                fill="none"
                stroke="#1E3A8A"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <text
                x="146"
                y="138"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#1E3A8A"
                transform="rotate(-68 146 138)"
              >
                MAC amnesia
              </text>

              {/* 2. MAC awake (x50 = 198) */}
              <path
                d="M 108 347 C 156 344, 174 268, 198 198 C 222 128, 240 52, 288 49"
                fill="none"
                stroke="#2563EB"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <text
                x="234"
                y="156"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#2563EB"
                transform="rotate(-68 234 156)"
              >
                MAC awake
              </text>

              {/* 3. MAC unawake (x50 = 262) */}
              <path
                d="M 172 347 C 220 344, 238 268, 262 198 C 286 128, 304 52, 352 49"
                fill="none"
                stroke="#0284C7"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <text
                x="298"
                y="150"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0284C7"
                transform="rotate(-68 298 150)"
              >
                MAC unawake
              </text>

              {/* 4. MAC (x50 = 346, centered on 1.0) */}
              <path
                d="M 256 347 C 304 344, 322 268, 346 198 C 370 128, 388 52, 436 49"
                fill="none"
                stroke="#1D4ED8"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <circle cx="346" cy="198" r="4.5" fill="#DBEAFE" stroke="#1D4ED8" strokeWidth="2" />
              <text
                x="380"
                y="154"
                textAnchor="middle"
                fontSize="13.5"
                fontWeight="700"
                fill="#1D4ED8"
                transform="rotate(-68 380 154)"
              >
                MAC
              </text>

              {/* 5. MAC intubation (x50 = 460) */}
              <path
                d="M 370 347 C 418 344, 436 268, 460 198 C 484 128, 502 52, 550 49"
                fill="none"
                stroke="#0EA5E9"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <text
                x="452"
                y="144"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0284C7"
                transform="rotate(-68 452 144)"
              >
                MAC intubation
              </text>

              {/* 6. MAC BAR (x50 = 606, centered on 2.0) */}
              <path
                d="M 516 347 C 564 344, 582 268, 606 198 C 630 128, 648 52, 696 49"
                fill="none"
                stroke="#0369A1"
                strokeWidth="2.8"
                strokeLinecap="round"
              />
              <circle cx="606" cy="198" r="4.5" fill="#E0F2FE" stroke="#0369A1" strokeWidth="2" />
              <text
                x="598"
                y="144"
                textAnchor="middle"
                fontSize="13"
                fontWeight="700"
                fill="#0369A1"
                transform="rotate(-68 598 144)"
              >
                MAC BAR
              </text>
            </svg>
          </figure>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Oil:Gas Partition Coefficient
          </h5>
          <p>
            The <strong>oil:gas partition coefficient (O:G)</strong> is the ratio of the concentration of an inhalational anaesthetic in oil (lipid) to its concentration in the gas phase when both phases are of equal volume and at equilibrium at standard temperature and pressure. It measures lipid solubility and primarily governs <strong>potency and tissue sequestration</strong>, rather than speed of induction.
          </p>
          <div className="space-y-2.5">
            <h6 className="font-serif text-base sm:text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              1. Pharmacodynamic Effect: Potency &amp; MAC
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Inverse Relationship with MAC:</strong> A high oil:gas partition coefficient indicates high lipid solubility, greater anaesthetic potency, and therefore a lower Minimum Alveolar Concentration (MAC).
              </li>
              <li>
                <strong>Quantitative Approximation:</strong> Across many volatile agents, the product of O:G and MAC averages roughly 150, allowing MAC to be estimated as:
                <div className="my-3 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
                  <MathTex tex="\text{Estimated MAC (\%)} \approx \frac{150}{\text{Oil:Gas Partition Coefficient}}" display />
                </div>
              </li>
            </ul>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            D. Factors Altering MAC
          </h5>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/3">
                    Factors That INCREASE MAC
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/3">
                    Factors That DECREASE MAC
                  </th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-1/3">
                    Factors With NO EFFECT on MAC
                  </th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td className="p-4 align-top border-r border-[#D59F0F]/15">
                    <ul className="list-disc pl-4 space-y-2">
                      <li>
                        <strong>Youth:</strong> Peak MAC in infants aged 1–6 months.
                      </li>
                      <li>
                        <strong>Hyperthermia</strong> (&gt;37&deg;C).
                      </li>
                      <li>
                        <strong>Hypernatraemia.</strong>
                      </li>
                      <li>
                        <strong>CNS Catecholamine Excess:</strong> Acute amphetamines, cocaine, ephedrine, MAOIs.
                      </li>
                      <li>
                        <strong>Chronic Alcoholism / CNS Depressant Tolerance.</strong>
                      </li>
                      <li>
                        <strong>Red Hair Phenotype:</strong> Due to melanocortin-1 receptor (MC1R) mutations.
                      </li>
                      <li>
                        <strong>Cyclosporine.</strong>
                      </li>
                    </ul>
                  </td>
                  <td className="p-4 align-top border-r border-[#D59F0F]/15">
                    <ul className="list-disc pl-4 space-y-2">
                      <li>
                        <strong>Age:</strong> Decreases by ~6% per decade of life beyond 40 years; neonates have lower MAC than infants.
                      </li>
                      <li>
                        <strong>Hypothermia.</strong>
                      </li>
                      <li>
                        <strong>Hyponatraemia.</strong>
                      </li>
                      <li>
                        <strong>Hypercalcemia.</strong>
                      </li>
                      <li>
                        <strong>Hypotension / Hypovolaemia.</strong>
                      </li>
                      <li>
                        <strong>Hypoxia</strong> (<MathTex tex="\text{PaO}_2 < 38\text{ mmHg}" />) and{' '}
                        <strong>Hypercapnia</strong> (<MathTex tex="\text{PaCO}_2 > 95\text{ mmHg}" />).
                      </li>
                      <li>
                        <strong>Pregnancy &amp; Postpartum</strong> (up to 24–72 h; mediated via progesterone &amp; endorphins).
                      </li>
                      <li>
                        <strong>Pharmacological Co-administration:</strong> Opioids, benzodiazepines, propofol, ketamine, <MathTex tex="\alpha_2" />-agonists (clonidine, dexmedetomidine), acute alcohol intake, lithium.
                      </li>
                    </ul>
                  </td>
                  <td className="p-4 align-top">
                    <ul className="list-disc pl-4 space-y-2">
                      <li>
                        <strong>Duration of anaesthesia.</strong>
                      </li>
                      <li>
                        <strong>Gender</strong> (except Xenon).
                      </li>
                      <li>
                        <strong>Blood pressure variations</strong> (provided MAP &gt; 50 mmHg).
                      </li>
                      <li>
                        <strong>Acid-base balance</strong> (mild/moderate).
                      </li>
                      <li>
                        <strong>Hyperkalemia / Hypokalemia.</strong>
                      </li>
                      <li>
                        <strong>Thyroid status</strong> (indirect effects on CO only; intrinsic neuronal MAC unchanged).
                      </li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>

          <div className="rounded-xl border border-[#D59F0F]/35 bg-[#F8F7F4] dark:bg-[#171310] p-5 space-y-2.5">
            <p className="text-sm font-bold text-[#D59F0F]">
              Factors That DECREASE MAC: &ldquo;H-O-P-I-N-G A-G-E&rdquo;
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-sm">
              <li>
                <strong>H</strong> &ndash; <strong>H</strong>ypothermia, <strong>H</strong>yponatraemia, <strong>H</strong>ypoxia (<MathTex tex="\text{PaO}_2 < 38\text{ mmHg}" />), <strong>H</strong>ypercapnia (<MathTex tex="\text{PaCO}_2 > 95\text{ mmHg}" />)
              </li>
              <li>
                <strong>O</strong> &ndash; <strong>O</strong>pioids (fentanyl, remifentanil, morphine)
              </li>
              <li>
                <strong>P</strong> &ndash; <strong>P</strong>regnancy and postpartum state (progesterone surge)
              </li>
              <li>
                <strong>I</strong> &ndash; <strong>I</strong>ntoxication (acute ethanol ingestion)
              </li>
              <li>
                <strong>N</strong> &ndash; <strong>N</strong>itrous oxide co-administration (additive MAC effect)
              </li>
              <li>
                <strong>G</strong> &ndash; <strong>G</strong>ABAergic sedatives (propofol, midazolam)
              </li>
              <li>
                <strong>A</strong> &ndash; <strong>A</strong>lpha-2 agonists (clonidine, dexmedetomidine)
              </li>
              <li>
                <strong>G</strong> &ndash; <strong>G</strong>eriatric age (decreases by ~6% per decade over 40 years)
              </li>
              <li>
                <strong>E</strong> &ndash; <strong>E</strong>xhaustion of central catecholamines (chronic reserpine, methyldopa)
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 8 */}
      <section id="inh-sec-8" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          8. Metabolism &amp; Organ Toxicities
        </h4>
        <p>
          While the lung is the primary route of volatile elimination, hepatic microsomal biotransformation produces critical toxicological sequelae:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 880 452"
            className="w-full max-w-4xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Hepatic cytochrome P450 CYP2E1 metabolism flowchart comparing oxidative dehalogenation leading to TFA-protein neoantigen and fulminant halothane hepatitis versus reductive hypoxic pathway leading to free radicals and centrilobular necrosis"
          >
            <defs>
              <marker
                id="cyp2e1-arrow-left"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 L 2.2 5 Z" fill="#1D4ED8" />
              </marker>
              <marker
                id="cyp2e1-arrow-right"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6.5"
                markerHeight="6.5"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 L 2.2 5 Z" fill="#0284C7" />
              </marker>
            </defs>

            {/* Root Header */}
            <rect
              x="190"
              y="12"
              width="500"
              height="44"
              rx="9"
              fill="#EFF6FF"
              stroke="#1E3A8A"
              strokeWidth="2"
            />
            <text
              x="440"
              y="39"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
              letterSpacing="0.4"
            >
              HEPATIC CYTOCHROME P450 METABOLISM (CYP2E1)
            </text>

            {/* Trunk & Branch Connectors */}
            <line x1="440" y1="56" x2="440" y2="78" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="221" y1="78" x2="659" y2="78" stroke="#1E3A8A" strokeWidth="2" />
            <line
              x1="221"
              y1="78"
              x2="221"
              y2="102"
              stroke="#1D4ED8"
              strokeWidth="2"
              markerEnd="url(#cyp2e1-arrow-left)"
            />
            <line
              x1="659"
              y1="78"
              x2="659"
              y2="102"
              stroke="#0284C7"
              strokeWidth="2"
              markerEnd="url(#cyp2e1-arrow-right)"
            />

            {/* LEFT COLUMN: OXIDATIVE DEHALOGENATION */}
            <rect
              x="16"
              y="108"
              width="410"
              height="50"
              rx="8"
              fill="#DBEAFE"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="221" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              OXIDATIVE DEHALOGENATION
            </text>
            <text x="221" y="148" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#1E40AF">
              (Halothane 20%, Isoflurane 0.2%, Desflurane 0.02%)
            </text>

            {/* Left Step 1 */}
            <rect
              x="28"
              y="174"
              width="386"
              height="56"
              rx="8"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x="221" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Catalyzed by CYP2E1
            </text>
            <text x="221" y="216" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8">
              R&ndash;CF&#8323; &rarr; Trifluoroacetyl (TFA) Halide
            </text>

            <line
              x1="221"
              y1="230"
              x2="221"
              y2="248"
              stroke="#1D4ED8"
              strokeWidth="1.8"
              markerEnd="url(#cyp2e1-arrow-left)"
            />

            {/* Left Step 2 */}
            <rect
              x="28"
              y="254"
              width="386"
              height="60"
              rx="8"
              fill="#F8FAFC"
              stroke="#60A5FA"
              strokeWidth="1.4"
            />
            <text x="221" y="278" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              TFA Reacts Covalently with Hepatic Microsomal Proteins
            </text>
            <text x="221" y="298" textAnchor="middle" fontSize="12" fontWeight="600" fill="#1D4ED8">
              TFA + Lysine &rarr; TFA&ndash;Protein Adduct (Neoantigen)
            </text>

            <line
              x1="221"
              y1="314"
              x2="221"
              y2="332"
              stroke="#1D4ED8"
              strokeWidth="1.8"
              markerEnd="url(#cyp2e1-arrow-left)"
            />

            {/* Left Step 3 (Outcome) */}
            <rect
              x="28"
              y="338"
              width="386"
              height="98"
              rx="8"
              fill="#EFF6FF"
              stroke="#1D4ED8"
              strokeWidth="1.8"
            />
            <text x="221" y="361" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Susceptible Individuals Form Anti-TFA Antibodies
            </text>
            <text x="221" y="381" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="#1E40AF">
              Re-exposure triggers massive immune-mediated
            </text>
            <text x="221" y="398" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="#1E40AF">
              Type II T-cell necroinflammatory destruction
            </text>
            <text x="221" y="420" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#1D4ED8">
              = Fulminant Halothane Hepatitis (50&ndash;75% mortality)
            </text>

            {/* RIGHT COLUMN: REDUCTIVE PATHWAY (HYPOXIA) */}
            <rect
              x="454"
              y="108"
              width="410"
              height="50"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="659" y="130" textAnchor="middle" fontSize="13" fontWeight="700" fill="#1E3A8A">
              REDUCTIVE PATHWAY (HYPOXIA)
            </text>
            <text x="659" y="148" textAnchor="middle" fontSize="11.5" fontWeight="600" fill="#0369A1">
              (Halothane under severe hepatic hypoxia)
            </text>

            {/* Right Step 1 */}
            <rect
              x="466"
              y="174"
              width="386"
              height="56"
              rx="8"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <text x="659" y="197" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Anaerobic Reductive Metabolism
            </text>
            <text x="659" y="216" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0369A1">
              Produces chlorofluorocarbon metabolites
            </text>

            <line
              x1="659"
              y1="230"
              x2="659"
              y2="248"
              stroke="#0284C7"
              strokeWidth="1.8"
              markerEnd="url(#cyp2e1-arrow-right)"
            />

            {/* Right Step 2 */}
            <rect
              x="466"
              y="254"
              width="386"
              height="60"
              rx="8"
              fill="#F8FAFC"
              stroke="#38BDF8"
              strokeWidth="1.4"
            />
            <text x="659" y="278" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Reactive Free Radical Intermediates
            </text>
            <text x="659" y="298" textAnchor="middle" fontSize="12" fontWeight="600" fill="#0369A1">
              Directly attack hepatocyte lipid membranes
            </text>

            <line
              x1="659"
              y1="314"
              x2="659"
              y2="332"
              stroke="#0284C7"
              strokeWidth="1.8"
              markerEnd="url(#cyp2e1-arrow-right)"
            />

            {/* Right Step 3 (Outcome) */}
            <rect
              x="466"
              y="338"
              width="386"
              height="98"
              rx="8"
              fill="#E0F2FE"
              stroke="#0284C7"
              strokeWidth="1.8"
            />
            <text x="659" y="365" textAnchor="middle" fontSize="12" fontWeight="700" fill="#1E3A8A">
              Direct Lipid Peroxidation &amp; Tissue Damage
            </text>
            <text x="659" y="388" textAnchor="middle" fontSize="11.5" fontWeight="500" fill="#0369A1">
              Non-immune hypoxic hepatotoxicity driving
            </text>
            <text x="659" y="414" textAnchor="middle" fontSize="12.5" fontWeight="700" fill="#0284C7">
              = Centrilobular Hepatocellular Necrosis
            </text>
          </svg>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Halothane Hepatitis
          </h5>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>Type I (Mild, Subclinical):</strong> Occurs in up to 20%; transient transaminitis due to direct reductive metabolic hypoxia.
            </li>
            <li>
              <strong>Type II (Immune-Mediated Fulminant Necrosis):</strong> Incidence 1 in 10,000 to 35,000.{' '}
              <strong>Trifluoroacetyl chloride (TFA)</strong> binds hepatocyte proteins, forming a hapten-protein neoantigen that triggers autoimmune destruction.{' '}
              <em>Risk factors:</em> Multiple exposures within 3 months, female sex, middle age, obesity. Cross-sensitization with isoflurane or desflurane is theoretically possible but exceedingly rare due to their minimal metabolism (0.2% and 0.02%).
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Fluoride Nephrotoxicity: Methoxyflurane vs. Sevoflurane vs. Enflurane
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Methoxyflurane Paradigm:</strong> Extensively metabolized (&gt;50–70%) by hepatic and renal CYP2E1 into free inorganic fluoride (<MathTex tex="\text{F}^-" />). Serum <MathTex tex="\text{F}^- > 50\ \mu\text{mol/L}" /> causes vasopressin-resistant{' '}
              <strong>polyuric nephrogenic diabetes insipidus, hypernatremia, and acute tubular necrosis</strong>.
            </li>
            <li>
              <strong>The Sevoflurane Anomaly:</strong> Sevoflurane metabolism (3–5%) by hepatic CYP2E1 yields hexafluoroisopropanol (HFIP) and inorganic fluoride, with peak serum <MathTex tex="\text{F}^-" /> occasionally exceeding <MathTex tex="50\ \mu\text{mol/L}" />. However,{' '}
              <strong>sevoflurane does NOT cause clinical nephrogenic diabetes insipidus or renal impairment</strong>.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Mechanism of Renal Sparing:</em> Sevoflurane is metabolized{' '}
                  <strong>in the liver</strong>, not the kidney; rapid pulmonary clearance prevents prolonged renal exposure, whereas methoxyflurane undergoes extensive{' '}
                  <strong>intrarenal biotransformation by renal CYP2E1</strong>, generating high toxic local medullary fluoride concentrations.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Compound A &amp; Carbon Dioxide Absorbent Degradation
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Compound A Formation:</strong> Sevoflurane reacts with warm, dry alkaline carbon dioxide absorbents containing strong bases (<MathTex tex="\text{NaOH}, \text{KOH}" /> in conventional soda lime or Baralyme) via dehydrofluorination, generating{' '}
              <strong>pentafluoroisopropenyl fluoromethyl ether (Compound A)</strong>.
              <ul className="list-disc pl-5 mt-1.5">
                <li>
                  <em>Toxicity:</em> Compound A is nephrotoxic in rats at concentrations of 150–200 ppm (inducing proximal tubular necrosis via renal cysteine conjugate <MathTex tex="\beta" />-lyase). In humans, clinical toxicity has not been demonstrated at conventional flows, though clinical guidelines recommend maintaining fresh gas flow{' '}
                  <strong><MathTex tex="\ge 1\text{ to }2\text{ L/min}" /></strong> during sevoflurane administration to prevent circuit accumulation.
                </li>
              </ul>
            </li>
            <li>
              <strong>Carbon Monoxide (CO) Generation:</strong> Desflurane, enflurane, and isoflurane possess a difluoromethyl group (<MathTex tex="-\text{CHF}_2" />). When passed through{' '}
              <strong>severely desiccated, dry absorbents containing strong bases</strong>, they break down exothermically into{' '}
              <strong>toxic carbon monoxide</strong>, causing carboxyhemoglobinemia (order of CO generation:{' '}
              <strong>Desflurane <MathTex tex="\gg" /> Enflurane <MathTex tex=">" /> Isoflurane</strong>). Modern absorbents (e.g., calcium hydroxide devoid of <MathTex tex="\text{KOH/NaOH}" />) eliminate both Compound A and CO formation.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 9 */}
      <section id="inh-sec-9" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          9. Elimination &amp; Alveolar Washout Kinetics (<MathTex tex="\mathbf{F_A/F_{A0}}" />)
        </h4>
        <p>Recovery from inhalational anaesthesia is governed by alveolar wash-out dynamics.</p>

        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 620 440"
            className="w-full max-w-2xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Semi-logarithmic alveolar elimination graph of FA over FA0 across 120 minutes showing fastest washout for desflurane and sevoflurane, early rapid decline for nitrous oxide, and slower washout for isoflurane and halothane"
          >
            <defs>
              <marker
                id="washout-leader-navy"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 L 2.2 5 Z" fill="#1E3A8A" />
              </marker>
              <marker
                id="washout-leader-blue"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 L 2.2 5 Z" fill="#1D4ED8" />
              </marker>
              <marker
                id="washout-leader-sky"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="6"
                markerHeight="6"
                orient="auto"
              >
                <path d="M 0 1 L 9 5 L 0 9 L 2.2 5 Z" fill="#0284C7" />
              </marker>
            </defs>

            {/* Title */}
            <text
              x="310"
              y="24"
              textAnchor="middle"
              fontSize="13.5"
              fontWeight="700"
              fill="#1E3A8A"
              letterSpacing="0.4"
            >
              ALVEOLAR ELIMINATION WASHOUT CURVES (FA / FA0)
            </text>

            {/* Plot Backdrop */}
            <rect x="110" y="48" width="360" height="330" fill="#F8FAFC" rx="4" />

            {/* Subtle Blue Reference Grid */}
            <g stroke="#E0F2FE" strokeWidth="1">
              <line x1="110" y1="48" x2="470" y2="48" />
              <line x1="110" y1="158" x2="470" y2="158" />
              <line x1="110" y1="268" x2="470" y2="268" />
              <line x1="200" y1="48" x2="200" y2="378" />
              <line x1="290" y1="48" x2="290" y2="378" />
              <line x1="380" y1="48" x2="380" y2="378" />
              <line x1="470" y1="48" x2="470" y2="378" />
            </g>

            {/* Axes */}
            <line x1="110" y1="46" x2="110" y2="378" stroke="#1E3A8A" strokeWidth="2.2" />
            <line x1="110" y1="378" x2="495" y2="378" stroke="#1E3A8A" strokeWidth="2.2" />

            {/* Y-Axis Ticks & Log Labels */}
            <g stroke="#1E3A8A" strokeWidth="1.5">
              <line x1="104" y1="48" x2="110" y2="48" />
              <line x1="104" y1="158" x2="110" y2="158" />
              <line x1="104" y1="268" x2="110" y2="268" />
              <line x1="104" y1="378" x2="110" y2="378" />
            </g>
            <g fontSize="13" fontWeight="600" fill="#1E3A8A" textAnchor="end">
              <text x="96" y="53">1.0</text>
              <text x="96" y="163">0.1</text>
              <text x="96" y="273">0.01</text>
              <text x="96" y="383">0.001</text>
            </g>

            {/* X-Axis Ticks & Labels */}
            <g stroke="#1E3A8A" strokeWidth="1.5">
              <line x1="110" y1="372" x2="110" y2="378" />
              <line x1="200" y1="372" x2="200" y2="378" />
              <line x1="290" y1="372" x2="290" y2="378" />
              <line x1="380" y1="372" x2="380" y2="378" />
              <line x1="470" y1="372" x2="470" y2="378" />
            </g>
            <g fontSize="13" fontWeight="600" fill="#1E3A8A" textAnchor="middle">
              <text x="110" y="399">0</text>
              <text x="290" y="399">60</text>
              <text x="470" y="399">120</text>
            </g>

            {/* Axis Titles */}
            <text
              x="36"
              y="213"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#1E3A8A"
              transform="rotate(-90 36 213)"
            >
              FA / FA0
            </text>
            <text
              x="290"
              y="426"
              textAnchor="middle"
              fontSize="14.5"
              fontWeight="700"
              fill="#1E3A8A"
            >
              Minutes of elimination
            </text>

            {/* CURVE 1: Halothane (Light Steel Blue + Filled Triangles) */}
            <path
              d="M 110 48 L 111.5 83.1 C 117 104, 127 122, 140 134.1 C 151 143.5, 160 148.5, 170 153.5 C 190 164, 210 174, 230 184.0 C 250 192.5, 270 197.5, 290 203.0 C 320 211, 350 218.5, 380 224.2 C 410 229.8, 440 234.0, 470 237.3"
              fill="none"
              stroke="#60A5FA"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <g fill="#3B82F6">
              <polygon points="111.5,78 107.2,86 115.8,86" />
              <polygon points="140,129 135.7,137 144.3,137" />
              <polygon points="170,148.5 165.7,156.5 174.3,156.5" />
              <polygon points="230,179 225.7,187 234.3,187" />
              <polygon points="290,198 285.7,206 294.3,206" />
              <polygon points="380,219.2 375.7,227.2 384.3,227.2" />
              <polygon points="470,232.3 465.7,240.3 474.3,240.3" />
            </g>

            {/* CURVE 2: Isoflurane (Royal Blue + Open White Squares) */}
            <path
              d="M 110 48 L 111.5 88.3 C 117 109, 127 127, 140 138.6 C 151 148, 160 153.5, 170 159.0 C 190 169.5, 210 179, 230 188.3 C 250 196.5, 270 201.5, 290 206.8 C 320 214.8, 350 222.2, 380 228.2 C 410 233.8, 440 238, 470 241.3"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="2.3"
              strokeLinecap="round"
            />
            <g fill="#FFFFFF" stroke="#1D4ED8" strokeWidth="1.8">
              <rect x="107.8" y="84.6" width="7.4" height="7.4" />
              <rect x="136.3" y="134.9" width="7.4" height="7.4" />
              <rect x="166.3" y="155.3" width="7.4" height="7.4" />
              <rect x="226.3" y="184.6" width="7.4" height="7.4" />
              <rect x="286.3" y="203.1" width="7.4" height="7.4" />
              <rect x="376.3" y="224.5" width="7.4" height="7.4" />
              <rect x="466.3" y="237.6" width="7.4" height="7.4" />
            </g>

            {/* CURVE 3: N2O (Early Rapid Washout Filled Navy Squares) */}
            <g fill="#1E3A8A">
              <rect x="115.3" y="113.5" width="7.4" height="7.4" />
              <rect x="121.3" y="122.4" width="7.4" height="7.4" />
              <rect x="127.3" y="129.0" width="7.4" height="7.4" />
              <rect x="136.3" y="136.6" width="7.4" height="7.4" />
            </g>

            {/* CURVE 4: Sevoflurane (Cerulean Blue + Filled Circles) */}
            <path
              d="M 110 48 L 111.5 95.5 C 117 120, 127 141, 140 155.7 C 151 167, 160 176, 170 184.0 C 190 197, 210 207, 230 215.5 C 250 223, 270 228.5, 290 233.7 C 320 241, 350 247, 380 252.6 C 410 258.5, 440 263.5, 470 268.0"
              fill="none"
              stroke="#0284C7"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <g fill="#0284C7">
              <circle cx="111.5" cy="95.5" r="4" />
              <circle cx="140" cy="155.7" r="4" />
              <circle cx="170" cy="184.0" r="4" />
              <circle cx="230" cy="215.5" r="4" />
              <circle cx="290" cy="233.7" r="4" />
              <circle cx="380" cy="252.6" r="4" />
              <circle cx="470" cy="268.0" r="4" />
            </g>

            {/* CURVE 5: Desflurane (Deep Ocean Blue + Open White Circles) */}
            <path
              d="M 110 48 L 111.5 99.5 C 117 126, 127 149, 140 165.8 C 151 178, 160 186.5, 170 194.1 C 190 207, 210 216.5, 230 224.2 C 250 231, 270 236.2, 290 241.3 C 320 249.5, 350 256.5, 380 262.6 C 410 269.5, 440 275.8, 470 281.1"
              fill="none"
              stroke="#0369A1"
              strokeWidth="2.4"
              strokeLinecap="round"
            />
            <g fill="#FFFFFF" stroke="#0369A1" strokeWidth="2">
              <circle cx="111.5" cy="99.5" r="4" />
              <circle cx="140" cy="165.8" r="4" />
              <circle cx="170" cy="194.1" r="4" />
              <circle cx="230" cy="224.2" r="4" />
              <circle cx="290" cy="241.3" r="4" />
              <circle cx="380" cy="262.6" r="4" />
              <circle cx="470" cy="281.1" r="4" />
            </g>

            {/* Shared Initial Point at (0, 1.0) */}
            <circle cx="110" cy="48" r="4.5" fill="#1E3A8A" />

            {/* Leader Arrows & Curve Labels */}
            {/* N2O */}
            <polyline
              points="216,80 182,80 132,118"
              fill="none"
              stroke="#1E3A8A"
              strokeWidth="1.5"
              markerEnd="url(#washout-leader-navy)"
            />
            <text x="224" y="84" fontSize="13.5" fontWeight="700" fill="#1E3A8A">
              N&#8322;O
            </text>

            {/* Halothane */}
            <polyline
              points="242,126 204,126 175,147"
              fill="none"
              stroke="#0284C7"
              strokeWidth="1.5"
              markerEnd="url(#washout-leader-sky)"
            />
            <text x="250" y="130" fontSize="13.5" fontWeight="700" fill="#2563EB">
              Halothane
            </text>

            {/* Isoflurane */}
            <polyline
              points="242,152 212,152 178,160"
              fill="none"
              stroke="#1D4ED8"
              strokeWidth="1.5"
              markerEnd="url(#washout-leader-blue)"
            />
            <text x="250" y="156" fontSize="13.5" fontWeight="700" fill="#1D4ED8">
              Isoflurane
            </text>

            {/* Sevoflurane & Desflurane right-aligned labels at t = 120 */}
            <text x="484" y="272" fontSize="13.5" fontWeight="700" fill="#0284C7">
              Sevoflurane
            </text>
            <text x="484" y="293" fontSize="13.5" fontWeight="700" fill="#0369A1">
              Desflurane
            </text>
          </svg>

          <figcaption className="mt-3 text-xs sm:text-sm text-[#1E3A8A] text-center max-w-2xl leading-relaxed not-italic">
            <strong>Elimination of Inhaled Anaesthetics (FA / FA0):</strong> Rate of alveolar decrease (awakening) is most rapid with the least blood-soluble agents (N&#8322;O, desflurane, sevoflurane) and slowest with higher-solubility agents (isoflurane, halothane; adapted from Yasuda et al., 1991).
          </figcaption>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Wash-out Curve Characteristics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              The curve plots the ratio of end-tidal alveolar concentration during washout (<MathTex tex="\mathbf{F_A}" />) to the initial alveolar concentration at cessation (<MathTex tex="\mathbf{F_{A0}}" />) over time.
            </li>
            <li>
              It begins at <strong>1.0 on the Y-axis at time zero</strong> and displays a multi-exponential decay comprising three distinct phases:
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  <em>Rapid Initial Drop:</em> Rapid clearance of the alveolar and vessel-rich group (brain, heart) compartments.{' '}
                  <strong>Desflurane and sevoflurane exhibit the steepest declines</strong> owing to their low blood solubility.
                </li>
                <li>
                  <em>The Knee:</em> Shift from clearance of well-perfused organs to slower intermediate muscle compartment washout.
                </li>
                <li>
                  <em>The Tail:</em> Prolonged terminal phase reflecting slow, continuous back-diffusion of anaesthetic from poorly perfused adipose tissue into venous blood.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Fundamental Differences Between Induction and Elimination
          </h5>
          <ol className="list-decimal pl-5 space-y-2">
            <li>
              <strong>The Concentration Effect Does NOT Apply to Elimination:</strong> During induction, inspired concentration can be set to high levels (<MathTex tex="> 70\%" />). During emergence,{' '}
              <strong>the inspired concentration cannot be reduced below zero</strong>.
            </li>
            <li>
              <strong>Tissue Reservoir Filling:</strong> While onset is determined primarily by <MathTex tex="\lambda_{\text{b:g}}" /> and alveolar ventilation,{' '}
              <strong>offset duration is heavily influenced by total tissue loading (surgical duration)</strong>.
            </li>
            <li>
              <strong>Context-Sensitive Half-Time (CSHT):</strong> For poorly fat-soluble agents like{' '}
              <strong>desflurane</strong>, the CSHT remains short (&lt;15 minutes) even after infusions lasting <MathTex tex="> 6" /> hours, whereas for soluble agents (isoflurane), recovery is substantially prolonged.
            </li>
          </ol>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Diffusion Hypoxia (The Fink Effect)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              Upon discontinuation of nitrous oxide, large volumes of <MathTex tex="\text{N}_2\text{O}" /> rapidly diffuse out of pulmonary capillary blood into the alveoli down a steep partial pressure gradient.
            </li>
            <li>
              This dilutes alveolar gases, lowering both <MathTex tex="\text{PACO}_2" /> (suppressing central respiratory drive) and <MathTex tex="\text{PAO}_2" /> (triggering acute arterial hypoxemia).
            </li>
            <li>
              <em>Prevention:</em> Routine administration of{' '}
              <strong>100% <MathTex tex="\text{O}_2" /> for 5 to 10 minutes</strong> upon cessation of nitrous oxide.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 10 */}
      <section id="inh-sec-10" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          10. Intended Organ Effects
        </h4>
        <ul className="list-disc pl-5 space-y-2.5">
          <li>
            <strong>CNS:</strong> Dose-dependent loss of consciousness, amnesia, and surgical immobility. Volatile agents suppress cerebral metabolic rate for oxygen (<MathTex tex="\text{CMRO}_2" />) by up to 50% (at which point the EEG reaches burst suppression/electrical silence).
          </li>
          <li>
            <strong>Cardiovascular:</strong> Attenuation of autonomic responses to surgical stimulation.
          </li>
          <li>
            <strong>Respiratory:</strong> Potent dose-dependent <strong>bronchodilation</strong> through direct relaxation of bronchial smooth muscle and inhibition of cholinergic vagal tone (making sevoflurane the agent of choice for inhalational induction in status asthmaticus).
          </li>
          <li>
            <strong>Musculoskeletal:</strong> Direct central and spinal relaxation of skeletal muscle, potentiating non-depolarizing neuromuscular blocking drugs.
          </li>
          <li>
            <strong>Ischemic Preconditioning (Myoprotection):</strong> Volatile agents open{' '}
            <strong>mitochondrial ATP-sensitive potassium channels (<MathTex tex="\text{mito-K}_{\text{ATP}}" />)</strong> and activate protein kinase C cascades, protecting cardiac myocytes against subsequent ischemic-reperfusion injury.
          </li>
        </ul>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 11 */}
      <section id="inh-sec-11" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          11. Side Effects &amp; Organ Toxicities
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-44">Organ System</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Principal Adverse Manifestations &amp; Pathophysiology
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold align-top">Central Nervous System</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Cerebral Vasodilation:</strong> Volatile agents cause dose-dependent cerebral vasodilation at concentrations &gt;0.6–1.0 MAC, increasing Cerebral Blood Flow (CBF) and Intracranial Pressure (ICP), while uncoupling CBF from reduced <MathTex tex="\text{CMRO}_2" />.
                    </li>
                    <li>
                      <strong>Epileptiform EEG Activity:</strong> <strong>Enflurane</strong> induces tonic-clonic spike-wave seizures on EEG (worsened by hypocarbic hyperventilation). High-dose sevoflurane can cause epileptiform spikes in children during rapid induction.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Cardiovascular System</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Myocardial Depression:</strong> Halothane acts as a profound negative inotrope by blocking L-type calcium channels and sarcoplasmic reticulum calcium release.
                    </li>
                    <li>
                      <strong>Peripheral Vasodilation:</strong> Isoflurane, desflurane, and sevoflurane reduce Systemic Vascular Resistance (SVR) and Mean Arterial Pressure (MAP).
                    </li>
                    <li>
                      <strong>Sympathetic Hyperactivity:</strong> Abrupt increases in <strong>desflurane</strong> concentration stimulate airway neuro-receptors, precipitating acute reflex hypertension and sinus tachycardia.
                    </li>
                    <li>
                      <strong>Catecholamine Arrhythmias:</strong> Halothane sensitizes the myocardium to epinephrine (arrhythmogenic dose threshold of adrenaline is lowest for halothane: 1–2 mcg/kg).
                    </li>
                    <li>
                      <strong>Coronary Steal:</strong> Isoflurane dilates small coronary arterioles (diameters &lt;100 &mu;m); in fixed stenotic coronary disease, it can divert perfusion away from ischemic beds.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Respiratory System</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Ventilatory Depression:</strong> All volatile agents produce dose-dependent reductions in Tidal Volume (<MathTex tex="V_T" />) with compensatory tachypnea (overall reduction in minute ventilation and rise in resting <MathTex tex="\text{PaCO}_2" />).
                    </li>
                    <li>
                      <strong>Blunting of Chemoreceptor Reflexes:</strong> 0.1 MAC abolishes 50–70% of the normal ventilatory drive response to arterial hypoxemia.
                    </li>
                    <li>
                      <strong>Airway Irritation:</strong> Desflurane and isoflurane are pungent, provoking salivation, coughing, breath-holding, and severe laryngospasm on inhalational induction.
                    </li>
                    <li>
                      <strong>HPV Inhibition:</strong> Inhibit Hypoxic Pulmonary Vasoconstriction (HPV), compounding shunt fractions during one-lung ventilation.
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Renal System</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      Dose-dependent reductions in Renal Blood Flow (RBF), GFR, and urine output secondary to decreased systemic arterial perfusion pressure.
                    </li>
                    <li>Risk of high-output fluoride nephropathy (methoxyflurane).</li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Musculoskeletal</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Malignant Hyperthermia (MH):</strong> All volatile agents (and suxamethonium) trigger uncontrolled calcium release from the sarcoplasmic reticulum in patients with mutations in the <strong>ryanodine receptor (RYR1)</strong> or <strong>dihydropyridine receptor (CACNA1S)</strong>, precipitating hypermetabolic crisis, hypercapnia, rigidity, and lethal rhabdomyolysis. (<MathTex tex="\text{N}_2\text{O}" /> and Xenon do NOT trigger MH).
                    </li>
                  </ul>
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold align-top">Nitrous Oxide Specific</td>
                <td className="p-3.5 align-top">
                  <ul className="list-disc pl-4 space-y-1.5">
                    <li>
                      <strong>Closed Gas Cavity Expansion:</strong> <MathTex tex="\text{N}_2\text{O}" /> is 34-fold more soluble in blood than nitrogen; it diffuses into air-filled compliant spaces faster than <MathTex tex="\text{N}_2" /> exits, rapidly expanding pneumothoraces, obstructed bowel, and venous air emboli, or raising pressure in non-compliant cavities (middle ear, endotracheal cuffs).
                    </li>
                    <li>
                      <strong>Methionine Synthase Inactivation:</strong> Irreversibly oxidizes the cobalt atom of Vitamin B12 from active <MathTex tex="\text{Co}^+" /> to inactive <MathTex tex="\text{Co}^{2+}/\text{Co}^{3+}" />, inhibiting methionine synthase and arresting folate and thymidylate DNA synthesis, causing <strong>megaloblastic anemia, agranulocytosis, and subacute combined degeneration of the spinal cord</strong>.
                    </li>
                  </ul>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 12: MALIGNANT HYPERTHERMIA */}
      <section id="inh-sec-mh" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          12. Malignant Hyperthermia
        </h4>
        <p>
          <strong>Malignant Hyperthermia (MH)</strong> (or malignant hyperpyrexia) is a rare, life-threatening,{' '}
          <strong>autosomal dominant pharmacogenetic disorder of skeletal muscle</strong> triggered by specific anaesthetic agents.
        </p>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            1. Mechanism (Pathophysiology)
          </h5>
          <ul className="list-disc pl-5 space-y-2.5">
            <li>
              <strong>Genetic Defect:</strong> Over 15 causative mutations exist, most commonly on{' '}
              <strong>chromosome 19</strong> affecting the skeletal muscle{' '}
              <strong>ryanodine receptor isoform 1 (RYR1)</strong> on the sarcoplasmic reticulum (SR) membrane (and less commonly{' '}
              <strong>CACNA1S</strong> dihydropyridine <MathTex tex="\text{Ca}^{2+}" /> channels).
            </li>
            <li>
              <strong>Triggers:</strong> All volatile inhalational agents (halothane, enflurane, isoflurane, sevoflurane, desflurane) and depolarising neuromuscular blockers (suxamethonium). (<MathTex tex="\text{N}_2\text{O}" /> and xenon do not trigger MH).
            </li>
            <li>
              <strong>Biochemical Cascade:</strong>
              <ol className="list-decimal pl-5 mt-1.5 space-y-1.5">
                <li>
                  Trigger exposure causes defective RYR1 channels to remain open, flooding the cytoplasm with stored SR{' '}
                  <MathTex tex="\text{Ca}^{2+}" /> (up to a <strong>500-fold increase</strong>).
                </li>
                <li>
                  Sustained actin&ndash;myosin interaction produces generalised muscle contraction and rigidity.
                </li>
                <li>
                  Massive ATP consumption by SR <MathTex tex="\text{Ca}^{2+}\text{-ATPase}" /> pumps attempting to re-sequester{' '}
                  <MathTex tex="\text{Ca}^{2+}" /> drives extreme <MathTex tex="\text{CO}_2" />, lactate, and heat production.
                </li>
                <li>
                  Hypermetabolism exhausts <MathTex tex="\text{O}_2" /> reserves (causing hypoxaemia and metabolic acidosis), while rising{' '}
                  <MathTex tex="\text{CO}_2" /> produces respiratory acidosis.
                </li>
                <li>
                  Ongoing ATP depletion leads to sarcolemmal breakdown (rhabdomyolysis), releasing potassium (<MathTex tex="\text{K}^+" />), creatine kinase (CK), and myoglobin into the circulation.
                </li>
              </ol>
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            2. Clinical Presentation
          </h5>
          <p>MH presents along a spectrum of hypermetabolism and excessive muscle rigidity:</p>
          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
            <table className="w-full text-left border-collapse text-sm">
              <thead>
                <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F] w-36">Stage</th>
                  <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                    Key Clinical &amp; Biochemical Features
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#D59F0F]/15">
                <tr>
                  <td className="p-3.5 font-semibold align-top">Early</td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Unexplained tachycardia and arrhythmias</li>
                      <li>
                        Rising end-tidal <MathTex tex="\text{CO}_2" /> (<MathTex tex="\text{ETCO}_2" />) despite adequate ventilation
                      </li>
                      <li>Tachypnoea (if breathing spontaneously)</li>
                      <li>Masseter spasm following suxamethonium</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Intermediate</td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>
                        Rapidly rising temperature (up to <MathTex tex="1^\circ\text{C}" /> every 10 minutes) and sweating
                      </li>
                      <li>
                        Generalised muscle rigidity (may present as high airway pressures / difficult ventilation)
                      </li>
                      <li>
                        Falling <MathTex tex="\text{PaO}_2" /> / cyanosis and combined metabolic + respiratory acidosis
                      </li>
                      <li>Hyperkalaemia</li>
                    </ul>
                  </td>
                </tr>
                <tr>
                  <td className="p-3.5 font-semibold align-top">Late</td>
                  <td className="p-3.5 align-top">
                    <ul className="list-disc pl-4 space-y-1">
                      <li>Rhabdomyolysis, myoglobinuria, and markedly elevated CK</li>
                      <li>Coagulopathy / DIC</li>
                      <li>Acute renal failure, ventricular arrhythmias, and cardiac arrest</li>
                    </ul>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
          <div className="p-4 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] text-sm">
            <strong>Key Differentials:</strong> Anaphylaxis, thyroid storm, neuroleptic malignant syndrome (NMS), serotonin syndrome, and phaeochromocytoma. Unlike cytokine-mediated fever, MH is a{' '}
            <strong>true hyperthermia</strong> (excessive peripheral heat production with a normal hypothalamic set-point).
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            3. Management
          </h5>

          <div className="space-y-2.5">
            <h6 className="font-serif text-base sm:text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              A. Immediate Crisis Protocol
            </h6>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                Declare an emergency &amp; call for senior help/ODPs; aim to finish surgery as soon as possible.
              </li>
              <li>
                <strong>Remove all triggers:</strong> Turn off volatile agents, disconnect from the anaesthetic machine, and hyperventilate with 100% <MathTex tex="\text{O}_2" /> via a clean, vapour-free breathing circuit (or dedicated vapour-free machine / activated charcoal filters) at high fresh gas flows to wash out <MathTex tex="\text{CO}_2" /> and volatiles.
              </li>
              <li>
                <strong>Switch to TIVA:</strong> Maintain anaesthesia with propofol (safe agents also include opioids, thiopental, etomidate, ketamine, benzodiazepines, <MathTex tex="\text{N}_2\text{O}" />, local anaesthetics, and non-depolarising neuromuscular blockers).
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h6 className="font-serif text-base sm:text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              B. Definitive Therapy: Dantrolene Sodium
            </h6>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Mechanism:</strong> Binds directly to RYR1 to inhibit further <MathTex tex="\text{Ca}^{2+}" /> release from the sarcoplasmic reticulum without altering neuromuscular junction transmission.
              </li>
              <li>
                <strong>Preparation:</strong> Supplied as <strong>20 mg</strong> vials (containing <strong>3 g mannitol</strong> and sodium hydroxide) reconstituted in <strong>60 mL sterile water</strong> ONLY (alkaline pH ~9.5; avoid saline or dextrose as they cause precipitation).
              </li>
              <li>
                <strong>Dosing:</strong> Initial bolus of <strong>2&ndash;3 mg/kg</strong> (typically <strong>2.5 mg/kg</strong>; ~200 mg for a 70&ndash;80 kg adult), repeating <strong>1 mg/kg every 5&ndash;10 minutes</strong> until signs resolve (<MathTex tex="\text{ETCO}_2 < 6\text{ kPa}" /> and temperature <MathTex tex="< 38.5^\circ\text{C}" />). If cumulative doses <MathTex tex="> 10\text{ mg/kg}" /> are required without response, reconsider the diagnosis.
              </li>
              <li>
                <strong>Recrudescence:</strong> Occurs in ~25% of cases; continue maintenance dosing (<strong>1 mg/kg IV every 4&ndash;6 hours</strong> for 24&ndash;48 hours).
              </li>
              <li>
                <strong>Critical Interaction:</strong> Strictly avoid calcium channel blockers (especially verapamil), as co-administration with dantrolene can precipitate severe hyperkalaemia and myocardial depression.
              </li>
            </ul>
          </div>

          <div className="space-y-2.5">
            <h6 className="font-serif text-base sm:text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              C. Supportive Care &amp; Follow-Up
            </h6>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>Active Cooling:</strong> Administer cold IV fluids (<MathTex tex="4^\circ\text{C}" />), apply surface ice packs (axillae, groin, neck), and consider body cavity lavage; stop active cooling at <MathTex tex="38.5^\circ\text{C}" /> to prevent rebound hypothermia.
              </li>
              <li>
                <strong>Treat Complications:</strong>
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <em>Hyperkalaemia:</em> IV calcium chloride/gluconate, insulin&ndash;dextrose, and sodium bicarbonate.
                  </li>
                  <li>
                    <em>Acidosis:</em> Hyperventilation and IV sodium bicarbonate guided by arterial blood gases.
                  </li>
                  <li>
                    <em>Rhabdomyolysis &amp; AKI:</em> Aggressive IV fluid hydration and mannitol/furosemide diuresis targeting urine output <MathTex tex="\ge 2\text{ mL/kg/h}" />.
                  </li>
                  <li>
                    <em>Arrhythmias &amp; DIC:</em> Amiodarone or <MathTex tex="\beta" />-blockers for arrhythmias (avoid CCBs); blood products as guided by coagulation studies.
                  </li>
                </ul>
              </li>
              <li>
                <strong>ICU Transfer:</strong> Admit for invasive monitoring (core temperature, arterial line, urinary catheter) and serial blood gases, CK, <MathTex tex="\text{K}^+" />, and coagulation profiling.
              </li>
              <li>
                <strong>Post-Crisis Diagnosis &amp; Counselling:</strong> Refer the patient and first-degree relatives to a specialist MH centre for genetic screening (RYR1/CACNA1S) and gold-standard <strong>In Vitro Contracture Testing (IVCT)</strong> on fresh vastus muscle biopsy exposed to <strong>2% halothane</strong> and <strong>2 mmol/L caffeine</strong>, classified as <strong>MHS</strong> (susceptible: abnormal contracture to both), <strong>MHE</strong> (equivocal: abnormal contracture to one), or <strong>MHN</strong> (normal: no abnormal contracture).
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 13 */}
      <section id="inh-sec-12" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          13. Important Drug Interactions
        </h4>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Non-Depolarizing Neuromuscular Blocking Drugs (NMBDs):</strong> Volatile agents produce synergistic, concentration-dependent{' '}
            <strong>potentiation of competitive NMBDs (vecuronium, rocuronium, atracurium)</strong>, reducing muscle relaxant dose requirements by{' '}
            <strong>30% to 50%</strong> and significantly prolonging their clinical duration. Mechanism: depression of spinal motor horn efferents, direct muscle relaxation, and non-specific post-junctional membrane desensitization. (Order of potentiation:{' '}
            <strong>Desflurane <MathTex tex="\ge" /> Sevoflurane <MathTex tex=">" /> Isoflurane <MathTex tex=">" /> Halothane</strong>).
          </li>
          <li>
            <strong>Exogenous Sympathomimetics / Adrenaline:</strong> Sensitization of the myocardium to catecholamine-induced ventricular dysrhythmias. Safe submucosal infiltration limits for adrenaline are strictly capped with{' '}
            <strong>halothane (max 1–2 mcg/kg / 10 mL of 1:100,000 solution per 10 min)</strong>, whereas higher doses are tolerated with isoflurane and sevoflurane (up to 5 mcg/kg).
          </li>
          <li>
            <strong>Sedatives &amp; Opioids:</strong> Intravenous co-administration of{' '}
            <strong>fentanyl, remifentanil, morphine, midazolam, or propofol</strong> produces non-linear reductions in volatile MAC (up to a ceiling reduction of ~65–70% for opioids), but compounds systemic arterial hypotension and central hypoventilation.
          </li>
          <li>
            <strong>Antihypertensives (ACE-Is, ARBs, <MathTex tex="\beta" />-Blockers, CCBs):</strong> Blunting of sympathetic compensatory reflexes; combination with volatile-induced peripheral vasodilation can precipitate refractory intraoperative hypotension.
          </li>
          <li>
            <strong>Hepatic Enzyme Inducers:</strong> Chronic exposure to{' '}
            <strong>phenytoin, carbamazepine, ethanol, or isoniazid</strong> induces hepatic{' '}
            <strong>CYP2E1</strong>, accelerating biotransformation of volatile agents and elevating the production of fluoride and trifluoroacetylated intermediates.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 14: MASTER COMPARISON TABLE */}
      <section id="inh-sec-master-table" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          14. Master Comparison Table
        </h4>
        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/30">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Agent</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">MW</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">BP (&deg;C)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">SVP at 20&deg;C</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">MAC (%)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Blood:Gas (<MathTex tex="\lambda" />)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Oil:Gas (<MathTex tex="\lambda" />)</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Metabolism</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Halothane</td>
                <td className="p-3.5 font-mono tabular-nums">197.4</td>
                <td className="p-3.5 font-mono tabular-nums">50.2</td>
                <td className="p-3.5 font-mono tabular-nums">32 kPa (244 mmHg)</td>
                <td className="p-3.5 font-mono tabular-nums">0.75</td>
                <td className="p-3.5 font-mono tabular-nums">2.40–2.54</td>
                <td className="p-3.5 font-mono tabular-nums">224</td>
                <td className="p-3.5 font-mono tabular-nums">~20%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Isoflurane</td>
                <td className="p-3.5 font-mono tabular-nums">184.5</td>
                <td className="p-3.5 font-mono tabular-nums">48.5</td>
                <td className="p-3.5 font-mono tabular-nums">32 kPa (240 mmHg)</td>
                <td className="p-3.5 font-mono tabular-nums">1.15</td>
                <td className="p-3.5 font-mono tabular-nums">1.40</td>
                <td className="p-3.5 font-mono tabular-nums">97–98</td>
                <td className="p-3.5 font-mono tabular-nums">0.2%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Enflurane</td>
                <td className="p-3.5 font-mono tabular-nums">184.5</td>
                <td className="p-3.5 font-mono tabular-nums">56.5</td>
                <td className="p-3.5 font-mono tabular-nums">23.3 kPa (175 mmHg)</td>
                <td className="p-3.5 font-mono tabular-nums">1.68</td>
                <td className="p-3.5 font-mono tabular-nums">1.90</td>
                <td className="p-3.5 font-mono tabular-nums">98</td>
                <td className="p-3.5 font-mono tabular-nums">2.0%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Sevoflurane</td>
                <td className="p-3.5 font-mono tabular-nums">200.1</td>
                <td className="p-3.5 font-mono tabular-nums">58.5</td>
                <td className="p-3.5 font-mono tabular-nums">22.7 kPa (170 mmHg)</td>
                <td className="p-3.5 font-mono tabular-nums">1.80–2.0</td>
                <td className="p-3.5 font-mono tabular-nums">0.65–0.69</td>
                <td className="p-3.5 font-mono tabular-nums">47–53</td>
                <td className="p-3.5 font-mono tabular-nums">3–5%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Desflurane</td>
                <td className="p-3.5 font-mono tabular-nums">168.0</td>
                <td className="p-3.5 font-mono tabular-nums">22.8–23.5</td>
                <td className="p-3.5 font-mono tabular-nums">88.5 kPa (669 mmHg)</td>
                <td className="p-3.5 font-mono tabular-nums">6.0–6.6</td>
                <td className="p-3.5 font-mono tabular-nums">0.42–0.45</td>
                <td className="p-3.5 font-mono tabular-nums">19–29</td>
                <td className="p-3.5 font-mono tabular-nums">0.02%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Nitrous Oxide</td>
                <td className="p-3.5 font-mono tabular-nums">44.0</td>
                <td className="p-3.5 font-mono tabular-nums">&minus;88.5</td>
                <td className="p-3.5 font-mono tabular-nums">5200 kPa (gas)</td>
                <td className="p-3.5 font-mono tabular-nums">104–105</td>
                <td className="p-3.5 font-mono tabular-nums">0.46–0.47</td>
                <td className="p-3.5 font-mono tabular-nums">1.4</td>
                <td className="p-3.5 font-mono tabular-nums">&lt;0.01%</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Xenon</td>
                <td className="p-3.5 font-mono tabular-nums">131.3</td>
                <td className="p-3.5 font-mono tabular-nums">&minus;108.1</td>
                <td className="p-3.5 font-mono tabular-nums">5800 kPa (gas)</td>
                <td className="p-3.5 font-mono tabular-nums">63–71</td>
                <td className="p-3.5 font-mono tabular-nums">0.115–0.14</td>
                <td className="p-3.5 font-mono tabular-nums">1.9</td>
                <td className="p-3.5 font-mono tabular-nums">0% (inert)</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 15: MASTER EXAM PITFALLS */}
      <section id="inh-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          15. Master Exam Pitfalls &amp; Tips Summary
        </h4>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Factors That Alter MAC vs. Factors That Alter <MathTex tex="\mathbf{F_A/F_I}" />
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Listing &ldquo;increased minute ventilation&rdquo;, &ldquo;cardiac output&rdquo;, or &ldquo;blood:gas solubility&rdquo; when asked for factors that alter MAC.
            </li>
            <li>
              <strong>The Fact:</strong> Physiological delivery variables affect{' '}
              <strong>the rate of rise of alveolar concentration (<MathTex tex="\mathbf{F_A/F_I}" />)</strong>, <em>not</em> the intrinsic sensitivity of the CNS (MAC). MAC is altered strictly by factors affecting central neurobiology (temperature, age, catecholamines, pregnancy, co-administered CNS depressants).
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Failing to Plot the Inhalational Log Dose-Response Curve Correctly
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Placing MAC on the Y-axis, omitting units, or failing to identify MAC as an <MathTex tex="\text{ED}_{50}" />.
            </li>
            <li>
              <strong>The Fact:</strong> In viva/SAQs:
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  <strong>X-axis:</strong> Log alveolar concentration of the agent (in{' '}
                  <strong>volume % or kPa at 1 atmosphere</strong>).
                </li>
                <li>
                  <strong>Y-axis:</strong> Percentage of the population showing{' '}
                  <strong>absence of purposeful movement</strong> in response to a standard skin incision.
                </li>
                <li>
                  <strong>Median Point:</strong> The 50% response point projected down to the X-axis is the{' '}
                  <strong><MathTex tex="\mathbf{\text{ED}_{50}}" />, which precisely defines MAC</strong>.
                </li>
              </ul>
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Assuming the Concentration Effect Applies to Elimination
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Explaining volatile recovery by stating that the concentration effect accelerates elimination.
            </li>
            <li>
              <strong>The Fact:</strong> The concentration effect relies on delivering high inspired concentrations (<MathTex tex="\ge 50\%" />) to drive alveolar volume shrinkage and tracheal in-flow. During recovery,{' '}
              <strong>the inspired concentration is zero and cannot be reduced below zero</strong>; hence, the concentration effect has zero role in washout kinetics.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Drawing the <MathTex tex="\mathbf{F_A/F_{A0}}" /> Washout Curve Inaccurately
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Beginning the washout curve at zero or omitting the multi-exponential knee and tail.
            </li>
            <li>
              <strong>The Fact:</strong> The curve{' '}
              <strong>must start at 1.0 on the Y-axis at time zero</strong>, fall rapidly during the initial phase (vessel-rich clearing), bend at the <strong>knee</strong> (muscle washout), and flatten into an extended{' '}
              <strong>tail</strong> (slow release of lipid-stored agent from adipose tissue). Desflurane must be depicted as the lowest curve with the shortest tail.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Misattributing Sevoflurane&apos;s Lack of Nephrotoxicity
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating that sevoflurane cannot cause kidney injury because it produces low levels of fluoride.
            </li>
            <li>
              <strong>The Fact:</strong> Sevoflurane biotransformation frequently produces serum inorganic fluoride levels <MathTex tex="> 50\ \mu\text{mol/L}" />. It does not cause polyuric nephrogenic diabetes insipidus because it is metabolized{' '}
              <strong>hepatically</strong> (and cleared rapidly by the lungs), unlike methoxyflurane, which is metabolized{' '}
              <strong>locally within renal tubular cells by renal CYP2E1</strong>.
            </li>
          </ul>
        </div>

        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            6. Desflurane Sympathetic Stimulation Nuance
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Stating desflurane causes steady-state tachycardia.
            </li>
            <li>
              <strong>The Fact:</strong> Desflurane-induced hypertension and tachycardia are{' '}
              <strong>
                transient phenomena triggered by abrupt, rapid step-increases in dialed inspired concentration
              </strong>
              , stimulating irritant receptors in the tracheobronchial tree. It does not occur during slow, gradual titration or steady-state maintenance.
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <InhalationalAgentsPyqSection />
    </div>
  );
}
