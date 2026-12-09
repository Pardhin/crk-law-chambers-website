import { ArrowRight } from 'lucide-react';
import { FIRM_INFO, INTRO_CIRCLES } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';
import { GoldIcon } from './IconMapper';

export function IntroSection({ onOpenConsultation }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="introduction"
      ref={sectionRef}
      className="bg-[#101010] py-14 sm:py-32 border-b border-white/[0.05]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Asymmetric editorial heading layout matching reference */}
        <div className="max-w-4xl mx-auto">
          <div className={`reveal ${isVisible ? 'reveal-visible' : ''}`}>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#808080] mb-4 sm:mb-5 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
              <span>{FIRM_INFO.firmName}</span>
            </p>

            <h2 className="font-display font-bold uppercase text-[1.8rem] sm:text-[3rem] lg:text-[3.6rem] leading-[0.98] tracking-[-0.025em]">
              <span className="text-[#DCA04F]">TRUSTED</span>{' '}
              <span className="text-[#F5F5F5]">LEGAL</span>
              <br />
              <span className="text-[#F5F5F5]">REPRESENTATION</span>
            </h2>
          </div>

          <div
            className={`reveal reveal-delay-1 mt-2.5 sm:mt-3 sm:pl-28 md:pl-44 ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <h3 className="font-display font-bold uppercase text-[1.45rem] sm:text-[2.6rem] lg:text-[3.1rem] leading-[1.02] sm:leading-[0.98] tracking-[-0.025em] text-[#767676] sm:text-[#555555]">
              BACKED BY EXPERIENCE
              <br />
              &amp; PROFESSIONAL
              <br />
              INTEGRITY
            </h3>

            <div className="mt-5 sm:mt-7 max-w-md space-y-4 sm:space-y-5">
              <p className="text-[13px] sm:text-sm leading-relaxed text-[#A3A3A3] sm:text-[#9A9A9A]">
                {FIRM_INFO.firmName}, led by Advocate{' '}
                <span className="text-[#F5F5F5] font-medium">{FIRM_INFO.lawyerName}</span>,
                provides focused representation across Civil &amp; Property Disputes, Family &amp;
                Matrimonial Matters, Consumer Disputes, and Criminal Cases.
              </p>

              <button
                type="button"
                onClick={onOpenConsultation}
                className="group inline-flex items-center gap-2.5 text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DCA04F] hover:text-[#F5F5F5] transition-colors cursor-pointer"
              >
                <span>Schedule a Confidential Consultation</span>
                <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </div>
          </div>
        </div>

        {/* Four circular elements below matching reference */}
        <div
          className={`reveal reveal-delay-2 mt-12 sm:mt-24 grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-8 max-w-5xl mx-auto ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          {INTRO_CIRCLES.map((item) => (
            <div
              key={item.id}
              className="group mx-auto w-full max-w-[154px] aspect-square sm:aspect-auto sm:max-w-none sm:w-44 sm:h-44 rounded-full border border-white/[0.1] hover:border-[#DCA04F]/55 bg-[#0B0B0B]/60 flex flex-col items-center justify-center text-center p-4 sm:p-5 transition-all duration-500"
            >
              <div className="w-8 h-8 rounded-full border border-[#DCA04F]/30 flex items-center justify-center mb-2.5 sm:mb-3 group-hover:border-[#DCA04F] transition-colors">
                <GoldIcon name={item.icon} className="w-3.5 h-3.5 text-[#DCA04F]" />
              </div>
              <span className="text-[9px] sm:text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#D0D0D0] leading-snug font-medium">
                {item.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
