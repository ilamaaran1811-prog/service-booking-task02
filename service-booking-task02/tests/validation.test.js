const test = require('node:test');
const assert = require('node:assert/strict');
const { validateBooking } = require('../js/validation.js');
const services = require('../data/services.json');
const today = '2026-12-14';

const validBooking = {
  service_id: 'SERVICE-0001',
  customer_name: 'Alex Demo',
  email: 'alex.demo@example.test',
  booking_date: '2026-12-15'
};

test('accepts a complete booking using a supplied service', () => {
  const result = validateBooking(validBooking, services, today);
  assert.equal(result.valid, true);
  assert.equal(result.service.available_slot, '11:00');
});

test('rejects missing required fields with actionable messages', () => {
  const result = validateBooking({}, services, today);
  assert.equal(result.valid, false);
  assert.match(result.errors.service_id, /Choose a service/);
  assert.match(result.errors.customer_name, /Enter your name/);
  assert.match(result.errors.email, /Enter your email/);
  assert.match(result.errors.booking_date, /Choose a booking date/);
});

test('rejects a past booking date', () => {
  const result = validateBooking({ ...validBooking, booking_date: '2026-12-13' }, services, today);
  assert.equal(result.valid, false);
  assert.match(result.errors.booking_date, /today or a future date/);
});

test('rejects malformed email addresses', () => {
  const result = validateBooking({ ...validBooking, email: 'not-an-email' }, services, today);
  assert.equal(result.valid, false);
  assert.match(result.errors.email, /valid email address/);
});

test('rejects service IDs that are not in the supplied list', () => {
  const result = validateBooking({ ...validBooking, service_id: 'SERVICE-9999' }, services, today);
  assert.equal(result.valid, false);
  assert.match(result.errors.service_id, /not in the supplied service list/);
});
