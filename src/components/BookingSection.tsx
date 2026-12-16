import { useEffect, useState, type FormEvent } from 'react';
import {
  Check,
  Clock,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from 'lucide-react';
import { SERVICES, STUDIO } from '../data/atelier';
import {
  buildInquiryText,
  buildMailtoUrl,
  buildWhatsAppUrl,
  isSafeHref,
  validateBookingInput,
  type BookingErrors,
  type BookingInput,
} from '../lib/booking';

interface BookingSectionProps {
  selectedService: string;
}

const DEFAULT_SERVICE = SERVICES[0].title;

export function BookingSection({ selectedService }: BookingSectionProps) {
  const [form, setForm] = useState<BookingInput>({
    name: '',
    phone: '',
    email: '',
    service: selectedService || DEFAULT_SERVICE,
    message: '',
  });
  const [errors, setErrors] = useState<BookingErrors>({});
  const [submitted, setSubmitted] = useState<BookingInput | null>(null);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (selectedService) {
      setForm((prev) => ({ ...prev, service: selectedService }));
      setSubmitted(null);
    }
  }, [selectedService]);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const validation = validateBookingInput(form);
    if (!validation.ok) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setSubmitted(validation.data);
  };

  const handleCopy = async () => {
    if (!submitted || !navigator.clipboard) {
      return;
    }
    try {
      await navigator.clipboard.writeText(buildInquiryText(submitted));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard may be unavailable in restricted contexts; email and WhatsApp links remain active.
    }
  };

  const whatsappUrl = submitted ? buildWhatsAppUrl(STUDIO.whatsappDigits, submitted) : '';
  const mailtoUrl = submitted ? buildMailtoUrl(STUDIO.email, submitted) : '';

  return (
    <section id="contact" className="bg-ivory py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="flex flex-col justify-between rounded-3xl bg-maroon p-7 text-ivory shadow-lg sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-semibold tracking-[0.2em] text-gold-soft uppercase">
                Visit Our Studio
              </p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-ivory sm:text-4xl">
                Tarneit Atelier &amp; Contact
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-gold-soft/90">
                Drop in during studio hours or book a personal fitting slot ahead of time so we can
                set aside time for your garments.
              </p>

              <dl className="mt-8 space-y-5 text-sm">
                <div className="flex items-start gap-3.5">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-gold-soft uppercase">
                      Address
                    </dt>
                    <dd className="mt-0.5 text-ivory">
                      {STUDIO.addressLine}, {STUDIO.suburbState}
                    </dd>
                    <a
                      href={STUDIO.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1.5 inline-flex items-center gap-1 text-xs font-semibold text-gold underline-offset-4 hover:underline"
                    >
                      Open in Google Maps
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Phone className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-gold-soft uppercase">
                      Phone &amp; WhatsApp
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={STUDIO.phoneHref}
                        className="font-medium text-ivory underline-offset-4 hover:underline"
                      >
                        {STUDIO.phoneDisplay}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Mail className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-gold-soft uppercase">
                      Email
                    </dt>
                    <dd className="mt-0.5">
                      <a
                        href={STUDIO.emailHref}
                        className="font-medium text-ivory underline-offset-4 hover:underline"
                      >
                        {STUDIO.email}
                      </a>
                    </dd>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <Clock className="mt-0.5 h-5 w-5 shrink-0 text-gold" aria-hidden="true" />
                  <div>
                    <dt className="text-xs font-semibold tracking-wider text-gold-soft uppercase">
                      Opening Hours
                    </dt>
                    <dd className="mt-0.5 text-ivory">{STUDIO.hours}</dd>
                    <dd className="text-xs text-gold-soft/80">{STUDIO.closedDay}</dd>
                  </div>
                </div>
              </dl>
            </div>

            <div className="mt-8 border-t border-gold/25 pt-5 text-xs text-gold-soft/85">
              <p className="font-semibold text-gold-soft uppercase tracking-wider">
                Serving Melbourne&apos;s West
              </p>
              <p className="mt-1 leading-relaxed">{STUDIO.servedSuburbs.join(' · ')}</p>
            </div>
          </div>

          <div className="rounded-3xl border border-gold/30 bg-cream p-7 shadow-sm sm:p-10 lg:col-span-7">
            <p className="text-xs font-semibold tracking-[0.2em] text-maroon uppercase">
              Book an Appointment
            </p>
            <h3 className="font-display mt-2 text-2xl font-semibold text-ink sm:text-3xl">
              Request a Fitting or Quote
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Send your details directly to our studio via WhatsApp (you can also attach garment
              photos in WhatsApp), or use the email option after submitting.
            </p>

            {submitted ? (
              <div
                className="mt-6 rounded-2xl border border-gold/40 bg-ivory p-6"
                role="status"
                aria-live="polite"
              >
                <div className="flex items-center gap-2 text-maroon">
                  <Check className="h-5 w-5" aria-hidden="true" />
                  <h4 className="font-display text-lg font-semibold">Inquiry Prepared</h4>
                </div>
                <p className="mt-2 text-sm text-ink-muted">
                  Your inquiry for <span className="font-semibold text-ink">{submitted.service}</span>{' '}
                  is ready. Choose how you would like to send it to our studio:
                </p>

                <pre className="mt-4 overflow-x-auto rounded-xl border border-gold/25 bg-cream p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-ink">
                  {buildInquiryText(submitted)}
                </pre>

                <div className="mt-5 flex flex-wrap gap-3">
                  {isSafeHref(whatsappUrl) && (
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-full bg-maroon px-5 py-2.5 text-xs font-semibold tracking-wider text-ivory uppercase hover:bg-maroon-deep"
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      Send via WhatsApp
                    </a>
                  )}
                  {isSafeHref(mailtoUrl) && (
                    <a
                      href={mailtoUrl}
                      className="inline-flex items-center gap-2 rounded-full border border-maroon/30 bg-cream px-5 py-2.5 text-xs font-semibold tracking-wider text-maroon uppercase hover:bg-ivory-deep"
                    >
                      <Mail className="h-4 w-4" aria-hidden="true" />
                      Send via Email
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-cream px-4 py-2.5 text-xs font-semibold text-ink hover:bg-ivory-deep"
                  >
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    {copied ? 'Copied' : 'Copy Details'}
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(null)}
                  className="mt-5 text-xs font-semibold text-maroon underline underline-offset-4"
                >
                  Edit or start another inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      Full Name *
                    </label>
                    <input
                      id="booking-name"
                      name="name"
                      type="text"
                      autoComplete="name"
                      required
                      value={form.name}
                      onChange={(e) => setForm((p) => ({ ...p, name: e.target.value }))}
                      aria-invalid={Boolean(errors.name)}
                      placeholder="e.g. Priya Sharma"
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:ring-2 focus:ring-maroon/15 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1 text-xs font-medium text-maroon">{errors.name}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      Phone / WhatsApp *
                    </label>
                    <input
                      id="booking-phone"
                      name="phone"
                      type="tel"
                      autoComplete="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm((p) => ({ ...p, phone: e.target.value }))}
                      aria-invalid={Boolean(errors.phone)}
                      placeholder="e.g. 0415 120 175"
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:ring-2 focus:ring-maroon/15 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1 text-xs font-medium text-maroon">{errors.phone}</p>
                    )}
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      Email *
                    </label>
                    <input
                      id="booking-email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm((p) => ({ ...p, email: e.target.value }))}
                      aria-invalid={Boolean(errors.email)}
                      placeholder="you@example.com"
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:ring-2 focus:ring-maroon/15 focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1 text-xs font-medium text-maroon">{errors.email}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="booking-service"
                      className="block text-xs font-semibold tracking-wider text-ink uppercase"
                    >
                      Service Needed *
                    </label>
                    <select
                      id="booking-service"
                      name="service"
                      value={form.service}
                      onChange={(e) => setForm((p) => ({ ...p, service: e.target.value }))}
                      aria-invalid={Boolean(errors.service)}
                      className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink focus:border-maroon focus:ring-2 focus:ring-maroon/15 focus:outline-none"
                    >
                      {SERVICES.map((item) => (
                        <option key={item.id} value={item.title}>
                          {item.title}
                        </option>
                      ))}
                      <option value="Other Tailoring / Alteration">
                        Other Tailoring / Alteration
                      </option>
                    </select>
                    {errors.service && (
                      <p className="mt-1 text-xs font-medium text-maroon">{errors.service}</p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="booking-message"
                    className="block text-xs font-semibold tracking-wider text-ink uppercase"
                  >
                    Garment Notes &amp; Preferred Day (Optional)
                  </label>
                  <textarea
                    id="booking-message"
                    name="message"
                    rows={3}
                    value={form.message}
                    onChange={(e) => setForm((p) => ({ ...p, message: e.target.value }))}
                    placeholder="Share garment count, event date, or preferred fitting time..."
                    className="mt-1.5 w-full rounded-xl border border-gold/35 bg-ivory px-4 py-3 text-sm text-ink placeholder:text-ink-muted/60 focus:border-maroon focus:ring-2 focus:ring-maroon/15 focus:outline-none"
                  />
                </div>

                <div className="flex flex-col gap-2 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-maroon px-8 py-3.5 text-xs font-semibold tracking-wider text-ivory uppercase shadow-sm transition-colors hover:bg-maroon-deep"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    Prepare Booking Message
                  </button>
                  <span className="text-xs text-ink-muted">
                    Choose WhatsApp or Email on the next step.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
