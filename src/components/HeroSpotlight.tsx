import React, { useEffect, useRef, useState } from 'react';
import { BookOpen, Mail } from 'lucide-react';
import { BrandCrest } from './BrandMark';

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

export function HeroSpotlight() {
  const [nowMs, setNowMs] = useState<number>(() => Date.now());
  const containerRef = useRef<HTMLElement | null>(null);
  const maskRef = useRef<HTMLDivElement | null>(null);
  const rimRef = useRef<HTMLDivElement | null>(null);
  const lightSharpRef = useRef<HTMLDivElement | null>(null);
  const lightRimRef = useRef<HTMLDivElement | null>(null);
  const [imgError, setImgError] = useState(false);
  const [lightImgError, setLightImgError] = useState(false);

  // Smooth spring/lerp cursor coordinates
  const targetPos = useRef({ x: 0.54, y: 0.44 });
  const currentPos = useRef({ x: 0.54, y: 0.44 });
  const hasPointerInteracted = useRef(false);
  const lastInteractionTime = useRef(0);

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setNowMs(Date.now());
    }, 1000);
    return () => window.clearInterval(intervalId);
  }, []);

  useEffect(() => {
    const prefersReducedMotion =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let rafId = 0;

    const updateSpotlightDOM = (nx: number, ny: number) => {
      const container = containerRef.current;
      if (!container) return;
      const rect = container.getBoundingClientRect();
      const px = nx * rect.width;
      const py = ny * rect.height;

      if (maskRef.current) {
        maskRef.current.style.setProperty('--spot-x', `${px.toFixed(1)}px`);
        maskRef.current.style.setProperty('--spot-y', `${py.toFixed(1)}px`);
      }
      if (rimRef.current) {
        rimRef.current.style.setProperty('--spot-x', `${px.toFixed(1)}px`);
        rimRef.current.style.setProperty('--spot-y', `${py.toFixed(1)}px`);
      }
      if (lightSharpRef.current) {
        lightSharpRef.current.style.setProperty('--spot-x', `${px.toFixed(1)}px`);
        lightSharpRef.current.style.setProperty('--spot-y', `${py.toFixed(1)}px`);
      }
      if (lightRimRef.current) {
        lightRimRef.current.style.setProperty('--spot-x', `${px.toFixed(1)}px`);
        lightRimRef.current.style.setProperty('--spot-y', `${py.toFixed(1)}px`);
      }
    };

    const tick = (time: number) => {
      // Gentle ambient drift when idle or on mobile touch devices without active hover
      const idleDuration = time - lastInteractionTime.current;
      if (!prefersReducedMotion && (!hasPointerInteracted.current || idleDuration > 4500)) {
        const t = time * 0.00045;
        targetPos.current.x = 0.52 + Math.sin(t) * 0.14;
        targetPos.current.y = 0.44 + Math.cos(t * 0.78) * 0.1;
      }

      const ease = prefersReducedMotion ? 1 : 0.095;
      currentPos.current.x += (targetPos.current.x - currentPos.current.x) * ease;
      currentPos.current.y += (targetPos.current.y - currentPos.current.y) * ease;

      updateSpotlightDOM(currentPos.current.x, currentPos.current.y);
      rafId = window.requestAnimationFrame(tick);
    };

    rafId = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    hasPointerInteracted.current = true;
    lastInteractionTime.current = performance.now();
    targetPos.current.x = Math.min(1, Math.max(0, (e.clientX - rect.left) / rect.width));
    targetPos.current.y = Math.min(1, Math.max(0, (e.clientY - rect.top) / rect.height));
  };

  const lightBgSrc = `${import.meta.env.BASE_URL}assets/aistudio/49B5D974-599F-4CB6-B664-31B88AD03F82_1_102_o_b1131cb0.jpeg`;

  return (
    <section
      id="hero"
      ref={containerRef}
      onPointerMove={handlePointerMove}
      className="relative min-h-[calc(100vh-4rem)] w-full overflow-hidden bg-[#F8F7F4] dark:bg-[#0D0804] text-[#231F20] dark:text-[#FFFFFF] flex items-center justify-center transition-colors duration-200"
    >
      {/* ================= LIGHT MODE BACKGROUND: Blurry ICU Ward + Sharp Mouse Reveal ================= */}
      {!lightImgError ? (
        <>
          {/* Base Blurred Layer */}
          <img
            src={lightBgSrc}
            alt="Intensive Care Unit clinical bay"
            referrerPolicy="no-referrer"
            onError={() => setLightImgError(true)}
            className="dark:hidden absolute inset-0 w-full h-full object-cover object-center scale-105 blur-[14px] select-none pointer-events-none"
          />

          {/* Soft Airy Light Scrim over Blurred Regions */}
          <div
            className="dark:hidden absolute inset-0 bg-gradient-to-b from-[#FFFFFF]/55 via-[#F8F7F4]/38 to-[#FFFFFF]/65 pointer-events-none"
            aria-hidden="true"
          />

          {/* Clear, Razor-Sharp Reveal Following Mouse Cursor */}
          <div
            ref={lightSharpRef}
            aria-hidden="true"
            className="dark:hidden absolute inset-0 pointer-events-none overflow-hidden"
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
              src={lightBgSrc}
              alt=""
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center scale-105 select-none pointer-events-none"
            />
          </div>

          {/* Subtle Warm Champagne Halo Around the Sharp Focus Lens */}
          <div
            ref={lightRimRef}
            aria-hidden="true"
            className="dark:hidden absolute inset-0 pointer-events-none"
            style={{
              ['--spot-x' as string]: '54%',
              ['--spot-y' as string]: '44%',
              background:
                'radial-gradient(335px circle at var(--spot-x) var(--spot-y), transparent 44%, rgba(213, 159, 15, 0.14) 68%, transparent 84%)',
            }}
          />
        </>
      ) : (
        <div
          className="dark:hidden absolute inset-0 bg-gradient-to-br from-[#FFFFFF] via-[#F8F7F4] to-[#EFECE4]"
          aria-hidden="true"
        />
      )}

      {/* ================= DARK MODE BACKGROUND: Operating Theatre + Obsidian Flashlight ================= */}
      {!imgError ? (
        <img
          src={`${import.meta.env.BASE_URL}assets/aistudio/hero_section_background_57932470.jpg`}
          alt="Anaesthesiologist monitoring the surgical field beneath operating theatre lights"
          referrerPolicy="no-referrer"
          onError={() => setImgError(true)}
          className="hidden dark:block absolute inset-0 w-full h-full object-cover object-center select-none pointer-events-none"
        />
      ) : (
        <div
          className="hidden dark:block absolute inset-0 bg-gradient-to-br from-[#231F20] via-[#0D0804] to-[#1A140D]"
          aria-hidden="true"
        />
      )}

      {/* Subtle warm contrast scrim so foreground typography always meets AA contrast (Dark Mode) */}
      <div
        className="hidden dark:block absolute inset-0 bg-gradient-to-b from-[#0D0804]/60 via-[#0D0804]/30 to-[#0D0804]/85 pointer-events-none"
        aria-hidden="true"
      />

      {/* Interactive Obsidian Flashlight Mask Layer (Dark Mode) */}
      <div
        ref={maskRef}
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 pointer-events-none transition-opacity duration-300"
        style={{
          ['--spot-x' as string]: '54%',
          ['--spot-y' as string]: '44%',
          background:
            'radial-gradient(410px circle at var(--spot-x) var(--spot-y), rgba(13, 8, 4, 0.08) 0%, rgba(13, 8, 4, 0.58) 46%, rgba(13, 8, 4, 0.94) 76%)',
        }}
      />

      {/* Subtle Champagne Gold Rim Halo Following the Beam (Dark Mode) */}
      <div
        ref={rimRef}
        aria-hidden="true"
        className="hidden dark:block absolute inset-0 pointer-events-none"
        style={{
          ['--spot-x' as string]: '54%',
          ['--spot-y' as string]: '44%',
          background:
            'radial-gradient(440px circle at var(--spot-x) var(--spot-y), rgba(213, 159, 15, 0.14) 0%, rgba(213, 159, 15, 0.05) 45%, transparent 72%)',
        }}
      />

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
                  className="rounded-xl border border-[#D59F0F]/45 dark:border-[#D59F0F]/35 bg-[#FFFFFF]/82 dark:bg-[#0D0804]/70 backdrop-blur-md px-5 py-4 text-center shadow-[0_8px_28px_rgba(35,31,32,0.12)] dark:shadow-[0_8px_28px_rgba(0,0,0,0.35)]"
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

          <div className="flex flex-wrap items-center justify-center gap-4 pointer-events-auto">
            <div className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg bg-[#D59F0F] text-[#0D0804] text-sm font-semibold tracking-wide shadow-[0_8px_30px_rgba(213,159,15,0.28)] whitespace-nowrap shrink-0 select-none">
              <BookOpen className="w-4 h-4" />
              <span>Explore Curriculum</span>
            </div>

            <div className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-lg border border-[#D59F0F] bg-[#FFFFFF]/85 dark:bg-[#0D0804]/55 text-[#231F20] dark:text-[#FFFFFF] backdrop-blur-sm text-sm font-semibold tracking-wide whitespace-nowrap shrink-0 select-none">
              <Mail className="w-4 h-4 text-[#9E6F00] dark:text-[#D59F0F]" />
              <span>Contact Me</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
