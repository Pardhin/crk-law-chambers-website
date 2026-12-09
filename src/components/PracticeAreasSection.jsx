import { useEffect, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { PRACTICE_STATS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

function AnimatedStatValue({ target, start = 0, duration = 1800, suspense = false, suffix, active }) {
  const numericTarget = Number(target);
  const [displayValue, setDisplayValue] = useState(start);
  const [done, setDone] = useState(false);

  useEffect(() => {
    if (!active) return;

    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    if (prefersReduced) {
      setDisplayValue(numericTarget);
      setDone(true);
      return;
    }

    let rafId;
    let startTime = null;

    const tick = (timestamp) => {
      if (!startTime) startTime = timestamp;
      const elapsed = timestamp - startTime;
      const progress = Math.min(elapsed / duration, 1);

      // Steady suspenseful deceleration over 8.5s for 91% -> 98%
      const eased = suspense
        ? 1 - Math.pow(1 - progress, 1.8)
        : 1 - Math.pow(1 - progress, 3);

      const current = Math.round(start + (numericTarget - start) * eased);
      setDisplayValue(current);

      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      } else {
        setDisplayValue(numericTarget);
        setDone(true);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [active, numericTarget, start, duration, suspense]);

  const motionClass = suspense
    ? active && !done
      ? 'animate-suspense-shake'
      : done
        ? 'animate-suspense-lock drop-shadow-[0_0_18px_rgba(220,160,79,0.28)]'
        : ''
    : '';

  return (
    <div
      className={`font-display font-bold tabular-nums tracking-[-0.03em] leading-none text-[2.35rem] sm:text-6xl lg:text-[4.25rem] text-[#F5F5F5] ${motionClass}`}
    >
      <span>{displayValue}</span>
      <span className="text-[#DCA04F]">{suffix}</span>
    </div>
  );
}

export function PracticeAreasSection({ backgroundImage, onOpenConsultation }) {
  const [sectionRef, isVisible] = useScrollReveal({ threshold: 0.25 });

  return (
    <section
      id="practice-areas"
      ref={sectionRef}
      className="relative scroll-mt-16 bg-[#080808] py-14 sm:py-28 border-b border-white/[0.05] overflow-hidden"
    >
      {/* Blurred atmospheric legal backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center blur-md scale-110 brightness-[0.36]"
          />
        )}
        <div className="absolute inset-0 bg-[#080808]/68" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left column heading */}
          <div className={`lg:col-span-5 reveal ${isVisible ? 'reveal-visible' : ''}`}>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#808080] mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
              <span>PRACTICE AREAS</span>
            </p>

            <h2 className="font-display font-bold uppercase text-[1.85rem] sm:text-[2.5rem] lg:text-[2.45rem] xl:text-[2.85rem] leading-[0.98] sm:leading-[0.95] tracking-[-0.03em]">
              <span className="block text-[#F5F5F5]">FOCUSED</span>
              <span className="block text-[#737373] sm:text-[#555555]">LEGAL</span>
              <span className="block text-[#737373] sm:text-[#555555]">REPRESENTATION</span>
            </h2>

            <p className="mt-4 sm:mt-6 text-[13px] sm:text-sm text-[#989898] sm:text-[#858585] leading-relaxed max-w-xs">
              Dedicated representation across core litigation, property, family, consumer, and
              criminal mandates.
            </p>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="mt-6 sm:mt-8 group inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#DCA04F] hover:text-[#F5F5F5] transition-colors cursor-pointer"
            >
              <span>Discuss Your Matter</span>
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Right column: 2x2 minimalist crosshair stats grid with dynamic count-up */}
          <div
            className={`lg:col-span-7 reveal reveal-delay-1 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="grid grid-cols-2 border border-white/[0.09] bg-[#0B0B0B]/85 backdrop-blur-sm rounded-2xl overflow-hidden">
              {PRACTICE_STATS.map((stat, idx) => {
                const isTopRow = idx < 2;
                const isLeftCol = idx % 2 === 0;

                return (
                  <div
                    key={stat.label}
                    className={`group flex flex-col items-center justify-center text-center py-8 sm:py-20 px-4 sm:px-10 transition-colors duration-300 hover:bg-[#101010] ${
                      isTopRow ? 'border-b border-white/[0.08]' : ''
                    } ${isLeftCol ? 'border-r border-white/[0.08]' : ''}`}
                  >
                    <AnimatedStatValue
                      target={stat.value}
                      start={stat.startValue}
                      duration={stat.duration}
                      suspense={stat.suspense}
                      suffix={stat.suffix}
                      active={isVisible}
                    />
                    <p className="mt-2.5 sm:mt-4 text-[10px] sm:text-sm uppercase tracking-[0.12em] sm:tracking-[0.16em] text-[#9B9B9B] sm:text-[#8E8E8E] group-hover:text-[#D0D0D0] transition-colors">
                      {stat.label}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
