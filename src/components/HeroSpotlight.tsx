import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Mail, Users } from 'lucide-react';
import { BrandCrest } from './BrandMark';
import { useVisitorCounter } from '../hooks/useVisitorCounter';

interface CountdownParts {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  completed: boolean;
}

const EXAM_TARGETS = [
  {
    id: 'primary',
    label: 'Primary Examination',
    dateText: '4 April 2027 · 9:00 AM',
    targetMs: new Date('2027-04-04T09:00:00+08:00').getTime(),
  },
  {
    id: 'final',
    label: 'Final Examination',
    dateText: '12 April 2027 · 9:00 AM',
    targetMs: new Date('2027-04-12T09:00:00+08:00').getTime(),
  },
] as const;

function getCountdownParts(targetMs: number, nowMs: number): CountdownParts {
  const diff = Math.max(0, targetMs - nowMs);
  if (diff === 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, completed: true };
  }
  const totalSeconds = Math.floor(diff / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  return { days, hours, minutes, seconds, completed: false };
}

function padTwo(value: number): string {
  return String(value).padStart(2, '0');
}

const ExamCountdowns = React.memo(function ExamCountdowns({ paused }: { paused: boolean }) {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());

  useEffect(() => {
    if (paused) return;
    setNowMs(Date.now());

    let intervalId: number | undefined;
    const startTimer = () => {
      if (intervalId !== undefined) return;
      intervalId = window.setInterval(() => {
        setNowMs(Date.now());
      }, 1000);
    };
    const stopTimer = () => {
      if (intervalId !== undefined) {
        window.clearInterval(intervalId);
        intervalId = undefined;
      }
    };

    const handleVisibility = () => {
      if (document.hidden) {
        stopTimer();
      } else {
        setNowMs(Date.now());
        startTimer();
      }
    };

    if (!document.hidden) {
      startTimer();
    }
    document.addEventListener('visibilitychange', handleVisibility);

    return () => {
      stopTimer();
      document.removeEventListener('visibilitychange', handleVisibility);
    };
  }, [paused]);

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 w-full max-w-2xl mx-auto mb-8">
      {EXAM_TARGETS.map((exam) => {
        const parts = getCountdownParts(exam.targetMs, nowMs);
        const units = [
          { label: 'Days', value: String(parts.days) },
          { label: 'Hours', value: padTwo(parts.hours) },
          { label: 'Mins', value: padTwo(parts.minutes) },
          { label: 'Secs', value: padTwo(parts.seconds) },
        ];
        return (
          <div
            key={exam.id}
            className="rounded-xl border border-[#D59F0F]/45 dark:border-[#D59F0F]/35 bg-[#FFFFFF]/90 dark:bg-[#0D0804]/80 px-5 py-4 text-center shadow-[0_8px_28px_rgba(35,31,32,0.12)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
          >
            <div className="space-y-0.5 mb-3">
              <p className="font-serif text-base sm:text-lg font-semibold text-[#231F20] dark:text-[#FFFFFF]">
                {exam.label}
              </p>
              <p className="text-xs font-medium text-[#9E6F00] dark:text-[#E5B83B] tracking-wide">
                {exam.dateText}
              </p>
            </div>

            {parts.completed ? (
              <p className="font-mono tabular-nums text-sm font-semibold text-[#9E6F00] dark:text-[#E5B83B] py-2">
                Examination Underway
              </p>
            ) : (
              <div className="grid grid-cols-4 gap-2 pt-2 border-t border-[#D59F0F]/25 dark:border-[#D59F0F]/20">
                {units.map((unit) => (
                  <div key={unit.label} className="flex flex-col items-center">
                    <span className="font-mono tabular-nums text-xl sm:text-2xl font-semibold text-[#231F20] dark:text-[#FFFFFF] leading-tight">
                      {unit.value}
                    </span>
                    <span className="text-[11px] text-[#5C5852] dark:text-[#A39E93] mt-0.5">
                      {unit.label}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
});

interface HeroSpotlightProps {
  theme: 'dark' | 'light';
  isModalOpen?: boolean;
}

export function HeroSpotlight({ theme, isModalOpen = false }: HeroSpotlightProps) {
  const containerRef = useRef<HTMLElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  const rimRef = useRef<HTMLDivElement | null>(null);
  const lightSharpRef = useRef<HTMLDivElement | null>(null);
  const lightRimRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [lightImgError, setLightImgError] = useState(false);
  const [hasFinePointer, setHasFinePointer] = useState(false);
  const { visitorCount, loading: visitorLoading } = useVisitorCounter();

  const targetPos = useRef({ x: 0.54, y: 0.44 });
  const currentPos = useRef({ x: 0.54, y: 0.44 });
  const rectRef = useRef<{ left: number; top: number; width: number; height: number }>({
    left: 0,
    top: 0,
    width: 0,
    height: 0,
  });
  const rafRef = useRef<number>(0);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)');
    const sync = () => setHasFinePointer(mq.matches);
    sync();
    mq.addEventListener('change', sync);
    return () => mq.removeEventListener('change', sync);
  }, []);

  const updateSpotlightDOM = (nx: number, ny: number) => {
    const { width, height } = rectRef.current;
    if (width === 0 || height === 0) return;
    const px = `${(nx * width).toFixed(1)}px`;
    const py = `${(ny * height).toFixed(1)}px`;

    if (maskRef.current) {
      maskRef.current.style.setProperty('--spot-x', px);
      maskRef.current.style.setProperty('--spot-y', py);
    }
    if (rimRef.current) {
      rimRef.current.style.setProperty('--spot-x', px);
      rimRef.current.style.setProperty('--spot-y', py);
    }
    if (lightSharpRef.current) {
      lightSharpRef.current.style.setProperty('--spot-x', px);
      lightSharpRef.current.style.setProperty('--spot-y', py);
    }
    if (lightRimRef.current) {
      lightRimRef.current.style.setProperty('--spot-x', px);
      lightRimRef.current.style.setProperty('--spot-y', py);
    }
  };

  useEffect(() => {
    if (!hasFinePointer) return;
    const container = containerRef.current;
    if (!container) return;

    const measure = () => {
      const r = container.getBoundingClientRect();
      rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
      updateSpotlightDOM(currentPos.current.x, currentPos.current.y);
    };

    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(container);
    window.addEventListener('resize', measure, { passive: true });

    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
      if (rafRef.current) {
        window.cancelAnimationFrame(rafRef.current);
        rafRef.current = 0;
      }
    };
  }, [hasFinePointer, theme]);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (!hasFinePointer || isModalOpen || e.pointerType !== 'mouse') return;
    const container = containerRef.current;
    if (!container) return;
    const r = container.getBoundingClientRect();
    rectRef.current = { left: r.left, top: r.top, width: r.width, height: r.height };
    if (r.width === 0 || r.height === 0) return;

    targetPos.current.x = Math.min(1, Math.max(0, (e.clientX - r.left) / r.width));
    targetPos.current.y = Math.min(1, Math.max(0, (e.clientY - r.top) / r.height));

    if (!rafRef.current) {
      const prefersReducedMotion =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      const step = () => {
        const dx = targetPos.current.x - currentPos.current.x;
        const dy = targetPos.current.y - currentPos.current.y;
        const ease = prefersReducedMotion ? 1 : 0.14;

        currentPos.current.x += dx * ease;
        currentPos.current.y += dy * ease;
        updateSpotlightDOM(currentPos.current.x, currentPos.current.y);

        if (Math.abs(dx) > 0.0008 || Math.abs(dy) > 0.0008) {
          rafRef.current = window.requestAnimationFrame(step);
        } else {
          currentPos.current.x = targetPos.current.x;
          currentPos.current.y = targetPos.current.y;
          updateSpotlightDOM(currentPos.current.x, currentPos.current.y);
          rafRef.current = 0;
        }
      };

      rafRef.current = window.requestAnimationFrame(step);
    }
  };

  const baseUrl = import.meta.env.BASE_URL;
  const lightBlurSrc = `${baseUrl}assets/hero/hero-light-blur.webp`;
  const lightSharpSrc = `${baseUrl}assets/hero/hero-light.webp`;
  const darkBgSrc = `${baseUrl}assets/hero/hero-dark.webp`;

  return (
    <section
      id="hero"
      ref={containerRef}
      onPointerMove={hasFinePointer ? handlePointerMove : undefined}
      className="relative min-h-[calc(100dvh-4rem)] w-full overflow-hidden bg-[#F8F7F4] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] flex items-center justify-center transition-colors duration-200"
    >
      {theme === 'light' ? (
        <>
          {/* LIGHT MODE BACKGROUND: Pre-blurred lightweight ward image (zero runtime blur filter) */}
          {!lightImgError ? (
            <>
              <img
                src={lightBlurSrc}
                alt="Intensive Care Unit clinical bay"
                decoding="async"
                fetchPriority="high"
                referrerPolicy="no-referrer"
                onError={() => setLightImgError(true)}
                className="absolute inset-0 w-full h-full object-cover object-center scale-105 select-none pointer-events-none"
              />

              {/* Soft Airy Light Scrim */}
              <div
                className="absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/60 via-[#F8F7F4]/40 to-[#FFFFFF]/70 pointer-events-none"
                aria-hidden="true"
              />

              {/* Interactive Sharp Reveal & Halo ONLY on desktop fine-pointer devices */}
              {hasFinePointer && (
                <>
                  <div
                    ref={lightSharpRef}
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none overflow-hidden"
                    style={{
                      ['--spot-x' as string]: '54%',
                      ['--spot-y' as string]: '44%',
                      WebkitMaskImage:
                        'radial-gradient(310px circle at var(--spot-x) var(--spot-y), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.92) 48%, rgba(0, 0, 0, 0) 80%)',
                      maskImage:
                        'radial-gradient(310px circle at var(--spot-x) var(--spot-y), rgba(0, 0, 0, 1) 0%, rgba(0, 0, 0, 0.92) 48%, rgba(0, 0, 0, 0) 80%)',
                    }}
                  >
                    <img
                      src={lightSharpSrc}
                      alt=""
                      decoding="async"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover object-center scale-105 select-none pointer-events-none"
                    />
                  </div>

                  <div
                    ref={lightRimRef}
                    aria-hidden="true"
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      ['--spot-x' as string]: '54%',
                      ['--spot-y' as string]: '44%',
                      background:
                        'radial-gradient(335px circle at var(--spot-x) var(--spot-y), transparent 44%, rgba(213, 159, 15, 0.14) 68%, transparent 84%)',
                    }}
                  />
                </>
              )}
            </>
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#FFFFFF] via-[#F8F7F4] to-[#EFECE4]"
              aria-hidden="true"
            />
          )}
        </>
      ) : (
        <>
          {/* DARK MODE BACKGROUND: Compressed 91KB WebP Operating Theatre */}
          {!imgError ? (
            <img
              src={darkBgSrc}
              alt="Anaesthesiologist monitoring the surgical field beneath operating theatre lights"
              decoding="async"
              fetchPriority="high"
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
            />
          ) : (
            <div
              className="absolute inset-0 bg-gradient-to-br from-[#231F20] via-[#0D0804] to-[#1A140D]"
              aria-hidden="true"
            />
          )}

          {/* Contrast scrim for AA legibility */}
          <div
            className="absolute inset-0 bg-gradient-to-b from-[#0D0804]/70 via-[#0D0804]/45 to-[#0D0804]/90 pointer-events-none"
            aria-hidden="true"
          />

          {/* Interactive Obsidian Flashlight Mask & Halo ONLY on desktop fine-pointer devices */}
          {hasFinePointer && (
            <>
              <div
                ref={maskRef}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none transition-opacity duration-300"
                style={{
                  ['--spot-x' as string]: '54%',
                  ['--spot-y' as string]: '44%',
                  background:
                    'radial-gradient(410px circle at var(--spot-x) var(--spot-y), rgba(13, 8, 4, 0.08) 0%, rgba(13, 8, 4, 0.58) 46%, rgba(13, 8, 4, 0.94) 76%)',
                }}
              />

              <div
                ref={rimRef}
                aria-hidden="true"
                className="absolute inset-0 pointer-events-none"
                style={{
                  ['--spot-x' as string]: '54%',
                  ['--spot-y' as string]: '44%',
                  background:
                    'radial-gradient(440px circle at var(--spot-x) var(--spot-y), rgba(213, 159, 15, 0.14) 0%, rgba(213, 159, 15, 0.05) 45%, transparent 72%)',
                }}
              />
            </>
          )}
        </>
      )}

      {/* Foreground Content Layer */}
      <div className="relative z-10 max-w-4xl mx-auto px-6 py-14 sm:py-16 text-center pointer-events-none">
        <div className="flex flex-col items-center">
          <BrandCrest size="lg" className="mb-6" />

          <p className="text-xs sm:text-sm font-semibold tracking-[0.2em] uppercase text-[#9E6F00] dark:text-[#E5B83B] drop-shadow-[0_1px_10px_rgba(255,255,255,0.95)] dark:drop-shadow-none mb-4">
            Master of Medicine · Anaesthesiology
          </p>

          <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight text-[#1A1614] dark:text-[#FFFFFF] drop-shadow-[0_2px_16px_rgba(255,255,255,0.95)] dark:drop-shadow-none leading-[1.12] max-w-3xl mb-5">
            Dr. Anam’s Anaesthesiology Notes
          </h1>

          <p className="text-base sm:text-lg text-[#231F20] dark:text-[#E6E2DA] drop-shadow-[0_1px_12px_rgba(255,255,255,0.95)] dark:drop-shadow-none max-w-2xl leading-relaxed mb-8 font-medium dark:font-normal">
            Notes, diagrams, tips, mnemonics, pitfalls and past years questions
          </p>

          {/* Centered Exam Countdowns */}
          <ExamCountdowns paused={isModalOpen} />

          <div className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
            <div className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D59F0F] text-[#0D0804] text-sm font-semibold tracking-wide shadow-[0_8px_30px_rgba(213,159,15,0.28)] whitespace-nowrap shrink-0 select-none">
              <BookOpen className="w-4 h-4" />
              <span>Explore Curriculum</span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#D59F0F] bg-[#FFFFFF]/92 dark:bg-[#0D0804]/80 lg:bg-[#FFFFFF]/85 lg:dark:bg-[#0D0804]/55 text-[#231F20] dark:text-[#FFFFFF] lg:backdrop-blur-sm text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 select-none">
              <Mail className="w-4 h-4 text-[#9E6F00] dark:text-[#D59F0F]" />
              <span>Contact Me</span>
            </div>
          </div>

          <div
            aria-label="Total site visitors"
            className="mt-6 inline-flex items-center gap-2.5 rounded-lg border border-[#D59F0F]/40 dark:border-[#D59F0F]/35 bg-[#FFFFFF]/90 dark:bg-[#0D0804]/80 px-4 py-2 text-xs sm:text-sm shadow-[0_6px_20px_rgba(35,31,32,0.1)] dark:shadow-[0_6px_20px_rgba(0,0,0,0.3)] pointer-events-auto"
          >
            <Users className="w-4 h-4 text-[#9E6F00] dark:text-[#D59F0F] shrink-0" />
            <span className="text-[#5C5852] dark:text-[#A39E93] font-medium">
              Visitors
            </span>
            <span className="h-3.5 w-px bg-[#D59F0F]/35" aria-hidden="true" />
            <span className="font-mono tabular-nums font-semibold text-[#231F20] dark:text-[#FFFFFF]">
              {visitorLoading
                ? '—'
                : visitorCount !== null
                  ? visitorCount.toLocaleString()
                  : '—'}
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
