import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronRight,
  Construction,
  FlaskConical,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { PHARMACOLOGY_SUBSECTIONS } from '../data/curriculum';
import { AcidSecretionModulatorsContent } from './AcidSecretionModulatorsContent';
import { AnticoagulantsContent } from './AnticoagulantsContent';
import { AntidepressantsContent } from './AntidepressantsContent';
import { AntiarrhythmicsContent } from './AntiarrhythmicsContent';
import { AntiemeticsProkineticsContent } from './AntiemeticsProkineticsContent';
import { AntihypertensivesContent } from './AntihypertensivesContent';
import { AntiplateletsContent } from './AntiplateletsContent';
import { AntithyroidsContent } from './AntithyroidsContent';
import { AsthmaTreatmentContent } from './AsthmaTreatmentContent';
import { DiureticsContent } from './DiureticsContent';
import { GlucoseRegulationContent } from './GlucoseRegulationContent';
import { IntravenousFluidsContent } from './IntravenousFluidsContent';
import { LocalAnaestheticsContent } from './LocalAnaestheticsContent';
import { OpioidsContent } from './OpioidsContent';
import { SympathomimeticsContent } from './SympathomimeticsContent';

interface PharmacologyModalProps {
  isOpen: boolean;
  initialSubsectionId?: string | null;
  onClose: () => void;
}

