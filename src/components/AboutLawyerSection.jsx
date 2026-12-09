import { useEffect, useState } from 'react';
import { ABOUT_PILLARS, FIRM_INFO } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GoldIcon } from './IconMapper';

const GROUP_LABELS = ['Property & Civil', 'Family & Criminal', 'Chambers Profile'];

function PillarCard({ pillar }) {
  return (
    <div
      key={pillar.number}
      className="animate-pillar-fade opacity-0 bg-[#0B0B0B] border border-white/[0.08] hover:border-[#DCA04F]/45 rounded-2xl p-4 sm:p-5 xl:p-6 flex flex-col justify-between transition-colors duration-300"
    >
      <div>
        <div className="flex items-center justify-between gap-3 mb-3 sm:mb-3.5">
          <span className="w-8 h-8 rounded-full border border-[#DCA04F]/40 bg-[#121212] flex items-center justify-center shrink-0">
            <GoldIcon name={pillar.icon} className="w-3.5 h-3.5 text-[#DCA04F]" />
          </span>
          <span className="text-[10px] font-mono tracking-[0.18em] text-[#DCA04F]/80">
            {pillar.number} / 12
          </span>
        </div>

        <h4 className="font-display font-semibold uppercase text-xs sm:text-[13px] tracking-[0.1em] text-[#F5F5F5]">
          {pillar.title}
        </h4>

        <p className="mt-1.5 sm:mt-2 text-xs leading-relaxed text-[#959595] sm:text-[#8C8C8C]">
          {pillar.description}
        </p>
      </div>

      <div className="mt-3 sm:mt-4 pt-2.5 sm:pt-3 border-t border-white/[0.05] flex items-center justify-between">
        <span className="text-[9px] uppercase tracking-[0.18em] text-[#666666]">
          {pillar.group}
        </span>
        <span className="w-5 h-[1px] bg-[#DCA04F]/50" />
      </div>
    </div>
  );
}

