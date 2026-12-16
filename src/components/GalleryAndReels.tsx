import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUpRight, Film, Play, X } from 'lucide-react';
import { GALLERY_ITEMS, VIDEO_REELS, type MediaKey, type VideoReel } from '../data/atelier';

interface GalleryAndReelsProps {
  mediaMap: Record<MediaKey, string>;
  onSelectService: (serviceTitle: string) => void;
  onBookClick: () => void;
}

function isSafeVideoSrc(src?: string): src is string {
  return Boolean(src && /^(?:\.\/|\/|https:\/\/)/i.test(src.trim()));
}

export function GalleryAndReels({
  mediaMap,
  onSelectService,
  onBookClick,
}: GalleryAndReelsProps) {
  const [activeReel, setActiveReel] = useState<VideoReel | null>(null);

  useEffect(() => {
    if (!activeReel) {
      return;
    }
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setActiveReel(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeReel]);

  return (
    <>
      <section id="gallery" className="border-t border-gold/20 bg-cream py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
                Visual Showcase
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                Craftsmanship in Detail
              </h2>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-fit items-center gap-2 rounded-full bg-maroon px-6 py-3 text-xs font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
            >
              Book Similar Tailoring
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {GALLERY_ITEMS.map((item) => (
              <div
                key={item.id}
                className="group relative overflow-hidden rounded-3xl border border-gold/25 bg-ivory-deep"
              >
                <img
                  src={mediaMap[item.imageKey]}
                  alt={item.title}
                  className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="flex items-center justify-between gap-3 border-t border-gold/20 bg-ivory p-4">
                  <div>
                    <p className="text-[10px] font-semibold tracking-[0.16em] text-maroon uppercase">
                      {item.category}
                    </p>
                    <h3 className="font-display mt-0.5 text-base font-semibold text-ink">
                      {item.title}
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectService(item.serviceTarget)}
                    className="inline-flex shrink-0 items-center gap-1 rounded-full border border-maroon/25 bg-cream px-3 py-1.5 text-[11px] font-semibold text-maroon transition-colors hover:bg-maroon hover:text-ivory"
                    aria-label={`Request quote for ${item.title}`}
                  >
                    Quote
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="reels" className="border-t border-gold/20 bg-ivory-deep py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
                <Film className="h-3.5 w-3.5" aria-hidden="true" />
                Short Studio Reels
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ink sm:text-4xl">
                Craft in Motion
              </h2>
              <p className="mt-2 max-w-xl text-sm text-ink-muted">
                Short clips highlighting saree fall stitching, original denim hems, and 1-on-1
                fitting sessions.
              </p>
            </div>
            <button
              type="button"
              onClick={onBookClick}
              className="inline-flex w-fit items-center gap-2 rounded-full border border-maroon/30 bg-cream px-6 py-3 text-xs font-semibold tracking-wider text-maroon uppercase transition-colors hover:bg-maroon hover:text-ivory"
            >
              Book Your Fitting
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {VIDEO_REELS.map((reel) => (
              <article
                key={reel.id}
                className="flex flex-col overflow-hidden rounded-3xl border border-gold/30 bg-cream shadow-xs"
              >
                <button
                  type="button"
                  onClick={() => setActiveReel(reel)}
                  className="group relative aspect-[9/12] w-full overflow-hidden bg-maroon-deep text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-maroon"
                  aria-label={`Play reel: ${reel.title}`}
                >
                  <img
                    src={mediaMap[reel.posterKey]}
                    alt={reel.title}
                    className="h-full w-full object-cover opacity-90 transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/75 via-ink/20 to-transparent" />
                  <span className="absolute top-3 left-3 rounded-full bg-cream/95 px-3 py-1 text-[10px] font-semibold tracking-wider text-maroon uppercase">
                    {reel.category}
                  </span>
                  <span className="absolute top-3 right-3 rounded-full bg-ink/80 px-2.5 py-1 text-[11px] font-semibold text-ivory">
                    {reel.duration}
                  </span>

                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 text-maroon shadow-lg transition-transform group-hover:scale-110">
                      <Play className="ml-0.5 h-6 w-6 fill-current" aria-hidden="true" />
                    </span>
                  </span>

                  <div className="absolute inset-x-0 bottom-0 p-5 text-ivory">
                    <h3 className="font-display text-lg font-semibold leading-snug">{reel.title}</h3>
                    <p className="mt-1 text-xs text-gold-soft/90">{reel.caption}</p>
                  </div>
                </button>

                <div className="flex items-center justify-between gap-3 p-4">
                  <button
                    type="button"
                    onClick={() => setActiveReel(reel)}
                    className="text-xs font-semibold text-maroon hover:underline"
                  >
                    Watch Short Clip
                  </button>
                  <button
                    type="button"
                    onClick={() => onSelectService(reel.serviceTarget)}
                    className="inline-flex items-center gap-1 rounded-full bg-maroon px-4 py-2 text-[11px] font-semibold tracking-wider text-ivory uppercase transition-colors hover:bg-maroon-deep"
                  >
                    Book Service
                    <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {activeReel && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 p-4 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={activeReel.title}
          onClick={() => setActiveReel(null)}
        >
          <div
            className="w-full max-w-md overflow-hidden rounded-3xl border border-gold/35 bg-cream shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-gold/20 px-5 py-4">
              <div>
                <p className="text-[10px] font-semibold tracking-[0.16em] text-maroon uppercase">
                  {activeReel.category} · {activeReel.duration}
                </p>
                <h3 className="font-display text-lg font-semibold text-ink">{activeReel.title}</h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-ivory text-ink hover:bg-ivory-deep"
                aria-label="Close video preview"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="bg-ink">
              {isSafeVideoSrc(activeReel.videoSrc) ? (
                <video
                  src={activeReel.videoSrc}
                  poster={mediaMap[activeReel.posterKey]}
                  controls
                  autoPlay
                  playsInline
                  className="aspect-[9/12] w-full object-cover"
                />
              ) : (
                <div className="relative aspect-[9/12] w-full overflow-hidden">
                  <img
                    src={mediaMap[activeReel.posterKey]}
                    alt={activeReel.title}
                    className="h-full w-full object-cover opacity-85"
                  />
                  <div className="absolute inset-x-4 bottom-4 rounded-2xl border border-gold/35 bg-cream/95 p-4 text-xs text-ink shadow-lg">
                    <p className="font-semibold text-maroon">Short Video Slot Ready</p>
                    <p className="mt-1 text-ink-muted">
                      {activeReel.caption} Add your studio MP4 clip in{' '}
                      <code className="rounded bg-ivory-deep px-1 py-0.5 text-[11px]">
                        public/videos/
                      </code>{' '}
                      to stream inline here.
                    </p>
                  </div>
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3 p-4">
              <button
                type="button"
                onClick={() => setActiveReel(null)}
                className="text-xs font-semibold text-ink-muted hover:text-ink"
              >
                Close
              </button>
              <button
                type="button"
                onClick={() => {
                  const target = activeReel.serviceTarget;
                  setActiveReel(null);
                  onSelectService(target);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase hover:bg-maroon-deep"
              >
                Book This Service
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
