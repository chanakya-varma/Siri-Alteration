import assert from 'node:assert/strict';
import test from 'node:test';
import {
  buildInquiryText,
  buildMailtoUrl,
  buildWhatsAppUrl,
  isSafeHref,
  validateBookingInput,
} from './booking.ts';

test('validateBookingInput accepts clean inquiry data and strips control characters', () => {
  const result = validateBookingInput({
    name: '  Ananya\u0007 Sharma ',
    phone: '+61 415 120 175',
    email: 'ananya@example.com',
    service: 'Blouse Stitching & Adjustments',
    message: 'Need 2 silk blouses fitted\nfor Saturday.',
  });

  assert.equal(result.ok, true);
  if (result.ok) {
    assert.equal(result.data.name, 'Ananya Sharma');
    assert.equal(result.data.phone, '+61 415 120 175');
    assert.equal(result.data.message, 'Need 2 silk blouses fitted\nfor Saturday.');
  }
});

test('validateBookingInput flags missing name, invalid phone, and invalid email', () => {
  const result = validateBookingInput({
    name: 'A',
    phone: '123',
    email: 'not-an-email',
    service: '',
    message: '',
  });

  assert.equal(result.ok, false);
  if (!result.ok) {
    assert.ok(result.errors.name);
    assert.ok(result.errors.phone);
    assert.ok(result.errors.email);
    assert.ok(result.errors.service);
  }
});

test('buildWhatsAppUrl encodes inquiry text safely over https', () => {
  const url = buildWhatsAppUrl('61415120175', {
    name: 'Priya Nair',
    phone: '0412345678',
    email: 'priya@example.com',
    service: 'Saree Falls, Pico & Edging',
    message: '3 silk sarees & matching fall',
  });

  const parsed = new URL(url);
  assert.equal(parsed.protocol, 'https:');
  assert.equal(parsed.hostname, 'api.whatsapp.com');
  assert.equal(parsed.searchParams.get('phone'), '61415120175');
  assert.match(parsed.searchParams.get('text') ?? '', /Name: Priya Nair/);
  assert.match(parsed.searchParams.get('text') ?? '', /Service: Saree Falls, Pico & Edging/);
});

test('buildMailtoUrl builds encoded email fallback', () => {
  const mailto = buildMailtoUrl('siri.alterations@gmail.com', {
    name: 'Rohan Patel',
    phone: '0499888777',
    email: 'rohan@example.com',
    service: 'Trouser, Jeans & Pant Hemming',
    message: '',
  });

  assert.ok(mailto.startsWith('mailto:siri.alterations@gmail.com?subject='));
  assert.ok(mailto.includes('Rohan%20Patel'));
  assert.equal(buildInquiryText({
    name: 'Rohan Patel',
    phone: '0499888777',
    email: 'rohan@example.com',
    service: 'Trouser, Jeans & Pant Hemming',
    message: '',
  }).includes('Notes:'), false);
});

test('isSafeHref rejects javascript and data schemes', () => {
  assert.equal(isSafeHref('https://www.sirialterations.com.au/'), true);
  assert.equal(isSafeHref('tel:+61415120175'), true);
  assert.equal(isSafeHref('mailto:siri.alterations@gmail.com'), true);
  assert.equal(isSafeHref('#services'), true);
  assert.equal(isSafeHref('javascript:alert(1)'), false);
  assert.equal(isSafeHref('data:text/html,<script>'), false);
});
