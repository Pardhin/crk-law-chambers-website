import { ArrowUpRight, Scale, ShieldCheck } from 'lucide-react';
import { FIRM_INFO, HERO_SERVICE_TAGS } from '../data/siteData';

export function HeroSection({ heroImage, onOpenConsultation }) {
  return (
    <section
      id="top"
      className="relative min-h-[100svh] sm:min-h-[88vh] lg:min-h-[96vh] bg-[#080808] flex flex-col justify-between overflow-hidden pt-20 sm:pt-32 pb-6 sm:pb-10 border-b border-white/[0.05]"
    >
      {/* Background cinematic photograph on the right side */}
      <div className="absolute inset-0 z-0 bg-[#080808] overflow-hidden pointer-events-none">
        {heroImage ? (
          <img
            src={heroImage}
            alt="Advocate C Radha Krishna — CRK Law Chambers"
            className="absolute top-[54px] sm:top-[10%] left-1/2 -translate-x-1/2 sm:left-auto sm:translate-x-0 sm:right-0 lg:right-[2%] h-[54%] sm:h-[78%] lg:h-[82%] w-auto max-w-none object-contain object-top mix-blend-lighten opacity-95 select-none"
          />
        ) : (
          <div className="w-full h-full bg-[#0c0c0c]" />
        )}
        {/* Dark atmospheric overlays matching reference chiaroscuro */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#080808]/75 via-transparent to-[#080808]/75 sm:from-[#080808] sm:via-[#080808]/45 sm:to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#080808] via-[#080808]/90 via-[46%] to-transparent sm:via-[#080808]/25 sm:to-[#080808]/40" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_35%,rgba(220,160,79,0.07),transparent_50%)]" />
      </div>

      {/* Middle-left hero headline & golden text balanced opposite the right portrait */}
      <div className="relative z-10 flex-1 flex items-end sm:items-center max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14 pb-6 sm:pb-0">
        <div className="animate-hero-text max-w-2xl lg:max-w-3xl pt-[36vh] sm:pt-0">
          <p className="text-[9.5px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.22em] text-[#DCA04F] font-medium mb-3 sm:mb-4 flex items-center gap-2 sm:gap-2.5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F] shrink-0" />
            <span>
              {FIRM_INFO.lawyerName} · {FIRM_INFO.roleTitle.toUpperCase()}
            </span>
          </p>

          <h1 className="font-display font-bold uppercase text-[1.95rem] sm:text-[3.1rem] md:text-[3.55rem] lg:text-[4.05rem] leading-[0.98] sm:leading-[0.95] tracking-[-0.03em]">
            <span className="block text-[#F5F5F5]">TRUSTED LEGAL</span>
            <span className="block text-[#F5F5F5]">COUNSEL</span>
            <span className="block text-[#A0A0A0] mt-1.5 sm:mt-2">WE ARE HERE FOR</span>
            <span className="block text-[#DCA04F]">THE VOICE OF JUSTICE</span>
          </h1>
        </div>
      </div>

      {/* Bottom strip: legal practice labels on bottom-left + circular CTAs on bottom-right */}
      <div className="relative z-10 max-w-[1600px] w-full mx-auto px-5 sm:px-10 lg:px-14">
        <div className="animate-hero-text-delay pt-4 sm:pt-5 border-t border-white/[0.12] flex flex-col md:flex-row md:items-center justify-between gap-4 sm:gap-6">
          <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-center gap-x-4 sm:gap-x-6 gap-y-2">
            {HERO_SERVICE_TAGS.map((tag) => (
              <span
                key={tag}
                className="text-[9.5px] sm:text-[10px] uppercase tracking-[0.16em] sm:tracking-[0.2em] text-[#A8A8A8] sm:text-[#9A9A9A]"
              >
                {tag}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-2 gap-3 w-full sm:w-auto sm:flex sm:items-center sm:gap-3.5 shrink-0">
            <a
              href="#practice-areas"
              className="group w-full sm:w-20 sm:h-20 rounded-full border border-white/[0.18] sm:border-white/[0.16] hover:border-[#DCA04F]/70 bg-[#101010]/90 sm:bg-[#080808]/70 backdrop-blur-sm flex flex-row sm:flex-col items-center justify-center gap-2 sm:gap-0 text-center py-3 px-3 sm:p-2 transition-all duration-300"
              aria-label="Explore Practice Areas"
            >
              <Scale
                className="w-3.5 h-3.5 text-[#DCA04F] sm:mb-1 transition-transform duration-300 group-hover:scale-110 shrink-0"
                strokeWidth={1.5}
              />
              <span className="text-[9.5px] sm:text-[8px] uppercase tracking-[0.14em] text-[#E0E0E0] sm:text-[#D6D6D6] leading-tight">
                PRACTICE
                <br className="hidden sm:inline" />{' '}
                AREAS
              </span>
            </a>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="group w-full sm:w-20 sm:h-20 rounded-full border border-[#DCA04F]/60 sm:border-[#DCA04F]/45 hover:border-[#DCA04F] bg-[#DCA04F]/15 sm:bg-[#101010]/80 backdrop-blur-sm flex flex-row sm:flex-col items-center justify-center gap-2 sm:gap-0 text-center py-3 px-3 sm:p-2 transition-all duration-300 cursor-pointer"
              aria-label="Request Legal Consultation"
            >
              <div className="flex items-center gap-0.5 text-[#DCA04F] sm:mb-1 shrink-0">
                <ShieldCheck className="w-3.5 h-3.5" strokeWidth={1.5} />
                <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </div>
              <span className="text-[9.5px] sm:text-[8px] uppercase tracking-[0.14em] text-[#F5F5F5] leading-tight">
                CONSULT
                <br className="hidden sm:inline" />{' '}
                CHAMBERS
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
