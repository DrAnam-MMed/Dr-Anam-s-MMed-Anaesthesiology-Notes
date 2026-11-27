import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  Activity,
  ArrowUpRight,
  Award,
  BookOpenCheck,
  FileSearch,
  FlaskConical,
  Gauge,
} from 'lucide-react';
import {
  CURRICULUM_MODULES,
  DRUG_PROFILES,
  ModuleId,
} from '../data/curriculum';

interface CurriculumBentoProps {
  onOpenNote: (noteId: string) => void;
  onJumpToPastYears: () => void;
}

const BOHR_STATES = [
  {
    id: 'resting',
    label: 'Resting Baseline',
    p50: '26.6 mmHg',
    shift: 'Nominal Curve',
    ph: '7.40',
    temp: '37.0 °C',
    note: 'Standard arterial SaO₂ 98% at PaO₂ 100 mmHg; 25% peripheral O₂ extraction.',
  },
  {
    id: 'acidosis',
    label: 'Acidaemia / Hypercapnia',
    p50: '31.2 mmHg',
    shift: 'Right Shift (↑ Unloading)',
    ph: '7.22',
    temp: '38.4 °C',
    note: 'Bohr effect: H⁺ stabilises T-state deoxyhaemoglobin, augmenting tissue O₂ delivery.',
  },
  {
    id: 'hypothermia',
    label: 'Hypothermia / Alkalosis',
    p50: '21.4 mmHg',
    shift: 'Left Shift (↑ Affinity)',
    ph: '7.52',
    temp: '34.0 °C',
    note: 'Increased Hb-O₂ affinity impairs peripheral unloading despite reassuring pulse oximetry.',
  },
];

function getModuleIcon(id: ModuleId) {
  switch (id) {
    case 'pharmacology':
      return <FlaskConical className="w-5 h-5 text-[#D59F0F]" />;
    case 'physiology':
      return <Activity className="w-5 h-5 text-[#D59F0F]" />;
    case 'equipments':
      return <Gauge className="w-5 h-5 text-[#D59F0F]" />;
    case 'final':
      return <Award className="w-5 h-5 text-[#D59F0F]" />;
    case 'past-years':
      return <FileSearch className="w-5 h-5 text-[#D59F0F]" />;
  }
}

