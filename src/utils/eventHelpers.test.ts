import test from 'node:test';
import assert from 'node:assert/strict';
import { DEFAULT_EVENT_DATA } from '../data/eventData';
import {
  buildShareUrls,
  computeTransparencyProgress,
  filterGalleryItems,
  generateICSFileContent,
  getRouteProgressPercent,
  validateContactForm,
  validateParticipantForm,
} from './eventHelpers';

test('filterGalleryItems returns all items for Todas and filters by specific category', () => {
  const all = filterGalleryItems(DEFAULT_EVENT_DATA.gallery, 'Todas');
  assert.equal(all.length, DEFAULT_EVENT_DATA.gallery.length);

  const motos = filterGalleryItems(DEFAULT_EVENT_DATA.gallery, 'Motos');
  assert.ok(motos.length > 0);
  assert.ok(motos.every((item) => item.category === 'Motos'));
});

test('validateParticipantForm flags missing fields and passes valid payload', () => {
  const invalidErrors = validateParticipantForm({
    fullName: '',
    email: 'not-an-email',
    phone: '12',
    bikeType: '',
    role: 'piloto',
    acceptedRules: false,
  });

  assert.ok(invalidErrors.fullName);
  assert.ok(invalidErrors.email);
  assert.ok(invalidErrors.phone);
  assert.ok(invalidErrors.bikeType);
  assert.ok(invalidErrors.acceptedRules);

  const validErrors = validateParticipantForm({
    fullName: 'Carlos Navarro',
    email: 'carlos@example.com',
    phone: '+34 612 345 678',
    bikeType: 'Triumph Bonneville 900',
    role: 'piloto',
    acceptedRules: true,
  });

  assert.deepEqual(validErrors, {});
});

test('validateContactForm validates email and message length', () => {
  const errors = validateContactForm({
    name: 'Lucía',
    email: 'bad',
    subject: '',
    message: 'Hola',
  });
  assert.ok(errors.email);
  assert.ok(errors.subject);
  assert.ok(errors.message);

  const ok = validateContactForm({
    name: 'Lucía Gómez',
    email: 'lucia@example.com',
    subject: 'Patrocinio',
    message: 'Queremos colaborar con nuestra tienda de motos en la próxima edición.',
  });
  assert.deepEqual(ok, {});
});

test('computeTransparencyProgress returns null for placeholders and accurate percentage for numbers', () => {
  assert.equal(computeTransparencyProgress('[EDITAR: XXX €]', '[EDITAR: XXX €]'), null);
  assert.equal(computeTransparencyProgress('1500 €', '3000 €'), 50);
  assert.equal(computeTransparencyProgress('4500 €', '3000 €'), 100);
});

test('generateICSFileContent creates valid VCALENDAR output with edition details', () => {
  const ics = generateICSFileContent({
    ...DEFAULT_EVENT_DATA.nextEdition,
    isoDateForCalendar: '2026-12-19',
    meetingPoint: 'Plaza Mayor, Madrid',
  });
  assert.ok(ics.includes('BEGIN:VCALENDAR'));
  assert.ok(ics.includes('DTSTART:20261219T160000'));
  assert.ok(ics.includes('LOCATION:Plaza Mayor\\, Madrid'));
  assert.ok(ics.includes('END:VCALENDAR'));
});

test('buildShareUrls encodes WhatsApp and X share links properly', () => {
  const links = buildShareUrls(
    'Papa Noelada Motera',
    '2º año llevando ilusión',
    'https://example.org'
  );
  assert.ok(links.whatsapp.startsWith('https://wa.me/?text='));
  assert.ok(links.x.includes('url=https%3A%2F%2Fexample.org'));
});

test('getRouteProgressPercent calculates accurate Madrid stage progress', () => {
  const stops = DEFAULT_EVENT_DATA.routeStops;
  assert.equal(getRouteProgressPercent(stops, stops[0].id), 0);
  assert.equal(getRouteProgressPercent(stops, stops[2].id), 50);
  assert.equal(getRouteProgressPercent(stops, stops[stops.length - 1].id), 100);
});
