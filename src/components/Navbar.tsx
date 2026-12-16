import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { STUDIO } from '../data/atelier';

const NAV_LINKS = [
  { id: 'services', label: 'Services' },
  { id: 'gallery', label: 'Gallery & Reels' },
  { id: 'process', label: 'Process' },
  { id: 'reviews', label: 'Reviews' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const navigateTo = (sectionId: string) => {
    setMobileOpen(false);
    if (sectionId === 'top') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40">
      <div className="bg-maroon px-4 py-2 text-center text-[11px] font-medium tracking-[0.16em] text-gold-soft uppercase sm:text-xs">
        {STUDIO.hours} · {STUDIO.addressLine}, {STUDIO.suburbState}
      </div>

      <div className="border-b border-gold/25 bg-ivory/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 py-3.5 sm:px-6">
          <button
            type="button"
            onClick={() => navigateTo('top')}
            className="flex items-center gap-3 rounded-lg text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
            aria-label="Back to top"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-maroon text-gold-soft shadow-sm">
              <svg viewBox="0 0 32 32" className="h-5 w-5" fill="none" aria-hidden="true">
                <path
                  d="M9 23L23 9M23 9C24 8 25.5 8 26 8.5C26.5 9 26.5 10.5 25.5 11.5L11.5 25.5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                />
                <path
                  d="M8 12C12 10 17 13 16 18C15 22 20 24 24 21"
                  stroke="#C5A064"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                />
              </svg>
            </span>
            <span>
              <span className="font-display block text-lg font-semibold leading-tight text-ink sm:text-xl">
                {STUDIO.brand}
              </span>
              <span className="block text-[11px] font-medium tracking-[0.18em] text-ink-muted uppercase">
                Tarneit · 15+ Yrs Craft
              </span>
            </span>
          </button>

          <nav className="hidden items-center gap-5 lg:flex" aria-label="Primary navigation">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                type="button"
                onClick={() => navigateTo(link.id)}
                className="text-xs font-semibold tracking-[0.13em] text-ink/80 uppercase transition-colors hover:text-maroon"
              >
                {link.label}
              </button>
            ))}
          </nav>

          <div className="hidden items-center gap-3 lg:flex">
            <a
              href={STUDIO.phoneHref}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-maroon hover:text-maroon-deep"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              {STUDIO.phoneDisplay}
            </a>
            <button
              type="button"
              onClick={() => navigateTo('contact')}
              className="rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Book Fitting
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-cream text-ink lg:hidden"
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        {mobileOpen && (
          <div className="border-t border-gold/20 bg-cream px-4 py-4 lg:hidden">
            <div className="flex flex-col gap-2">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => navigateTo(link.id)}
                  className="rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-ink hover:bg-ivory-deep"
                >
                  {link.label}
                </button>
              ))}
              <div className="mt-2 flex flex-col gap-2 border-t border-gold/20 pt-3">
                <a
                  href={STUDIO.phoneHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-maroon/25 px-4 py-2.5 text-sm font-semibold text-maroon"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call {STUDIO.phoneDisplay}
                </a>
                <button
                  type="button"
                  onClick={() => navigateTo('contact')}
                  className="rounded-full bg-maroon px-4 py-2.5 text-sm font-semibold text-ivory"
                >
                  Book an Appointment
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}
