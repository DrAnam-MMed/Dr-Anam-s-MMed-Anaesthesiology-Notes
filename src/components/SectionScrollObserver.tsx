import { useEffect } from 'react';

export interface TocSectionItem {
  id: string;
  title: string;
}

interface SectionScrollObserverProps {
  activeId: string;
  tocItems: readonly TocSectionItem[];
  targetSecId: string | null;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  sectionRef: React.RefObject<HTMLElement | null>;
  onActiveSectionChange: (secId: string) => void;
  onDone: () => void;
}

export function SectionScrollObserver({
  activeId,
  tocItems,
  targetSecId,
  scrollContainerRef,
  sectionRef,
  onActiveSectionChange,
  onDone,
}: SectionScrollObserverProps) {
  useEffect(() => {
    if (!targetSecId) return;
    let rafId = 0;
    let attempts = 0;

    const tryScroll = () => {
      const el = sectionRef.current?.querySelector<HTMLElement>(`#${CSS.escape(targetSecId)}`);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        onDone();
        return;
      }
      if (attempts < 6) {
        attempts += 1;
        rafId = window.requestAnimationFrame(tryScroll);
      } else {
        onDone();
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);
    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, [targetSecId, sectionRef, onDone]);

  useEffect(() => {
    const root = scrollContainerRef.current;
    const parent = sectionRef.current;
    if (!root || !parent || tocItems.length === 0) return;

    if (typeof IntersectionObserver === 'undefined') return;

    const elements: HTMLElement[] = [];
    for (const item of tocItems) {
      const el = parent.querySelector<HTMLElement>(`#${CSS.escape(item.id)}`);
      if (el) elements.push(el);
    }
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onActiveSectionChange(entry.target.id);
          }
        }
      },
      {
        root,
        rootMargin: '-12% 0px -75% 0px',
        threshold: 0,
      }
    );

    for (const el of elements) {
      observer.observe(el);
    }

    return () => observer.disconnect();
  }, [activeId, tocItems, scrollContainerRef, sectionRef, onActiveSectionChange]);

  return null;
}
