import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { CARE_PROMISES, PROCESS_STEPS, STUDIO } from '../data/atelier';

interface ProcessAndAboutProps {
  aboutImage: string;
  processImage: string;
  onBookClick: () => void;
}

export function ProcessAndAbout({
  aboutImage,
  processImage,
  onBookClick,
}: ProcessAndAboutProps) {
  return (
    <>
      <section id="process" className="border-y border-gold/20 bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
                Simple &amp; Personal
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                How Your Fitting Works
              </h2>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Reserve Your Fitting Slot
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-10 grid items-center gap-8 lg:grid-cols-12">
            <div className="overflow-hidden rounded-3xl border border-gold/30 bg-ivory-deep lg:col-span-5">
              <img
                src={processImage}
                alt="Tailor pinning a formal dress hem during a fitting consultation"
                className="aspect-[4/3] w-full object-cover"
                loading="lazy"
              />
            </div>

            <div className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {PROCESS_STEPS.map((item) => (
                <div
                  key={item.step}
                  className="rounded-2xl border border-gold/25 bg-ivory p-5"
                >
                  <span className="font-display inline-flex h-9 w-9 items-center justify-center rounded-full bg-maroon text-sm font-semibold text-gold-soft">
                    {item.step}
                  </span>
                  <h3 className="font-display mt-3.5 text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-ink-muted">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {CARE_PROMISES.map((promise) => (
              <div
                key={promise.title}
                className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-ivory-deep/70 p-4"
              >
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-maroon"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-xs font-semibold text-ink">{promise.title}</h3>
                  <p className="mt-1 text-[11px] leading-relaxed text-ink-muted">
                    {promise.detail}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="atelier-weave bg-ivory-deep py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-14">
          <div className="relative mx-auto w-full max-w-md lg:col-span-5 lg:max-w-none">
            <div className="overflow-hidden rounded-t-[8rem] rounded-b-3xl border border-gold/35 bg-cream shadow-lg">
              <img
                src={aboutImage}
                alt="Hand-finished silk saree border and precision tailoring tools at Siri Alterations"
                className="aspect-[4/5] w-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/40 bg-maroon px-4 py-2 text-xs font-semibold tracking-wider text-gold-soft uppercase shadow-md sm:absolute sm:top-6 sm:-right-4 sm:mt-0">
              {STUDIO.experienceYears} in Tailoring
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
              About {STUDIO.fullTitle}
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
              Craftsmanship Rooted in{' '}
              <span className="italic font-normal text-maroon">Care &amp; Fit</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              With over 15 years of experience in Tarneit, Siri Alterations blends specialised
              Indian, Punjabi, and Pakistani tailoring—saree falls, custom blouses, Chudidhars, and
              salwar suits—with everyday alterations and bespoke dressmaking.
            </p>

            <div className="mt-6 grid gap-3 sm:grid-cols-3">
              <div className="rounded-2xl border border-gold/25 bg-cream p-4">
                <p className="font-display text-2xl font-semibold text-maroon">15+ Yrs</p>
                <p className="mt-1 text-xs text-ink-muted">Hands-on tailoring craft</p>
              </div>
              <div className="rounded-2xl border border-gold/25 bg-cream p-4">
                <p className="font-display text-2xl font-semibold text-maroon">Mon–Sat</p>
                <p className="mt-1 text-xs text-ink-muted">9 AM – 6 PM in Tarneit</p>
              </div>
              <div className="rounded-2xl border border-gold/25 bg-cream p-4">
                <p className="font-display text-2xl font-semibold text-maroon">1-on-1</p>
                <p className="mt-1 text-xs text-ink-muted">Personal pinning &amp; fit check</p>
              </div>
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="mt-7 inline-flex items-center gap-2 rounded-full bg-maroon px-7 py-3.5 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Schedule Your Fitting
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
