import React, { Suspense, lazy, useEffect, useRef, useState } from 'react';
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Construction,
  FlaskConical,
  Loader2,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react';
import { PHARMACOLOGY_SUBSECTIONS } from '../data/curriculum';
import { PHARMACOLOGY_SECTION_TOC } from '../data/pharmacologyToc';

const CONTENT_COMPONENTS: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  'pharm-pharmacokinetics': lazy(() =>
    import('./PharmacokineticsContent').then((m) => ({ default: m.PharmacokineticsContent }))
  ),
  'pharm-pharmacodynamics': lazy(() =>
    import('./PharmacodynamicsContent').then((m) => ({ default: m.PharmacodynamicsContent }))
  ),
  'pharm-hypnotic-agents': lazy(() =>
    import('./HypnoticAgentsContent').then((m) => ({ default: m.HypnoticAgentsContent }))
  ),
  'pharm-inhalational-agents': lazy(() =>
    import('./InhalationalAgentsContent').then((m) => ({ default: m.InhalationalAgentsContent }))
  ),
  'pharm-muscle-relaxants': lazy(() =>
    import('./MuscleRelaxantsContent').then((m) => ({ default: m.MuscleRelaxantsContent }))
  ),
  'pharm-nmb-reversal-agents': lazy(() =>
    import('./NmbReversalAgentsContent').then((m) => ({ default: m.NmbReversalAgentsContent }))
  ),
  'pharm-local-anaesthetics': lazy(() =>
    import('./LocalAnaestheticsContent').then((m) => ({ default: m.LocalAnaestheticsContent }))
  ),
  'pharm-opioids': lazy(() =>
    import('./OpioidsContent').then((m) => ({ default: m.OpioidsContent }))
  ),
  'pharm-non-opioid-analgesics': lazy(() =>
    import('./NonOpioidAnalgesicsContent').then((m) => ({
      default: m.NonOpioidAnalgesicsContent,
    }))
  ),
  'pharm-sympathomimetics': lazy(() =>
    import('./SympathomimeticsContent').then((m) => ({ default: m.SympathomimeticsContent }))
  ),
  'pharm-antihypertensives': lazy(() =>
    import('./AntihypertensivesContent').then((m) => ({ default: m.AntihypertensivesContent }))
  ),
  'pharm-anticoagulants-antiplatelets': lazy(() =>
    import('./AnticoagulantsContent').then((m) => ({ default: m.AnticoagulantsContent }))
  ),
  'pharm-antiplatelets': lazy(() =>
    import('./AntiplateletsContent').then((m) => ({ default: m.AntiplateletsContent }))
  ),
  'pharm-glucose-regulation': lazy(() =>
    import('./GlucoseRegulationContent').then((m) => ({ default: m.GlucoseRegulationContent }))
  ),
  'pharm-antidepressants': lazy(() =>
    import('./AntidepressantsContent').then((m) => ({ default: m.AntidepressantsContent }))
  ),
  'pharm-antiemetics-prokinetics': lazy(() =>
    import('./AntiemeticsProkineticsContent').then((m) => ({
      default: m.AntiemeticsProkineticsContent,
    }))
  ),
  'pharm-acid-secretion-modulators': lazy(() =>
    import('./AcidSecretionModulatorsContent').then((m) => ({
      default: m.AcidSecretionModulatorsContent,
    }))
  ),
  'pharm-asthma-treatment': lazy(() =>
    import('./AsthmaTreatmentContent').then((m) => ({ default: m.AsthmaTreatmentContent }))
  ),
  'pharm-diuretics': lazy(() =>
    import('./DiureticsContent').then((m) => ({ default: m.DiureticsContent }))
  ),
  'pharm-antithyroids': lazy(() =>
    import('./AntithyroidsContent').then((m) => ({ default: m.AntithyroidsContent }))
  ),
  'pharm-antiarrhythmics': lazy(() =>
    import('./AntiarrhythmicsContent').then((m) => ({ default: m.AntiarrhythmicsContent }))
  ),
  'pharm-intravenous-fluids': lazy(() =>
    import('./IntravenousFluidsContent').then((m) => ({ default: m.IntravenousFluidsContent }))
  ),
  'pharm-antimuscarinics': lazy(() =>
    import('./AntimuscarinicsContent').then((m) => ({ default: m.AntimuscarinicsContent }))
  ),
  'pharm-uterotonics': lazy(() =>
    import('./UterotonicsContent').then((m) => ({ default: m.UterotonicsContent }))
  ),
  'pharm-antimicrobials': lazy(() =>
    import('./AntimicrobialsContent').then((m) => ({ default: m.AntimicrobialsContent }))
  ),
};

