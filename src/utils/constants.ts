export const SITE_INFO = {
  brand: 'VOXIA',
  company: 'PT. Ekuitas Media Investama',
  domain: 'https://voxia.id',
  email: 'ics@voxia.id',
  phoneDisplay: '+62 851-8307-9558',
  whatsappNumber: '6285183079558',
  calendlyUrl: 'https://calendly.com/voxiaid/30min',
  addressLines: [
    'Gedung Praxis Lantai 5 SO.09',
    'Jl. Sonokembang No. 4–6',
    'Surabaya, Jawa Timur 60271, Indonesia',
  ],
  links: {
    home: '/',
    odoo: '/odoo',
    maxxsales: 'https://maxxsales.id/',
    invezthink: 'https://app.invezthink.com/',
    privacy: '/privacy-policy',
  },
} as const;

export function buildWhatsAppUrl(message: string): string {
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${SITE_INFO.whatsappNumber}?text=${encoded}`;
}

export const DEFAULT_WA_CONSULTATION_URL = buildWhatsAppUrl(
  'Halo Tim VOXIA, saya ingin konsultasi gratis untuk merapikan operasional usaha saya.'
);
