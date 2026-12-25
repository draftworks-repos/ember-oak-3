export interface OpeningHour {
  label: string;
  time: string;
}

export interface SiteConfig {
  brand: string;
  brandUpper: string;
  tagline: string;
  shortDescription: string;
  phone: string;
  whatsapp: string;
  email: string;
  address: string;
  mapLink: string;
  currency: string;
  copyrightYear: number;
  hours: OpeningHour[];
  socials: {
    whatsapp: string;
    instagram: string;
    facebook: string;
    linkedin: string;
  };
}

/**
 * Replace the placeholder values below (phone, whatsapp, address, mapLink, socials)
 * with your live restaurant details before publishing.
 */
export const SITE_CONFIG: SiteConfig = {
  brand: 'Ember & Oak',
  brandUpper: 'EMBER & OAK',
  tagline: 'EMBER & OAK IS SIMPLY DEDICATED TO AN UNFORGETTABLE DINING EXPERIENCE.',
  shortDescription:
    'Ember & Oak brings together bold flavors and timeless recipes crafted with the finest ingredients. Every dish tells a story rooted in tradition and passion.',
  phone: '+91XXXXXXXXXX',
  whatsapp: '91XXXXXXXXXX',
  email: 'hello@emberandoak.com',
  address: '[address]',
  mapLink: '[Google Maps link]',
  currency: '₹',
  copyrightYear: 2026,
  hours: [
    { label: 'Mon - Sat', time: '11 AM - 11 PM' },
    { label: 'Dinner', time: '6 - 10 PM' },
    { label: 'Lunch', time: '12 - 2 PM' },
    { label: 'Happy Hours', time: '4 - 7 PM' },
  ],
  socials: {
    whatsapp: 'https://wa.me/91XXXXXXXXXX',
    instagram: 'https://instagram.com/emberandoak',
    facebook: 'https://facebook.com/emberandoak',
    linkedin: 'https://linkedin.com/company/emberandoak',
  },
};

export function hasRealMapLink(link: string = SITE_CONFIG.mapLink): boolean {
  const trimmed = link.trim();
  return /^https?:\/\//i.test(trimmed);
}

export function buildWhatsAppUrl(message: string): string {
  const cleanNumber = SITE_CONFIG.whatsapp.replace(/[^\d]/g, '') || SITE_CONFIG.whatsapp;
  return `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
}

export function buildDishWhatsAppUrl(dishName: string, price: number): string {
  return buildWhatsAppUrl(
    `Hello ${SITE_CONFIG.brand}, I would like to order: ${dishName} (${SITE_CONFIG.currency}${price}). Please confirm availability and delivery/pickup time.`
  );
}

export function buildTelUrl(): string {
  return `tel:${SITE_CONFIG.phone.replace(/\s+/g, '')}`;
}

export function buildMailtoUrl(subject: string, body: string = ''): string {
  const params = new URLSearchParams();
  if (subject) params.set('subject', subject);
  if (body) params.set('body', body);
  const query = params.toString();
  return `mailto:${SITE_CONFIG.email}${query ? `?${query}` : ''}`;
}

export function formatPrice(amount: number): string {
  return `${SITE_CONFIG.currency}${amount.toLocaleString('en-IN')}`;
}
