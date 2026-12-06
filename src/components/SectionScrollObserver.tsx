import { useEffect, useRef } from 'react';

export interface TocSectionItem {
  id: string;
  title: string;
}

interface SectionScrollObserverProps {
  activeId: string;
  tocItems: readonly TocSectionItem[];
  targetSecId: string | null;
  scrollNonce?: number;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  sectionRef: React.RefObject<HTMLElement | null>;
  onActiveSectionChange: (secId: string) => void;
  onDone: () => void;
}

function computeTargetScrollTop(container: HTMLElement, target: HTMLElement): number {
  const containerRect = container.getBoundingClientRect();
  const targetRect = target.getBoundingClientRect();
  const topPadding = 24;
  return Math.max(0, container.scrollTop + (targetRect.top - containerRect.top) - topPadding);
}

export function SectionScrollObserver({
  activeId,
  tocItems,
  targetSecId,
  scrollNonce = 0,
  scrollContainerRef,
  sectionRef,
  onActiveSectionChange,
  onDone,
}: SectionScrollObserverProps) {
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  const onActiveSectionChangeRef = useRef(onActiveSectionChange);
  onActiveSectionChangeRef.current = onActiveSectionChange;

  const isProgrammaticScrollRef = useRef(false);

  useEffect(() => {
    if (!targetSecId) {
      isProgrammaticScrollRef.current = false;
      return;
    }

    let rafId = 0;
    let settleTimer = 0;
    let resizeObserver: ResizeObserver | null = null;
    let cancelled = false;
    let userInterrupted = false;
    let attempts = 0;

    isProgrammaticScrollRef.current = true;
    const container = scrollContainerRef.current;

    const onUserScrollIntent = () => {
      userInterrupted = true;
      isProgrammaticScrollRef.current = false;
    };

    if (container) {
      container.addEventListener('wheel', onUserScrollIntent, { passive: true, once: true });
      container.addEventListener('touchstart', onUserScrollIntent, { passive: true, once: true });
      container.addEventListener('pointerdown', onUserScrollIntent, { passive: true, once: true });
    }

    const cleanupListeners = () => {
      if (container) {
        container.removeEventListener('wheel', onUserScrollIntent);
        container.removeEventListener('touchstart', onUserScrollIntent);
        container.removeEventListener('pointerdown', onUserScrollIntent);
      }
      if (resizeObserver) {
        resizeObserver.disconnect();
        resizeObserver = null;
      }
      if (settleTimer) {
        window.clearTimeout(settleTimer);
        settleTimer = 0;
      }
    };

    const alignToTarget = (el: HTMLElement, smooth: boolean) => {
      const scroller = scrollContainerRef.current;
      if (!scroller) return;
      const top = computeTargetScrollTop(scroller, el);
      scroller.scrollTo({ top, behavior: smooth ? 'smooth' : 'auto' });
    };

    const tryScroll = () => {
      if (cancelled) return;
      const parent = sectionRef.current;
      const el = parent?.querySelector<HTMLElement>(`#${CSS.escape(targetSecId)}`);
      if (el && parent) {
        // Force eager loading for images before target so layout doesn't expand mid-scroll
        const imgs = parent.querySelectorAll<HTMLImageElement>('img[loading="lazy"]');
        imgs.forEach((img) => {
          if (img.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING) {
            img.loading = 'eager';
          }
        });

        // Wait one frame so mobile sidebar collapse / layout updates commit before measuring
        rafId = window.requestAnimationFrame(() => {
          if (cancelled) return;
          alignToTarget(el, true);

          if (typeof ResizeObserver !== 'undefined') {
            resizeObserver = new ResizeObserver(() => {
              if (cancelled || userInterrupted) return;
              const scroller = scrollContainerRef.current;
              if (!scroller) return;
              const desired = computeTargetScrollTop(scroller, el);
              if (Math.abs(scroller.scrollTop - desired) > 12) {
                scroller.scrollTo({ top: desired, behavior: 'smooth' });
              }
            });
            resizeObserver.observe(parent);
          }

          settleTimer = window.setTimeout(() => {
            if (cancelled) return;
            if (!userInterrupted) {
              const scroller = scrollContainerRef.current;
              if (scroller) {
                const desired = computeTargetScrollTop(scroller, el);
                if (Math.abs(scroller.scrollTop - desired) > 12) {
                  scroller.scrollTo({ top: desired, behavior: 'smooth' });
                }
              }
            }
            isProgrammaticScrollRef.current = false;
            cleanupListeners();
            onDoneRef.current();
          }, 700);
        });
        return;
      }

      if (attempts < 20) {
        attempts += 1;
        rafId = window.requestAnimationFrame(tryScroll);
      } else {
        isProgrammaticScrollRef.current = false;
        cleanupListeners();
        onDoneRef.current();
      }
    };

    rafId = window.requestAnimationFrame(tryScroll);

    return () => {
      cancelled = true;
      isProgrammaticScrollRef.current = false;
      if (rafId) window.cancelAnimationFrame(rafId);
      cleanupListeners();
    };
  }, [targetSecId, scrollNonce, scrollContainerRef, sectionRef]);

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
        if (isProgrammaticScrollRef.current) return;
        for (const entry of entries) {
          if (entry.isIntersecting) {
            onActiveSectionChangeRef.current(entry.target.id);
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
  }, [activeId, tocItems, scrollContainerRef, sectionRef]);

  return null;
}
