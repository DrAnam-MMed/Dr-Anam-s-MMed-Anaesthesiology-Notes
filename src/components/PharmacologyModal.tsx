import React, { useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  Construction,
  FlaskConical,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { PHARMACOLOGY_SUBSECTIONS } from '../data/curriculum';
import { PHARMACOLOGY_SECTION_TOC } from '../data/pharmacologyToc';
import { AcidSecretionModulatorsContent } from './AcidSecretionModulatorsContent';
import { AnticoagulantsContent } from './AnticoagulantsContent';
import { AntidepressantsContent } from './AntidepressantsContent';
import { AntiarrhythmicsContent } from './AntiarrhythmicsContent';
import { AntiemeticsProkineticsContent } from './AntiemeticsProkineticsContent';
import { AntihypertensivesContent } from './AntihypertensivesContent';
import { AntimicrobialsContent } from './AntimicrobialsContent';
import { AntimuscarinicsContent } from './AntimuscarinicsContent';
import { AntiplateletsContent } from './AntiplateletsContent';
import { AntithyroidsContent } from './AntithyroidsContent';
import { AsthmaTreatmentContent } from './AsthmaTreatmentContent';
import { DiureticsContent } from './DiureticsContent';
import { GlucoseRegulationContent } from './GlucoseRegulationContent';
import { HypnoticAgentsContent } from './HypnoticAgentsContent';
import { InhalationalAgentsContent } from './InhalationalAgentsContent';
import { IntravenousFluidsContent } from './IntravenousFluidsContent';
import { LocalAnaestheticsContent } from './LocalAnaestheticsContent';
import { MuscleRelaxantsContent } from './MuscleRelaxantsContent';
import { NmbReversalAgentsContent } from './NmbReversalAgentsContent';
import { NonOpioidAnalgesicsContent } from './NonOpioidAnalgesicsContent';
import { OpioidsContent } from './OpioidsContent';
import { PharmacodynamicsContent } from './PharmacodynamicsContent';
import { PharmacokineticsContent } from './PharmacokineticsContent';
import { SympathomimeticsContent } from './SympathomimeticsContent';
import { UterotonicsContent } from './UterotonicsContent';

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
  const [activeSectionId, setActiveSectionId] = useState<string | null>(
    PHARMACOLOGY_SECTION_TOC[initialSubsectionId ?? PHARMACOLOGY_SUBSECTIONS[0].id]?.[0]?.id ?? null
  );
  const [expandedSubIds, setExpandedSubIds] = useState<Record<string, boolean>>(() =>
    initialSubsectionId ? { [initialSubsectionId]: true } : {}
  );
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const sectionRefs = useRef<Record<string, HTMLElement | null>>({});

  useEffect(() => {
    if (!isOpen) return;
    const targetId = initialSubsectionId ?? PHARMACOLOGY_SUBSECTIONS[0].id;
    setActiveId(targetId);
    setActiveSectionId(PHARMACOLOGY_SECTION_TOC[targetId]?.[0]?.id ?? null);
    setExpandedSubIds(initialSubsectionId ? { [initialSubsectionId]: true } : {});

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

  const handleToggleSubsectionDropdown = (id: string) => {
    setExpandedSubIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectSubsection = (id: string) => {
    setActiveId(id);
    setActiveSectionId(PHARMACOLOGY_SECTION_TOC[id]?.[0]?.id ?? null);
    setExpandedSubIds((prev) => ({
      ...prev,
      [id]: activeId === id ? !prev[id] : true,
    }));
    const el = sectionRefs.current[id];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleSelectSection = (subId: string, secId: string) => {
    setActiveId(subId);
    setActiveSectionId(secId);
    setExpandedSubIds((prev) => ({ ...prev, [subId]: true }));
    const parentEl = sectionRefs.current[subId];
    const targetEl = parentEl?.querySelector<HTMLElement>(`#${secId}`);
    if (targetEl) {
      targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    } else if (parentEl) {
      parentEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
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

    const activeParentEl = sectionRefs.current[currentId];
    const tocItems = PHARMACOLOGY_SECTION_TOC[currentId];
    if (activeParentEl && tocItems && tocItems.length > 0) {
      let currentSecId: string | null = tocItems[0].id;
      for (const item of tocItems) {
        const secEl = activeParentEl.querySelector<HTMLElement>(`#${item.id}`);
        if (!secEl) continue;
        const offset = secEl.getBoundingClientRect().top - containerTop;
        if (offset <= 140) {
          currentSecId = item.id;
        }
      }
      setActiveSectionId(currentSecId);
    } else {
      setActiveSectionId(null);
    }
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
                  const isExpanded = Boolean(expandedSubIds[sub.id]);
                  const sections = PHARMACOLOGY_SECTION_TOC[sub.id] ?? [];

                  return (
                    <div key={sub.id} className="space-y-0.5">
                      <div
                        className={`w-full rounded-lg flex items-center transition-colors ${
                          isActive
                            ? 'bg-[#D59F0F] text-[#0D0804] font-semibold'
                            : 'text-[#231F20] dark:text-[#FFFFFF] hover:bg-[#FFFFFF] dark:hover:bg-[#231F20]'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectSubsection(sub.id)}
                          className="flex-1 min-w-0 text-left pl-3 pr-1.5 py-2.5 flex items-baseline gap-2.5 cursor-pointer"
                        >
                          <span
                            className={`font-mono tabular-nums text-xs shrink-0 ${
                              isActive ? 'text-[#0D0804]/80' : 'text-[#D59F0F]'
                            }`}
                          >
                            {sub.number}
                          </span>
                          <span className="text-sm leading-snug">{sub.title}</span>
                        </button>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            handleToggleSubsectionDropdown(sub.id);
                          }}
                          aria-expanded={isExpanded}
                          aria-label={
                            isExpanded
                              ? `Collapse ${sub.title} sections`
                              : `Expand ${sub.title} sections`
                          }
                          className={`p-2 mr-1 rounded-md transition-colors cursor-pointer shrink-0 ${
                            isActive
                              ? 'text-[#0D0804] hover:bg-[#0D0804]/10'
                              : 'text-[#D59F0F]/80 hover:text-[#D59F0F] hover:bg-[#D59F0F]/10'
                          }`}
                        >
                          <ChevronDown
                            className={`w-4 h-4 transition-transform duration-200 ${
                              isExpanded ? 'rotate-0' : '-rotate-90'
                            }`}
                          />
                        </button>
                      </div>

                      {isExpanded && (
                        <div className="ml-4 pl-2.5 py-1 space-y-0.5 border-l border-[#D59F0F]/25">
                          {sections.length > 0 ? (
                            sections.map((sec) => {
                              const isSecActive = isActive && activeSectionId === sec.id;
                              return (
                                <button
                                  key={`${sub.id}-${sec.id}`}
                                  type="button"
                                  onClick={() => handleSelectSection(sub.id, sec.id)}
                                  className={`w-full text-left px-2.5 py-1.5 rounded-md text-xs leading-snug transition-colors cursor-pointer ${
                                    isSecActive
                                      ? 'bg-[#D59F0F]/15 text-[#D59F0F] font-semibold'
                                      : 'text-[#5C5852] dark:text-[#A39E93] hover:text-[#231F20] dark:hover:text-[#FFFFFF] hover:bg-[#FFFFFF]/80 dark:hover:bg-[#231F20]/80'
                                  }`}
                                >
                                  {sec.title}
                                </button>
                              );
                            })
                          ) : (
                            <p className="px-2.5 py-1.5 text-[11px] italic text-[#5C5852] dark:text-[#A39E93]">
                              Sections coming soon
                            </p>
                          )}
                        </div>
                      )}
                    </div>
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
                  sidebarCollapsed ? 'max-w-5xl mx-auto' : 'max-w-4xl mx-auto'
                }`}
              >
                {sub.id === 'pharm-pharmacokinetics' ? (
                  <PharmacokineticsContent />
                ) : sub.id === 'pharm-pharmacodynamics' ? (
                  <PharmacodynamicsContent />
                ) : sub.id === 'pharm-hypnotic-agents' ? (
                  <HypnoticAgentsContent />
                ) : sub.id === 'pharm-inhalational-agents' ? (
                  <InhalationalAgentsContent />
                ) : sub.id === 'pharm-muscle-relaxants' ? (
                  <MuscleRelaxantsContent />
                ) : sub.id === 'pharm-nmb-reversal-agents' ? (
                  <NmbReversalAgentsContent />
                ) : sub.id === 'pharm-local-anaesthetics' ? (
                  <LocalAnaestheticsContent />
                ) : sub.id === 'pharm-opioids' ? (
                  <OpioidsContent />
                ) : sub.id === 'pharm-non-opioid-analgesics' ? (
                  <NonOpioidAnalgesicsContent />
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
                ) : sub.id === 'pharm-antimuscarinics' ? (
                  <AntimuscarinicsContent />
                ) : sub.id === 'pharm-uterotonics' ? (
                  <UterotonicsContent />
                ) : sub.id === 'pharm-antimicrobials' ? (
                  <AntimicrobialsContent />
                ) : (
                  <div className="space-y-8">
                    <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
                      <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                        <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
                          Subsection {sub.number}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
                      </div>
                      <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
                        {sub.title}
                      </h3>
                      <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#A39E93]">
                        {sub.subtitle}
                      </p>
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
