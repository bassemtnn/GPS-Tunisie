import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addOrIncrementCartItem,
  buildWhatsAppUrl,
  calculateCartTotals,
  isValidTunisianPhone,
  normalizeTunisianPhone,
  validateOrderForm,
} from './commerce';

test('calculates single car (290 DT) and moto (260 DT) totals accurately', () => {
  const carOnly = calculateCartTotals([{ productId: 'car', plan: 'annual', quantity: 1 }]);
  assert.equal(carOnly.devicesSubtotal, 290);
  assert.equal(carOnly.duoDiscount, 0);
  assert.equal(carOnly.total, 290);

  const motoOnly = calculateCartTotals([{ productId: 'moto', plan: 'annual', quantity: 1 }]);
  assert.equal(motoOnly.devicesSubtotal, 260);
  assert.equal(motoOnly.total, 260);
});

test('applies automatic 30 DT Duo bundle discount when car and moto are paired', () => {
  const duo = calculateCartTotals([
    { productId: 'car', plan: 'annual', quantity: 1 },
    { productId: 'moto', plan: 'annual', quantity: 1 },
  ]);
  assert.equal(duo.devicesSubtotal, 550);
  assert.equal(duo.duoPairs, 1);
  assert.equal(duo.duoDiscount, 30);
  assert.equal(duo.total, 520);
  assert.equal(duo.itemCount, 2);
});

test('adds lifetime subscription option (+120 DT per unit) properly', () => {
  const totals = calculateCartTotals([
    { productId: 'car', plan: 'lifetime', quantity: 2 },
    { productId: 'moto', plan: 'annual', quantity: 1 },
  ]);
  assert.equal(totals.devicesSubtotal, 290 * 2 + 260);
  assert.equal(totals.lifetimeSubtotal, 240);
  assert.equal(totals.duoPairs, 1);
  assert.equal(totals.duoDiscount, 30);
  assert.equal(totals.total, 290 * 2 + 260 + 240 - 30);
});

test('cart item mutation adds, increments, and removes items cleanly', () => {
  let items = addOrIncrementCartItem([], 'car', 'annual', 1);
  assert.equal(items.length, 1);
  assert.equal(items[0].quantity, 1);

  items = addOrIncrementCartItem(items, 'car', 'annual', 1);
  assert.equal(items[0].quantity, 2);

  items = addOrIncrementCartItem(items, 'car', 'annual', -2);
  assert.equal(items.length, 0);
});

test('validates Tunisian phone numbers and order form fields strictly', () => {
  assert.equal(normalizeTunisianPhone('+216 55 123 456'), '55123456');
  assert.equal(isValidTunisianPhone('55 123 456'), true);
  assert.equal(isValidTunisianPhone('+216 22 987 654'), true);
  assert.equal(isValidTunisianPhone('98112233'), true);
  assert.equal(isValidTunisianPhone('12345'), false);
  assert.equal(isValidTunisianPhone('12345678'), false);

  const emptyErrors = validateOrderForm(
    { fullName: '', phone: '123', governorate: '', address: '', installMode: 'technician' },
    'ar'
  );
  assert.ok(emptyErrors.fullName);
  assert.ok(emptyErrors.phone);
  assert.ok(emptyErrors.governorate);
  assert.ok(emptyErrors.address);

  const validErrors = validateOrderForm(
    {
      fullName: 'أحمد بن سالم',
      phone: '55 123 456',
      governorate: 'tunis',
      address: 'المرسى',
      installMode: 'technician',
    },
    'ar'
  );
  assert.deepEqual(validErrors, {});
});

test('builds WhatsApp link targeting +21626363616 with encoded message', () => {
  const url = buildWhatsAppUrl('مرحباً TrackTN');
  assert.ok(url.startsWith('https://wa.me/21626363616?text='));
  assert.ok(url.includes(encodeURIComponent('مرحباً TrackTN')));
});