export function CurriculumBento({
  onOpenNote,
  onJumpToPastYears,
}: CurriculumBentoProps) {
  const [selectedDrugId, setSelectedDrugId] = useState<string>(DRUG_PROFILES[0].id);
  const [selectedBohrId, setSelectedBohrId] = useState<string>(BOHR_STATES[0].id);

  const activeDrug =
    DRUG_PROFILES.find((d) => d.id === selectedDrugId) ?? DRUG_PROFILES[0];
  const activeBohr =
    BOHR_STATES.find((b) => b.id === selectedBohrId) ?? BOHR_STATES[0];

  const topModules = CURRICULUM_MODULES.slice(0, 2);
  const bottomModules = CURRICULUM_MODULES.slice(2, 5);

  return (
    <section
      id="curriculum"
      className="py-20 sm:py-24 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto"
    >
      {/* Editorial Section Heading */}
      <div className="max-w-3xl mb-14">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D59F0F] mb-3">
          Academic Syllabus · Five Core Pillars
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF] mb-4">
          Structured Mastery from Basic Sciences to Fellowship Viva
        </h2>
        <p className="text-base text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
          Each pillar distils postgraduate anaesthesiology texts into clinical tables,
          quantitative equations, and examiner-ready frameworks. Select any module to
          inspect a full sample study note.
        </p>
      </div>

      {/* 2 + 3 Asymmetric Bento Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-6 gap-6">
        {/* Top Row: Pharmacology & Physiology (3 cols each on desktop) */}
        {topModules.map((mod, idx) => (
          <motion.article
            key={mod.id}
            id={`module-${mod.id}`}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-60px' }}
            transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-3 flex flex-col justify-between rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4] dark:bg-[#171310] p-7 sm:p-8 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D59F0F]/60 hover:shadow-[0_14px_40px_rgba(213,159,15,0.08)]"
          >
            <div>
              {/* Header row with icon & unboxed metadata */}
              <div className="flex items-start justify-between gap-4 mb-5">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center shrink-0">
                    {getModuleIcon(mod.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                      <span className="font-mono tabular-nums text-[#D59F0F] font-medium">
                        {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.kicker}</span>
                      <span aria-hidden="true">·</span>
                      <span>{mod.topicCount}</span>
                    </div>
                    <h3 className="font-serif text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mt-0.5">
                      {mod.title}
                    </h3>
                  </div>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#5C5852] dark:text-[#A39E93] leading-relaxed mb-6">
                {mod.description}
              </p>

              {/* Interactive Module Preview Panel */}
              {mod.id === 'pharmacology' && (
                <div className="mb-6 pt-5 border-t border-[#D59F0F]/20">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#231F20] dark:text-[#FFFFFF]">
                      Quick Drug Reference
                    </span>
                    <div
                      className="flex flex-wrap items-center gap-1"
                      role="tablist"
                      aria-label="Sample drug profiles"
                    >
                      {DRUG_PROFILES.map((drug) => {
                        const active = drug.id === activeDrug.id;
                        return (
                          <button
                            key={drug.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSelectedDrugId(drug.id)}
                            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                                : 'text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF]'
                            }`}
                          >
                            {drug.name}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#FFFFFF] dark:bg-[#231F20]/70 p-4">
                    <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
                      <span className="font-serif text-base font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                        {activeDrug.name}
                      </span>
                      <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                        {activeDrug.classLabel}
                      </span>
                    </div>

                    <dl className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs border-t border-[#D59F0F]/15 pt-3">
                      <div>
                        <dt className="text-[#5C5852] dark:text-[#A39E93]">Induction / MAC</dt>
                        <dd className="font-mono tabular-nums font-medium text-[#231F20] dark:text-[#FFFFFF] mt-0.5">
                          {activeDrug.inductionDose}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-[#5C5852] dark:text-[#A39E93]">Onset Profile</dt>
                        <dd className="font-mono tabular-nums font-medium text-[#231F20] dark:text-[#FFFFFF] mt-0.5">
                          {activeDrug.onset}
                        </dd>
                      </div>
                      {activeDrug.metrics.slice(0, 2).map((m) => (
                        <div key={m.label}>
                          <dt className="text-[#5C5852] dark:text-[#A39E93]">{m.label}</dt>
                          <dd className="font-mono tabular-nums font-medium text-[#D59F0F] mt-0.5">
                            {m.value}
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>
              )}

              {mod.id === 'physiology' && (
                <div className="mb-6 pt-5 border-t border-[#D59F0F]/20">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#231F20] dark:text-[#FFFFFF]">
                      Bohr Effect &amp; P₅₀ Explorer
                    </span>
                    <div
                      className="flex flex-wrap items-center gap-1"
                      role="tablist"
                      aria-label="Physiological P50 states"
                    >
                      {BOHR_STATES.map((state) => {
                        const active = state.id === activeBohr.id;
                        return (
                          <button
                            key={state.id}
                            type="button"
                            role="tab"
                            aria-selected={active}
                            onClick={() => setSelectedBohrId(state.id)}
                            className={`px-2.5 py-1 rounded text-xs font-medium transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                              active
                                ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                                : 'text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF]'
                            }`}
                          >
                            {state.label.split(' / ')[0]}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="rounded-lg bg-[#FFFFFF] dark:bg-[#231F20]/70 p-4">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
                      <span className="font-mono tabular-nums text-sm font-semibold text-[#D59F0F]">
                        P₅₀ = {activeBohr.p50}
                      </span>
                      <span className="text-xs font-medium text-[#231F20] dark:text-[#FFFFFF]">
                        {activeBohr.shift}
                      </span>
                    </div>
                    <div className="flex items-center gap-4 text-xs font-mono tabular-nums text-[#5C5852] dark:text-[#A39E93] mb-2.5">
                      <span>pH {activeBohr.ph}</span>
                      <span aria-hidden="true">·</span>
                      <span>Temp {activeBohr.temp}</span>
                    </div>
                    <p className="text-xs text-[#5C5852] dark:text-[#A39E93] leading-relaxed">
                      {activeBohr.note}
                    </p>
                  </div>
                </div>
              )}

              {/* Subtopics List */}
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-4 gap-y-1.5 text-xs text-[#5C5852] dark:text-[#A39E93] mb-7">
                {mod.subtopics.map((topic) => (
                  <li key={topic} className="flex items-baseline gap-2">
                    <span className="text-[#D59F0F]" aria-hidden="true">
                      —
                    </span>
                    <span>{topic}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-4 border-t border-[#D59F0F]/15 flex items-center justify-between">
              <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                Includes tables &amp; clinical pearls
              </span>
              <button
                type="button"
                onClick={() => mod.featuredNoteId && onOpenNote(mod.featuredNoteId)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#D59F0F] hover:text-[#E5B83B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
              >
                <BookOpenCheck className="w-4 h-4" />
                <span>Read Sample Note</span>
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>
          </motion.article>
        ))}

        {/* Bottom Row: Equipments, Final, Past Years Questions (2 cols each on desktop) */}
        {bottomModules.map((mod, idx) => {
          const isPastYears = mod.id === 'past-years';
          return (
            <motion.article
              key={mod.id}
              id={`module-${mod.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.45,
                delay: (idx + 2) * 0.07,
                ease: [0.16, 1, 0.3, 1],
              }}
              className="lg:col-span-2 flex flex-col justify-between rounded-xl border border-[#D59F0F]/25 bg-[#F8F7F4] dark:bg-[#171310] p-7 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D59F0F]/60 hover:shadow-[0_14px_40px_rgba(213,159,15,0.08)]"
            >
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center shrink-0">
                    {getModuleIcon(mod.id)}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                      <span className="font-mono tabular-nums text-[#D59F0F] font-medium">
                        {mod.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span className={mod.id === 'final' ? 'text-[#D59F0F] font-medium' : ''}>
                        {mod.kicker}
                      </span>
                    </div>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mt-0.5">
                      {mod.title}
                    </h3>
                  </div>
                </div>

                <p className="text-xs font-mono tabular-nums text-[#5C5852] dark:text-[#A39E93] mb-3">
                  {mod.topicCount}
                </p>

                <p className="text-sm text-[#5C5852] dark:text-[#A39E93] leading-relaxed mb-5">
                  {mod.description}
                </p>

                <ul className="space-y-1.5 text-xs text-[#5C5852] dark:text-[#A39E93] mb-7">
                  {mod.subtopics.map((topic) => (
                    <li key={topic} className="flex items-baseline gap-2">
                      <span className="text-[#D59F0F]" aria-hidden="true">
                        —
                      </span>
                      <span>{topic}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-[#D59F0F]/15 flex items-center justify-between">
                <span className="text-xs text-[#5C5852] dark:text-[#A39E93]">
                  {isPastYears ? 'Searchable Q&A bank' : 'Checklist & physics note'}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    isPastYears
                      ? onJumpToPastYears()
                      : mod.featuredNoteId && onOpenNote(mod.featuredNoteId)
                  }
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#D59F0F] hover:text-[#E5B83B] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:underline"
                >
                  <span>{isPastYears ? 'Open Archive' : 'Read Sample Note'}</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              </div>
            </motion.article>
          );
        })}
      </div>
    </section>
  );
}
