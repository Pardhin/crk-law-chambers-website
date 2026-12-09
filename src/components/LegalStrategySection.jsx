import { STRATEGY_STEPS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GoldIcon } from './IconMapper';

export function LegalStrategySection({ backgroundImage }) {
  const [sectionRef, isVisible] = useScrollReveal();

  const rings = [36, 52, 68, 84, 100, 116];

  return (
    <section
      id="strategy"
      ref={sectionRef}
      className="relative scroll-mt-16 bg-[#080808] py-14 sm:py-16 lg:py-20 border-b border-white/[0.05] overflow-hidden"
    >
      {/* Blurred atmospheric legal backdrop */}
      <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt=""
            aria-hidden="true"
            className="w-full h-full object-cover object-center blur-md scale-110 brightness-[0.34]"
          />
        )}
        <div className="absolute inset-0 bg-[#080808]/68" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
      </div>

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Compact heading block */}
        <div className={`max-w-3xl mx-auto reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#808080] mb-3 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
            <span>METHODOLOGY</span>
          </p>

          <h2 className="font-display font-bold uppercase text-[1.6rem] sm:text-[2.25rem] lg:text-[2.65rem] leading-[1.02] sm:leading-[0.98] tracking-[-0.025em]">
            <span className="text-[#DCA04F]">PROVEN</span>{' '}
            <span className="text-[#F5F5F5]">LEGAL STRATEGY</span>
          </h2>

          <h3 className="mt-1 sm:pl-24 md:pl-36 font-display font-bold uppercase text-[1.28rem] sm:text-[1.95rem] lg:text-[2.3rem] leading-[1.04] sm:leading-[0.98] tracking-[-0.025em] text-[#767676] sm:text-[#555555]">
            BACKED BY REAL CASE EXPERIENCE
          </h3>
        </div>

        {/* Distinctive circular geometric line illustration scaled to fit single view */}
        <div
          className={`reveal reveal-delay-1 my-4 sm:my-9 flex justify-center ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <svg
            viewBox="0 0 920 260"
            className="w-full max-w-[780px] h-auto max-h-[120px] sm:max-h-none animate-ring-breath"
            fill="none"
            aria-hidden="true"
          >
            {/* Subtle horizontal axis */}
            <line
              x1="60"
              y1="130"
              x2="860"
              y2="130"
              stroke="rgba(255,255,255,0.05)"
              strokeWidth="1"
            />

            {/* Left concentric cluster */}
            {rings.map((r, i) => (
              <circle
                key={`left-${r}`}
                cx="350"
                cy="130"
                r={r}
                stroke={i === 3 ? 'rgba(220,160,79,0.28)' : 'rgba(255,255,255,0.1)'}
                strokeWidth={i === 3 ? '1.1' : '0.85'}
              />
            ))}

            {/* Right concentric cluster overlapping cleanly */}
            {rings.map((r, i) => (
              <circle
                key={`right-${r}`}
                cx="570"
                cy="130"
                r={r}
                stroke={i === 3 ? 'rgba(220,160,79,0.28)' : 'rgba(255,255,255,0.1)'}
                strokeWidth={i === 3 ? '1.1' : '0.85'}
              />
            ))}

            {/* Central intersecting ring & gold focal points */}
            <circle
              cx="460"
              cy="130"
              r="84"
              stroke="rgba(255,255,255,0.12)"
              strokeWidth="0.9"
              strokeDasharray="4 6"
            />
            <circle cx="350" cy="130" r="3" fill="#DCA04F" />
            <circle cx="460" cy="130" r="3.5" fill="#DCA04F" />
            <circle cx="570" cy="130" r="3" fill="#DCA04F" />
          </svg>
        </div>

        {/* Four horizontal information cards below */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-white/[0.09] bg-[#0B0B0B]/85 backdrop-blur-sm rounded-2xl overflow-hidden">
          {STRATEGY_STEPS.map((step, idx) => (
            <div
              key={step.title}
              className={`group p-5 sm:p-6 border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0 border-white/[0.08] hover:bg-[#111111] transition-colors duration-300 reveal ${
                isVisible ? 'reveal-visible' : ''
              }`}
              style={{ transitionDelay: `${idx * 90}ms` }}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#DCA04F]">
                  <span className="text-white/25">(</span>
                  <GoldIcon name={step.icon} className="w-3.5 h-3.5 text-[#DCA04F]" />
                  <span className="text-white/25">)</span>
                </div>
                <span className="text-[10px] font-mono text-[#555555]">0{idx + 1}</span>
              </div>

              <h4 className="font-display font-semibold uppercase text-xs sm:text-[13px] tracking-[0.1em] text-[#F5F5F5] group-hover:text-[#DCA04F] transition-colors">
                {step.title}
              </h4>

              <p className="mt-2 text-[11px] sm:text-xs leading-relaxed text-[#858585]">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
