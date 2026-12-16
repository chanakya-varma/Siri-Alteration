import { ArrowRight, Clock, MapPin, Sparkles } from 'lucide-react';
import { STUDIO } from '../data/atelier';

interface HeroProps {
  heroImage: string;
  accentImage: string;
  onBookClick: () => void;
  onExploreClick: () => void;
}

export function Hero({ heroImage, accentImage, onBookClick, onExploreClick }: HeroProps) {
  return (
    <section className="relative overflow-hidden bg-ivory pt-8 pb-16 sm:pt-12 sm:pb-24">
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream px-3.5 py-1.5 text-[11px] font-semibold tracking-[0.16em] text-maroon uppercase">
            <Sparkles className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
            Tarneit, Victoria · {STUDIO.experienceYears} Experience
          </div>

          <h1 className="font-display mt-5 text-4xl leading-[1.06] font-semibold tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]">
            Tailoring Crafted for{' '}
            <span className="italic font-normal text-maroon">Fit, Tradition</span> &amp; Everyday
            Ease.
          </h1>

          <p className="mt-4 max-w-lg text-base leading-relaxed text-ink-muted">
            Indian, Punjabi &amp; Pakistani attire—saree falls, blouses, Chudidhars, and salwar
            suits—alongside everyday hems, sleeves, and custom dressmaking.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-3.5">
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-sm font-semibold tracking-wide text-ivory shadow-sm transition-colors hover:bg-maroon-deep"
            >
              Book an Appointment
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={onExploreClick}
              className="inline-flex items-center gap-2 rounded-full border border-maroon/30 bg-cream px-7 py-3.5 text-sm font-semibold tracking-wide text-maroon transition-colors hover:border-maroon hover:bg-ivory-deep"
            >
              Explore Services
            </button>
          </div>

          <dl className="mt-9 grid grid-cols-3 gap-4 border-t border-gold/25 pt-5">
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.15em] text-ink-muted uppercase">
                Specialty
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                Ethnic &amp; Bridal Wear
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.15em] text-ink-muted uppercase">
                Everyday
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                Hems, Waists &amp; Suits
              </dd>
            </div>
            <div>
              <dt className="text-[10px] font-semibold tracking-[0.15em] text-ink-muted uppercase">
                Fittings
              </dt>
              <dd className="mt-1 text-xs font-semibold text-ink sm:text-sm">
                1-on-1 Consultations
              </dd>
            </div>
          </dl>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:col-span-6 lg:max-w-none">
          <div className="relative overflow-hidden rounded-t-[9rem] rounded-b-3xl border border-gold/35 bg-ivory-deep shadow-lg">
            <img
              src={heroImage}
              alt="Siri Alterations Tarneit tailoring atelier table with silk fabrics and brass shears"
              className="aspect-[4/5] w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="hidden overflow-hidden rounded-2xl border-2 border-cream bg-cream shadow-xl sm:absolute sm:top-8 sm:-right-4 sm:block sm:w-36">
            <img
              src={accentImage}
              alt="Maroon and gold zari silk saree and custom blouse detail"
              className="aspect-square w-full object-cover"
              loading="eager"
            />
          </div>

          <div className="mt-4 rounded-2xl border border-gold/30 bg-cream/95 p-4 shadow-md backdrop-blur-sm sm:absolute sm:-bottom-5 sm:-left-6 sm:mt-0 sm:max-w-xs">
            <div className="flex items-start gap-3">
              <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-maroon/10 text-maroon">
                <MapPin className="h-4 w-4" aria-hidden="true" />
              </span>
              <div className="text-xs leading-relaxed">
                <p className="font-semibold text-ink">
                  {STUDIO.addressLine}, {STUDIO.suburbState}
                </p>
                <p className="mt-0.5 flex items-center gap-1.5 text-ink-muted">
                  <Clock className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                  {STUDIO.hours}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
