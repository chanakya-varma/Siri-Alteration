import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS, STUDIO, TRUST_PILLARS } from '../data/atelier';

interface ProcessAndAboutProps {
  aboutImage: string;
  onBookClick: () => void;
}

export function ProcessAndAbout({ aboutImage, onBookClick }: ProcessAndAboutProps) {
  return (
    <>
      <section id="process" className="border-y border-gold/20 bg-cream py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="text-center">
            <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
              Simple &amp; Personal
            </p>
            <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
              How Your Fitting Works
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-gold/25 bg-ivory p-6 sm:p-7"
              >
                <span className="font-display inline-flex h-10 w-10 items-center justify-center rounded-full bg-maroon text-sm font-semibold text-gold-soft">
                  {item.step}
                </span>
                <h3 className="font-display mt-4 text-xl font-semibold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.description}</p>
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
              Skilled Craftsmanship Rooted in{' '}
              <span className="italic font-normal text-maroon">Care &amp; Fit</span>
            </h2>
            <p className="mt-4 text-base leading-relaxed text-ink-muted">
              With more than 15 years of experience, Siri Alterations specialises in premium
              tailoring and alterations in Tarneit—dedicated to both traditional Indian, Punjabi,
              and Pakistani attire and everyday wardrobe essentials.
            </p>
            <p className="mt-3 text-base leading-relaxed text-ink-muted">
              Whether you are preparing a saree fall and blouse for a family celebration, refining
              a salwar suit or Chudidhar, or adjusting trousers, sleeves, and waists for work, every
              garment receives personalised consultation and careful stitching.
            </p>

            <div className="mt-7 space-y-4">
              {TRUST_PILLARS.map((pillar) => (
                <div
                  key={pillar.title}
                  className="flex items-start gap-3 rounded-2xl border border-gold/25 bg-cream/90 p-4"
                >
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-maroon"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="text-sm font-semibold text-ink">{pillar.title}</h3>
                    <p className="mt-1 text-xs leading-relaxed text-ink-muted">{pillar.detail}</p>
                  </div>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={onBookClick}
              className="mt-7 rounded-full bg-maroon px-7 py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Schedule Your Fitting
            </button>
          </div>
        </div>
      </section>
    </>
  );
}
