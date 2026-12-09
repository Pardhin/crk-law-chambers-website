import { ArrowUpRight } from 'lucide-react';
import { FIRM_INFO } from '../data/siteData';
import { GOOGLE_PROFILE_STATS } from '../data/reviewsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function Footer({ onOpenPolicy, onOpenConsultation, onNavigate }) {
  const [footerRef, isVisible] = useScrollReveal({ threshold: 0.08 });

  return (
    <footer ref={footerRef} className="bg-[#080808] pt-12 sm:pt-16 pb-8 overflow-hidden">
      <div className="max-w-[1600px] mx-auto px-5 sm:px-10 lg:px-14">
        {/* Clean balanced 3-column bar spanning full width */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 pb-9 sm:pb-12 border-b border-white/[0.08] items-start">
          {/* Left: Brand & Consultation CTA */}
          <div className="md:col-span-4 space-y-4">
            <a
              href="#top"
              onClick={(e) => {
                if (onNavigate) {
                  e.preventDefault();
                  onNavigate('#top');
                }
              }}
              className="inline-flex items-center gap-2.5"
            >
              <span className="w-4 h-4 rounded-full border border-[#DCA04F] flex items-center justify-center">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] uppercase text-[#F5F5F5]">
                {FIRM_INFO.firmName}
              </span>
            </a>

            <p className="text-xs leading-relaxed text-[#888888] max-w-sm">
              Advocate {FIRM_INFO.lawyerName} · Civil, Property, Family &amp; Criminal Law in{' '}
              {FIRM_INFO.location}.
            </p>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-block text-[10px] uppercase tracking-[0.2em] text-[#DCA04F] hover:text-[#F5F5F5] border-b border-[#DCA04F]/60 pb-1 transition-colors cursor-pointer"
            >
              Schedule Consultation
            </button>
          </div>

          {/* Center: Chambers Hours, Jurisdiction & Google Link */}
          <div className="md:col-span-4 md:text-center space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#555555]">
              Hours &amp; Jurisdiction
            </h4>

            <p className="text-xs font-medium tracking-[0.04em] text-[#E5E5E5]">
              Monday – Sunday · 09:00 AM – 09:30 PM
            </p>

            <p className="text-xs text-[#7A7A7A]">{FIRM_INFO.contact.jurisdiction}</p>

            <div className="pt-1">
              <a
                href={GOOGLE_PROFILE_STATS.profileUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1.5 text-[10px] uppercase tracking-[0.18em] text-[#DCA04F] hover:text-[#F5F5F5] border-b border-[#DCA04F]/50 pb-1 transition-colors"
              >
                <span>Google Profile ({GOOGLE_PROFILE_STATS.overallRating} ★)</span>
                <ArrowUpRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </div>
          </div>

          {/* Right: Direct Chambers Contact & Legal */}
          <div className="md:col-span-4 md:text-right space-y-3">
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-[#555555]">
              Chambers
            </h4>

            <div>
              <a
                href={FIRM_INFO.contact.phoneHref}
                className="text-sm font-medium tracking-[0.06em] text-[#F5F5F5] hover:text-[#DCA04F] transition-colors"
              >
                {FIRM_INFO.contact.phone}
              </a>
            </div>

            <p className="text-xs leading-relaxed text-[#7A7A7A] md:ml-auto max-w-sm">
              {FIRM_INFO.contact.address}
            </p>

            <div className="flex md:justify-end items-center gap-5 pt-1 sm:pt-2">
              <button
                type="button"
                onClick={() => onOpenPolicy('privacy')}
                className="text-[11px] text-[#888888] sm:text-[#707070] hover:text-[#DCA04F] py-1.5 sm:py-0 transition-colors cursor-pointer"
              >
                Privacy Policy
              </button>
              <button
                type="button"
                onClick={() => onOpenPolicy('terms')}
                className="text-[11px] text-[#888888] sm:text-[#707070] hover:text-[#DCA04F] py-1.5 sm:py-0 transition-colors cursor-pointer"
              >
                Terms &amp; Conditions
              </button>
            </div>
          </div>
        </div>

        {/* Oversized bottom copyright typography spanning full container width */}
        <div className="pt-8 sm:pt-10 pb-4">
          <div
            className={`font-display font-bold uppercase tracking-[-0.04em] leading-[0.88] text-[clamp(1.1rem,5.8vw,2rem)] sm:text-[clamp(2rem,7.6vw,7.4rem)] whitespace-nowrap overflow-hidden text-center select-none reveal ${
              isVisible ? 'reveal-visible' : ''
            }`}
          >
            <span className="text-[#555555]">© {FIRM_INFO.copyrightYear} </span>
            <span className="text-[#F5F5F5]">{FIRM_INFO.firmName}</span>
          </div>

          {/* Gold horizontal divider matching reference bottom bar */}
          <div
            className={`mt-5 h-[4px] w-full bg-[#DCA04F] gold-line-grow ${
              isVisible ? 'reveal-visible' : ''
            }`}
          />

          <div className="mt-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-[10px] uppercase tracking-[0.24em] text-[#777777]">
            <span>{FIRM_INFO.lawyerName}</span>
            <span>{FIRM_INFO.roleTitle}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