export function PharmacologyModal({
  isOpen,
  initialSubsectionId,
  onClose,
}: PharmacologyModalProps) {
  const [activeId, setActiveId] = useState<string>(
    initialSubsectionId ?? PHARMACOLOGY_SUBSECTIONS[0].id
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!isOpen) return;
    const targetId = initialSubsectionId ?? PHARMACOLOGY_SUBSECTIONS[0].id;
    setActiveId(targetId);

    const timer = window.setTimeout(() => {
      const targetEl = sectionRefs.current[targetId];
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }, 60);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, initialSubsectionId, onClose]);

  const handleSelectSubsection = (id: string) => {
    setActiveId(id);
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleScroll = () => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const containerTop = container.getBoundingClientRect().top;

    let currentId = PHARMACOLOGY_SUBSECTIONS[0].id;
    for (const sub of PHARMACOLOGY_SUBSECTIONS) {
      const el = sectionRefs.current[sub.id];
      if (!el) continue;
      const offset = el.getBoundingClientRect().top - containerTop;
      if (offset <= 120) {
        currentId = sub.id;
      }
    }
    setActiveId(currentId);
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0D0804]/85 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pharmacology-modal-title"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl h-[90vh] flex flex-col rounded-xl border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top Modal Header */}
        <div className="flex items-center justify-between gap-4 px-5 sm:px-8 py-4 border-b border-[#D59F0F]/20 bg-[#F8F7F4] dark:bg-[#171310] shrink-0">
          <div className="flex items-center gap-3 min-w-0">
            <div className="w-9 h-9 rounded-lg border border-[#D59F0F]/35 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center shrink-0">
              <FlaskConical className="w-4 h-4 text-[#D59F0F]" />
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[#D59F0F]">
                Master of Medicine · Module 01
              </p>
              <h2
                id="pharmacology-modal-title"
                className="font-serif text-lg sm:text-xl font-semibold text-[#231F20] dark:text-[#FFFFFF] truncate"
              >
                Pharmacology Subsections
              </h2>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close Pharmacology curriculum"
            className="w-9 h-9 rounded-lg border border-[#D59F0F]/30 flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Body: Collapsible Subsection Index + Scrollable Full Notes Stream */}
        <div className="flex-1 min-h-0 flex flex-col lg:flex-row">
          {/* Collapsible List of Subsections */}
          <aside
            aria-label="Pharmacology subsections"
            className={`shrink-0 border-b lg:border-b-0 lg:border-r border-[#D59F0F]/20 bg-[#F8F7F4]/70 dark:bg-[#171310]/70 transition-all duration-200 flex flex-col ${
              sidebarCollapsed
                ? 'p-2.5 sm:px-4 lg:w-14 lg:p-3 lg:items-center'
                : 'lg:w-72 max-h-52 lg:max-h-none overflow-hidden'
            }`}
          >
            <div
              className={`shrink-0 flex items-center gap-2 ${
                sidebarCollapsed
                  ? 'justify-between lg:justify-center w-full'
                  : 'justify-between px-4 pt-3 pb-2.5 sm:px-5 sm:pt-4 border-b border-[#D59F0F]/15'
              }`}
            >
              {!sidebarCollapsed ? (
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#5C5852] dark:text-[#A39E93]">
                  Subsections
                </p>
              ) : (
                <button
                  type="button"
                  onClick={() => setSidebarCollapsed(false)}
                  className="lg:hidden flex items-center gap-2 min-w-0 text-left cursor-pointer"
                >
                  <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D59F0F] shrink-0">
                    Subsections
                  </span>
                  <span className="text-xs text-[#5C5852] dark:text-[#A39E93] truncate">
                    · {PHARMACOLOGY_SUBSECTIONS.find((s) => s.id === activeId)?.number}{' '}
                    {PHARMACOLOGY_SUBSECTIONS.find((s) => s.id === activeId)?.title}
                  </span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setSidebarCollapsed((prev) => !prev)}
                aria-expanded={!sidebarCollapsed}
                aria-label={sidebarCollapsed ? 'Expand subsections menu' : 'Collapse subsections menu'}
                title={sidebarCollapsed ? 'Show subsections menu' : 'Hide subsections menu'}
                className="w-8 h-8 rounded-lg border border-[#D59F0F]/30 bg-[#FFFFFF] dark:bg-[#231F20] flex items-center justify-center text-[#5C5852] dark:text-[#A39E93] hover:text-[#D59F0F] hover:border-[#D59F0F] transition-colors cursor-pointer shrink-0"
              >
                <span className="hidden lg:inline-flex">
                  {sidebarCollapsed ? (
                    <PanelLeftOpen className="w-4 h-4" />
                  ) : (
                    <PanelLeftClose className="w-4 h-4" />
                  )}
                </span>
                <span className="lg:hidden inline-flex">
                  <ChevronDown
                    className={`w-4 h-4 transition-transform duration-200 ${
                      sidebarCollapsed ? '' : 'rotate-180'
                    }`}
                  />
                </span>
              </button>
            </div>

            {!sidebarCollapsed && (
              <nav className="flex-1 min-h-0 overflow-y-auto space-y-1 p-3 sm:p-4 pt-2.5">
                {PHARMACOLOGY_SUBSECTIONS.map((sub) => {
                  const isActive = activeId === sub.id;
                  return (
                    <button
                      key={sub.id}
                      type="button"
                      onClick={() => handleSelectSubsection(sub.id)}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-center justify-between gap-2.5 transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                          : 'text-[#231F20] dark:text-[#FFFFFF] hover:bg-[#FFFFFF] dark:hover:bg-[#231F20]'
                      }`}
                    >
                      <div className="min-w-0 flex items-baseline gap-2.5">
                        <span
                          className={`font-mono tabular-nums text-xs shrink-0 ${
                            isActive ? 'text-[#0D0804]/80' : 'text-[#D59F0F]'
                          }`}
                        >
                          {sub.number}
                        </span>
                        <span className="text-sm leading-snug">{sub.title}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? 'text-[#0D0804]' : 'text-[#D59F0F]/70'
                        }`}
                      />
                    </button>
                  );
                })}
              </nav>
            )}
          </aside>

          {/* Scrollable Subsection Content Stream */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-5 sm:px-10 py-8 space-y-14 scroll-smooth"
          >
            {PHARMACOLOGY_SUBSECTIONS.map((sub) => (
              <section
                key={sub.id}
                id={sub.id}
                ref={(el) => {
                  sectionRefs.current[sub.id] = el;
                }}
                className={`scroll-mt-6 pb-12 border-b border-[#D59F0F]/20 last:border-b-0 last:pb-4 ${
                  sub.id === 'pharm-local-anaesthetics' ||
                  sub.id === 'pharm-opioids' ||
                  sub.id === 'pharm-sympathomimetics' ||
                  sub.id === 'pharm-antihypertensives' ||
                  sub.id === 'pharm-anticoagulants-antiplatelets' ||
                  sub.id === 'pharm-antiplatelets' ||
                  sub.id === 'pharm-glucose-regulation' ||
                  sub.id === 'pharm-antidepressants' ||
                  sub.id === 'pharm-antiemetics-prokinetics' ||
                  sub.id === 'pharm-acid-secretion-modulators' ||
                  sub.id === 'pharm-asthma-treatment' ||
                  sub.id === 'pharm-diuretics' ||
                  sub.id === 'pharm-antithyroids' ||
                  sub.id === 'pharm-antiarrhythmics' ||
                  sub.id === 'pharm-intravenous-fluids'
                    ? sidebarCollapsed
                      ? 'max-w-5xl mx-auto'
                      : 'max-w-4xl'
                    : sidebarCollapsed
                      ? 'space-y-6 max-w-4xl mx-auto'
                      : 'space-y-6 max-w-3xl'
                }`}
              >
                {sub.id === 'pharm-local-anaesthetics' ? (
                  <LocalAnaestheticsContent />
                ) : sub.id === 'pharm-opioids' ? (
                  <OpioidsContent />
                ) : sub.id === 'pharm-sympathomimetics' ? (
                  <SympathomimeticsContent />
                ) : sub.id === 'pharm-antihypertensives' ? (
                  <AntihypertensivesContent />
                ) : sub.id === 'pharm-anticoagulants-antiplatelets' ? (
                  <AnticoagulantsContent />
                ) : sub.id === 'pharm-antiplatelets' ? (
                  <AntiplateletsContent />
                ) : sub.id === 'pharm-glucose-regulation' ? (
                  <GlucoseRegulationContent />
                ) : sub.id === 'pharm-antidepressants' ? (
                  <AntidepressantsContent />
                ) : sub.id === 'pharm-antiemetics-prokinetics' ? (
                  <AntiemeticsProkineticsContent />
                ) : sub.id === 'pharm-acid-secretion-modulators' ? (
                  <AcidSecretionModulatorsContent />
                ) : sub.id === 'pharm-asthma-treatment' ? (
                  <AsthmaTreatmentContent />
                ) : sub.id === 'pharm-diuretics' ? (
                  <DiureticsContent />
                ) : sub.id === 'pharm-antithyroids' ? (
                  <AntithyroidsContent />
                ) : sub.id === 'pharm-antiarrhythmics' ? (
                  <AntiarrhythmicsContent />
                ) : sub.id === 'pharm-intravenous-fluids' ? (
                  <IntravenousFluidsContent />
                ) : (
                  <div className="space-y-6">
                    <header className="space-y-2">
                      <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                        <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
                          Subsection {sub.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Pharmacology</span>
                      </div>
                      <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                        {sub.title}
                      </h3>
                    </header>

                    <div className="rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] py-12 px-6 flex flex-col items-center justify-center text-center">
                      <div className="w-16 h-16 rounded-full border border-[#D59F0F]/45 bg-[#FFFFFF] dark:bg-[#231F20] shadow-[0_0_24px_rgba(213,159,15,0.14)] flex items-center justify-center mb-5">
                        <Construction className="w-7 h-7 text-[#D59F0F]" strokeWidth={1.6} />
                      </div>
                      <h4 className="font-serif text-xl sm:text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] mb-2">
                        Under construction
                      </h4>
                      <p className="text-sm text-[#5C5852] dark:text-[#A39E93] max-w-md leading-relaxed">
                        Notes for {sub.title} are currently being prepared for Master of Medicine trainees.
                      </p>
                    </div>
                  </div>
                )}
              </section>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
