import { useState } from 'react';
import { ArrowRight, ChevronDown, ExternalLink, MessageCircle, Star } from 'lucide-react';
import { FAQ_ITEMS, SAMPLE_GOOGLE_REVIEWS, STUDIO } from '../data/atelier';

interface ReviewsAndFaqProps {
  onBookClick: () => void;
}

export function ReviewsAndFaq({ onBookClick }: ReviewsAndFaqProps) {
  const [openFaqId, setOpenFaqId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <>
      <section id="reviews" className="border-t border-gold/20 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
                Google Reviews
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                Trusted Across Tarneit &amp; Wyndham
              </h2>
              <p className="mt-2 text-xs text-ink-muted">
                Sample Google review showcase — ready to connect with your live Google Business
                Profile reviews.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-ivory px-4 py-2 text-xs font-semibold text-ink">
                <span className="flex items-center gap-0.5 text-gold" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  ))}
                </span>
                <span>Google Rating Preview</span>
              </div>
              <a
                href={STUDIO.googleReviewsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full border border-maroon/30 bg-ivory px-4 py-2 text-xs font-semibold text-maroon transition-colors hover:bg-maroon hover:text-ivory"
              >
                View on Google
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {SAMPLE_GOOGLE_REVIEWS.map((review) => (
              <article
                key={review.id}
                className="flex flex-col justify-between rounded-2xl border border-gold/25 bg-ivory p-6"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <div
                      className="flex items-center gap-0.5 text-gold"
                      aria-label={`${review.rating} out of 5 stars`}
                    >
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star key={idx} className="h-4 w-4 fill-current" aria-hidden="true" />
                      ))}
                    </div>
                    <span className="text-[11px] font-medium text-ink-muted">
                      {review.dateLabel}
                    </span>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-ink">“{review.quote}”</p>
                </div>

                <div className="mt-5 border-t border-gold/20 pt-4 text-xs">
                  <p className="font-semibold text-ink">
                    {review.reviewer} · <span className="text-ink-muted">{review.suburb}</span>
                  </p>
                  <p className="mt-0.5 text-[11px] font-medium tracking-wider text-maroon uppercase">
                    {review.service}
                  </p>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-gold/25 bg-ivory-deep p-5 sm:px-7">
            <p className="text-sm font-medium text-ink">
              Ready to book your own fitting in Tarneit?
            </p>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-6 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Book an Appointment
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      <section id="faq" className="border-t border-gold/20 bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
              Before You Visit
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
              Frequently Asked Questions
            </h2>
          </div>

          <div className="mt-8 space-y-3">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openFaqId === item.id;
              return (
                <div
                  key={item.id}
                  className="overflow-hidden rounded-2xl border border-gold/25 bg-cream"
                >
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left text-sm font-semibold text-ink hover:bg-ivory-deep/60 sm:px-6"
                  >
                    <span>{item.question}</span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-maroon transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div className="border-t border-gold/15 px-5 py-4 text-sm leading-relaxed text-ink-muted sm:px-6">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          <div className="mt-8 text-center">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-xs font-semibold tracking-wider text-ivory uppercase shadow-sm transition-colors hover:bg-maroon-deep"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              Ask a Question &amp; Book Fitting
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