function SubsectionLoadingFallback() {
  return (
    <div className="py-20 flex flex-col items-center justify-center gap-3 text-center">
      <Loader2 className="w-7 h-7 text-[#D59F0F] animate-spin" />
      <p className="text-sm text-[#5C5852] dark:text-[#A39E93]">Loading subsection notes...</p>
    </div>
  );
}

function SectionScroller({
  targetSecId,
  sectionRef,
  onDone,
}: {
  targetSecId: string | null;
  sectionRef: React.RefObject<HTMLElement | null>;
  onDone: () => void;
}) {
  useEffect(() => {
    if (!targetSecId) return;
    const el = sectionRef.current?.querySelector<HTMLElement>(`#${CSS.escape(targetSecId)}`);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    onDone();
  }, [targetSecId, sectionRef, onDone]);

  return null;
}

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
  const [pendingSectionId, setPendingSectionId] = useState<string | null>(null);
  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const activeSectionRef = useRef<HTMLElement | null>(null);
  const scrollRafRef = useRef<number>(0);

  useEffect(() => {
    if (!isOpen) return;
    const targetId = initialSubsectionId ?? PHARMACOLOGY_SUBSECTIONS[0].id;
    setActiveId(targetId);
    setActiveSectionId(PHARMACOLOGY_SECTION_TOC[targetId]?.[0]?.id ?? null);
    setExpandedSubIds(initialSubsectionId ? { [initialSubsectionId]: true } : {});
    setPendingSectionId(null);

    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    document.body.style.overflow = 'hidden';

    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [isOpen, initialSubsectionId, onClose]);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current) {
        window.cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleToggleSubsectionDropdown = (id: string) => {
    setExpandedSubIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const handleSelectSubsection = (id: string) => {
    const isSame = activeId === id;
    setActiveId(id);
    setActiveSectionId(PHARMACOLOGY_SECTION_TOC[id]?.[0]?.id ?? null);
    setExpandedSubIds((prev) => ({
      ...prev,
      [id]: isSame ? !prev[id] : true,
    }));
    setPendingSectionId(null);
    if (!isSame && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    } else if (isSame && scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleSelectSection = (subId: string, secId: string) => {
    const isSame = activeId === subId;
    setActiveId(subId);
    setActiveSectionId(secId);
    setExpandedSubIds((prev) => ({ ...prev, [subId]: true }));

    if (isSame) {
      const targetEl = activeSectionRef.current?.querySelector<HTMLElement>(
        `#${CSS.escape(secId)}`
      );
      if (targetEl) {
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    } else {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = 0;
      }
      setPendingSectionId(secId);
    }
  };

  const handleScroll = () => {
    if (scrollRafRef.current) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = 0;
      const container = scrollContainerRef.current;
      const activeParentEl = activeSectionRef.current;
      const tocItems = PHARMACOLOGY_SECTION_TOC[activeId];
      if (!container || !activeParentEl || !tocItems || tocItems.length === 0) return;

      const containerTop = container.getBoundingClientRect().top;
      let currentSecId: string | null = tocItems[0].id;
      for (const item of tocItems) {
        const secEl = activeParentEl.querySelector<HTMLElement>(`#${CSS.escape(item.id)}`);
        if (!secEl) continue;
        const offset = secEl.getBoundingClientRect().top - containerTop;
        if (offset <= 140) {
          currentSecId = item.id;
        }
      }
      setActiveSectionId((prev) => (prev === currentSecId ? prev : currentSecId));
    });
  };

  if (!isOpen) return null;

  const activeIndex = Math.max(
    0,
    PHARMACOLOGY_SUBSECTIONS.findIndex((s) => s.id === activeId)
  );
  const activeSub = PHARMACOLOGY_SUBSECTIONS[activeIndex] ?? PHARMACOLOGY_SUBSECTIONS[0];
  const prevSub = activeIndex > 0 ? PHARMACOLOGY_SUBSECTIONS[activeIndex - 1] : null;
  const nextSub =
    activeIndex < PHARMACOLOGY_SUBSECTIONS.length - 1
      ? PHARMACOLOGY_SUBSECTIONS[activeIndex + 1]
      : null;
  const ActiveContent = CONTENT_COMPONENTS[activeSub.id];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-6 bg-[#0D0804]/90"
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

        {/* Body: Collapsible Subsection Index + Active Subsection Notes */}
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
                    · {activeSub.number} {activeSub.title}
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

          {/* Active Subsection Notes Pane */}
          <div
            ref={scrollContainerRef}
            onScroll={handleScroll}
            className="flex-1 overflow-y-auto px-5 sm:px-10 py-8"
          >
            <section
              key={activeSub.id}
              id={activeSub.id}
              ref={activeSectionRef}
              className={`scroll-mt-6 pb-8 ${
                sidebarCollapsed ? 'max-w-5xl mx-auto' : 'max-w-4xl mx-auto'
              }`}
            >
              {ActiveContent ? (
                <Suspense fallback={<SubsectionLoadingFallback />}>
                  <ActiveContent />
                  <SectionScroller
                    targetSecId={pendingSectionId}
                    sectionRef={activeSectionRef}
                    onDone={() => setPendingSectionId(null)}
                  />
                </Suspense>
              ) : (
                <div className="space-y-8">
                  <header className="space-y-2 border-b border-[#D59F0F]/25 pb-6">
                    <div className="flex items-center gap-2 text-xs text-[#5C5852] dark:text-[#A39E93]">
                      <span className="font-mono tabular-nums font-semibold text-[#D59F0F]">
                        Subsection {activeSub.number}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>Pharmacology · Master of Medicine (Anaesthesiology)</span>
                    </div>
                    <h3 className="font-serif text-3xl sm:text-4xl font-semibold tracking-tight text-[#231F20] dark:text-[#FFFFFF]">
                      {activeSub.title}
                    </h3>
                    <p className="text-sm sm:text-base text-[#5C5852] dark:text-[#A39E93]">
                      {activeSub.subtitle}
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
                      Notes for {activeSub.title} are currently being prepared for Master of Medicine trainees.
                    </p>
                  </div>
                </div>
              )}

              {/* Previous / Next Subsection Navigation */}
              <div className="mt-12 pt-6 border-t border-[#D59F0F]/25 flex flex-wrap items-center justify-between gap-3">
                {prevSub ? (
                  <button
                    type="button"
                    onClick={() => handleSelectSubsection(prevSub.id)}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] text-left hover:border-[#D59F0F] transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4 text-[#D59F0F] shrink-0" />
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93]">
                        Previous
                      </p>
                      <p className="text-sm font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                        {prevSub.number} {prevSub.title}
                      </p>
                    </div>
                  </button>
                ) : (
                  <div />
                )}

                {nextSub ? (
                  <button
                    type="button"
                    onClick={() => handleSelectSubsection(nextSub.id)}
                    className="inline-flex items-center gap-2.5 px-4 py-2.5 rounded-xl border border-[#D59F0F]/30 bg-[#F8F7F4] dark:bg-[#171310] text-right hover:border-[#D59F0F] transition-colors cursor-pointer ml-auto"
                  >
                    <div>
                      <p className="text-[11px] uppercase tracking-wider text-[#5C5852] dark:text-[#A39E93]">
                        Next
                      </p>
                      <p className="text-sm font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                        {nextSub.number} {nextSub.title}
                      </p>
                    </div>
                    <ChevronRight className="w-4 h-4 text-[#D59F0F] shrink-0" />
                  </button>
                ) : (
                  <div />
                )}
              </div>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
