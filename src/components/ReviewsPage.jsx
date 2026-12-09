import { useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Phone,
  Quote,
  Search,
  Star,
} from 'lucide-react';
import { FIRM_INFO } from '../data/siteData';
import {
  ALL_GOOGLE_REVIEWS,
  GOOGLE_PROFILE_STATS,
  HIGHLIGHTED_REVIEWS,
} from '../data/reviewsData';

const STORY_FILTERS = [
  { id: 'written', label: 'All Written Stories' },
  { id: 'Civil & Property', label: 'Civil & Property' },
  { id: 'Criminal, 498A & Cheque', label: 'Criminal, 498A & Cheque' },
  { id: 'Advisory & Chambers', label: 'Advisory & Chambers' },
  { id: '4-star', label: '4-Star' },
];

export function ReviewsPage({ backgroundImage, onBackHome, onOpenConsultation }) {
  const [selectedFilter, setSelectedFilter] = useState('written');
  const [searchQuery, setSearchQuery] = useState('');
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [showAllRatings, setShowAllRatings] = useState(false);

  const writtenReviews = useMemo(
    () => ALL_GOOGLE_REVIEWS.filter((r) => Boolean(r.quote)),
    []
  );
  const ratingOnlyReviews = useMemo(
    () => ALL_GOOGLE_REVIEWS.filter((r) => !r.quote),
    []
  );

  const spotlight = HIGHLIGHTED_REVIEWS[spotlightIndex];
  const nextSpotlight = () =>
    setSpotlightIndex((prev) => (prev + 1) % HIGHLIGHTED_REVIEWS.length);
  const prevSpotlight = () =>
    setSpotlightIndex(
      (prev) => (prev - 1 + HIGHLIGHTED_REVIEWS.length) % HIGHLIGHTED_REVIEWS.length
    );

  const getFilterCount = (id) => {
    if (id === 'written') return writtenReviews.length;
    if (id === '4-star') return writtenReviews.filter((r) => r.rating === 4).length;
    return writtenReviews.filter((r) => r.category === id).length;
  };

  const filteredStories = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return writtenReviews.filter((r) => {
      const matchesFilter =
        selectedFilter === 'written'
          ? true
          : selectedFilter === '4-star'
            ? r.rating === 4
            : r.category === selectedFilter;

      if (!matchesFilter) return false;
      if (!q) return true;

      return (
        r.name.toLowerCase().includes(q) ||
        r.quote.toLowerCase().includes(q) ||
        r.category.toLowerCase().includes(q)
      );
    });
  }, [writtenReviews, selectedFilter, searchQuery]);

  return (
    <div className="min-h-screen bg-[#080808] text-[#F5F5F5] pb-20">
      {/* Cinematic Atmospheric Header */}
      <section className="relative pt-24 sm:pt-36 pb-10 sm:pb-14 border-b border-white/[0.06] overflow-hidden">
        <div className="absolute inset-0 z-0 pointer-events-none">
          {backgroundImage && (
            <img
              src={backgroundImage}
              alt=""
              aria-hidden="true"
              className="w-full h-full object-cover object-center blur-md scale-110 brightness-[0.3]"
            />
          )}
          <div className="absolute inset-0 bg-[#080808]/72" />
          <div className="absolute inset-0 bg-gradient-to-b from-[#080808] via-transparent to-[#080808]" />
        </div>

        <div className="relative z-10 max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-7 sm:mb-10">
            <button
              type="button"
              onClick={onBackHome}
              className="group inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-[#B8B8B8] hover:text-[#DCA04F] transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Back to CRK Law Chambers</span>
            </button>

            <a
              href={GOOGLE_PROFILE_STATS.profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-[10px] uppercase tracking-[0.18em] text-[#DCA04F] hover:text-[#F5F5F5] transition-colors"
            >
              <span>Verify on Google</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
            <div>
              <p className="text-[10px] uppercase tracking-[0.22em] text-[#DCA04F] mb-4 flex items-center gap-2">
                <span className="w-1.5 h-1.5 rounded-full bg-[#DCA04F]" />
                <span>CLIENT TESTIMONIALS · {FIRM_INFO.location.toUpperCase()}</span>
              </p>

              <h1 className="font-display font-bold uppercase text-[1.95rem] sm:text-[3.4rem] lg:text-[4.1rem] leading-[0.96] sm:leading-[0.94] tracking-[-0.03em]">
                <span className="text-[#F5F5F5]">VOICES OF </span>
                <span className="text-[#DCA04F]">TRUST</span>
                <br />
                <span className="text-[#767676] sm:text-[#555555]">FROM REAL CLIENTS</span>
              </h1>
            </div>

            <div className="grid grid-cols-3 gap-3 sm:gap-6 border border-white/[0.1] bg-[#0B0B0B]/85 backdrop-blur-sm rounded-2xl px-4 sm:px-6 py-4 sm:py-5 shrink-0">
              <div>
                <p className="text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#777777]">
                  Google Rating
                </p>
                <p className="mt-1 font-display font-bold text-xl sm:text-3xl text-[#DCA04F]">
                  {GOOGLE_PROFILE_STATS.overallRating} ★
                </p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#777777]">
                  5★ &amp; 4★ Reviews
                </p>
                <p className="mt-1 font-display font-bold text-xl sm:text-3xl text-[#F5F5F5]">
                  100+
                </p>
              </div>
              <div>
                <p className="text-[9px] uppercase tracking-[0.14em] sm:tracking-[0.18em] text-[#777777]">
                  Chambers
                </p>
                <p className="mt-1.5 sm:mt-2 text-[11px] sm:text-xs font-medium text-[#D8D8D8] flex items-center gap-1 sm:gap-1.5">
                  <MapPin className="w-3 sm:w-3.5 h-3 sm:h-3.5 text-[#DCA04F] shrink-0" />
                  <span>Vijayawada</span>
                </p>
              </div>
            </div>
          </div>

          {/* Interactive Featured Story Spotlight */}
          <div className="mt-8 sm:mt-12 bg-[#0C0C0C]/90 backdrop-blur-md border border-[#DCA04F]/30 rounded-2xl p-5 sm:p-10 relative overflow-hidden">
            <Quote
              className="absolute top-4 right-4 sm:top-6 sm:right-6 w-10 h-10 sm:w-16 sm:h-16 text-[#DCA04F]/[0.07] pointer-events-none"
              strokeWidth={1.2}
            />

            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2.5 sm:gap-4 mb-4 sm:mb-5">
              <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-1 sm:gap-2.5">
                <span className="text-[10px] uppercase tracking-[0.18em] sm:tracking-[0.2em] text-[#DCA04F] font-semibold">
                  Featured Client Story
                </span>
                <span className="hidden sm:inline text-white/20">·</span>
                <span className="text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] text-[#888888]">
                  {spotlight.category}
                </span>
              </div>

              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <Star
                    key={star}
                    className={`w-3.5 h-3.5 ${
                      star <= spotlight.rating
                        ? 'text-[#DCA04F] fill-[#DCA04F]'
                        : 'text-[#333333]'
                    }`}
                  />
                ))}
              </div>
            </div>

            <blockquote className="font-display text-lg sm:text-2xl lg:text-[1.65rem] leading-snug text-[#F2F2F2] max-w-4xl">
              “{spotlight.quote}”
            </blockquote>

            <div className="mt-7 pt-5 border-t border-white/[0.08] flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-3.5">
                <div className="w-10 h-10 rounded-full border border-[#DCA04F]/60 bg-[#141414] flex items-center justify-center">
                  <span className="font-display font-bold text-sm text-[#DCA04F]">
                    {spotlight.name.trim().charAt(0).toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.12em] text-[#F5F5F5]">
                    {spotlight.name}
                  </p>
                  <p className="text-[10px] text-[#7A7A7A]">
                    {spotlight.meta} · {spotlight.time}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-[10px] font-mono text-[#666666] mr-2">
                  0{spotlightIndex + 1} / 0{HIGHLIGHTED_REVIEWS.length}
                </span>
                <button
                  type="button"
                  onClick={prevSpotlight}
                  aria-label="Previous featured review"
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-[#DCA04F] text-[#D0D0D0] hover:text-[#DCA04F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={nextSpotlight}
                  aria-label="Next featured review"
                  className="w-9 h-9 rounded-full border border-white/15 hover:border-[#DCA04F] text-[#D0D0D0] hover:text-[#DCA04F] flex items-center justify-center transition-colors cursor-pointer"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Main Filter + Search + Editorial Masonry Feed */}
      <div className="max-w-[1440px] mx-auto px-5 sm:px-8 lg:px-12 mt-12">
        {/* Controls Bar */}
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 sm:gap-5 pb-6 sm:pb-8 border-b border-white/[0.06]">
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1 sm:pb-0 sm:overflow-visible sm:flex-wrap">
            {STORY_FILTERS.map((filter) => {
              const isActive = selectedFilter === filter.id;
              const count = getFilterCount(filter.id);
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedFilter(filter.id)}
                  className={`whitespace-nowrap shrink-0 px-3.5 sm:px-4 py-2 text-[10px] uppercase tracking-[0.14em] sm:tracking-[0.16em] border rounded-full transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#DCA04F] text-[#080808] border-[#DCA04F] font-semibold'
                      : 'bg-[#0D0D0D] text-[#A8A8A8] border-white/[0.1] hover:border-[#DCA04F]/50 hover:text-[#F5F5F5]'
                  }`}
                >
                  {filter.label} ({count})
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-3.5 h-3.5 text-[#777777] absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, 498a, land, cheque..."
              className="w-full bg-[#0D0D0D] border border-white/[0.1] focus:border-[#DCA04F] rounded-full pl-10 pr-4 py-2 text-xs text-[#F5F5F5] placeholder:text-[#666666] outline-none transition-colors"
            />
          </div>
        </div>

        {/* Editorial Masonry Grid (natural height per story — no repetitive boxes) */}
        {filteredStories.length > 0 ? (
          <div className="mt-7 sm:mt-10 columns-1 md:columns-2 lg:columns-3 gap-4 sm:gap-6 space-y-4 sm:space-y-6">
            {filteredStories.map((review) => {
              const isLongStory = review.quote.length > 150;
              return (
                <article
                  key={review.id}
                  className={`break-inside-avoid rounded-2xl border p-5 sm:p-6 transition-all duration-300 hover:-translate-y-0.5 ${
                    isLongStory
                      ? 'bg-[#101010] border-[#DCA04F]/30 hover:border-[#DCA04F]/65'
                      : 'bg-[#0B0B0B] border-white/[0.08] hover:border-white/[0.22]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3 min-w-0">
                      <div className="w-9 h-9 rounded-full border border-[#DCA04F]/45 bg-[#151515] flex items-center justify-center shrink-0">
                        <span className="font-display font-bold text-xs text-[#DCA04F]">
                          {review.name.trim().charAt(0).toUpperCase()}
                        </span>
                      </div>
                      <div className="min-w-0">
                        <h2 className="text-xs font-semibold uppercase tracking-[0.08em] text-[#F5F5F5] truncate">
                          {review.name}
                        </h2>
                        <p className="text-[10px] text-[#727272] truncate">{review.meta}</p>
                      </div>
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-[#777777] shrink-0">
                      {review.time}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-2 mb-3.5">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {[1, 2, 3, 4, 5].map((star) => (
                        <Star
                          key={star}
                          className={`w-3 h-3 ${
                            star <= review.rating
                              ? 'text-[#DCA04F] fill-[#DCA04F]'
                              : 'text-[#333333]'
                          }`}
                        />
                      ))}
                    </div>
                    <span className="text-[9px] uppercase tracking-[0.12em] text-[#DCA04F]/85">
                      {review.category}
                    </span>
                  </div>

                  <p
                    className={`leading-relaxed ${
                      isLongStory
                        ? 'text-[13px] sm:text-sm text-[#EAEAEA]'
                        : 'text-xs sm:text-[13px] text-[#C8C8C8]'
                    }`}
                  >
                    “{review.quote}”
                  </p>
                </article>
              );
            })}
          </div>
        ) : (
          <div className="mt-12 border border-white/[0.08] bg-[#0B0B0B] rounded-2xl p-10 text-center">
            <p className="text-sm text-[#A0A0A0]">
              No matching client reviews found for “{searchQuery}”.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setSelectedFilter('written');
              }}
              className="mt-4 text-[10px] uppercase tracking-[0.18em] text-[#DCA04F] hover:text-[#F5F5F5] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        )}

        {/* Verified Rating-Only Endorsers Wall (clean compact badges instead of repetitive empty cards) */}
        <div className="mt-14 border border-white/[0.08] bg-[#0B0B0B] rounded-2xl p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-[#DCA04F]">
                Verified Google Star Ratings
              </p>
              <h3 className="mt-1 font-display font-semibold uppercase text-base sm:text-lg text-[#F5F5F5]">
                Additional 5★ &amp; 4★ Client Ratings ({ratingOnlyReviews.length})
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setShowAllRatings((prev) => !prev)}
              className="px-4 py-2 rounded-full border border-white/15 hover:border-[#DCA04F] text-[10px] uppercase tracking-[0.16em] text-[#D0D0D0] hover:text-[#DCA04F] transition-colors cursor-pointer"
            >
              {showAllRatings ? 'Hide Ratings Wall' : 'View All Rating Badges'}
            </button>
          </div>

          {showAllRatings && (
            <div className="mt-6 pt-6 border-t border-white/[0.06] flex flex-wrap gap-2.5">
              {ratingOnlyReviews.map((r) => (
                <div
                  key={r.id}
                  className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-full bg-[#121212] border border-white/[0.08] text-xs"
                >
                  <span className="text-[#EAEAEA] font-medium">{r.name}</span>
                  <span className="inline-flex items-center gap-0.5 text-[#DCA04F] text-[11px] font-semibold">
                    {r.rating}
                    <Star className="w-3 h-3 fill-[#DCA04F] text-[#DCA04F]" />
                  </span>
                  <span className="text-[10px] text-[#6E6E6E]">{r.time}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Consultation CTA */}
        <div className="mt-10 sm:mt-12 border border-white/[0.08] bg-[#101010] rounded-2xl p-6 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div>
            <p className="text-[10px] uppercase tracking-[0.2em] text-[#DCA04F]">
              {FIRM_INFO.firmName} · {FIRM_INFO.location}
            </p>
            <h3 className="mt-2 font-display font-bold uppercase text-xl sm:text-2xl text-[#F5F5F5]">
              Speak With Advocate {FIRM_INFO.lawyerName}
            </h3>
            <p className="mt-2 text-xs text-[#8A8A8A] max-w-xl">{FIRM_INFO.contact.address}</p>
          </div>

          <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 sm:gap-4">
            <a
              href={FIRM_INFO.contact.phoneHref}
              className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full border border-white/15 hover:border-[#DCA04F] text-xs uppercase tracking-[0.16em] text-[#F5F5F5] hover:text-[#DCA04F] transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-[#DCA04F]" />
              <span>{FIRM_INFO.contact.phone}</span>
            </a>

            <button
              type="button"
              onClick={onOpenConsultation}
              className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-[#DCA04F] text-[#080808] text-xs font-semibold uppercase tracking-[0.16em] hover:bg-[#e7b269] transition-colors cursor-pointer"
            >
              <span>Request Consultation</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
