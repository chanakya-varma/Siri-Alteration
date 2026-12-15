import { useState } from 'react';
import { ArrowUpRight, Check, Scissors } from 'lucide-react';
import {
  MARQUEE_ITEMS,
  SERVICES,
  SERVICE_CATEGORIES,
  type ServiceCategoryId,
} from '../data/atelier';

interface ServicesSectionProps {
  traditionalImage: string;
  fittingImage: string;
  onSelectService: (serviceTitle: string) => void;
}

export function ServicesSection({
  traditionalImage,
  fittingImage,
  onSelectService,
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
            <p className="max-w-md text-sm leading-relaxed text-ink-muted">
              Select a category below to explore our traditional South Asian tailoring, everyday
              alterations, and custom garment services.
            </p>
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
            <span>Quotes confirmed in person after garment inspection</span>
          </div>

          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visibleServices.map((service) => (
              <article
                key={service.id}
                className="flex flex-col justify-between rounded-2xl border border-gold/25 bg-cream p-6 shadow-xs transition-shadow hover:shadow-md"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-ivory-deep px-3 py-1 text-[11px] font-semibold tracking-wider text-maroon uppercase">
                      <Scissors className="h-3 w-3" aria-hidden="true" />
                      {service.subtitle}
                    </span>
                    {service.featured && (
                      <span className="text-[10px] font-semibold tracking-[0.15em] text-gold uppercase">
                        Signature
                      </span>
                    )}
                  </div>

                  <h3 className="font-display mt-4 text-xl font-semibold text-ink">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                    {service.description}
                  </p>

                  <ul className="mt-4 space-y-1.5 border-t border-gold/15 pt-4">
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

                <button
                  type="button"
                  onClick={() => onSelectService(service.title)}
                  className="mt-6 inline-flex w-full items-center justify-center gap-1.5 rounded-full border border-maroon/25 bg-ivory px-4 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase transition-colors hover:bg-maroon hover:text-ivory"
                >
                  Request Fitting Quote
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </article>
            ))}
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            <div className="overflow-hidden rounded-3xl border border-gold/25 bg-cream">
              <img
                src={traditionalImage}
                alt="Traditional maroon and gold zari silk saree and tailored blouse craftsmanship"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-maroon uppercase">
                  Cultural Craftsmanship
                </p>
                <h3 className="font-display mt-1.5 text-xl font-semibold text-ink">
                  Dedicated to Indian, Punjabi &amp; Pakistani Attire
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  From crisp saree falls and custom blouse necklines to fitted Chudidhars and
                  salwar suits, delicate fabrics and embroidery are handled with patience.
                </p>
              </div>
            </div>

            <div className="overflow-hidden rounded-3xl border border-gold/25 bg-cream">
              <img
                src={fittingImage}
                alt="Tailored jacket and trousers fitted cleanly on a linen dress form"
                className="aspect-[16/10] w-full object-cover"
                loading="lazy"
              />
              <div className="p-6">
                <p className="text-[11px] font-semibold tracking-[0.16em] text-maroon uppercase">
                  Everyday &amp; Formal Precision
                </p>
                <h3 className="font-display mt-1.5 text-xl font-semibold text-ink">
                  Tailored Suits, Dresses &amp; Daily Wardrobe Fixes
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  Whether it is shortening work trousers, adjusting blazer sleeves, or crafting a
                  custom occasion dress, every seam is finished to look original.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
