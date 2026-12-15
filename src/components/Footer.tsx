import { STUDIO } from '../data/atelier';

export function Footer() {
  const year = new Date().getFullYear();

  const jumpTo = (id: string) => {
    if (id === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-maroon-deep text-ivory">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-3">
        <div>
          <p className="font-display text-xl font-semibold text-ivory">{STUDIO.fullTitle}</p>
          <p className="mt-2 max-w-xs text-xs leading-relaxed text-gold-soft/80">
            Over 15 years of bespoke tailoring and alterations—specialising in Indian, Punjabi, and
            Pakistani attire alongside everyday wardrobe care.
          </p>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Explore</p>
          <ul className="mt-3 space-y-2 text-xs text-gold-soft/90">
            <li>
              <button type="button" onClick={() => jumpTo('top')} className="hover:text-ivory">
                Home
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpTo('services')} className="hover:text-ivory">
                Services
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpTo('process')} className="hover:text-ivory">
                How It Works
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpTo('about')} className="hover:text-ivory">
                About Us
              </button>
            </li>
            <li>
              <button type="button" onClick={() => jumpTo('contact')} className="hover:text-ivory">
                Book an Appointment
              </button>
            </li>
          </ul>
        </div>

        <div>
          <p className="text-xs font-semibold tracking-[0.18em] text-gold uppercase">Studio</p>
          <ul className="mt-3 space-y-2 text-xs text-gold-soft/90">
            <li>
              {STUDIO.addressLine}, {STUDIO.suburbState}
            </li>
            <li>
              <a href={STUDIO.phoneHref} className="hover:text-ivory">
                {STUDIO.phoneDisplay}
              </a>
            </li>
            <li>
              <a href={STUDIO.emailHref} className="hover:text-ivory">
                {STUDIO.email}
              </a>
            </li>
            <li>{STUDIO.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-gold/20 px-4 py-4 text-center text-[11px] text-gold-soft/75 sm:px-6">
        © {year} {STUDIO.fullTitle}. All rights reserved.
      </div>
    </footer>
  );
}
