import { useMemo, useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/content';

type FilterCategory = 'All' | 'Sleep' | 'Focus' | 'Stress Relief';
const FILTERS: FilterCategory[] = ['All', 'Sleep', 'Focus', 'Stress Relief'];

export function TestimonialsSection() {
  const [filter, setFilter] = useState<FilterCategory>('All');
  const [page, setPage] = useState(0);

  const filtered = useMemo(() => {
    if (filter === 'All') return TESTIMONIALS;
    return TESTIMONIALS.filter((t) => t.category === filter);
  }, [filter]);

  const pageSize = 3;
  const maxPage = Math.max(0, Math.ceil(filtered.length / pageSize) - 1);
  const currentPage = Math.min(page, maxPage);
  const visible = filtered.slice(currentPage * pageSize, currentPage * pageSize + pageSize);

  const handleFilterChange = (next: FilterCategory) => {
    setFilter(next);
    setPage(0);
  };

  return (
    <section id="reviews" className="bg-white py-20 sm:py-28">
      <div className="mx-auto max-w-[1220px] px-5 sm:px-8">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div className="max-w-xl">
            <p className="text-[13px] font-medium text-[#8A867F]">Listener stories</p>
            <h2 className="mt-3 text-[clamp(1.9rem,3.4vw,2.75rem)] font-medium leading-[1.12] tracking-[-0.03em] text-[#121210]">
              Quiet results from everyday{' '}
              <span className="font-serif italic font-normal text-[1.1em]">minds.</span>
            </h2>
            <p className="mt-3 text-[15px] text-[#5C5954]">
              4.8 average across 6,400+ verified App Store and Google Play reviews.
            </p>
          </div>

          {/* Interactive category filter control */}
          <div
            role="tablist"
            aria-label="Filter reviews by goal"
            className="inline-flex flex-wrap items-center gap-1 rounded-xl bg-[#F7F6F3] p-1 self-start md:self-auto"
          >
            {FILTERS.map((item) => {
              const active = filter === item;
              return (
                <button
                  key={item}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleFilterChange(item)}
                  className={`rounded-lg px-3.5 py-2 text-[13px] font-medium whitespace-nowrap transition-all duration-150 cursor-pointer ${
                    active
                      ? 'bg-white text-[#121210] shadow-[0_1px_4px_rgba(18,18,16,0.08)]'
                      : 'text-[#5C5954] hover:text-[#121210]'
                  }`}
                >
                  {item}
                </button>
              );
            })}
          </div>
        </div>

        {/* Review Cards Grid */}
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {visible.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-[22px] border border-black/[0.08] bg-white p-7 transition-colors duration-200 hover:border-black/20"
            >
              <div>
                <div className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-[#D4974D]" aria-label={`${review.rating} out of 5 stars`}>
                    {Array.from({ length: 5 }).map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </div>
                  <span className="text-[12px] text-[#8A867F] tabular-nums">
                    {review.source}
                  </span>
                </div>

                <p className="mt-5 text-[15px] leading-[1.68] text-[#2A2926]">
                  “{review.quote}”
                </p>

                <p className="mt-5 text-[13px] font-medium text-[#121210]">
                  Outcome: {review.result}
                </p>
              </div>

              <div className="mt-7 flex items-center gap-3.5 border-t border-black/[0.06] pt-5">
                <span
                  className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[12px] font-semibold ${review.tone}`}
                >
                  {review.initials}
                </span>
                <div className="min-w-0">
                  <p className="truncate text-[14px] font-semibold text-[#121210]">
                    {review.name}
                  </p>
                  <p className="truncate text-[12px] text-[#8A867F]">
                    {review.role} · {review.organization}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Pagination Controls */}
        {maxPage > 0 && (
          <div className="mt-8 flex items-center justify-end gap-2">
            <span className="mr-2 text-[12px] tabular-nums text-[#8A867F]">
              Page {currentPage + 1} of {maxPage + 1}
            </span>
            <button
              type="button"
              aria-label="Previous reviews"
              disabled={currentPage === 0}
              onClick={() => setPage((p) => Math.max(0, p - 1))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#121210] transition-colors hover:bg-[#F7F6F3] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              aria-label="Next reviews"
              disabled={currentPage >= maxPage}
              onClick={() => setPage((p) => Math.min(maxPage, p + 1))}
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-black/10 text-[#121210] transition-colors hover:bg-[#F7F6F3] disabled:opacity-35 disabled:cursor-not-allowed cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
