import React from 'react';
import { MathTex } from './MathTex';
import { AntiarrhythmicsPyqSection } from './AntiarrhythmicsPyqSection';

export function AntiarrhythmicsContent() {
  return (
    <div className="space-y-10 leading-relaxed text-[15.5px] text-[#231F20] dark:text-[#E6E2DA]">
      {/* Header */}
      <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
        <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
          <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
            Subsection 22
          </span>
          <span aria-hidden="true">·</span>
          <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
        </div>
        <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
          Antiarrhythmics
        </h3>
      </header>

      {/* SECTION 1 */}
      <section id="aa-sec-1" className="scroll-mt-6 space-y-5">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          1. Definition of Antiarrhythmics
        </h4>
        <p>
          <strong className="font-semibold text-[#231F20] dark:text-[#FFFFFF]">
            Antiarrhythmic agents
          </strong>{' '}
          are pharmacological compounds that terminate, suppress, or prevent cardiac rhythm disorders (tachyarrhythmias or ectopy) by modulating cardiac electrophysiology.
        </p>
        <p>Their therapeutic objectives are achieved through three physiological mechanisms:</p>
        <ol className="list-decimal pl-5 space-y-2.5">
          <li>
            <strong>Depressing automaticity:</strong> Decreasing the slope of Phase 4 spontaneous diastolic depolarization in pacemaker and ectopic foci.
          </li>
          <li>
            <strong>Slowing conduction velocity:</strong> Decreasing the maximal rate of Phase 0 depolarization (<MathTex tex="V_{\text{max}}" /> or <MathTex tex="dV/dt" />), transforming bidirectional conduction block into an unexcitable zone to extinguish re-entrant circuits.
          </li>
          <li>
            <strong>Extending refractoriness:</strong> Prolonging the effective refractory period (ERP) relative to the action potential duration (APD), rendering tissue unresponsive to premature wavefronts.
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 2 */}
      <section id="aa-sec-2" className="scroll-mt-6 space-y-8">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          2. The Vaughan-Williams Classification System
        </h4>
        <p>
          The Vaughan-Williams classification (originally proposed by Miles Vaughan Williams and modified by Bramah Singh) categorizes antiarrhythmics into four fundamental classes based on their primary electrophysiological action on the cardiac action potential:
        </p>

        {/* Vaughan-Williams Classification Diagram */}
        <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
          <svg
            viewBox="0 0 820 270"
            className="w-full max-w-3xl h-auto block font-sans not-italic"
            style={{ fontStyle: 'normal' }}
            role="img"
            aria-label="Vaughan-Williams classification of antiarrhythmic drugs into Classes I, II, III, and IV"
          >
            <defs>
              <marker id="aa-vw-arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto">
                <path d="M0,1 L9,5 L0,9 Z" fill="#1E3A8A" />
              </marker>
            </defs>

            <rect x="210" y="6" width="400" height="36" rx="8" fill="#1E3A8A" />
            <text x="410" y="29" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
              VAUGHAN&ndash;WILLIAMS CLASSIFICATION
            </text>

            <line x1="410" y1="42" x2="410" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="58" x2="712" y2="58" stroke="#1E3A8A" strokeWidth="2" />
            <line x1="108" y1="58" x2="108" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#aa-vw-arr)" />
            <line x1="309" y1="58" x2="309" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#aa-vw-arr)" />
            <line x1="511" y1="58" x2="511" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#aa-vw-arr)" />
            <line x1="712" y1="58" x2="712" y2="74" stroke="#1E3A8A" strokeWidth="2" markerEnd="url(#aa-vw-arr)" />

            {/* Class I */}
            <rect x="14" y="78" width="188" height="180" rx="10" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.6" />
            <rect x="14" y="78" width="188" height="44" rx="10" fill="#1D4ED8" />
            <text x="108" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">CLASS I</text>
            <text x="108" y="113" textAnchor="middle" fill="#DBEAFE" fontSize="10">Fast Na&plus; Channel Blockade</text>
            <text x="26" y="148" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Ia: Mod / Prolonged APD</text>
            <text x="26" y="176" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Ib: Fast / Shortened APD</text>
            <text x="26" y="204" fill="#1E293B" fontSize="11.5" fontWeight="700">&bull; Ic: Slow / Unchanged APD</text>

            {/* Class II */}
            <rect x="215" y="78" width="188" height="180" rx="10" fill="#ECFDF5" stroke="#059669" strokeWidth="1.6" />
            <rect x="215" y="78" width="188" height="44" rx="10" fill="#059669" />
            <text x="309" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">CLASS II</text>
            <text x="309" y="113" textAnchor="middle" fill="#D1FAE5" fontSize="10">&beta;-Adrenoceptor Antagonism</text>
            <text x="309" y="154" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Esmolol,</text>
            <text x="309" y="174" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Metoprolol,</text>
            <text x="309" y="194" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Propranolol</text>

            {/* Class III */}
            <rect x="417" y="78" width="188" height="180" rx="10" fill="#FFFBEB" stroke="#D97706" strokeWidth="1.6" />
            <rect x="417" y="78" width="188" height="44" rx="10" fill="#D97706" />
            <text x="511" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">CLASS III</text>
            <text x="511" y="113" textAnchor="middle" fill="#FEF3C7" fontSize="10">K&plus; Channel Blockade</text>
            <text x="511" y="154" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Amiodarone,</text>
            <text x="511" y="174" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Sotalol,</text>
            <text x="511" y="194" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Ibutilide</text>

            {/* Class IV */}
            <rect x="618" y="78" width="188" height="180" rx="10" fill="#F5F3FF" stroke="#7C3AED" strokeWidth="1.6" />
            <rect x="618" y="78" width="188" height="44" rx="10" fill="#7C3AED" />
            <text x="712" y="98" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="700">CLASS IV</text>
            <text x="712" y="113" textAnchor="middle" fill="#EDE9FE" fontSize="10">L-Type Ca&sup2;&plus; Antagonism</text>
            <text x="712" y="154" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Verapamil,</text>
            <text x="712" y="174" textAnchor="middle" fill="#1E293B" fontSize="11.5" fontWeight="600">Diltiazem</text>
          </svg>
        </div>

        {/* Class I */}
        <div id="aa-class-1" className="scroll-mt-6 space-y-5 pt-2">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class I: Voltage-Gated Fast Sodium Channel Blockers
          </h5>
          <p>
            Class I agents bind to and inhibit voltage-gated fast <MathTex tex="\text{Na}^+" /> channels (<MathTex tex="\text{Nav}1.5" />), reducing the fast inward sodium current (<MathTex tex="I_{\text{Na}}" />) responsible for Phase 0 depolarization in working atrial, ventricular, and Purkinje myocytes.
          </p>
          <p>
            They exhibit <strong>use-dependence (state-dependence)</strong>: they bind preferentially to channels in their open or inactivated states during rapid heart rates and dissociate during diastole. Subclassification into Ia, Ib, and Ic is determined by their receptor kinetics (dissociation time constants, <MathTex tex="\tau_{\text{recovery}}" />) and their net effect on action potential duration (APD) and effective refractory period (ERP):
          </p>

          {/* Class I Subclassification Spectrum */}
          <div className="rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-6 flex flex-col items-center not-italic">
            <svg
              viewBox="0 0 820 260"
              className="w-full max-w-3xl h-auto block font-sans not-italic"
              style={{ fontStyle: 'normal' }}
              role="img"
              aria-label="Class I antiarrhythmic subclassification spectrum comparing Ia, Ib, and Ic sodium channel dissociation kinetics, Phase 0 slope, and ERP/APD effect"
            >
              <rect x="0" y="0" width="820" height="36" rx="8" fill="#1E3A8A" />
              <text x="410" y="23" textAnchor="middle" fill="#FFFFFF" fontSize="13.5" fontWeight="700" letterSpacing="0.8">
                CLASS I SUBCLASSIFICATION SPECTRUM (Na&plus; CHANNEL KINETICS)
              </text>

              {/* Header */}
              <rect x="10" y="46" width="120" height="30" rx="6" fill="#DBEAFE" />
              <text x="70" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Subclass</text>

              <rect x="138" y="46" width="260" height="30" rx="6" fill="#DBEAFE" />
              <text x="268" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Na&plus; Dissociation Kinetics</text>

              <rect x="406" y="46" width="205" height="30" rx="6" fill="#DBEAFE" />
              <text x="508" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">Phase 0 Slope (Vmax)</text>

              <rect x="619" y="46" width="191" height="30" rx="6" fill="#DBEAFE" />
              <text x="714" y="65" textAnchor="middle" fill="#1E3A8A" fontSize="12" fontWeight="700">ERP / APD Effect</text>

              {/* Row Ia */}
              <rect x="10" y="84" width="800" height="52" rx="8" fill="#EFF6FF" stroke="#1D4ED8" strokeWidth="1.5" />
              <rect x="18" y="92" width="104" height="36" rx="6" fill="#1D4ED8" />
              <text x="70" y="115" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Class Ia</text>
              <text x="268" y="115" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="600">Intermediate (&tau; = 1&ndash;10 s)</text>
              <text x="508" y="115" textAnchor="middle" fill="#1E293B" fontSize="12">Moderate depression</text>
              <rect x="640" y="94" width="148" height="32" rx="6" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.2" />
              <text x="714" y="114" textAnchor="middle" fill="#92400E" fontSize="12" fontWeight="700">Prolonged (&uarr;)</text>

              {/* Row Ib */}
              <rect x="10" y="144" width="800" height="52" rx="8" fill="#ECFDF5" stroke="#059669" strokeWidth="1.5" />
              <rect x="18" y="152" width="104" height="36" rx="6" fill="#059669" />
              <text x="70" y="175" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Class Ib</text>
              <text x="268" y="175" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="600">Fast (&tau; &lt; 1 s)</text>
              <text x="508" y="175" textAnchor="middle" fill="#1E293B" fontSize="12">Mild depression</text>
              <rect x="640" y="154" width="148" height="32" rx="6" fill="#D1FAE5" stroke="#059669" strokeWidth="1.2" />
              <text x="714" y="174" textAnchor="middle" fill="#065F46" fontSize="12" fontWeight="700">Shortened (&darr;)</text>

              {/* Row Ic */}
              <rect x="10" y="204" width="800" height="52" rx="8" fill="#FEF2F2" stroke="#DC2626" strokeWidth="1.5" />
              <rect x="18" y="212" width="104" height="36" rx="6" fill="#DC2626" />
              <text x="70" y="235" textAnchor="middle" fill="#FFFFFF" fontSize="13" fontWeight="700">Class Ic</text>
              <text x="268" y="235" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="600">Slow (&tau; &gt; 10 s)</text>
              <text x="508" y="235" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="600">Marked depression</text>
              <rect x="640" y="214" width="148" height="32" rx="6" fill="#E2E8F0" stroke="#475569" strokeWidth="1.2" />
              <text x="714" y="234" textAnchor="middle" fill="#1E293B" fontSize="12" fontWeight="700">Unchanged (&harr;)</text>
            </svg>
          </div>

          {/* Class Ia */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Class Ia (Intermediate Kinetics; Prolongs APD &amp; ERP)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Electrophysiological Mechanism:</strong> Exhibits intermediate association/dissociation kinetics with the <MathTex tex="\text{Na}^+" /> channel. Moderately depresses the Phase 0 upstroke (<MathTex tex="V_{\text{max}}" />). In addition to <MathTex tex="\text{Na}^+" /> blockade, Class Ia agents block the rapid delayed rectifier potassium current (<MathTex tex="I_{\text{Kr}}" />) during Phase 3, which delays repolarization and lengthens both APD and ERP.
              </li>
              <li>
                <strong>ECG Signatures:</strong> Prolonged PR interval, widened QRS complex, and prolonged QTc interval (risk of Torsades de Pointes).
              </li>
              <li>
                <strong>Examples:</strong> Quinidine, Procainamide, Disopyramide.
              </li>
            </ul>
            <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
              <img
                loading="lazy"
                decoding="async"
                src={`${import.meta.env.BASE_URL}assets/aistudio/1a_308cd0f2.png`}
                alt="Ventricular cardiac action potential graph comparing Normal (solid black) versus Class Ia antiarrhythmic effect (dashed red) showing moderate Phase 0 upstroke slowing and prolonged Phase 3 repolarization and action potential duration"
                className="w-full max-w-md h-auto object-contain"
              />
              <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
                Class Ia action potential profile: moderate depression of Phase 0 depolarization and prolongation of repolarization (APD &amp; ERP).
              </figcaption>
            </figure>
          </div>

          {/* Class Ib */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Class Ib (Fast Kinetics; Shortens APD &amp; ERP)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Electrophysiological Mechanism:</strong> Binds and rapidly dissociates from fast <MathTex tex="\text{Na}^+" /> channels (<MathTex tex="\tau < 1\text{ second}" />). Because dissociation is rapid during diastole, they have minimal effect on Phase 0 in normal tissue at physiological rates. They bind selectively to inactivated <MathTex tex="\text{Na}^+" /> channels in depolarized, ischaemic myocardium and block the late inward sodium current (<MathTex tex="I_{\text{Na-late}}" />), which accelerates Phase 3 repolarization and shortens both APD and ERP.
              </li>
              <li>
                <strong>ECG Signatures:</strong> Negligible effect on QRS at normal rates; may slightly shorten the QT interval.
              </li>
              <li>
                <strong>Examples:</strong> Lidocaine (Lignocaine), Mexiletine, Phenytoin.
              </li>
            </ul>
            <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
              <img
                loading="lazy"
                decoding="async"
                src={`${import.meta.env.BASE_URL}assets/aistudio/1b_a69ca2d4.png`}
                alt="Ventricular cardiac action potential graph comparing Normal (solid black) versus Class Ib antiarrhythmic effect (dashed blue) showing accelerated Phase 3 repolarization and shortened action potential duration"
                className="w-full max-w-md h-auto object-contain"
              />
              <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
                Class Ib action potential profile: accelerated Phase 3 repolarization with shortened APD and ERP.
              </figcaption>
            </figure>
          </div>

          {/* Class Ic */}
          <div className="space-y-2.5 pt-2">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Class Ic (Slow Kinetics; Unchanged APD &amp; ERP)
            </h6>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                <strong>Electrophysiological Mechanism:</strong> Exhibits very slow association and dissociation kinetics (<MathTex tex="\tau > 10\text{ seconds}" />). They remain bound across consecutive cardiac cycles, producing profound, indiscriminate depression of Phase 0 upstroke (<MathTex tex="V_{\text{max}}" />) and significantly slowing conduction velocity across the His-Purkinje and ventricular myocardium. They have virtually no effect on potassium currents, leaving APD and repolarization unchanged.
              </li>
              <li>
                <strong>ECG Signatures:</strong> Marked widening of the QRS complex and prolongation of the PR interval; QT interval remains unchanged (except secondary to QRS widening).
              </li>
              <li>
                <strong>Examples:</strong> Flecainide, Propafenone, Moricizine.
              </li>
            </ul>
            <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
              <img
                loading="lazy"
                decoding="async"
                src={`${import.meta.env.BASE_URL}assets/aistudio/1c_643376b4.png`}
                alt="Ventricular cardiac action potential graph comparing Normal (solid black) versus Class Ic antiarrhythmic effect (dashed green) showing marked Phase 0 upstroke slowing with unchanged Phase 3 repolarization and action potential duration"
                className="w-full max-w-md h-auto object-contain"
              />
              <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
                Class Ic action potential profile: marked depression of Phase 0 depolarization with unchanged APD and ERP.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Class II */}
        <div id="aa-class-2" className="scroll-mt-6 space-y-3 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class II: <MathTex tex="\beta" />-Adrenergic Receptor Antagonists
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Electrophysiological Mechanism:</strong> Competitive antagonism of catecholamines at cardiac <MathTex tex="\beta_1" />-adrenoceptors uncouples stimulatory <MathTex tex="G_s" /> proteins, lowering adenylyl cyclase activity and reducing intracellular cAMP and protein kinase A (PKA) activation. In pacemaker tissue (SA and AV nodes), this decreases the slope of Phase 4 spontaneous diastolic depolarization by suppressing the inward &ldquo;funny&rdquo; current (<MathTex tex="I_f" />) and the L-type calcium current (<MathTex tex="I_{\text{Ca-L}}" />). This prolongs AV nodal conduction velocity and refractory periods (negative dromotropy).
            </li>
            <li>
              <strong>ECG Signatures:</strong> Sinus bradycardia, prolonged PR interval.
            </li>
            <li>
              <strong>Examples:</strong> Esmolol (cardioselective, ultra-short acting; metabolized by RBC esterases), Metoprolol, Atenolol, Propranolol.
            </li>
          </ul>
          <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/2_9a4e6266.png`}
              alt="Pacemaker cardiac action potential graph comparing Normal (solid black) versus beta-blockade (dashed blue) showing decreased slope of Phase 4 spontaneous diastolic depolarization and prolonged time to threshold"
              className="w-full max-w-md h-auto object-contain"
            />
            <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
              Class II pacemaker action potential profile: reduced slope of Phase 4 spontaneous diastolic depolarization (<MathTex tex="\beta" />-blockade).
            </figcaption>
          </figure>
        </div>

        {/* Class III */}
        <div id="aa-class-3" className="scroll-mt-6 space-y-3 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class III: Potassium Channel Blockers (Repolarization Extenders)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Electrophysiological Mechanism:</strong> Block the outward delayed rectifier potassium currents (predominantly <MathTex tex="I_{\text{Kr}}" /> and <MathTex tex="I_{\text{Ks}}" />) responsible for Phase 3 repolarization in cardiac myocytes. By retarding potassium efflux, they flatten the slope of Phase 3, substantially prolonging the APD and the effective refractory period (ERP) without depressing Phase 0 upstroke.
            </li>
            <li>
              <strong>ECG Signatures:</strong> Prolongation of the QT and QTc intervals, T-wave flattening or inversion, emergence of U waves.
            </li>
            <li>
              <strong>Examples:</strong> Amiodarone, Sotalol (racemate: <MathTex tex="D" />-isomer has Class III action; <MathTex tex="L" />-isomer has Class II and III actions), Bretylium, Ibutilide, Dofetilide.
            </li>
          </ul>
          <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/3_dcba7ec9.png`}
              alt="Ventricular cardiac action potential graph comparing Normal (solid black) versus Class III antiarrhythmic effect (dashed orange) showing unchanged Phase 0 upstroke and prolonged Phase 3 repolarization and action potential duration"
              className="w-full max-w-md h-auto object-contain"
            />
            <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
              Class III action potential profile: unchanged Phase 0 depolarization with prolonged Phase 3 repolarization (APD &amp; ERP).
            </figcaption>
          </figure>
        </div>

        {/* Class IV */}
        <div id="aa-class-4" className="scroll-mt-6 space-y-3 pt-4 border-t border-[#D59F0F]/15">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Class IV: L-Type Calcium Channel Blockers
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Electrophysiological Mechanism:</strong> Bind specifically to the <MathTex tex="\alpha_1" />-subunit of voltage-gated L-type calcium channels (<MathTex tex="Ca_v1.2" />) in nodal tissue, stabilizing them in their closed, inactive state. In the SA and AV nodes—where Phase 0 depolarization is calcium-mediated rather than sodium-mediated—they decrease the amplitude and upstroke velocity of Phase 0, decrease sinus automaticity, and significantly slow AV nodal conduction while lengthening AV nodal ERP.
            </li>
            <li>
              <strong>ECG Signatures:</strong> Sinus bradycardia, prolonged PR interval, AV nodal block.
            </li>
            <li>
              <strong>Examples:</strong> Non-dihydropyridines: Verapamil (phenylalkylamine), Diltiazem (benzothiazepine).
            </li>
          </ul>
          <figure className="mt-3 rounded-xl border border-[#D59F0F]/25 bg-[#FFFFFF] p-4 sm:p-5 flex flex-col items-center">
            <img
              loading="lazy"
              decoding="async"
              src={`${import.meta.env.BASE_URL}assets/aistudio/4_d5c8bd6e.png`}
              alt="Pacemaker cardiac action potential graph comparing Normal (solid black) versus calcium-channel blockade (dashed blue) showing slowed Phase 0 upstroke velocity and delayed Phase 4 threshold attainment"
              className="w-full max-w-md h-auto object-contain"
            />
            <figcaption className="mt-2.5 text-xs text-[#5C5852] text-center">
              Class IV nodal action potential profile: reduced Phase 0 upstroke velocity and slower nodal conduction (<MathTex tex="\text{Ca}^{2+}" />-blockade).
            </figcaption>
          </figure>
        </div>

        {/* Mnemonics Box */}
        <div
          id="aa-vw-mnemonics"
          className="scroll-mt-6 rounded-2xl border border-[#D59F0F]/40 bg-[#D59F0F]/[0.08] p-6 sm:p-7 space-y-4"
        >
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Mnemonics for the Vaughan-Williams Classification
          </h5>
          <ol className="list-decimal pl-5 space-y-4">
            <li>
              <strong>Recalling Class Mechanisms (Classes I to IV): &ldquo;No Bad Potassium Channels&rdquo;</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>Class I: Na⁺ channel blockers</li>
                <li>Class II: Beta-blockers</li>
                <li>Class III: Potassium channel blockers</li>
                <li>Class IV: Calcium channel blockers</li>
              </ul>
            </li>
            <li>
              <strong>High-Yield Drug Mnemonics across All Classes:</strong>
              <ul className="list-disc pl-5 mt-1.5 space-y-1">
                <li>
                  Class Ia: &ldquo;1 Double Quarter Pounder&rdquo; <MathTex tex="\longrightarrow" /> Disopyramide, Quinidine, Procainamide.
                </li>
                <li>
                  Class Ib: &ldquo;...with Lettuce, Mayo and Tomato&rdquo; <MathTex tex="\longrightarrow" /> Lidocaine, Mexiletine, Tocainide (and Phenytoin).
                </li>
                <li>
                  Class Ic: &ldquo;...and more Fries Please&rdquo; <MathTex tex="\longrightarrow" /> Moricizine, Flecainide, Propafenone.
                </li>
                <li>
                  Class II: &ldquo;2 many <MathTex tex="\beta" />-blockers, lol&rdquo; <MathTex tex="\longrightarrow" /> Propranolol, Esmolol, Atenolol, Metoprolol.
                </li>
                <li>
                  Class III: &ldquo;So am I at Class III already?&rdquo; <MathTex tex="\longrightarrow" /> Sotalol, Amiodarone.
                </li>
                <li>
                  Class IV: &ldquo;A V and an I eh? / Calcium Channel Blockers&rdquo; <MathTex tex="\longrightarrow" /> Verapamil, Diltiazem.
                </li>
              </ul>
            </li>
          </ol>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 3 */}
      <section id="aa-sec-3" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          3. Weaknesses and Limitations of the Vaughan-Williams Classification
        </h4>
        <p>
          In postgraduate examinations (e.g., October 2016 Conjoint Examination, Question 4b), candidates are frequently asked to critique this classification. Full marks require identifying its core structural and clinical deficiencies:
        </p>
        <ol className="list-decimal pl-5 space-y-4">
          <li>
            <strong>Multiple / Overlapping Class Actions:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>Many drugs do not fit into a single category.</li>
              <li>
                <strong>The Amiodarone Dilemma:</strong> Classified as Class III, yet it exhibits all four Vaughan-Williams classes: fast <MathTex tex="\text{Na}^+" /> block (Class I), non-competitive <MathTex tex="\alpha" />- and <MathTex tex="\beta" />-blockade (Class II), delayed rectifier <MathTex tex="\text{K}^+" /> block (Class III), and L-type <MathTex tex="\text{Ca}^{2+}" /> block (Class IV).
              </li>
              <li>
                <strong>Sotalol:</strong> Consists of a racemic mixture where both enantiomers possess Class III <MathTex tex="I_{\text{Kr}}" /> blockade, but the <MathTex tex="L" />-enantiomer is also a potent non-selective Class II <MathTex tex="\beta" />-blocker.
              </li>
              <li>
                <strong>Quinidine:</strong> Exhibits Class Ia <MathTex tex="\text{Na}^+" /> blockade, Class III <MathTex tex="\text{K}^+" /> blockade, plus vagolytic and <MathTex tex="\alpha" />-adrenergic blocking properties.
              </li>
            </ul>
          </li>
          <li>
            <strong>Exclusion of Essential First-Line Antiarrhythmics:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                The framework completely ignores clinically indispensable drugs:
                <ul className="list-disc pl-5 mt-1 space-y-1">
                  <li>
                    <strong>Adenosine:</strong> Purinergic <MathTex tex="A_1" /> receptor agonist acting via <MathTex tex="G_i" /> to open <MathTex tex="I_{\text{K-ACh}}" /> channels and depress AV nodal conduction.
                  </li>
                  <li>
                    <strong>Digoxin:</strong> Cardiac glycoside inhibiting the <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump and enhancing vagal efferent activity at the AV node.
                  </li>
                  <li>
                    <strong>Magnesium Sulphate:</strong> Suppresses early afterdepolarizations (first-line in Torsades de Pointes) via calcium antagonism.
                  </li>
                  <li>
                    <strong>Ivabradine:</strong> Selectively blocks hyperpolarization-activated cyclic nucleotide-gated (HCN) &ldquo;funny&rdquo; channels (<MathTex tex="I_f" />) in the SA node.
                  </li>
                  <li>
                    <strong>Atropine:</strong> Muscarinic antagonist used to treat symptomatic bradyarrhythmias.
                  </li>
                </ul>
              </li>
            </ul>
          </li>
          <li>
            <strong>In Vitro vs. In Vivo Pathophysiological Disconnect:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                The classification was derived from the electrical behavior of normal animal myocardial cells in vitro.
              </li>
              <li>
                It fails to account for how ischaemia, hypoxaemia, acidosis, and abnormal membrane potentials alter drug binding. For instance, lidocaine is relatively inactive in normal myocardium at normal rates, but becomes active in ischaemic, depolarized ventricular tissue.
              </li>
            </ul>
          </li>
          <li>
            <strong>Failure to Account for Active Metabolites:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                Several drugs generate active metabolites with entirely different electrophysiological properties.
              </li>
              <li>
                Procainamide (Class Ia) is hepatic amidated/acetylated to N-acetylprocainamide (NAPA), which lacks sodium channel blocking actions and acts almost purely as a Class III <MathTex tex="\text{K}^+" /> channel blocker.
              </li>
            </ul>
          </li>
          <li>
            <strong>Lack of Anatomical and Clinical Correlation:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                The classification does not guide the clinician on whether a drug works for Supraventricular Tachycardias (SVT), Ventricular Tachycardias (VT), or both. (e.g., Lidocaine is ineffective in SVT, whereas Class Ic and Class III treat both).
              </li>
            </ul>
          </li>
          <li>
            <strong>Neglect of Proarrhythmic Toxicity:</strong>
            <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
              <li>
                It fails to predict drug-induced arrhythmogenicity. Class Ic agents, despite effectively suppressing premature ventricular beats, were demonstrated in the landmark CAST (Cardiac Arrhythmia Suppression Trial) to markedly increase mortality in patients with prior myocardial infarction due to lethal re-entrant proarrhythmia.
              </li>
            </ul>
          </li>
        </ol>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 4 */}
      <section id="aa-sec-uses" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          4. Classification According to Uses
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Indication</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Examples</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">SVT</td>
                <td className="p-3.5">
                  Digoxin, adenosine, verapamil, <MathTex tex="\beta" />-blockers
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">VT</td>
                <td className="p-3.5">Lignocaine, mexiletine</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">SVT/VT</td>
                <td className="p-3.5">Amiodarone, flecainide, procainamide, sotalol</td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Digoxin toxicity</td>
                <td className="p-3.5">Phenytoin</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 5 */}
      <section id="aa-sec-monographs" className="scroll-mt-6 space-y-10">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          5. Key Antiarrhythmic Drugs
        </h4>

        {/* Amiodarone */}
        <div id="aa-drug-amiodarone" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Amiodarone
          </h5>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Group &amp; Classification:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Class III Antiarrhythmic:</strong> Classified fundamentally as an outward potassium channel blocker.
                  </li>
                  <li>
                    <em>The Multi-Channel Reality:</em> It is an iodinated benzofuran derivative that exhibits electrophysiological properties across <strong>all four Vaughan-Williams classes</strong>:
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Class I:</strong> Fast inward <MathTex tex="\text{Na}^+" /> channel blockade (inhibits <MathTex tex="\text{Nav}1.5" />).
                      </li>
                      <li>
                        <strong>Class II:</strong> Non-competitive antagonism of <MathTex tex="\alpha" />- and <MathTex tex="\beta" />-adrenoceptors (reduces receptor density and uncouples adenylyl cyclase).
                      </li>
                      <li>
                        <strong>Class III:</strong> Prolongs repolarization via blockade of the delayed outward <MathTex tex="\text{K}^+" /> currents (<MathTex tex="I_{\text{Kr}}, I_{\text{Ks}}" />).
                      </li>
                      <li>
                        <strong>Class IV:</strong> L-type calcium channel blockade (inhibits inward <MathTex tex="I_{\text{Ca-L}}" />).
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Commercial Preparation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Oral:</strong> 100 mg and 200 mg tablets of amiodarone hydrochloride.
                  </li>
                  <li>
                    <strong>Parenteral:</strong> Ampoules and pre-filled syringes containing <strong>50 mg/mL</strong> (150 mg in 3 mL). Formulated with solvent excipients (polysorbate 80 and benzyl alcohol) which possess intrinsic negative inotropic and vasodilatory properties; must be diluted strictly in <strong>5% dextrose</strong> (incompatible with normal saline, causing precipitation).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Directly decreases outward delayed <MathTex tex="\text{K}^+" /> conductance during Phase 3 of the myocardial action potential.
                  </li>
                  <li>
                    Inhibits inward <MathTex tex="\text{Na}^+" /> and <MathTex tex="\text{Ca}^{2+}" /> currents and uncouples myocardial <MathTex tex="\beta" />-adrenoceptors from adenylyl cyclase.
                  </li>
                  <li>
                    Significantly depresses the slope of <strong>Phase 4 spontaneous diastolic depolarization</strong> in SA and AV nodal pacemaker tissue, slowing automaticity and dromotropy.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Indications:</strong> Ventricular tachyarrhythmias (pulseless VT, ventricular fibrillation refractory to defibrillation), supraventricular tachycardias (paroxysmal AF, atrial flutter), and arrhythmias associated with Wolff–Parkinson–White (WPW) syndrome.
                  </li>
                  <li>
                    <strong>Cardiac Arrest (ALS Algorithm):</strong> <strong>300 mg IV bolus</strong> (diluted in 20 mL of 5% dextrose) after the 3rd shock in shock-refractory VF/pVT, with an additional <strong>150 mg</strong> considered after the 5th shock.
                  </li>
                  <li>
                    <strong>Non-Arrest IV Loading &amp; Maintenance:</strong> <strong>5 mg/kg IV infused over 20 to 120 minutes</strong> (diluted in 250 mL 5% dextrose), ideally via a central venous catheter (highly irritant to peripheral veins). Followed by a continuous infusion of <strong>15 mg/kg/day</strong> (typically 900 mg over 24 hours).
                  </li>
                  <li>
                    <strong>Oral Dosing Regimen:</strong> <strong>200 mg 8-hourly (TDS) for 1 week</strong>, reduced to <strong>200 mg 12-hourly (BD) for 1 week</strong>, followed by a maintenance dose of <strong>100 to 200 mg once daily (OD)</strong>. Therapeutic plasma level: <strong>0.1 to 2.5 <MathTex tex="\mu\text{g/mL}" /></strong>.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Absorption:</strong> Incomplete and erratic oral absorption; oral bioavailability is approximately <strong>50% to 70%</strong>. Onset of oral effect requires days to weeks, necessitating loading regimens.
              </li>
              <li>
                <strong>Distribution:</strong> Extremely lipophilic with a massive apparent volume of distribution: <strong><MathTex tex="V_d \approx 2\text{ to } 70\text{ L/kg}" /></strong> (averaging ~70 L/kg in steady state). Avidly sequestrates and accumulates within adipose tissue, skeletal muscle, liver, lung, and cornea. Plasma protein binding is extensive (<strong>&gt;95%</strong>, primarily to albumin).
              </li>
              <li>
                <strong>Metabolism:</strong> Extensively metabolised in the liver by cytochrome P450 enzymes (principally <strong>CYP3A4</strong> and <strong>CYP2C8</strong>) to its active metabolite, <strong>desethylamiodarone (desmethylamiodarone)</strong>, which possesses comparable electrophysiological activity.
              </li>
              <li>
                <strong>Elimination:</strong> Negligible renal excretion; excreted predominantly via the <strong>biliary tract, lacrimal glands, and skin</strong>. Demonstrates an extraordinarily long terminal elimination half-life (<MathTex tex="t_{1/2\beta}" />) ranging from <strong>20 to 100 days</strong> (averaging ~30–50 days). <strong>Not removed by haemodialysis</strong>.
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Slowing of sinus rate by ~15% and depression of SA and AV nodal automaticity.
                  </li>
                  <li>
                    Slows AV nodal conduction velocity by ~25% and prolongs the effective refractory period (ERP) of atrial, AV nodal, His-Purkinje, and ventricular tissues, as well as bypass tracts.
                  </li>
                  <li>
                    <strong>ECG Signatures:</strong> Sinus bradycardia, prolongation of the PR interval, mild widening of the QRS complex, <strong>pronounced QTc prolongation</strong>, and T-wave flattening or inversion.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Cardiovascular:</em> Acute hypotension (frequently caused by the polysorbate 80 solvent), severe atropine-resistant sinus bradycardia, AV nodal conduction blocks, and circulatory collapse. <em>Low proarrhythmic potential:</em> Despite marked QTc prolongation, Torsades de Pointes occurs in &lt;2% due to homogenous, uniform prolongation of repolarization without spatial dispersion.
                  </li>
                  <li>
                    <em>Pulmonary:</em> Chronic acute or subacute <strong>interstitial pneumonitis / pulmonary fibrosis</strong> (mortality up to 10%), mediated by direct alveolar cytotoxic injury and phospholipidosis.
                  </li>
                  <li>
                    <em>Endocrine:</em> Contains <strong>37% organic iodine by weight</strong> (two iodine atoms per molecule). Structurally resembles thyroxine; inhibits peripheral 5&apos;-monodeiodinase:
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Hypothyroidism (~6%):</strong> Wolff–Chaikoff effect failing to escape.
                      </li>
                      <li>
                        <strong>Hyperthyroidism (~1–2%):</strong> Jod-Basedow effect (iodine-induced hypersecretion) or Type II destructive thyroiditis.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <em>Ophthalmic:</em> <strong>Corneal microdeposits</strong> develop in virtually 100% of patients on therapy for &gt;6 months (lipofuscin complexes in the basal epithelium; reversible, causing halo vision at night).
                  </li>
                  <li>
                    <em>Dermatological:</em> Marked photosensitivity (erythema upon UV exposure) and permanent <strong>slate-grey / bluish discoloration</strong> of facial skin (&ldquo;ceruloderma&rdquo;).
                  </li>
                  <li>
                    <em>Hepatic:</em> Asymptomatic transaminitis (15–30%), acute drug-induced hepatitis, and cirrhosis.
                  </li>
                  <li>
                    <em>Neurological:</em> Tremor, ataxia, peripheral sensory neuropathy, sleep disturbances.
                  </li>
                  <li>
                    <em>Local:</em> Severe phlebitis and chemical thrombophlebitis if infused through small peripheral veins.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Digoxin Toxicity:</em> Potently inhibits <strong>P-glycoprotein (P-gp)</strong> and displaces digoxin from tissue-binding sites, <strong>doubling plasma digoxin concentrations</strong>. Digoxin dose must be reduced by 50%.
                  </li>
                  <li>
                    <em>Warfarin:</em> Competitively inhibits <strong>CYP2C9</strong>, drastically retarding <MathTex tex="S" />-warfarin clearance; increases INR and potentiates haemorrhagic risk (warfarin dose must be lowered by 30–50%).
                  </li>
                  <li>
                    <em>Other Conduction Slowers:</em> Co-administration with <strong><MathTex tex="\beta" />-blockers, diltiazem, or verapamil</strong> exerts severe additive negative chronotropic and dromotropic effects, risking asystole or complete heart block.
                  </li>
                  <li>
                    <em>QT-Prolonging Drugs:</em> Concurrent administration with phenothiazines, TCAs, or haloperidol elevates the risk of Torsades de Pointes.
                  </li>
                  <li>
                    <em>General Anaesthesia:</em> Induces severe intraoperative bradycardia and myocardial depression resistant to atropine, ephedrine, and dopamine; may necessitate temporary transvenous pacing or vasopressin.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

        {/* Digoxin */}
        <div id="aa-drug-digoxin" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Digoxin
          </h5>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Group &amp; Classification:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Cardiac Glycoside:</strong> Steroid lactone (aglycone) linked to three digitoxose sugar moieties, extracted from the leaves of the white foxglove (<em>Digitalis lanata</em>).
                  </li>
                  <li>
                    Classified functionally as a <strong>positive inotropic agent with indirect antiarrhythmic properties</strong> (unclassified under the original Vaughan-Williams scheme).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Commercial Preparation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Oral Tablets:</strong> 62.5 <MathTex tex="\mu\text{g}" /> (blue), 125 <MathTex tex="\mu\text{g}" />, and 250 <MathTex tex="\mu\text{g}" /> (white).
                  </li>
                  <li>
                    <strong>Oral Elixir:</strong> 50 <MathTex tex="\mu\text{g/mL}" /> paediatric solution.
                  </li>
                  <li>
                    <strong>Parenteral:</strong> Clear, colourless solution for intravenous injection containing <strong>250 <MathTex tex="\mu\text{g/mL}" /></strong> (2 mL ampoule = 500 <MathTex tex="\mu\text{g}" />).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Direct Myocardial Action:</strong> Binds reversibly to the extracellular domain of the <strong>sarcolemmal <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump</strong>, inhibiting its enzymatic activity.
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        This arrests the active extrusion of <MathTex tex="\text{Na}^+" />, leading to a rise in intracellular <strong><MathTex tex="[\text{Na}^+]" /></strong> and a fall in intracellular <strong><MathTex tex="[\text{K}^+]" /></strong>.
                      </li>
                      <li>
                        The collapsed trans-sarcolemmal sodium gradient suppresses the forward activity of the <strong><MathTex tex="3\text{Na}^+/\text{Ca}^{2+}" /> antiporter (NCX)</strong>, diminishing calcium extrusion.
                      </li>
                      <li>
                        Excess cytosolic <MathTex tex="\text{Ca}^{2+}" /> is pumped by SERCA into the sarcoplasmic reticulum; during subsequent action potentials, enhanced calcium release into the contractile apparatus produces a <strong>dose-dependent positive inotropic effect</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Indirect Autonomic (Vagomimetic) Action:</strong> Directly stimulates the nodose ganglion, vagal motor nuclei, and sensitizes arterial baroreceptors, <strong>augmenting central and peripheral efferent parasympathetic (muscarinic) tone</strong> to the heart.
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        Simultaneously downregulates sympathetic outflow.
                      </li>
                      <li>
                        This results in <strong>prolongation of the AV nodal effective refractory period and slowing of AV conduction velocity</strong> (negative dromotropy).
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Indications:</strong> Ventricular rate control in <strong>atrial fibrillation and atrial flutter</strong>; symptomatic management of chronic <strong>congestive heart failure</strong> (NYHA class III–IV with reduced ejection fraction).
                  </li>
                  <li>
                    <strong>Loading Dose (&ldquo;Digitalization&rdquo;):</strong> Total loading dose of <strong>10 to 20 <MathTex tex="\mu\text{g/kg}" /></strong> (or 0.5 to 1.0 mg in divided aliquots). To avoid life-threatening toxicity, the loading dose is administered in fractional units (e.g., <strong>500 <MathTex tex="\mu\text{g}" /> initially, followed by 250 <MathTex tex="\mu\text{g}" /> at 6-hour intervals</strong>, reassessing clinically before each increment).
                  </li>
                  <li>
                    <strong>Intravenous Infusion Rate:</strong> IV boluses must be administered <strong>slowly over &gt;5 to 20 minutes</strong> (diluted in 5% dextrose or normal saline); rapid injection triggers acute systemic and coronary arteriolar vasoconstriction. Peak inotropic effect occurs <strong>2 to 4 hours</strong> post-IV dose.
                  </li>
                  <li>
                    <strong>Maintenance Dose:</strong> <strong>62.5 to 250 <MathTex tex="\mu\text{g}" /> once daily</strong> adjusted to renal function, lean body weight, and clinical response.
                  </li>
                  <li>
                    <strong>Therapeutic Serum Range:</strong> Narrow therapeutic window: <strong>0.5 to 0.9 <MathTex tex="\mu\text{g/L}" /></strong> for heart failure; <strong>0.8 to 2.0 <MathTex tex="\mu\text{g/L}" /></strong> for atrial fibrillation. Toxicity surges exponentially at concentrations <strong><MathTex tex="> 2.0\text{ to } 2.5\ \mu\text{g/L}" /></strong>. Serum concentrations must be drawn <strong>at least 6 to 8 hours post-dose</strong> to allow complete tissue distribution.
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Absorption:</strong> Oral bioavailability (<MathTex tex="F" />) is approximately <strong>70% to 80% for tablets</strong>, 80% for elixir, and 100% for IV. Bioavailability is governed by the intestinal efflux pump <strong>P-glycoprotein (P-gp)</strong> in the brush-border epithelium.
              </li>
              <li>
                <strong>Distribution:</strong> Conforms to a <strong>two-compartment pharmacokinetic model</strong>. Extensively binds to peripheral tissues (primarily skeletal muscle and myocardium, with a myocardium-to-serum concentration ratio of ~30:1).
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Apparent volume of distribution (<MathTex tex="V_d" />) is large: <strong>5 to 10 L/kg</strong> (averaging ~7.3 L/kg in normal renal function).
                  </li>
                  <li>
                    <MathTex tex="V_d" /> contracts significantly in renal impairment (~4.8 L/kg) due to altered tissue binding.
                  </li>
                  <li>
                    <em>Endocrine Influence:</em> <MathTex tex="V_d" /> is <strong>increased in hyperthyroidism</strong> and <strong>decreased in hypothyroidism</strong>.
                  </li>
                  <li>
                    Plasma protein binding is low: <strong>~20% to 25%</strong>.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Metabolism:</strong> Minimal hepatic metabolism (<strong>5% to 15%</strong>); slightly metabolised by CYP3A4 and enteric flora (<em>Eubacterium lentum</em>) into inactive dihydrodigoxin.
              </li>
              <li>
                <strong>Elimination:</strong> Excreted predominantly (<strong>50% to 70%</strong>) in unchanged form by the kidneys through <strong>glomerular filtration and active tubular secretion mediated by renal P-gp</strong>.
                <ul className="list-disc pl-5 mt-1.5 space-y-2">
                  <li>
                    Clearance is directly proportional to creatinine clearance.
                  </li>
                  <li>
                    Elimination half-life (<MathTex tex="t_{1/2\beta}" />) is <strong>35 to 40 hours (~1.6 days)</strong> in normal renal function.
                  </li>
                  <li>
                    Elimination half-life extends up to <strong>4 to 6 days in end-stage renal disease / anuria</strong>.
                  </li>
                  <li>
                    <strong>Negligible dialysance:</strong> Haemodialysis removes &lt;5% of the body burden (ineffective for overdose).
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Increased force and velocity of myocardial contraction (positive inotropy), shifting the Frank-Starling curve upward and leftward in heart failure.
                  </li>
                  <li>
                    Slows ventricular rate during rapid atrial tachycardias via vagotonic depression of the SA node and prolongation of AV nodal refractoriness.
                  </li>
                  <li>
                    Produces mild secondary natriuresis and diuresis via enhanced renal perfusion and direct renal tubular <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase inhibition.
                  </li>
                  <li>
                    <strong>ECG Signatures (&ldquo;Digitalis Effect&rdquo; vs. Toxicity):</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <em>Benign Therapeutic Features:</em> <strong>Sagging / scooped ST-segment depression (&ldquo;reverse tick&rdquo; or Salvador Dali sign)</strong>, T-wave flattening or biphasic T-waves, PR prolongation, and <strong>shortening of the QT interval</strong> (due to accelerated ventricular repolarization). <em>These reflect therapeutic drug presence, not toxicity</em>.
                      </li>
                    </ul>
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects &amp; Toxicity:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>High-Yield Rule:</em> Possesses a very <strong>narrow therapeutic index</strong>; adverse events correlate with hypokalaemia and elevated serum levels.
                  </li>
                  <li>
                    <em>Cardiac Manifestations:</em> Can precipitate <strong>virtually any dysrhythmia</strong>:
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        Most frequent: <strong>Premature ventricular contractions (PVCs) and ventricular bigeminy</strong>.
                      </li>
                      <li>
                        Atrioventricular block: 1st, 2nd, and complete (3rd degree) heart block.
                      </li>
                      <li>
                        Junctional escape rhythms, paroxysmal atrial tachycardia with block, accelerated idioventricular rhythm, and fatal <strong>bidirectional ventricular tachycardia</strong> or VF.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <em>Gastrointestinal (Earliest Symptoms):</em> Anorexia, nausea, profuse vomiting, abdominal pain, and diarrhoea (stimulated by central CTZ and local mucosal vagal afferents).
                  </li>
                  <li>
                    <em>Neurological / Visual:</em> Headache, extreme fatigue, drowsiness, delirium, confusion, and <strong>xanthopsia (deranged green-yellow vision, coloured halos around lights)</strong>.
                  </li>
                  <li>
                    <em>Endocrine:</em> Gynaecomastia in males (due to structural estrogen-like steroid ring actions).
                  </li>
                  <li>
                    <em>Electrolyte Toxicity:</em> Severe acute overdose paralyzes systemic Na⁺/K⁺ pumps, triggering <strong>life-threatening refractory hyperkalaemia</strong> (serum <MathTex tex="\text{K}^+ > 5.0\text{ to } 5.5\text{ mmol/L}" /> indicates lethal toxicity).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>P-Glycoprotein Inhibitors:</em> <strong>Amiodarone, Quinidine, and Verapamil</strong> strongly inhibit P-gp renal tubular and biliary efflux, <strong>reducing digoxin clearance by 50% and doubling plasma levels</strong>. The maintenance dose must be halved.
                  </li>
                  <li>
                    <em>Electrolyte Perturbations:</em>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Hypokalaemia &amp; Hypomagnesaemia:</strong> Loop and thiazide diuretics provoke hypokalaemia, eliminating competitive binding for the <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase, vastly exaggerating digoxin myocardial binding and triggering toxicity at &ldquo;normal&rdquo; concentrations.
                      </li>
                      <li>
                        <strong>Hypercalcaemia:</strong> Exaggerates intracellular calcium overload, precipitating refractory ventricular fibrillation.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <em>Macrolide Antibiotics:</em> Erythromycin and clarithromycin eradicate gut <em>Eubacterium lentum</em>, preventing pre-systemic degradation and causing dramatic spikes in bioavailability.
                  </li>
                  <li>
                    <em>Neuromuscular Blocking Agents:</em> <strong>Suxamethonium</strong> induces acute intracellular potassium efflux and massive autonomic discharge, precipitating malignant ventricular arrhythmias in digitalized patients.
                  </li>
                  <li>
                    <em>Direct Current (DC) Cardioversion:</em> Digitalis toxicity sensitizes the myocardium to DC countershock, risking intractable ventricular fibrillation; <strong>digoxin should be withheld for 24 hours prior to elective cardioversion</strong>.
                  </li>
                  <li>
                    <em>Antidote Therapy:</em> Life-threatening toxicity is definitively reversed using <strong>Digoxin-specific antibody fragments (DigiFab / Digibind)</strong>, which bind free intravascular digoxin with an association constant <MathTex tex="10^9\text{ to } 10^{10}\ \text{M}^{-1}" />, pulling tissue-bound drug into the circulation for renal clearance.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

        {/* Adenosine */}
        <div id="aa-drug-adenosine" className="scroll-mt-6 space-y-6">
          <h5 className="font-serif text-xl sm:text-2xl font-semibold text-[#D59F0F]">
            Adenosine
          </h5>

          <div className="space-y-4">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Introduction
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Group &amp; Classification:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Naturally occurring endogenous purine nucleoside</strong> composed of an adenine base linked to a D-ribose ring.
                  </li>
                  <li>
                    Unclassified under the classical Vaughan-Williams schema.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Commercial Preparation:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Clear, colourless, sterile aqueous solution for IV injection containing <strong>3 mg/mL</strong> in 0.9% sodium chloride (2 mL vial = 6 mg).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Mechanism of Action:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Acts as a direct agonist at <strong>purinergic adenosine <MathTex tex="A_1" /> receptors</strong> located on the extracellular surface of sinoatrial and atrioventricular nodal tissue.
                  </li>
                  <li>
                    <MathTex tex="A_1" /> receptors are coupled to <strong>pertussis-toxin-sensitive inhibitory <MathTex tex="G_i" /> proteins</strong>:
                    <ol className="list-decimal pl-5 mt-1 space-y-1">
                      <li>
                        Inhibits adenylyl cyclase, lowering intracellular <strong>cyclic AMP (cAMP)</strong> and reducing protein kinase A activation.
                      </li>
                      <li>
                        Directly activates and opens <strong>inward-rectifier potassium channels (<MathTex tex="I_{\text{K-ACh}} / I_{\text{K-Ado}}" />)</strong>, promoting potassium efflux and inducing <strong>marked cellular hyperpolarization</strong>.
                      </li>
                      <li>
                        Inhibits the inward slow <strong>L-type calcium current (<MathTex tex="I_{\text{Ca-L}}" />)</strong>, blunting calcium entry during Phase 0 nodal depolarization.
                      </li>
                    </ol>
                  </li>
                  <li>
                    <em>Electrophysiological Consequence:</em> Markedly reduces the amplitude of the AV nodal action potential, depresses SA nodal automaticity, and <strong>profoundly slows AV nodal conduction velocity while extending AV nodal effective refractory period</strong>.
                  </li>
                  <li>
                    <em>Vascular Mechanism:</em> Agonism of vascular endothelial <strong>adenosine <MathTex tex="A_2" /> receptors</strong> (coupled to <MathTex tex="G_s" />) stimulates adenylyl cyclase, causing potent coronary and peripheral arteriolar vasodilation.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Usage &amp; Dose:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Indications:</strong> Acute conversion to sinus rhythm of paroxysmal <strong>supraventricular tachycardias (PSVT)</strong> involving the AV node (e.g., AV nodal re-entrant tachycardia [AVNRT] and AV re-entrant tachycardia [AVRT] including WPW). Diagnostic differentiation of broad- or narrow-complex tachycardias (unmasks underlying atrial flutter/fibrillation by slowing ventricular response via transient high-grade AV block).
                  </li>
                  <li>
                    <strong>Administration Technique (Critical):</strong> Must be administered as an <strong>ultra-rapid intravenous bolus over 1 to 2 seconds</strong>, immediately followed by a rapid <strong>20 mL normal saline flush</strong>, using a large-bore cannula in an antecubital or central vein. (Slow administration results in complete pre-systemic intravascular metabolism before reaching the heart).
                  </li>
                  <li>
                    <strong>Adult Dosing Protocol:</strong>
                    <ul className="list-disc pl-5 mt-1 space-y-1">
                      <li>
                        <strong>Initial Dose:</strong> <strong>3 mg or 6 mg rapid IV bolus</strong>.
                      </li>
                      <li>
                        <strong>Second Dose:</strong> If no response within 1 to 2 minutes, administer <strong>12 mg</strong>.
                      </li>
                      <li>
                        <strong>Third Dose:</strong> If still unsuccessful, administer a final <strong>12 mg bolus</strong>.
                      </li>
                    </ul>
                  </li>
                  <li>
                    <strong>Paediatric Dose:</strong> <strong>0.0375 to 0.25 mg/kg</strong> (typically initiated at 0.05 to 0.1 mg/kg).
                  </li>
                </ul>
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacokinetics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Absorption:</strong> Completely degraded and inactive if ingested orally; exclusively administered via the intravenous route.
              </li>
              <li>
                <strong>Distribution:</strong> Extremely rapid; possesses no meaningful conventional volume of distribution because clearance occurs entirely within the intravascular compartment.
              </li>
              <li>
                <strong>Metabolism:</strong> Rapidly cleared from plasma via cellular uptake through <strong>equilibrative nucleoside transporters (ENT1/ENT2)</strong> into vascular endothelial cells and erythrocytes. Once inside cells, it undergoes rapid enzymatic conversion:
                <ol className="list-decimal pl-5 mt-1 space-y-1">
                  <li>
                    Deamination to <strong>inosine</strong> via <strong>adenosine deaminase (ADA)</strong>.
                  </li>
                  <li>
                    Phosphorylation to <strong>adenosine monophosphate (AMP)</strong> via <strong>adenosine kinase</strong>.
                  </li>
                </ol>
              </li>
              <li>
                <strong>Elimination:</strong> Inosine is further degraded into hypoxanthine and uric acid for renal excretion. The elimination half-life (<MathTex tex="t_{1/2}" />) in whole blood is <strong><MathTex tex="<10\text{ seconds}" /> (typically 1 to 2 seconds)</strong>. <strong>No dose adjustment is required in renal or hepatic impairment</strong>.
              </li>
            </ul>
          </div>

          <div className="space-y-4 pt-2 border-t border-[#D59F0F]/15">
            <h6 className="font-serif text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              Pharmacodynamics
            </h6>
            <ul className="list-disc pl-5 space-y-2.5">
              <li>
                <strong>Intended Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    Immediate, transient interruption of re-entry pathways conducting through the AV node, terminating re-entrant SVT within <strong>20 to 30 seconds</strong>.
                  </li>
                  <li>
                    <em>Coronary Vasodilation:</em> Increases coronary artery blood flow via <MathTex tex="A_2" /> receptors (used as a pharmacological stress-testing agent during myocardial perfusion imaging).
                  </li>
                  <li>
                    <em>Pulmonary:</em> Decreases pulmonary vascular resistance in pulmonary hypertension.
                  </li>
                  <li>
                    <strong>ECG Signatures:</strong> Immediate <strong>transient complete AV block, sinus slowing, or brief ventricular asystole (sinus pause lasting 2 to 5 seconds)</strong>, followed within seconds by recovery of normal sinus rhythm.
                  </li>
                </ul>
              </li>
              <li>
                <strong>Side Effects:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <em>Subjective / Neurological:</em> Transient but distressing <strong>sense of impending doom (&ldquo;feeling of dying&rdquo;)</strong>, extreme anxiety, headache, dizziness, and lightheadedness.
                  </li>
                  <li>
                    <em>Cardiovascular:</em> Facial flushing (cutaneous <MathTex tex="A_2" /> vasodilation), substernal chest discomfort / pressure (mediated by cardiac <MathTex tex="A_1" /> nociceptive stimulation and coronary steal), sinus bradycardia, profound asystole, and hypotension (with continuous infusions).
                  </li>
                  <li>
                    <em>Proarrhythmia:</em> Can precipitate <strong>atrial fibrillation or flutter in up to 10–12% of patients</strong> by shortening atrial action potential duration and dispersing atrial refractoriness.
                  </li>
                  <li>
                    <em>Respiratory:</em> <strong>Severe bronchospasm, dyspnoea, and cough</strong>; stimulates carotid body <MathTex tex="A_2" /> chemoreceptors to transiently augment respiratory rate and depth. <strong>Strictly contraindicated in patients with severe asthma or active bronchospasm</strong>.
                  </li>
                  <li>
                    <em>Conduction Contraindications:</em> Absolute contraindication in patients with <strong>pre-existing 2nd- or 3rd-degree AV block, or sick sinus syndrome</strong> (without a functioning ventricular pacemaker).
                  </li>
                </ul>
              </li>
              <li>
                <strong>Important Drug Interactions:</strong>
                <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                  <li>
                    <strong>Methylxanthines (Theophylline, Aminophylline, Caffeine):</strong> Act as competitive antagonists at purinergic <MathTex tex="A_1" /> and <MathTex tex="A_2" /> receptors, <strong>blunting or completely abolishing the antiarrhythmic efficacy of adenosine</strong>. Markedly higher doses of adenosine are required.
                  </li>
                  <li>
                    <strong>Dipyridamole:</strong> Blocks cellular nucleoside transporter uptake of adenosine into red blood cells and endothelial cells, <strong>potentiating adenosine&apos;s duration and clinical effect by approximately 4-fold</strong>. The initial adenosine dose must be reduced to <strong>1 to 3 mg</strong>.
                  </li>
                  <li>
                    <strong>Carbamazepine:</strong> Enhances the degree of heart block produced by adenosine.
                  </li>
                  <li>
                    <strong>Cardiac Denervation (Heart Transplant Patients):</strong> Demonstrates marked denervation receptor hypersensitivity; starting dose must be reduced by 50% to 75%.
                  </li>
                </ul>
              </li>
            </ul>
          </div>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* SECTION 6 */}
      <section id="aa-sec-4" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          6. Master Comparison Table of Drug Examples, Mechanisms &amp; Side Effects
        </h4>

        <div className="overflow-x-auto rounded-xl border border-[#D59F0F]/25">
          <table className="w-full text-left border-collapse text-sm">
            <thead>
              <tr className="bg-[#F8F7F4] dark:bg-[#171310] border-b border-[#D59F0F]/25">
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Drug &amp; Class</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Molecular Target / Receptor</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">
                  Electrophysiological Action &amp; Action Potential Changes
                </th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Clinical Indications</th>
                <th className="p-3.5 font-serif font-semibold text-[#D59F0F]">Major Side Effects &amp; Toxicities</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#D59F0F]/15">
              <tr>
                <td className="p-3.5 font-semibold">Quinidine (Class Ia)</td>
                <td className="p-3.5">
                  <MathTex tex="\text{Nav}1.5" /> (intermediate) + <MathTex tex="I_{\text{Kr}}" /> channels
                </td>
                <td className="p-3.5">
                  Moderate Phase 0 slowing; prolongs APD and ERP; antimuscarinic (vagolytic)
                </td>
                <td className="p-3.5">SVT, AF/flutter, ventricular ectopy</td>
                <td className="p-3.5">
                  Cinchonism (tinnitus, headache, blurred vision); Torsades de Pointes (prolonged QT); displaces digoxin from protein binding
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Procainamide (Class Ia)</td>
                <td className="p-3.5">
                  <MathTex tex="\text{Nav}1.5" /> (intermediate) + <MathTex tex="I_{\text{Kr}}" /> channels
                </td>
                <td className="p-3.5">
                  Moderate Phase 0 slowing; prolongs APD and ERP; converted to NAPA
                </td>
                <td className="p-3.5">Pre-excited AF (WPW), refractory VT</td>
                <td className="p-3.5">
                  Drug-induced Systemic Lupus Erythematosus (SLE) (positive ANA in 20–30%, especially slow acetylators); hypotension
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Lidocaine (Class Ib)</td>
                <td className="p-3.5">
                  <MathTex tex="\text{Nav}1.5" /> (rapid off-rate; inactivated state)
                </td>
                <td className="p-3.5">
                  Minimal Phase 0 change in normal tissue; shortens Phase 3 repolarization and APD/ERP in ischaemic cells
                </td>
                <td className="p-3.5">
                  Ventricular arrhythmias only (VT/VF), especially post-MI/ischaemia
                </td>
                <td className="p-3.5">
                  CNS Toxicity (LAST): perioral numbness, tinnitus, tremors, seizures, coma; myocardial depression and asystole at high concentrations
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Flecainide (Class Ic)</td>
                <td className="p-3.5">
                  <MathTex tex="\text{Nav}1.5" /> (very slow off-rate)
                </td>
                <td className="p-3.5">
                  Marked Phase 0 depression; slows conduction velocity; no change in APD/ERP; QRS widening
                </td>
                <td className="p-3.5">Paroxysmal AF, SVT with accessory pathways (WPW)</td>
                <td className="p-3.5">
                  Proarrhythmia (incessant VT in ischaemic/structural heart disease); negative inotropy (heart failure decompensation)
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Esmolol (Class II)</td>
                <td className="p-3.5">
                  Cardioselective <MathTex tex="\beta_1" />-adrenoceptors (<MathTex tex="G_s" /> uncoupling)
                </td>
                <td className="p-3.5">
                  Decreases slope of Phase 4 in SA/AV nodes; slows AV conduction and increases AV ERP
                </td>
                <td className="p-3.5">
                  Perioperative sinus tachycardia, intraoperative SVT, acute dissection
                </td>
                <td className="p-3.5">
                  Severe bradycardia, AV nodal block, hypotension, bronchospasm at high doses
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Amiodarone (Class III)</td>
                <td className="p-3.5">
                  Multi-channel: <MathTex tex="I_{\text{Kr}}" /> + <MathTex tex="\text{Nav}1.5" /> + <MathTex tex="\beta_1" /> + <MathTex tex="Ca_v1.2" />
                </td>
                <td className="p-3.5">
                  Prolongs Phase 3, APD, and ERP across all cardiac tissues; slows SA/AV nodes; non-competitive alpha/beta block
                </td>
                <td className="p-3.5">
                  Shock-refractory VF/pulseless VT, life-threatening VT, atrial fibrillation
                </td>
                <td className="p-3.5">
                  Pulmonary fibrosis, thyroid dysfunction (hypo/hyper due to 37% iodine content); corneal microdeposits, slate-grey skin, hepatotoxicity, QTc prolongation
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Sotalol (Class III)</td>
                <td className="p-3.5">
                  <MathTex tex="I_{\text{Kr}}" /> channels (<MathTex tex="D" />-isomer) + <MathTex tex="\beta_1/\beta_2" /> (<MathTex tex="L" />-isomer)
                </td>
                <td className="p-3.5">
                  Prolongs Phase 3 APD/ERP; concurrent non-selective <MathTex tex="\beta" />-blockade
                </td>
                <td className="p-3.5">
                  Prophylaxis of paroxysmal AF/flutter, ventricular arrhythmias
                </td>
                <td className="p-3.5">
                  Torsades de Pointes (reverse use-dependence); bradycardia, bronchospasm, heart failure
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Verapamil (Class IV)</td>
                <td className="p-3.5">
                  L-type <MathTex tex="Ca_v1.2" /> channels (inactive state)
                </td>
                <td className="p-3.5">
                  Decreases Phase 0 upstroke and Phase 4 slope in nodal tissue; prolongs AV nodal conduction and ERP
                </td>
                <td className="p-3.5">
                  Acute termination of re-entrant SVT; rate control in AF/flutter
                </td>
                <td className="p-3.5">
                  Severe bradycardia, complete heart block, hypotension, negative inotropy (precipitates pulmonary oedema); contraindicated in WPW with AF
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Adenosine (Unclassified)</td>
                <td className="p-3.5">
                  Adenosine <MathTex tex="A_1" /> receptors (coupled to <MathTex tex="G_i" />)
                </td>
                <td className="p-3.5">
                  Activates <MathTex tex="I_{\text{K-ACh}}" /> causing hyperpolarization; inhibits cAMP-mediated <MathTex tex="I_{\text{Ca-L}}" />; transient complete AV nodal block
                </td>
                <td className="p-3.5">
                  First-line termination of paroxysmal SVT involving AV node
                </td>
                <td className="p-3.5">
                  Sense of impending doom, chest tightness, dyspnoea, flushing, bronchospasm; antagonized by theophylline
                </td>
              </tr>
              <tr>
                <td className="p-3.5 font-semibold">Digoxin (Unclassified)</td>
                <td className="p-3.5">
                  Myocardial <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump
                </td>
                <td className="p-3.5">
                  Increases intracellular <MathTex tex="\text{Na}^+" /> and <MathTex tex="\text{Ca}^{2+}" /> (positive inotrope); centrally stimulates vagal tone to slow AV conduction
                </td>
                <td className="p-3.5">Rate control in atrial fibrillation with heart failure</td>
                <td className="p-3.5">
                  Narrow therapeutic index; arrhythmias (PVCs, bigeminy, junctional rhythms, bidirectional VT); nausea, yellow/green halos, hyperkalaemia in acute overdose
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      {/* MASTER EXAM PITFALLS */}
      <section id="aa-sec-pitfalls" className="scroll-mt-6 space-y-6">
        <h4 className="font-serif text-2xl font-bold text-[#231F20] dark:text-[#FFFFFF] border-b border-[#D59F0F]/25 pb-2.5">
          7. Master Exam Pitfalls &amp; Examiner Tips Summary
        </h4>

        {/* Pitfall 1 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            1. Confusing Drug Classes in Tachyarrhythmia Management
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Examination Question:</strong> Candidates were asked to list four other antiarrhythmics that can be used for supraventricular tachycardias (SVT) and state their respective Vaughan-Williams class.
            </li>
            <li>
              <strong>The Trap:</strong> Candidates lost marks by naming amiodarone and digoxin when the prompt asked for other agents, or by listing lidocaine (lignocaine).
            </li>
            <li>
              <strong>The Fact:</strong> Lidocaine has zero therapeutic efficacy against supraventricular tachyarrhythmias. Because of its fast dissociation kinetics and selectivity for inactivated sodium channels in depolarized/ischaemic ventricular tissue, it does not alter atrial action potentials or AV nodal conduction. Acceptable answers for SVT: Verapamil (Class IV), Esmolol/Metoprolol (Class II), Flecainide (Class Ic), Procainamide/Quinidine (Class Ia), or Sotalol (Class III).
            </li>
          </ul>
        </div>

        {/* Pitfall 2 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            2. Superficial Action Potential Explanations
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>Examiners&apos; Feedback:</strong> Statements such as &apos;acts on potassium channels&apos; without specifying channel blockade, or reference to &apos;calcium receptors&apos; were not awarded marks. For adenosine, vague statements such as &apos;acts on adenosine receptors&apos; were insufficient. Correct answers required specification of <MathTex tex="A_1" /> receptor activation with <MathTex tex="G_i" />-protein coupling, leading to downstream effects on cAMP and ion channels.&rdquo;
            </li>
            <li>
              <strong>Full-Mark Structure:</strong> When explaining electrophysiology, always use the structured linkage chain:
            </li>
          </ul>
          <div className="overflow-x-auto py-3 px-4 rounded-xl border border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] text-center">
            <MathTex
              display
              tex="\textbf{Receptor / Ion Target} \longrightarrow \textbf{Ion Flux (Influx/Efflux)} \longrightarrow \textbf{Action Potential Phase} \longrightarrow \textbf{ECG Waveform} \longrightarrow \textbf{Clinical Termination}"
            />
          </div>
        </div>

        {/* Pitfall 3 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            3. Failing to Differentiate Adenosine vs. Amiodarone Kinetics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Describing the ECG changes of adenosine without acknowledging their transient nature.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>The Contrast: Adenosine:</strong> Ultra-short onset (20–30 seconds), ultra-short elimination half-life (&lt;10 seconds) due to rapid uptake by erythrocytes and vascular endothelial cells followed by enzymatic deamination by adenosine deaminase. Produces transient sinus pause or high-grade AV block lasting only seconds.
                </li>
                <li>
                  <strong>Amiodarone:</strong> Highly lipophilic with a massive volume of distribution (<MathTex tex="V_d \approx 70\text{ L/kg}" />) and extensive tissue accumulation. Elimination half-life is prolonged (20 to 100 days). Produces sustained, permanent ECG changes (prolonged PR, widened QRS, prolonged QT, flat T-waves).
                </li>
              </ul>
            </li>
          </ul>
        </div>

        {/* Pitfall 4 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            4. Verapamil in Pre-Excited Atrial Fibrillation (Wolff-Parkinson-White)
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Lethal Clinical Trap:</strong> Prescribing verapamil or digoxin to a patient with atrial fibrillation conducting over an accessory pathway (e.g., Bundle of Kent in WPW).
            </li>
            <li>
              <strong>The Electrophysiological Reality:</strong> Verapamil selectively blocks L-type calcium channels in the AV node without blocking the accessory pathway. This removes normal decremental AV nodal conduction delay, directing all high-frequency fibrillatory impulses (300–600 bpm) down the accessory pathway, precipitating ventricular fibrillation and cardiovascular collapse. Procainamide or Flecainide are indicated instead.
            </li>
          </ul>
        </div>

        {/* Pitfall 5 */}
        <div className="p-5 sm:p-6 rounded-2xl border border-red-500/45 bg-red-500/[0.06] dark:bg-red-500/10 space-y-3">
          <h5 className="font-serif text-lg sm:text-xl font-bold text-red-600 dark:text-red-400">
            5. Digoxin, Potassium, and Toxicity Mechanics
          </h5>
          <ul className="list-disc pl-5 space-y-2">
            <li>
              <strong>The Trap:</strong> Candidates often state that digoxin causes hypokalaemia, or that hyperkalaemia causes digoxin toxicity.
              <ul className="list-disc pl-5 mt-1.5 space-y-1.5">
                <li>
                  <strong>The Exact Truth: Hypokalaemia potentiates digoxin toxicity:</strong> Extracellular <MathTex tex="\text{K}^+" /> and digoxin compete for the same binding site on the extracellular domain of the <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pump. Low serum potassium permits supranormal digoxin binding and toxicity even at normal plasma drug concentrations.
                </li>
                <li>
                  <strong>Digoxin toxicity causes HYPERKALAEMIA:</strong> In severe acute digoxin overdose, systemic inhibition of <MathTex tex="\text{Na}^+/\text{K}^+" /> ATPase pumps across skeletal muscle and erythrocytes prevents cellular potassium uptake, causing serum potassium to rise.
                </li>
              </ul>
            </li>
          </ul>
        </div>
      </section>

      <div className="h-px bg-gradient-to-r from-transparent via-[#D59F0F]/40 to-transparent" />

      <AntiarrhythmicsPyqSection />
    </div>
  );
}
