import { ArrowRight } from 'lucide-react';
import { LEGAL_INSIGHTS } from '../data/siteData';
import { useScrollReveal } from '../hooks/useScrollReveal';

export function InsightsSection({ images, onSelectArticle }) {
  const [sectionRef, isVisible] = useScrollReveal();

  return (
    <section
      id="insights"
      ref={sectionRef}
      className="bg-[#101010] py-24 sm:py-32 border-b border-white/[0.05]"
    >
      <div className="max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading block */}
        <div className={`max-w-4xl mx-auto reveal ${isVisible ? 'reveal-visible' : ''}`}>
          <p className="text-[10px] uppercase tracking-[0.22em] text-[#808080] mb-5 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
            <span>LEGAL INSIGHTS</span>
          </p>

          <h2 className="font-display font-bold uppercase text-[2rem] sm:text-[3rem] lg:text-[3.5rem] leading-[0.98] tracking-[-0.025em]">
            <span className="text-[#DCA04F]">CLEAR</span>{' '}
            <span className="text-[#F5F5F5]">LEGAL THINKING</span>
          </h2>

          <h3 className="mt-2 sm:pl-28 md:pl-44 font-display font-bold uppercase text-[1.7rem] sm:text-[2.5rem] lg:text-[3rem] leading-[0.98] tracking-[-0.025em] text-[#555555]">
            FOR COMPLEX REAL-
            <br />
            WORLD SITUATIONS
          </h3>
        </div>

        {/* 3 editorial image cards */}
        <div className="mt-14 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-7">
          {LEGAL_INSIGHTS.map((article, idx) => {
            const imgSrc = images[article.imageKey];
            return (
              <article
                key={article.id}
                className={`group bg-[#0A0A0A] border border-white/[0.08] hover:border-[#DCA04F]/40 flex flex-col justify-between transition-colors duration-300 reveal ${
                  isVisible ? 'reveal-visible' : ''
                }`}
                style={{ transitionDelay: `${idx * 100}ms` }}
              >
                <div>
                  <div className="aspect-[16/10] overflow-hidden bg-[#121212] relative">
                    {imgSrc && (
                      <img
                        src={imgSrc}
                        alt={article.title}
                        className={`w-full h-full object-cover ${article.imagePosition} brightness-[0.82] group-hover:scale-105 group-hover:brightness-95 transition-all duration-700`}
                      />
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/80 via-transparent to-transparent" />
                  </div>

                  <div className="p-6">
                    <span className="inline-block text-[9px] uppercase tracking-[0.2em] text-[#DCA04F] mb-3">
                      {article.category}
                    </span>

                    <h4 className="font-display font-semibold uppercase text-base sm:text-lg tracking-[0.02em] text-[#F5F5F5] group-hover:text-[#DCA04F] transition-colors leading-snug">
                      {article.title}
                    </h4>

                    <p className="mt-3 text-xs leading-relaxed text-[#888888]">
                      {article.summary}
                    </p>
                  </div>
                </div>

                <div className="px-6 pb-6 pt-2">
                  <button
                    type="button"
                    onClick={() => onSelectArticle(article)}
                    className="group/btn inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.2em] text-[#D8D8D8] hover:text-[#DCA04F] transition-colors cursor-pointer"
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#DCA04F] transition-transform duration-300 group-hover/btn:translate-x-1" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
