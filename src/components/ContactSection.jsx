import { ArrowUpRight, PhoneCall } from 'lucide-react';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function ContactSection({ backgroundImage, onOpenConsultation, onOpenChambers }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="contact"
      ref={sectionRef}
      className="relative py-20 sm:py-44 bg-[#080808] overflow-hidden border-b border-white/[0.05]"
    >
      {/* Full-width blurred photographic background */}
      <div className="absolute inset-0 z-0">
        {backgroundImage && (
          <img
            src={backgroundImage}
            alt="CRK Law Chambers Consultation Desk"
            className="w-full h-full object-cover object-center blur-md scale-110 brightness-[0.36]"
          />
        )}
        <div className="absolute inset-0 bg-[#080808]/68" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
      </div>

      {/* Centered typography & CTAs matching reference */}
      <div
        className={`relative z-10 max-w-4xl mx-auto px-5 sm:px-8 text-center reveal ${
          isVisible ? 'reveal-visible' : ''
        }`}
      >
        <p className="text-[10px] uppercase tracking-[0.24em] text-[#DCA04F] mb-5 sm:mb-6 flex items-center justify-center gap-2">
          <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
          <span>CHAMBERS CONSULTATION</span>
        </p>

        <h2 className="font-display font-bold uppercase text-[1.85rem] sm:text-[3.1rem] lg:text-[3.8rem] leading-[1.03] sm:leading-[0.98] tracking-[-0.03em]">
          <span className="text-[#F5F5F5]">SPEAK WITH </span>
          <span className="text-[#9E9E9E]">A TRUSTED</span>
          <br />
          <span className="text-[#F5F5F5]">LEGAL PROFESSIONAL</span>
          <br />
          <span className="text-[#9E9E9E]">WHEN IT MATTERS</span>
          <br />
          <span className="text-[#F5F5F5]">MOST</span>
        </h2>

        <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5 sm:gap-10 max-w-xs mx-auto sm:max-w-none">
          <button
            type="button"
            onClick={onOpenConsultation}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#080808] sm:text-[#F5F5F5] sm:hover:text-[#DCA04F] font-semibold sm:font-normal bg-[#DCA04F] hover:bg-[#e7b269] sm:bg-transparent sm:hover:bg-transparent px-6 py-3.5 sm:px-0 sm:py-0 sm:pb-1.5 rounded-full sm:rounded-none sm:border-b sm:border-[#DCA04F] transition-colors cursor-pointer"
          >
            <span>REQUEST CONSULTATION</span>
            <ArrowUpRight className="w-3.5 h-3.5 text-[#080808] sm:text-[#DCA04F] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </button>

          <button
            type="button"
            onClick={onOpenChambers}
            className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 text-[11px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#F5F5F5] sm:text-[#C5C5C5] hover:text-[#DCA04F] bg-[#121212]/90 sm:bg-transparent px-6 py-3.5 sm:px-0 sm:py-0 sm:pb-1.5 rounded-full sm:rounded-none border border-white/20 hover:border-[#DCA04F] sm:border-0 sm:border-b sm:border-white/25 sm:hover:border-[#DCA04F] transition-colors cursor-pointer"
          >
            <PhoneCall className="w-3.5 h-3.5 text-[#DCA04F]" />
            <span>CONTACT CHAMBERS</span>
          </button>
        </div>
      </div>
    </section>
  );
}
