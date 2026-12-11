import type { EventConfig, GalleryCategory, GalleryItem } from '../data/eventData';

export interface ParticipantFormInput {
  fullName: string;
  email: string;
  phone: string;
  bikeType: string;
  role: 'piloto' | 'acompanante';
  acceptedRules: boolean;
}

export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export type ValidationErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function filterGalleryItems(
  items: GalleryItem[],
  category: GalleryCategory
): GalleryItem[] {
  if (category === 'Todas') {
    return items;
  }
  return items.filter((item) => item.category === category);
}

export function validateParticipantForm(
  input: ParticipantFormInput
): ValidationErrors<ParticipantFormInput> {
  const errors: ValidationErrors<ParticipantFormInput> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Introduce tu nombre completo.';
  }

  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Introduce un correo electrónico válido.';
  }

  if (!input.phone.trim() || input.phone.replace(/\D/g, '').length < 6) {
    errors.phone = 'Introduce un teléfono de contacto válido.';
  }

  if (!input.bikeType.trim()) {
    errors.bikeType = 'Indica tu modelo de moto o cilindrada.';
  }

  if (!input.acceptedRules) {
    errors.acceptedRules = 'Debes aceptar las normas de circulación y seguridad.';
  }

  return errors;
}

export function validateContactForm(
  input: ContactFormInput
): ValidationErrors<ContactFormInput> {
  const errors: ValidationErrors<ContactFormInput> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Introduce tu nombre.';
  }

  if (!input.email.trim() || !EMAIL_REGEX.test(input.email.trim())) {
    errors.email = 'Introduce un correo electrónico válido.';
  }

  if (!input.subject.trim()) {
    errors.subject = 'Selecciona o escribe un motivo de contacto.';
  }

  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Escribe un mensaje de al menos 10 caracteres.';
  }

  return errors;
}

export function parseNumericAmount(value: string): number | null {
  if (!value || value.includes('[EDITAR') || value.includes('XXX')) {
    return null;
  }
  const cleaned = value.replace(/[^\d.,]/g, '').replace(',', '.');
  const parsed = Number.parseFloat(cleaned);
  return Number.isFinite(parsed) ? parsed : null;
}

export function computeTransparencyProgress(
  raisedStr: string,
  goalStr: string
): number | null {
  const raised = parseNumericAmount(raisedStr);
  const goal = parseNumericAmount(goalStr);
  if (raised === null || goal === null || goal <= 0) {
    return null;
  }
  return Math.min(100, Math.max(0, Math.round((raised / goal) * 100)));
}

export function generateICSFileContent(nextEdition: EventConfig['nextEdition']): string {
  const hasIsoDate = /^\d{4}-\d{2}-\d{2}$/.test(nextEdition.isoDateForCalendar.trim());
  const dateCompact = hasIsoDate
    ? nextEdition.isoDateForCalendar.trim().replace(/-/g, '')
    : '20261220';

  const escapeICS = (text: string) =>
    text.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

  const summary = 'Papa Noelada Motera Solidaria';
  const description = `Fecha: ${nextEdition.date} | Hora: ${nextEdition.time} | Causa: ${nextEdition.causeSummary}`;
  const location = nextEdition.meetingPoint;

  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Papa Noelada Motera Solidaria//ES',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:papanoelada-${dateCompact}@event.local`,
    `DTSTART:${dateCompact}T160000`,
    `DTEND:${dateCompact}T200000`,
    `SUMMARY:${escapeICS(summary)}`,
    `DESCRIPTION:${escapeICS(description)}`,
    `LOCATION:${escapeICS(location)}`,
    'END:VEVENT',
    'END:VCALENDAR',
  ].join('\r\n');
}

export function buildShareUrls(title: string, text: string, url: string) {
  const encodedText = encodeURIComponent(`${title} — ${text} ${url}`);
  const encodedOnlyText = encodeURIComponent(`${title} — ${text}`);
  const encodedUrl = encodeURIComponent(url);
  return {
    whatsapp: `https://wa.me/?text=${encodedText}`,
    x: `https://twitter.com/intent/tweet?text=${encodedOnlyText}&url=${encodedUrl}`,
  };
}

export function getRouteProgressPercent(
  stops: { id: string }[],
  activeStopId: string
): number {
  if (stops.length <= 1) {
    return stops.length === 1 ? 100 : 0;
  }
  const index = stops.findIndex((stop) => stop.id === activeStopId);
  if (index <= 0) {
    return 0;
  }
  return Math.round((index / (stops.length - 1)) * 100);
}

