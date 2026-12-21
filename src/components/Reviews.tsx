'use client';

import Image from 'next/image';
import { useMemo, useState } from 'react';
import { Quote, Star } from 'lucide-react';
import { GUEST_REVIEWS } from '../data/hotelData';
import { Reveal } from './Reveal';

function StarRow({
  rating,
  size = 'sm',
  darkSurface = false,
}: {
  rating: number;
  size?: 'sm' | 'md';
  darkSurface?: boolean;
}) {
  const iconSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';
  const emptyColor = darkSurface ? 'text-[#F8F6F0]/25' : 'text-[#52524E]/25';

  return (
    <div className="inline-flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((value) => (
        <Star
          key={value}
          className={`${iconSize} ${
            value <= rating ? 'fill-[#E2A83B] text-[#E2A83B]' : emptyColor
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

const LONG_REVIEW_THRESHOLD = 210;

export function Reviews() {
  const [expandedIds, setExpandedIds] = useState<Record<string, boolean>>({});

  const averageRating = useMemo(() => {
    if (GUEST_REVIEWS.length === 0) return '5.0';
    const sum = GUEST_REVIEWS.reduce((acc, item) => acc + item.rating, 0);
    return (sum / GUEST_REVIEWS.length).toFixed(1);
  }, []);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section id="reviews" className="bg-[#173D35] py-20 text-[#F8F6F0] md:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <Reveal className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#D9BF92]">
            Guest Impressions
          </p>
          <h2 className="mt-3 font-display text-3xl font-medium leading-[1.18] text-white sm:text-4xl lg:text-[2.75rem]">
            Trusted by Guests From Across India
          </h2>
          <div className="mx-auto mt-5 h-[1px] w-16 bg-[#C5A46D]" aria-hidden="true" />
          <p className="mt-5 text-base leading-relaxed text-[#F8F6F0]/85 sm:text-lg">
            Read firsthand experiences of our rooms, hospitality, dining, and airport convenience.
          </p>
        </Reveal>

        {/* Rating Summary Bar */}
        <Reveal delay={0.08} className="mt-11 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-5 rounded-sm border border-[#C5A46D]/40 bg-[#102B25]/85 px-7 py-4 shadow-md">
            <div className="flex items-baseline gap-1.5">
              <span className="font-display text-3xl font-semibold text-white sm:text-4xl">
                {averageRating}
              </span>
              <span className="text-xs font-medium text-[#D9BF92]">/ 5</span>
            </div>

            <div className="h-8 w-[1px] bg-[#C5A46D]/30" aria-hidden="true" />

            <div>
              <StarRow rating={Math.round(Number(averageRating))} size="md" darkSurface />
              <p className="mt-1 text-xs text-[#F8F6F0]/80">
                Based on {GUEST_REVIEWS.length} featured guest reviews
              </p>
            </div>
          </div>
        </Reveal>

        {/* Static Reviews Grid */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {GUEST_REVIEWS.map((review, idx) => {
            const isLong = review.text.length > LONG_REVIEW_THRESHOLD;
            const isExpanded = Boolean(expandedIds[review.id]);
            const shownText =
              isLong && !isExpanded
                ? `${review.text.slice(0, LONG_REVIEW_THRESHOLD).trimEnd()}…`
                : review.text;

            return (
              <Reveal key={review.id} delay={(idx % 3) * 0.07} className="flex">
                <article className="flex w-full flex-col rounded-sm border border-[#C5A46D]/35 bg-[#F8F6F0] p-6 text-[#242424] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:border-[#C5A46D]">
                  {/* Reviewer Header */}
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex items-center gap-3.5">
                      {review.avatarSrc && (
                        <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-[#C5A46D]/60 bg-white shadow-sm">
                          <Image
                            src={review.avatarSrc}
                            alt={`Profile photo of guest reviewer ${review.author}`}
                            width={48}
                            height={48}
                            sizes="48px"
                            className="h-full w-full object-cover"
                          />
                        </div>
                      )}

                      <div>
                        <h3 className="font-display text-lg font-semibold leading-snug text-[#173D35]">
                          {review.author}
                        </h3>
                        <p className="text-[11px] font-medium text-[#52524E]">
                          {review.reviewerMeta}
                        </p>
                      </div>
                    </div>

                    <Quote className="h-5 w-5 shrink-0 text-[#C5A46D]/55" aria-hidden="true" />
                  </div>

                  {/* Rating + Date + Stay Context */}
                  <div className="mt-4 flex flex-wrap items-center justify-between gap-2 border-b border-[#C5A46D]/25 pb-3">
                    <div className="flex items-center gap-2">
                      <StarRow rating={review.rating} />
                      <span className="text-xs font-medium text-[#52524E]">
                        {review.relativeDate}
                      </span>
                    </div>

                    {review.stayContext && (
                      <span className="rounded-sm border border-[#C5A46D]/30 bg-white px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#8C6E3B]">
                        {review.stayContext}
                      </span>
                    )}
                  </div>

                  {/* Review Body */}
                  <div className="mt-4 flex-1">
                    <p className="text-sm leading-relaxed text-[#242424]/90">&ldquo;{shownText}&rdquo;</p>
                    {isLong && (
                      <button
                        type="button"
                        onClick={() => toggleExpand(review.id)}
                        className="mt-2 cursor-pointer text-xs font-semibold text-[#173D35] underline decoration-[#C5A46D] underline-offset-4 transition-colors hover:text-[#8C6E3B]"
                      >
                        {isExpanded ? 'Show less' : 'Read full review'}
                      </button>
                    )}
                  </div>

                  {/* Highlights & Sub-ratings Footer */}
                  {(review.highlights?.length || review.categoryRatings) && (
                    <div className="mt-5 border-t border-[#C5A46D]/25 pt-3.5">
                      {review.highlights && review.highlights.length > 0 && (
                        <div className="mb-2.5 flex flex-wrap gap-1.5">
                          {review.highlights.map((tag) => (
                            <span
                              key={tag}
                              className="rounded-sm bg-[#EFEBE0] px-2 py-0.5 text-[10px] font-medium text-[#173D35]"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>
                      )}

                      {review.categoryRatings && (
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-medium text-[#52524E]">
                          {review.categoryRatings.rooms !== undefined && (
                            <span>
                              Rooms:{' '}
                              <strong className="text-[#173D35]">
                                {review.categoryRatings.rooms}/5
                              </strong>
                            </span>
                          )}
                          {review.categoryRatings.service !== undefined && (
                            <span>
                              Service:{' '}
                              <strong className="text-[#173D35]">
                                {review.categoryRatings.service}/5
                              </strong>
                            </span>
                          )}
                          {review.categoryRatings.location !== undefined && (
                            <span>
                              Location:{' '}
                              <strong className="text-[#173D35]">
                                {review.categoryRatings.location}/5
                              </strong>
                            </span>
                          )}
                        </div>
                      )}
                    </div>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
