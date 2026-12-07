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
            B. The Driving Force: Partial Pressure Gradients (<MathTex tex="\mathbf{P_A \rightleftharpoons P_a \rightleftharpoons P_{\text{brain}}}" />)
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
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="inh-sec-5" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Mechanism of Action: The Quantum &amp; Molecular Paradigm
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Classical Historical Theories &amp; Their Limitations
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
          6. Factors Affecting Pharmacokinetics &amp; Speed of Onset (<MathTex tex="\mathbf{F_A/F_I}" /> Rise)
        </h4>
        <p>
          The rate of rise of alveolar concentration (<MathTex tex="\mathbf{F_A}" />) relative to inspired concentration (<MathTex tex="\mathbf{F_I}" />) dictates the speed of induction. It reflects the mathematical equilibrium:
        </p>

        <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] p-4 text-center">
          <MathTex tex="\text{Rate of } F_A \text{ Rise} = \text{Delivery (Input to Alveoli)} - \text{Uptake (Loss from Alveoli into Blood)}" display />
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                   THE FA / FI WASH-IN PROFILE OVER TIME
       FA / FI
        1.0 ┌─────────────────────────────────────────────── N2O (0.47)
            │                                  ─── - - - - - Desflurane (0.42)
        0.8 │                         ────────
            │               ─────────                        Sevoflurane (0.69)
        0.6 │       ────────
            │  ─────                                         Isoflurane (1.40)
        0.4 │──
            │                                                Halothane (2.50)
        0.2 │
            │
          0 └───────────────────────────────────────────────► Time (min)
            0        10        20        30        40`}</pre>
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
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 7 */}
      <section id="inh-sec-7" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Minimum Alveolar Concentration (MAC) &amp; Clinical Dosing
        </h4>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            A. Definition &amp; Rigorous Exam Criteria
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

          <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
            <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                     LOG CONCENTRATION-RESPONSE RELATIONSHIP
     % Immobile
     100 ┌─────────────────────────────────────────────── ED95 (1.3 MAC)
         │                                       /
      50 │───────────────────────●──────────────/         ED50 (1.0 MAC)
         │                     / │
         │                    /  │                        MAC-awake (0.3–0.5 MAC)
         │        ●──────────/   │
       0 └────────┼──────────────┼──────────────────────► Alveolar Conc. (vol% / kPa)
               MAC-awake        1.0 MAC`}</pre>
          </div>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            B. Related Clinical MAC Subtypes
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{awake}}}" />:</strong> The alveolar concentration at which 50% of patients open their eyes or respond appropriately to verbal commands during emergence. For most volatile agents,{' '}
              <MathTex tex="\text{MAC}_{\text{awake}} \approx \mathbf{0.3\text{ to }0.5\text{ MAC}}" />. (For <MathTex tex="\text{N}_2\text{O}" />, it is higher: <MathTex tex="\sim 0.65\text{ MAC}" />).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{BAR}}}" /> (Blockade of Autonomic Response):</strong> The alveolar concentration required to prevent adrenergic and cardiovascular responses (hypertension, tachycardia) to surgical incision in 50% of patients. Typically{' '}
              <MathTex tex="\mathbf{1.5\text{ to }2.0\text{ MAC}}" /> (attenuated significantly by co-administered opioids).
            </li>
            <li>
              <strong><MathTex tex="\mathbf{\text{MAC}_{\text{intubation}}}" />:</strong> Alveolar concentration suppressing movement and laryngeal spasm during endotracheal intubation (<MathTex tex="\approx \mathbf{1.3\text{ to }1.5\text{ MAC}}" /> without neuromuscular blockade).
            </li>
          </ul>
        </div>

        <div className="space-y-4">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            C. Standard Physical Constants &amp; MAC Values (Adult 30–55 Years)
          </h5>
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

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                       HEPATIC CYTOCHROME P450 METABOLISM (CYP2E1)
                                            │
         ┌──────────────────────────────────┴──────────────────────────────────┐
         ▼                                                                     ▼
OXIDATIVE DEHALOGENATION                                          REDUCTIVE PATHWAY (HYPOXIA)
(Halothane 20%, Isoflurane 0.2%, Desflurane 0.02%)                (Halothane under severe hepatic hypoxia)
• Catalyzed by CYP2E1:                                            • Produces chlorofluorocarbons:
  R–CF3  ──>  Trifluoroacetyl (TFA) Halide                        • Forms reactive free radical intermediates
• TFA reacts covalently with hepatic microsomal                    that attack lipid membranes, driving
  proteins:                                                        centrilobular necrosis.
  TFA + Lysine  ──>  TFA-Protein Adduct (Neoantigen)
• Susceptible individuals form anti-TFA antibodies:
  Re-exposure triggers massive immune-mediated
  Type II T-cell necroinflammatory destruction
  = Fulminant Halothane Hepatitis (50–75% mortality)`}</pre>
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

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25 bg-[#231F20] text-[#FFFFFF] p-5">
          <pre className="font-mono text-xs sm:text-sm leading-snug text-[#E5B83B]">{`                 ALVEOLAR ELIMINATION WASHOUT CURVES (FA / FA0)
     FA / FA0
     1.0 ┌───────────────────────────────────────────────────────────
         │ \
         │  \                 Rapid Phase: Clearing of vessel-rich lung/brain
     0.1 │   \                compartments (governed by λ b:g)
         │    \─────
         │          \         Knee: Transition to muscle clearance
    0.01 │           ───────  Tail: Slow release from adipose stores
         │
       0 └──────────────────────────────────────────────────────────► Time (min)`}</pre>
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

      {/* SECTION 12 */}
      <section id="inh-sec-12" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          12. Important Drug Interactions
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

      {/* SECTION 13: MASTER EXAM PITFALLS */}
      <section id="inh-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          13. Master Exam Pitfalls &amp; Tips Summary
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
