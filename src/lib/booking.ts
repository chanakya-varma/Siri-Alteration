export interface BookingInput {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
}

export type BookingErrors = Partial<Record<keyof BookingInput, string>>;

export type ValidationResult =
  | { ok: true; data: BookingInput }
  | { ok: false; errors: BookingErrors };

const CONTROL_CHARS_RE = /[\u0000-\u001F\u007F]/g;
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function sanitizeSingleLine(value: string, maxLength = 120): string {
  return value.replace(CONTROL_CHARS_RE, ' ').replace(/\s+/g, ' ').trim().slice(0, maxLength);
}

export function sanitizeMultiline(value: string, maxLength = 600): string {
  return value
    .replace(/\r\n/g, '\n')
    .replace(/[\u0000-\u0009\u000B-\u001F\u007F]/g, ' ')
    .trim()
    .slice(0, maxLength);
}

export function validateBookingInput(raw: BookingInput): ValidationResult {
  const data: BookingInput = {
    name: sanitizeSingleLine(raw.name, 80),
    phone: sanitizeSingleLine(raw.phone, 24),
    email: sanitizeSingleLine(raw.email, 120),
    service: sanitizeSingleLine(raw.service, 100),
    message: sanitizeMultiline(raw.message, 600),
  };

  const errors: BookingErrors = {};

  if (data.name.length < 2) {
    errors.name = 'Please enter your full name.';
  }

  const digitCount = data.phone.replace(/\D/g, '').length;
  if (digitCount < 8 || digitCount > 15) {
    errors.phone = 'Please enter a valid phone number (8–15 digits).';
  }

  if (!EMAIL_RE.test(data.email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!data.service) {
    errors.service = 'Please select a service.';
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors };
  }

  return { ok: true, data };
}

export function buildInquiryText(data: BookingInput): string {
  const lines = [
    'Hello Siri Alterations Tarneit, I would like to book an appointment:',
    `Name: ${data.name}`,
    `Phone: ${data.phone}`,
    `Email: ${data.email}`,
    `Service: ${data.service}`,
  ];

  if (data.message) {
    lines.push(`Notes: ${data.message}`);
  }

  return lines.join('\n');
}

export function buildWhatsAppUrl(phoneDigits: string, data: BookingInput): string {
  const digits = phoneDigits.replace(/\D/g, '');
  if (digits.length < 8) {
    throw new Error('Invalid destination WhatsApp number.');
  }
  const params = new URLSearchParams({
    phone: digits,
    text: buildInquiryText(data),
  });
  return `https://api.whatsapp.com/send?${params.toString()}`;
}

export function buildMailtoUrl(recipientEmail: string, data: BookingInput): string {
  const cleanRecipient = sanitizeSingleLine(recipientEmail, 120);
  if (!EMAIL_RE.test(cleanRecipient)) {
    throw new Error('Invalid recipient email.');
  }
  const subject = encodeURIComponent(`Appointment Inquiry: ${data.service} — ${data.name}`);
  const body = encodeURIComponent(buildInquiryText(data));
  return `mailto:${cleanRecipient}?subject=${subject}&body=${body}`;
}

export function isSafeHref(url: string): boolean {
  return /^(https:\/\/|tel:|mailto:|#)/i.test(url.trim());
}
