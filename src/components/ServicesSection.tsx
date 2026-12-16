import { useState } from 'react';
import { ArrowRight, ArrowUpRight, Check, Scissors } from 'lucide-react';
import {
  MARQUEE_ITEMS,
  SERVICES,
  SERVICE_CATEGORIES,
  type MediaKey,
  type ServiceCategoryId,
} from '../data/atelier';

interface ServicesSectionProps {
  mediaMap: Record<MediaKey, string>;
  onSelectService: (serviceTitle: string) => void;
  onBookClick: () => void;
}

export function ServicesSection({
  mediaMap,
  onSelectService,
  onBookClick,
}: ServicesSectionProps) {
  const [activeCategory, setActiveCategory] = useState<ServiceCategoryId>('all');

  const visibleServices =
    activeCategory === 'all'
      ? SERVICES
      : SERVICES.filter((item) => item.category === activeCategory);

  const marqueeLoop = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS];

  return (
    <>
      <div
        className="overflow-hidden border-y border-gold/30 bg-maroon py-3 text-gold-soft"
        aria-label="Studio specialties highlight"
      >
        <div className="animate-marquee items-center gap-8 text-xs font-semibold tracking-[0.18em] uppercase">
          {marqueeLoop.map((item, idx) => (
            <span key={`${item}-${idx}`} className="inline-flex items-center gap-8 whitespace-nowrap">
              <span>{item}</span>
              <span className="text-gold" aria-hidden="true">
                ✦
              </span>
            </span>
          ))}
        </div>
      </div>

      <section id="services" className="bg-ivory py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
                Our Craft &amp; Services
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                Tailored Around Your Wardrobe
              </h2>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-maroon/30 bg-cream px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase transition-colors hover:bg-maroon hover:text-ivory"
            >
              Book a Fitting
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div
            className="mt-8 grid grid-cols-2 gap-3 lg:grid-cols-4"
            role="tablist"
            aria-label="Service categories"
          >
            {SERVICE_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveCategory(category.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    isSelected
                      ? 'border-maroon bg-maroon text-ivory shadow-sm'
                      : 'border-gold/30 bg-cream text-ink hover:border-maroon/40 hover:bg-ivory-deep'
                  }`}
                >
                  <span className="block text-sm font-semibold">{category.label}</span>
                  <span
                    className={`mt-1 block text-xs ${
                      isSelected ? 'text-gold-soft' : 'text-ink-muted'
                    }`}
                  >
                    {category.caption}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between text-xs font-medium text-ink-muted">
            <span>
              Showing {visibleServices.length}{' '}
              {visibleServices.length === 1 ? 'service' : 'services'}
            </span>
            <span>In-person pinning &amp; upfront quote</span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between overflow-hidden rounded-2xl border border-gold/25 bg-cream shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-ivory-deep">
                    <img
                      src={mediaMap[service.imageKey]}
                      alt={service.title}
                      className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                      loading="lazy"
                    />
                    <span className="absolute top-3 left-3 inline-flex items-center gap-1.5 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold tracking-wider text-maroon uppercase shadow-xs">
                      <Scissors className="h-3 w-3" aria-hidden="true" />
                      {service.subtitle}
                    </span>
                    {service.featured && (
                      <span className="absolute top-3 right-3 rounded-full bg-maroon px-2.5 py-1 text-[10px] font-semibold tracking-[0.14em] text-gold-soft uppercase">
                        Signature
                      </span>
                    )}
                  </div>

                  <div className="p-5 pb-0">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                      {service.description}
                    </p>
                    <ul className="mt-3.5 space-y-1.5 border-t border-gold/15 pt-3.5">
                      {service.highlights.map((point) => (
                        <li
                          key={point}
                          className="flex items-center gap-2 text-xs font-medium text-ink/85"
                        >
                          <Check className="h-3.5 w-3.5 shrink-0 text-maroon" aria-hidden="true" />
                          {point}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="p-5">
                  <button
                    type="button"
                    onClick={() => onSelectService(service.title)}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-maroon/25 bg-ivory px-4 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase transition-colors hover:bg-maroon hover:text-ivory"
                  >
                    Request Fitting Quote
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-10 flex flex-col items-start justify-between gap-4 rounded-3xl border border-gold/30 bg-ivory-deep p-6 sm:flex-row sm:items-center sm:p-8">
            <div>
              <p className="font-display text-xl font-semibold text-ink">
                Have multiple garments or an urgent family event?
              </p>
              <p className="mt-1 text-sm text-ink-muted">
                Send your list or attach a photo on WhatsApp for quick fitting guidance.
              </p>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Get a Quick Quote
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
