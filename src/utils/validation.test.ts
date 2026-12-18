import test from 'node:test';
import assert from 'node:assert/strict';
import { validateInquiryForm, generateInquiryReference } from './validation';

test('validateInquiryForm rejects missing or invalid fields and accepts complete valid inquiry', () => {
  const invalid = validateInquiryForm({
    name: 'A',
    email: 'not-an-email',
    model: 'CHRONOS NOIR',
    message: 'Short',
  });
  assert.ok(invalid.name);
  assert.ok(invalid.email);
  assert.ok(invalid.message);

  const valid = validateInquiryForm({
    name: 'Julian Vance',
    email: 'julian@atelier.ch',
    model: 'CHRONOS IMPERIAL',
    message: 'Requesting a private viewing appointment in Geneva.',
  });
  assert.deepEqual(valid, {});
});

test('generateInquiryReference produces formatted CHR-XXXXXX reference', () => {
  const ref = generateInquiryReference(123456789);
  assert.match(ref, /^CHR-\d{6}$/);
});
