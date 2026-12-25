import test from 'node:test';
import assert from 'node:assert/strict';
import {
  formatBookingWhatsAppMessage,
  isValidEmail,
  validateBookingForm,
  validateContactForm,
} from './validation';
import { buildDishWhatsAppUrl } from '../data/config';

test('validateBookingForm catches missing and invalid fields', () => {
  const errors = validateBookingForm({
    name: '',
    phone: '123',
    date: '',
    time: '',
    guests: '0',
    note: '',
  });
  assert.ok(errors.name);
  assert.ok(errors.phone);
  assert.ok(errors.date);
  assert.ok(errors.time);
  assert.ok(errors.guests);
});

test('validateBookingForm accepts valid booking and formats WhatsApp message', () => {
  const valid = {
    name: 'Aarav Sharma',
    phone: '+91 9876543210',
    date: '2026-12-28',
    time: '19:30',
    guests: '4',
    note: 'Corner booth please',
  };
  assert.deepEqual(validateBookingForm(valid), {});
  const msg = formatBookingWhatsAppMessage('Ember & Oak', valid);
  assert.match(msg, /Aarav Sharma/);
  assert.match(msg, /2026-12-28/);
  assert.match(msg, /Corner booth please/);
});

test('validateContactForm validates email and message length', () => {
  const bad = validateContactForm({
    name: 'A',
    email: 'invalid',
    phone: '',
    message: 'Hi',
  });
  assert.ok(bad.name);
  assert.ok(bad.email);
  assert.ok(bad.message);

  assert.deepEqual(
    validateContactForm({
      name: 'Priya Nair',
      email: 'priya@example.com',
      phone: '',
      message: 'We would love to enquire about private dining for ten guests.',
    }),
    {}
  );
  assert.equal(isValidEmail('guest@emberandoak.com'), true);
  assert.equal(isValidEmail('nope'), false);
});

test('buildDishWhatsAppUrl includes encoded dish name and currency price', () => {
  const url = buildDishWhatsAppUrl('Smoked Paneer Delight', 390);
  assert.ok(url.startsWith('https://wa.me/'));
  assert.ok(decodeURIComponent(url).includes('Smoked Paneer Delight'));
  assert.ok(decodeURIComponent(url).includes('₹390'));
});
