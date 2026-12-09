import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  Quote,
  Star,
} from 'lucide-react';
import {
  ALL_GOOGLE_REVIEWS,
  GOOGLE_PROFILE_STATS,
  HIGHLIGHTED_REVIEWS,
} from '../data/reviewsData';
import { useScrollReveal } from '../hooks/useScrollReveal';

const TOPIC_TABS = [
  { id: 'featured', label: 'Featured Stories' },
  { id: 'Civil & Property', label: 'Property & Civil' },
  { id: 'Criminal, 498A & Cheque', label: 'Criminal & 498A' },
  { id: 'Advisory & Chambers', label: 'Client Counsel' },
];

export function TestimonialsSection({ onOpenReviewsPage }) {
  const [sectionRef, isVisible] = useScrollReveal();
  const [activeTopic, setActiveTopic] = useState('featured');
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const activeList = useMemo(() => {
    if (activeTopic === 'featured') return HIGHLIGHTED_REVIEWS;
    return ALL_GOOGLE_REVIEWS.filter(
      (r) => r.category === activeTopic && r.quote && r.quote.length > 45
    ).slice(0, 8);
  }, [activeTopic]);

  const total = activeList.length;
  const safeIndex = activeIndex % total;
  const current = activeList[safeIndex];
  const nextPreview = activeList[(safeIndex + 1) % total];

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, 6000);
    return () => clearInterval(timer);
  }, [isPaused, total, activeTopic, safeIndex]);

  const handleTopicChange = (topicId) => {
    setActiveTopic(topicId);
    setActiveIndex(0);
  };

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + total) % total);
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % total);

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative scroll-mt-16 bg-[#101010] py-14 sm:py-28 border-b border-white/[0.05] overflow-hidden"
    >
      {/* Subtle ambient gold glow */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_30%_50%,rgba(220,160,79,0.05),transparent_55%)]" />

      <div className="relative z-10 max-w-[1360px] mx-auto px-5 sm:px-8 lg:px-12">
        {/* Heading block + View All link */}
        <div
          className={`flex flex-col md:flex-row md:items-end justify-between gap-6 reveal ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          <div>
            <p className="text-[10px] uppercase tracking-[0.22em] text-[#808080] mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
              <span>
                {GOOGLE_PROFILE_STATS.overallRating} ★ GOOGLE RATING · 100+ FIVE &amp; FOUR STAR
                REVIEWS
              </span>
            </p>

            <h2 className="font-display font-bold uppercase text-[1.8rem] sm:text-[2.85rem] lg:text-[3.3rem] leading-[0.98] tracking-[-0.025em]">
              <span className="text-[#DCA04F]">TRUSTED</span>{' '}
              <span className="text-[#F5F5F5]">BY CLIENTS</span>
            </h2>

            <h3 className="mt-1.5 sm:pl-24 md:pl-36 font-display font-bold uppercase text-[1.35rem] sm:text-[2.3rem] lg:text-[2.75rem] leading-[1.02] sm:leading-[0.98] tracking-[-0.025em] text-[#767676] sm:text-[#555555]">
              ACROSS COMPLEX LEGAL MATTERS
            </h3>
          </div>

          <button
            type="button"
            onClick={onOpenReviewsPage}
            className="group inline-flex items-center gap-2.5 self-start md:self-end text-[10px] sm:text-[11px] uppercase tracking-[0.18em] text-[#DCA04F] hover:text-[#F5F5F5] border-b border-[#DCA04F]/60 pb-1.5 transition-colors cursor-pointer shrink-0"
          >
            <span>VIEW ALL 100+ REVIEWS</span>
            <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1" />
          </button>
        </div>

        {/* Interactive Topic Switcher */}
        <div
          className={`mt-7 sm:mt-10 grid grid-cols-2 sm:flex sm:flex-wrap sm:items-center gap-2 reveal ${
            isVisible ? 'reveal-visible' : ''
          }`}
        >
          {TOPIC_TABS.map((tab) => {
            const isActive = activeTopic === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => handleTopicChange(tab.id)}
                className={`text-center px-3 sm:px-4 py-2 sm:py-1.5 rounded-full text-[9.5px] sm:text-[10px] uppercase tracking-[0.12em] sm:tracking-[0.16em] border transition-all duration-300 cursor-pointer ${
                  isActive
                    ? 'bg-[#DCA04F] text-[#080808] border-[#DCA04F] font-semibold shadow-[0_0_20px_rgba(220,160,79,0.2)]'
                    : 'bg-[#0A0A0A] text-[#9A9A9A] border-white/[0.1] hover:border-[#DCA04F]/45 hover:text-[#F5F5F5]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Dynamic Carousel + Right Preview Card */}
        <div
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
          className={`mt-5 sm:mt-6 reveal reveal-delay-1 ${isVisible ? 'reveal-visible' : ''}`}
        >
          <div className="flex flex-col lg:flex-row gap-6 items-stretch">
            {/* Active Review Card */}
            <div className="w-full lg:w-[82%] shrink-0 bg-[#0A0A0A] border border-white/[0.09] hover:border-[#DCA04F]/35 rounded-2xl p-5 sm:p-10 grid grid-cols-1 md:grid-cols-12 gap-5 md:gap-8 items-stretch relative overflow-hidden transition-colors duration-500">
              {/* Left clean editorial reviewer metadata column (no glowing AI orb box) */}
              <div
                key={`meta-${current.id}`}
                className="animate-testimonial-in md:col-span-4 border-b md:border-b-0 md:border-r border-white/[0.08] pb-4 md:pb-0 md:pr-8 flex flex-col justify-between gap-3.5 md:gap-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-display font-bold text-2xl sm:text-4xl tracking-[-0.03em] text-[#DCA04F]">
                      0{safeIndex + 1}
                    </span>
                    <span className="text-[10px] font-mono tracking-[0.18em] text-[#555555]">
                      / 0{total}
                    </span>
                  </div>

                  <div className="mt-3 md:mt-6">
                    <p className="text-[10px] uppercase tracking-[0.2em] text-[#6E6E6E]">
                      Client
                    </p>
                    <p className="mt-1 sm:mt-1.5 font-display font-semibold uppercase text-base sm:text-lg tracking-[0.04em] text-[#F5F5F5]">
                      {current.name}
                    </p>
                    <p className="mt-0.5 sm:mt-1 text-[11px] text-[#7D7D7D]">{current.meta}</p>
                  </div>
                </div>

                <div className="space-y-1.5 md:space-y-2 pt-3 md:pt-4 border-t border-white/[0.06]">
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                    <span className="text-[#6E6E6E]">Category</span>
                    <span className="text-[#DCA04F] font-medium">{current.category}</span>
                  </div>
                  <div className="flex items-center justify-between text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em]">
                    <span className="text-[#6E6E6E]">Posted</span>
                    <span className="text-[#A8A8A8]">{current.time}</span>
                  </div>
                </div>
              </div>

              {/* Right animated editorial quote */}
              <div
                key={`quote-${current.id}`}
                className="animate-testimonial-in md:col-span-8 flex flex-col justify-between py-0.5 sm:py-1 relative"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 mb-4 sm:mb-6">
                    <div
                      className="flex items-center gap-1.5"
                      aria-label={`${current.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3.5 h-3.5 ${
                            star <= current.rating
                              ? 'text-[#DCA04F] fill-[#DCA04F]'
                              : 'text-[#3A3A3A]'
                          }`}
                        />
                      ))}
                    </div>

                    <span className="text-[9px] uppercase tracking-[0.16em] sm:tracking-[0.18em] text-[#787878]">
                      Verified Google Review
                    </span>
                  </div>

                  <blockquote className="text-[15px] sm:text-lg lg:text-[20px] leading-relaxed text-[#F0F0F0] font-normal">
                    “{current.quote}”
                  </blockquote>
                </div>

                <div className="mt-5 sm:mt-8 pt-4 sm:pt-5 border-t border-white/[0.07] flex items-center justify-between gap-4">
                  <Quote className="w-4 h-4 text-[#DCA04F]/50" strokeWidth={1.5} />

                  <button
                    type="button"
                    onClick={onOpenReviewsPage}
                    className="group/btn inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.16em] text-[#DCA04F] hover:text-[#080808] hover:bg-[#DCA04F] border border-[#DCA04F]/40 rounded-full px-4 py-1.5 transition-colors cursor-pointer"
                  >
                    <span>Read All 100+ Reviews</span>
                    <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover/btn:translate-x-0.5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Next card interactive preview on desktop */}
            <div
              onClick={handleNext}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') handleNext();
              }}
              aria-label="Next testimonial preview"
              className="hidden lg:flex w-[18%] shrink-0 bg-[#0A0A0A]/60 hover:bg-[#0D0D0D] border border-white/[0.07] hover:border-[#DCA04F]/40 rounded-2xl p-6 flex-col justify-between opacity-55 hover:opacity-100 transition-all duration-300 cursor-pointer select-none overflow-hidden group"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-1">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star
                      key={s}
                      className={`w-3 h-3 ${
                        s <= nextPreview.rating
                          ? 'text-[#DCA04F]/80 fill-[#DCA04F]/80'
                          : 'text-[#333333]'
                      }`}
                    />
                  ))}
                </div>
                <ChevronRight className="w-3.5 h-3.5 text-[#777777] group-hover:text-[#DCA04F] group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="text-xs text-[#909090] line-clamp-5 leading-relaxed">
                “{nextPreview.quote}”
              </p>
              <div>
                <p className="text-[9px] uppercase tracking-[0.16em] text-[#DCA04F]/80 mb-1">
                  Up Next
                </p>
                <p className="text-[10px] uppercase tracking-[0.15em] text-[#C8C8C8] truncate">
                  {nextPreview.name}
                </p>
              </div>
            </div>
          </div>

          {/* Animated Progress Dots & Controls */}
          <div className="mt-5 sm:mt-7 flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-2">
              {activeList.map((item, idx) => {
                const isActive = idx === safeIndex;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    aria-label={`View review ${idx + 1}`}
                    className={`relative h-[3px] rounded-full overflow-hidden transition-all duration-300 cursor-pointer ${
                      isActive ? 'w-12 bg-white/15' : 'w-5 bg-white/15 hover:bg-white/35'
                    }`}
                  >
                    {isActive && (
                      <span
                        key={`prog-${activeTopic}-${safeIndex}-${isPaused}`}
                        className={`block h-full w-full bg-[#DCA04F] ${
                          isPaused ? '' : 'animate-progress-fill'
                        }`}
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handlePrev}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#DCA04F] text-[#D0D0D0] hover:text-[#DCA04F] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Previous testimonial"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="w-10 h-10 rounded-full border border-white/15 hover:border-[#DCA04F] text-[#D0D0D0] hover:text-[#DCA04F] flex items-center justify-center transition-colors cursor-pointer"
                aria-label="Next testimonial"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