export function AboutLawyerSection({ portraitImage }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [rotation, setRotation] = useState({ turn: 0, slotSets: [0, 0, 0, 0] });
  const [isPaused, setIsPaused] = useState(false);

  const totalSets = GROUP_LABELS.length;

  useEffect(() => {
    if (!isVisible || isPaused) return;

    const timer = setInterval(() => {
      setRotation((prev) => {
        const slotIndex = prev.turn % 4;
        return {
          turn: prev.turn + 1,
          slotSets: prev.slotSets.map((val, idx) =>
            idx === slotIndex ? (val + 1) % totalSets : val
          ),
        };
      });
    }, 2000);

    return () => clearInterval(timer);
  }, [isVisible, isPaused, totalSets]);

  const handleSelectGroup = (groupIdx) => {
    setRotation({
      turn: 0,
      slotSets: [groupIdx, groupIdx, groupIdx, groupIdx],
    });
  };

  const { turn, slotSets } = rotation;
  const activeGroupIndex = slotSets[(turn + 3) % 4];

  const cards = [0, 1, 2, 3].map((slotIdx) => ABOUT_PILLARS[slotSets[slotIdx] * 4 + slotIdx]);
  const leftPillars = cards.slice(0, 2);
  const rightPillars = cards.slice(2, 4);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="scroll-mt-16 bg-[#101010] py-14 sm:py-16 lg:py-20 border-b border-white/[0.05] overflow-hidden"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading + Dynamic Group Switcher */}
        <div
          className={`flex flex-col lg:flex-row lg:items-end justify-between gap-5 reveal ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div className="max-w-3xl">
            <p className="text-[10px] uppercase tracking-[0.2em] sm:tracking-[0.22em] text-[#808080] mb-3 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F] shrink-0" />
              <span>ADVOCATE PROFILE · {FIRM_INFO.location.toUpperCase()}</span>
            </p>

            <h2 className="font-display font-bold uppercase text-[1.45rem] sm:text-[2.25rem] lg:text-[2.65rem] leading-[1.02] sm:leading-[0.98] tracking-[-0.025em]">
              <span className="text-[#DCA04F]">A LEGAL</span>{' '}
              <span className="text-[#F5F5F5]">PRACTICE BUILT ON</span>
            </h2>

            <h3 className="mt-1 sm:pl-20 md:pl-28 font-display font-bold uppercase text-[1.2rem] sm:text-[1.95rem] lg:text-[2.3rem] leading-[1.04] sm:leading-[0.98] tracking-[-0.025em] text-[#767676] sm:text-[#555555]">
              TRUST, DISCRETION &amp; CONFIDENTIALITY
            </h3>
          </div>

          {/* Clickable dynamic group tabs */}
          <div className="grid grid-cols-3 sm:flex sm:items-center gap-1.5 sm:gap-2 sm:flex-wrap shrink-0">
            {GROUP_LABELS.map((label, idx) => {
              const isSelected = activeGroupIndex === idx;
              return (
                <button
                  key={label}
                  type="button"
                  onClick={() => handleSelectGroup(idx)}
                  className={`whitespace-nowrap text-center px-1.5 sm:px-3.5 py-2 sm:py-1.5 rounded-full text-[8.5px] sm:text-[10px] uppercase tracking-[0.05em] sm:tracking-[0.15em] border transition-all duration-300 cursor-pointer truncate ${
                    isSelected
                      ? 'bg-[#DCA04F] text-[#080808] border-[#DCA04F] font-semibold'
                      : 'bg-[#0B0B0B] text-[#9A9A9A] border-white/[0.1] hover:border-[#DCA04F]/45 hover:text-[#F5F5F5]'
                  }`}
                >
                  {label}
                </button>
              );
            })}
          </div>
        </div>

        {/* 3-column editorial layout: 2 cards left + unstretched portrait center + 2 cards right */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className="mt-6 sm:mt-10 grid grid-cols-1 lg:grid-cols-[1fr_minmax(0,380px)_1fr] xl:grid-cols-[1fr_minmax(0,410px)_1fr] gap-4 sm:gap-5 xl:gap-7 items-stretch"
        >
          {/* Left 2 slots (each replaces independently one-by-one) */}
          <div className="order-2 lg:order-1 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-5">
            {leftPillars.map((pillar) => (
              <PillarCard key={pillar.number} pillar={pillar} />
            ))}
          </div>

          {/* Center unstretched natural-aspect portrait with curved border */}
          <div
            className={`order-1 lg:order-2 image-reveal flex flex-col justify-between bg-[#0A0A0A] border border-white/[0.1] rounded-2xl overflow-hidden ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <div className="w-full bg-[#080808]">
              {portraitImage && (
                <img
                  src={portraitImage}
                  alt="Advocate C. Radha Krishna in chambers — CRK Law Chambers"
                  className="w-full h-auto block"
                />
              )}
            </div>

            <div className="px-4 py-3 sm:px-5 sm:py-3.5 bg-[#0B0B0B] border-t border-white/[0.08] flex items-center justify-between gap-2.5 sm:gap-3">
              <div>
                <p className="text-[9px] uppercase tracking-[0.18em] sm:tracking-[0.22em] text-[#DCA04F]">
                  {FIRM_INFO.roleTitle}
                </p>
                <p className="mt-0.5 font-display font-bold uppercase text-sm sm:text-base tracking-[0.06em] text-[#F5F5F5]">
                  {FIRM_INFO.lawyerName}
                </p>
              </div>
              <span className="text-[8.5px] sm:text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#A0A0A0] border border-white/15 rounded-full px-2.5 py-1 sm:px-3 bg-[#121212] shrink-0">
                {FIRM_INFO.firmName}
              </span>
            </div>
          </div>

          {/* Right 2 slots (each replaces independently one-by-one) */}
          <div className="order-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3.5 sm:gap-5">
            {rightPillars.map((pillar) => (
              <PillarCard key={pillar.number} pillar={pillar} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
