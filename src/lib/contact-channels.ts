// Server-only: contact routes that depend on deployment settings.
//
// Set WHATSAPP_NUMBER in the environment (international format, e.g. +234 801 234 5678)
// to show WhatsApp links across the site. It is read at request time, so changing it
// needs a restart, not a rebuild. Without it, no WhatsApp link is shown anywhere.

function whatsappDigits() {
  const digits = (process.env.WHATSAPP_NUMBER ?? '').replace(/\D/g, '');
  return digits.length >= 8 ? digits : null;
}

/** A wa.me link that opens a chat, optionally with a pre-filled first message. */
export function whatsappUrl(message?: string) {
  const digits = whatsappDigits();
  if (!digits) return null;
  return `https://wa.me/${digits}${message ? `?text=${encodeURIComponent(message)}` : ''}`;
}

/** The number as people should read it, or null when WhatsApp is not configured. */
export function whatsappDisplay() {
  const digits = whatsappDigits();
  return digits ? `+${digits}` : null;
}

export const WHATSAPP_GREETING = 'Hi Bold Ideas, I found you on your website and would like to talk about ';
